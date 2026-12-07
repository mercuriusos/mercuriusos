/* prototype-h — the rest of the page as one world, in the style of the hero.
 *
 * The protagonist is the page-wide vortex (vortex-g.js). Every chapter gives it a pose and the
 * poses blend while you travel, with the engine's camera moves applied to it too:
 *   workflow  set back behind the live dashboard            (exit: through the dashboard)
 *   steps     on its side: the source of a timeline; four agent stations pass by  (rise)
 *   loop      straight down, a black hole; the four loop steps orbit it            (dive)
 *   roi       upright, an hourglass; moving a slider charges it                    (pan)
 *   case      small, riding down a line from step to step                          (out)
 *   pricing   a whirlpool under the plans                                          (rise)
 *   faq       calm, low on the left; ends on the closing CTA band                   (rise)
 *   demo      a horizon at dawn, with the footer
 * The thread (engine) is one gold line that morphs: timeline → orbit → scale → line → horizon.
 * All copy is the page's own markup (data-c keys), so main.js keeps working in every language.
 */
(function () {
  "use strict";
  // MARK: - Setup and helpers
  const { ss, lerp, clamp } = World;
  const { rgba, mono, spline, partial } = World.lib;
  const GOLD = [197, 138, 50], HI = [246, 215, 154], WHITE = [236, 230, 220];
  const VG = (window.VG = window.VG || { pose: null, w: 0 });
  World.numbers = false; // the page uses (05)-style mono indices, not giant outlined numbers
  World.setAccent("#c58a32");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = () => (document.documentElement.lang || "nl").slice(0, 2);
  const I18N = {
    example: {
      nl: "Voorbeeld · gesimuleerde run", en: "Example · simulated run", no: "Eksempel · simulert kjøring",
      sv: "Exempel · simulerad körning", da: "Eksempel · simuleret kørsel", fi: "Esimerkki · simuloitu ajo",
    },
  };
  const SB = (S) => VG.SB || Math.min(S.H * 0.36, S.W * 0.27);
  let CL = 0; // left edge of the page container (px)
  const rectOf = (el) => (el ? el.getBoundingClientRect() : null);
  // "phone" = the stacked layout: phones, and portrait tablets (same breakpoints as world-h.css)
  const stacked = (w, h) => w < 760 || (w < 1100 && h > w);
  const phone = (S) => stacked(S.W, S.H);
  /** layout bottom of an element inside its chapter (ignores running fly-in transforms) */
  const bottomOf = (el) => {
    let y = el.offsetHeight;
    for (let n = el; n && !n.classList.contains("w-chapter"); n = n.offsetParent) y += n.offsetTop;
    return y;
  };
  /** content taller than the screen glides up while you scroll through the chapter (no shrinking) */
  const glideOver = (el, S) => Math.max(0, el.offsetTop + el.offsetHeight - S.H);
  function glide(el, S, u, a, b) {
    const over = glideOver(el, S);
    el.style.transform = over > 1 ? `translate3d(0,${(-over * ss(a, b, u)).toFixed(1)}px,0)` : "";
  }
  /** keyboard focus (engine.js): 1 if target, inside a gliding box, is on screen at progress u */
  const headerH = () => $(".site-header")?.offsetHeight || 72;
  function glideFits(box, target, S, u, a, b) {
    if (!box.contains(target)) return 1;
    let top = 0;
    for (let n = target; n && !n.classList.contains("w-chapter"); n = n.offsetParent) top += n.offsetTop;
    top -= glideOver(box, S) * ss(a, b, u);
    // taller than the screen: its top in view is enough
    return top >= headerH() + 8 && (top + target.offsetHeight <= S.H - 8 || target.offsetHeight > S.H - headerH() - 16) ? 1 : 0.2;
  }

  // MARK: - Shared: the vortex pose for a chapter, with defaults
  const POSE0 = { disk: 0.2, streams: 0, op: 0.4, pitch: 0.42, roll: 0, hole: 0, hud: 0.25, hero: 0, stick: 0 };
  const pose = (o) => Object.assign({}, POSE0, o);

  /** chapter label for the thread + the side rail: (05) · ROI-CALCULATOR */
  function label(c) {
    const eb = $(".w-idx", c.el);
    return eb ? `(${eb.dataset.idx}) · ${eb.textContent.trim().toUpperCase()}` : "";
  }

  // MARK: - Line-work helpers
  function line(g, pts, col, a, w = 1) {
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.strokeStyle = rgba(col, a);
    g.lineWidth = w;
    g.stroke();
  }
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
  }
  function glowDot(g, x, y, r, a) {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rgba([255, 244, 222], a));
    gr.addColorStop(0.25, rgba(HI, a * 0.6));
    gr.addColorStop(1, rgba(GOLD, 0));
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function ticks(g, x, y, w, h, L, col, a) {
    g.strokeStyle = rgba(col, a);
    g.lineWidth = 1;
    g.beginPath();
    for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
      g.moveTo(cx + sx * L, cy);
      g.lineTo(cx, cy);
      g.lineTo(cx, cy + sy * L);
    }
    g.stroke();
  }

  // MARK: - 03 · Workflow
  // The live dashboard; one line runs in from the left into its master video
  let played = false;
  World.add({
    id: "workflow",
    nav: "Workflow",
    length: 2.2,
    jump: 0.12,
    stops: [0.12],
    exit: { type: "through", fx: 0.7, fy: 0.5 },
    init(c) {
      c.src = $(".mock__source", c.el);
      c.mock = $(".w-mock", c.el);
      c.mockIn = $(".mock", c.el);
      c.copy = $(".w-copy", c.el);
    },
    get label() {
      return label(this);
    },
    vortex(S, u) {
      if (phone(S)) return pose({ cx: S.W * 0.5, cy: S.H * 0.7, S: SB(S) * 0.95, op: 0.32, disk: 0.3, pitch: 0.5 });
      return pose({ cx: S.W * 0.7, cy: S.H * 0.53, S: SB(S) * 1.15, op: 0.34, disk: 0.3, pitch: 0.5 });
    },
    update(S, u) {
      // the simulated run starts when you arrive (main.js autoplayed it unseen at load)
      if (!played && u > -0.02) {
        played = true;
        $("[data-demo-replay]", this.el)?.click();
      }
    },
    thread(S, u) {
      if (phone(S)) {
        // phones: a short drop from the copy into the dashboard below it
        const m = rectOf(this.mockIn), y0 = bottomOf(this.copy) + 12;
        if (!m || !m.width) return null;
        return { pts: partial([S.W * 0.5, y0, S.W * 0.5, m.top - 4], ss(-0.1, 0.12, u)), dot: 1 };
      }
      const r = rectOf(this.src);
      if (!r || !r.width) return null;
      const y0 = S.H * 0.88, x1 = r.left + 2, y1 = r.top + r.height / 2;
      const pts = spline([[-40, y0], [S.W * 0.25, y0], [x1 - 120, y0 - 10], [x1 - 40, y1 + 30], [x1, y1]], 14);
      return { pts: partial(pts, ss(-0.1, 0.12, u)), dot: 1 };
    },
  });

  // MARK: - 03 · The four agents
  // Stations along a timeline that pours out of the vortex
  const N = 4, SPAN = 0.82;
  const stations = (S, u) => {
    const seg = clamp(u / SPAN, 0, 0.9999) * N, i = Math.floor(seg), f = seg - i;
    const pos = Math.min(N - 1, i + ss(0.6, 1, f)), step = S.W * 0.9;
    const a = Array.from({ length: N }, (_, k) => (k < i ? 1 : k > i ? 0 : clamp(f / 0.6)));
    return { pos, a, step, dx: a.map((_, k) => (k - pos) * step) };
  };
  const MOTIF = [
    // 1 · Ingest: the retention curve of the 12:40 video; the scan finds three golden moments
    (g, S, cx, cy, a, t, k) => {
      const w = 460 * k, h = 170 * k, x0 = cx - w / 2, y0 = cy + h / 2, GM = [0.2, 0.48, 0.76];
      const f = (x) => 0.82 - 0.42 * x + GM.reduce((s, p) => s + 0.34 * Math.exp(-(((x - p) / 0.035) ** 2)), 0) + 0.03 * Math.sin(x * 40);
      const pts = [];
      for (let i = 0; i <= 120; i++) pts.push(x0 + (w * i) / 120, y0 - f(i / 120) * h);
      g.setLineDash([2, 4]);
      line(g, [x0, y0, x0 + w, y0], WHITE, 0.25);
      g.setLineDash([]);
      line(g, pts, WHITE, 0.5, 1.2);
      const scan = clamp(a * 1.15);
      line(g, partial(pts, scan), HI, 0.95, 1.6);
      GM.forEach((p, j) => {
        if (scan < p) return;
        const x = x0 + w * p, y = y0 - f(p) * h, on = ss(p, p + 0.08, scan);
        g.fillStyle = rgba(GOLD, 0.18 * on);
        g.fillRect(x - w * 0.035, y, w * 0.07, y0 - y);
        glowDot(g, x, y, 26 * k, on);
        g.fillStyle = rgba(HI, on);
        g.font = mono(10);
        g.textAlign = "center";
        g.fillText(`0${j + 1}`, x, y - 14 * k);
      });
      const px = x0 + w * scan;
      line(g, [px, y0 + 8, px, y0 - h * 1.15], HI, 0.6 * (1 - ss(0.95, 1, scan)));
      g.fillStyle = rgba(WHITE, 0.45);
      g.font = mono(10);
      g.textAlign = "left";
      g.fillText("00:00", x0, y0 + 18);
      g.textAlign = "right";
      g.fillText("12:40", x0 + w, y0 + 18);
    },
    // 2 · Video: three 9:16 cuts drop out of the 16:9 strip, with subtitles
    (g, S, cx, cy, a, t, k) => {
      const fw = 64 * k, fh = 36 * k, gap = 8 * k, n = 7, sx = cx - (n * (fw + gap)) / 2, sy = cy - 110 * k;
      for (let i = 0; i < n; i++) {
        const cut = i === 1 || i === 3 || i === 5;
        g.setLineDash(cut ? [] : [3, 3]);
        g.strokeStyle = rgba(cut ? HI : WHITE, cut ? 0.8 : 0.3);
        g.lineWidth = 1;
        g.strokeRect(sx + i * (fw + gap), sy, fw, fh);
      }
      g.setLineDash([]);
      [1, 3, 5].forEach((i, j) => {
        const d = ss(0.1 + j * 0.2, 0.5 + j * 0.2, a), x = sx + i * (fw + gap) + fw / 2, w = lerp(fw, 70 * k, d), h = lerp(fh, 124 * k, d);
        const y = lerp(sy, sy + 70 * k, d);
        line(g, [x, sy + fh, x, y], HI, 0.4 * d);
        rr(g, x - w / 2, y, w, h, 6 * k);
        g.fillStyle = rgba([12, 10, 8], 0.9);
        g.fill();
        g.strokeStyle = rgba(HI, 0.85);
        g.lineWidth = 1.2;
        g.stroke();
        if (d > 0.9) {
          g.fillStyle = rgba(WHITE, 0.7);
          g.fillRect(x - w * 0.32, y + h * 0.7, w * 0.64, 3);
          g.fillRect(x - w * 0.22, y + h * 0.7 + 7, w * 0.44, 3);
          line(g, [x - w / 2 + 6, y + h - 8, x - w / 2 + 6 + (w - 12) * ((t * 0.3 + j * 0.3) % 1), y + h - 8], GOLD, 1, 2);
        }
      });
    },
    // 3 · B2B: a carousel fans out; CRM nodes feed it
    (g, S, cx, cy, a, t, k) => {
      const s = 92 * k;
      for (let i = 4; i >= 0; i--) {
        const d = ss(i * 0.12, 0.35 + i * 0.12, a), x = cx + 30 * k + (i - 2) * 46 * k * d, y = cy - s / 2 - i * 4 * k * d;
        g.save();
        g.translate(x, y + s / 2);
        g.rotate((i - 2) * 0.09 * d);
        rr(g, -s / 2, -s / 2, s, s, 6 * k);
        g.fillStyle = "rgba(12,10,8,0.95)";
        g.fill();
        g.strokeStyle = rgba(i === 2 ? HI : WHITE, i === 2 ? 0.9 : 0.4);
        g.lineWidth = 1;
        g.stroke();
        g.fillStyle = rgba(WHITE, 0.5);
        g.fillRect(-s * 0.32, -s * 0.18, s * 0.5, 3);
        g.fillRect(-s * 0.32, -s * 0.06, s * 0.64, 3);
        g.fillRect(-s * 0.32, s * 0.06, s * 0.4, 3);
        g.restore();
      }
      ["HubSpot", "Salesforce"].forEach((name, j) => {
        const nx = cx - 230 * k, ny = cy - 50 * k + j * 100 * k, on = ss(0.3 + j * 0.15, 0.6 + j * 0.15, a);
        g.setLineDash([3, 5]);
        g.lineDashOffset = -t * 20;
        line(g, [nx + 10, ny, cx - 60 * k, cy], GOLD, 0.7 * on);
        g.setLineDash([]);
        g.lineDashOffset = 0;
        g.beginPath();
        g.arc(nx, ny, 6, 0, 6.283);
        g.fillStyle = rgba(HI, on);
        g.fill();
        g.fillStyle = rgba(WHITE, 0.7 * on);
        g.font = mono(10.5);
        g.textAlign = "right";
        g.fillText(name, nx - 14, ny + 4);
      });
    },
    // 4 · Context: a discussion on X; a sharp suggested reply slides in; a question goes to support
    (g, S, cx, cy, a, t, k) => {
      const w = 300 * k, x = cx - w / 2;
      [0, 1, 2].forEach((i) => {
        const y = cy - 130 * k + i * 56 * k, on = ss(i * 0.12, 0.25 + i * 0.12, a), off = (i % 2) * 30 * k;
        rr(g, x + off, y, w - 30 * k, 44 * k, 12 * k);
        g.fillStyle = rgba([14, 14, 16], 0.9 * on);
        g.fill();
        g.strokeStyle = rgba(WHITE, 0.25 * on);
        g.stroke();
        g.fillStyle = rgba(WHITE, 0.45 * on);
        g.fillRect(x + off + 14 * k, y + 14 * k, (w - 90 * k) * (0.9 - i * 0.15), 3);
        g.fillRect(x + off + 14 * k, y + 25 * k, (w - 90 * k) * 0.5, 3);
      });
      const r = ss(0.5, 0.8, a), ry = cy + 40 * k;
      rr(g, x + 30 * k + (1 - r) * 60, ry, w - 30 * k, 50 * k, 12 * k);
      g.fillStyle = rgba([24, 18, 10], 0.95 * r);
      g.fill();
      g.strokeStyle = rgba(HI, 0.9 * r);
      g.lineWidth = 1.3;
      g.stroke();
      g.fillStyle = rgba(HI, 0.9 * r);
      g.fillRect(x + 48 * k + (1 - r) * 60, ry + 16 * k, (w - 100 * k) * 0.8, 3);
      g.fillRect(x + 48 * k + (1 - r) * 60, ry + 28 * k, (w - 100 * k) * 0.55, 3);
      glowDot(g, x + 30 * k + (1 - r) * 60, ry + 25 * k, 18 * k, r * (0.6 + 0.4 * Math.sin(t * 3)));
      const q = ss(0.75, 1, a), qy = cy + 120 * k;
      rr(g, x, qy, 120 * k, 34 * k, 10 * k);
      g.strokeStyle = rgba(WHITE, 0.35 * q);
      g.lineWidth = 1;
      g.stroke();
      g.setLineDash([3, 4]);
      line(g, [x + 126 * k, qy + 17 * k, x + w - 40 * k, qy + 17 * k], GOLD, 0.8 * q);
      g.setLineDash([]);
      g.strokeStyle = rgba(HI, q);
      g.strokeRect(x + w - 36 * k, qy + 4 * k, 30 * k, 26 * k);
      line(g, [x + w - 36 * k, qy + 4 * k, x + w - 21 * k, qy + 17 * k, x + w - 6 * k, qy + 4 * k], HI, q);
    },
  ];
  World.add({
    id: "steps",
    nav: "Agents",
    length: 3.6,
    jump: 0.04,
    stops: [0.05, 0.27, 0.48, 0.68, 0.92],
    exit: { type: "rise" },
    init(c) {
      c.cards = $$("[data-station]", c.el);
      c.clock = $("[data-clock]", c.el);
    },
    get label() {
      return label(World.chapters[0]);
    },
    ty: (S) => S.H * (phone(S) ? 0.9 : 0.84),
    mx: (S) => S.W * (phone(S) ? 0.5 : 0.69), // where a station's drawing and marker sit
    vortex(S, u) {
      // on its side: the outflow pours to the right, into the timeline
      return pose({ cx: S.W * (phone(S) ? 0.03 : 0.07), cy: this.ty(S), S: SB(S) * (phone(S) ? 0.55 : 1.05), op: 0.95, disk: 0.08, pitch: 0.6, roll: -Math.PI / 2, hud: 0.4 });
    },
    draw(g, S, u, vis) {
      const st = stations(S, u), k = Math.min(1.1, Math.min(S.W, S.H * 1.6) / 1300), fade = 1 - ss(0.82, 0.88, u);
      st.dx.forEach((dx, i) => {
        if (Math.abs(dx) > S.W * 1.2) return;
        g.save();
        g.globalAlpha *= (1 - ss(0.4, 1, Math.abs(dx) / st.step)) * fade;
        // phones: the drawing sits between this station's card and the timeline, scaled to fit
        let cy = S.H * 0.44, kk = k, top = S.H * 0.66;
        if (phone(S)) {
          const cb = this.cards[i].offsetTop + this.cards[i].offsetHeight;
          cy = (cb + this.ty(S)) / 2 - 6;
          kk = clamp(Math.min((this.ty(S) - cb - 70) / 330, S.W / 640), 0.36, 0.8);
          top = cb + 10;
          // small phones + a long step text: no room for a drawing, the card says it all
          if (this.ty(S) - cb < 170) g.globalAlpha = 0;
        }
        // the CRM drawing (3) has its labels on the left: on phones it moves right to keep them on screen
        MOTIF[i](g, S, this.mx(S) + dx + (phone(S) && i === 2 ? S.W * 0.1 : 0), cy, st.a[i], S.t, kk);
        g.restore();
        // station marker on the timeline
        const x = this.mx(S) + dx, y = this.ty(S);
        g.globalAlpha = vis * fade;
        g.fillStyle = "#05070a";
        g.strokeStyle = rgba(HI, 0.9);
        g.beginPath();
        g.arc(x, y, 10, 0, 6.283);
        g.fill();
        g.stroke();
        g.font = mono(10);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = rgba(HI, 1);
        g.fillText(String(i + 1), x, y + 0.5);
        g.textBaseline = "alphabetic";
        if (!phone(S)) line(g, [x, y - 12, x, top], GOLD, 0.35 * (1 - ss(0.2, 0.6, Math.abs(dx) / st.step)));
        g.globalAlpha = vis;
      });
    },
    update(S, u) {
      const st = stations(S, u), fade = 1 - ss(0.8, 0.86, u);
      this.cards.forEach((el, i) => {
        const dx = st.dx[i], o = (1 - ss(0.3, 0.75, Math.abs(dx) / st.step)) * fade;
        World.fade(el, o);
        el.style.transform = `translate3d(${dx.toFixed(1)}px,0,${(-Math.abs(dx) * 0.45).toFixed(1)}px) rotateY(${((-dx / S.W) * 28).toFixed(2)}deg)`;
      });
      const sec = Math.round(clamp(u / SPAN) * 292); // the simulated run is done after 4:52 (content.js hero.demo)
      this.clock.textContent = `T+ ${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
    },
    thread(S, u) {
      const st = stations(S, u), y = this.ty(S), x0 = S.W * (phone(S) ? 0.03 : 0.07), pts = [];
      for (let x = x0; x <= S.W + 40; x += 18) pts.push(x, y + Math.sin((x + st.pos * st.step) * 0.01) * 3);
      return { pts, dot: clamp((this.mx(S) - x0) / (S.W + 40 - x0)) };
    },
  });

  // MARK: - 04 · Feedback loop
  // Straight down the vortex; the four steps orbit it
  World.add({
    id: "loop",
    nav: "Feedback Loop",
    length: 2.2,
    jump: 0.3,
    stops: [0.3, 0.6],
    exit: { type: "dive", fx: 0.68, fy: 0.52 },
    init(c) {
      c.steps = $$("[data-ostep]", c.el).sort((a, b) => a.dataset.ostep - b.dataset.ostep);
      c.copy = $(".loop__copy", c.el);
    },
    get label() {
      return label(this);
    },
    geo(S, u) {
      const o = { rot: -Math.PI / 2 - u * 0.5, act: clamp((u - 0.1) / 0.75) * 4 };
      if (phone(S)) {
        // the orbit fills the space under the copy; labels take ~94 px above + below it
        const top = bottomOf(this.copy) + 8, avail = S.H - top - 16;
        o.R = clamp((avail - 100) / 2.36, 60, S.W * 0.27);
        return Object.assign(o, { cx: S.W * 0.5, cy: top + 30 + 1.18 * o.R });
      }
      return Object.assign(o, { cx: S.W * 0.71, cy: S.H * 0.54, R: Math.min(S.H * 0.3, S.W * 0.18) });
    },
    vortex(S, u) {
      const o = this.geo(S, u);
      return pose({ cx: o.cx, cy: o.cy, S: o.R * 1.05, op: 0.7, disk: 0.12, pitch: 1.53, hole: 0.16, hud: 0.2 });
    },
    update(S, u) {
      const o = this.geo(S, u), col = this.copy.closest(".w-left");
      this.copyRight = col.offsetLeft + col.offsetWidth;
      this.steps.forEach((el, k) => {
        const th = o.rot + (k * Math.PI) / 2, half = (el.offsetWidth || 190) / 2;
        // never on the copy: on desktop the left edge is the copy column's right edge
        const minX = phone(S) ? half + 6 : this.copyRight + half + 12;
        const x = clamp(o.cx + Math.cos(th) * o.R * 1.22, minX, S.W - half - 6), y = o.cy + Math.sin(th) * o.R * 1.18;
        const pop = ss(0.02 + k * 0.05, 0.14 + k * 0.05, u) * (1 - ss(0.9, 1, u));
        el.style.opacity = pop.toFixed(3);
        el.style.transform = `translate3d(${(x - half).toFixed(1)}px,${(y - 24 + (1 - pop) * 14).toFixed(1)}px,0)`;
        el.classList.toggle("is-on", Math.floor(o.act) === k || (o.act >= 4 && k === 3));
      });
    },
    thread(S, u) {
      const o = this.geo(S, u), pts = [];
      for (let i = 0; i <= 96; i++) {
        const th = o.rot + (i / 96) * Math.PI * 2;
        pts.push(o.cx + Math.cos(th) * o.R * 1.22, o.cy + Math.sin(th) * o.R * 1.18);
      }
      return { pts: partial(pts, ss(-0.05, 0.3, u)), dot: clamp(o.act / 4) * 0.98 + 0.01 };
    },
  });

  // MARK: - 05 · ROI
  // The vortex as an hourglass; the line runs from its neck to the money
  World.add({
    id: "roi",
    nav: "ROI",
    get length() {
      return stacked(innerWidth, innerHeight) ? 2 : 1.0; // phones: the calculator glides
    },
    jump: 0.5,
    stops: [0.5],
    exit: { type: "pan" },
    init(c) {
      c.calc = $(".roi", c.el);
      c.box = $(".w-roi", c.el);
      c.head = $(".w-roi__head", c.el);
      c.now = $("[data-roi-now]", c.el);
      c.after = $("[data-roi-after]", c.el);
      $$("[data-roi-input]", c.el).forEach((inp) => inp.addEventListener("input", () => VG.kick?.(0.9)));
    },
    get label() {
      return label(this);
    },
    neck(S) {
      if (phone(S)) {
        // beside the heading, and it glides away with it (it must not sit on the sliders)
        const h = rectOf(this.head);
        return [S.W * 0.86, h && h.height ? h.top + 70 : S.H * 0.17];
      }
      return S.W < 1100 ? [S.W * 0.86, S.H * 0.2] : [Math.max(CL + 150, S.W * 0.15), S.H * (S.H < 820 ? 0.8 : 0.76)];
    },
    vortex(S, u) {
      const [cx, cy] = this.neck(S);
      return pose({ cx, cy, S: SB(S) * (phone(S) ? 0.3 : S.W < 1100 ? 0.35 : S.H < 820 ? 0.42 : 0.5), op: 0.8, disk: 0.12, pitch: 0.3, hud: 0.35 });
    },
    update(S, u) {
      glide(this.box, S, u, 0.1, 0.86); // phones only: on desktop it fits, so nothing moves
    },
    focusScore(el, u, S) {
      return glideFits(this.box, el, S, u, 0.1, 0.86);
    },
    thread(S, u) {
      const calc = rectOf(this.calc);
      if (!calc || !calc.width) return null;
      // from the hourglass's neck, down and along under the calculator: a scale whose dot sits at
      // the share of the handwork that is taken over (read from the page's own result bars)
      const [nx, ny] = this.neck(S), y0 = calc.bottom + (phone(S) ? 20 : 26), y = Math.min(S.H - 18, y0), x1 = calc.right;
      const now = parseFloat(this.now?.textContent) || 1, after = parseFloat(this.after?.textContent) || 0, share = clamp(1 - after / now);
      if (phone(S)) {
        // down the right margin, then right → left under the calculator; hidden until its bottom is in view
        const pts = spline([[nx, ny + 30], [S.W - 8, ny + 110], [S.W - 8, y - 40], [calc.right - 30, y], [calc.left, y]], 14);
        return { pts: partial(pts, ss(-0.05, 0.25, u)), dot: 1 - 0.42 * share, alpha: 1 - ss(S.H - 60, S.H - 16, y0) };
      }
      const pts = spline([[nx, ny], [nx + 30, lerp(ny, y, 0.7)], [nx + 110, y], [calc.left, y], [x1, y]], 14);
      const startF = 0.22; // roughly where the line meets the calculator
      return { pts: partial(pts, ss(-0.05, 0.25, u)), dot: lerp(startF, 1, share), alpha: 1 };
    },
  });

  // MARK: - 06 · SaaS use case
  // Down a line, one step at a time; the vortex rides along
  const NC = 5, CSPAN = 0.84;
  const cpos = (u) => {
    const seg = clamp(u / CSPAN, 0, 0.9999) * NC, i = Math.floor(seg), f = seg - i;
    return Math.min(NC - 1, i + ss(0.62, 1, f));
  };
  const CASE0 = 0.22; // phones: the steps start here; before it the story and the number fill the screen
  const cu = (S, u) => (phone(S) ? clamp((u - CASE0) / (CSPAN - CASE0)) * CSPAN : u);
  const caseShow = (S, u) => (phone(S) ? ss(CASE0 - 0.06, CASE0 + 0.03, u) : 1);
  World.add({
    id: "case",
    nav: "Use case",
    length: 3.4,
    jump: 0.06,
    stops: [0.06, 0.22, 0.39, 0.56, 0.73, 0.93],
    exit: { type: "out" },
    init(c) {
      c.cards = $$("[data-cstep]", c.el);
      c.stat = $(".stat__value", c.el);
      c.aside = $(".case-layout__aside", c.el);
      c.asideBox = $(".w-case__aside", c.el);
    },
    get label() {
      return label(this);
    },
    lx: (S) => (phone(S) ? 26 : S.W * 0.5),
    my: (S, k, pos) => S.H * 0.52 + (k - pos) * S.H * 0.2,
    // phones: a big hourglass centred on the line; its left half runs off the screen and its
    // right edge sits behind the cards (the vortex canvas is under the stage)
    vs: (S) => SB(S) * (phone(S) ? 0.78 : 0.48),
    // phones: the cards keep their place next to the line (not pushed right by the bigger hourglass)
    cardX(S) {
      return Math.round(this.lx(S) + SB(S) * 0.18 * 1.08 + 14);
    },
    vortex(S, u) {
      const show = caseShow(S, u);
      return pose({ cx: this.lx(S), cy: S.H * 0.52, S: this.vs(S), op: (0.9 * (1 - ss(0.82, 0.88, u)) + 0.08) * show, disk: 0.05, pitch: 0.36, hud: 0.45 });
    },
    draw(g, S, u, vis) {
      const pos = cpos(cu(S, u)), x = this.lx(S), fade = (1 - ss(0.82, 0.88, u)) * caseShow(S, u);
      g.globalAlpha = vis * fade;
      for (let k = 0; k < NC; k++) {
        const y = this.my(S, k, pos);
        if (y < S.H * 0.12 || y > S.H * 0.95) continue;
        const on = 1 - ss(0.2, 0.7, Math.abs(k - pos));
        g.fillStyle = "#05070a";
        g.strokeStyle = rgba(HI, 0.4 + 0.6 * on);
        g.beginPath();
        g.arc(x, y, 9 + 3 * on, 0, 6.283);
        g.fill();
        g.stroke();
        g.font = mono(10);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = rgba(HI, 0.5 + 0.5 * on);
        if (on < 0.5) g.fillText(String(k + 1), x, y + 0.5);
        g.textBaseline = "alphabetic";
        // the connector: from the node on the line to the card (on phones its badge plugs in here)
        if (on > 0.02) line(g, [x + 14, y, phone(S) ? this.cardX(S) : S.W * 0.58, y], GOLD, 0.75 * on);
      }
      g.globalAlpha = vis;
    },
    update(S, u) {
      const pos = cpos(cu(S, u)), fade = (1 - ss(0.82, 0.87, u)) * caseShow(S, u);
      // phones: card centres sit on the connector (y = 52%), right of the hourglass
      const dy = phone(S) ? S.H * 0.02 : 0;
      if (phone(S)) this.el.style.setProperty("--cstep-x", `${this.cardX(S)}px`);
      // a story taller than the screen (short landscape screens) glides; elsewhere it fits
      if (phone(S)) glide(this.asideBox, S, u, 0.02, 0.13);
      else glide(this.asideBox, S, u, 0.04, 0.5);
      if (phone(S) && this.aside) {
        // the story makes way for the steps
        const away = ss(CASE0 - 0.08, CASE0 - 0.01, u), o = parseFloat(this.aside.style.opacity || "1") * (1 - away);
        World.fade(this.aside, o);
        this.aside.style.transform = `translate3d(0,${(-away * 60).toFixed(1)}px,0)`;
      }
      this.cards.forEach((el, k) => {
        const d = k - pos, o = (1 - ss(0.35, 0.8, Math.abs(d))) * fade;
        World.fade(el, o);
        el.style.transform = `translate3d(0,calc(-50% + ${(dy + d * S.H * 0.42).toFixed(1)}px),${(-Math.abs(d) * 260).toFixed(1)}px) rotateX(${(-d * 18).toFixed(2)}deg)`;
      });
      // 310% counts up as you arrive (the number itself is the page's own copy)
      if (!this.statFinal) this.statFinal = /^(\d+)%$/.exec(this.stat?.textContent.trim() || "");
      if (this.statFinal) {
        const txt = `${Math.round(this.statFinal[1] * ss(0.02, phone(S) ? 0.14 : 0.3, u))}%`;
        if (this.stat.textContent !== txt) this.stat.textContent = txt;
      }
    },
    thread(S, u) {
      const x = this.lx(S);
      return { pts: [x, S.H * 0.1, x, S.H * 0.96], dot: 0.49, alpha: (1 - 0.85 * ss(0.82, 0.88, u)) * Math.max(0.05, caseShow(S, u)) };
    },
  });

  // MARK: - 07 · Pricing
  // A whirlpool under the plans; the line is the scale under the cards
  World.add({
    id: "pricing",
    nav: "Pricing",
    get length() {
      return stacked(innerWidth, innerHeight) ? 2.6 : 1.3;
    },
    jump: 0.26,
    stops: [0.26, 0.5, 0.72],
    exit: { type: "rise" },
    init(c) {
      c.tiers = $$("[data-tier]", c.el);
      c.box = $(".w-pricing", c.el);
      c.assure = $(".assurance", c.el);
    },
    get label() {
      return label(this);
    },
    tierOpacity: (i, u) => ss(-0.02 + i * 0.03, 0.12 + i * 0.03, u) * (1 - ss(0.94, 1, u)),
    glideAB: (S) => (phone(S) ? [0.16, 0.88] : [0.22, 0.72]),
    update(S, u) {
      // the old page's entrance (styles.css: side cards tuck in, the featured plan lifts), set per
      // card so it wins over main.js's scroll-based --p on the grid
      this.tiers.forEach((el, i) => {
        const p = ss(0.02 + i * 0.03, 0.3 + i * 0.03, u);
        el.style.setProperty("--p", p.toFixed(4));
        World.fade(el, this.tierOpacity(i, u));
      });
      // taller than the screen: glide down over the plans while you scroll
      glide(this.box, S, u, ...this.glideAB(S));
    },
    focusScore(el, u, S) {
      const i = this.tiers.findIndex((t) => t.contains(el));
      return (i < 0 ? 1 : this.tierOpacity(i, u)) * glideFits(this.box, el, S, u, ...this.glideAB(S));
    },
    vortex(S, u) {
      const r = rectOf(this.tiers[1]);
      const cy = r && r.height ? r.top + r.height * 0.5 : S.H * 0.6;
      return pose({ cx: S.W * 0.5, cy, S: Math.min(S.W * 0.34, 560), op: 0.38, disk: 0.08, pitch: 1.45, hud: 0.1 });
    },
    thread(S, u) {
      const a = rectOf(this.tiers[0]), c = rectOf(this.tiers[2]);
      if (!a || !a.width) return null;
      const as = rectOf(this.assure), cb = Math.max(a.bottom, c.bottom);
      // the scale sits between the cards and the assurance line; while the cards still run off the
      // bottom of the screen it stays out of sight instead of crossing them
      const y0 = as && as.height ? (cb + as.top) / 2 : cb + 14, y = Math.min(S.H - 14, y0), pts = [];
      for (let x = a.left - 30; x <= c.right + 30; x += 16) pts.push(x, y);
      return { pts: partial(pts, ss(0, 0.3, u)), dot: 0.5, alpha: 1 - ss(S.H - 60, S.H - 14, y0) };
    },
  });

  // MARK: - 08 · FAQ
  // The line is the index along the questions; its dot sits at the open one
  World.add({
    id: "faq",
    nav: "FAQ",
    // the questions hold until 0.64 (≈ the old 0.8-long chapter), then the closing CTA flies in
    length: 1.2,
    jump: 0.36,
    stops: [0.36, 0.88],
    exit: { type: "rise" },
    init(c) {
      c.list = $(".faq", c.el);
    },
    get label() {
      return label(this);
    },
    vortex(S, u) {
      if (phone(S)) return pose({ cx: S.W * 0.5, cy: S.H * 0.98, S: SB(S) * 0.6, op: 0.26, disk: 0.2, pitch: 0.55 });
      return pose({ cx: S.W * 0.22, cy: S.H * 0.74, S: SB(S) * 0.8, op: 0.36, disk: 0.2, pitch: 0.55 });
    },
    thread(S, u) {
      const r = rectOf(this.list);
      if (!r || !r.width) return null;
      const x = phone(S) ? 7 : r.left - 26, open = this.list.querySelector("details[open]");
      const ro = open ? open.getBoundingClientRect() : null;
      const dot = ro ? clamp((ro.top + 26 - r.top) / r.height) : 0.02;
      return { pts: [x, r.top, x, r.bottom], dot, alpha: 1 - ss(0.56, 0.64, u) };
    },
  });

  // MARK: - 09 · Demo
  // Dawn: the vortex becomes a horizon, the line lies on it
  World.add({
    id: "demo",
    nav: "Demo",
    get length() {
      return stacked(innerWidth, innerHeight) ? 1.5 : 0.7;
    },
    jump: 0.6,
    stops: [0.6],
    init(c) {
      c.box = $(".w-demo", c.el);
      c.foot = $(".w-footbar", c.el);
    },
    get label() {
      return label(this);
    },
    update(S, u) {
      glide(this.box, S, u, 0.04, 0.8); // phones: copy + form are taller than the screen
      if (phone(S)) {
        const o = parseFloat(this.foot.style.opacity || "1") * ss(0.74, 0.86, u);
        World.fade(this.foot, o);
      }
    },
    focusScore(el, u, S) {
      if (this.foot.contains(el)) return phone(S) ? ss(0.74, 0.86, u) : 1;
      return glideFits(this.box, el, S, u, 0.04, 0.8);
    },
    draw(g, S, u, vis) {
      const dawn = ss(0, 0.7, u), y = S.H - 72;
      const gr = g.createRadialGradient(S.W / 2, y + 40, 0, S.W / 2, y + 40, S.W * 0.55);
      gr.addColorStop(0, rgba([255, 196, 120], 0.16 * dawn));
      gr.addColorStop(1, rgba([255, 196, 120], 0));
      g.fillStyle = gr;
      g.fillRect(0, y - S.W * 0.5, S.W, S.W * 0.6);
    },
    vortex(S, u) {
      return pose({ cx: S.W * 0.5, cy: S.H * 1.04, S: SB(S) * 1.25, op: 0.45, disk: 0, pitch: 0.8, hud: 0 });
    },
    thread(S) {
      const y = S.H - 66, pts = [];
      for (let x = -40; x <= S.W + 40; x += 16) pts.push(x, y + ((x - S.W / 2) / S.W) ** 2 * 18);
      return { pts, dot: 0.5, alpha: 0.7 };
    },
  });

  // MARK: - Shared per-frame work: steer the vortex, the side rail, the thread label
  World.afterFrame = (S, live) => {
    let acc = null, wsum = 0;
    for (const c of live) {
      if (!c.vortex) continue;
      const p = c.vortex(S, c.u), cam = c.cam;
      // the chapter's camera move applies to the vortex as well
      p.cx = cam.ox + (p.cx - cam.ox) * cam.s + cam.tx;
      p.cy = cam.oy + (p.cy - cam.oy) * cam.s + cam.ty;
      p.S *= cam.s;
      if (!acc) (acc = {}), Object.keys(p).forEach((k) => (acc[k] = 0));
      for (const k in p) acc[k] += p[k] * c.vis;
      wsum += c.vis;
    }
    if (acc && wsum > 0) for (const k in acc) acc[k] /= wsum;
    VG.pose = acc;
    VG.w = acc ? World.presence : 0;
    const cur = live.reduce((b, c) => (!b || c.vis > b.vis ? c : b), null);
    if (cur) {
      const t = cur.label || "";
      const m = /^\((\d+)\) · (.*)$/.exec(t);
      if (m) VG.rail = { n: `(${m[1]}) / 09`, t: m[2] };
    }
  };

  // MARK: - Focus must not scroll
  /* ---------- focus must not scroll: the header (sticky) and the world (fixed) are always in view,
     and a browser "scroll into view" would throw the visitor back through the world ---------- */
  const focus0 = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (opts) {
    if (this.closest && this.closest(".site-header, .w-stage")) return focus0.call(this, Object.assign({}, opts, { preventScroll: true }));
    return focus0.call(this, opts);
  };
  let keepY = null;
  document.addEventListener("pointerdown", (e) => (keepY = e.target.closest?.(".site-header, .w-stage") ? scrollY : null), true);
  document.addEventListener("focusin", () => {
    if (keepY !== null && Math.abs(scrollY - keepY) > 2) scrollTo({ top: keepY, behavior: "instant" });
  }, true);

  // MARK: - In-page links into the world: fly there instead of jumping
  const ids = new Set(World.chapters.map((c) => c.id));
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!ids.has(id)) return;
      e.preventDefault();
      const c = World.chapters.find((x) => x.id === id);
      World.goToChapter(id, c.jump ?? 0.04);
      history.replaceState(null, "", `#${id}`);
      // like a native in-page link: the next Tab continues from the chapter, not from the menu
      const h = $("h2", c.el);
      if (h) {
        if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
        World.noTravel = true; // the camera is already on its way to the chapter's own stop
        keepY = null; // …and must not be pulled back by the click's own focus guard (above)
        h.focus({ preventScroll: true });
        World.noTravel = false;
      }
    },
    true,
  );

  // MARK: - Fit tall components into one screen
  function fit() {
    const box = [".w-mock", ".w-roi", ".w-demo", ".w-faq", ".w-case__aside"];
    CL = Math.max(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 24, (innerWidth - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--container")) || 1200)) / 2);
    const onPhone = stacked(innerWidth, innerHeight);
    const mock = $(".w-mock"), copy = $("#workflow .w-copy");
    if (onPhone && mock && copy) {
      mock.style.scale = "";
      const avail = innerHeight - bottomOf(copy) - 0.03 * innerHeight - 40, need = mock.offsetHeight;
      mock.style.scale = need > avail ? String(Math.max(0.55, avail / need).toFixed(3)) : "";
    }
    for (const sel of box) {
      const el = $(sel);
      if (!el || (onPhone && sel === ".w-mock")) continue;
      el.style.scale = "";
      if (onPhone && sel !== ".w-faq") continue;
      // short landscape screens: these glide instead (world-h.css gives them their natural height)
      if (innerHeight < 560 && [".w-roi", ".w-demo", ".w-case__aside"].includes(sel)) continue;
      // layout boxes (offsetTop/Height) ignore the fly-in transforms that are running right now
      let top = Infinity, bottom = -Infinity;
      for (const ch of el.children) {
        if (!ch.offsetHeight) continue;
        top = Math.min(top, ch.offsetTop);
        bottom = Math.max(bottom, ch.offsetTop + ch.offsetHeight);
      }
      const avail = el.clientHeight - 24, need = bottom - top;
      el.style.scale = need > avail ? String(Math.max(0.6, avail / need).toFixed(3)) : "";
    }
  }
  function i18n() {
    $$("[data-i18n]").forEach((el) => (el.textContent = I18N[el.dataset.i18n][lang()] || el.textContent));
  }

  World.start();
  fit();
  i18n();
  addEventListener("resize", fit);
  document.fonts?.ready.then(fit);
  new MutationObserver(() => {
    i18n();
    setTimeout(fit, 450); // after main.js has swapped the copy
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  // a deep link (#pricing) lands in the world
  const h = location.hash.slice(1);
  if (ids.has(h)) requestAnimationFrame(() => World.goToChapter(h, World.chapters.find((c) => c.id === h).jump ?? 0.04));
})();
