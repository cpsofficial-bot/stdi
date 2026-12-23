/**
 * Builds public/data/vihara-areas.json: the outline of every city/regency that
 * has a vihara. Run it again after adding a vihara in a new city.
 *
 * Source (about 11 MB, not kept in this repository): geoBoundaries IDN ADM2,
 * simplified, from BPS / OCHA, CC BY 3.0 IGO. Download link:
 * https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/
 *
 * node scripts/build-vihara-areas.mjs <geoBoundaries-IDN-ADM2_simplified.geojson>
 */
import { readFileSync, writeFileSync } from "node:fs";

// Coordinates just across the border from the regency in the address
const AREA_BY_ADDRESS = { 41: "Temanggung", 46: "Temanggung" };

const source = JSON.parse(readFileSync(process.argv[2], "utf8"));
const coordinates = readFileSync(
  new URL("../lib/vihara-coordinates.ts", import.meta.url),
  "utf8"
);

const polygonsOf = ({ geometry }) =>
  geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;

function insideRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i];
    const [bx, by] = ring[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
      inside = !inside;
    }
  }
  return inside;
}

const contains = (feature, lon, lat) =>
  polygonsOf(feature).some(
    ([outer, ...holes]) =>
      insideRing(lon, lat, outer) &&
      !holes.some((hole) => insideRing(lon, lat, hole))
  );

const areas = new Map();
for (const [, id, lat, lon] of coordinates.matchAll(
  /^\s*(\d+): \[([-\d.]+), ([-\d.]+)\]/gm
)) {
  const feature = source.features.find((f) =>
    AREA_BY_ADDRESS[id]
      ? f.properties.shapeName === AREA_BY_ADDRESS[id]
      : contains(f, Number(lon), Number(lat))
  );
  if (!feature) {
    console.log(`Vihara ${id}: outside Indonesia, skipped`);
    continue;
  }
  areas.set(feature, [...(areas.get(feature) ?? []), Number(id)]);
}

const round = (value) => Number(value.toFixed(4));
const features = [...areas].map(([feature, viharaIds]) => {
  const { shapeName } = feature.properties;
  return {
    type: "Feature",
    properties: {
      name: shapeName.startsWith("Kota ") ? shapeName : `Kab. ${shapeName}`,
      viharaIds,
    },
    geometry: {
      type: "MultiPolygon",
      coordinates: polygonsOf(feature).map((rings) =>
        rings.map((ring) => ring.map((point) => point.map(round)))
      ),
    },
  };
});
writeFileSync(
  new URL("../public/data/vihara-areas.json", import.meta.url),
  JSON.stringify({ type: "FeatureCollection", features })
);
console.log(`${features.length} areas written`);
