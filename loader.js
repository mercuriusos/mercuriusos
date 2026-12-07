/* Mercurius OS · prototype-h — "Quicksilver" page loader.
   A drop of liquid metal lands exactly where the vortex's neck will be and sets
   into the logo: the chrome M, the broken ring and the orange orb (a distance
   field traced from assets/logo.png). While the page loads the ring buds a droplet
   for every channel; they orbit on a tilted ring, tethered by gold dashes. At 100
   they flow back, the logo melts into a drop, the drop is pulled into the neck
   and collapses, and an iris opens from that point onto the vortex's own
   spiral-in (vortex-g.js waits for "mos:reveal"), where the logo is reborn.
   - Progress is real (DOM parsed, images, fonts, window load), eased with a minimum run so it never flickers past; shorter on repeat visits in a session.
   - The head script adds html.is-loading (not with reduced motion) plus a failsafe.
   - WebGL distance fields shaded as chrome with a gold horizon; 2D fallback without GL.
   Runs right after its markup at the top of <body>, so it starts before the page parses. */
(function () {
  "use strict";
  var root = document.documentElement, el = document.getElementById("mos-loader");
  if (!el) return;
  if (!root.classList.contains("is-loading")) { el.parentNode.removeChild(el); return; }
  el.classList.add("is-live");
  requestAnimationFrame(function () { el.classList.add("is-in"); });

  // MARK: - Config
  var TAU = Math.PI * 2, GOLD = "197, 138, 50";
  var CHANNELS = ["Instagram", "TikTok", "Pinterest", "LinkedIn", "Facebook", "Threads", "X", "YouTube"];
  var MIN = 5.3;                // s: shortest run from 0 to 100 (intro ≈ 7 s until the site reveals, every visit)
  var MAX = 8;                  // s: stop waiting for slow assets after this
  var XS = 1;                   // exit sequence time scale

  // MARK: - Progress
  var st = { dcl: 0, fonts: 0, imgs: 0, load: 0 };
  function onDcl() {
    st.dcl = 1;
    var imgs = [].filter.call(document.images, function (im) { return im.loading !== "lazy"; });
    var n = imgs.length, k = 0;
    function tick() { k++; st.imgs = n ? k / n : 1; }
    if (!n) st.imgs = 1;
    imgs.forEach(function (im) {
      if (im.complete) tick();
      else { im.addEventListener("load", tick, { once: true }); im.addEventListener("error", tick, { once: true }); }
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { st.fonts = 1; });
    else st.fonts = 1;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onDcl, { once: true }); else onDcl();
  function onLoad() { st.dcl = st.fonts = st.imgs = st.load = 1; }
  if (document.readyState === "complete") onLoad(); else addEventListener("load", onLoad, { once: true });
  function target() { return 0.06 + 0.22 * st.dcl + 0.14 * st.fonts + 0.3 * st.imgs + 0.28 * st.load; }

  // MARK: - The chrome
  var glc = el.querySelector(".mosl__gl"), fxc = el.querySelector(".mosl__fx"), fx = fxc.getContext("2d");
  var tagBox = el.querySelector(".mosl__tags"), bar = el.querySelector(".mosl__bar");

  var stateEl = el.querySelector("[data-l-state]"), logs = [].slice.call(el.querySelectorAll("[data-l-step]"));

  // odometer: hundreds 0–1, tens/ones 0–9 plus a trailing 0 so the roll wraps
  var digits = el.querySelector(".mosl__digits"), cols = [];
  digits.textContent = "";
  [2, 11, 11].forEach(function (n) {
    var c = document.createElement("span"), s = document.createElement("span");
    c.className = "mosl__col"; s.className = "mosl__strip";
    for (var i = 0; i < n; i++) { var d = document.createElement("i"); d.textContent = i % 10; s.appendChild(d); }
    c.appendChild(s); digits.appendChild(c); cols.push({ c: c, s: s, v: -1, o: -1 });
  });
  function setCol(col, v, on) {
    if (v !== col.v) { col.v = v; col.s.style.transform = "translateY(" + (-v).toFixed(4) + "em)"; }
    var o = on ? 1 : 0.22;
    if (o !== col.o) { col.o = o; col.c.style.opacity = o; }
  }
  function odometer(x) {
    var n = Math.floor(x + 1e-6), f = x - n, r = f > 0.7 ? smooth((f - 0.7) / 0.3) : 0;
    setCol(cols[2], (n % 10) + r, true);
    setCol(cols[1], (Math.floor(n / 10) % 10) + (n % 10 === 9 ? r : 0), x >= 9.5);
    setCol(cols[0], Math.min(1, Math.floor(n / 100) + (n % 100 === 99 ? r : 0)), x >= 99.5);
  }

  var tags = CHANNELS.map(function (name, i) {
    var s = document.createElement("span");
    s.className = "mosl__tag";
    s.innerHTML = "<b>" + (i < 9 ? "0" : "") + (i + 1) + "</b>";
    s.appendChild(document.createTextNode(name));
    tagBox.appendChild(s);
    return { el: s, w: 0, o: -1 };
  });

  // MARK: - Easing
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function smooth(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function inOutSine(x) { return 0.5 - 0.5 * Math.cos(Math.PI * clamp(x)); }
  function inCubic(x) { x = clamp(x); return x * x * x; }
  function outCubic(x) { x = 1 - clamp(x); return 1 - x * x * x; }
  function inOutCubic(x) { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function inOutQuart(x) { x = clamp(x); return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2; }
  function outBack(x) { x = clamp(x) - 1; var c = 1.9; return 1 + (c + 1) * x * x * x + c * x * x; }

  // MARK: - WebGL
  var gl = null, U = {};
  try { gl = glc.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; }
  var FS = [
    "precision highp float;",
    "uniform float uDpr; uniform float uT; uniform float uAg; uniform float uForm; uniform float uL; uniform float uK;",
    "uniform vec2 uC; uniform vec3 uBlob; uniform vec4 uB[8];",
    "const vec3 GOLD = vec3(0.773, 0.541, 0.196); const vec3 ORANGE = vec3(1.0, 0.5, 0.12);",
    "float smin(float a, float b, float k){ float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }",
    // exact distance to a polygon, one edge at a time (Inigo Quilez)
    "void edge(vec2 p, vec2 vi, vec2 vj, inout float d, inout float s){",
    "  vec2 e = vj - vi, w = p - vi, b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0); d = min(d, dot(b, b));",
    "  bvec3 c = bvec3(p.y >= vi.y, p.y < vj.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s;",
    "}",
    "float quad(vec2 p, vec2 a, vec2 b, vec2 c, vec2 d){ float r = dot(p - a, p - a), s = 1.0;",
    "  edge(p, a, d, r, s); edge(p, b, a, r, s); edge(p, c, b, r, s); edge(p, d, c, r, s); return s * sqrt(r); }",
    // THE LOGO in ring-radius units (y up), traced from assets/logo.png:
    // M = mirrored arm + leg, a ring broken at the top right, the orb in the gap
    "float sdM(vec2 q){ vec2 a = vec2(abs(q.x), q.y);",
    "  float arm = quad(a, vec2(0.55, 0.56), vec2(-0.12, 0.061), vec2(-0.12, -0.17), vec2(0.55, 0.36));",
    "  float leg = quad(a, vec2(0.55, 0.56), vec2(0.36, 0.418), vec2(0.36, -0.49), vec2(0.55, -0.377));",
    "  return min(arm, leg); }",
    "float sdRing(vec2 q){ vec2 p = vec2(-0.5948 * q.x + 0.8039 * q.y, -0.8039 * q.x - 0.5948 * q.y); p.x = abs(p.x);",
    "  vec2 sc = vec2(0.3007, -0.9537); return ((sc.y * p.x > sc.x * p.y) ? length(p - sc * 0.95) : abs(length(p) - 0.95)) - 0.035; }",
    "float sdOrb(vec2 q){ return length(q - vec2(0.77, 0.57)) - 0.14; }",
    // the core: a liquid drop (two lobes for the final pinch) morphing into the logo
    "float core(vec2 p, out float orb){",
    "  vec2 q = (p - uC) / uL; float st = uBlob.x, rb = uBlob.y * (1.0 - 0.35 * clamp(st, 0.0, 1.0));",
    "  float blob = smin(length(q - vec2(0.0, st)) - rb, length(q + vec2(0.0, st)) - rb, 0.45 * max(rb, 0.05));",
    "  blob += uBlob.z * 0.06 * sin(q.x * 7.0 + uT * 2.3) * sin(q.y * 6.0 - uT * 1.7);",
    "  float d = blob; orb = 0.0;",
    "  if (uForm > 0.0) { float o = sdOrb(q), mr = min(sdM(q), sdRing(q)); d = mix(blob, min(mr, o), uForm); orb = uForm * (1.0 - smoothstep(-0.02, 0.02, o - mr)); }",
    "  return d * uL;",
    "}",
    // front layer: core + the droplets in front of it, merged like liquid
    "float front(vec2 p, out float liq, out float rn, out float orb){",
    "  float dc = core(p, orb), ds = 1e4; rn = 1.0;",
    "  for (int i = 0; i < 8; i++) { vec4 b = uB[i]; float r = b.z * sqrt(b.w);",
    "    if (r > 0.0) { float di = length(p - b.xy) - r; if (di < ds) rn = r; ds = smin(ds, di, uK * 0.5); } }",
    "  liq = smoothstep(-uK, uK, dc - ds); orb *= 1.0 - liq;",
    "  return smin(dc, ds, uK);",
    "}",
    "float back(vec2 p){ float ds = 1e4;",
    "  for (int i = 0; i < 8; i++) { vec4 b = uB[i]; float r = b.z * sqrt(1.0 - b.w); if (r > 0.0) ds = smin(ds, length(p - b.xy) - r, uK * 0.5); }",
    "  return ds; }",
    // studio around the metal: dark room, a hard gold horizon (the chrome tell), a warm
    // softbox above-left, a thin strip right, an orange flare (the logo's) and a gold backlight
    "vec3 env(vec3 r, vec2 p){",
    "  float w = (sin(p.x * 0.045 + uT * 1.3) * 0.04 + sin(p.y * 0.06 - uT * 0.9) * 0.03) * (1.0 + 1.5 * uAg);",
    "  vec3 c = vec3(0.016, 0.019, 0.025);",
    "  c += vec3(0.09, 0.065, 0.04) * smoothstep(-0.25, -0.95, r.y);",
    "  c += vec3(0.20, 0.18, 0.15) * smoothstep(-0.1, 0.7, r.y + w);",
    "  c += GOLD * 1.5 * exp(-abs(r.y + 0.14 + w) * 24.0);",
    "  float sx = r.x + 0.2 + 0.07 * sin(uT * 0.4);",
    "  c += vec3(1.3, 1.2, 1.04) * (0.55 + 0.6 * smoothstep(0.3, 0.95, r.y)) * smoothstep(0.3, 0.25, abs(sx)) * smoothstep(0.28, 0.36, r.y + w) * smoothstep(0.99, 0.9, r.y + w);",
    "  c += vec3(0.95, 0.78, 0.5) * 0.75 * smoothstep(0.07, 0.02, abs(r.x - 0.62 - w)) * smoothstep(-0.45, 0.2, r.y);",
    "  c += ORANGE * 1.6 * pow(max(0.0, dot(r, normalize(vec3(-0.75, 0.62, 0.2)))), 40.0);",
    "  c += GOLD * 1.25 * smoothstep(0.15, -0.9, r.z);",
    "  return c;",
    "}",
    "vec2 tremor(vec2 p){ return vec2(sin(p.y * 0.11 + uT * 2.3) + sin(p.x * 0.07 - uT * 1.6), cos(p.x * 0.09 + uT * 1.9) + cos(p.y * 0.05 - uT * 1.2)) * (0.02 + 0.07 * uAg); }",
    // every edge has the droplets' round liquid profile; the logo also bulges like a
    // sphere (dome) so it catches the same softbox and horizon as the droplets do
    "vec3 normalAt(vec2 g, float d, float bw, float dome, vec2 p){",
    "  float s = clamp(-d / bw, 0.0, 1.0);",
    "  float rnd = (1.0 - s) / sqrt(max(0.02, 1.0 - (1.0 - s) * (1.0 - s)));",
    "  vec2 q = (p - uC) / uL;",
    "  vec2 sph = q / sqrt(max(1.5625 - dot(q, q), 0.08));",
    "  return normalize(vec3(g * rnd + sph * dome + tremor(p) * (1.0 - 0.6 * dome), 1.0));",
    "}",
    "vec3 metal(vec3 n, vec2 p){ vec3 r = reflect(vec3(0.0, 0.0, -1.0), n); return env(r, p) + GOLD * 0.55 * pow(1.0 - n.z, 3.0); }",
    "void main(){",
    "  vec2 p = gl_FragCoord.xy / uDpr; float e = 1.0 / uDpr;",
    "  float liq, rn, orb, l2, r2, o2;",
    "  float d = front(p, liq, rn, orb);",
    "  float halo = exp(-max(d, 0.0) / (0.45 * uL)) * 0.13;",
    "  vec4 F = vec4(0.0);",
    "  if (d < 2.0 * e) {",
    "    vec2 g = vec2(front(p + vec2(e, 0.0), l2, r2, o2) - d, front(p + vec2(0.0, e), l2, r2, o2) - d); g /= max(length(g), 1e-5);",
    "    float dome = uForm * (1.0 - liq) * (1.0 - orb);",
    "    float bw = mix(mix(uBlob.y * uL * 0.9 + 1.0, 0.075 * uL, uForm), rn, liq); bw = mix(bw, 0.14 * uL, orb);",
    "    vec3 n = normalAt(g, d, bw, dome, p);",
    "    vec3 col = metal(n, p);",
    "    vec3 rr = reflect(vec3(0.0, 0.0, -1.0), n);",
    "    vec3 ob = ORANGE * (0.22 + 0.95 * max(0.0, dot(n, normalize(vec3(-0.5, 0.6, 0.62))))) + vec3(1.0, 0.92, 0.78) * pow(max(0.0, dot(rr, normalize(vec3(-0.4, 0.5, 0.77)))), 28.0);",
    "    col = mix(col, ob, orb);",
    "    col = 1.0 - exp(-col * 1.3);",
    "    float a = clamp(0.5 - d * uDpr, 0.0, 1.0);",
    "    F = vec4(col * a, a);",
    "  }",
    // glow: gold around the metal, orange around the orb (stronger once the logo has set)
    "  float od = length((p - uC) / uL - vec2(0.77, 0.57)) - 0.14;",
    "  vec3 glow = GOLD * halo + ORANGE * 0.45 * uForm * exp(-max(od, 0.0) * 9.0);",
    "  float ga = clamp(max(glow.r, max(glow.g, glow.b)), 0.0, 1.0) * (1.0 - F.a);",
    "  F += vec4(glow * (1.0 - F.a), ga);",
    "  float db = back(p); vec4 B = vec4(0.0);",
    "  if (db < 2.0 * e) {",
    "    vec2 g = vec2(back(p + vec2(e, 0.0)) - db, back(p + vec2(0.0, e)) - db); g /= max(length(g), 1e-5);",
    "    vec3 n = normalAt(g, db, 0.3 * uL, 0.0, p);",
    "    float a = clamp(0.5 - db * uDpr, 0.0, 1.0);",
    "    B = vec4((1.0 - exp(-metal(n, p) * 1.3)) * 0.42 * a, a);",
    "  }",
    "  gl_FragColor = B * (1.0 - F.a) + F;",
    "}"
  ].join("\n");
  if (gl) {
    var sh = function (type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    var vs = sh(gl.VERTEX_SHADER, "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }"), fs = sh(gl.FRAGMENT_SHADER, FS);
    var prog = vs && fs && gl.createProgram();
    if (prog) { gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); }
    if (!prog || !gl.getProgramParameter(prog, gl.LINK_STATUS)) gl = null;
    else {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ["uDpr", "uT", "uAg", "uForm", "uL", "uK", "uC", "uBlob", "uB"].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
    }
  }
  if (!gl) glc.style.display = "none";

  // MARK: - Layout
  var W = 0, H = 0, DPR = 1, SB = 1, rc = 40, R = 120, TILT = 0.46;
  function layout() {
    W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 1.75);
    [glc, fxc].forEach(function (c) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); });
    if (gl) gl.viewport(0, 0, glc.width, glc.height);
    // same base size as the vortex (vortex-g.js layout), so the drop ≈ its logo core
    SB = W < 720 ? Math.min(W * 0.5, H * 0.26) : W < 1101 ? Math.min(H * 0.32, W * 0.28) : Math.min(H * 0.36, W * 0.27);
    rc = Math.max(24, SB * 0.2) * (W < 720 ? 1.2 : 1); // phones: a bigger logo + orbit
    R = Math.min(rc * 3.1, W * 0.34);
    tags.forEach(function (t) { t.w = t.el.offsetWidth; });
  }
  layout();
  addEventListener("resize", layout);

  // the drop lives on the vortex neck: VG.neck once vortex-g.js runs, else the hero pose
  var cx = -1, cy = -1;
  function neck() {
    var N = window.VG && window.VG.neck, ay = W < 720 ? 0.5 : 0.56;
    if (N && N.y > 0 && N.y < H && N.x > 0 && N.x < W) return N;
    var hg = document.querySelector(".hg"), r = hg && hg.getBoundingClientRect();
    if (r && r.height) { var y = r.top + r.height * ay; if (y > 0 && y < H) return { x: r.left + r.width / 2, y: y }; return { x: W / 2, y: H / 2 }; }
    return { x: W / 2, y: H * ay };
  }

  // MARK: - State
  var sats8 = new Float32Array(32);   // per droplet: x, y (px, y up), r, front weight
  var born = CHANNELS.map(function () { return -1; });
  var t = 0, last = 0, p = 0, ag = 0, exitAt = -1, stepShown = -1, lastBirth = -1;
  var form = 0, blobR = 0, stretch = 0;
  var REV = 1.35;                     // exit time (scaled) of the collapse flash + reveal
  var FORM = 0.95;                    // s: the drop sets into the logo
  var flags = { out: false, reveal: false, done: false };

  function sat(k, x, y, r, m) { var o = k * 4; sats8[o] = x; sats8[o + 1] = H - y; sats8[o + 2] = r; sats8[o + 3] = m; }

  function reveal() {
    flags.reveal = true;
    clearTimeout(window.__mosFailsafe);
    root.classList.remove("is-loading");
    el.classList.add("is-opening");
    try { window.dispatchEvent(new Event("mos:reveal")); } catch (e) { /* old browsers */ }
    setTimeout(finish, 2200 * XS); // backup in case frames stop
  }
  function finish() {
    if (flags.done) return;
    flags.done = true;
    if (el.parentNode) el.parentNode.removeChild(el);
    removeEventListener("resize", layout);
  }

  function frame(now) {
    if (flags.done) return;
    requestAnimationFrame(frame);
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; t += dt;

    /* progress: the real target, capped by an eased minimum run */
    var cap = inOutSine(t / MIN), goal = t > MAX ? cap : Math.min(cap, target());
    p += (goal - p) * Math.min(1, dt * 5);
    if (goal >= 1 && p > 0.996) p = 1;
    odometer(p * 100);
    bar.style.setProperty("--p", p.toFixed(4));

    var step = Math.min(4, Math.floor(p * 4 + 1e-6));
    if (step !== stepShown) {
      stepShown = step;
      logs.forEach(function (li, i) {
        li.classList.toggle("is-done", i < step); li.classList.toggle("is-active", i === step);
        li.querySelector("em").textContent = i < step ? "ok" : i === step ? "●" : "—";
      });
      if (step === 4) { stateEl.textContent = "online"; el.classList.add("is-done"); }
    }


    /* timeline: the drop lands, sets into the logo, buds a droplet per channel */
    var te = exitAt < 0 ? -1 : (t - exitAt) / XS;
    blobR = 0.8 * outBack(t / 0.6);
    form = inOutCubic((t - 0.45) / FORM);
    for (var b = 0; b < 8; b++) {
      if (born[b] < 0 && p >= (b + 1) / 9 && form > 0.85 && t - lastBirth > 0.12) { born[b] = lastBirth = t; ag += 0.45; break; }
    }
    if (exitAt < 0 && p >= 1 && born[7] >= 0 && t - born[7] > 0.55) { exitAt = t; te = 0; }
    if (te >= 0.15 && !flags.out) { flags.out = true; el.classList.add("is-out"); ag += 0.6; }
    if (te >= REV && !flags.reveal) reveal();
    if (te >= REV + 1.1) { finish(); return; }
    ag *= Math.exp(-dt * 2.6);

    /* where: ease onto the neck */
    var N = neck();
    if (cx < 0) { cx = N.x; cy = N.y; }
    var e0 = Math.min(1, dt * 8); cx += (N.x - cx) * e0; cy += (N.y - cy) * e0;
    el.style.setProperty("--cx", cx.toFixed(1) + "px"); el.style.setProperty("--cy", cy.toFixed(1) + "px");

    /* droplets: pull out of the ring, orbit, then flow home */
    var absorbed = 0, sats = [];
    for (var i = 0; i < 8; i++) {
      var tg = tags[i];
      if (born[i] < 0) { sat(i, 0, 0, 0, 1); sats.push(null); continue; }
      var k = clamp((t - born[i]) / 0.85), e = outBack(k), g = 0, spin = 0;
      if (te >= 0) { g = clamp((te - 0.15 - i * 0.045) / 0.55); e *= 1 - inCubic(g); spin = g * g * 2.6; absorbed += g / 8; }
      var th = i * TAU / 8 + t * 0.45 + spin, s = Math.sin(th);
      var dx = Math.cos(th), dy = s * TILT, dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
      var r0 = rc * 0.9;  // born on the ring
      var x = cx + dx * r0 + (Math.cos(th) * R - dx * r0) * e, y = cy + dy * r0 + (s * R * TILT - dy * r0) * e;
      var rs = rc * 0.3 * (1 + 0.2 * s * e) * (0.5 + 0.5 * k) * Math.pow(1 - g, 0.35);
      var m = Math.max(smooth((s + 0.3) / 0.6), 1 - smooth((e - 0.35) / 0.4)); // behind the logo = back layer
      sat(i, x, y, rs, m);
      sats.push({ x: x, y: y, r: rs, th: th, m: m, k: k, g: g });

      // label, pushed outward from the ring
      var lx = x + dx * (rs + 12), ly = y + dy * (rs + 12);
      var ax = dx < -0.25 ? -tg.w : dx > 0.25 ? 0 : -tg.w / 2, ayy = dy < -0.3 ? -10 : dy > 0.3 ? 0 : -5;
      lx = Math.max(8, Math.min(W - 8 - tg.w, lx + ax));
      var op = clamp(k * 2 - 0.6) * clamp(1 - g * 3) * (0.35 + 0.65 * m);
      tg.el.style.transform = "translate3d(" + lx.toFixed(1) + "px," + (ly + ayy).toFixed(1) + "px,0)";
      if (Math.abs(op - tg.o) > 0.01) { tg.o = op; tg.el.style.opacity = op.toFixed(3); }
    }

    /* exit: the logo melts back into a drop, which stretches into an hourglass and implodes */
    var sp = 0;
    if (te >= 0) {
      form *= 1 - inOutCubic((te - 0.7) / 0.3);
      sp = clamp((te - 1.0) / 0.35);
      blobR = 0.8 * (1 + 0.15 * absorbed) * (1 - inCubic(sp));
    }
    stretch = Math.sin(sp * Math.PI * 0.8) * 0.95;
    var wobble = (1 - form) * 0.7 + Math.min(1.5, ag) * 0.4;

    if (gl) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (sp < 1) {
        gl.uniform1f(U.uDpr, DPR); gl.uniform1f(U.uT, t); gl.uniform1f(U.uAg, Math.min(1.5, ag));
        gl.uniform1f(U.uForm, form); gl.uniform1f(U.uL, rc); gl.uniform1f(U.uK, rc * 0.22);
        gl.uniform2f(U.uC, cx, H - cy); gl.uniform3f(U.uBlob, stretch, blobR, wobble);
        gl.uniform4fv(U.uB, sats8);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    }
    drawFx(te, sp, sats);
  }

  /* 2D layer: orbit, tethers, HUD arcs, the collapse flash and the iris rim */
  function drawFx(te, sp, sats) {
    fx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fx.clearRect(0, 0, W, H);
    if (!gl) drawFallback();
    var outA = te >= 0 ? 1 - clamp((te - 0.1) / 0.6) : 1, inA = clamp(t * 1.5);
    fx.lineWidth = 1;

    // orbit path
    var oa = clamp(p * 5) * outA * inA;
    if (oa > 0.01) {
      fx.setLineDash([2, 7]); fx.lineDashOffset = -t * 6;
      fx.strokeStyle = "rgba(" + GOLD + "," + (0.2 * oa).toFixed(3) + ")";
      fx.beginPath(); fx.ellipse(cx, cy, R, R * TILT, 0, 0, TAU); fx.stroke();
    }
    // tethers: output flowing from the core to every channel
    fx.setLineDash([1.5, 4.5]); fx.lineDashOffset = -t * 24;
    sats.forEach(function (s) {
      if (!s) return;
      var dx = s.x - cx, dy = s.y - cy, d = Math.hypot(dx, dy);
      if (d < rc * 1.4) return;
      var a = clamp(s.k * 1.5) * (1 - s.g) * (0.3 + 0.7 * s.m) * 0.55;
      dx /= d; dy /= d;
      fx.strokeStyle = "rgba(" + GOLD + "," + a.toFixed(3) + ")";
      fx.beginPath(); fx.moveTo(cx + dx * rc * 1.12, cy + dy * rc * 1.12); fx.lineTo(s.x - dx * s.r * 1.25, s.y - dy * s.r * 1.25); fx.stroke();
    });
    fx.setLineDash([]);
    // HUD: two counter-rotating arcs and four ticks around the core
    var ha = inA * (1 - sp) * (0.5 + 0.5 * outA);
    if (ha > 0.01) {
      fx.strokeStyle = "rgba(" + GOLD + "," + (0.45 * ha).toFixed(3) + ")";
      var r1 = rc * 1.5, r2 = rc * 1.68, a1 = t * 0.7, a2 = -t * 0.45 + 1;
      fx.beginPath(); fx.arc(cx, cy, r1, a1, a1 + 1.1); fx.stroke();
      fx.beginPath(); fx.arc(cx, cy, r1, a1 + Math.PI, a1 + Math.PI + 0.5); fx.stroke();
      fx.strokeStyle = "rgba(255,255,255," + (0.16 * ha).toFixed(3) + ")";
      fx.beginPath(); fx.arc(cx, cy, r2, a2, a2 + 2.2); fx.stroke();
      fx.strokeStyle = "rgba(" + GOLD + "," + (0.6 * ha).toFixed(3) + ")";
      for (var q = 0; q < 4; q++) {
        var aq = q * Math.PI / 2 + Math.PI / 4, c = Math.cos(aq), s2 = Math.sin(aq), r3 = rc * 1.9;
        fx.beginPath(); fx.moveTo(cx + c * r3, cy + s2 * r3); fx.lineTo(cx + c * (r3 + 6), cy + s2 * (r3 + 6)); fx.stroke();
      }
    }
    // pinch: a vertical light seam through the neck while the drop is pulled in
    if (sp > 0 && sp < 1) {
      var sa = Math.sin(sp * Math.PI), len = rc * (1.2 + sp * 3);
      var lg = fx.createLinearGradient(cx, cy - len, cx, cy + len);
      lg.addColorStop(0, "rgba(" + GOLD + ",0)"); lg.addColorStop(0.5, "rgba(255,236,200," + (0.8 * sa).toFixed(3) + ")"); lg.addColorStop(1, "rgba(" + GOLD + ",0)");
      fx.fillStyle = lg; fx.fillRect(cx - 0.75, cy - len, 1.5, len * 2);
    }
    if (te < REV) return;
    // collapse: flash + shock ring
    var u = clamp((te - REV) / 0.7), fl = 1 - clamp((te - REV) / 0.45);
    if (fl > 0) {
      var rg = fx.createRadialGradient(cx, cy, 0, cx, cy, rc * (1.5 + (1 - fl) * 3));
      rg.addColorStop(0, "rgba(255,244,222," + (0.95 * fl * fl).toFixed(3) + ")");
      rg.addColorStop(0.25, "rgba(" + GOLD + "," + (0.5 * fl * fl).toFixed(3) + ")");
      rg.addColorStop(1, "rgba(" + GOLD + ",0)");
      fx.fillStyle = rg; fx.fillRect(0, 0, W, H);
    }
    if (u < 1) {
      fx.strokeStyle = "rgba(" + GOLD + "," + (0.75 * (1 - u)).toFixed(3) + ")";
      fx.beginPath(); fx.arc(cx, cy, rc * 0.4 + outCubic(u) * Math.min(W, H) * 0.42, 0, TAU); fx.stroke();
    }
    // iris: the loader opens from the neck; a gold rim rides its edge
    var v = clamp((te - REV - 0.05) / 1.0), far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 40;
    var hole = inOutQuart(v) * far;
    el.style.setProperty("--lx", cx.toFixed(1) + "px"); el.style.setProperty("--ly", cy.toFixed(1) + "px"); el.style.setProperty("--lr", hole.toFixed(1) + "px");
    if (v > 0 && v < 1) {
      var ra = Math.pow(1 - v, 0.6);
      fx.lineWidth = 1.25;
      fx.strokeStyle = "rgba(" + GOLD + "," + (0.95 * ra).toFixed(3) + ")";
      fx.shadowColor = "rgba(" + GOLD + ",0.8)"; fx.shadowBlur = 14;
      fx.beginPath(); fx.arc(cx, cy, hole + 1.5, 0, TAU); fx.stroke();
      fx.shadowBlur = 0; fx.lineWidth = 1;
      fx.setLineDash([2, 8]); fx.lineDashOffset = t * 30;
      fx.strokeStyle = "rgba(255,255,255," + (0.25 * ra).toFixed(3) + ")";
      fx.beginPath(); fx.arc(cx, cy, hole + 14, 0, TAU); fx.stroke();
      fx.setLineDash([]);
    }
  }

  // no WebGL: the logo image (fading in as it "sets") and shaded droplets, back layer first
  var logoImg = null;
  // relative to this script, not the page: it also runs on /en/, /no/… one folder deeper
  if (!gl) { logoImg = new Image(); logoImg.src = new URL("assets/logo-core.png", (document.currentScript && document.currentScript.src) || location.href).href; }
  function drop(x, y, r, a) {
    var g = fx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.05, x, y, r);
    g.addColorStop(0, "#fff6e6"); g.addColorStop(0.35, "#8d8a86"); g.addColorStop(0.8, "#15171b"); g.addColorStop(1, "rgb(" + GOLD + ")");
    fx.globalAlpha = a; fx.fillStyle = g; fx.beginPath(); fx.arc(x, y, r, 0, TAU); fx.fill();
  }
  // MARK: - No-WebGL fallback
  function drawFallback() {
    var k, o;
    for (k = 0; k < 8; k++) { o = k * 4; if (sats8[o + 2] > 0 && sats8[o + 3] < 0.5) drop(sats8[o], H - sats8[o + 1], sats8[o + 2], 0.45); }
    if (blobR > 0) drop(cx, cy, blobR * rc * (1 - form), 1);
    if (logoImg && logoImg.complete && form > 0) { var s = rc * 2 / 0.967; fx.globalAlpha = form; fx.drawImage(logoImg, cx - s / 2, cy - s / 2, s, s); }
    for (k = 0; k < 8; k++) { o = k * 4; if (sats8[o + 2] > 0 && sats8[o + 3] >= 0.5) drop(sats8[o], H - sats8[o + 1], sats8[o + 2], 1); }
    fx.globalAlpha = 1;
  }

  requestAnimationFrame(frame);
})();
