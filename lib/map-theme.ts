/**
 * Recolors the OpenFreeMap "Liberty" style with the STDI palette
 * (ivory land, sand sea, saffron roads, sogan labels).
 */
const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

const LAND = "#fffaf0";
const WATER = "#efdab8";
const LABEL = "#6b3f1c";

function paintFor(id: string, type: string): Record<string, unknown> | null {
  if (id === "background") return { "background-color": LAND };
  if (id === "natural_earth") {
    return { "raster-saturation": -1, "raster-opacity": 0.07 };
  }
  if (id === "water") return { "fill-color": WATER };
  if (id === "building-3d") {
    return { "fill-extrusion-color": "#ecd3a8", "fill-extrusion-opacity": 0.75 };
  }

  if (type === "fill") {
    if (id === "building") {
      return { "fill-color": "#f0dfc2", "fill-outline-color": "#dfc59c" };
    }
    if (id === "park") {
      return {
        "fill-color": "#f0dfb4",
        "fill-opacity": 0.45,
        "fill-outline-color": "#e4cd97",
      };
    }
    if (/^landcover_(wood|grass|ice|sand)/.test(id)) {
      return { "fill-color": "#f1e0b9", "fill-opacity": 0.4 };
    }
    if (id.startsWith("landuse")) return { "fill-color": "#f8ecd6" };
    if (id === "aeroway_fill") return { "fill-color": "#f0dfc2" };
    return null;
  }

  if (type === "line") {
    if (id.startsWith("waterway")) return { "line-color": "#e2c190" };
    if (id.startsWith("boundary")) return { "line-color": "#c99a66" };
    if (id === "park_outline") return { "line-color": "#e4cd97" };
    if (id.startsWith("aeroway")) return { "line-color": "#e6cfa9" };
    if (id.includes("rail")) return { "line-color": "#d6bd98" };
    if (id.includes("casing")) return { "line-color": "#e3c08a" };
    if (id.includes("motorway")) return { "line-color": "#f3b654" };
    if (id.includes("trunk_primary")) return { "line-color": "#f7cd86" };
    if (id.includes("secondary")) return { "line-color": "#fbe2b6" };
    if (/^(road|bridge|tunnel)_/.test(id)) return { "line-color": "#fffdf8" };
    return null;
  }

  if (type === "symbol" && !/shield|arrow/.test(id)) {
    return {
      "text-color": id.startsWith("water") ? "#a06c33" : LABEL,
      "text-halo-color": id.startsWith("water") ? WATER : LAND,
    };
  }
  return null;
}

/** Returns the recolored style, or the plain style URL if it cannot be read. */
export async function loadStdiMapStyle(): Promise<any> {
  try {
    const response = await fetch(STYLE_URL);
    if (!response.ok) return STYLE_URL;
    const style = await response.json();
    return {
      ...style,
      layers: style.layers.map((layer: any) => {
        const paint = paintFor(layer.id, layer.type);
        return paint ? { ...layer, paint: { ...layer.paint, ...paint } } : layer;
      }),
    };
  } catch {
    return STYLE_URL;
  }
}
