// brush.js — dry-brush stamps: patches of paint with a speckled, uneven edge (the "sponge" marks on walls and slopes of
// the reference frames), plus small helpers shared by the land, water, plant and building files.
import { K } from './core.js';

const SZ = 256, masks = {}, tinted = new Map();
const ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function mask(kind, v) {
  const key = kind + v; if (masks[key]) return masks[key];
  const c = new OffscreenCanvas(SZ, SZ), x = c.getContext('2d'), im = x.createImageData(SZ, SZ), d = im.data, s = 700 + v * 31;
  for (let j = 0; j < SZ; j++) for (let i = 0; i < SZ; i++) {
    const X = (i / SZ) * 2 - 1, Y = (j / SZ) * 2 - 1; let a;
    if (kind === 'dry') {                                  // a flat brush dragged along x: long streaks, ragged ends
      const e = K.noise2(3.1, j / 5, s), st = 0.6 * K.noise2(i / 90, j / 5, s + 1) + 0.4 * K.noise2(i / 40, j / 2.2, s + 2);
      const body = 1 - ss(0.72 - 0.4 * e, 1 - 0.12 * e, Math.abs(X)), side = 1 - ss(0.55, 0.98, Math.abs(Y) + 0.25 * (K.noise2(i / 60, 1, s + 3) - 0.5));
      a = body * side * (0.25 + 0.85 * ss(0.3, 0.62, st)) * (0.7 + 0.5 * K.noise2(i / 3, j / 1.5, s + 4));
    } else {
      const r = Math.hypot(X, Y), n = 0.45 * K.noise2(i / 46, j / 46, s) + 0.32 * K.noise2(i / 19, j / 19, s + 1) + 0.23 * K.noise2(i / 8, j / 8, s + 2);
      const f = 1.12 * (1 - r) + (n - 0.5) * 1.5, sp = 0.5 * K.noise2(i / 3.4, j / 3.4, s + 3) + 0.5 * K.noise2(i / 1.7, j / 1.7, s + 4);
      a = ss(0.16, 0.62, f) * (1 - ss(0.86, 1, r)) * (0.3 + 0.95 * ss(0.62 - 0.45 * ss(0.3, 0.9, f), 0.8 - 0.3 * ss(0.3, 0.9, f), sp));
    }
    const q = (j * SZ + i) * 4; d[q] = d[q + 1] = d[q + 2] = 255; d[q + 3] = Math.min(255, a * 255);
  }
  x.putImageData(im, 0, 0); return (masks[key] = c);
}
function stamp(kind, v, css) {
  const key = kind + v + css; let c = tinted.get(key);
  if (!c) {
    if (tinted.size > 160) tinted.clear();
    c = new OffscreenCanvas(SZ, SZ); const x = c.getContext('2d'); x.drawImage(mask(kind, v), 0, 0);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = css; x.fillRect(0, 0, SZ, SZ); tinted.set(key, c);
  }
  return c;
}
/** K.sponge(ctx, P, x, y, rx, ry, color, alpha, { rot, seed, kind: 'sponge' | 'dry' }) — a dabbed patch of paint */
K.sponge = function (ctx, P, x, y, rx, ry, color, alpha = 0.5, o = {}) {
  if (!P.textured) return;
  const m = ctx.getTransform(), k = Math.hypot(m.a, m.b), R = Math.max(rx, ry), px = (R * k) / P.res;
  if (px < 5) return;
  const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f, c = P.cull, q = R * k * 1.1;
  if (X + q < c[0] || X - q > c[2] || Y + q < c[1] || Y - q > c[3]) return;
  const kind = o.kind || 'sponge', v = Math.abs((o.seed || 0) | 0) % (kind === 'dry' ? 3 : 4);
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  ctx.globalAlpha *= alpha * ss(5, 16, px); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'medium';
  ctx.drawImage(stamp(kind, v, K.grade(color)), -rx, -ry, rx * 2, ry * 2); ctx.restore();
};
/** visible rectangle in the current local units (axis-aligned transforms) → {x0,y0,x1,y1, k: screen px per unit at 1080p} */
K.viewOf = function (ctx, P) {
  const m = ctx.getTransform().inverse(), c = P.cull, a = [m.a * c[0] + m.c * c[1] + m.e, m.b * c[0] + m.d * c[1] + m.f], b = [m.a * c[2] + m.c * c[3] + m.e, m.b * c[2] + m.d * c[3] + m.f];
  return { x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]), k: P.px(ctx) / P.res };
};
/** cells of an endless seeded lattice along x: fn(random generator, x of the cell's left edge, index) for every visible cell */
K.cells = function (view, size, seed, fn, margin = 1) {
  if (size * view.k < 3) return;                          // too small to see
  for (let i = Math.floor(view.x0 / size) - margin; i <= view.x1 / size + margin; i++) fn(K.rng(1 + ((K.hash(i, 17, seed) * 4294967295) >>> 0)), i * size, i);
};
/** dense points along a Catmull-Rom spline */
K.sample = function (pts, closed = false, n = 8) {
  const out = [], N = pts.length, g = (i) => (closed ? pts[((i % N) + N) % N] : pts[K.clamp(i, 0, N - 1)]);
  for (let i = 0; i < (closed ? N : N - 1); i++) for (let j = 0; j < n; j++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), q = j / n;
    out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q * q + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * q * q * q)));
  }
  if (!closed) out.push(pts[N - 1].slice(0, 2));
  return out;
};
