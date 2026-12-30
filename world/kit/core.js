// core.js — seeded PRNG, colour maths, path builders. Everything deterministic.
// Everything in the kit hangs off one namespace object, K.
export const K = {};
globalThis.K = K;                      // for the browser console only; art code imports it

// ---------- Path2D that knows its own bounds ----------
// Every path built anywhere in the kit or in a set records a conservative bounding box (path.bb, local units).
// Painter.fill uses it to skip shapes that are off screen and to drop texture on shapes a few pixels big.
const NativePath = globalThis.Path2D;
class BoundedPath extends NativePath {
  constructor(p) { super(p); this.bb = p && p.bb ? p.bb.slice() : [Infinity, Infinity, -Infinity, -Infinity]; this.open = !!(p && !p.bb); }
  _p(x, y, r = 0) { const b = this.bb, q = x + y + r; if (q !== q) throw new Error(`a shape has a coordinate that is not a number (x ${x}, y ${y}${r ? ', r ' + r : ''})`); if (x - r < b[0]) b[0] = x - r; if (y - r < b[1]) b[1] = y - r; if (x + r > b[2]) b[2] = x + r; if (y + r > b[3]) b[3] = y + r; }
  moveTo(x, y) { this._p(x, y); super.moveTo(x, y); }
  lineTo(x, y) { this._p(x, y); super.lineTo(x, y); }
  quadraticCurveTo(a, b, x, y) { this._p(a, b); this._p(x, y); super.quadraticCurveTo(a, b, x, y); }
  bezierCurveTo(a, b, c, d, x, y) { this._p(a, b); this._p(c, d); this._p(x, y); super.bezierCurveTo(a, b, c, d, x, y); }
  arc(x, y, r, ...o) { this._p(x, y, Math.abs(r)); super.arc(x, y, r, ...o); }
  arcTo(a, b, c, d, r) { this._p(a, b, r); this._p(c, d); super.arcTo(a, b, c, d, r); }
  ellipse(x, y, rx, ry, ...o) { this._p(x, y, Math.max(Math.abs(rx), Math.abs(ry))); super.ellipse(x, y, rx, ry, ...o); }
  rect(x, y, w, h) { this._p(x, y); this._p(x + w, y + h); super.rect(x, y, w, h); }
  roundRect(x, y, w, h, r) { this._p(x, y); this._p(x + w, y + h); super.roundRect(x, y, w, h, r); }
  addPath(p, m) {
    if (!p.bb || p.open) this.open = true;            // unknown bounds: never culled
    else if (p.bb[0] <= p.bb[2]) {
      if (m) for (const [x, y] of [[0, 1], [2, 1], [2, 3], [0, 3]]) this._p(m.a * p.bb[x] + m.c * p.bb[y] + m.e, m.b * p.bb[x] + m.d * p.bb[y] + m.f);
      else { this._p(p.bb[0], p.bb[1]); this._p(p.bb[2], p.bb[3]); }
    }
    m ? super.addPath(p, m) : super.addPath(p);
  }
}
if (!NativePath.prototype._p) globalThis.Path2D = BoundedPath;

// ---------- PRNG ----------
K.rng = function (seed) {
  let a = (seed >>> 0) || 1;
  const f = function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * f());
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.sign = () => (f() < 0.5 ? -1 : 1);
  return f;
};
// string / number → stable 32-bit seed
K.seedOf = function (v) {
  const s = String(v);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

// ---------- maths ----------
K.clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
K.lerp = (a, b, t) => a + (b - a) * t;
K.smooth = (a, b, v) => { const t = K.clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
K.ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
K.rad = (d) => (d * Math.PI) / 180;

// ---------- colour ----------
const cache = {};
K.rgb = function (c) {
  if (Array.isArray(c)) return c;
  let v = cache[c];
  if (!v) {
    const h = c.replace('#', '');
    v = cache[c] = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  return v;
};
const hx = (n) => { const s = Math.round(K.clamp(n, 0, 255)).toString(16); return s.length < 2 ? '0' + s : s; };
K.hex = (r, g2, b) => '#' + hx(r) + hx(g2) + hx(b);
K.mix = function (a, b, t) {
  const A = K.rgb(a), B = K.rgb(b);
  return K.hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
};
K.rgba = function (c, a) { const A = K.rgb(c); return `rgba(${A[0]},${A[1]},${A[2]},${a})`; };
K.light = (c, t) => K.mix(c, '#FFF6DC', t);            // warm light
K.dark = (c, t) => {                                     // cool, slightly purple shadow (gouache-like)
  const A = K.rgb(c);
  return K.mix(c, K.hex(A[0] * 0.42, A[1] * 0.36, A[2] * 0.52), t);
};

// ---------- paths ----------
// Catmull-Rom spline through points → Path2D. tension 1 = standard.
// closed point lists are re-ordered clockwise (positive shoelace in y-down space, same as arc/rect/ellipse)
// so sub-paths added into one Path2D always union under the nonzero rule instead of punching holes
K.orient = function (pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  return a < 0 ? pts.slice().reverse() : pts;
};
K.spline = function (pts, closed = true, tension = 1, path) {
  const p = path || new Path2D();
  if (closed) pts = K.orient(pts);
  const n = pts.length;
  if (n < 2) return p;
  const get = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  p.moveTo(pts[0][0], pts[0][1]);
  const m = closed ? n : n - 1;
  const k = tension / 6;
  for (let i = 0; i < m; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    p.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k,
      p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k,
      p2[0], p2[1]);
  }
  if (closed) p.closePath();
  return p;
};
// append spline through pts to an existing path, continuing from the current point with lineTo
K.splineTo = function (path, pts, tension = 1) {
  const n = pts.length;
  const get = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  path.lineTo(pts[0][0], pts[0][1]);
  const k = tension / 6;
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    path.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k,
      p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k,
      p2[0], p2[1]);
  }
  return path;
};
// polygon with softly rounded corners (hand-cut paper feel). r may be a number or per-point array.
K.roundPoly = function (pts, r = 2, path) {
  const p = path || new Path2D();
  const n = pts.length;
  {
    let a = 0;
    for (let i = 0; i < n; i++) { const u = pts[i], v = pts[(i + 1) % n]; a += u[0] * v[1] - v[0] * u[1]; }
    if (a < 0) { pts = pts.slice().reverse(); if (Array.isArray(r)) r = r.slice().reverse(); }
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s = mid(pts[n - 1], pts[0]);
  p.moveTo(s[0], s[1]);
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const m = mid(a, b);
    const rr = Array.isArray(r) ? r[i] : r;
    p.arcTo(a[0], a[1], m[0], m[1], rr);
    p.lineTo(m[0], m[1]);
  }
  p.closePath();
  return p;
};
// jitter points (organic wobble)
K.wob = function (pts, amt, seed) {
  const r = K.rng(seed);
  return pts.map((p) => [p[0] + (r() - 0.5) * 2 * amt, p[1] + (r() - 0.5) * 2 * amt]);
};
// ellipse-ish blob with irregular radius
K.blobPts = function (cx, cy, rx, ry, n, irr, seed, rot = 0) {
  const r = K.rng(seed);
  const out = [];
  const ph = r() * 6.28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 2 * irr + Math.sin(a * 2 + ph) * irr * 0.5;
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    out.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return out;
};
K.blob = (cx, cy, rx, ry, n, irr, seed, rot) => K.spline(K.blobPts(cx, cy, rx, ry, n, irr, seed, rot), true);

// tapered capsule between two points (limb segment) appended as a closed subpath
K.capsule = function (path, x0, y0, r0, x1, y1, r1) {
  const dx = x1 - x0, dy = y1 - y0;
  const d = Math.hypot(dx, dy) || 1e-6;
  const a = Math.atan2(dy, dx);
  const b = Math.asin(K.clamp((r0 - r1) / d, -1, 1));
  const a0 = a + Math.PI / 2 + b, a1 = a - Math.PI / 2 - b;
  path.moveTo(x0 + Math.cos(a0) * r0, y0 + Math.sin(a0) * r0);
  path.arc(x0, y0, r0, a0, a1, false);
  path.arc(x1, y1, r1, a1, a0, false);
  path.closePath();
  return path;
};
// tapered stroke (brush stroke) along a polyline: width w(t) = wMax * sin(pi t)^p
K.taper = function (pts, wMax, pow = 0.7, w0 = 0) {
  const n = pts.length;
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1;
    const t = i / (n - 1);
    const w = w0 + (wMax - w0) * Math.pow(Math.sin(Math.PI * t), pow);
    L.push([pts[i][0] - (dy / d) * w / 2, pts[i][1] + (dx / d) * w / 2]);
    R.push([pts[i][0] + (dy / d) * w / 2, pts[i][1] - (dx / d) * w / 2]);
  }
  return K.spline(L.concat(R.reverse()), true, 1);
};
// sample a quadratic curve to points
K.quadPts = function (a, c, b, n = 8) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
  }
  return out;
};

// ---------- value noise ----------
const nh = (i, j, seed) => {                             // lattice hash → 0..1
  let h = Math.imul(i | 0, 374761393) ^ Math.imul(j | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
K.hash = nh;
// smooth deterministic noise in 0..1; one lattice cell per unit of x (and y)
K.noise1 = (x, seed = 0) => { const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t); return K.lerp(nh(i, 0, seed), nh(i + 1, 0, seed), u); };
K.noise2 = (x, y, seed = 0) => {
  const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return K.lerp(K.lerp(nh(i, j, seed), nh(i + 1, j, seed), u), K.lerp(nh(i, j + 1, seed), nh(i + 1, j + 1, seed), u), v);
};
