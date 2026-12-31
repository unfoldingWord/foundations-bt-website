// people_crowd.js — cheap crowds. One row of silhouettes is ONE painted shape, so dozens of people cost about as much as a hill.
import { K } from './core.js';

const TAU = Math.PI * 2;
const circ = (p, x, y, r) => { p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU); p.closePath(); };
const limb = (p, a, b, ra, rb) => K.capsule(p, a[0], a[1], ra, b[0], b[1], rb);

// add one silhouette to path p; ground point (x, y), adult height h. seed chooses the look. o: raise 0..1 chance of raised arms, t, legs, age
K.silhouette = function (p, x, y, h, seed, o = {}) {
  const H = (i) => K.hash(i, seed, 41), kid = o.age ? o.age === 'child' : H(1) < (o.kids == null ? 0.08 : o.kids), s = (h / 200) * (kid ? 0.62 : 0.88 + 0.2 * H(2)), d = H(3) < 0.5 ? -1 : 1, kind = Math.floor(H(4) * 7), fem = kind === 2 || kind === 3 || kind === 4;
  const t = o.t || 0, ph = H(5), per = 1.5 + 0.9 * H(6), sw = K.sway(t, per, 1, ph), up = Math.abs(K.sway(t, per * 2, 1, ph)), jump = o.jump ? up * 3 : 0;
  const X = (u) => x + (u * d + sw * 1.2) * s, Y = (v) => y + (v - jump) * s, hk = kid ? 1.28 : 1;
  const w = (fem ? 20 : 24.5) * (0.92 + 0.2 * H(7)), sy = -150, hy = -86, add = (pts, k = 0.8) => K.spline(pts.map(([u, v]) => [X(u), Y(v)]), true, k, p);
  // body down to the ground: skirt, or trousers with a gap
  if (fem || o.legs === false) add([[-7, sy - 3], [7, sy - 3], [w * 0.92, sy + 5], [w, sy + 16], [w * 0.8, hy - 6], [w * 0.95, -50], [w * 1.1, -4], [0, -2], [-w * 1.1, -4], [-w * 0.95, -50], [-w * 0.8, hy - 6], [-w, sy + 16], [-w * 0.92, sy + 5]]);
  else { add([[-7, sy - 3], [7, sy - 3], [w * 0.92, sy + 5], [w, sy + 16], [w * 0.9, hy], [w * 0.92, hy + 14], [-w * 0.92, hy + 14], [-w * 0.9, hy], [-w, sy + 16], [-w * 0.92, sy + 5]]); for (const q of [-1, 1]) K.roundPoly([[X(q * 9 - 9), Y(hy + 4)], [X(q * 9 + 9), Y(hy + 4)], [X(q * 10 + 7.5), Y(-3)], [X(q * 10 + 12), Y(0)], [X(q * 10 - 7), Y(0)]], 1.5 * s, p); }
  limb(p, [X(0), Y(sy + 4)], [X(1), Y(sy - 16)], 7.4 * s, 6.6 * s);
  // head and hair
  const cx = 2.5, cy = sy - 32 * (kid ? 1.12 : 1), a = 13 * hk, b = 17.5 * (kid ? 1.15 : 1), E = (ex, ey, rx, ry) => { p.moveTo(X(ex) + rx * s, Y(ey)); p.ellipse(X(ex), Y(ey), rx * s, ry * s, 0, 0, TAU); p.closePath(); };
  E(cx, cy, a, b);
  if (kind === 0) add([[cx - a * 1.1, cy + 2], [cx - a * 1.05, cy - b * 0.8], [cx, cy - b * 1.22], [cx + a, cy - b * 0.95], [cx + a * 0.9, cy - b * 0.4]]);                // short
  else if (kind === 1 || kind === 5) for (let i = 0; i < 9; i++) { const q = Math.PI * (0.95 + i * 0.135); circ(p, X(cx - 1 + Math.cos(q) * a * 0.95), Y(cy - 4 + Math.sin(q) * b * 0.92), 4.6 * s * hk); }   // curls
  else if (kind === 2) add([[cx, cy - b * 1.15], [cx + a * 0.9, cy - b * 0.7], [cx + a * 0.6, cy + 6], [cx - 2, cy + 40], [cx - a * 1.5, cy + 46], [cx - a * 1.45, cy], [cx - a * 0.9, cy - b * 0.9]]);          // long
  else if (kind === 3) add([[cx, cy - b * 1.24], [cx + a * 1.05, cy - b * 0.6], [cx + a * 0.9, cy + b], [cx + 15, sy + 4], [cx - 17, sy + 6], [cx - a * 1.35, cy + 8], [cx - a * 1.15, cy - b * 0.7]]);         // scarf
  else if (kind === 4) circ(p, X(cx - 5), Y(cy - b * 1.12), 7 * s);                                                                                                       // bun
  else if (kind === 6) K.roundPoly([[X(cx - a * 1.02), Y(cy - 5)], [X(cx + a * 1.02), Y(cy - 7)], [X(cx + a * 0.9), Y(cy - b * 1.3)], [X(cx - a * 0.9), Y(cy - b * 1.3)]], 4 * s, p);                          // cap
  // arms
  const al = kid ? 0.84 : 1, raise = o.raise == null ? 0.5 : o.raise, q0 = H(8), both = q0 < raise * 0.6, one = !both && q0 < raise;
  for (const side of [-1, 1]) {
    const S = [side * (w - 5), sy + 11], lift = both || (one && side === 1);
    if (!lift) { limb(p, [X(S[0]), Y(S[1])], [X(side * (w + 2)), Y(sy + 46)], 8 * s, 6.5 * s); limb(p, [X(side * (w + 2)), Y(sy + 46)], [X(side * (w + 1)), Y(hy + 8)], 6 * s, 4.6 * s); continue; }
    const a1 = K.rad(128 + 34 * H(9 + side) + 7 * sw * side), a2 = K.rad(152 + 30 * H(12 + side) + 12 * sw), L1 = 35 * al, L2 = 33 * al;
    const e = [S[0] + side * Math.sin(a1) * L1, S[1] + Math.cos(a1) * L1], W = [e[0] + side * Math.sin(a2) * L2, e[1] + Math.cos(a2) * L2], f = [W[0] + side * Math.sin(a2) * 13, W[1] + Math.cos(a2) * 13];
    limb(p, [X(S[0]), Y(S[1])], [X(e[0]), Y(e[1])], 8.2 * s, 6.6 * s); limb(p, [X(e[0]), Y(e[1])], [X(W[0]), Y(W[1])], 6.4 * s, 4.4 * s);
    const n = [Math.cos(a2) * side, -Math.sin(a2)], v = [Math.sin(a2) * side, Math.cos(a2)], q = (k, l) => [X(W[0] + n[0] * k + v[0] * l), Y(W[1] + n[1] * k + v[1] * l)], th = H(15 + side) < 0.8 ? -side : side;
    // a hand: palm, two finger groups with a notch between them, a thumb apart
    limb(p, q(0, 0), q(0, 5), 4.4 * s, 5 * s);
    limb(p, q(th * -2.6, 6), q(th * -4.6, 15.5), 2.5 * s, 1.9 * s); limb(p, q(th * 1.8, 6), q(th * 1.9, 17), 2.6 * s, 2 * s);
    limb(p, q(th * 3, 2), q(th * 8.6, 9), 2.2 * s, 1.6 * s);
  }
  return p;
};

// K.crowd(ctx, P, o): rows of silhouettes from back to front.
// For people up to about 200 px tall on screen; nearer than that use K.person with { flat: colour }.
// o: x0 x1 y (number or x => y, ground of the FRONT row) h rows rowDy rowScale gap holes (0.12 = one place in eight is empty) color (back) color2 (front) colors raise t jump legs kids seed keep
K.crowd = function (ctx, P, o) {
  const rows = o.rows || 3, seed = o.seed || 1, h = o.h || 100, gap = (o.gap || 0.27) * h, y = typeof o.y === 'function' ? o.y : () => o.y;
  const c0 = o.color || '#9E5670', c1 = o.color2 || K.dark(c0, 0.35), px = P.px(ctx) * h;
  const run = () => {
    for (let r = 0; r < rows; r++) {
      const u = rows === 1 ? 1 : r / (rows - 1), k = 1 - (1 - u) * (o.rowScale == null ? 0.14 : o.rowScale), dy = -(rows - 1 - r) * (o.rowDy == null ? 0.16 : o.rowDy) * h, base = K.mix(c0, c1, u), paths = new Map(), n = Math.ceil((o.x1 - o.x0) / gap);
      for (let i = 0; i < n; i++) {
        const sd = seed * 131 + r * 977 + i, x = o.x0 + (i + 0.5 + (r % 2) * 0.5 + (K.hash(i, r, seed) - 0.5) * 0.95) * gap; if (x > o.x1 || K.hash(i, r, seed + 11) < (o.holes == null ? 0.12 : o.holes)) continue;
        const c = P.cull, m = ctx.getTransform(), X = m.a * x + m.c * y(x) + m.e; if (X < c[0] - px || X > c[2] + px) continue;
        const col = o.colors && K.hash(i, sd, 8) < (o.colorShare == null ? 0.25 : o.colorShare) ? K.mix(o.colors[Math.floor(K.hash(i, sd, 9) * o.colors.length)], base, 0.35 + 0.3 * (1 - u)) : base;
        let p = paths.get(col); if (!p) paths.set(col, (p = new Path2D()));
        K.silhouette(p, x, y(x) + dy + (K.hash(i, r, seed + 5) - 0.5) * 0.09 * h, h * k, sd, o);
      }
      for (const [col, p] of paths) P.fill(ctx, p, col, { mottle: 0.4, grain: 0.9, inner: (c) => { const yy = y((o.x0 + o.x1) / 2) + dy; P.wash(c, 0, yy - h * 0.75, 0, yy, K.dark(col, 0.5), 0, 0.45); } });
    }
  };
  if (o.keep) K.keep(o.keep, run); else run();
};

// K.gathering(ctx, P, o): the same scatter with real, simple people from K.extra. For small sizes (under about 90 px) or short rows.
// o: x0 x1 y h rows rowDy gap groups ['tano', …] poses ['listen', …] seed t dir face (x the people look at) shadow
K.gathering = function (ctx, P, o) {
  const rows = o.rows || 2, seed = o.seed || 1, h = o.h || 100, gap = (o.gap || 0.34) * h, groups = o.groups || ['tano'], poses = o.poses || ['listen', 'rest', 'clasp', 'cross', 'talk'], y = typeof o.y === 'function' ? o.y : () => o.y;
  for (let r = 0; r < rows; r++) {
    const k = 1 - (rows - 1 - r) * 0.05, dy = -(rows - 1 - r) * (o.rowDy == null ? 0.17 : o.rowDy) * h, n = Math.floor((o.x1 - o.x0) / gap);
    for (let i = 0; i < n; i++) {
      const sd = seed * 211 + r * 57 + i * 13, H = (j) => K.hash(i, sd, j), x = o.x0 + (i + 0.5 + (r % 2) * 0.5 + (H(1) - 0.5) * 0.4) * gap; if (x > o.x1) continue;
      const act = poses[Math.floor(H(2) * poses.length)], pose = typeof act === 'function' ? act(o.t || 0, H(3), sd) : act, dir = o.dir || (o.face != null ? (o.face > x ? 1 : -1) : H(4) < 0.5 ? -1 : 1);
      K.person(ctx, P, x, y(x) + dy + (H(5) - 0.5) * 0.04 * h, h * k, K.extra(groups[Math.floor(H(6) * groups.length)], sd, Object.assign({ pose, dir, t: o.t, shadow: o.shadow }, o.view ? { view: o.view } : H(7) < 0.4 ? { view: 'side' } : {}, o.person)));
    }
  }
};
