/**
 * Highlights the cities/regencies that have a vihara, following their real
 * outline; other land is tinted grey. Outlines come from
 * public/data/vihara-areas.json (see scripts/build-vihara-areas.mjs).
 */
export interface AreaVihara {
  id: number;
  regionId: string;
  city: string;
  coords: [number, number]; // [lat, lon]
}

/** A city/regency with its viharas. */
interface ViharaArea {
  name: string;
  viharaIds: number[];
  regionIds: string[];
  center: [number, number]; // [lat, lon], middle of its viharas
}

/** Areas that share one counter because they are too close on the screen. */
export interface AreaCluster {
  key: string;
  label: string;
  viharaIds: number[];
  regionIds: string[];
  center: [number, number];
}

/** From this zoom level on, individual vihara pins replace the counters. */
export const PIN_ZOOM = 6.8;

const DATA_URL = "/data/vihara-areas.json";
const EMPTY = { type: "FeatureCollection", features: [] as any[] };
const CLUSTER_DISTANCE_PX = 27;

let shapesPromise: Promise<any> | null = null;

/** City outlines; empty when they can't be loaded, so counters still work. */
export function loadAreaShapes(): Promise<any> {
  shapesPromise ??= fetch(DATA_URL)
    .then((response) => (response.ok ? response.json() : EMPTY))
    .catch(() => EMPTY);
  return shapesPromise;
}

function middle(points: [number, number][]): [number, number] {
  const sum = points.reduce(([a, b], [lat, lon]) => [a + lat, b + lon], [0, 0]);
  return [sum[0] / points.length, sum[1] / points.length];
}

export function buildAreas(shapes: any, viharas: AreaVihara[]): ViharaArea[] {
  const members = new Map<string, AreaVihara[]>();
  for (const vihara of viharas) {
    const shape = shapes.features.find((f: any) =>
      f.properties.viharaIds.includes(vihara.id)
    );
    // A vihara without an outline still counts, under its city name
    const name = shape?.properties.name ?? vihara.city;
    members.set(name, [...(members.get(name) ?? []), vihara]);
  }
  return [...members].map(([name, list]) => ({
    name,
    viharaIds: list.map((v) => v.id),
    regionIds: [...new Set(list.map((v) => v.regionId))],
    center: middle(list.map((v) => v.coords)),
  }));
}

/** Merges the closest areas until no counters overlap at this zoom level. */
export function clusterAreas(areas: ViharaArea[], zoom: number): AreaCluster[] {
  const pxPerDegree = (512 * Math.pow(2, zoom)) / 360;
  const groups = areas.map((area) => ({ members: [area], center: area.center }));

  for (;;) {
    let best = { distance: CLUSTER_DISTANCE_PX, a: -1, b: -1 };
    for (let a = 0; a < groups.length; a++) {
      for (let b = a + 1; b < groups.length; b++) {
        const distance =
          Math.hypot(
            groups[a].center[0] - groups[b].center[0],
            groups[a].center[1] - groups[b].center[1]
          ) * pxPerDegree;
        if (distance < best.distance) best = { distance, a, b };
      }
    }
    if (best.a === -1) break;
    const members = [...groups[best.a].members, ...groups[best.b].members];
    // Each vihara weighs the same, so the counter sits where most of them are
    const center = middle(
      members.flatMap((m) => m.viharaIds.map(() => m.center))
    );
    groups[best.a] = { members, center };
    groups.splice(best.b, 1);
  }

  return groups
    .map(({ members, center }) => {
      const names = [...members]
        .sort((a, b) => b.viharaIds.length - a.viharaIds.length)
        .map((m) => m.name);
      return {
        key: [...names].sort().join("+"),
        label:
          names.length > 3
            ? `${names.slice(0, 2).join(", ")} & ${names.length - 2} lainnya`
            : names.join(", "),
        viharaIds: members.flatMap((m) => m.viharaIds),
        regionIds: [...new Set(members.flatMap((m) => m.regionIds))],
        center,
      };
    })
    .sort((a, b) => a.center[1] - b.center[1]); // west to east
}

/** Adds the grey land tint and the highlighted city shapes to the map. */
export function addAreaLayers(
  map: any,
  shapes: any,
  onAreaClick: (viharaId: number) => void
) {
  const layers: any[] = map.getStyle().layers;
  const water = layers.find((layer) => layer.id === "water")?.id;
  const firstLabel = layers.find((layer) => layer.type === "symbol")?.id;
  const byZoom = (...stops: number[]) => [
    "interpolate",
    ["linear"],
    ["zoom"],
    ...stops,
  ];

  map.addSource("vihara-land", {
    type: "geojson",
    data: {
      type: "Polygon",
      coordinates: [
        [
          [40, -60],
          [200, -60],
          [200, 60],
          [40, 60],
          [40, -60],
        ],
      ],
    },
  });
  map.addSource("vihara-areas", {
    type: "geojson",
    data: shapes,
    attribution:
      '<a href="https://www.geoboundaries.org" target="_blank" rel="noopener noreferrer">Batas wilayah: BPS/OCHA, geoBoundaries</a>',
  });

  // Below the water, so the tint and the shapes follow the coastline
  map.addLayer(
    {
      id: "vihara-land-tint",
      type: "fill",
      source: "vihara-land",
      paint: {
        "fill-color": "#8d8a86",
        "fill-opacity": byZoom(6, 0.42, 9, 0.16),
      },
    },
    water
  );
  map.addLayer(
    {
      id: "vihara-area-fill",
      type: "fill",
      source: "vihara-areas",
      paint: {
        "fill-color": "#f7a02a",
        "fill-opacity": byZoom(6, 0.92, 9, 0.42, 13, 0.2),
      },
    },
    water
  );
  map.addLayer(
    {
      id: "vihara-area-outline",
      type: "line",
      source: "vihara-areas",
      layout: { "line-join": "round" },
      paint: {
        "line-color": "#c2570c",
        "line-width": byZoom(3, 1.3, 9, 2),
        "line-opacity": 0.9,
      },
    },
    firstLabel
  );

  const showsCounters = () => map.getZoom() < PIN_ZOOM;
  map.on("click", "vihara-area-fill", (event: any) => {
    const ids = event.features?.[0]?.properties?.viharaIds;
    // MapLibre hands array properties back as JSON text
    if (ids && showsCounters()) onAreaClick(JSON.parse(ids)[0]);
  });
  map.on("mousemove", "vihara-area-fill", () => {
    map.getCanvas().style.cursor = showsCounters() ? "pointer" : "";
  });
  map.on("mouseleave", "vihara-area-fill", () => {
    map.getCanvas().style.cursor = "";
  });
}
