/**
 * The turning globe in the home page hero: land as dots, trade arcs from and to India and from region to region.
 * The arcs show how the trade works; they are not a record of shipments. Plain canvas, no library. It stops when it
 * is off screen, and shows one still frame when the visitor prefers reduced motion.
 */
import { INDIA, MAP_DOTS, REGIONS } from "@/lib/world-map";

type Vec = [number, number, number];

/** The flat map is a Miller projection, 1200 units round the world, with its left edge at 170° west. */
const RADIUS = 1200 / (2 * Math.PI);
const EQUATOR = 338.5;
function toVec(x: number, y: number): Vec {
  const lon = ((x * 0.3 - 170) * Math.PI) / 180;
  const lat = 2.5 * (Math.atan(Math.exp((0.8 * (EQUATOR - y)) / RADIUS)) - Math.PI / 4);
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}

function landDots(): Vec[] {
  const dots: Vec[] = [];
  for (const [, x, y, run] of MAP_DOTS.matchAll(/M([\d.]+) ([\d.]+)h([\d.]+)/g)) {
    for (let dx = 0; dx <= Number(run); dx += 8) dots.push(toVec(Number(x) + dx, Number(y)));
  }
  return dots;
}

/** Points along the great circle between two places, lifted off the surface in the middle. */
function arc(a: Vec, b: Vec): Vec[] {
  const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * Math.min(0.2, angle * 0.17);
    return [0, 1, 2].map((k) => (a[k] * p + b[k] * q) * lift) as Vec;
  });
}

export function startGlobe(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const css = getComputedStyle(document.documentElement);
  const mint = css.getPropertyValue("--mint").trim();
  const pearl = css.getPropertyValue("--pearl").trim();
  const dots = landDots();
  const india = toVec(INDIA.x, INDIA.y);
  const places = REGIONS.map((r) => toVec(r.x, r.y));
  const place = (name: string) => places[REGIONS.findIndex((r) => r.name === name)];
  const arcs = [
    ...places.map((p, i) => (i % 2 ? arc(p, india) : arc(india, p))),
    arc(place("Africa"), place("Europe & UK")),
    arc(place("Southeast Asia"), place("Australia & Oceania")),
    arc(place("East Asia"), place("Southeast Asia")),
  ];

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tilt = 0.36;
  let turn = -1.15; // India faces the visitor first
  let speed = 0;
  let size = 0;
  let visible = true;
  let frame = 0;
  let last = 0;

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const project = ([x, y, z]: Vec): Vec => {
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const x1 = x * cos + z * sin;
    const z1 = z * cos - x * sin;
    const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
    const r = size * 0.4;
    return [size / 2 + x1 * r, size / 2 - y1 * r, z2];
  };

  function draw(time: number) {
    if (!ctx) return;
    const c = size / 2;
    const r = size * 0.4;
    ctx.clearRect(0, 0, size, size);

    const ball = ctx.createRadialGradient(c - r * 0.4, c - r * 0.5, r * 0.1, c, c, r);
    ball.addColorStop(0, "rgba(23, 107, 72, 0.95)");
    ball.addColorStop(0.7, "rgba(16, 61, 45, 0.95)");
    ball.addColorStop(1, "rgba(7, 31, 23, 1)");
    ctx.fillStyle = ball;
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(159, 216, 185, 0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = mint;
    const dot = Math.max(1, size / 460);
    for (const d of dots) {
      const [x, y, z] = project(d);
      if (z < 0.02) continue;
      ctx.globalAlpha = 0.25 + z * 0.7;
      ctx.beginPath();
      ctx.arc(x, y, dot * (0.55 + z * 0.65), 0, Math.PI * 2);
      ctx.fill();
    }

    arcs.forEach((points, i) => {
      const path = points.map(project);
      ctx.lineWidth = Math.max(1.2, size / 480);
      ctx.strokeStyle = pearl;
      for (let k = 1; k < path.length; k++) {
        if (path[k][2] < -0.1) continue;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.moveTo(path[k - 1][0], path[k - 1][1]);
        ctx.lineTo(path[k][0], path[k][1]);
        ctx.stroke();
      }
      const head = path[Math.floor(((time / 3600 + i * 0.27) % 1) * (path.length - 1))];
      if (head[2] > -0.1) {
        ctx.fillStyle = pearl;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(head[0], head[1], size / 75, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(head[0], head[1], size / 210, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.textAlign = "center";
    ctx.font = `600 ${Math.max(12, size / 52)}px "DM Sans Variable", sans-serif`;
    [{ v: india, name: "India" }, ...places.map((v, i) => ({ v, name: REGIONS[i].name }))].forEach(({ v, name }, i) => {
      const [x, y, z] = project(v);
      if (z < 0.25) return;
      ctx.globalAlpha = Math.min(1, (z - 0.25) * 4);
      ctx.fillStyle = pearl;
      ctx.beginPath();
      ctx.arc(x, y, i ? size / 190 : size / 100, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowColor = "rgba(7, 31, 23, 1)";
      ctx.shadowBlur = 8;
      ctx.fillText(name, x, y + size / 28);
      ctx.shadowBlur = 0;
    });
    ctx.globalAlpha = 1;
  }

  const loop = (time: number) => {
    const dt = Math.min(50, time - last);
    last = time;
    if (!dragging) {
      turn -= dt * 0.00009 - speed * dt;
      speed *= 0.95;
    }
    draw(time);
    frame = visible ? requestAnimationFrame(loop) : 0;
  };

  // Drag to turn it (mouse and pen; a finger keeps scrolling the page).
  let dragging = false;
  let from = 0;
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    dragging = true;
    from = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const by = ((e.clientX - from) / size) * 2.6;
    from = e.clientX;
    turn += by;
    speed = by / 40;
    if (still) draw(0);
  });
  const release = () => (dragging = false);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  resize();
  new ResizeObserver(() => {
    resize();
    draw(last);
  }).observe(canvas);
  if (still) return draw(0);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  }).observe(canvas);
}
