/* World engine — one continuous, scroll-driven world with camera moves between chapters.
 *
 * Plain script (no modules), so the page also works opened straight from disk.
 * Layers, back to front (see index.html):
 *   sky       the colour arc of the whole page + stars
 *   overlay   a screen-space canvas chapters draw on, plus "the line" (the common thread)
 *   world     a viewport-sized map PLANE under real CSS perspective, with HTML pins that stand up
 *   stage     the HTML content of each chapter (data-in / data-out / data-fly per element)
 *
 * Chapter API (World.add):
 *   id, nav                 section id (matches data-chapter) and label in the route navigator
 *   length                  scroll length in viewport heights
 *   stops                   local positions (0..1) that ← / → step to; jump: where the navigator lands
 *   exit                    how the camera leaves: { type: through|out|pan|dive|rise|none, fx, fy }
 *   init(c)                 once; build DOM, listeners
 *   draw(ctx, S, u, vis)    paint on the overlay canvas (CSS px; camera move already applied)
 *   plane(S, u) -> pose     use the 3D plane: { tilt, rz, x, y, z, s }
 *   drawPlane(g, S, u, vis) paint the plane's canvas flat (CSS px); CSS tilts it
 *   update(S, u, vis)       position HTML (pins, labels) every frame while visible
 *   sleep()                 hide things this chapter put outside its own section (pins)
 *   thread(S, u) -> { pts:[x,y,…], dot: 0..1, alpha }   this chapter's shape of the line
 * S = { now, t, W, H, dpr, mouse:[-1..1], pointer:[x,y]|null, y }.  u = local progress (can go
 * slightly below 0 / above 1 during transitions).  World.mood = { threat, sea, dawn } feeds sound.
 */
(function () {
  "use strict";

  // MARK: - Math helpers
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ss = (a, b, x) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mixRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgbStr = (c) => `rgb(${c[0]} ${c[1]} ${c[2]})`;

  // MARK: - World state
  const W = (window.World = {
    chapters: [],
    add(c) {
      this.chapters.push(c);
    },
    ss,
    lerp,
    clamp,
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    PERSP: 1400, // must match .w-world { perspective }
    N: 96, // points per thread
    mood: {},
    // night → dawn; [progress, glow rgb, top rgb]
    sky: [
      [0, [12, 12, 14], [3, 4, 6]],
      [0.55, [16, 14, 13], [4, 4, 6]],
      [0.82, [44, 30, 16], [7, 6, 7]],
      [1, [74, 48, 22], [12, 9, 8]],
    ],
    // anything the crosshair must leave alone
    interactive: "a, button, input, label, select, textarea, [data-interactive], .w-route",
  });

  // MARK: - Accent (white-label: one call recolours page and canvases)
  W.accent = [0, 34, 255];
  W.accentLine = [71, 96, 255];
  W.accentInk = [128, 144, 255];
  W.setAccent = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    W.accent = c;
    W.accentLine = mixRgb(c, [255, 255, 255], 0.28);
    W.accentInk = mixRgb(c, [255, 255, 255], 0.5);
    const st = document.documentElement.style;
    st.setProperty("--accent", hex);
    st.setProperty("--accent-line", rgbStr(W.accentLine));
    st.setProperty("--accent-ink", rgbStr(W.accentInk));
  };

  // MARK: - Plane projection, threads and pins
  /** Plane point (plane CSS px) → screen. Mirrors the CSS transform exactly, so canvas overlays
   *  (the line, labels) can follow a tilted plane. Keep in step with the transform string below. */
  W.planeProject = (pt, x, y) => {
    const cx = W.vw / 2, cy = W.vh / 2;
    const vx = (x - cx) * pt.s, vy = (y - cy) * pt.s;
    const cz = Math.cos(pt.rz), sz = Math.sin(pt.rz);
    const rx = vx * cz - vy * sz, ry = vx * sz + vy * cz;
    const ct = Math.cos(pt.tilt), st = Math.sin(pt.tilt);
    const X = rx + pt.x, Y = ry * ct + pt.y, Z = ry * st + pt.z;
    const k = W.PERSP / (W.PERSP - Z);
    return [cx + X * k, cy + Y * k, k];
  };
  W.projectAll = (pts) => {
    const out = [];
    for (let i = 0; i < pts.length; i += 2) {
      const p = W.planeProject(W.pt, pts[i], pts[i + 1]);
      out.push(p[0], p[1]);
    }
    return out;
  };

  /** Resample a polyline to W.N points, so two threads can be morphed point by point. */
  W.resample = (pts) => {
    const n = pts.length / 2;
    const out = new Float32Array(W.N * 2);
    if (n < 2) return out;
    const acc = [0];
    for (let i = 1; i < n; i++) acc.push(acc[i - 1] + Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]));
    const total = acc[n - 1] || 1;
    let j = 0;
    for (let i = 0; i < W.N; i++) {
      const d = (i / (W.N - 1)) * total;
      while (j < n - 2 && acc[j + 1] < d) j++;
      const t = clamp((d - acc[j]) / (acc[j + 1] - acc[j] || 1));
      out[i * 2] = lerp(pts[j * 2], pts[j * 2 + 2], t);
      out[i * 2 + 1] = lerp(pts[j * 2 + 1], pts[j * 2 + 3], t);
    }
    return out;
  };

  /** Pins: HTML inside the plane that stands up out of it (pop 0 = lying flat, 1 = upright). */
  W.placePin = (el, x, y, pop, opacity) => {
    el.style.left = `${x.toFixed(1)}px`;
    el.style.top = `${y.toFixed(1)}px`;
    el.style.opacity = opacity.toFixed(3);
    el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
    // undo the plane's rotateZ, then its rotateX: pop 1 = upright and level, facing the viewer
    el.style.transform = `translate(-50%, calc(-100% - var(--stem, 40px))) rotateZ(calc(var(--rz, 0rad) * ${(-pop).toFixed(3)})) rotateX(calc(var(--tilt) * ${(-pop).toFixed(3)} + var(--wobble, 0rad) * ${pop.toFixed(3)}))`;
  };

  // MARK: - Camera moves between chapters
  function cameraMove(type, leaving, q, fx, fy, w, h) {
    const cam = { s: 1, ox: fx * w, oy: fy * h, tx: 0, ty: 0, blur: 0 };
    if (!type || type === "none" || q <= 0) return cam;
    const e = q * q * (3 - 2 * q);
    if (type === "through") cam.s = leaving ? 1 + 1.6 * e * e : 1 - 0.55 * e;
    else if (type === "out") cam.s = leaving ? 1 - 0.6 * e : 1 + 0.9 * e;
    else if (type === "pan") (cam.tx = leaving ? -w * 0.7 * e : w * 0.7 * e), (cam.s = 1 - 0.08 * e);
    else if (type === "dive") (cam.ty = leaving ? -h * 0.75 * e : h * 0.75 * e), (cam.s = leaving ? 1 + 0.25 * e : 1 - 0.1 * e);
    else if (type === "rise") (cam.ty = leaving ? h * 0.7 * e : -h * 0.7 * e), (cam.s = leaving ? 1 - 0.2 * e : 1 + 0.1 * e);
    cam.blur = 7 * e; // CSS blur on composited layers only — never ctx.filter (kills fps)
    return cam;
  }
  const camPoint = (cam, x, y) => [cam.ox + (x - cam.ox) * cam.s + cam.tx, cam.oy + (y - cam.oy) * cam.s + cam.ty];

  /** Show or fade an element of the world. A faded element is only made click-through, never
   *  visibility:hidden or inert: it stays in the tab order and the accessibility tree, and
   *  keyboard focus flies the camera to it (see "keyboard" in W.start). */
  W.fade = (el, o) => {
    el.style.opacity = o.toFixed(3);
    el.classList.toggle("is-gone", o < 0.01);
  };

  const itemEnter = (it, u) => (it.a < 0 ? 1 : ss(it.a, it.a + it.dur, u));
  const itemLeave = (it, u) => (it.b >= 9 ? 0 : ss(it.b - it.dur, it.b, u));
  const itemOpacity = (it, u) => itemEnter(it, u) * (1 - itemLeave(it, u));

  /** Fly-in/out of one HTML element by its chapter's local progress u (data-in / data-out / data-fly). */
  function animateItem(it, u) {
    const e = itemEnter(it, u);
    const x = itemLeave(it, u);
    const o = e * (1 - x);
    const f = (v) => v.toFixed(1);
    const tf = {
      depth: `translate3d(0,0,${f((1 - e) * -700 + x * 520)}px)`,
      right: `translate3d(${f((1 - e) * 240 - x * 240)}px,0,${f((1 - e) * -280)}px) rotateY(${f((1 - e) * -26 + x * 22)}deg)`,
      left: `translate3d(${f((1 - e) * -240 + x * 240)}px,0,${f((1 - e) * -280)}px) rotateY(${f((1 - e) * 26 - x * 22)}deg)`,
      pop: `rotateX(${f((1 - e) * 78)}deg) translate3d(0,${f(-x * 40)}px,0)`,
      drop: `translate3d(0,${f((1 - e) * -70 - x * 40)}px,0)`,
      none: "none",
    }[it.fly] || `translate3d(0,${f((1 - e) * 36 - x * 36)}px,0)`;
    it.el.style.transform = tf;
    W.fade(it.el, o);
  }

  // MARK: - Start: DOM wiring and chapters
  W.start = function () {
    const html = document.documentElement;
    const $ = (s) => document.querySelector(s);
    const spacer = $("[data-spacer]"), sky = $("[data-sky]"), stars = $("[data-stars]");
    const overlay = $("[data-overlay]"), ctx = overlay.getContext("2d");
    const plane = $("[data-plane]"), pcanvas = plane.querySelector("canvas"), pctx = pcanvas.getContext("2d");
    // optional chrome: a page may leave out the sky, the route navigator or the coordinates
    const routeTrack = $("[data-route-track]"), routeFill = $("[data-route-fill]");
    const routeNum = $("[data-route-num]"), routeTitle = $("[data-route-title]");
    const coords = $("[data-coords]"), fpsEl = $("[data-fps]");
    W.plane = plane;
    W.pins = plane.querySelector("[data-pins]");

    const chapters = W.chapters;
    chapters.forEach((c, i) => {
      c.el = document.querySelector(`[data-chapter="${c.id}"]`);
      c.items = [...c.el.querySelectorAll("[data-in]")].map((el) => ({
        el,
        a: Number(el.dataset.in),
        b: el.dataset.out === undefined ? 99 : Number(el.dataset.out),
        dur: el.dataset.dur === undefined ? 0.1 : Number(el.dataset.dur),
        fly: el.dataset.fly || "rise",
      }));
      if (i > 0 && W.numbers !== false) {
        // a huge chapter number far away in the depth, which you fly past
        const n = document.createElement("div");
        n.className = "w-num";
        n.setAttribute("aria-hidden", "true");
        n.textContent = String(i + 1).padStart(2, "0");
        c.el.prepend(n);
        c.num = n;
      }
      c.vis = 0;
      c.u = 0;
      c.init?.(c);
    });

    let total = 0;
    function drawStars() {
      if (!stars) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      stars.width = innerWidth * dpr;
      stars.height = innerHeight * dpr;
      const g = stars.getContext("2d");
      g.scale(dpr, dpr);
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 240; i++) {
        g.fillStyle = `rgba(236,226,210,${(0.12 + rnd() * 0.5).toFixed(2)})`;
        g.beginPath();
        g.arc(rnd() * innerWidth, rnd() * innerHeight * 0.75, 0.3 + rnd() * 1.1, 0, 6.283);
        g.fill();
      }
    }
    // The world may start below normal document content (a hero in flow): its timeline begins
    // where the spacer begins. W.origin = 0 when the world is the whole page.
    // MARK: - Layout
    function layout() {
      // phones: the address bar slides in and out while you scroll and changes innerHeight by
      // ~100 px; chapter lengths stay on a stable height so the timeline doesn't jump
      if (!W.vhStable || innerWidth !== W.vw || Math.abs(innerHeight - W.vhStable) > 160) W.vhStable = innerHeight;
      W.vw = innerWidth;
      W.vh = innerHeight;
      W.origin = spacer.offsetTop;
      let y = W.origin;
      for (const c of chapters) {
        c.start = y;
        c.len = c.length * W.vhStable;
        y += c.len;
      }
      total = y - W.origin;
      spacer.style.height = `${total + innerHeight}px`;
      routeTrack?.querySelectorAll(".w-route-dot").forEach((d, i) => (d.style.left = `${((chapters[i].start - W.origin) / total) * 100}%`));
      drawStars();
      // Keep the visitor's place through a re-layout (rotation, a real resize, content above the
      // world changing height): back to the same chapter at the same progress. Browsers differ in
      // whether they anchor the scroll themselves, so the last frame's position is the truth.
      const at = W._pos;
      if (at) {
        const t = at.c.start + at.u * at.c.len;
        if (Math.abs(scrollY - t) > 2) {
          scrollTo({ top: t, behavior: "instant" });
          W._jump?.(t);
        }
      }
    }
    const goTo = (y) => scrollTo({ top: y, behavior: W.reduced ? "auto" : "smooth" });
    W.goTo = goTo;
    W.goToChapter = (id, u = 0.04) => {
      const c = chapters.find((x) => x.id === id);
      if (c) goTo(c.start + u * c.len);
    };
    chapters.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "w-route-dot";
      b.setAttribute("aria-label", `Go to ${c.nav}`);
      b.innerHTML = `<span>${c.nav}</span>`;
      b.addEventListener("click", () => goTo(c.start + (c.jump ?? 0.02) * c.len));
      routeTrack?.appendChild(b);
    });
    layout();
    addEventListener("resize", layout);
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-goto]");
      if (!a) return;
      e.preventDefault();
      W.goToChapter(a.dataset.goto, Number(a.dataset.gotoU ?? 0.04));
    });

    // MARK: - Keyboard and swipe navigation
    // ← / → step through every stop on the page; horizontal swipes travel too
    const stops = () => chapters.flatMap((c) => (c.stops || [c.jump ?? 0.02]).map((u) => c.start + u * c.len)).sort((a, b) => a - b);
    addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, textarea, select")) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const list = stops();
      const next = e.key === "ArrowRight" ? list.find((s) => s > scrollY + 8) : [...list].reverse().find((s) => s < scrollY - 8);
      if (next !== undefined) goTo(next);
    });
    addEventListener("wheel", (e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2 && scrollBy(0, e.deltaX), { passive: true });

    // MARK: - Pointer: parallax, lens, crosshair coordinates (the line is not grabbable)
    let tmx = 0, tmy = 0, mx = 0, my = 0, pointer = null, pxs = null;
    addEventListener(
      "pointermove",
      (e) => {
        tmx = (e.clientX / innerWidth) * 2 - 1;
        tmy = (e.clientY / innerHeight) * 2 - 1;
        if (e.pointerType !== "mouse") return;
        pointer = [e.clientX, e.clientY];
        if (!coords) return;
        coords.hidden = !!e.target.closest?.(W.interactive);
        if (!coords.hidden) {
          const lat = 52.1 + (1 - e.clientY / innerHeight) * 0.42 + (sy / (total || 1)) * 0.6;
          coords.textContent = `${lat.toFixed(4)}° N  ${(4.62 + (e.clientX / innerWidth) * 0.71).toFixed(4)}° E`;
          Object.assign(coords.style, { left: `${e.clientX}px`, top: `${e.clientY}px` });
        }
      },
      { passive: true },
    );
    document.addEventListener("mouseleave", () => {
      pointer = null;
      if (coords) coords.hidden = true;
    });

    function sizeCanvas(cv) {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
      if (cv.width !== w || cv.height !== h) (cv.width = w), (cv.height = h);
      return dpr;
    }

    // MARK: - Drawing: thread and its label
    function textAlong(pts, f, text, alpha) {
      ctx.font = '10px "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace';
      ctx.fillStyle = `rgba(${W.accentInk},${(0.85 * alpha).toFixed(3)})`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // glyph slots, walking back along the line from the dot
      const slots = [];
      let pos = f * (W.N - 1) - 2.2, dirX = 0;
      for (let n = 0; n < text.length && pos > 0; n++) {
        const i = Math.floor(pos), t = pos - i;
        const ang = Math.atan2(pts[i * 2 + 3] - pts[i * 2 + 1], pts[i * 2 + 2] - pts[i * 2]);
        slots.push({ x: lerp(pts[i * 2], pts[i * 2 + 2], t), y: lerp(pts[i * 2 + 1], pts[i * 2 + 3], t), ang });
        dirX += Math.cos(ang);
        pos -= 7.4 / (Math.hypot(pts[i * 2 + 2] - pts[i * 2], pts[i * 2 + 3] - pts[i * 2 + 1]) || 1);
      }
      // one decision for the whole label: where the line runs right → left, turn every glyph
      // upright AND reverse the order, so it still reads left → right (no mirrored words)
      const flip = dirX < 0, len = text.length;
      slots.forEach((s, n) => {
        const ch = flip ? text[len - slots.length + n] : text[len - 1 - n];
        ctx.save();
        ctx.translate(s.x + Math.sin(s.ang) * 12, s.y - Math.cos(s.ang) * 12);
        ctx.rotate(s.ang + (flip ? Math.PI : 0));
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      });
    }
    function drawThread(pts, alpha, dot, label) {
      if (alpha < 0.01) return;
      const path = new Path2D();
      path.moveTo(pts[0], pts[1]);
      for (let i = 1; i < W.N; i++) path.lineTo(pts[i * 2], pts[i * 2 + 1]);
      ctx.lineJoin = ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(${W.accent},${(0.3 * alpha).toFixed(3)})`;
      ctx.lineWidth = 9;
      ctx.stroke(path);
      ctx.strokeStyle = `rgba(${W.accentLine},${alpha.toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.stroke(path);
      ctx.strokeStyle = `rgba(255,240,214,${(0.75 * alpha).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.stroke(path);
      if (dot == null) return;
      const fi = clamp(dot) * (W.N - 1), i = Math.min(W.N - 2, Math.floor(fi)), t = fi - i;
      const x = lerp(pts[i * 2], pts[i * 2 + 2], t), y = lerp(pts[i * 2 + 1], pts[i * 2 + 3], t);
      ctx.fillStyle = `rgba(${W.accent},${(0.25 * alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = `rgba(255,244,226,${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 3.6, 0, 6.283);
      ctx.fill();
      if (label) textAlong(pts, clamp(dot), label, alpha);
    }

    let sy = scrollY, frames = 0, fpsAt = performance.now(), lastIdx = -1;
    W._jump = (t) => (sy = t); // a restored position is not a camera move: no glide
    let wob = 0, wobV = 0, lastTilt = null, lastNow = performance.now();
    const D = () => innerHeight * 0.32; // half-width of a chapter transition
    /** fade-in / fade-out of chapter i when the (smoothed) scroll position is y */
    function fades(c, i, y) {
      const d = D(), end = c.start + c.len;
      // the first chapter fades in while the content above it scrolls away
      const fin = i === 0 ? (W.origin > 0 ? ss(c.start - innerHeight * 0.6, c.start - innerHeight * 0.05, y) : 1) : ss(c.start - d, c.start + d, y);
      const fout = i === chapters.length - 1 ? 1 : 1 - ss(end - d, end + d, y);
      return [fin, fout];
    }

    /* ---------- keyboard: focus travels the world ----------
       Tab reaches everything in the world (faded chapters are click-through, not hidden). When
       focus lands on something that is not in view, scroll to where its chapter shows it: the
       smoothed camera then flies there. Clicks never move the camera. */
    let viaPointer = false;
    addEventListener("pointerdown", () => (viaPointer = true), true);
    addEventListener("keydown", () => (viaPointer = false), true);
    /** how well el shows at local progress u of chapter i: 0 (gone) … 1 (fully in view) */
    function shows(c, i, el, u) {
      const [fin, fout] = fades(c, i, c.start + u * c.len);
      let s = fin * fout;
      for (const it of c.items) if (it.el.contains(el)) s *= itemOpacity(it, u);
      if (c.focusScore) s *= c.focusScore(el, u, W.S || { W: innerWidth, H: innerHeight });
      return s;
    }
    W.travelTo = (el) => {
      const i = chapters.findIndex((c) => c.el.contains(el));
      if (i < 0) return;
      const c = chapters[i], cur = (scrollY - c.start) / c.len;
      if (shows(c, i, el, cur) > 0.85) return;
      // a resting stop of the chapter if one shows it well, else the best place on a fine grid
      let best = null;
      for (const u of c.stops || []) {
        if (shows(c, i, el, u) > 0.85 && (best === null || Math.abs(u - cur) < Math.abs(best - cur))) best = u;
      }
      if (best === null) {
        let bs = -1;
        for (let k = 0; k <= 100; k++) {
          const u = k / 100, s = shows(c, i, el, u) - 0.01 * Math.abs(u - cur);
          if (s > bs) (bs = s), (best = u);
        }
      }
      scrollTo({ top: c.start + best * c.len, behavior: "instant" });
    };
    document.addEventListener("focusin", (e) => {
      if (viaPointer || W.noTravel || !e.target.closest?.(".w-stage")) return;
      W.travelTo(e.target);
    });

    // MARK: - Frame loop
    function tick(now) {
      requestAnimationFrame(tick);
      if (spacer.offsetTop !== W.origin) layout(); // content above the world changed height
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      sy += (scrollY - sy) * (W.reduced ? 1 : 0.11); // smoothed scroll = buttery camera
      if (Math.abs(scrollY - sy) < 0.3) sy = scrollY;
      mx += (tmx - mx) * 0.045;
      my += (tmy - my) * 0.045;
      pxs = pointer ? (pxs ? [lerp(pxs[0], pointer[0], 0.18), lerp(pxs[1], pointer[1], 0.18)] : pointer.slice()) : null;

      const dpr = sizeCanvas(overlay);
      const S = { now, t: W.reduced ? 12 : now / 1000, W: innerWidth, H: innerHeight, dpr, mouse: W.reduced ? [0, 0] : [mx, -my], pointer: W.reduced ? null : pxs, y: sy };
      W.S = S;
      const g = clamp((sy - W.origin) / (total || 1));
      W.mood = { threat: 0, sea: 0, dawn: 0 };

      // sky
      let k = 0;
      if (sky) {
      while (k < W.sky.length - 2 && g > W.sky[k + 1][0]) k++;
      const [g0, a0, b0] = W.sky[k], [g1, a1, b1] = W.sky[k + 1];
      const st = clamp((g - g0) / (g1 - g0));
      sky.style.setProperty("--sky-glow", rgbStr(mixRgb(a0, a1, st)));
      sky.style.setProperty("--sky-top", rgbStr(mixRgb(b0, b1, st)));
      sky.style.setProperty("--dawn", ss(0.88, 1, g).toFixed(3));
      if (stars) stars.style.opacity = ((1 - ss(0.45, 0.92, g)) * (0.85 + 0.15 * Math.sin(S.t * 0.7))).toFixed(3);
      }

      // visibility, local progress and camera move per chapter
      chapters.forEach((c, i) => {
        [c.fin, c.fout] = fades(c, i, sy);
        c.vis = c.fin * c.fout;
        c.u = (sy - c.start) / c.len;
        const ex = c.exit || {}, inMove = i > 0 ? chapters[i - 1].exit || {} : {};
        c.cam = W.reduced
          ? cameraMove("none", false, 0, 0.5, 0.5, S.W, S.H)
          : c.fout < 1
            ? cameraMove(ex.type, true, 1 - c.fout, ex.fx ?? 0.5, ex.fy ?? 0.5, S.W, S.H)
            : cameraMove(inMove.type, false, 1 - c.fin, inMove.fx2 ?? 0.5, inMove.fy2 ?? 0.5, S.W, S.H);
      });
      const live = chapters.filter((c) => c.vis > 0.001);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, S.W, S.H);

      // the plane: weighted blend of every visible chapter's pose (so poses morph into each other)
      const planeCh = live.filter((c) => c.plane);
      if (planeCh.length) {
        const wsum = planeCh.reduce((s, c) => s + c.vis, 0);
        const pt = { tilt: 0, rz: 0, x: 0, y: 0, z: 0, s: 0 };
        for (const c of planeCh) {
          const p = c.plane(S, c.u), cam = c.cam;
          p.s *= cam.s;
          p.x += cam.tx + (cam.ox - S.W / 2) * (1 - cam.s);
          p.y += cam.ty + (cam.oy - S.H / 2) * (1 - cam.s);
          for (const key in pt) pt[key] += p[key] * (c.vis / wsum);
        }
        W.pt = pt;
        if (lastTilt !== null && dt > 0) {
          // pins hang on a spring: when the map moves they sway and settle
          wobV += (-90 * wob - 9 * wobV - ((pt.tilt - lastTilt) / dt) * 14) * dt;
          wob += wobV * dt;
        }
        lastTilt = pt.tilt;
        plane.style.visibility = "visible";
        plane.style.transform = `translate3d(${pt.x.toFixed(2)}px,${pt.y.toFixed(2)}px,${pt.z.toFixed(2)}px) rotateX(${pt.tilt.toFixed(4)}rad) rotateZ(${pt.rz.toFixed(4)}rad) scale(${pt.s.toFixed(4)})`;
        plane.style.setProperty("--tilt", `${pt.tilt.toFixed(4)}rad`);
        plane.style.setProperty("--rz", `${pt.rz.toFixed(4)}rad`);
        plane.style.setProperty("--wobble", `${clamp(wob, -0.6, 0.6).toFixed(4)}rad`);
        const blur = Math.max(...planeCh.map((c) => c.cam.blur));
        plane.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : "";
        const pdpr = sizeCanvas(pcanvas);
        pctx.setTransform(pdpr, 0, 0, pdpr, 0, 0);
        pctx.clearRect(0, 0, S.W, S.H);
        for (const c of planeCh) {
          pctx.save();
          pctx.globalAlpha = c.vis;
          c.drawPlane(pctx, S, c.u, c.vis);
          pctx.restore();
        }
      } else {
        W.pt = null;
        lastTilt = null;
        plane.style.visibility = "hidden";
      }

      for (const c of live) {
        if (!c.draw) continue;
        const cam = c.cam;
        ctx.save();
        ctx.globalAlpha = c.vis;
        ctx.translate(cam.ox + cam.tx, cam.oy + cam.ty);
        ctx.scale(cam.s, cam.s);
        ctx.translate(-cam.ox, -cam.oy);
        c.draw(ctx, S, c.u, c.vis);
        ctx.restore();
      }

      for (const c of chapters) {
        if (c.vis <= 0.001 && c.hidden) continue;
        c.hidden = c.vis <= 0.001;
        c.el.style.opacity = c.vis.toFixed(3);
        // Chapters that are mostly faded (also the first one fading in over the platform) take no
        // pointer input, so no invisible card or button sits over what you see (e.g. the platform
        // tiles after scrolling back up). They are NOT inert or hidden: keyboard and screen-reader
        // users can still reach them, and focus flies the camera there (keyboard, above).
        c.el.classList.toggle("is-live", c.vis >= 0.5);
        const cam = c.cam, moving = cam.s !== 1 || cam.tx || cam.ty;
        c.el.style.transformOrigin = `${cam.ox}px ${cam.oy}px`;
        c.el.style.transform = moving ? `translate3d(${cam.tx.toFixed(1)}px,${cam.ty.toFixed(1)}px,0) scale(${cam.s.toFixed(4)})` : "";
        c.el.style.filter = cam.blur > 0.3 ? `blur(${cam.blur.toFixed(1)}px)` : "";
        // glass cards (backdrop-filter) under a scaled + blurred chapter are re-rendered every
        // frame and tank the fps; drop the glass while the camera moves (world-h.css)
        const mv = !!moving || cam.blur > 0.3;
        if (mv !== c.moving) c.el.classList.toggle("w-moving", (c.moving = mv));
        if (c.hidden) {
          c.sleep?.();
          continue;
        }
        for (const it of c.items) animateItem(it, c.u);
        if (c.num) {
          c.num.style.transform = `translate3d(0,-50%,${lerp(-1700, 700, clamp(c.u)).toFixed(0)}px)`;
          c.num.style.opacity = (0.5 * ss(0, 0.25, c.u) * (1 - ss(0.75, 1, c.u))).toFixed(3);
        }
        c.update?.(S, c.u, c.vis);
      }

      // the line: each chapter's thread moves with its camera, then neighbours are morphed
      const th = live
        .map((c) => {
          const t = c.thread?.(S, c.u);
          if (!t) return null;
          const pts = W.resample(t.pts);
          for (let i = 0; i < W.N; i++) {
            const [x, y] = camPoint(c.cam, pts[i * 2], pts[i * 2 + 1]);
            pts[i * 2] = x;
            pts[i * 2 + 1] = y;
          }
          return { c, t, pts };
        })
        .filter(Boolean);
      const cur = chapters.reduce((best, c) => (c.vis > best.vis ? c : best), chapters[0]);
      const idx = chapters.indexOf(cur);
      const label = cur.label || `${String(idx + 1).padStart(2, "0")} · ${cur.nav.toUpperCase()}`;
      let line = null;
      if (th.length === 1) {
        line = th[0].pts;
        drawThread(line, (th[0].t.alpha ?? 1) * th[0].c.vis, th[0].t.dot, label);
      } else if (th.length >= 2) {
        const [A, B] = th;
        const w = ss(0, 1, B.c.vis / (A.c.vis + B.c.vis));
        line = new Float32Array(W.N * 2);
        for (let i = 0; i < line.length; i++) line[i] = lerp(A.pts[i], B.pts[i], w);
        const dot = A.t.dot != null && B.t.dot != null ? lerp(A.t.dot, B.t.dot, w) : w > 0.5 ? B.t.dot : A.t.dot;
        drawThread(line, lerp(A.t.alpha ?? 1, B.t.alpha ?? 1, w), dot, label);
      }

      if (idx !== lastIdx) {
        if (lastIdx !== -1) W.audio?.whoosh();
        lastIdx = idx;
        if (routeTitle) routeTitle.textContent = cur.nav;
        if (routeNum) routeNum.textContent = String(idx + 1).padStart(2, "0");
        routeTrack?.querySelectorAll(".w-route-dot").forEach((dd, i) => dd.classList.toggle("is-current", i === idx));
        W.onChapter?.(cur, idx);
      }
      W.presence = chapters[0].fin;
      html.classList.toggle("in-world", W.presence > 0.02);
      W.audio?.update({ night: 1 - ss(0.55, 1, g), ...W.mood });
      if (routeFill) routeFill.style.width = `${(g * 100).toFixed(2)}%`;
      W.afterFrame?.(S, live);
      // where the visitor is in the world (for layout() to restore); null above the world
      const ry = scrollY, inC = ry >= W.origin ? chapters.find((c) => ry < c.start + c.len) || chapters[chapters.length - 1] : null;
      W._pos = inC ? { c: inC, u: (ry - inC.start) / inC.len } : null;

      frames++;
      if (fpsEl && now - fpsAt > 500) {
        fpsEl.textContent = `${Math.round((frames * 1000) / (now - fpsAt))} fps`;
        frames = 0;
        fpsAt = now;
      }
    }
    requestAnimationFrame(tick);
  };
})();
