/**
 * Decorative light paths drawn between the markers shown on the vihara map.
 * They connect nearest neighbours; they do not describe official relations.
 */
type LngLat = [number, number];
type Point = [number, number];

interface Link {
  from: LngLat;
  to: LngLat;
  phase: number;
  speed: number;
}

export interface LightPaths {
  setPoints: (points: LngLat[]) => void;
  setAnimated: (animated: boolean) => void;
  destroy: () => void;
}

const GROW_MS = 1100;
const TAIL_STEPS = 14;

/** Shortest set of links that joins every point (Prim's algorithm). */
function buildLinks(points: LngLat[]): Link[] {
  const links: Link[] = [];
  if (points.length < 2) return links;
  const joined = [0];
  const waiting = points.map((_, i) => i).slice(1);

  while (waiting.length > 0) {
    let best = { distance: Infinity, from: 0, slot: 0 };
    for (const from of joined) {
      waiting.forEach((to, slot) => {
        const distance = Math.hypot(
          points[from][0] - points[to][0],
          points[from][1] - points[to][1]
        );
        if (distance < best.distance) best = { distance, from, slot };
      });
    }
    const [to] = waiting.splice(best.slot, 1);
    joined.push(to);
    const i = links.length;
    links.push({
      from: points[best.from],
      to: points[to],
      phase: (i * 0.37) % 1,
      speed: 0.00017 + (i % 4) * 0.00003,
    });
  }
  return links;
}

function pointOnCurve(a: Point, m: Point, b: Point, t: number): Point {
  const u = 1 - t;
  return [
    u * u * a[0] + 2 * u * t * m[0] + t * t * b[0],
    u * u * a[1] + 2 * u * t * m[1] + t * t * b[1],
  ];
}

export function createLightPaths(map: any): LightPaths {
  const canvas = document.createElement("canvas");
  canvas.className = "map-light-canvas";
  canvas.setAttribute("aria-hidden", "true");
  // Sits right above the map image and below the markers
  map.getCanvas().after(canvas);
  const ctx = canvas.getContext("2d");

  let links: Link[] = [];
  let startedAt = 0;
  let animated = false;
  let onScreen = true;
  let frame = 0;

  const draw = (now: number) => {
    if (!ctx) return;
    const width = map.getCanvas().clientWidth;
    const height = map.getCanvas().clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";

    const elapsed = now - startedAt;
    const grow = animated ? Math.min(1, Math.max(0, elapsed / GROW_MS)) : 1;
    if (grow <= 0) return;
    const reach = 1 - Math.pow(1 - grow, 3);

    for (const link of links) {
      const p = map.project(link.from);
      const q = map.project(link.to);
      const a: Point = [p.x, p.y];
      const b: Point = [q.x, q.y];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const m: Point = [
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2 - Math.min(length * 0.24, 160),
      ];

      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      for (let i = 1; i <= 28; i++) {
        ctx.lineTo(...pointOnCurve(a, m, b, (i / 28) * reach));
      }
      ctx.strokeStyle = "rgba(245, 179, 22, 0.24)";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = "rgba(217, 109, 18, 0.72)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (!animated || grow < 1) continue;

      // Travelling light: alternates direction, with a short rest in between
      const cycle = (elapsed - GROW_MS) * link.speed + link.phase;
      const head = cycle % 1.3;
      const reverse = Math.floor(cycle / 1.3) % 2 === 1;
      const place = (t: number) =>
        pointOnCurve(a, m, b, reverse ? 1 - t : t);

      for (let i = 0; i < TAIL_STEPS; i++) {
        const near = head - i * 0.014;
        const far = near - 0.014;
        if (far < 0 || near > 1) continue;
        const strength = 1 - i / TAIL_STEPS;
        ctx.beginPath();
        ctx.moveTo(...place(near));
        ctx.lineTo(...place(far));
        ctx.strokeStyle = `rgba(240, 120, 16, ${strength})`;
        ctx.lineWidth = 1.2 + 3.4 * strength;
        ctx.stroke();
      }
      if (head <= 1) {
        const [x, y] = place(head);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 13);
        glow.addColorStop(0, "rgba(255, 250, 226, 1)");
        glow.addColorStop(0.28, "rgba(255, 178, 40, 0.85)");
        glow.addColorStop(1, "rgba(255, 160, 20, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  const refresh = () => {
    cancelAnimationFrame(frame);
    if (animated && onScreen && links.length > 0) frame = requestAnimationFrame(loop);
    else draw(performance.now());
  };
  // Without animation the lines only need to follow the camera
  const followCamera = () => {
    if (!animated) draw(performance.now());
  };
  map.on("move", followCamera);
  map.on("resize", followCamera);

  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    refresh();
  });
  observer.observe(map.getContainer());

  return {
    setPoints(points) {
      links = buildLinks(points);
      startedAt = performance.now() + 500;
      refresh();
    },
    setAnimated(next) {
      animated = next;
      startedAt = performance.now();
      refresh();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      map.off("move", followCamera);
      map.off("resize", followCamera);
      canvas.remove();
    },
  };
}
