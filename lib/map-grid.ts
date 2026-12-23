/**
 * Gridlines over the national vihara map. Squares that contain a vihara are
 * highlighted, land without one is tinted grey. Zoomed in far enough, the grid
 * makes way for a pin per vihara.
 */
type LngLat = [number, number];

export interface GridVihara {
  id: number;
  regionId: string;
  coords: [number, number]; // [lat, lon]
}

export interface GridCell {
  key: string;
  west: number;
  south: number;
  viharaIds: number[];
  regionIds: string[];
}

export interface MapGrid {
  /** Draws the grid for this square size; 0 hides it. */
  setCells: (step: number, cells: GridCell[]) => void;
}

/** From this zoom level on, individual vihara pins replace the grid. */
export const PIN_ZOOM = 6.8;

const SOURCE = "vihara-grid";
const EMPTY_LAYER = "vihara-grid-empty";
const LINE_LAYER = "vihara-grid-lines";
const FILL_LAYER = "vihara-grid-active";
const OUTLINE_LAYER = "vihara-grid-active-outline";

// Area covered by the gridlines, also beyond the edges of the national view
const AREA = { west: 56, south: -44, east: 180, north: 44 };

/** Square size in degrees, halved as the map gets closer; 0 means pins. */
export function gridStepForZoom(zoom: number): number {
  if (zoom >= PIN_ZOOM) return 0;
  if (zoom >= 5.8) return 0.5;
  if (zoom >= 4.8) return 1;
  if (zoom >= 3.3) return 2;
  return 4;
}

export function buildGridCells(viharas: GridVihara[], step: number): GridCell[] {
  if (step === 0) return [];
  const cells = new Map<string, GridCell>();
  for (const vihara of viharas) {
    const [lat, lon] = vihara.coords;
    const west = Math.floor(lon / step) * step;
    const south = Math.floor(lat / step) * step;
    const key = `${step}:${west}:${south}`;
    const cell = cells.get(key) ?? {
      key,
      west,
      south,
      viharaIds: [],
      regionIds: [],
    };
    cell.viharaIds.push(vihara.id);
    if (!cell.regionIds.includes(vihara.regionId)) {
      cell.regionIds.push(vihara.regionId);
    }
    cells.set(key, cell);
  }
  // West to east, so the counters appear in that order
  return [...cells.values()].sort((a, b) => a.west - b.west);
}

function polygon(west: number, south: number, east: number, north: number) {
  const ring: LngLat[] = [
    [west, south],
    [east, south],
    [east, north],
    [west, north],
    [west, south],
  ];
  return { type: "Polygon", coordinates: [ring] };
}

function buildFeatures(step: number, cells: GridCell[]) {
  const features: any[] = [
    {
      type: "Feature",
      properties: { kind: "empty" },
      geometry: polygon(AREA.west, AREA.south, AREA.east, AREA.north),
    },
  ];
  const lines: LngLat[][] = [];
  for (let lon = AREA.west; lon <= AREA.east; lon += step) {
    lines.push([
      [lon, AREA.south],
      [lon, AREA.north],
    ]);
  }
  for (let lat = AREA.south; lat <= AREA.north; lat += step) {
    lines.push([
      [AREA.west, lat],
      [AREA.east, lat],
    ]);
  }
  features.push({
    type: "Feature",
    properties: { kind: "line" },
    geometry: { type: "MultiLineString", coordinates: lines },
  });
  for (const cell of cells) {
    features.push({
      type: "Feature",
      properties: { kind: "active", key: cell.key },
      geometry: polygon(
        cell.west,
        cell.south,
        cell.west + step,
        cell.south + step
      ),
    });
  }
  return { type: "FeatureCollection", features };
}

export function createMapGrid(
  map: any,
  onCellClick: (key: string) => void
): MapGrid {
  const layers: any[] = map.getStyle().layers;
  const water = layers.find((layer) => layer.id === "water")?.id;
  const firstLabel = layers.find((layer) => layer.type === "symbol")?.id;
  const kind = (name: string) => ["==", ["get", "kind"], name];

  map.addSource(SOURCE, {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });
  // Below the water, so only land without a vihara turns grey
  map.addLayer(
    {
      id: EMPTY_LAYER,
      type: "fill",
      source: SOURCE,
      filter: kind("empty"),
      paint: { "fill-color": "#8d8a86", "fill-opacity": 0.42 },
    },
    water
  );
  map.addLayer(
    {
      id: LINE_LAYER,
      type: "line",
      source: SOURCE,
      filter: kind("line"),
      paint: { "line-color": "#7a5c47", "line-opacity": 0.22, "line-width": 1 },
    },
    firstLabel
  );
  map.addLayer(
    {
      id: FILL_LAYER,
      type: "fill",
      source: SOURCE,
      filter: kind("active"),
      paint: { "fill-color": "#f59a14", "fill-opacity": 0.58 },
    },
    firstLabel
  );
  map.addLayer(
    {
      id: OUTLINE_LAYER,
      type: "line",
      source: SOURCE,
      filter: kind("active"),
      paint: { "line-color": "#c2570c", "line-width": 1.6 },
    },
    firstLabel
  );

  map.on("click", FILL_LAYER, (event: any) => {
    const key = event.features?.[0]?.properties?.key;
    if (key) onCellClick(key);
  });
  map.on("mouseenter", FILL_LAYER, () => {
    map.getCanvas().style.cursor = "pointer";
  });
  map.on("mouseleave", FILL_LAYER, () => {
    map.getCanvas().style.cursor = "";
  });

  return {
    setCells(step, cells) {
      map.getSource(SOURCE)?.setData(
        step === 0
          ? { type: "FeatureCollection", features: [] }
          : buildFeatures(step, cells)
      );
    },
  };
}
