// land.js — clouds, faceted mountains, hills, paths, water, rocks.
import { K, PAL } from './palette.js';
import { G } from './grade.js'; 
// upper envelope of a set of circles → points (for clouds, bushes, scalloped canopies)
K.envelope = function (circles, baseY, step) {
  let x0 = Infinity, x1 = -Infinity;
  for (const c of circles) { x0 = Math.min(x0, c[0] - c[2]); x1 = Math.max(x1, c[0] + c[2]); }
  const pts = [];
  const n = Math.max(8, Math.ceil((x1 - x0) / step));
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    let top = baseY;
    for (const c of circles) {
      const dx = x - c[0];
      if (Math.abs(dx) < c[2]) top = Math.min(top, c[1] - Math.sqrt(c[2] * c[2] - dx * dx));
    }
    pts.push([x, top]);
  }
  return pts;
};
K.envPath = function (circles, baseY, step) {
  const pts = K.envelope(circles, baseY, step);
  const p = new Path2D();
  p.moveTo(pts[0][0], baseY);
  for (const q of pts) p.lineTo(q[0], q[1]);
  p.lineTo(pts[pts.length - 1][0], baseY);
  p.closePath();
  return p;
};

// flat stylised cloud: flat bottom, bumpy top
K.cloud = function (ctx, P, x, y, w, seed, o = {}) {
  const r = K.rng(seed);
  const n = o.n || r.int(3, 5);
  const cs = [];
  const hh = (o.h || w * 0.2);
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const rad = hh * (0.45 + 0.75 * Math.sin(Math.PI * (0.15 + 0.7 * t)) * r.range(0.65, 1.1));
    cs.push([x + w * (0.12 + 0.76 * t) + r.range(-0.04, 0.04) * w, y - rad * 0.25, rad]);
  }
  // long flat lozenge underneath
  const path = K.envPath(cs, y, Math.max(0.5, w / 90));
  const loz = new Path2D();
  const lh = hh * 0.28;
  loz.roundRect(x, y - lh, w, lh, lh / 2);
  path.addPath(loz);
  P.fill(ctx, path, o.color || PAL.cloud, { alpha: o.alpha == null ? 0.78 : o.alpha, mottle: 0.2, grain: 0.6 });
};

// ---------- mountains ----------
// ridge: [[x,y],...] alternating valleys and peaks (any polyline), baseY: bottom
K.mountains = function (ctx, P, ridge, baseY, o = {}) {
  const col = o.color || PAL.mtn, light = o.light || PAL.mtnLight, dark = o.dark || PAL.mtnDark, haze = o.haze || PAL.mtnHaze;
  const pts = ridge.concat([[ridge[ridge.length - 1][0], baseY], [ridge[0][0], baseY]]);
  const rad = ridge.map(() => o.round || 9).concat([0, 0]);
  const path = K.roundPoly(pts, rad);
  let top = Infinity; for (const q of ridge) top = Math.min(top, q[1]);
  P.fill(ctx, path, col, {
    mottle: 0.4, mottlePx: 4, streak: 0.12, rot: 0.9, grain: 0.9,
    inner: (c) => {
      // facets: lighter face to the right of each peak, darker sliver to the left
      for (let i = 1; i < ridge.length - 1; i++) {
        const a = ridge[i - 1], b = ridge[i], d = ridge[i + 1];
        if (!(b[1] < a[1] && b[1] < d[1])) continue;
        const f1 = K.roundPoly([[b[0], b[1] - 2], [d[0] + 30, d[1] + 4], [d[0] + 10, baseY + 10], [b[0] + (d[0] - b[0]) * 0.22, baseY + 10], [b[0] + (d[0] - b[0]) * 0.1, b[1] + (baseY - b[1]) * 0.45]], 6);
        c.fillStyle = K.rgba(light, 0.6); c.fill(f1);
        const f2 = K.roundPoly([[b[0], b[1] - 2], [b[0] + (d[0] - b[0]) * 0.1, b[1] + (baseY - b[1]) * 0.45], [b[0] - (b[0] - a[0]) * 0.25, baseY + 10], [b[0] - (b[0] - a[0]) * 0.62, b[1] + (a[1] - b[1]) * 0.7]], 6);
        c.fillStyle = K.rgba(dark, 0.3); c.fill(f2);
      }
      P.wash(c, 0, top + (baseY - top) * 0.35, 0, baseY, haze, 0, 0.85);
    },
  });
};

// ---------- hills / ground ----------
// ridge: [[x,y]...] left→right, bottom: y of the bottom edge
K.groundPath = function (ridge, bottom, tension = 1) {
  const p = new Path2D();
  p.moveTo(ridge[0][0], bottom);
  K.splineTo(p, ridge, tension);
  p.lineTo(ridge[ridge.length - 1][0], bottom);
  p.closePath();
  return p;
};
// The ground always runs on: past the first and last ridge point it continues flat to ±EXT local px, and it is
// filled down to EXT, so a set seen small in the distance still fills the frame. o.extend = false gives an island.
// o.brush (0..1.5, default 1): dabbed light and dark patches that follow the ridge; o.light / o.shade their colours.
const EXT = K.EXT = 60000;
K.ground = function (ctx, P, ridge, bottom, color, o = {}) {
  let path;
  if (o.extend === false) path = K.groundPath(ridge, bottom);
  else {
    const a = ridge[0], b = ridge[ridge.length - 1];
    path = new Path2D();
    path.moveTo(-EXT, EXT); path.lineTo(-EXT, a[1]);
    K.splineTo(path, ridge); path.lineTo(EXT, b[1]); path.lineTo(EXT, EXT); path.closePath();
  }
  if (G.mask) { const k = G.mask; k.n = 10 + 9 * k.names.length; k.names.push(k.layer); k.on = true; ctx.fillStyle = '#000'; ctx.fill(path); k.on = false; return path; }
  let top = Infinity; for (const q of ridge) top = Math.min(top, q[1]);
  const depth = o.depth || 260, br = o.brush == null ? 1 : o.brush, c2 = o.color2 || K.dark(color, 0.12);
  P.fill(ctx, path, color, {
    grad: o.color2 ? { x0: 0, y0: top, x1: 0, y1: top + depth, c: o.color2 } : null,
    mottle: o.mottle == null ? 0.45 : o.mottle, mottlePx: o.mottlePx || 4, streak: o.streak == null ? 0.07 : o.streak, rot: o.rot || -0.15,
    grain: o.grain == null ? 1 : o.grain,
    inner: (c) => {
      if (br > 0 && P.textured) {
        const li = o.light || K.mix(color, '#F3F6B4', 0.42), dk = o.shade || K.mix(c2, '#1F7A52', 0.34), v = K.viewOf(c, P), cell = o.brushSize || depth * 0.95, sd = K.seedOf(o.seed || top + color);
        const slope = (x) => Math.atan((K.ridgeY(ridge, x + 40) - K.ridgeY(ridge, x - 40)) / 80) * 0.8;
        K.cells(v, cell, sd % 9973, (r, x0) => {
          for (let j = 0; j < 4; j++) {                    // rows down the slope: light near the crest, dark lower
            const x = x0 + r() * cell, u = (j + r() * 0.8) / 4, y = K.ridgeY(ridge, x) + depth * (0.06 + 0.95 * u), lit = r() < 0.72 - 0.5 * u, w = cell * r.range(0.4, 0.95);
            K.sponge(c, P, x, y, w, w * r.range(0.16, 0.34), lit ? li : dk, br * (lit ? r.range(0.32, 0.6) : r.range(0.16, 0.34)), { rot: slope(x) + r.range(-0.12, 0.12), seed: r.int(0, 99), kind: r() < 0.18 ? 'dry' : 'sponge' });
          }
        }, 2);
      }
      if (o.inner) o.inner(c);
    },
  });
  return path;
};
// y of a ridge (the same Catmull-Rom curve that K.ground draws) at x; ridge x must increase
K.ridgeY = function (ridge, x) {
  const n = ridge.length;
  const get = (i) => ridge[Math.max(0, Math.min(n - 1, i))];
  const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
  for (let i = 0; i < n - 1; i++) {
    const p1 = get(i), p2 = get(i + 1);
    if (x < p1[0] || x > p2[0]) continue;
    const p0 = get(i - 1), p3 = get(i + 2), k = 1 / 6;
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    let lo = 0, hi = 1;
    for (let it = 0; it < 22; it++) { const t = (lo + hi) / 2; if (bez(p1[0], c1[0], c2[0], p2[0], t) < x) lo = t; else hi = t; }
    return bez(p1[1], c1[1], c2[1], p2[1], (lo + hi) / 2);
  }
  return x < ridge[0][0] ? ridge[0][1] : ridge[n - 1][1];
};

// brushed scallop marks on slopes: a chain of tapering crescents that swings down the hill, each shorter than the last.
// (x, y) = upper end; size = length of the first crescent. dir 1 = down to the right. n = number of crescents.
K.scallop = function (ctx, x, y, size, color, o = {}) {
  const r = K.rng(o.seed || 1), n = (o.n == null ? r.int(1, 3) : o.n) + 0;
  let a = -0.12 + K.rad(o.rot || 0) + r.range(-0.12, 0.12), L = size, px = 0, py = 0; const p = new Path2D(), th = (o.thick || 1) * r.range(0.2, 0.3);
  for (let i = 0; i <= n; i++) {
    const c = Math.cos(a), s = Math.sin(a), qx = px + c * L, qy = py + s * L, at = (u, h) => [px + c * L * u + s * L * h, py + s * L * u - c * L * h];
    const [o1, o2, i2, i1] = [at(0.22, 0.3), at(0.8, 0.36), at(0.76, 0.36 - th * 1.25), at(0.26, 0.3 - th)];
    p.moveTo(px, py); p.bezierCurveTo(o1[0], o1[1], o2[0], o2[1], qx, qy); p.bezierCurveTo(i2[0], i2[1], i1[0], i1[1], px, py); p.closePath();
    const w = at(0.93, 0.12); px = w[0]; py = w[1]; a += r.range(0.3, 0.52); L *= r.range(0.62, 0.86);
  }
  ctx.save(); ctx.translate(x, y); ctx.scale(o.dir || 1, 1); ctx.fillStyle = color; ctx.globalAlpha *= o.alpha == null ? 0.8 : o.alpha; ctx.fill(p); ctx.restore();
};
// small two-bump clump mark with a flat foot
K.mound = function (ctx, x, y, w, color, alpha = 0.8) {
  ctx.save(); ctx.fillStyle = color; ctx.globalAlpha *= alpha;
  const p = new Path2D(), d = K.hash(Math.round(x * 3), 1, 5) < 0.5 ? -1 : 1, X = (u) => x + d * u * w;
  p.moveTo(X(-0.5), y);
  p.bezierCurveTo(X(-0.46), y - w * 0.4, X(-0.06), y - w * 0.46, X(0.08), y - w * 0.2);
  p.bezierCurveTo(X(0.2), y - w * 0.3, X(0.42), y - w * 0.2, X(0.5), y);
  p.quadraticCurveTo(x, y + w * 0.05, X(-0.5), y); ctx.fill(p); ctx.restore();
};

/**
 * K.hillMarks(ctx, P, ridge, o): strokes, clumps, grass and small trees scattered over a slope, endless in x.
 * Call it after K.ground. o: { seed, depth (reach below the ridge), cell (spacing), size (1), color, light, scallop, mound, tuft,
 * tree, bush, rock, flower (chance per cell, 0..1), treeH: [min, max], treeColor, avoid: (x, y) => bool }
 */
K.hillMarks = function (ctx, P, ridge, o = {}) {
  const v = K.viewOf(ctx, P), z = o.size || 1, cell = o.cell || 150 * z, D = o.depth || 200, col = o.color || '#4F9F48', lt = o.light || '#C6E67A', seed = o.seed || 1;
  const q = { scallop: 0.6, mound: 0.5, tuft: 0.6, tree: 0, bush: 0, rock: 0, flower: 0, ...o }, items = [];
  K.cells(v, cell, seed, (r, x0) => {
    const put = (chance, u0, u1, fn) => { const hit = r() < chance, x = x0 + r() * cell, u = r.range(u0, u1), s = r.int(1, 9999), y = K.ridgeY(ridge, x) + D * u; if (hit && !(o.avoid && o.avoid(x, y))) items.push([y, () => fn(x, y, s, 0.7 + 0.6 * u)]); };
    const sl = (x) => (K.ridgeY(ridge, x + 30) - K.ridgeY(ridge, x - 30)) / 60;
    put(q.scallop, 0.06, 0.8, (x, y, s, k) => { const m = sl(x), d = Math.abs(m) > 0.06 ? Math.sign(m) : s % 2 ? 1 : -1; K.scallop(ctx, x, y, 62 * z * k * (0.7 + (s % 7) * 0.1), K.mix(col, '#1F7A44', 0.25), { seed: s, dir: d, alpha: 0.9, rot: Math.abs(m) * 34 }); });
    put(q.mound, 0.05, 1, (x, y, s, k) => K.mound(ctx, x, y, 30 * z * k * (0.7 + (s % 5) * 0.12), col, 0.85));
    put(q.mound * 0.6, 0.05, 1, (x, y, s, k) => K.mound(ctx, x, y, 17 * z * k, col, 0.6));
    for (let i = 0; i < 2; i++) put(q.tuft, 0.03, 1, (x, y, s, k) => K.tuft(ctx, x, y, 15 * z * k, s % 3 ? lt : K.mix(lt, col, 0.6), { seed: s, alpha: 0.8 }));
    put(q.flower, 0.1, 1, (x, y, s) => { for (let i = 0; i < 4; i++) K.star(ctx, x + (K.hash(i, s, 1) - 0.5) * 46 * z, y + (K.hash(i, s, 2) - 0.5) * 16 * z, 3.2 * z * (0.7 + 0.6 * K.hash(i, s, 3)), { seed: s + i, color: s % 3 ? '#F6F1CF' : PAL.flower }); });
    put(q.rock, 0.1, 0.9, (x, y, s) => K.rock(ctx, P, x, y, 34 * z, 18 * z, s));
    put(q.bush, 0.03, 0.8, (x, y, s, k) => K.bush(ctx, P, x, y, 76 * z * k, 32 * z * k, { seed: s, color: K.mix(col, '#2F8048', 0.35) }));
    const H = o.treeH || [36 * z, 80 * z];
    put(q.tree, 0.01, 0.75, (x, y, s, k) => K.teardrop(ctx, P, x, y, K.lerp(H[0], H[1], (s % 100) / 100) * k, { seed: s, slim: true, color: o.treeColor || K.mix(col, '#2F8048', 0.3) }));
  });
  items.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]());
};

// winding path ribbon: centre points [[x,y,w]...] (near → far)
K.ribbon = function (ctx, P, pts, color, o = {}) {
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    const w = pts[i][2] / 2;
    // paths are seen foreshortened: mostly offset horizontally
    const nx = -dy / d, ny = dx / d;
    L.push([pts[i][0] + nx * w * 1.0 + (ny > 0 ? 0 : 0), pts[i][1] + ny * w * 0.45]);
    R.push([pts[i][0] - nx * w * 1.0, pts[i][1] - ny * w * 0.45]);
  }
  const path = new Path2D();
  path.moveTo(L[0][0], L[0][1]);
  K.splineTo(path, L); K.splineTo(path, R.reverse()); path.closePath();
  P.fill(ctx, path, color, Object.assign({ mottle: 0.5, mottlePx: 3, grain: 1 }, o));
  return path;
};

/** a road: K.ribbon with a worn lighter middle, pebbles and grass at its edges. pts [[x, y, width], ...] */
K.road = function (ctx, P, pts, o = {}) {
  const col = o.color || PAL.path, sd = o.seed || 5, s = K.sample(pts.map((p) => [p[0], p[1]]), false, 6), wAt = (i) => { const u = i / 6, a = Math.min(pts.length - 1, Math.floor(u)), b = Math.min(pts.length - 1, a + 1); return K.lerp(pts[a][2], pts[b][2], u - a); };
  const path = K.ribbon(ctx, P, pts, col, { mottle: 0.5, mottlePx: 3, inner: (c) => {
    const r = K.rng(sd);
    for (let i = 0; i < s.length; i++) {
      const w = wAt(i), x = s[i][0] + r.range(-0.3, 0.3) * w, y = s[i][1];
      K.sponge(c, P, x, y, w * r.range(0.5, 0.9), w * r.range(0.12, 0.24), r() < 0.6 ? '#F6F0C4' : '#BFBE78', r.range(0.3, 0.6), { seed: i + sd, rot: r.range(-0.15, 0.15) });
      if (r() < 0.7) { c.fillStyle = K.rgba('#A8A05E', 0.55); c.beginPath(); c.ellipse(s[i][0] + r.range(-0.4, 0.4) * w, y + r.range(-4, 4), w * r.range(0.018, 0.045), w * r.range(0.01, 0.02), 0, 0, 6.3); c.fill(); }
    }
  } });
  if (o.grass !== false) { const r = K.rng(sd + 1); for (let i = 1; i < s.length - 1; i++) { const w = wAt(i), h = K.clamp(w * 0.14, 3, 15); for (const d of [-1, 1]) if (r() < 0.6) K.tuft(ctx, s[i][0] + d * w * r.range(0.47, 0.56), s[i][1] + r.range(-2, 5), h * r.range(0.7, 1.2), r() < 0.5 ? '#5FAE4B' : '#A9DB62', { seed: i * 7 + d, alpha: 0.9 }); } }
  return path;
};

// rock: a low slab with three or four broad planes. (x,y) = bottom centre
const ROCKS = [                                              // outline (clockwise from bottom left), then planes: [points, tone] with tone 0 light, 1 top, 2 shade
  { q: [[-0.5, 0], [-0.46, -0.3], [-0.3, -0.62], [-0.06, -0.98], [0.2, -0.86], [0.44, -0.42], [0.52, 0]], f: [[[[-0.3, -0.62], [-0.06, -0.98], [0.2, -0.86], [0.06, -0.52]], 0], [[[0.2, -0.86], [0.44, -0.42], [0.52, 0.02], [0.16, 0.02], [0.06, -0.52]], 2]] },
  { q: [[-0.5, 0], [-0.4, -0.52], [-0.18, -0.74], [0.16, -0.94], [0.34, -0.66], [0.5, -0.24], [0.53, 0]], f: [[[[-0.4, -0.52], [-0.18, -0.74], [0.16, -0.94], [0.1, -0.6], [-0.2, -0.38]], 0], [[[0.16, -0.94], [0.34, -0.66], [0.5, -0.24], [0.53, 0.02], [0.2, 0.02], [0.1, -0.6]], 2]] },
  { q: [[-0.52, 0], [-0.5, -0.4], [-0.22, -0.86], [0.12, -0.8], [0.4, -0.7], [0.5, -0.32], [0.5, 0]], f: [[[[-0.5, -0.4], [-0.22, -0.86], [0.12, -0.8], [0.4, -0.7], [0.22, -0.46], [-0.16, -0.42]], 0], [[[0.4, -0.7], [0.5, -0.32], [0.5, 0.02], [0.26, 0.02], [0.22, -0.46]], 2]] },
  { q: [[-0.5, 0], [-0.48, -0.26], [-0.34, -0.5], [0.0, -0.62], [0.12, -0.96], [0.34, -0.72], [0.47, -0.3], [0.5, 0]], f: [[[[0.0, -0.62], [0.12, -0.96], [0.34, -0.72], [0.24, -0.4]], 0], [[[-0.34, -0.5], [0.0, -0.62], [0.24, -0.4], [-0.06, -0.28]], 1], [[[0.34, -0.72], [0.47, -0.3], [0.5, 0.02], [0.2, 0.02], [0.24, -0.4]], 2]] },
];
K.rock = function (ctx, P, x, y, w, h, seed = 1, o = {}) {
  const r = K.rng(seed), col = o.color || '#7D7E96', light = o.light || K.mix(col, '#B9BACB', 0.62), dark = o.dark || K.mix(col, '#4F5070', 0.6), T = ROCKS[seed % 4], f = r() < 0.5 ? -1 : 1, jx = r.range(-0.03, 0.03), jy = r.range(-0.05, 0.05), px = (w * P.px(ctx)) / P.res;
  const at = ([a, b]) => [(a + jx * Math.sin(b * 5)) * w * f, b * h * (1 + jy * Math.cos(a * 6))], poly = (a, k) => K.roundPoly(a.map(at), Math.min(w, h) * k);
  ctx.save(); ctx.translate(x, y);
  if (o.shadow !== false) P.blob(ctx, 0, 0, w * 0.62, h * 0.18, '#14402E', 0.36);
  P.fill(ctx, poly(T.q, 0.07), col, { mottle: 0.55, grain: 1.2, inner: (c) => {
    for (const [a, k] of T.f) { c.fillStyle = [light, K.mix(col, light, 0.5), dark][k]; c.fill(poly(a, 0.03)); }
    P.wash(c, 0, -h * 0.3, 0, 0, dark, 0, 0.55);
    if (px > 26) {                                         // brushed across the edges of the planes, so that they do not read as cut glass
      K.sponge(c, P, -w * 0.06 * f, -h * 0.6, w * 0.34, h * 0.2, K.mix(light, '#FFFFFF', 0.25), 0.42, { seed, rot: -0.3 * f, kind: 'dry' }); K.sponge(c, P, -w * 0.26 * f, -h * 0.28, w * 0.26, h * 0.24, light, 0.34, { seed: seed + 2 }); K.sponge(c, P, w * 0.24 * f, -h * 0.34, w * 0.26, h * 0.3, dark, 0.5, { seed: seed + 1 });
    }
  } });
  ctx.restore();
  if (o.grass !== false && w > 24) for (let i = 0; i < 4; i++) K.tuft(ctx, x + (i / 3 - 0.5) * w * 0.95 + r.range(-3, 3), y + 3 + r() * 2, K.clamp(w * 0.14, 5, 15), i % 2 ? '#6DBB4E' : '#B5DF6E', { seed: seed + i, alpha: 0.9 });
};
/** a group of rocks: one large, two or three leaning on it. w = width of the group */
K.rocks = function (ctx, P, x, y, w, seed = 1, o = {}) {
  const r = K.rng(seed * 13 + 5), d = r.sign();
  K.rock(ctx, P, x + d * w * 0.16, y - w * 0.03, w * 0.6, w * 0.38, seed + 1, o); K.rock(ctx, P, x - d * w * 0.22, y, w * 0.5, w * 0.24, seed + 2, o);
  K.rock(ctx, P, x + d * w * 0.4, y + w * 0.03, w * 0.26, w * 0.14, seed + 3, o);
};
/** a cliff or cut bank: mauve rock face hanging below a grassy edge. top [[x, y, height], ...] left → right */
K.cliff = function (ctx, P, top, o = {}) {
  const col = o.color || '#9A8CB2', dk = o.dark || '#7D7097', lt = o.light || '#B7ABC6', sd = o.seed || 3, E = o.extend ? 6000 : 0;
  const n = 8, pts = K.sample(top.map((p) => [p[0], p[1]]), false, n), hAt = (i) => { const u = i / n, a = Math.min(top.length - 1, Math.floor(u)), b = Math.min(top.length - 1, a + 1); return K.lerp(top[a][2], top[b][2], u - a); };
  const up = pts.map((p, i) => [p[0], p[1] + (K.noise1(i * 0.9, sd) - 0.5) * hAt(i) * 0.16]), dn = pts.map((p, i) => [p[0], p[1] + hAt(i) * (0.94 + 0.2 * K.noise1(i * 0.7, sd + 1))]);
  if (E) { up.unshift([-E, up[0][1]]); dn.unshift([-E, dn[0][1]]); up.push([E, up[up.length - 1][1]]); dn.push([E, dn[dn.length - 1][1]]); }
  const path = new Path2D(); path.moveTo(up[0][0], up[0][1]); for (const p of up) path.lineTo(p[0], p[1]); for (const p of dn.slice().reverse()) path.lineTo(p[0], p[1]); path.closePath();
  P.fill(ctx, path, col, { mottle: 0.5, streak: 0.35, rot: Math.PI / 2, grain: 1.1, inner: (c) => {
    const r = K.rng(sd + 2), a = new Path2D(), b = new Path2D(), l = new Path2D();
    for (let i = 1; i < up.length - 1; i++) {
      const w = Math.hypot(up[i + 1][0] - up[i][0], up[i + 1][1] - up[i][1]), k = r(), u = up[i], d = dn[i], lean = r.range(-0.3, 0.3) * w;
      if (k < 0.75) { const q = k < 0.38 ? a : b, x1 = u[0] + (up[i + 1][0] - u[0]) * r.range(0.4, 1.1), y1 = u[1] + (up[i + 1][1] - u[1]) * 0.8; q.moveTo(u[0], u[1] - 4); q.lineTo(x1, y1 - 4); q.lineTo(x1 + lean, d[1] + 6); q.lineTo(d[0] + lean, d[1] + 6); q.closePath(); }
      if (r() < 0.5) { const cw = hAt(i) * 0.02; l.moveTo(u[0] - cw, u[1]); l.lineTo(u[0] + cw, u[1]); l.lineTo(d[0] + lean + cw * 0.4, u[1] + (d[1] - u[1]) * r.range(0.5, 1)); l.closePath(); }
    }
    c.fillStyle = K.rgba(dk, 0.42); c.fill(a); c.fillStyle = K.rgba(lt, 0.5); c.fill(b); c.fillStyle = K.rgba('#54406F', 0.7); c.fill(l);
  } });
  return path;
};

// small boat side view, with simple rounded passengers. (x,y) = waterline centre. o: { color, people, t (bobs), sail, seed }
K.boat = function (ctx, P, x, y, w, o = {}) {
  const t = o.t || 0, h = w * 0.3, sd = o.seed || 1, ph = K.hash(sd, 3, 1), col = o.color || '#E09A6C';
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = K.rgba('#1C93A6', 0.42);                 // broken reflection
  for (let i = 0; i < 5; i++) { const rw = w * (0.44 - i * 0.055), sx = K.sway(t, 3.4, w * 0.015, ph + i * 0.2); ctx.beginPath(); ctx.ellipse(sx + w * 0.02, h * (0.16 + i * 0.17), rw, h * 0.1, 0, 0, 6.3); ctx.fill(); }
  ctx.fillStyle = K.rgba('#D9F7F2', 0.7); ctx.fill(K.taper([[-w * 0.66, h * 0.12], [-w * 0.3, h * 0.15], [w * 0.1, h * 0.13]], h * 0.05)); ctx.fill(K.taper([[w * 0.1, h * 0.34], [w * 0.4, h * 0.36], [w * 0.64, h * 0.34]], h * 0.05));
  ctx.translate(0, -K.bob(t, 3.2, w * 0.018, ph)); ctx.rotate(K.sway(t, 4.1, 0.012, ph));
  const n = o.people == null ? 1 : o.people;
  if (o.sail) { P.fill(ctx, K.roundPoly([[-1, -h * 3.9], [1.2, -h * 3.9], [w * 0.018, -h * 0.4], [-w * 0.018, -h * 0.4]], 0.6), '#8B5A44', { mottle: 0.2 }); P.fill(ctx, K.spline([[w * 0.03, -h * 3.7], [w * 0.3, -h * 2.2], [w * 0.36, -h * 1.05], [w * 0.03, -h * 1.0]], true, 0.8), o.sail === true ? '#FBEBCB' : o.sail, { mottle: 0.4 }); }
  for (let i = 0; i < n; i++) {
    const px = (i - (n - 1) / 2) * w * 0.22 - w * 0.12, c = i % 2 ? '#8A3A55' : '#6B2F3C', b = K.spline([[px - w * 0.062, -h * 0.5], [px - w * 0.05, -h * 1.25], [px, -h * 1.6], [px + w * 0.05, -h * 1.25], [px + w * 0.066, -h * 0.5]], true, 0.9);
    const nk = new Path2D(); K.capsule(nk, px + w * 0.001, -h * 1.42, w * 0.022, px + w * 0.004, -h * 1.8, w * 0.017); P.fill(ctx, nk, '#5A2E2A', { mottle: 0.2 });
    P.fill(ctx, b, c, { mottle: 0.3 }); const hd = new Path2D(); hd.ellipse(px + w * 0.004, -h * 1.87, w * 0.04, w * 0.054, 0.12, 0, 6.3); P.fill(ctx, hd, '#5A2E2A', { mottle: 0.2 });
  }
  const hull = K.spline([[-w * 0.5, -h * 0.68], [-w * 0.2, -h * 0.7], [w * 0.2, -h * 0.78], [w * 0.5, -h * 0.92], [w * 0.47, -h * 0.42], [w * 0.42, h * 0.16], [0, h * 0.22], [-w * 0.38, h * 0.2], [-w * 0.45, -h * 0.25]], true, 0.35);
  P.fill(ctx, hull, col, { mottle: 0.45, streak: 0.4, rot: -0.05, grain: 1, inner: (c) => {
    P.wash(c, 0, -h * 0.3, 0, h * 0.3, '#A9573F', 0, 0.55); K.sponge(c, P, -w * 0.15, -h * 0.35, w * 0.25, h * 0.2, '#F6C295', 0.6, { seed: sd, kind: 'dry' });
    c.fillStyle = K.rgba('#9C4F3B', 0.5); for (const u of [-0.42, -0.12]) c.fill(K.taper([[-w * 0.46, h * u], [0, h * (u + 0.03)], [w * 0.47, h * (u - 0.14)]], h * 0.05, 0.4));
  } });
  P.fill(ctx, K.taper([[-w * 0.52, -h * 0.7], [-w * 0.2, -h * 0.7], [w * 0.2, -h * 0.78], [w * 0.53, -h * 0.95]], h * 0.17, 0.3, h * 0.1), K.mix(col, '#B5583C', 0.5), { mottle: 0.2 });
  ctx.restore();
};
