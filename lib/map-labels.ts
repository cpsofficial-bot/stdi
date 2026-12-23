/**
 * Places vihara names around their pins so they never cover each other.
 * A name without free space stays hidden until the visitor hovers its pin or
 * zooms in further.
 */
export interface PinLabel {
  el: HTMLElement; // the pin; holds a .ml-vihara-label
  lngLat: [number, number];
  regionId: string;
  isSelected: boolean;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

// Where a name may sit, most natural spot first: [horizontal, vertical]
const SPOTS: [-1 | 0 | 1, -1 | 0 | 1][] = [
  [0, 1],
  [1, 0],
  [-1, 0],
  [0, -1],
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
];

/** From this zoom level on, names also show outside the chosen region. */
const LABEL_ZOOM = 11;
const PIN_WIDTH = 28;
const PIN_HEIGHT = 32;
const GAP = 2;

const overlaps = (a: Box, b: Box) =>
  a.left < b.right + GAP &&
  b.left < a.right + GAP &&
  a.top < b.bottom + GAP &&
  b.top < a.bottom + GAP;

/** Box of a w x h name around the pin whose tip is at x, y. */
function labelBox(
  x: number,
  y: number,
  w: number,
  h: number,
  [side, level]: (typeof SPOTS)[number]
): Box {
  // Diagonal names tuck in closer, as the pin is narrow at its corners
  const reach = level === 0 ? 17 : 5;
  const left = side === 0 ? x - w / 2 : side === 1 ? x + reach : x - reach - w;
  const top =
    level === 0 ? y - 15 - h / 2 : level === 1 ? y + 2 : y - PIN_HEIGHT - 1 - h;
  return { left, top, right: left + w, bottom: top + h };
}

export function layoutLabels(
  map: any,
  pins: PinLabel[],
  activeRegionId: string | null
) {
  const { clientWidth, clientHeight } = map.getContainer();
  // The glass panel covers the padded side of the map
  const rightEdge = clientWidth - (map.getPadding().right ?? 0);
  const showAll = map.getZoom() >= LABEL_ZOOM;
  const items = pins
    .map((pin) => {
      const { x, y } = map.project(pin.lngLat);
      const label = pin.el.querySelector<HTMLElement>(".ml-vihara-label")!;
      return {
        ...pin,
        x,
        y,
        label,
        width: label.offsetWidth,
        height: label.offsetHeight,
        rank: pin.isSelected ? 0 : pin.regionId === activeRegionId ? 1 : 2,
      };
    })
    .filter((item) => {
      const visible =
        item.x > 0 &&
        item.x < clientWidth &&
        item.y > 0 &&
        item.y < clientHeight + PIN_HEIGHT &&
        (showAll || item.rank < 2);
      if (!visible) item.el.classList.remove("has-label");
      return visible;
    });

  const pinBoxes = items.map((item) => ({
    el: item.el,
    left: item.x - PIN_WIDTH / 2,
    right: item.x + PIN_WIDTH / 2,
    top: item.y - PIN_HEIGHT,
    bottom: item.y,
  }));
  // Selected name first, then the chosen region, then everything else
  items.sort((a, b) => a.rank - b.rank);

  const place = (order: typeof items) => {
    const boxes = new Map<HTMLElement, Box>();
    for (const item of order) {
      const options = SPOTS.map((spot) =>
        labelBox(item.x, item.y, item.width, item.height, spot)
      );
      const free = options.find(
        (box) =>
          box.left >= GAP &&
          box.right <= rightEdge - GAP &&
          ![...boxes.values()].some((other) => overlaps(box, other)) &&
          !pinBoxes.some((pin) => pin.el !== item.el && overlaps(box, pin))
      );
      const box = free ?? (item.isSelected ? options[0] : null);
      if (box) boxes.set(item.el, box);
    }
    return boxes;
  };

  // The order decides who gets space, so try a few and keep the fullest result
  let best = place(items);
  const leading = items.filter((item) => item.rank < 2);
  const others = items.filter((item) => item.rank === 2);
  const group = leading.length > 1 ? leading : others;
  for (let i = 1; i < group.length && best.size < items.length; i++) {
    const turned = [...group.slice(i), ...group.slice(0, i)].sort(
      (a, b) => a.rank - b.rank
    );
    const next = place(
      group === leading ? [...turned, ...others] : [...leading, ...turned]
    );
    if (next.size > best.size) best = next;
  }

  for (const item of items) {
    const box = best.get(item.el);
    item.el.classList.toggle("has-label", Boolean(box));
    // Hidden names return to the default spot, for when the pin is hovered
    item.label.style.left = box
      ? `${box.left - item.x + item.el.offsetWidth / 2}px`
      : "";
    item.label.style.top = box
      ? `${box.top - item.y + item.el.offsetHeight}px`
      : "";
    item.label.style.margin = box ? "0" : "";
    item.label.style.translate = box ? "none" : "";
  }
}
