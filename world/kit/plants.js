// plants.js — upright trees, round trees, the big shade tree, bushes, foreground bushes with blades and star flowers.
import { K, PAL } from './palette.js';

// ---------- upright trees ----------
// Seven hand-drawn crowns. Each is a list of runs of points, clockwise, in the pixels they were drawn in; runs meet in a crease,
// inside a run the edge is smooth. rim = which runs carry the pale edge on the light side.
const CROWNS = {
  single: { runs: [[[104, 218], [112, 178], [130, 142], [150, 130], [168, 150], [184, 212], [196, 268]], [[196, 268], [213, 276], [224, 320], [243, 378]], [[243, 378], [262, 381], [277, 420], [272, 480], [235, 538], [166, 563], [100, 545], [50, 490], [35, 428], [48, 352], [78, 316]], [[78, 316], [71, 278], [79, 238], [104, 218]]], rim: [0, 1] },
  fat: { runs: [[[1203, 155], [1204, 100], [1220, 52], [1245, 38], [1268, 50], [1300, 122], [1335, 204]], [[1335, 204], [1356, 206], [1388, 262], [1423, 328]], [[1423, 328], [1452, 332], [1482, 410], [1478, 492], [1440, 548], [1370, 566], [1270, 548], [1196, 490], [1168, 430], [1186, 392]], [[1186, 392], [1166, 340], [1176, 292], [1196, 270]], [[1196, 270], [1172, 222], [1176, 172], [1203, 155]]], rim: [0, 1] },
  lean: { runs: [[[915, 52], [922, 26], [942, 12], [964, 12], [990, 24], [1002, 62], [1003, 170], [1013, 230]], [[1013, 230], [1036, 236], [1048, 300], [1040, 360], [1028, 410]], [[1028, 410], [1036, 424], [1022, 476], [974, 530], [905, 560], [838, 540], [792, 480], [776, 410], [790, 350]], [[790, 350], [782, 290], [806, 240], [848, 210]], [[848, 210], [846, 130], [872, 74], [915, 52]]], rim: [0, 1] },
  drop: { runs: [[[1360, 822], [1370, 760], [1395, 712], [1418, 705], [1445, 730], [1456, 784]], [[1456, 784], [1492, 800], [1520, 862], [1514, 938]], [[1514, 938], [1545, 950], [1553, 1020], [1530, 1120], [1490, 1196], [1430, 1225], [1354, 1200], [1306, 1140], [1296, 1060], [1290, 990], [1300, 925], [1328, 905]], [[1328, 905], [1326, 862], [1340, 832], [1360, 822]]], rim: [0, 1] },
  smooth: { runs: [[[60, 300], [70, 180], [120, 70], [165, 24], [196, 30], [214, 82], [236, 190], [262, 280]], [[262, 280], [290, 300], [306, 372], [296, 452], [248, 520], [168, 544], [88, 520], [44, 450], [38, 372], [60, 300]]], rim: [0] },
  tall: { runs: [[[92, 210], [90, 120], [112, 48], [140, 22], [164, 40], [178, 110], [190, 196]], [[190, 196], [212, 212], [226, 290], [222, 366]], [[222, 366], [236, 384], [234, 470], [196, 546], [146, 566], [88, 548], [52, 476], [54, 398]], [[54, 398], [42, 330], [54, 246], [92, 210]]], rim: [0, 1] },
  cluster: { runs: [[[160, 196], [172, 116], [205, 60], [242, 70], [262, 132]], [[262, 132], [290, 104], [322, 146], [326, 206]], [[326, 206], [350, 200], [360, 236], [340, 264], [250, 276], [168, 264], [146, 232], [160, 196]]], rim: [1] },
};
const PICK = ['single', 'fat', 'lean', 'drop', 'smooth', 'tall', 'single', 'lean'];
for (const k in CROWNS) {                                     // → units of the crown's height; x 0 = middle of the foot, y 0 = foot, -1 = top
  const c = CROWNS[k], a = c.runs.flat(), xs = a.map((p) => p[0]), ys = a.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), H = y1 - y0, foot = a.reduce((m, p) => (p[1] > m[1] ? p : m))[0];
  c.runs = c.runs.map((r) => r.map(([x, y]) => [(x - foot) / H, (y - y1) / H])); c.w = (Math.max(...xs) - Math.min(...xs)) / H; c.top = (a.find((p) => p[1] === y0)[0] - foot) / H;
}
const crownPath = (runs, f) => { const p = new Path2D(); let first = true; for (const r of runs) { const q = r.map(f); if (first) { p.moveTo(q[0][0], q[0][1]); first = false; } K.splineTo(p, q, 1); } p.closePath(); return p; };
/**
 * K.teardrop(ctx, P, x, y, h, o): an upright tree. (x, y) = foot of the trunk, h = total height. The seed picks one of the drawn crowns and small changes to it.
 * o: {shape: single fat lean drop smooth tall cluster, or slim: true (a narrow cypress), color, light, dark, trunk, lean (radians), widthK (1 = as drawn; for slim .24 = width / height),
 *     trunkK (bare trunk as a share of h), marks (true / false: the little brush flick; default some trees), flip (1 or -1), shadow, seed}
 */
K.teardrop = function (ctx, P, x, y, h, o = {}) {
  const sd = o.seed || 3, r = K.rng(sd * 7 + 1), pxh = (h * P.px(ctx)) / P.res, col0 = o.color || '#4C9A49', col = K.mix(col0, r() < 0.5 ? '#6DB046' : '#2F8A55', r.range(0, 0.16)), light = o.light || K.mix(col, '#A9D85E', 0.5), dark = o.dark || K.mix(col, '#1A5A48', 0.55), stem = o.trunk || K.mix(dark, '#1D3B34', 0.4), lean = (o.lean || 0) + (o.slim ? 0 : r.range(-0.05, 0.05)), f = o.flip || (r() < 0.5 ? -1 : 1);
  const tH = h * (o.trunkK == null ? (o.slim ? 0.07 : r.range(0.13, 0.2)) : o.trunkK), ch = h - tH;
  ctx.save(); ctx.translate(x, y); if (lean) ctx.rotate(lean);
  if (o.shadow && pxh > 20) P.blob(ctx, 0, 0, h * 0.22, h * 0.04, '#1C5A3A', 0.35);
  if (o.slim || pxh < 13) {                                  // cypress: widest near the foot, soft point
    const w = h * (o.widthK || 0.24) * r.range(0.88, 1.12), b = r.range(-0.05, 0.05), tw = Math.max(h * 0.014, 0.4), p = K.spline([[0, -h], [w * 0.17, -tH - ch * 0.8], [w * (0.36 + b), -tH - ch * 0.5], [w * 0.5, -tH - ch * 0.22], [w * 0.36, -tH - ch * 0.03], [0, -tH], [-w * 0.36, -tH - ch * 0.03], [-w * 0.5, -tH - ch * 0.24], [-w * (0.36 - b), -tH - ch * 0.52], [-w * 0.15, -tH - ch * 0.82]], true, 0.9);
    if (tH > 0.5) { ctx.fillStyle = stem; ctx.fillRect(-tw, -tH - 1, tw * 2, tH + 2); }
    P.fill(ctx, p, col, { mottle: 0.35, grain: 1.05, inner: (c) => { if (pxh < 10) return; c.fillStyle = K.rgba(dark, 0.4); c.beginPath(); c.moveTo(f * w * 0.04, -h); c.quadraticCurveTo(f * w * 0.02, -tH - ch * 0.4, f * w * 0.14, -tH + 1); c.lineTo(f * w, -tH + 1); c.lineTo(f * w, -h); c.fill(); P.blob(c, -f * w * 0.2, -tH - ch * 0.34, w * 0.28, ch * 0.3, light, 0.45); } });
    ctx.restore(); return;
  }
  const name = o.shape || PICK[sd % PICK.length], C = CROWNS[name]; if (!C) throw new Error(`unknown tree shape "${name}" (${Object.keys(CROWNS).join(', ')})`);
  const kx = ch * (o.widthK && o.widthK > 0.7 ? o.widthK : 1) * r.range(0.93, 1.1), wv = [r.range(-0.03, 0.03), r.range(0, 6.3)], at = ([a, b]) => [f * kx * (a * (1 + wv[0]) + 0.018 * Math.sin(b * 7 + wv[1])), -tH + ch * b * 1.0 + ch * 0.012 * Math.sin(a * 9 + wv[1])];
  const path = crownPath(C.runs, at), W = kx * C.w, tw = h * 0.017, tx = f * kx * C.top, thin = pxh < 34;
  const bough = new Path2D(), bx = tx * 0.3, by = -tH - ch * 0.38; bough.moveTo(-tw * 1.35, 3); bough.lineTo(tw * 1.35, 3); bough.quadraticCurveTo(tw * 1.0, -tH * 0.6, tw * 0.9, -tH - ch * 0.04); bough.quadraticCurveTo(tw * 0.5 + bx * 0.4, by * 0.6, bx, by); bough.quadraticCurveTo(-tw * 0.4 + bx * 0.35, by * 0.6, -tw * 0.85, -tH - ch * 0.04); bough.quadraticCurveTo(-tw * 0.95, -tH * 0.6, -tw * 1.35, 3); bough.closePath();
  ctx.fillStyle = stem; ctx.fill(bough);
  P.fill(ctx, path, col, { mottle: 0.4, mottlePx: 3, streak: 0.14, streakPx: 2.4, rot: 1.2 * f + r.range(-0.2, 0.2), grain: 1.1, inner: (c) => {
    // the pale edge on the light side: the crown again, moved a little toward the shade, covers all but a rim
    if (!thin) { c.fillStyle = K.rgba(light, 0.72); for (const i of C.rim) { const q = C.runs[i].map(at), L = new Path2D(); L.moveTo(q[0][0], q[0][1]); K.splineTo(L, q); const e = q.slice().reverse().map(([a, b], j, A) => [a - f * W * 0.075 * Math.sin((Math.PI * j) / (A.length - 1)), b + W * 0.018]); K.splineTo(L, e); L.closePath(); c.fill(L); } }
    // one broad soft shade over the lower, far half; light high on the other side
    P.blob(c, f * W * 0.24, -tH - ch * 0.22, W * 0.62, ch * 0.42, dark, 0.62, -0.5 * f); P.wash(c, 0, -tH - ch * 0.3, 0, -tH, dark, 0, 0.42);
    P.blob(c, tx * 0.5 - f * W * 0.16, -tH - ch * 0.62, W * 0.3, ch * 0.3, light, 0.42, 0.2 * f);
    if (pxh > 45) { const A = K.smooth(45, 100, pxh); K.sponge(c, P, tx * 0.6 - f * W * 0.12, -tH - ch * 0.6, W * 0.3, ch * 0.13, light, 0.42 * A, { seed: sd, rot: -1.25 * f, kind: 'dry' }); K.sponge(c, P, f * W * 0.18, -tH - ch * 0.34, W * 0.34, ch * 0.18, dark, 0.4 * A, { seed: sd + 1, rot: -0.9 * f }); K.sponge(c, P, -f * W * 0.22, -tH - ch * 0.26, W * 0.24, ch * 0.1, light, 0.3 * A, { seed: sd + 2, rot: 1.1 * f, kind: 'dry' }); }
    c.fillStyle = K.rgba(stem, 0.88); c.fill(bough);
    if (pxh < 60 || o.marks === false) return;
    const mk = o.marks === true ? 0 : [3, 1, 0, 1, 3, 2, 3][sd % 7], lc = K.rgba(K.mix(light, '#E2F2B0', 0.3), 0.5); if (mk === 3) return;   // some trees have two short leaf strokes (plain arcs: a curl reads as a digit), some a few dabs, some nothing
    c.save(); c.globalAlpha *= K.smooth(60, 120, pxh); c.strokeStyle = lc; c.fillStyle = lc; c.lineWidth = h * 0.0065; c.lineCap = c.lineJoin = 'round';
    if (mk === 0) { const X = r.range(-0.12, 0.16) * W, Y = -tH - ch * r.range(0.4, 0.62), s = ch * r.range(0.03, 0.045); c.save(); c.translate(X, Y); c.rotate(r.range(-0.4, 0.3)); for (const [d, q] of [[0, 1], [0.95, 0.62]]) c.fill(K.taper([[-s * q, s * (d - 0.1)], [-s * 0.1 * q, s * (d - 0.75 * q)], [s * 1.2 * q, s * (d - 0.65 * q)]], h * 0.0075, 0.8)); c.restore(); }
    else for (let i = 0; i < 4; i++) { c.save(); c.translate(r.range(-0.3, 0.3) * W, -tH - ch * r.range(0.2, 0.7)); c.rotate(r.range(-0.3, 0.5) * f); c.beginPath(); c.ellipse(0, 0, h * 0.004, h * r.range(0.01, 0.02), 0, 0, 6.3); c.fill(); c.restore(); }
    c.restore();
  } });
  ctx.restore();
};
/** two or three upright trees grown together, of different shapes, as behind the people in episode 3. h = tallest */
K.treeGroup = function (ctx, P, x, y, h, o = {}) {
  const r = K.rng(o.seed || 5), n = o.n || 2, d = r.sign(), S = ['fat', 'lean', 'drop', 'single', 'tall'], s0 = r.int(0, 4);
  for (let i = n - 1; i >= 0; i--) K.teardrop(ctx, P, x + d * (i - (n - 1) / 2) * h * 0.4, y - (i % 2) * h * 0.02, h * (i === 0 ? 1 : r.range(0.72, 0.96)), { ...o, shape: S[(s0 + i * 2) % 5], seed: (o.seed || 5) * 3 + i, color: i ? K.mix(o.color || '#4C9A49', '#2F7F4A', 0.35) : o.color, flip: i % 2 ? -d : d, lean: -d * (i - 0.5) * 0.05 });
};

// ---------- broad trees on forked mauve trunks ----------
const CANOPY = {                                             // one soft outline each, in units of canopy width and height, clockwise from the left
  dome: [[-0.5, 0.4], [-0.46, 0.24], [-0.4, 0.04], [-0.36, -0.2], [-0.26, -0.44], [-0.1, -0.5], [0.03, -0.42], [0.12, -0.26], [0.26, -0.22], [0.4, -0.12], [0.49, 0.06], [0.5, 0.2], [0.38, 0.24], [0.26, 0.36], [0.02, 0.42], [-0.16, 0.5], [-0.27, 0.48], [-0.33, 0.38], [-0.42, 0.45]],
  flat: [[-0.5, 0.3], [-0.49, 0.08], [-0.42, -0.14], [-0.3, -0.36], [-0.12, -0.5], [0.06, -0.44], [0.2, -0.28], [0.34, -0.2], [0.46, -0.02], [0.5, 0.2], [0.46, 0.38], [0.34, 0.42], [0.2, 0.36], [0.02, 0.46], [-0.18, 0.44], [-0.28, 0.34], [-0.4, 0.42]],
  cloud: [[-0.49, 0.16], [-0.46, -0.06], [-0.34, -0.14], [-0.3, -0.36], [-0.16, -0.5], [0.0, -0.44], [0.08, -0.32], [0.22, -0.4], [0.36, -0.28], [0.4, -0.1], [0.49, 0.04], [0.47, 0.26], [0.34, 0.34], [0.2, 0.46], [0.02, 0.4], [-0.16, 0.48], [-0.3, 0.36], [-0.43, 0.34]],
  crown: [[-0.5, 0.22], [-0.52, 0.04], [-0.46, -0.11], [-0.375, -0.13], [-0.385, -0.29], [-0.31, -0.42], [-0.2, -0.41], [-0.14, -0.345], [-0.08, -0.47], [0.04, -0.52], [0.155, -0.45], [0.2, -0.32], [0.29, -0.36], [0.385, -0.27], [0.4, -0.125], [0.48, -0.09], [0.53, 0.07], [0.49, 0.24], [0.385, 0.29], [0.3, 0.42], [0.17, 0.455], [0.07, 0.36], [-0.04, 0.44], [-0.18, 0.46], [-0.27, 0.35], [-0.38, 0.4], [-0.47, 0.34]],
};
// one mass of leaves centred on (cx, cy). Used by all broad trees and by K.canopy.
K.leaves = function (ctx, P, cx, cy, w, h, o = {}) {
  const sd = o.seed || 9, r = K.rng(sd), f = o.flip || 1, base = CANOPY[o.shape || 'dome'], col = o.color || '#5DAE43', light = o.light || K.mix(col, '#A6DA50', 0.55), dark = o.dark || K.mix(col, '#1D6E48', 0.6), tilt = o.tilt || 0, px = (h * P.px(ctx)) / P.res;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt); ctx.scale(f, 1);
  const pts = base.map(([a, b]) => [a * w * r.range(0.97, 1.03), b * h * r.range(0.95, 1.05)]), rot = -0.42 + r.range(-0.18, 0.18);
  P.fill(ctx, K.spline(pts, true, 1), col, { mottle: 0.45, mottlePx: 3, streak: 0.12, streakPx: 2.8, rot, grain: 1.1, inner: (c) => {
    if (px < 10) return;
    P.blob(c, -w * 0.16, -h * 0.26, w * 0.44, h * 0.42, light, 0.6, -0.2); P.wash(c, 0, -h * 0.02, w * 0.06, h * 0.5, dark, 0, 0.66); P.blob(c, w * 0.36, h * 0.12, w * 0.3, h * 0.36, dark, 0.4);
    if (px < 40) return;
    const A = K.smooth(40, 90, px); c.save(); c.globalAlpha *= A;
    for (const [a, b, u, v, q] of [[-0.2, -0.16, 0.34, 0.1, 1], [0.12, -0.02, 0.36, 0.09, 1], [0.02, 0.2, 0.36, 0.1, 0], [-0.3, 0.14, 0.2, 0.08, 1]]) K.sponge(c, P, (a + r.range(-0.06, 0.06)) * w, (b + r.range(-0.05, 0.05)) * h, w * u, h * v, q ? light : dark, q ? 0.34 : 0.4, { seed: r.int(0, 9), kind: 'dry', rot: rot * (h / w) * 1.3 });
    c.fillStyle = K.rgba('#DDF2A4', 0.42);
    for (let i = 0; i < (o.flecks == null ? 8 : o.flecks); i++) { const a = r.range(-0.36, 0.36) * w, b = r.range(-0.24, 0.24) * h, q = Math.min(w, h * 2) * r.range(0.006, 0.011); for (let j = 0; j < 1 + (i % 2); j++) { c.save(); c.translate(a + j * q * 2.6, b + j * q * 1.4); c.rotate(r.range(-0.1, 0.25)); c.beginPath(); c.ellipse(0, 0, q * 0.5, q * 1.5, 0, 0, 6.3); c.fill(); c.restore(); } }
    c.restore();
  } });
  ctx.restore();
};
// one limb: a bent bar from a to b that leaves a along the curve through c; half widths g0 → g1
function limb(p, a, c, b, g0, g1) {
  const q = K.quadPts(a, c, b, 10), L = [], R = [], n = q.length;
  for (let i = 0; i < n; i++) { const u = q[Math.max(0, i - 1)], v = q[Math.min(n - 1, i + 1)], dx = v[0] - u[0], dy = v[1] - u[1], d = Math.hypot(dx, dy) || 1, g = K.lerp(g0, g1, i / (n - 1)); L.push([q[i][0] - (dy / d) * g, q[i][1] + (dx / d) * g]); R.push([q[i][0] + (dy / d) * g, q[i][1] - (dx / d) * g]); }
  p.addPath(K.spline(L.concat(R.reverse()), true, 0.8));
}
// uneven forked trunk. tw = half width of the trunk, fy = height of the fork (negative), tips = [[x, y, thickness, height of its own fork 0..1], ...]: the first is the main stem
function trunkPath(tw, fy, tips, bend = 0) {
  const p = new Path2D(), fx = bend * tw, m = tips[0];
  p.addPath(K.spline([[-tw * 2, 5], [-tw * 1.12, -tw * 1.0], [-tw * 0.92 + fx * 0.6, fy * 0.6], [-tw * 0.86 + fx, fy], [tw * 0.86 + fx, fy], [tw * 0.88 + fx * 0.6, fy * 0.6], [tw * 1.15, -tw * 1.1], [tw * 2.3, 5]], true, 0.75));
  limb(p, [fx, fy * 0.8], [fx + (m[0] - fx) * 0.35, fy + (m[1] - fy) * 0.5], [m[0], m[1]], tw * 0.86, tw * 0.5 * (m[2] || 1));
  for (const [a, b, k, u] of tips.slice(1)) { const s = [fx + (m[0] - fx) * 0.2 * (u || 0), fy * 0.92 + (m[1] - fy) * (u || 0) * 0.5]; limb(p, s, [s[0] + (a - s[0]) * 0.85, s[1] + (b - s[1]) * 0.1], [a, b], tw * 0.8 * k, tw * 0.5 * k); }
  return p;
}
// Broad tree. (x,y) = trunk base, h = total height. o: {shape: 'dome' | 'flat' | 'cloud', color, light, dark, trunk, tilt, widthK, flip, seed, shadow}
K.roundTree = function (ctx, P, x, y, h, o = {}) {
  const sd = o.seed || 9, r = K.rng(sd), sh = o.shape || ['dome', 'flat', 'dome', 'cloud'][sd % 4], flat = sh === 'flat', w = h * (o.widthK || (flat ? 1.25 : 1.06)) * r.range(0.93, 1.07), ch = h * (flat ? 0.46 : 0.6) * r.range(0.95, 1.05), f = o.flip || (r() < 0.5 ? -1 : 1), cy = -h + ch * 0.52, tw = h * r.range(0.042, 0.054), trunk = o.trunk || PAL.trunk, td = o.trunkDark || PAL.trunkDark, fy = -h * r.range(0.2, 0.26), low = cy + ch * 0.3;
  ctx.save(); ctx.translate(x, y);
  if (o.shadow !== false && (h * P.px(ctx)) / P.res > 30) P.blob(ctx, 0, 1, w * 0.4, h * 0.035, '#1C5A3A', 0.35);
  P.fill(ctx, trunkPath(tw, fy, [[w * r.range(0.0, 0.05) * f, low], ...[[-w * r.range(0.1, 0.2) * f, low + ch * 0.02, r.range(0.85, 1.1), r.range(0.1, 0.4)], [w * r.range(0.16, 0.28) * f, low, r.range(0.55, 0.75), r.range(0.45, 0.7)]].slice(0, sd % 5 === 1 ? 1 : 2)], r.range(-0.5, 0.5)), trunk, { mottle: 0.45, streak: 0.12, rot: 1.4, inner: (c) => { P.wash(c, 0, -h * 0.28, 0, cy + ch * 0.4, td, 0, 0.75); P.wash(c, 0, 0, tw * 1.6 * f, 0, td, 0, 0.5); K.sponge(c, P, -tw * 0.5 * f, fy * 0.6, tw * 0.8, h * 0.1, '#D08FA8', 0.35, { seed: sd }); } });
  K.leaves(ctx, P, 0, cy, w, ch, { ...o, shape: sh, flip: f, seed: sd, tilt: o.tilt == null ? r.range(-0.07, 0.07) : o.tilt });
  ctx.restore();
};
/**
 * K.shadeTree(ctx, P, x, y, h, o): a very big old shade tree with one lobed crown. (x,y) = trunk base, h = height. o: {widthK (1.6), color, trunk, seed,
 * shade (soft shadow on the ground, 1), roots, flip}. For leaves that frame the top of a shot from nearer by, use K.canopy on a nearer layer.
 */
K.shadeTree = function (ctx, P, x, y, h, o = {}) {
  const sd = o.seed || 8, r = K.rng(sd), w = h * (o.widthK || 1.5), ch = h * 0.67, col = o.color || '#56A544', dk = K.mix(col, '#185F47', 0.62), lt = K.mix(col, '#A6DA50', 0.55), tw = h * 0.05, f = o.flip || (sd % 2 ? -1 : 1), cy = -h + ch * 0.5, trunk = o.trunk || PAL.trunk, dark = '#7C4467';
  if (o.shade !== 0) { P.blob(ctx, x, y + h * 0.05, w * 0.5, h * 0.085, '#1B6145', 0.5 * (o.shade || 1)); K.sponge(ctx, P, x + w * 0.04, y + h * 0.05, w * 0.48, h * 0.07, '#1F6B45', 0.4 * (o.shade || 1), { seed: 2 }); }
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  const low = cy + ch * 0.3;
  P.fill(ctx, trunkPath(tw, -h * 0.17, [[w * 0.05, low], [-w * 0.2, low + ch * 0.03, 1.15, 0.12], [w * 0.25, low - ch * 0.02, 0.62, 0.62]], -0.35), trunk, { mottle: 0.5, streak: 0.14, rot: 1.45, streakPx: 2, inner: (c) => {
    P.wash(c, 0, -h * 0.26, 0, low, dark, 0, 0.8); P.wash(c, -tw * 0.2, 0, tw * 1.8, 0, PAL.trunkDark, 0, 0.75); K.sponge(c, P, -tw * 0.6, -h * 0.12, tw * 0.6, h * 0.12, '#D08FA8', 0.5, { seed: 1 });
    c.fillStyle = K.rgba(dark, 0.5); for (let i = 0; i < 5; i++) { const a = r.range(-0.7, 0.8) * tw, b = -h * r.range(0.02, 0.16); c.fill(K.taper([[a, b], [a + tw * 0.14, b - h * 0.03], [a, b - h * 0.065]], tw * 0.12)); }
  } });
  if (o.roots !== false) for (const [d, k] of [[-1, 1.2], [1, 0.8]]) P.fill(ctx, K.spline([[d * tw * 0.6, -h * 0.05], [d * tw * 1.5, -h * 0.012], [d * tw * 3.2 * k, h * 0.012], [d * tw * 1.2, h * 0.016], [0, h * 0.006]], true, 0.8), PAL.trunkDark, { mottle: 0.4 });
  // the crown: ONE outline. Inside it, soft light on the shoulders and soft shade between them; no inner edge is hard.
  const pts = CANOPY.crown.map(([a, b]) => [a * w * r.range(0.97, 1.03), cy + b * ch * r.range(0.96, 1.04)]), px = (h * P.px(ctx)) / P.res;
  P.fill(ctx, K.spline(pts, true, 1), col, { mottle: 0.5, mottlePx: 3.5, streak: 0.1, streakPx: 3, rot: -0.4, grain: 1.1, inner: (c) => {
    P.wash(c, 0, cy - ch * 0.02, w * 0.04, cy + ch * 0.48, dk, 0, 0.88); P.blob(c, w * 0.4, cy + ch * 0.1, w * 0.3, ch * 0.4, dk, 0.45);
    for (const [a, b, u, v, k] of [[-0.12, -0.3, 0.26, 0.2, 0.7], [-0.37, -0.06, 0.16, 0.17, 0.6], [0.16, -0.33, 0.2, 0.16, 0.55], [0.36, -0.1, 0.15, 0.14, 0.4], [-0.1, 0.02, 0.2, 0.12, 0.3]]) P.blob(c, a * w, cy + b * ch, u * w, v * ch, lt, k, -0.2);
    for (const [a, b, u, v, k] of [[-0.25, -0.12, 0.13, 0.1, 0.4], [0.05, -0.12, 0.15, 0.09, 0.42], [0.27, -0.16, 0.1, 0.1, 0.36], [-0.2, 0.2, 0.2, 0.12, 0.5], [0.2, 0.2, 0.22, 0.13, 0.5]]) P.blob(c, a * w, cy + b * ch, u * w, v * ch, dk, k, 0.15);
    if (px < 60) return;
    for (const [a, b, u, v, q] of [[-0.16, -0.26, 0.24, 0.07, 1], [0.12, -0.3, 0.2, 0.06, 1], [-0.34, -0.02, 0.15, 0.06, 1], [0.3, -0.06, 0.17, 0.055, 1], [0.02, 0.06, 0.24, 0.06, 1], [-0.14, 0.24, 0.24, 0.07, 0], [0.22, 0.26, 0.2, 0.06, 0], [0.04, -0.08, 0.2, 0.06, 0]]) K.sponge(c, P, (a + r.range(-0.02, 0.02)) * w, cy + b * ch, u * w, v * ch, q ? lt : dk, q ? 0.4 : 0.34, { seed: r.int(0, 9), kind: r() < 0.6 ? 'dry' : 'sponge', rot: r.range(-0.42, -0.12) });
    c.fillStyle = K.rgba('#DDF2A4', 0.42); for (let i = 0; i < 26; i++) { const a = r.range(-0.44, 0.44), b = r.range(-0.4, 0.3), q = h * r.range(0.004, 0.0075); c.beginPath(); c.ellipse(a * w, cy + b * ch, q * 0.6, q * 1.7, r.range(-0.1, 0.35), 0, 6.3); c.fill(); }
  } });
  ctx.restore();
};
/** K.canopy(ctx, P, x0, x1, y, drop, o): leaves hanging into the picture from above, for a near layer. y = top (above the frame), drop = reach down. One mass with an uneven lobed lower edge; solid up to any height above y.
 *  o: {color, seed, t, branch, fall (u 0..1) => share of drop} */
K.canopy = function (ctx, P, x0, x1, y, drop, o = {}) {
  const sd = o.seed || 6, t = o.t || 0, W = x1 - x0, col = o.color || '#357F41', dk = K.mix(col, '#12503F', 0.6), lt = K.mix(col, '#7CC24A', 0.5), f = o.fall || ((u) => 0.75 + 0.25 * Math.cos(u * 6.28));
  // lower edge: hanging lobes of uneven width that meet in soft notches
  const mass = (seed, k, wide) => {
    const r = K.rng(seed), pts = [[x0 - drop, y - 60]], lobes = []; let X = x0 - drop * 0.4;
    while (X < x1 + drop * 0.4) {
      const lw = drop * r.range(0.55, 1.15) * wide, u = K.clamp((X + lw / 2 - x0) / W), d = drop * f(u) * k * r.range(0.78, 1.06), s = K.sway(t, 5 + (lobes.length % 3), drop * 0.012, u);
      pts.push([X + lw * 0.02, y + d * 0.6], [X + lw * 0.14 + s, y + d * 0.86], [X + lw * 0.42 + s, y + d], [X + lw * 0.74 + s, y + d * 0.93], [X + lw * 0.94 + s, y + d * 0.76]); lobes.push([X + lw * 0.5 + s, d, lw]); X += lw;
    }
    pts.push([x1 + drop, y - 60]);
    const p = new Path2D(); p.moveTo(x0 - drop, y - 4000); K.splineTo(p, pts, 0.95); p.lineTo(x1 + drop, y - 4000); p.closePath(); return [p, lobes, r];
  };
  const paint = (seed, k, wide, c0, c1, c2) => { const [p, lobes, r] = mass(seed, k, wide); P.fill(ctx, p, c0, { mottle: 0.5, mottlePx: 3.5, streak: 0.1, rot: -0.4, grain: 1.1, inner: (c) => {
    for (const [X, d, lw] of lobes) { P.blob(c, X - lw * 0.1, y + d * 0.55, lw * 0.6, d * 0.36, c1, 0.5); P.blob(c, X + lw * 0.1, y + d * 1.02, lw * 0.62, d * 0.24, c2, 0.6); K.sponge(c, P, X, y + d * r.range(0.3, 0.6), lw * 0.5, d * 0.12, c1, 0.34, { seed: r.int(0, 9), kind: 'dry', rot: r.range(-0.5, -0.1) }); }
    c.fillStyle = K.rgba('#DDF2A4', 0.34); for (const [X, d, lw] of lobes) for (let i = 0; i < 5; i++) { const q = drop * r.range(0.01, 0.02); c.beginPath(); c.ellipse(X + r.range(-0.4, 0.4) * lw, y + d * r.range(0.05, 0.85), q * 0.5, q * 1.4, r.range(-0.2, 0.5), 0, 6.3); c.fill(); }
  } }); };
  paint(sd * 7, 1.08, 1, dk, K.mix(dk, col, 0.6), K.mix(dk, '#0F4038', 0.6));
  if (o.branch) P.fill(ctx, K.taper([0, 0.12, 0.25, 0.4, 0.55].map((u) => [x0 - 40 + W * u, y + drop * f(u) * (0.9 - u * 0.7)]), drop * 0.08, 0.4, drop * 0.05), PAL.trunkDark, { mottle: 0.4 });
  paint(sd * 7 + 3, 0.8, 1.15, col, lt, dk);
};

// scalloped bush mound. (x,y) = bottom centre. Three to five overlapping lobes with an uneven foot.
K.bush = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 4), col = o.color || '#3E9A4E', dark = o.dark || K.mix(col, '#1A6448', 0.55), light = o.light || K.mix(col, '#A8D44B', 0.45), n = o.n || r.int(3, 5), px = (w * P.px(ctx)) / P.res, pk = r.range(0.32, 0.68);
  const pts = [[x - w * 0.5, y]], tops = [];
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, bw = (w / n) * r.range(0.46, 0.56), bh = h * (0.42 + 0.58 * Math.exp(-Math.pow((u - pk) / 0.27, 2))) * r.range(0.88, 1.04), cx = x + (u - 0.5) * w * 0.94;
    pts.push([cx - bw * 0.98, y - bh * 0.6], [cx - bw * 0.52, y - bh * 0.94], [cx + bw * 0.12, y - bh], [cx + bw * 0.74, y - bh * 0.78]); tops.push([cx, bh, bw]);
    if (i < n - 1) pts.push([cx + bw * 1.03, y - bh * 0.52]);
  }
  pts.push([x + w * 0.5, y - h * 0.12], [x + w * 0.49, y + h * 0.03], [x + w * 0.2, y + h * 0.06], [x - w * 0.15, y + h * 0.05]);
  P.fill(ctx, K.spline(pts, true, 0.85), col, { mottle: 0.45, grain: 1.1, streak: 0.18, rot: 1, inner: (c) => {
    if (px < 12) return;
    for (const [cx, bh, bw] of tops) P.blob(c, cx - bw * 0.25, y - bh * 0.86, bw * 1.05, bh * 0.4, light, 0.6);
    P.wash(c, 0, y - h * 0.55, 0, y, dark, 0, 0.72);
    if (px > 40) { const m = tops[n >> 1]; K.sponge(c, P, m[0], y - m[1] * 0.66, w * 0.24, h * 0.28, light, 0.45 * K.smooth(40, 80, px), { seed: o.seed }); }
  } });
};

// star flower: thin radiating petals
K.star = function (ctx, x, y, rad, o = {}) {
  const r = K.rng(o.seed || 2);
  const n = o.n || r.int(6, 7);
  const col = o.color || PAL.flower;
  const a0 = r() * 6.28;
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col;
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2 + r.range(-0.12, 0.12);
    const L = rad * r.range(0.78, 1.08);
    const wv = rad * 0.105;
    ctx.save(); ctx.rotate(a);
    const p = new Path2D();
    p.moveTo(0, 0);
    p.bezierCurveTo(L * 0.35, -wv * 0.5, L * 0.85, -wv * 1.5, L, 0);
    p.bezierCurveTo(L * 0.85, wv * 1.5, L * 0.35, wv * 0.5, 0, 0);
    ctx.fill(p); ctx.restore();
  }
  ctx.restore();
};

// grass tuft: a few thin tapered blades. (x,y) = base
K.tuft = function (ctx, x, y, h, color, o = {}) {
  const r = K.rng(o.seed || 6);
  const n = o.n || r.int(2, 4);
  ctx.save(); ctx.fillStyle = color; if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.32 + r.range(-0.1, 0.1);
    const L = h * r.range(0.6, 1.05);
    const tx = x + Math.sin(a) * L, ty = y - Math.cos(a) * L;
    const w = Math.max(h * 0.07, 0.35);
    const p = new Path2D();
    p.moveTo(x - w + i * w * 0.6, y);
    p.quadraticCurveTo(x + Math.sin(a) * L * 0.3 - w * 0.4, y - L * 0.55, tx, ty);
    p.quadraticCurveTo(x + Math.sin(a) * L * 0.3 + w * 0.8, y - L * 0.5, x + w + i * w * 0.6, y);
    ctx.fill(p);
  }
  ctx.restore();
};

// one long soft grass blade as part of a path: root (x,y), length L, angle a from upright (radians), bend, half width w
const blade = (p, x, y, L, a, bend, w) => {
  const mx = x + Math.sin(a) * L * 0.5, my = y - Math.cos(a) * L * 0.52, tx = x + Math.sin(a + bend) * L, ty = y - Math.cos(a + bend * 0.9) * L, c = Math.cos(a), s = Math.sin(a);
  p.moveTo(x - w * 0.55 * c, y - w * 0.55 * s); p.bezierCurveTo(x - w * c + Math.sin(a) * L * 0.2, y - L * 0.22, mx - w * c, my - w * s, tx, ty);
  p.bezierCurveTo(mx + w * c, my + w * s, x + w * c + Math.sin(a) * L * 0.2, y - L * 0.18, x + w * 0.55 * c, y + w * 0.55 * s); p.closePath();
};
/** K.grass(ctx, P, x, y, w, h, o): a stand of long soft blades along w. (x,y) = middle of the foot. o: {n, colors, seed, t (sways), lean, width (1), alpha} */
K.grass = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 15), n = o.n || Math.round(K.clamp((w / h) * 16, 6, 80)), cs = o.colors || ['#1B5A3A', '#2C7A3F', '#4E8F3C', '#173F33'], g = cs.map(() => new Path2D()), t = o.t || 0;
  for (let i = 0; i < n; i++) { const u = (i + r()) / n, L = h * r.range(0.4, 1), a = (u - 0.5) * 0.5 + r.range(-0.28, 0.28) + (o.lean || 0) + K.sway(t, 3.6, 0.022, u + r() * 0.2), b = r.range(-0.45, 0.45); blade(g[i % cs.length], x + (u - 0.5) * w, y, L, a, b, h * r.range(0.014, 0.026) * (o.width || 1)); }
  g.forEach((p, i) => P.fill(ctx, p, cs[i], { mottle: 0.5, mottlePx: 2, grain: 1.2, alpha: o.alpha == null ? 1 : o.alpha, inner: (c) => P.wash(c, 0, y - h, 0, y - h * 0.1, '#0F4635', 0, 0.75) }));
};

// Dark foreground bush. (x,y) = bottom centre. o.kind 'blades' (default: a round mound of fine radiating grass, with pink star flowers) or
// 'lobes' (smooth lobes with small pale dots). o: {color, light, dark, blades, bladesBack (0 = clean edge), flowers, flower, dots, skirt, seed, t}
K.fgBush = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 12), col = o.color || '#17603F', dark = o.dark || K.mix(col, '#0B3A30', 0.7), lite = o.light || K.mix(col, '#3B9A4C', 0.55), lob = o.kind === 'lobes', t = o.t || 0, skirt = o.skirt == null ? 0.1 : o.skirt, px = (w * P.px(ctx)) / P.res;
  const N = 10, up = [], cx = x + w * r.range(-0.06, 0.06), rim = (a) => { const k = 1 + 0.05 * Math.sin(a * 3 + (o.seed || 1)); return [x - Math.cos(a) * w * 0.5 * k, y - Math.pow(Math.sin(a), 0.78) * h * (0.93 + 0.07 * Math.sin(a * 2.2 + (o.seed || 1))) * k]; };
  if (lob) { const n = 3, pk = r.range(0.35, 0.65); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, bw = (w / n) * 0.6, bh = h * (0.5 + 0.5 * Math.exp(-Math.pow((u - pk) / 0.26, 2))) * r.range(0.9, 1.05), c = x + (u - 0.5) * w * 0.9; up.push([c - bw * 0.95, y - bh * 0.55], [c - bw * 0.45, y - bh * 0.95], [c + bw * 0.2, y - bh * 0.97], [c + bw * 0.8, y - bh * 0.62]); } } else for (let i = 1; i < N; i++) up.push(rim((Math.PI * i) / N));
  // fine blades: bundles of thin strokes that fan from low points and reach a little past the rim
  const nb = o.blades == null ? K.clamp(Math.round(w / 9), 12, 90) : o.blades, back = o.bladesBack == null ? 1 : o.bladesBack, dk = new Path2D(), lt = new Path2D(), ov = new Path2D();
  if (!lob && px > 24) for (let i = 0; i < nb; i++) {
    const u = (i + r()) / nb, a = Math.PI * (0.05 + 0.9 * u), e = rim(a), k = i % 3, root = [x + (u - 0.5) * w * [0.3, 0.55, 0.42][k], y - h * [0.02, 0.18, 0.3][k]], reach = i % 4 === 0 && back ? r.range(1.02, 1.2) : r.range(0.6, 0.97);
    const ex = root[0] + (e[0] - root[0]) * reach + K.sway(t, 3.8, h * 0.008, u), ey = root[1] + (e[1] - root[1]) * reach, L = Math.hypot(ex - root[0], ey - root[1]), an = Math.atan2(ex - root[0], root[1] - ey), wv = Math.max(h * 0.0085, 0.35);
    blade(i % 4 === 0 && back ? ov : i % 5 === 1 ? lt : dk, root[0], root[1], L, an - 0.08 * Math.sign(an), 0.12 * Math.sign(an), wv);
  }
  // the foot: with the usual skirt it is uneven, highest at both ends, and the ground shows between its leaves in grass-shaped gaps, so the bush sinks into whatever it stands on
  const sunk = skirt < 0.15, gd = K.smooth(18, 70, px), fs = (o.seed || 12) * 0.77, foot = (u) => y + h * (skirt * (1 - 1.5 * Math.pow(Math.abs(2 * u - 1), 2.6)) + 0.075 * Math.sin(u * 7.3 + fs) * Math.sin(u * 17 + fs * 1.7) + 0.05 * (K.noise1(u * 9, fs) - 0.5));
  if (sunk) P.blob(ctx, x + w * 0.02, y + h * 0.07, w * 0.57, h * 0.17, '#17503A', 0.42 * gd);
  ctx.fillStyle = K.mix(dark, col, 0.35); ctx.fill(ov);
  const path = new Path2D(); path.moveTo(x - w * 0.52, sunk ? foot(0) : y + h * 0.04); K.splineTo(path, [[x - w * 0.515, y - h * 0.05], ...up, [x + w * 0.515, y - h * 0.05]], 0.95);
  if (sunk) {
    const rn = K.rng((o.seed || 12) + 907), n = Math.round(K.clamp((w / h) * 7, 7, 34)); path.lineTo(x + w * 0.52, foot(1));
    for (let i = n - 1; i >= 0; i--) {                     // right to left; each gap is one or two blades of the ground
      const u = (i + rn.range(0.25, 0.75)) / n, X = x + (u - 0.5) * w * 1.03, Y = foot(u), H = h * gd * rn.range(0.05, 0.15) * (1 - 0.3 * Math.abs(2 * u - 1)), W = h * rn.range(0.018, 0.034), lean = H * rn.range(-0.5, 0.5), two = rn() < 0.45, Z = (d) => foot(u + d / w);
      path.quadraticCurveTo(X + W * 3, Z(W * 3) + h * 0.018, X + W, Y); path.quadraticCurveTo(X + W * 0.6 + lean * 0.25, Y - H * 0.55, X + lean, Y - H); path.quadraticCurveTo(X - W * 0.4 + lean * 0.2, Y - H * 0.5, X - W * 0.7, Y - H * (two ? 0.12 : 0));
      if (two) { path.quadraticCurveTo(X - W * 1.1 - lean * 0.2, Y - H * 0.4, X - W * 1.5 - lean * 0.7, Y - H * 0.72); path.quadraticCurveTo(X - W * 1.9 - lean * 0.2, Y - H * 0.35, X - W * 2.4, Y); }
    }
    path.lineTo(x - w * 0.52, foot(0));
  } else { path.quadraticCurveTo(x + w * 0.53, y + h * skirt, x + w * 0.3, y + h * skirt); path.lineTo(x - w * 0.3, y + h * skirt); path.quadraticCurveTo(x - w * 0.53, y + h * skirt, x - w * 0.52, y + h * 0.04); }
  path.closePath();
  P.fill(ctx, path, col, { mottle: 0.5, mottlePx: 3, grain: 1.2, streak: 0.12, rot: 1.2, inner: (c) => {
    P.blob(c, cx - w * 0.1, y - h * 0.78, w * 0.44, h * 0.42, lite, 0.62); P.wash(c, 0, y - h * 0.5, 0, y + h * 0.3, dark, 0, 0.85);
    if (px > 60) for (let i = 0; i < 3; i++) K.sponge(c, P, x + r.range(-0.3, 0.3) * w, y - h * r.range(0.4, 0.8), w * 0.16, h * 0.16, lite, 0.35, { seed: i + (o.seed || 1) });
    if (lob) { c.fillStyle = K.rgba(dark, 0.5); for (let i = 0; i < 3; i++) { const a = x + (i - 1) * w * 0.3 + r.range(-0.05, 0.05) * w; c.fill(K.taper([[a, y], [a + w * 0.02, y - h * 0.35], [a - w * 0.01, y - h * 0.66]], w * 0.012, 0.5)); } }
    c.fillStyle = K.rgba(dark, 0.95); c.fill(dk); c.fillStyle = K.rgba(lite, 0.75); c.fill(lt);
    const rd = K.rng((o.seed || 12) + 501); c.fillStyle = K.rgba('#EBD98A', 0.8);
    for (let i = 0; i < (o.dots == null ? (lob ? 14 : 5) : o.dots); i++) { c.beginPath(); c.arc(x + rd.range(-0.42, 0.42) * w, y - rd.range(0.1, 0.72) * h, Math.min(w * 0.006, h * 0.016) * rd.range(0.6, 1.3), 0, 6.3); c.fill(); }
  } });
  if (sunk && px > 30) {                                   // short blades of its own along the foot, standing on it and leaning out at both ends
    const rn = K.rng((o.seed || 1) + 3), cs = [col, K.mix(col, '#4FAA49', 0.28), dark], g = cs.map(() => new Path2D()), n = Math.round(K.clamp(w / 7, 10, 60));
    for (let i = 0; i < n; i++) { const u = (i + rn()) / n, e = 2 * u - 1; blade(g[i % 3], x + (u - 0.5) * w * 1.03, foot(u) + h * 0.03, h * rn.range(0.1, 0.27) * (1 - 0.25 * Math.abs(e)), e * 0.5 + rn.range(-0.3, 0.3) + K.sway(t, 3.6, 0.022, u), rn.range(-0.4, 0.4), h * rn.range(0.006, 0.011)); }
    g.forEach((p, i) => P.fill(ctx, p, cs[i], { mottle: 0.4, mottlePx: 2, grain: 1, inner: (c) => P.wash(c, 0, y - h * 0.2, 0, y + h * 0.1, '#0F4635', 0, 0.6) }));
  }
  const rf = K.rng((o.seed || 12) + 502), nf = o.flowers == null ? (lob ? 0 : 6) : o.flowers;
  for (let i = 0; i < nf; i++) {
    const a = Math.PI * (0.1 + 0.8 * ((i + rf.range(0.1, 0.9)) / nf)), rr = rf.range(0.4, 0.95), e = rim(a), fx = x + (e[0] - x) * rr, fy = y + (e[1] - y) * rr, S = Math.min(w * 0.09, h * 0.19), big = i % 5 !== 4;
    K.star(ctx, fx, fy, S * (big ? rf.range(0.72, 1.05) : 0.42), { seed: (o.seed || 1) * 31 + i, color: o.flower || (i % 3 ? '#DE5C70' : PAL.flowerLight) });
    if (i % 2) K.star(ctx, fx + rf.range(-1.6, 1.6) * S, Math.min(y - h * 0.06, fy + rf.range(0.4, 1.4) * S), S * 0.32, { seed: i + 77, color: '#C9566E' });
  }
};

// Tall foreground reeds: long curved blades fanning out of a base point, some tipped with star flowers.
// (x,y) = base, h = tallest blade. Used on near layers so the camera can fly between them.
K.reeds = function (ctx, P, x, y, h, o = {}) {
  const r = K.rng(o.seed || 23);
  const n = o.n || 7, spread = o.spread == null ? 0.5 : o.spread;
  const cols = o.colors || ['#15553D', '#1F6F47', '#0E4434', '#2C8A52'];
  const tips = [];
  const path = new Path2D();
  const groups = {};
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const a = (t - 0.5) * 2 * spread + r.range(-0.08, 0.08) + (o.lean || 0);
    const L = h * r.range(0.55, 1) * (1 - Math.abs(t - 0.5) * 0.5);
    const bx = x + (t - 0.5) * h * 0.16, wv = h * r.range(0.016, 0.03);
    const bend = r.range(0.15, 0.5) * (a >= 0 ? 1 : -1);
    const tx = bx + Math.sin(a + bend) * L, ty = y - Math.cos(a + bend * 0.5) * L;
    const mx = bx + Math.sin(a) * L * 0.55, my = y - Math.cos(a) * L * 0.6;
    const p = new Path2D();
    p.moveTo(bx - wv, y);
    p.quadraticCurveTo(mx - wv * 0.8, my, tx, ty);
    p.quadraticCurveTo(mx + wv * 1.0, my, bx + wv, y);
    p.closePath();
    const c = cols[i % cols.length];
    (groups[c] = groups[c] || new Path2D()).addPath(p);
    if (r() < (o.flowerP == null ? 0.4 : o.flowerP)) tips.push([tx, ty, h * r.range(0.035, 0.06)]);
  }
  for (const c in groups) P.fill(ctx, groups[c], c, { mottle: 0.3, grain: 1 });
  tips.forEach((q, i) => K.star(ctx, q[0], q[1], q[2], { seed: (o.seed || 1) * 7 + i, color: o.flower || PAL.flower }));
};

/**
 * K.foreground(ctx, P, ridge, o): a ready-made near layer, so that the lower part of a frame is never one empty slope. Dark ground with a rim of blades, then rows of overlapping
 * bush masses, grass clumps, flowers, rocks and tufts that grow toward the viewer, and a path through them if wanted. Endless in x.
 * o: {size (height of the nearest bushes, 170), depth (from the ridge to the last row, 2.2 * size), rows (3), density (0..1.5, 1), seed, color, color2 (ground), bush (leaf colour), flowers (0..1, .6), rocks (0..1, .35),
 *     path: [x at the ridge, width there, drift to the side] (bushes keep clear of it), clear: [[x0, x1], ...] (no tall bushes there, for people behind), t}
 */
K.foreground = function (ctx, P, ridge, o = {}) {
  const S = o.size || 170, D = o.depth || S * 2.2, n = o.rows || 3, den = o.density == null ? 1 : o.density, sd = o.seed || 1, col = o.bush || '#1C6242', c1 = o.color || '#3C8E48', c2 = o.color2 || '#154F3C', v = K.viewOf(ctx, P), t = o.t || 0, fl = o.flowers == null ? 0.6 : o.flowers, rk = o.rocks == null ? 0.35 : o.rocks;
  const pa = o.path, at = (u) => [pa[0] + (pa[2] || 0) * (Math.sin(u * 2.6) * 0.75 + u * 0.4), pa[1] * (1 + 2.6 * Math.min(u, 0.9) + 0.6 * Math.max(0, u - 0.9))], free = (x, w, u) => !pa || Math.abs(x - at(u)[0]) > at(u)[1] * 0.55 + w * 0.42, low = (x) => (o.clear || []).some(([a, b]) => x > a && x < b);
  const blades = (r, x, y, w, h, s) => K.grass(ctx, P, x, y, w, h, { seed: s, t, colors: [K.mix(col, '#0B3A30', 0.35), col, K.mix(col, '#58A344', 0.45), '#12483A'] });
  const rim = Math.max(S * 0.62, 26 / v.k);
  K.cells(v, rim, sd + 1, (r, x0) => { const x = x0 + r() * rim, s = r.int(1, 9999), h = S * r.range(0.16, 0.42) * (low(x) ? 0.6 : 1), w = S * r.range(0.4, 0.8), go = r() < 0.75 * den; if (go && free(x, w, 0)) blades(r, x, K.ridgeY(ridge, x) + S * 0.05, w, h, s); });
  const gp = K.ground(ctx, P, ridge, 0, c1, { color2: c2, depth: D * 0.8, light: K.mix(c1, '#A9D85A', 0.45), shade: '#114A38', mottlePx: 3 });
  if (pa) {                                                 // a trodden path that comes toward us: its width lies across the picture, and it starts behind the crest
    const row = Array.from({ length: K.clamp(Math.ceil(((v.y1 - K.ridgeY(ridge, pa[0])) / D + 0.3) / 0.09), 23, 220) }, (_, i) => { const u = -0.06 + i * 0.09, [x, w] = at(Math.max(-0.05, u)); return [x, K.ridgeY(ridge, x) + D * u, w, i]; }), e = (k) => row.map(([x, y, w, i]) => [x + k * w * (0.5 + 0.12 * (K.noise1(i * 0.8, sd + k) - 0.5)), y]), p = new Path2D(), L = e(-1), R = e(1).reverse();
    p.moveTo(...L[0]); K.splineTo(p, L); p.lineTo(...R[0]); K.splineTo(p, R); p.closePath(); ctx.save(); ctx.clip(gp);
    P.fill(ctx, p, o.pathColor || K.mix(PAL.path, c1, 0.16), { mottle: 0.5, mottlePx: 3, inner: (c) => { const r = K.rng(sd); P.wash(c, 0, row[0][1], 0, row[0][1] + D * 1.2, K.mix(c2, '#8E8550', 0.45), 0, 0.5); for (const [x, y, w, i] of row) { K.sponge(c, P, x + r.range(-0.3, 0.3) * w, y, w * r.range(0.3, 0.55), w * r.range(0.06, 0.12), i % 2 ? '#F6F0C4' : '#B8B46C', 0.45, { seed: i }); if (i % 2) { c.fillStyle = K.rgba('#9C945A', 0.6); c.beginPath(); c.ellipse(x + r.range(-0.4, 0.4) * w, y + 3, w * 0.03, w * 0.014, 0, 0, 6.3); c.fill(); } } } });
    ctx.restore(); const r = K.rng(sd + 1); for (const [x, y, w, i] of row) if (i > 1) for (const d of [-1, 1]) if (r() < 0.7) K.grass(ctx, P, x + d * w * 0.52, y + 4, S * 0.16 * (1 + i / 12), S * 0.09 * (1 + i / 10), { seed: i * 7 + d, t, colors: ['#3E8E46', '#5FAE4B', col, '#2C7A3F'] });
  }
  K.hillMarks(ctx, P, ridge, { seed: sd + 3, depth: D, cell: S * 0.6, size: S / 200, color: K.mix(c2, col, 0.4), light: '#7CC850', scallop: 0.5, mound: 0.6, tuft: 0.9, flower: 0.35 * fl, avoid: (x, y) => !free(x, S * 0.1, K.clamp((y - K.ridgeY(ridge, x)) / D)) });
  const mx = (v.x0 + v.x1) / 2;
  for (let j = 0; j < n + 16; j++) {                         // rows below the last one go on as far as the picture shows, a little sparser
    const u = j < n ? (j + 0.35) / n : (n - 0.65) / n + (j - n + 1) * 0.42, z = j < n ? 0.42 + (0.58 * (j + 1)) / n : 1.08; if (j >= n && K.ridgeY(ridge, mx) + D * u - S * 1.2 > v.y1) break;
    const cell = Math.max(S * z * 1.35, 64 / v.k), far = S * z * v.k < 60, items = [];
    K.cells(v, cell, sd * 7 + j * 13, (r, x0) => {
      const x = x0 + r() * cell * 0.8, y = K.ridgeY(ridge, x) + D * u + r.range(-0.08, 0.08) * D, k = r(), s = r.int(1, 9999), q = r.range(0.75, 1.15) * z * (low(x) ? 0.5 : 1), g = r(), f = r() < fl, side = r.sign(), c = K.mix(col, j ? '#0F4437' : '#2E7F48', r.range(0.1, 0.55));
      if (g > (j < n ? 0.86 : 0.7) * den + 0.02) return;
      const w = S * q * r.range(1.5, 2.4); if (!free(x, w, u)) return;
      items.push([y, () => {
        if (k < rk * 0.4) { K.rocks(ctx, P, x, y, S * q * 0.9, s); blades(r, x + side * S * q * 0.5, y + 4, S * q * 0.7, S * q * 0.5, s); return; }
        if (k > 0.8) { blades(r, x, y + 4, w * 0.8, S * q * 0.95, s); K.fgBush(ctx, P, x + side * w * 0.22, y + 6, w * 0.6, S * q * 0.34, { seed: s, color: c, flowers: f ? 3 : 0, t }); return; }
        K.fgBush(ctx, P, x + side * w * 0.42, y - S * q * 0.02, w * 0.66, S * q * (k > 0.5 ? 0.72 : 0.5), { seed: s + 1, kind: 'lobes', color: K.mix(c, '#2F8A4B', 0.3), flowers: 0, t });
        K.fgBush(ctx, P, x, y + S * q * 0.05, w, S * q * (k > 0.5 ? 0.55 : 0.8), { seed: s, color: c, flowers: f && !far ? r.int(3, 6) : 0, t });
        if (k > 0.45 && !far) blades(r, x - side * w * 0.5, y + S * q * 0.08, w * 0.3, S * q * 0.6, s + 2);
      }]);
    });
    items.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]());
  }
};
