/* Drawing helpers shared by chapters: noise, contour maps, splines, labels. */
(function () {
  "use strict";
  const { clamp, lerp } = World;

  // MARK: - Noise and contour maps
  const hash = (x, y) => {
    const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return h - Math.floor(h);
  };
  /** Smooth 2D value noise, 0..1. */
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    let fx = x - ix, fy = y - iy;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a).toFixed(3)})`;
  const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const mono = (px) => `${px}px "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace`;
  const sans = (px, w = 500) => `${w} ${px}px "Outfit", sans-serif`;

  /** Marching squares: iso-lines of f(u, v) on [0,1]² as ONE Path2D in unit coordinates.
   *  Build once (it is not cheap), then draw it anywhere with setTransform/scale. */
  function contours(f, G, levels) {
    const N = G + 1, v = new Float32Array(N * N);
    for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) v[j * N + i] = f(i / G, j / G);
    const path = new Path2D(), p = [];
    for (const L of levels) {
      for (let j = 0; j < G; j++) {
        for (let i = 0; i < G; i++) {
          const a = v[j * N + i] - L, b = v[j * N + i + 1] - L, c = v[(j + 1) * N + i + 1] - L, d = v[(j + 1) * N + i] - L;
          p.length = 0;
          if (a > 0 !== b > 0) p.push((i + a / (a - b)) / G, j / G);
          if (b > 0 !== c > 0) p.push((i + 1) / G, (j + b / (b - c)) / G);
          if (c > 0 !== d > 0) p.push((i + d / (d - c)) / G, (j + 1) / G);
          if (d > 0 !== a > 0) p.push(i / G, (j + a / (a - d)) / G);
          for (let k = 0; k + 3 < p.length; k += 4) {
            path.moveTo(p[k], p[k + 1]);
            path.lineTo(p[k + 2], p[k + 3]);
          }
        }
      }
    }
    return path;
  }
  /** A terrain for a contour plot: noise + a few bumps, flattened towards the border. */
  function plotField(seed, bumps = 2) {
    const bs = [];
    for (let b = 0; b < bumps; b++) bs.push([0.2 + hash(seed, 20 + b) * 0.6, 0.2 + hash(seed, 30 + b) * 0.6, 0.1 + hash(seed, 40 + b) * 0.16, 0.25 + hash(seed, 50 + b) * 0.45]);
    return (u, w) => {
      let h = noise(u * 2.6 + seed * 3.1, w * 2.6 + seed * 1.7) * 0.55;
      for (const [x, y, r, a] of bs) h += a * Math.exp(-((u - x) ** 2 + (w - y) ** 2) / (r * r));
      const edge = Math.min(u, 1 - u, w, 1 - w);
      return h * World.ss(0, 0.12, edge);
    };
  }
  const LEVELS = Array.from({ length: 12 }, (_, i) => 0.12 + i * 0.11);

  // MARK: - Lines and splines
  /** Catmull-Rom through waypoints → flat [x,y,…]. */
  function spline(wp, per = 20) {
    const out = [];
    for (let i = 0; i < wp.length - 1; i++) {
      const p0 = wp[Math.max(0, i - 1)], p1 = wp[i], p2 = wp[i + 1], p3 = wp[Math.min(wp.length - 1, i + 2)];
      for (let s = 0; s < per; s++) {
        const t = s / per, t2 = t * t, t3 = t2 * t;
        for (let k = 0; k < 2; k++) out.push(0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
      }
    }
    out.push(...wp[wp.length - 1]);
    return out;
  }
  /** Keep the first `frac` of a polyline's length; the rest collapses onto the head (so a line can
   *  "draw itself" and still morph point-for-point with the next chapter's line). */
  function partial(pts, frac) {
    const n = pts.length / 2;
    let total = 0;
    for (let i = 1; i < n; i++) total += Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]);
    const want = total * clamp(frac), out = pts.slice();
    let acc = 0;
    for (let i = 1; i < n; i++) {
      const d = Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]);
      if (acc + d <= want) {
        acc += d;
        continue;
      }
      const t = d ? (want - acc) / d : 0;
      const hx = lerp(pts[i * 2 - 2], pts[i * 2], t), hy = lerp(pts[i * 2 - 1], pts[i * 2 + 1], t);
      for (let j = i; j < n; j++) (out[j * 2] = hx), (out[j * 2 + 1] = hy);
      break;
    }
    return out;
  }

  function rrect(g, x, y, w, h, r) {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
  }
  // MARK: - Labels and decorations
  /** Cartographic corner ticks around a box. */
  function ticks(g, x, y, w, h, L, color, lw = 1) {
    g.strokeStyle = color;
    g.lineWidth = lw;
    g.beginPath();
    for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
      g.moveTo(cx + sx * L, cy);
      g.lineTo(cx, cy);
      g.lineTo(cx, cy + sy * L);
    }
    g.stroke();
  }
  /** A small mono label in a dark pill. Returns its width. */
  function pill(g, text, x, y, col, a, font = mono(10.5)) {
    g.font = font;
    const w = g.measureText(text).width + 14;
    g.fillStyle = rgba([8, 8, 12], a * 0.85);
    rrect(g, x, y - 10, w, 20, 5);
    g.fill();
    g.strokeStyle = rgba(col, a * 0.45);
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = rgba(mix3(col, [255, 255, 255], 0.35), a);
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.fillText(text, x + 7, y);
    return w;
  }

  World.lib = { hash, noise, rgba, mix3, mono, sans, contours, plotField, LEVELS, spline, partial, rrect, ticks, pill };
})();
