/* Mercurius OS · prototype-g — one WebGL vortex behind the whole page.
   Hero G look (crisp gold dashes, wireframe, HUD core) in a fixed layer.
   - Hero: rides along with the hero, full strength, spiral-in load animation,
     input beam, pointer orbit and hold-to-charge.
   - Sections: every section has a pose (position, size, viewing angle, roll,
     opacity, black hole). The pose of the section under the viewport's centre
     wins; near boundaries two poses blend, and the result is eased (inertia).
     Poses anchored to an element ride along with it (stick).
   - Scrolling fast speeds the flow up and stretches the dashes (warp).
   - Side rail: a hairline that slowly fills with scroll progress.
   - Reduced motion: static frames, redrawn on scroll. */
(function () {
  "use strict";
  var hero = document.querySelector(".hg");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // MARK: - Canvases and state
  function mk(cls) { var c = document.createElement("canvas"); c.className = "vg " + cls; c.setAttribute("aria-hidden", "true"); document.body.insertBefore(c, document.body.firstChild); return c; }
  var hud = mk("vg--hud"), glc = mk("vg--gl"), hx = hud.getContext("2d");
  var gl = glc.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true }) || glc.getContext("experimental-webgl");

  var Y0 = 0.12, R1 = 1.0, D = 4.2, PI = Math.PI;
  var W = 0, H = 0, DPR = 1, SB = 1;
  var T = 0, clock = 0, asm = reduced ? 1 : 0, charge = 0, boost = 0, holding = false;
  var shocks = [], packets = [], packetAcc = 1.2, flash = 0;
  // the logo is the core (resolved now, before main.js may move the URL to ./en/).
  // logo-core.png = logo.png with the erased area around the orb repaired (solid disc, clean glow).
  // Logo as light: only its bright parts (the chrome M, the ring, the orb) are
  // kept, tinted warm white-gold; the black disc drops out when drawn additively.
  var logo = new Image(), logoLight = null;
  logo.onload = function () {
    var n = 256, cv = document.createElement("canvas"); cv.width = cv.height = n;
    var x = cv.getContext("2d");
    x.drawImage(logo, 0, 0, n, n);
    x.globalCompositeOperation = "multiply"; x.fillStyle = "rgb(255,228,178)"; x.fillRect(0, 0, n, n);
    x.globalCompositeOperation = "destination-in"; x.drawImage(logo, 0, 0, n, n); // keep the logo's own alpha
    logoLight = cv;
  };
  // relative to this script, not the page: it also runs on /en/, /no/… one folder deeper
  logo.src = new URL("assets/logo-core.png", (document.currentScript && document.currentScript.src) || location.href).href;
  var logoT = reduced ? 1 : 0, logoIn = reduced ? 1 : 0, logoGo = reduced;
  // loader.js covers the page first: hold the spiral-in until it reveals ("mos:reveal")
  var held = !reduced && document.documentElement.classList.contains("is-loading");
  var rushNow = 0, yaw = 0, mx = 0, my = 0, vel = 0, lastSY = scrollY, lastPlaceY = scrollY;

  // MARK: - Poses
  /* ---------------------------------------------------------------- poses
     x, y    neck position as a fraction of the viewport (ambient poses)
     anchor  selector: place the neck in that element (ax/ay 0–1, ox px);
             ay: null keeps the viewport y. Anchored poses stick to it.
     s       size × base · fit: size = fit × anchor width (overrides s)
     pitch   viewing angle (.36 side view → 1.57 straight down the funnel)
     roll    screen rotation (rad) · op opacity · hole black-hole radius
     hud     core rings · m  overrides below 720px                           */
  var DEF = { x: .5, y: .5, dy: 0, s: 1, disk: .25, streams: 0, op: .32, pitch: .42, roll: 0, hole: 0, hud: .25, anchor: null, ax: .5, ay: .5, ox: 0, fit: null, hero: 0 };
  var POSES = [
    { sel: ".hg", anchor: ".hg", ay: .56, op: 1, disk: .65, streams: 1, pitch: .36, hud: 1, hero: 1, m: { ay: .5, s: 1.35 } }, // phones: the logo sits in the middle of the screen, the funnel scaled up
    // behind the workflow demo: the same vortex, set back
    { sel: ".showcase", y: .52, s: 1.15, op: .34, disk: .3, pitch: .5 },
    // platform: the vortex hovers right above the row of socials; its output
    // lines land on the tiles
    { sel: "#platform", anchor: "#platform .channels__grid", ay: 0, dy: -.46, s: .5, op: .85, disk: .12, pitch: .14, hud: .5, streams: 1,
      m: { dy: -.3, s: .62 } },
    // feedback loop: straight down the funnel, the neck opens into a black
    // hole around the loop icon (.cycle__center)
    { sel: "#loop", anchor: ".cycle", fit: .3, op: .62, disk: .12, pitch: 1.53, hole: .16, hud: .15,
      m: { fit: .34 } },
    // workflow: on its side behind the flow, pouring left → right into the agents
    { sel: "#workflow", anchor: ".flow", ax: .42, fit: .16, roll: -PI / 2, pitch: .6, op: .45, disk: 0, hud: .2,
      m: { anchor: null, roll: 0, fit: null, s: .9, op: .22 } },
    { sel: "#roi", y: .5, s: 1.1, op: .2, disk: .12, pitch: .75 },
    // use case: small and upright on the step timeline, gliding down the line
    { sel: "#case", anchor: ".case-steps", ax: 0, ox: 14, ay: null, y: .5, s: .26, op: .45, disk: 0, pitch: .36, hud: .35, stick: 0,
      m: { anchor: null, x: .5, y: .62, s: .75, op: .16 } },
    // pricing: a whirlpool behind the featured plan; its rim is a halo around the cards
    { sel: "#pricing", anchor: ".tiers", ay: .42, fit: .38, pitch: 1.45, op: .5, disk: .08, hud: .15, m: { ay: .3, fit: .5, op: .3 } },
    { sel: "#faq", x: .24, y: .64, s: .85, op: .3, disk: .2, pitch: .55, m: { x: .5, op: .16 } },
    { sel: "#demo", x: .25, y: .76, s: .8, op: .3, disk: .2, pitch: .55, m: { x: .5, op: .16 } },
    // footer: a horizon — only the upper cone flares up from the bottom edge
    { sel: ".site-footer", y: 1.04, s: 1.25, pitch: .8, op: .32, disk: 0, hud: 0, m: { s: 1.1 } },
  ].filter(function (P) { return P.sel === ".hg" || P.sel === "#platform"; })
   .map(function (P) { P.el = document.querySelector(P.sel); return P; }).filter(function (P) { return P.el; });

  // MARK: - World hook (prototype-h)
  /* World hook (prototype-h): after the platform the page is one scroll-driven world
     (chapters.js). It hands the vortex a pose every frame: VG.pose (same keys as a computed
     pose, S in px) blended in by VG.w (0 = document poses, 1 = world). VG.kick(x) charges the
     flow for a moment (e.g. when a ROI slider moves); (VG.rail is no longer shown.) */
  var VG = (window.VG = window.VG || { pose: null, w: 0, rail: null });
  VG.kick = function (x) { boost = Math.max(boost, x); };
  var KEYS = ["cx", "cy", "S", "disk", "streams", "op", "pitch", "roll", "hole", "hud", "hero", "stick"];
  var cur = null, active = null;

  function targetPose() {
    var mobile = W < 720;
    var se = document.scrollingElement || document.documentElement;
    var remaining = se.scrollHeight - (scrollY + H);
    // probe: mid-screen, moving to the bottom edge at the end so the short footer can take over
    var probe = H * 0.5 + H * 0.5 * Math.max(0, Math.min(1, 1 - remaining / (H * 0.6)));
    var acc = {}, tw = 0, best = 0;
    KEYS.forEach(function (k) { acc[k] = 0; });
    POSES.forEach(function (P) {
      var r = P.el.getBoundingClientRect();
      var d = probe < r.top ? r.top - probe : probe > r.bottom ? probe - r.bottom : 0;
      var w = 1 - d / (H * 0.22);
      if (w <= 0) return;
      w = w * w * (3 - 2 * w);
      if (w > best) { best = w; active = P; }
      function get(k) { if (mobile && P.m && k in P.m) return P.m[k]; return k in P ? P[k] : DEF[k]; }
      var a = get("anchor"), ae = a && document.querySelector(a), ar = ae && ae.getBoundingClientRect();
      var anchored = !!(ar && ar.width), v = {};
      if (anchored) {
        v.cx = ar.left + ar.width * get("ax") + get("ox");
        v.cy = get("ay") == null ? get("y") * H : ar.top + ar.height * get("ay");
        v.S = get("fit") != null ? get("fit") * ar.width : SB * get("s");
      } else { v.cx = get("x") * W; v.cy = get("y") * H; v.S = SB * get("s"); }
      v.cy += get("dy") * H;
      v.stick = "stick" in P ? P.stick : anchored ? 1 : 0;
      ["disk", "streams", "op", "pitch", "roll", "hole", "hud", "hero"].forEach(function (k) { v[k] = get(k); });
      KEYS.forEach(function (k) { acc[k] += v[k] * w; });
      tw += w;
    });
    if (!tw) return { cx: W / 2, cy: H / 2, S: SB, disk: DEF.disk, streams: 0, op: DEF.op, pitch: DEF.pitch, roll: 0, hole: 0, hud: DEF.hud, hero: 0, stick: 0 };
    KEYS.forEach(function (k) { acc[k] /= tw; });
    return acc;
  }
  function place(dt) {
    var tp = targetPose(), sy = scrollY, ww = VG.pose ? Math.max(0, Math.min(1, VG.w)) : 0;
    if (ww > 0) KEYS.forEach(function (k) { tp[k] = tp[k] * (1 - ww) + (VG.pose[k] == null ? tp[k] : VG.pose[k]) * ww; });
    VG.SB = SB;
    if (!cur || !(dt > 0) || reduced) cur = tp;
    else {
      cur.cy -= (sy - lastPlaceY) * tp.stick;   // ride along with anchored poses, no lag
      var e = 1 - Math.exp(-dt * (4.5 + 9 * ww)); // the world's camera is already smoothed
      KEYS.forEach(function (k) { cur[k] += (tp[k] - cur[k]) * e; });
    }
    lastPlaceY = sy;
    rail();
  }

  // MARK: - Shaders
  var SHAPE = [
    "const float Y0 = 0.12; const float RN = 0.055; const float R1 = 1.0; const float D = 4.2; const float YB = 1.24;", // YB: bottom end, mirrors the top (-1) around the neck
    "float sq(float x){ return x * x; }",
    "float rad(float y){ return RN + (R1 - RN) * pow(abs(y - Y0) / (Y0 + 1.0), 1.9); }",
    "uniform vec2 uRes; uniform vec2 uC; uniform float uS; uniform float uYaw; uniform float uPitch; uniform float uRoll; uniform float uT; uniform float uAsm; uniform float uHeat; uniform float uAlpha; uniform float uDisk;",
    // the neck is the origin: it lands exactly on the pose's point
    "vec3 proj(vec3 p){ p.y -= Y0; float cy = cos(uYaw), sy = sin(uYaw); float x1 = p.x * cy - p.z * sy, z1 = p.x * sy + p.z * cy;",
    "  float cp = cos(uPitch), sp = sin(uPitch); float y2 = p.y * cp - z1 * sp, z2 = p.y * sp + z1 * cp; float k = D / (D + z2);",
    "  return vec3(x1 * k, y2 * k, z2); }",
    "vec2 toPx(vec3 q){ vec2 o = q.xy * uS; float c = cos(uRoll), s = sin(uRoll); return uC + vec2(o.x * c - o.y * s, o.x * s + o.y * c); }",
    "vec4 clipPx(vec2 px){ return vec4((px / uRes * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0); }",
  ].join("\n");

  var VS_P = [
    "precision highp float;",
    "attribute vec4 aA; attribute vec4 aB; attribute vec2 aC;", // aA: u0, th0, j, speed · aB: r1, r2, r3, - · aC: end, side
    SHAPE,
    "uniform float uTau; uniform float uPx;",
    "varying vec4 vCol; varying float vSide; varying float vEnd;",
    "float g(float v){ return atan((v - 0.5) / 0.07); }",
    "vec4 world(float t, out float uo){",
    "  float u = fract(aA.x + t * aA.w * 0.045); uo = u;",
    "  float th = aA.y + t * 0.22; vec3 p; float a = 1.0;",
    "  if (u < 0.14) {",
    "    float w = u / 0.14, iw = 1.0 - w;",
    "    float r = R1 * aA.z * (1.0 + 1.5 * pow(iw, 1.4));",
    "    float ang = th + 3.2 * atan((-1.0 - Y0) / 0.12) - 2.6 * pow(iw, 1.2);",
    // the inflow rises as it spirals in from further out: a flared bell, not a flat disc
    "    p = vec3(cos(ang) * r, -1.0 - 0.5 * pow(iw, 1.3) + (aB.x - 0.5) * 0.08 * iw, sin(ang) * r);",
    "    a = smoothstep(0.0, 0.5, w) * 0.75 * uDisk;",
    "  } else if (u < 0.86) {",
    "    float v = (u - 0.14) / 0.72, k = 0.18;",
    "    float s = (v + k * (g(v) - g(0.0))) / (1.0 + k * (g(1.0) - g(0.0)));",
    "    float y = -1.0 + (YB + 1.0) * s, r = rad(y) * aA.z;",
    "    float ang = th + 3.2 * atan((y - Y0) / 0.12) + 5.0 * s;",
    "    p = vec3(cos(ang) * r, y, sin(ang) * r);",
    "  } else {",
    "    float w = (u - 0.86) / 0.14;",
    // outflow = the inflow mirrored: keeps spiralling while it flares out and down
    "    float r = R1 * aA.z * (1.0 + 1.5 * pow(w, 1.4));",
    "    float ang = th + 3.2 * atan((YB - Y0) / 0.12) + 5.0 + 2.6 * pow(w, 1.2);",
    "    p = vec3(cos(ang) * r, YB + 0.5 * pow(w, 1.3) + (aB.x - 0.5) * 0.08 * w, sin(ang) * r);",
    "    a = (1.0 - smoothstep(0.5, 1.0, w)) * 0.75 * uDisk;",
    "  }",
    "  return vec4(p, a);",
    "}",
    "float intro(float a){ float b = 1.0 - pow(1.0 - clamp(a, 0.0, 1.0), 3.0); return clamp((b - aB.z * 0.3) / 0.7, 0.0, 1.0); }",
    "vec2 swirl(vec2 px, float e){",
    "  if (e >= 1.0) return px;",
    "  vec2 r = (px - uC) * (1.0 + (1.0 - e) * 2.2); float a = (1.0 - e) * 2.6, c = cos(a), s = sin(a);",
    "  return uC + vec2(r.x * c - r.y * s, r.x * s + r.y * c);",
    "}",
    "void main(){",
    "  float uh, ut; vec4 h = world(uT, uh); vec4 tl = world(uT - uTau, ut);",
    "  if (ut > uh) tl = h;",
    "  float e = intro(uAsm), eT = intro(uAsm - 0.035);",
    "  vec3 qh = proj(h.xyz), qt = proj(tl.xyz);",
    "  vec2 ph = swirl(toPx(qh), e), pt = swirl(toPx(qt), eT);",
    "  vec2 d = ph - pt; float len = length(d);",
    "  vec2 dir = len > 0.001 ? d / len : vec2(1.0, 0.0);",
    "  float mn = 2.6 * uPx, mx = 46.0 * uPx;",
    "  if (len < mn) pt = ph - dir * mn; else if (len > mx) pt = ph - dir * mx;",
    "  bool front = qh.z < 0.0;",
    "  float wdt = (front ? 1.8 : 1.1) * uPx + 1.0;",
    "  vec2 px = mix(pt, ph, aC.x) + vec2(-dir.y, dir.x) * aC.y * wdt * 0.5;",
    "  gl_Position = clipPx(px);",
    "  float y = h.y, near = exp(-sq((y - Y0) / 0.25));",
    "  vec3 gold = vec3(0.77, 0.54, 0.20), hi = vec3(0.96, 0.84, 0.60), wh = vec3(1.0, 0.96, 0.89);",
    "  vec3 col = mix(gold * (0.85 + aB.x * 0.3), hi, clamp(near * 1.2 + uHeat * 0.5, 0.0, 1.0));",
    "  col = mix(col, wh, clamp(pow(near, 3.0) * 0.9 + uHeat * 0.35, 0.0, 1.0));",
    "  float al = h.w * (front ? 0.85 : 0.3) * e * uAlpha;",
    "  vCol = vec4(col, al); vSide = aC.y * wdt / max(wdt - 1.0, 0.5); vEnd = aC.x;",
    "}",
  ].join("\n");
  var FS_P = [
    "precision highp float; varying vec4 vCol; varying float vSide; varying float vEnd;",
    "void main(){ float a = vCol.a * clamp((1.0 - abs(vSide)) * 2.0 + 1.0, 0.0, 1.0) * mix(0.55, 1.0, vEnd);",
    "  gl_FragColor = vec4(vCol.rgb * a, a); }",
  ].join("\n");
  var VS_W = [
    "precision highp float;",
    "attribute vec4 aW;",
    SHAPE,
    "uniform float uSpin; varying vec4 vCol;",
    "void main(){",
    "  float ang, y, al; float NR = 26.0;",
    "  if (aW.z < 0.5) { ang = aW.x + uSpin; y = -1.0 + (YB + 1.0) * aW.y; al = 0.16 * smoothstep(0.0, 0.06, aW.y) * smoothstep(1.0, 0.88, aW.y); }",
    "  else { ang = aW.y * 6.2831853; float f = fract((aW.w + uT * 0.5) / NR); y = -1.0 + (YB + 1.0) * f;",
    "         float n = exp(-sq((y - Y0) / 0.35)); al = (0.07 + 0.36 * n) * min(1.0, min(f * 8.0, (1.0 - f) * 8.0)); }",
    "  float r = rad(y); vec3 q = proj(vec3(cos(ang) * r, y, sin(ang) * r));",
    "  gl_Position = clipPx(toPx(q));",
    "  float near = exp(-sq((y - Y0) / 0.35));",
    "  vec3 col = mix(vec3(0.77, 0.54, 0.2), vec3(0.96, 0.84, 0.6), clamp(near + uHeat * 0.4, 0.0, 1.0));",
    "  vCol = vec4(col, al * (q.z < 0.0 ? 1.0 : 0.38) * uAsm * uAsm * uAlpha);",
    "}",
  ].join("\n");
  var FS_W = "precision highp float; varying vec4 vCol; void main(){ gl_FragColor = vec4(vCol.rgb * vCol.a, vCol.a); }";

  function prog(vs, fs) {
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p: p, u: u };
  }
  var PP, PW, pBuf, wBuf, nP = 0, nW = 0;
  var CORNERS = [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]];
  if (gl) {
    try {
      PP = prog(VS_P, FS_P); PW = prog(VS_W, FS_W);
      nP = innerWidth < 720 ? 5000 : 12000;
      var pd = new Float32Array(nP * 6 * 10);
      for (var i = 0; i < nP; i++) {
        var u0 = Math.random(), th = Math.random() * PI * 2;
        var j = Math.random() < 0.72 ? 0.97 + Math.random() * 0.06 : Math.sqrt(Math.random()) * 0.9;
        var sp = 0.7 + Math.random() * 0.6, r1 = Math.random(), r2 = Math.random(), r3 = Math.random();
        for (var ci = 0; ci < 6; ci++) pd.set([u0, th, j, sp, r1, r2, r3, 0, CORNERS[ci][0], CORNERS[ci][1]], (i * 6 + ci) * 10);
      }
      pBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pBuf); gl.bufferData(gl.ARRAY_BUFFER, pd, gl.STATIC_DRAW);
      var wd = [], M = 32, SEG = 80, NR = 26, RS = 110;
      for (var m = 0; m < M; m++) for (var s = 0; s < SEG; s++) wd.push((m / M) * 6.2832, s / SEG, 0, 0, (m / M) * 6.2832, (s + 1) / SEG, 0, 0);
      for (var r = 0; r < NR; r++) for (var k = 0; k < RS; k++) wd.push(0, k / RS, 1, r, 0, (k + 1) / RS, 1, r);
      nW = wd.length / 4;
      wBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, wBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(wd), gl.STATIC_DRAW);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
    } catch (err) { console.warn("WebGL vortex disabled:", err); gl = null; }
  }

  var V = { cx: 0, cy: 0, S: 1, yaw: 0, pitch: .36, roll: 0, op: 1 }; // the camera used this frame
  function setCommon(P, heat) {
    var u = P.u;
    gl.uniform2f(u.uRes, glc.width, glc.height); gl.uniform2f(u.uC, V.cx * DPR, V.cy * DPR); gl.uniform1f(u.uS, V.S * DPR);
    gl.uniform1f(u.uYaw, V.yaw); gl.uniform1f(u.uPitch, V.pitch); gl.uniform1f(u.uRoll, V.roll);
    gl.uniform1f(u.uT, T); gl.uniform1f(u.uAsm, asm); gl.uniform1f(u.uHeat, heat); gl.uniform1f(u.uAlpha, V.op); if (u.uDisk) gl.uniform1f(u.uDisk, cur.disk);
  }
  function drawGL(heat, tau) {
    gl.viewport(0, 0, glc.width, glc.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (V.op < 0.005) return;
    gl.useProgram(PW.p); setCommon(PW, heat); gl.uniform1f(PW.u.uSpin, T * 0.08);
    var la = gl.getAttribLocation(PW.p, "aW");
    gl.bindBuffer(gl.ARRAY_BUFFER, wBuf); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 16, 0);
    gl.drawArrays(gl.LINES, 0, nW); gl.disableVertexAttribArray(la);
    gl.useProgram(PP.p); setCommon(PP, heat);
    gl.uniform1f(PP.u.uTau, tau); gl.uniform1f(PP.u.uPx, DPR);
    var a = gl.getAttribLocation(PP.p, "aA"), b = gl.getAttribLocation(PP.p, "aB"), cc = gl.getAttribLocation(PP.p, "aC");
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 40, 0);
    gl.enableVertexAttribArray(b); gl.vertexAttribPointer(b, 4, gl.FLOAT, false, 40, 16);
    gl.enableVertexAttribArray(cc); gl.vertexAttribPointer(cc, 2, gl.FLOAT, false, 40, 32);
    gl.drawArrays(gl.TRIANGLES, 0, nP * 6);
    gl.disableVertexAttribArray(a); gl.disableVertexAttribArray(b); gl.disableVertexAttribArray(cc);
  }

  // MARK: - HUD
  var o = { x: 0, y: 0, z: 0, k: 1 };
  function project(x, y, z) {
    y -= Y0;
    var cy = Math.cos(V.yaw), sy = Math.sin(V.yaw), x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    var cp = Math.cos(V.pitch), sp = Math.sin(V.pitch), y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, k = D / (D + z2);
    var ox = x1 * k * V.S, oy = y2 * k * V.S, cr = Math.cos(V.roll), sr = Math.sin(V.roll);
    o.x = V.cx + ox * cr - oy * sr; o.y = V.cy + ox * sr + oy * cr; o.z = z2; o.k = k; return o;
  }
  function ring(r, y, n, from, to) {
    hx.beginPath();
    for (var i = 0; i <= n; i++) { var a = from + (to - from) * (i / n), q = project(Math.cos(a) * r, y, Math.sin(a) * r); if (i) hx.lineTo(q.x, q.y); else hx.moveTo(q.x, q.y); }
  }
  var sprite = (function () {
    var c = document.createElement("canvas"); c.width = c.height = 128;
    var x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,244,222,1)"); g.addColorStop(0.18, "rgba(246,215,154,.75)"); g.addColorStop(0.45, "rgba(197,138,50,.22)"); g.addColorStop(1, "rgba(197,138,50,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c;
  })();
  function glow(x, y, r, a) { if (a <= 0.003) return; hx.globalAlpha = Math.min(1, a); hx.drawImage(sprite, x - r, y - r, r * 2, r * 2); hx.globalAlpha = 1; }
  function c(r, g, b, a) { return "rgba(" + r + "," + g + "," + b + "," + Math.max(0, a).toFixed(3) + ")"; }
  function segs(arr, style) { hx.strokeStyle = style; hx.beginPath(); for (var i = 0; i < arr.length; i += 4) { hx.moveTo(arr[i], arr[i + 1]); hx.lineTo(arr[i + 2], arr[i + 3]); } hx.stroke(); }

  function drawHUD(dt, heat) {
    hx.setTransform(DPR, 0, 0, DPR, 0, 0);
    hx.clearRect(0, 0, W, H);
    var A = asm * V.op, HA = A * cur.hud, HE = cur.hero, S = V.S;
    if (A < 0.005) return;
    var core = project(0, Y0, 0), cx0 = core.x, cy0 = core.y, br = 0.85 + 0.15 * Math.sin(clock * 2.1);
    hx.globalCompositeOperation = "lighter";
    glow(cx0, cy0, S * (0.55 + heat * 0.35) * br * (1 + flash * 0.3), (0.55 + heat * 0.35 + flash * 0.35) * A);

    // input beam (hero only): straight down through the funnel into the core
    // (the logo); one video packet at a time rides it and lands in the logo
    if (HE > 0.02) {
      var top = Math.min(0, cy0 - H), bx = cx0;
      var bg = hx.createLinearGradient(0, top, 0, cy0);
      bg.addColorStop(0, c(246, 215, 154, 0)); bg.addColorStop(0.7, c(246, 215, 154, 0.3 * A * HE)); bg.addColorStop(1, c(255, 240, 210, 0.85 * A * HE));
      hx.strokeStyle = bg;
      hx.lineWidth = 7; hx.globalAlpha = 0.22; hx.beginPath(); hx.moveTo(bx, top); hx.lineTo(bx, cy0); hx.stroke();
      hx.lineWidth = 1.3; hx.globalAlpha = 1; hx.beginPath(); hx.moveTo(bx, top); hx.lineTo(bx, cy0); hx.stroke();
      if (!reduced) { packetAcc += dt; if (packetAcc > 2.6 / (1 + charge * 3) && logoIn > 0.9) { packetAcc = 0; packets.push({ u: 0 }); } }
      var from = Math.max(top, cy0 - H * 0.9);
      for (var i = packets.length - 1; i >= 0; i--) {
        var p = packets[i]; p.u += dt / 1.15;
        if (p.u >= 1) { packets.splice(i, 1); flash = 1; continue; }
        var py = from + (cy0 - from) * p.u * p.u;
        glow(bx, py, 28, 0.95 * HE);
        hx.strokeStyle = c(255, 246, 228, 0.75 * HE); hx.lineWidth = 2; hx.beginPath(); hx.moveTo(bx, py - 90 * p.u); hx.lineTo(bx, py); hx.stroke();
      }
    }

    hx.globalCompositeOperation = "source-over"; hx.lineWidth = 1;
    // black hole: dark disc + photon ring; particles vanish behind its edge
    if (cur.hole > 0.004) {
      var hr = cur.hole, hk = core.k * S * hr;
      var ry = hk * Math.abs(Math.sin(V.pitch));
      hx.save(); hx.translate(cx0, cy0); hx.rotate(V.roll);
      hx.beginPath(); hx.ellipse(0, 0, hk, ry, 0, 0, PI * 2);
      hx.fillStyle = c(5, 7, 10, Math.min(1, A * 1.4)); hx.fill();
      hx.shadowColor = c(197, 138, 50, 0.9 * A); hx.shadowBlur = hk * 0.5;
      hx.lineWidth = Math.max(1.2, hk * 0.06); hx.strokeStyle = c(246, 215, 154, 0.85 * A); hx.stroke();
      hx.restore();
    }
    if (HA > 0.01) {
      var spin = clock * (1 + charge * 4);
      hx.setLineDash([14, 10]); hx.lineDashOffset = spin * 12; ring(0.32, Y0, 100, 0, PI * 2); hx.strokeStyle = c(197, 138, 50, 0.35 * HA); hx.stroke();
      hx.setLineDash([]);
      var tf = [];
      for (var k = 0; k < 72; k++) {
        var a = (k / 72) * PI * 2 - spin * 0.2, len = k % 6 ? 0.025 : 0.06;
        var a1 = project(Math.cos(a) * 0.44, Y0, Math.sin(a) * 0.44), ax = a1.x, ay = a1.y, az = a1.z;
        var a2 = project(Math.cos(a) * (0.44 + len), Y0, Math.sin(a) * (0.44 + len));
        if (az < 0.05 || V.pitch > 1) tf.push(ax, ay, a2.x, a2.y);
      }
      segs(tf, c(197, 138, 50, 0.45 * HA));
    }
    drawStreams(dt, A);   // output lines go behind the logo
    // the core is the logo, lying in the plane of the innermost HUD ring:
    // its own ring IS that circle (same radius, same perspective, follows the
    // camera orbit). It pops in at ignition and pulses when a video lands.
    var LA = A * logoIn * Math.max(0, 1 - cur.hole * 8) * Math.max(0, cur.hero * 1.5 - 0.5); // hero only: fades out as you scroll away
    if (LA > 0.01 && logoLight) {
      var LW = 0.2 / 0.96 * (0.6 + 0.4 * logoIn) * (1 + flash * 0.08 + charge * 0.12); // world half-size (ring ≈ 96% of the image)
      var o0 = project(0, Y0, 0), ox0 = o0.x, oy0 = o0.y;
      var px1 = project(1, Y0, 0), ax = px1.x - ox0, ay = px1.y - oy0;   // image x → world +x
      var pz1 = project(0, Y0, -1), bx = pz1.x - ox0, by = pz1.y - oy0;  // image y (down) → world -z (towards you)
      hx.globalCompositeOperation = "lighter";
      glow(cx0, cy0, S * LW * 2.2, (0.18 + flash * 0.3) * LA);
      function plate(scale, alpha) {
        hx.globalAlpha = Math.min(1, alpha);
        var k = LW * scale;
        hx.setTransform(DPR * ax * k, DPR * ay * k, DPR * bx * k, DPR * by * k, DPR * ox0, DPR * oy0);
        hx.drawImage(logoLight, -1, -1, 2, 2);
      }
      plate(1.05, 0.06 * LA * (1 + flash));
      // the logo sits IN FRONT: a dark disc hides the particles, the input
      // beam and the output lines behind it, then the logo is drawn opaque
      hx.globalCompositeOperation = "source-over";
      hx.globalAlpha = Math.min(1, LA * 0.94);
      hx.setTransform(DPR * ax * LW, DPR * ay * LW, DPR * bx * LW, DPR * by * LW, DPR * ox0, DPR * oy0);
      hx.beginPath(); hx.arc(0, 0, 0.97, 0, PI * 2); hx.fillStyle = "#05070a"; hx.fill();
      plate(1, LA * 0.95);                                            // the logo itself
      hx.globalCompositeOperation = "lighter";
      plate(1, LA * (0.12 + flash * 0.45 + charge * 0.45));           // gold sheen, burns white-hot on a landing / charge
      hx.setTransform(DPR, 0, 0, DPR, 0, 0); hx.globalAlpha = 1;
      hx.globalCompositeOperation = "source-over";
      if (flash > 0) { // landing ring spreading out in the same plane
        ring(0.2 * (1.05 + (1 - flash) * 1.4), Y0, 90, 0, PI * 2);
        hx.strokeStyle = c(246, 215, 154, 0.8 * flash * LA); hx.lineWidth = 1.5; hx.stroke(); hx.lineWidth = 1;
      }
    }
    flash = Math.max(0, flash - dt * 1.5);
    drawNote(A);
    if (charge > 0.01) {
      ring(0.56, Y0, 120, -PI / 2, -PI / 2 + PI * 2 * charge);
      hx.strokeStyle = c(255, 236, 200, 0.85); hx.lineWidth = 2; hx.stroke(); hx.lineWidth = 1;
    }
    hx.globalCompositeOperation = "lighter";
    for (var s = shocks.length - 1; s >= 0; s--) {
      var sh = shocks[s]; sh.u += dt / (0.9 + sh.p * 0.4);
      if (sh.u >= 1) { shocks.splice(s, 1); continue; }
      var se = 1 - Math.pow(1 - sh.u, 3);
      ring(0.06 + se * (1.1 + sh.p * 1.3), Y0, 120, 0, PI * 2);
      hx.strokeStyle = c(246, 215, 154, 0.85 * (1 - sh.u) * A); hx.lineWidth = 2.5 * (1 - sh.u) + 0.5; hx.stroke();
      glow(cx0, cy0, S * (0.25 + se * 0.6 * sh.p), 0.6 * (1 - sh.u) * A);
    }
    hx.lineWidth = 1; hx.globalCompositeOperation = "source-over";
  }

  // MARK: - Hero note line
  /* ------------------------------------------------------- hero note line
     A thin leader line from the core's tick ring to the detail note on the
     right (.hg__note): out sideways, then an elbow down/up into the text. */
  var note = document.querySelector(".hg__note");
  function drawNote(A) {
    if (!note || W <= 1100 || cur.hero < 0.02) return;
    var NA = A * cur.hero * logoIn;
    if (NA < 0.01) return;
    var r = note.getBoundingClientRect(); if (!r.width) return;
    var s0 = project(0.5, Y0, 0), sx = s0.x, sy = s0.y;
    var ex = r.left - 14, ey = r.top + 7;               // level with the note's label
    var kx = Math.max(sx + 20, ex - 56);
    var g = hx.createLinearGradient(sx, 0, ex, 0);
    g.addColorStop(0, c(246, 215, 154, 0.15 * NA)); g.addColorStop(1, c(246, 215, 154, 0.6 * NA));
    hx.strokeStyle = g; hx.lineWidth = 1;
    hx.beginPath(); hx.moveTo(sx, sy); hx.lineTo(kx, sy); hx.lineTo(kx + Math.abs(ey - sy) * 0.6 + 10, ey); hx.lineTo(ex, ey); hx.stroke();
    hx.beginPath(); hx.arc(sx, sy, 2, 0, PI * 2); hx.fillStyle = c(246, 215, 154, 0.6 * NA); hx.fill();
    hx.beginPath(); hx.arc(ex, ey, 2.4, 0, PI * 2); hx.fillStyle = c(255, 236, 200, 0.9 * NA); hx.fill();
  }

  // MARK: - Output streams
  /* ------------------------------------------------------- output streams
     Lines from the rim of the lower cone to every social tile in #platform
     (read live from the DOM, so they follow the scroll). Dashes flow out,
     sparks ride them and light up the tile they land on. Hovered or selected
     tiles get a brighter line and more sparks. */
  var tiles = [].slice.call(document.querySelectorAll("#platform .channel"));
  var sparks = [], sparkAcc = 0, streamIn = reduced ? 1 : 0, hovered = -1;
  tiles.forEach(function (el, j) {
    el.addEventListener("pointerenter", function () { hovered = j; });
    el.addEventListener("pointerleave", function () { if (hovered === j) hovered = -1; });
  });
  function hitTile(j) { var el = tiles[j]; if (!el) return; el.classList.remove("is-hit"); void el.offsetWidth; el.classList.add("is-hit"); }
  function streamPath(j, core) {
    var r = tiles[j].getBoundingClientRect();
    var d = { x: r.left + r.width / 2, y: r.top - 3 };
    var a = { x: core.x, y: core.y };              // out of the core, like the input beam goes in
    d.y -= 6;                                     // end just above the tile, at its port
    var dist = Math.max(80, d.y - a.y);
    return { a: a, b: { x: a.x, y: a.y + dist * 0.6 }, c: { x: d.x, y: d.y - dist * 0.45 }, d: d, off: r.top > H * 4 || r.bottom < -H };
  }
  function bez(P, t) {
    var u = 1 - t;
    return { x: u * u * u * P.a.x + 3 * u * u * t * P.b.x + 3 * u * t * t * P.c.x + t * t * t * P.d.x,
             y: u * u * u * P.a.y + 3 * u * u * t * P.b.y + 3 * u * t * t * P.c.y + t * t * t * P.d.y };
  }
  function drawStreams(dt, A) {
    var SA = A * cur.streams;
    if (logoIn > 0.9 || cur.hero < 0.5) streamIn = Math.min(1, streamIn + dt / 1.2);
    if (SA < 0.01 || !tiles.length) { sparks.length = 0; return; }
    var core = project(0, Y0, 0), paths = [];
    for (var j = 0; j < tiles.length; j++) paths.push(streamPath(j, core));
    hx.save();
    hx.lineCap = "round";
    for (var k = 0; k < paths.length; k++) {
      var P = paths[k]; if (P.off) continue;
      // stagger spread over however many tiles there are, so the last line still reaches its tile
      // (streamIn stops at 1: a fixed 0.08 per tile left lines 9+ short of their port)
      var reveal = Math.max(0, Math.min(1, streamIn * 1.6 - k * 0.56 / Math.max(1, paths.length - 1)));
      if (reveal <= 0) continue;
      var hot = k === hovered || tiles[k].getAttribute("aria-pressed") === "true" || tiles[k].classList.contains("is-related");
      var g = hx.createLinearGradient(0, P.a.y, 0, Math.max(P.a.y + 1, P.d.y));
      g.addColorStop(0, c(255, 240, 210, 0.85 * SA));                    // as bright as the beam at the core
      g.addColorStop(0.3, c(246, 215, 154, (hot ? 0.5 : 0.28) * SA));
      g.addColorStop(1, c(246, 215, 154, (hot ? 0.75 : 0.4) * SA));
      hx.beginPath(); hx.moveTo(P.a.x, P.a.y);
      if (reveal >= 1) hx.bezierCurveTo(P.b.x, P.b.y, P.c.x, P.c.y, P.d.x, P.d.y);
      else for (var n = 1; n <= 30; n++) { var q = bez(P, (n / 30) * reveal); hx.lineTo(q.x, q.y); }
      hx.strokeStyle = g;
      hx.globalAlpha = 0.16; hx.lineWidth = 3.5; hx.stroke();            // soft glow, like the input beam
      hx.globalAlpha = 1; hx.lineWidth = hot ? 1.4 : 1; hx.stroke();    // thin core
      if (reveal >= 1) {                              // port where it plugs into the tile
        hx.beginPath(); hx.arc(P.d.x, P.d.y, hot ? 2.6 : 2, 0, PI * 2);
        hx.fillStyle = c(255, 236, 200, (hot ? 0.95 : 0.6) * SA); hx.fill();
      }
    }
    hx.restore();
    // pulses: one bright packet at a time per line, like the video on the input beam
    if (!reduced && streamIn >= 1) {
      sparkAcc += dt * (1.1 + rushNow * 2);
      while (sparkAcc > 1) {
        sparkAcc -= 1;
        var act = []; tiles.forEach(function (t, ti) { if (t.getAttribute("aria-pressed") === "true" || t.classList.contains("is-related")) act.push(ti); });
        var rnd = Math.random();
        var jj = hovered >= 0 && rnd < 0.5 ? hovered : act.length && rnd < 0.75 ? act[(Math.random() * act.length) | 0] : (Math.random() * tiles.length) | 0;
        sparks.push({ j: jj, u: 0, v: 0.75 + Math.random() * 0.25 });
      }
    }
    hx.globalCompositeOperation = "lighter";
    for (var i = sparks.length - 1; i >= 0; i--) {
      var sp = sparks[i]; sp.u += dt * sp.v / 1.3;
      var P2 = paths[sp.j];
      if (sp.u >= 1) { sparks.splice(i, 1); if (!P2.off && P2.d.y > 0 && P2.d.y < H) hitTile(sp.j); continue; }
      if (P2.off) continue;
      var e = 1 - (1 - sp.u) * (1 - sp.u), pt = bez(P2, e), tl = bez(P2, Math.max(0, e - 0.06)); // shot out of the core, easing out
      var pa = Math.min(1, sp.u * 8) * SA;
      glow(pt.x, pt.y, 18, 0.85 * pa);
      hx.strokeStyle = c(255, 246, 228, 0.7 * pa); hx.lineWidth = 1.6;
      hx.beginPath(); hx.moveTo(tl.x, tl.y); hx.lineTo(pt.x, pt.y); hx.stroke();
    }
    hx.lineWidth = 1;
    hx.globalCompositeOperation = "source-over";
  }

  // MARK: - Side rail
  // just a hairline that slowly fills with the page's scroll progress (no labels)
  var railEl = document.createElement("div");
  railEl.className = "vg-rail"; railEl.setAttribute("aria-hidden", "true");
  railEl.innerHTML = '<i class="vg-rail__bar"><i></i></i>';
  document.body.appendChild(railEl);
  var railBar = railEl.querySelector(".vg-rail__bar i"), railP = -1;
  function rail() {
    var se = document.scrollingElement || document.documentElement;
    var target = Math.max(0, Math.min(1, scrollY / Math.max(1, se.scrollHeight - H)));
    railP = railP < 0 || reduced ? target : railP + (target - railP) * 0.06; // eased: fills slowly behind the scroll
    railBar.style.transform = "scaleY(" + railP.toFixed(4) + ")";
    railEl.classList.toggle("is-on", cur.hero < 0.5);
  }

  // MARK: - Loop
  function layout() {
    W = innerWidth; H = innerHeight;
    DPR = Math.min(devicePixelRatio || 1, 2);
    [glc, hud].forEach(function (cv) { cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); });
    SB = W < 720 ? Math.min(W * 0.5, H * 0.26) : W < 1101 ? Math.min(H * 0.32, W * 0.28) : Math.min(H * 0.36, W * 0.27);
    cur = null;
  }
  function frame(dt) {
    clock += dt;
    place(dt);
    VG.neck = { x: cur.cx, y: cur.cy };   // loader.js parks its drop here
    if (held) return;
    if (!reduced) asm = Math.min(1, asm + dt / 2.2);
    if (logoGo) { logoT = Math.min(1, logoT + dt / 0.7); var e1 = logoT - 1; logoIn = 1 + 2.6 * e1 * e1 * e1 + 1.6 * e1 * e1; }
    charge = holding ? Math.min(1, charge + dt / 1.8) : Math.max(0, charge - dt * 1.6);
    boost = Math.max(0, boost - dt * 0.7);
    var sy = scrollY;
    if (dt > 0) { vel += ((sy - lastSY) / dt - vel) * Math.min(1, dt * 6); }
    lastSY = sy;
    var rush = Math.min(Math.abs(vel) / 1400, 1.6); rushNow = rush;
    T += dt * (1 + charge * 4 + boost * 3 + rush * 1.6);
    if (asm < 1 && !reduced) T += dt * (1 - asm) * 2;
    var heat = Math.min(1, charge * 0.8 + boost * 0.5 + rush * 0.12);
    var tau = 0.045 + charge * 0.12 + boost * 0.08 + rush * 0.07;
    // camera: pose + pointer orbit (strong in the hero, gentle elsewhere) + idle drift
    var orbit = 0.1 + 0.25 * cur.hero;   // pointer parallax: subtle
    var drift = reduced ? 0 : Math.sin(clock * 0.13) * 0.1;
    yaw += (mx * 0.35 * orbit + drift - yaw) * 0.03;
    V.cx = cur.cx; V.cy = cur.cy; V.S = cur.S; V.roll = cur.roll; V.op = cur.op; V.yaw = yaw;
    V.pitch = cur.pitch + my * 0.12 * orbit * (1 - Math.min(1, cur.hole * 8)) + Math.max(-0.06, Math.min(0.06, vel / 9000));
    if (gl) drawGL(heat, tau);
    drawHUD(dt, heat);
  }

  if (fine && !reduced) addEventListener("pointermove", function (e) {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  if (hero) hero.addEventListener("pointerdown", function (e) {
    if (reduced || e.target.closest("a, button, input, label") || cur.hero < 0.5) return;
    holding = true; hero.classList.add("is-charging");
  });
  function release() {
    if (!holding) return;
    holding = false; if (hero) hero.classList.remove("is-charging");
    shocks.push({ u: 0, p: Math.max(0.35, charge) }); boost = Math.max(boost, charge); flash = 1;
  }
  addEventListener("pointerup", release);
  addEventListener("pointercancel", function () { holding = false; if (hero) hero.classList.remove("is-charging"); });

  layout();
  addEventListener("resize", function () { layout(); if (reduced) frame(0); });
  if (reduced) {
    T = 6; frame(0);
    var q = false;
    addEventListener("scroll", function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; frame(0); }); }, { passive: true });
    return;
  }
  // MARK: - Start
  // landing further down the page (anchor, restored scroll): no spiral-in
  function start(delay) {
    if (scrollY > innerHeight * 0.3) { asm = 1; logoGo = true; logoT = 1; }
    else setTimeout(function () { shocks.push({ u: 0, p: 1 }); logoGo = true; }, delay); // ignition: the logo pops in
  }
  // after the loader the logo is reborn as soon as the iris has opened
  if (held) addEventListener("mos:reveal", function () { held = false; start(1150); }, { once: true });
  else start(1700);
  var last = 0;
  (function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden) { last = 0; return; }
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
    frame(dt);
  })(performance.now());
})();
