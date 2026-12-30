// backdrop.js — everything beyond the sets: sky, sun, moon, stars, clouds, two mountain ranges, three far hill bands.
// It is camera-relative: it slides sideways with the camera (a little) and slowly along the journey, but never grows.
// All shapes come from seeded lattices indexed by position, so it is endless, continuous and different everywhere.
// Units here ("bd px"): x = 0 at the frame centre, y = 0 at the horizon (camera eye height), 1 unit = 1 px at 1080p.
import { K } from './core.js';
import { setTime, G } from './grade.js';

const R = (i, j, s) => { const r = K.rng(1 + ((K.hash(i, j, s) * 4294967295) >>> 0)); return r; };

// dist: virtual distance (sideways and vertical parallax); slide: bd px per world unit flown forwards
const RANGES = [
  { id: 'B', dist: 70000, slide: 0.0035, gap: 620, lo: 240, hi: 410, wide: [0.62, 0.95], base: 20, seed: 301 },
  { id: 'A', dist: 46000, slide: 0.0055, gap: 520, lo: 135, hi: 300, wide: [0.6, 1.05], base: 30, seed: 302 },
];
const BANDS = [
  { id: 3, dist: 27000, slide: 0.009, y: -12, amp: 88, wl: 620, seed: 311, tree: [16, 30], gap: 92 },
  { id: 2, dist: 18000, slide: 0.014, y: 12, amp: 78, wl: 760, seed: 312, tree: [22, 42], gap: 120 },
  { id: 1, dist: 12000, slide: 0.021, y: 44, amp: 66, wl: 940, seed: 313, tree: [28, 56], gap: 160 },
];

// height of one mountain at distance d (in half widths) from its top: a rounded crest, then long nearly straight sides that ease into the foot
const RC = 0.16, RK = Math.sqrt(1 + RC * RC) - RC;
const flank = (d) => (d >= 1 ? 0 : Math.pow(1 - (Math.sqrt(d * d + RC * RC) - RC) / RK, 1.12));
// a shoulder of a joined range (o.join): a small corner instead of a dome, with straight sides
const corner = (d) => (d >= 1 ? 0 : 1 - (Math.sqrt(d * d + 0.0025) - 0.05) / 0.9512);
const crest = (d) => (d >= 1 ? 0 : Math.pow(1 - (Math.sqrt(d * d + 0.0064) - 0.08) / 0.9232, 1.12));   // the top of a joined range: like flank, but narrower
// small straight-sided steps along a crest: -0.5 to 0.5, corners every `len` px
const steps = (x, len, s) => { const u = x / len, i = Math.floor(u); return K.lerp(K.hash(i, 5, s), K.hash(i + 1, 5, s), u - i) - 0.5; };
/**
 * K.softMountains(ctx, P, peaks, baseY, o): one range of overlapping rounded mountains. peaks: [{ x, h, l, r (half widths left and right), seed }, ...] in any order.
 * It is a height field: the outline is worked out for every x between o.x0 and o.x1, so it can never end in the picture, whatever the peaks are.
 * o: { x0, x1, sh (shift of the lattice, so that points do not swim), low (height of the saddles), join (0 = separate rounded mounds, 1 = one long range: two cornered shoulders each, stepped crest, shaded planes), color, light, dark, haze }
 */
K.softMountains = function (ctx, P, peaks, baseY, o) {
  const st = 13, sh = o.sh || 0, J = o.join || 0, X = []; for (let i = Math.floor((o.x0 + sh) / st) - 3; i <= (o.x1 + sh) / st + 3; i++) X.push(i * st - sh);
  const M = peaks.map((p) => {                              // each mountain with one or two lower shoulders (two in a joined range) and a slightly uneven edge
    const r = K.rng(p.seed), sub = [[r.range(0.3, 0.5), r.range(0.5, 0.64), r.range(0.26, 0.4)], [-r.range(0.34, 0.56), r.range(0.42, 0.6), r.range(0.24, 0.36)]], two = r() < 0.55 ? 1 : J, f = r.sign(), sd = p.seed % 997;
    const at = (x) => { const d = (x - p.x) / (x < p.x ? p.l : p.r); let v = J > 0 ? K.lerp(flank(Math.abs(d)), crest(Math.abs(d)), J) : flank(Math.abs(d)); sub.forEach(([c, k, w], i) => { const e = Math.abs((d - c * f) / w), q = i ? two : 1; if (q > 0) v = Math.max(v, q * k * (J > 0 ? K.lerp(flank(e), 1.12 * corner(e), J) : flank(e))); }); return v <= 0 ? 0 : p.h * v + ((K.noise1((x - p.x) / 46, sd) - 0.5) * 9 + (J > 0 ? J * 17 * steps(x - p.x, 84, sd) : 0)) * Math.min(1, v * 3); };
    return { p, at, f, r, sub, two };
  });
  const low = o.low || 0, saddle = (x) => low * (0.55 + 0.75 * K.noise1((x + sh) / 210, 77) + 0.16 * K.noise1((x + sh) / 60, 78) + (J > 0 ? J * 0.2 * steps(x + sh, 74, 79) : 0));   // the range never drops to nothing between two tops
  const top = X.map((x) => Math.max(saddle(x), ...M.map((m) => m.at(x)))), ridge = X.map((x, i) => [x, baseY - top[i]]), hi = Math.max(1, ...top);
  if (K.ridgeLog) { const m = ctx.getTransform(), c = P.cull; K.ridgeLog.push([(m.a * ridge[0][0] + m.e - c[0]) / P.res, (c[2] - m.a * ridge[ridge.length - 1][0] - m.e) / P.res]); }   // for the checker: how far the drawn range reaches past the visible rectangle
  P.fill(ctx, K.groundPath(ridge, baseY + 420, 1), o.color, {
    mottle: 0.36, mottlePx: 4, grain: 0.8,
    inner: (c) => {
      M.sort((a, b) => b.p.h - a.p.h);                      // tall ones behind, lower ones in front of them
      M.forEach(({ p, at, r, sub, f, two }, i) => {
        const pts = X.filter((x) => x > p.x - p.l - st && x < p.x + p.r + st).map((x) => [x, baseY - at(x) - (at(x) > 0 ? 0 : -30)]); if (pts.length < 3) return;
        const y = baseY - p.h, H = p.h, W = p.l + p.r, body = K.groundPath(pts, baseY + 420, 1);
        c.save(); c.clip(body); c.fillStyle = K.mix(o.color, i % 2 ? o.dark : o.light, r.range(0.05, 0.2)); c.fill(body);
        // light lies on the left side in broad brushed bands that run down the slope; the right side goes into soft shade
        P.blob(c, p.x - p.l * 0.2, y + H * 0.24, p.l * 0.5, H * 0.42, o.light, 0.62, -0.5); P.blob(c, p.x + p.r * 0.36, y + H * 0.5, p.r * 0.5, H * 0.5, o.dark, 0.42, 0.55);
        // the brush always runs down to the right, broad and soft, as in the poster; the light side gets more of it
        const q = K.clamp(Math.atan2(H, p.r), 0.35, 0.95);
        for (let k = 0; k < 5; k++) { const lit = k % 2 === 0, u = -0.55 + 0.27 * k, X0 = p.x + (u < 0 ? p.l : p.r) * u, len = H * r.range(0.42, 0.62); K.sponge(c, P, X0 + len * 0.35, baseY - at(X0) + len * 0.42, len, H * r.range(0.09, 0.16), lit ? o.light : o.dark, lit ? 0.4 : 0.36, { seed: p.seed + k, kind: 'sponge', rot: q }); }
        P.blob(c, p.x + W * 0.02, y + 6, W * 0.13, H * 0.1, o.light, 0.4);
        // planes: from the top and from each shoulder a shaded side with straight edges falls to the right
        if (J > 0.02) for (const [u, k, a] of [[0, 1, 0.6], ...sub.map((s, n) => [s[0] * f, s[1], 0.5 * (n ? two : 1)])]) {
          const X0 = p.x + (u < 0 ? p.l : p.r) * u, Y0 = baseY - at(X0) - 3, L = H * k, q = new Path2D();
          [[0, 0], [0.62, 0.4], [1.3, 1.05], [0.62, 0.98], [0.44, 0.66], [0.2, 0.52], [0.13, 0.24]].forEach(([a, b], n) => q[n ? 'lineTo' : 'moveTo'](X0 + a * L, Y0 + b * L)); q.closePath();
          const g = c.createLinearGradient(0, Y0, 0, Y0 + L); g.addColorStop(0, K.rgba(o.dark, a * J)); g.addColorStop(1, K.rgba(o.dark, 0)); c.fillStyle = g; c.fill(q);
        }
        P.wash(c, 0, baseY - H * 0.62, 0, baseY + 12, o.haze, 0, 0.42); c.restore();
      });
      P.wash(c, 0, baseY - hi * 0.42, 0, baseY + 16, o.haze, 0, 0.72);
    },
  });
};

// flat-bottomed cloud. (x,y) = left end of the flat base. Small ones are slivers, big ones billow: overlapping round puffs, highest off centre.
K.lozengeCloud = function (ctx, P, x, y, w, seed, o = {}) {
  const r = K.rng(seed), big = w > 210, h = w * (big ? r.range(0.2, 0.27) : r.range(0.09, 0.15)), n = big ? r.int(5, 7) : r.int(2, 3), pk = r.range(0.34, 0.68), puffs = [];
  for (let i = 0; i < n; i++) { const u = K.clamp((i + 0.5 + r.range(-0.22, 0.22)) / n, 0.1, 0.9), m = Math.exp(-Math.pow((u - pk) / 0.24, 2)); puffs.push([x + u * w, (big ? 1.02 : 1) * (w / n) * r.range(0.8, 1.05) * (0.75 + 0.75 * m), h * (0.3 + 0.7 * m) * r.range(0.86, 1.06)]); }
  const N = Math.max(18, Math.round(w / 6)), path = new Path2D(), tip = big ? 0.12 : 0.2; path.moveTo(x, y);
  for (let i = 1; i < N; i++) { const u = i / N, X = x + u * w, e = Math.min(u, 1 - u) / tip; let top = h * (0.12 + (big ? 0.34 : 0) * Math.exp(-Math.pow((u - pk) / 0.3, 2))) * Math.min(1, e); for (const b of puffs) { const d = (X - b[0]) / b[1]; if (Math.abs(d) < 1) top = Math.max(top, b[2] * Math.sqrt(1 - d * d)); } path.lineTo(X, y - top * K.smooth(0, 1, e * 1.3)); }
  path.lineTo(x + w, y); path.closePath();
  const a = o.alpha == null ? 0.7 : o.alpha, col = o.color || '#E6FAF3', sh = o.shade || '#8FD8D2';
  P.fill(ctx, path, col, { alpha: a, flat: !big && w < 90, mottle: 0.25, grain: 0.6, inner: (c) => { c.globalAlpha *= a; for (const b of puffs) if (big) P.blob(c, b[0] + b[1] * 0.35, y - b[2] * 0.3, b[1] * 0.85, b[2] * 0.55, sh, 0.34); P.wash(c, 0, y - h * 0.45, 0, y, sh, 0, 0.5); } });
};

/**
 * K.backdrop(ctx, P, env): paint the whole backdrop. env: {W, H, res, cam, t, T (time-of-day parameters), look}
 * look (from the timeline): { mountains: height factor, hills: height factor, mint: 0..1 (blue-green far hills, for a bay), lights, sun: [x], moon: [x, y] }
 */
K.backdrop = function (ctx, P, env) {
  const { W, H, res, cam, t, T } = env, L = env.look || {};
  const k = (res * cam.f) / 1000, cx = W * (0.5 + (cam.sx || 0)), cy = H * (0.5 + (cam.sy || 0));
  const x0 = (P.cull[0] - cx) / k - 4, x1 = (P.cull[2] - cx) / k + 4, y0 = -cy / k - 4, y1 = (H - cy) / k + 4;
  const join = 1 - K.smooth(0.04, 0.88, T.n);               // how far the mountains join into the long range of the day (0 at night)
  const j = cam.z;                                          // journey position; changes the shapes slowly
  ctx.save();
  ctx.setTransform(k, 0, 0, k, cx, cy);
  K.emissive(() => {
    // ---- sky ----
    const sky = new Path2D(); sky.rect(x0, y0, x1 - x0, y1 - y0);
    const gr = ctx.createLinearGradient(0, -640, 0, 40);
    // a few extra stops on a smooth curve: no visible kink in the middle, no Mach bands
    for (let i = 0; i <= 10; i++) { const u = i / 10, a = K.mix(T.skyTop, T.skyMid, K.smooth(0, 0.7, u)); gr.addColorStop(u, K.mix(a, T.skyLow, K.smooth(0.35, 1, u))); }
    P.fill(ctx, sky, T.skyTop, {
      mottle: 0.16, mottlePx: 6, streak: 0.13 * (1 - 0.4 * T.n), streakPx: 3.4, grain: 0.75,
      inner: (c) => {
        c.fillStyle = gr; c.fillRect(x0, y0, x1 - x0, y1 - y0);
        const sh = (cam.x * 1000) / 90000 + j * 0.002 + t * 1.2;
        for (let row = 0; row < 5; row++) for (let i = Math.floor((x0 + sh - 700) / 520); i <= (x1 + sh + 700) / 520; i++) {
          const r = R(i, row, 71); if (r() < 0.35) continue;
          P.blob(c, (i + r()) * 520 - sh, -70 - row * 150 - r() * 110, r.range(300, 620), r.range(18, 46), i % 3 ? T.cloud : T.mtnL, 0.2);
        }
        if (T.glowA > 0.01) {
          const sx = L.sun ? L.sun[0] : 250;
          P.blob(c, sx, -T.sunY, 1150, 520, T.glow, 0.75 * T.glowA); P.blob(c, sx, -T.sunY, 420, 300, T.glow, 0.7 * T.glowA);
          if (T.sun > 0.01) { c.fillStyle = K.rgba('#FFF4CC', T.sun); c.beginPath(); c.arc(sx, 24 * join - T.sunY, 50, 0, 6.3); c.fill(); }
        }
      },
    });
    if (T.stars > 0.01) for (let i = Math.floor(x0 / 60); i <= x1 / 60; i++) for (let q = 0; q < Math.ceil(-y0 / 60); q++) {
      const r = R(i, q, 91); if (r() < 0.5) continue;
      const y = -(q + r()) * 60, x = (i + r()) * 60, s = 0.6 + 1.7 * Math.pow(r(), 3), a = T.stars * K.smooth(60, 330, -y) * (0.45 + 0.55 * r()) * (0.82 + K.sway(t, 2 + 3 * r(), 0.18, r()));
      if (a < 0.03) continue;
      ctx.fillStyle = K.rgba(r() < 0.25 ? '#FFE9B8' : '#EAF6F0', a); ctx.beginPath(); ctx.arc(x, y, s, 0, 6.3); ctx.fill();
    }
    if (T.moon > 0.01) {
      const m = L.moon || [430, -340], c = '#F4EFD2';
      // light added to the sky (screen), not mixed over it: over the paler sky near the horizon a mixed halo fades and looks like an upright patch
      ctx.save(); ctx.globalCompositeOperation = 'screen'; P.glow(ctx, m[0], m[1], 330, 330, '#7FB9AE', 0.3 * T.moon, 3); P.glow(ctx, m[0], m[1], 120, 120, '#BFE3D6', 0.16 * T.moon); ctx.restore();
      const d = new Path2D(); d.arc(m[0], m[1], 38, 0, 6.3);
      P.fill(ctx, d, c, { mottle: 0.5, mottlePx: 2, grain: 0.8, alpha: T.moon, inner: (q) => { P.blob(q, m[0] + 14, m[1] + 6, 15, 11, '#D9D3B4', 0.6 * T.moon); P.blob(q, m[0] - 13, m[1] + 15, 9, 7, '#D9D3B4', 0.55 * T.moon); P.blob(q, m[0] - 8, m[1] - 15, 11, 8, '#D9D3B4', 0.45 * T.moon); } });
    }
    // ---- clouds: few and grouped. Each cell of the sky holds a big billow with slivers beside it, or one or two slivers, or nothing ----
    for (let row = 0; row < 5; row++) {
      const cell = 1040, yy = -262 - row * 178, sh = (cam.x * 1000) / 60000 + j * 0.003 + t * (3.2 + row * 0.6) + row * 487;
      if (yy < y0 - 160) break;
      for (let i = Math.floor((x0 + sh) / cell) - 1; i <= (x1 + sh) / cell + 1; i++) {
        const r = R(i, row, 81), k = (((i + row * 2) % 3) + 3) % 3, cx = (i + r.range(0.22, 0.78)) * cell - sh, cy = yy - r() * 84 - (cam.y * 1000) / 60000, C = (X, Y, w, q) => K.lozengeCloud(ctx, P, X - w / 2, Y, w, r.int(1, 1e6), { color: T.cloud, shade: K.mix(T.skyMid, T.cloud, 0.25), alpha: T.cloudA * q });
        if (k === 0) { const w = r.range(300, 470), d = r.sign(); if (r() < 0.5) C(cx + d * w * 0.5, cy + 26, w * r.range(0.42, 0.6), 0.8); C(cx, cy, w, 1); if (r() < 0.7) C(cx - d * w * r.range(0.72, 0.9), cy - r.range(14, 46), r.range(70, 130), 0.85); }
        else if (k === 1 || r() < 0.4) { C(cx, cy, r.range(90, 170), 0.85); if (r() < 0.45) C(cx + r.sign() * r.range(110, 210), cy + r.range(-34, 30), r.range(50, 90), 0.7); }
      }
    }
    // ---- mountains ----
    for (const M of RANGES) {
      const sh = (cam.x * 1000) / M.dist + j * M.slide, dy = (-cam.y * 1000) / M.dist, mk = L.mountains == null ? 1 : L.mountains;
      if (mk < 0.02) continue;
      // by day one long, lower range with angular shoulders, as on the poster; it eases into the separate rounded mounds of the night (the stars of onward follow that skyline)
      const peaks = [], pad = M.gap * 2.2;                     // every mountain that can reach the view
      for (let i = Math.floor((x0 + sh - pad) / M.gap); i <= (x1 + sh + pad) / M.gap; i++) {
        const r = R(i, 0, M.seed), x = (i + r.range(0.18, 0.82)) * M.gap - sh, big = K.smooth(0.2, 0.8, K.noise2(i * 0.71, j / 15000, M.seed));
        const h = K.lerp(M.lo, K.lerp(M.hi, M.lo + (M.hi - M.lo) * 0.6, join), K.clamp(0.4 * r() + 0.7 * big)) * mk, w = M.gap * r.range(M.wide[0], M.wide[1]) * (0.75 + 0.45 * big);
        peaks.push({ x, h, l: w * r.range(0.75, 1.25), r: w * r.range(0.75, 1.25), seed: r.int(1, 1e6) });
      }
      const far = M.id === 'B';
      K.softMountains(ctx, P, peaks, M.base + dy, { x0, x1, sh, join, low: M.lo * K.lerp(0.62, 0.85, join) * mk, color: far ? T.mtnB : T.mtnA, light: far ? K.mix(T.mtnL, T.mtnB, 0.3) : T.mtnL, dark: far ? K.mix(T.mtnB, T.mtnA, 0.7) : T.mtnD, haze: K.mix(T.haze, T.hill3, 0.3) });
    }
    // ---- far hill bands ----
    for (const B of BANDS) {
      const sh = (cam.x * 1000) / B.dist + j * B.slide, dy = (-cam.y * 1000) / B.dist, hk = L.hills == null ? 1 : L.hills;
      // round-backed hills: each lattice cell holds one, and the higher of two neighbours shows, so they meet in soft creases
      const hillAt = (X) => { let v = 0; for (let i = Math.floor(X / B.wl) - 1; i <= Math.floor(X / B.wl) + 1; i++) { const a = K.hash(i, 1, B.seed), c = K.noise2(i * 0.9, j / 16000, B.seed + 2), d = Math.abs(X / B.wl - i - 0.25 - 0.5 * a) / (0.72 + 0.3 * K.hash(i, 3, B.seed)); if (d < 1) { const u = Math.cos((d * Math.PI) / 2); v = Math.max(v, (0.35 + 0.95 * c) * Math.pow(u, 1.25)); } } return v; };
      const yAt = (X) => B.y + dy - hk * B.amp * (hillAt(X) * 1.25 - 0.1);
      const st = 34, ridge = [];
      for (let i = Math.floor((x0 + sh) / st) - 1; i <= (x1 + sh) / st + 2; i++) ridge.push([i * st - sh, yAt(i * st)]);
      const mint = L.mint || 0, tint = (v, m) => (mint > 0.01 ? K.mix(v, K.mix(m, v, T.n), mint) : v), col = tint(T['hill' + B.id], ['', '#93D69C', '#A6DFB2', '#B7E6CA'][B.id]);
      const c2 = tint(K.mix(T['shade' + B.id], col, 0.15), ['', '#62BB8E', '#7FCBA2', '#9CDABB'][B.id]), mark = tint(K.mix(c2, T.tree, 0.34), K.mix(c2, '#2F9A9A', 0.5));
      const g0 = (i, s) => R(i, B.id, s);
      const trees = (front) => {
        for (let i = Math.floor((x0 + sh) / B.gap) - 1; i <= (x1 + sh) / B.gap + 1; i++) {
          const r = g0(i, 401); if (r() < 0.42 || (r() < 0.45) !== front) continue;
          const X = (i + r()) * B.gap, h = r.range(B.tree[0], B.tree[1]), y = yAt(X) + (front ? r.range(12, 62) : 3);
          K.teardrop(ctx, P, X - sh, y, h, { color: K.mix(T.tree, col, r.range(0.1, 0.5)), slim: true, widthK: 0.3, seed: r.int(1, 9999) });
        }
      };
      trees(false);
      K.ground(ctx, P, ridge, 0, col, { color2: c2, depth: 150, mottle: 0.4, mottlePx: 5, grain: 0.8, brush: 0, inner: (c) => {
        // light on the crowns, a pale path on some of the hills, brushed patches
        for (let i = Math.floor((x0 + sh) / B.wl) - 1; i <= (x1 + sh) / B.wl + 1; i++) {
          const r = g0(i, 404), X = (i + 0.25 + 0.5 * K.hash(i, 1, B.seed)) * B.wl, y = yAt(X), li = K.mix(col, T.skyLow, 0.34);
          P.blob(c, X - sh - B.wl * 0.1, y + 14, B.wl * 0.34, 46, li, 0.6); P.blob(c, X - sh + B.wl * 0.34, y + 70, B.wl * 0.3, 60, c2, 0.5);
          for (let k = 0; k < 3; k++) K.sponge(c, P, X - sh + r.range(-0.4, 0.4) * B.wl, y + r.range(16, 80), r.range(50, 110), r.range(10, 20), k % 2 ? c2 : li, 0.36, { seed: r.int(0, 9), rot: r.range(-0.2, 0.2) });
          if (r() < 0.5) { const f = r.sign(), z = r.range(0.8, 1.2) * (1.35 - 0.15 * B.id), q = [[0, 1, 3], [16, 13, 5], [40, 25, 7], [30, 42, 10], [-14, 60, 14], [-40, 86, 20], [-20, 124, 28], [26, 160, 30], [70, 186, 22], [104, 200, 8]].map(([a, b, w]) => [X - sh + f * a * z, y + b * z, w * z]); K.ribbon(c, P, q, K.mix(T.path, col, 0.25), { grain: 0.7 }); }
        }
      } });
      // chains of brushed scallops that follow the backs of the hills, and single ones
      for (let i = Math.floor((x0 + sh) / 120) - 1; i <= (x1 + sh) / 120 + 1; i++) {
        const r = g0(i, 402); if (r() < 0.3) continue;
        const X = (i + r()) * 120, y = yAt(X) + r.range(8, 78), sl = (yAt(X + 20) - yAt(X - 20)) / 40;
        K.scallop(ctx, X - sh, y, r.range(20, 46) * (1.4 - B.id * 0.12), mark, { seed: r.int(1, 999), alpha: r.range(0.45, 0.75), dir: Math.abs(sl) > 0.05 ? Math.sign(sl) : r.sign(), rot: Math.abs(sl) * 36, n: r() < 0.4 ? 3 : r.int(0, 2) });
        if (r() < 0.6) K.mound(ctx, X - sh + r.range(-50, 50), y + r.range(-10, 40), r.range(9, 20), mark, 0.55);
      }
      trees(true);
      // small warm lights of far villages
      const li = T.lights * (L.lights == null ? 1 : L.lights);
      if (li > 0.02) for (let i = Math.floor((x0 + sh) / 230) - 1; i <= (x1 + sh) / 230 + 1; i++) {
        const r = g0(i, 403); if (r() < 0.45) continue;
        const X = (i + r()) * 230, n = r.int(3, 8), yy = yAt(X) + r.range(12, 48);
        P.blob(ctx, X - sh, yy, 34, 14, '#FFC56E', 0.32 * li);
        for (let q = 0; q < n; q++) { const s = r.range(0.9, 1.9) * (1.25 - B.id * 0.12); ctx.fillStyle = K.rgba(r() < 0.7 ? '#FFD98A' : '#FFB85C', li * r.range(0.6, 1)); ctx.fillRect(X - sh + r.range(-30, 30), yy + r.range(-7, 7), s * 1.5, s * 2); }
      }
    }
  });
  ctx.restore();
};
export { setTime, G };
