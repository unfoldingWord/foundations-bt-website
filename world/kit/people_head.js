// people_head.js — heads that turn. yaw 0 = facing the viewer, 45 = three-quarter, 90 = profile, 135 = away, 180 = back of the head.
// Everything is keyed at those five angles and interpolated, so a head can turn while film time runs.
// Head space: centre (0,0), x in half-widths (a), y in half-heights (b), facing +x.
import { K } from './core.js';

const KEYS = [0, 45, 90, 135, 180];
const seg = (yaw) => { const i = Math.min(3, Math.floor(yaw / 45)); return [i, yaw / 45 - i]; };
const num = (yaw, k) => { const [i, t] = seg(yaw); return K.lerp(k[i], k[i + 1], t); };
const list = (yaw, k) => { const [i, t] = seg(yaw); return k[i].map((p, j) => [K.lerp(p[0], k[i + 1][j][0], t), K.lerp(p[1], k[i + 1][j][1], t)]); };
const mirror = (R) => R.slice().reverse().map(([x, y]) => [-x, y]);

// skull and face outline: top, 7 points down the right side, chin, 7 points up the left side
const f0 = [[0.5, -0.91], [0.86, -0.6], [0.95, -0.2], [0.94, 0.1], [0.9, 0.42], [0.75, 0.76], [0.42, 0.98]], f4 = [[0.5, -0.92], [0.88, -0.6], [0.98, -0.2], [0.95, 0.1], [0.86, 0.42], [0.66, 0.7], [0.38, 0.88]];
const OUT = [
  [[0, -1], ...f0, [0, 1.04], ...mirror(f0)],
  [[-0.06, -1], [0.46, -0.92], [0.82, -0.62], [0.91, -0.24], [0.87, 0.06], [0.88, 0.36], [0.8, 0.7], [0.56, 0.96], [0.24, 1.04], [-0.18, 0.93], [-0.58, 0.68], [-0.86, 0.34], [-1, 0.04], [-1.08, -0.24], [-1, -0.62], [-0.62, -0.92]],
  [[-0.14, -1], [0.42, -0.92], [0.76, -0.64], [0.85, -0.26], [0.8, 0.04], [0.8, 0.34], [0.82, 0.66], [0.74, 0.95], [0.44, 1.04], [0.02, 0.92], [-0.34, 0.72], [-0.56, 0.48], [-0.92, 0.26], [-1.16, -0.1], [-1.13, -0.56], [-0.76, -0.92]],
  [[-0.06, -1], [0.5, -0.92], [0.9, -0.62], [1, -0.2], [0.92, 0.1], [0.92, 0.36], [0.86, 0.64], [0.6, 0.9], [0.06, 0.95], [-0.4, 0.84], [-0.72, 0.62], [-0.9, 0.3], [-1, 0.04], [-1.06, -0.24], [-0.98, -0.62], [-0.6, -0.92]],
  [[0, -1], ...f4, [0, 0.94], ...mirror(f4)],
];
const AZ = [0, 28, 88, 150, 180];                          // how far round the surface of the head has really turned at each key
const RAD = Math.PI / 180;

// interpolate y = f(phi) through [[phi, y], ...], phi 0 (nose) .. 180 (back of the head)
const curve = (tab, phi) => { phi = Math.abs(((phi + 540) % 360) - 180); for (let i = 1; i < tab.length; i++) if (phi <= tab[i][0]) { const a = tab[i - 1], b = tab[i], t = (phi - a[0]) / (b[0] - a[0]); return K.lerp(a[1], b[1], t * t * (3 - 2 * t)); } return tab[tab.length - 1][1]; };
const HAIRLINE = {
  short: [[0, -0.62], [22, -0.64], [44, -0.52], [58, -0.32], [68, -0.16], [80, 0.16], [87, 0.1], [92, -0.12], [104, 0.1], [118, 0.34], [140, 0.44], [180, 0.47]],
  receding: [[0, -0.74], [16, -0.72], [34, -0.86], [50, -0.64], [62, -0.3], [72, -0.14], [80, 0.16], [87, 0.1], [92, -0.12], [104, 0.1], [118, 0.34], [140, 0.44], [180, 0.47]],
  soft: [[0, -0.66], [26, -0.62], [46, -0.44], [62, -0.18], [74, 0.0], [84, -0.02], [92, -0.12], [104, 0.12], [122, 0.5], [180, 0.7]],
  parted: [[0, -0.78], [18, -0.72], [38, -0.5], [54, -0.2], [66, 0.12], [74, 0.4], [90, 0.8], [180, 0.9]],
  fringe: [[0, -1], [58, -0.98], [70, -0.36], [80, 0.12], [87, 0.1], [92, -0.1], [104, 0.1], [120, 0.36], [180, 0.46]],
};
// under a cap only a short fringe of hair shows
HAIRLINE.capped = HAIRLINE.short.map(([p, y]) => [p, p > 100 ? y * 0.62 : y]);
const BEARDLINE = [[0, 0.46], [13, 0.43], [28, 0.55], [44, 0.42], [60, 0.14], [72, -0.02], [84, -0.2]];
const BEARD = [
  [[0.96, -0.12], [0.98, 0.4], [0.86, 0.85], [0.48, 1.16], [0, 1.28], [-0.48, 1.16], [-0.86, 0.85], [-0.98, 0.4], [-0.96, -0.12]],
  [[0.9, 0.3], [0.95, 0.5], [0.92, 0.84], [0.68, 1.16], [0.3, 1.3], [-0.16, 1.14], [-0.58, 0.84], [-0.84, 0.4], [-0.9, -0.14]],
  [[0.84, 0.42], [0.96, 0.52], [1.0, 0.84], [0.96, 1.18], [0.66, 1.34], [0.3, 1.14], [0.02, 0.84], [-0.12, 0.4], [-0.16, -0.18]],
  [[0.92, 0.3], [1.02, 0.42], [1.04, 0.7], [0.98, 1.0], [0.7, 1.1], [0.5, 0.9], [0.5, 0.6], [0.6, 0.3], [0.66, -0.1]],
  [[0.5, 0.3], [0.5, 0.4], [0.45, 0.6], [0.4, 0.7], [0, 0.75], [-0.4, 0.7], [-0.45, 0.6], [-0.5, 0.4], [-0.5, 0.3]],
];
const HOOD = [
  [[0, -1.24], [0.74, -1.06], [1.16, -0.42], [1.2, 0.4], [1.1, 1.2], [0.6, 1.66], [0, 1.74], [-0.6, 1.66], [-1.1, 1.2], [-1.2, 0.4], [-1.16, -0.42], [-0.74, -1.06]],
  [[-0.1, -1.24], [0.58, -1.12], [0.98, -0.68], [1.06, 0.02], [1.0, 0.8], [0.72, 1.5], [0.1, 1.72], [-0.7, 1.7], [-1.24, 1.2], [-1.36, 0.3], [-1.28, -0.5], [-0.8, -1.08]],
  [[-0.2, -1.24], [0.34, -1.14], [0.66, -0.9], [0.56, -0.2], [0.44, 0.55], [0.44, 1.3], [0.1, 1.72], [-0.8, 1.74], [-1.36, 1.2], [-1.46, 0.2], [-1.34, -0.6], [-0.86, -1.1]],
  [[-0.04, -1.22], [0.66, -1.06], [1.02, -0.55], [1.04, 0.2], [1.02, 1.0], [0.96, 2.0], [0.1, 2.5], [-0.9, 2.4], [-1.3, 1.5], [-1.3, 0.3], [-1.16, -0.6], [-0.7, -1.06]],
  [[0, -1.22], [0.74, -1.04], [1.14, -0.45], [1.2, 0.4], [1.24, 1.4], [1.04, 2.5], [0, 2.8], [-1.04, 2.5], [-1.24, 1.4], [-1.2, 0.4], [-1.14, -0.45], [-0.74, -1.04]],
];
const OPENING = [
  [[0, -0.84], [0.6, -0.66], [0.82, -0.05], [0.74, 0.66], [0, 1.14], [-0.74, 0.66], [-0.82, -0.05], [-0.6, -0.66]],
  [[0.26, -0.88], [0.8, -0.78], [1.3, -0.1], [1.3, 0.7], [0.44, 1.14], [-0.18, 0.86], [-0.44, 0.08], [-0.26, -0.62]],
  [[0.52, -1.0], [1.6, -0.95], [1.7, 0], [1.7, 0.9], [0.8, 1.3], [0.34, 1.04], [0.2, 0.1], [0.24, -0.72]],
  [[1.2, -1.0], [1.8, -0.95], [1.9, 0], [1.9, 0.9], [1.5, 1.3], [1.1, 1.0], [1.02, 0.1], [1.06, -0.7]],
  [[1.6, -1], [2, -0.95], [2, 0], [2, 0.9], [1.9, 1.3], [1.6, 1], [1.6, 0.1], [1.6, -0.7]],
];
const GREY = '#8E8FB3';

// part 'behind' (before the body) or 'front' (after it). o: skin hair hairColor beard … (see people.js), E = expression, yaw 0..180, a, b
export function drawHead(pen, o, part) {
  const { ctx, P } = pen, { a, b, yaw, E, skin } = o, fine = pen.fine;
  const M = (x, y) => [x * a, y * b], MM = (l) => l.map((q) => M(q[0], q[1]));
  const hair = o.hairColor, hl = K.mix(hair, '#8674A8', o.hairColor === GREY || o.light ? 0 : 0.34), sdk = K.dark(skin, 0.34), sdk2 = K.dark(skin, 0.62), slt = K.light(skin, 0.15), red = K.mix(skin, '#D8503F', 0.5);
  const style = o.hair, fem = o.female, hood = o.headwear === 'scarf', wrap = o.headwear === 'wrap';
  const az = num(yaw, AZ);
  let op = list(yaw, OUT);
  { const j = o.jaw * (1 - Math.abs(yaw - 90) / 260); if (j !== 1) op = op.map(([x, y], i) => (y > 0.3 ? [x * K.lerp(1, j, (y - 0.3) / 0.7), y] : [x, y])); }
  const R = op.slice(0, 9), L = [op[0], ...op.slice(8).reverse()];
  const at = (S, y) => { for (let i = 1; i < S.length; i++) if (y <= S[i][1] || i === S.length - 1) { const p = S[i - 1], q = S[i]; return K.lerp(p[0], q[0], K.clamp((y - p[1]) / (q[1] - p[1] || 1))); } };
  const surf = (phi, y) => { const s = Math.sin((az + phi) * RAD), l = at(L, y), r = at(R, y); return (l + r) / 2 + ((r - l) / 2) * s; };   // point on the head, phi degrees from the nose
  const curls = (p, pts, r, gap, seed, grow = 0) => { let k = 0, carry = 0; for (let i = 1; i < pts.length; i++) { const A = pts[i - 1], B = pts[i], d = Math.hypot(B[0] - A[0], B[1] - A[1]); let s = carry; for (; s < d; s += gap) { const t = s / d, q = r * (0.8 + 0.4 * K.hash(k++, seed, 3)); const x = K.lerp(A[0], B[0], t), y = K.lerp(A[1], B[1], t) - grow; p.moveTo(x + q, y); p.arc(x, y, q, 0, 6.2832); p.closePath(); } carry = s - d; } };
  const strands = (c, seed, n, y0, y1, w = 0.7, al = 0.4) => { if (fine) for (let i = 0; i < n; i++) { const x = -1.1 + (2.2 * (i + 0.5)) / n + 0.1 * (K.hash(i, seed, 1) - 0.5); pen.line([M(x, y0), M(x * 1.04 - 0.04, (y0 + y1) / 2), M(x * 0.98 + 0.03, y1)], hl, w, al); } };
  const V = (i) => K.hash(i, o.seed || 0, 91), pale = hair === GREY || o.light;      // V: small differences between faces
  const curlMarks = (c, seed, n, x0, y0, x1, y1, r, col = hl, al = 0.6) => { if (!fine) return; ctx.save(); ctx.strokeStyle = K.rgba(col, al); ctx.lineWidth = 0.75; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const m = M(K.lerp(x0, x1, K.hash(i, seed, 5)), K.lerp(y0, y1, K.hash(i, seed, 6))), s = K.hash(i, seed, 7) * 3; ctx.beginPath(); ctx.arc(m[0], m[1], r * a, 3.4 + s * 0.3, 5.4 + s * 0.3); ctx.stroke(); } ctx.restore(); };

  // ----- long hair hanging behind the shoulders (over the back when the head faces away) -----
  const hang = () => {
    const xl = num(yaw, [-1.12, -1.26, -1.36, -1.22, -1.12]), xr = num(yaw, [1.12, style === 'long' ? 0.8 : 1.0, -0.1, 0.78, 1.12]), len = o.hairLen;
    if (style === 'long') {
      const p = K.spline([M(xl * 0.72, -0.98), M((xl + xr) / 2, -1.06), M(xr * 0.72 + (xl * 0.1), -0.8), M(xr, 0.1), M(xr * 1.02, 1.2), M(xr * 0.96, len - 0.25), M((xl + xr) / 2, len), M(xl * 1.0, len - 0.1), M(xl * 1.12, 1.4), M(xl, 0.2), M(xl * 0.98, -0.4)], true, 0.9);
      pen.fill(p, hair, { mottle: 0.3, grain: 0.9, inner: (c) => { P.wash(c, 0, b, 0, b * len, K.dark(hair, 0.5), 0, 0.5); strands(c, 3, 6, -0.4, len - 0.1, 0.8, 0.36); if (o.streak && yaw < 125) { const sx = num(yaw, [-0.86, -0.8, -0.26, -0.5, 0]), q = MM([[sx + 0.06, -0.12], [sx - 0.04, 0.3], [sx - 0.02, 0.9], [sx - 0.06, 1.6], [sx - 0.02, len - 0.5], [sx + 0.12, len + 0.05]]); pen.shape(K.taper(q, 0.27 * a, 0.3, 0.16 * a), GREY, 0.95); pen.line(q.map(([x, y]) => [x + 0.06 * a, y]), K.light(GREY, 0.4), 0.7, 0.4); } } });
    } else {
      const p = K.spline([M(xl * 0.7, -0.9), M((xl + xr) / 2, -1), M(xr * 0.8, -0.6), M(xr * 1.02, 0.4), M(xr * 1.08, 1.2), M(xr * 0.9, len - 0.2), M((xl + xr) / 2, len - 0.05), M(xl * 0.98, len - 0.15), M(xl * 1.2, 1.3), M(xl * 1.04, 0.3)], true, 0.9);
      curls(p, MM([[xl * 0.98, -0.5], [xl * 1.12, 0.4], [xl * 1.22, 1.2], [xl * 1.04, len - 0.2], [(xl + xr) / 2, len], [xr * 0.92, len - 0.24], [xr * 1.1, 1.1], [xr * 1.04, 0.3]]), 0.24 * a, 0.36 * a, 5);
      pen.fill(p, hair, { mottle: 0.35, grain: 0.9, inner: (c) => { P.wash(c, 0, b * 0.6, 0, b * len, K.dark(hair, 0.5), 0, 0.5); curlMarks(c, 8, 20, xl * 1.1, -0.4, xr * 1.1, len, 0.26); } });
    }
  };
  const hangs = (style === 'long' || style === 'curlyLong') && !hood && !wrap, away = yaw > 72;
  if (part === 'behind') {
    if (hood && yaw <= 135) K.keep(o.clothKeep, () => pen.fill(K.spline(MM(list(yaw, HOOD)), true, 0.95), K.dark(o.headwearColor, 0.34), { mottle: 0.3, grain: 0.9 }));
    if (hangs && !away) hang();
    return;
  }

  const outline = K.spline(MM(op), true, 0.98);
  // ----- nose: a big soft wedge -----
  const t90 = Math.min(1, yaw / 90), nT = [num(yaw, [0, 0.72, fem ? 1.17 : 1.24, 0.98, 0.4]), 0.36], nR = [num(yaw, [0, 0.42, 0.83, 0.86, 0.3]), -0.2], nU = [num(yaw, [0.02, 0.46, 0.84, 0.8, 0.3]), 0.46], nW = [num(yaw, [-0.24, 0.2, 0.66, 0.7, 0.2]), 0.37];
  const ns = o.noseK; nT[0] += (ns - 1) * num(yaw, [0, 0.12, 0.34, 0.12, 0]);
  const nose = () => {
    const p = new Path2D(), wide = num(yaw, [0.24, 0.1, 0, 0, 0]);
    const A = M(nR[0] - 0.13, nR[1]), T = M(nT[0], nT[1]), U = M(nU[0], nU[1]), W = M(nW[0], nW[1]), r0 = M(nR[0], nR[1]);
    p.moveTo(A[0], A[1]); p.lineTo(r0[0], r0[1]);
    if (wide > 0.02) p.quadraticCurveTo(r0[0] + 0.05 * a, 0.1 * b, T[0] + wide * a * 0.7, T[1] - 0.08 * b); else p.quadraticCurveTo(r0[0] + (T[0] - r0[0]) * (fem ? 0.42 : 0.55), (fem ? 0.1 : 0.02) * b, T[0], T[1] - (fem ? 0.075 : 0.05) * b);
    p.quadraticCurveTo(T[0] + (wide + 0.05) * a, T[1] + 0.08 * b, U[0] + wide * a * 0.5, U[1]);
    p.quadraticCurveTo((U[0] + W[0]) / 2, U[1] + 0.03 * b, W[0], W[1]); p.quadraticCurveTo(W[0] - 0.02 * a, 0.14 * b, A[0], A[1]); p.closePath();
    const lit = K.mix(skin, slt, yaw > 100 ? 0 : 0.62);
    pen.shape(p, lit, 1, (c) => { P.wash(c, 0, 0.12 * b, 0, 0.48 * b, red, 0, 0.45); P.wash(c, 0, 0.34 * b, 0, 0.5 * b, sdk2, 0, 0.55); });
    if (fine && yaw < 110) { // the shaded side of the ridge and the wing of the nose
      pen.line([M(nR[0] - 0.13, nR[1]), M((nR[0] + nW[0]) / 2 - 0.07, 0.12), W], K.dark(skin, 0.5), 0.95, 0.75);
      pen.shape(K.taper([[W[0] + 0.01 * a, W[1] - 0.06 * b], [W[0] + 0.05 * a, U[1] + 0.01 * b], [U[0] - 0.02 * a, U[1] + 0.02 * b], [T[0] - 0.06 * a, T[1] + 0.07 * b]], 1.25, 0.5, 0.3), sdk2, 0.8);
    }
  };
  // a big moustache, short whiskers beside the ears, a bare chin
  const whiskers = (bc, dkB, ltB) => {
    const p = new Path2D(), m = num(yaw, [0, 0.44, 0.74, 0, 0]), w = num(yaw, [0.42, 0.4, 0.26, 0, 0]);
    for (const sg of yaw < 30 ? [-1, 1] : [-1]) { const q = [[92, -0.5], [70, -0.46], [71, -0.1], [70, 0.2], [68, 0.42], [76, 0.5], [88, 0.34], [96, 0]].map(([f, y]) => [surf(sg * f, y), y]); p.addPath(K.spline(MM(q), true, 0.85)); curls(p, MM(q.slice(2, 7)), 0.07 * a, 0.13 * a, 4); }
    const q = yaw > 66 ? [[m + w * 0.8, 0.47], [m + w * 0.95, 0.58], [m + w * 0.2, 0.62], [m - w * 0.7, 0.76], [m - w * 1.3, 0.8], [m - w * 1.05, 0.62], [m - w * 0.4, 0.48], [m + w * 0.2, 0.43]] : [[m, 0.45], [m + w * 0.45, 0.42], [m + w * 0.95, 0.53], [m + w * 1.22, 0.75], [m + w * 0.85, 0.72], [m + w * 0.4, 0.6], [m, 0.575], [m - w * 0.45, 0.61], [m - w * 0.95, 0.74], [m - w * 1.38, 0.78], [m - w * 1.08, 0.55], [m - w * 0.5, 0.42]];
    p.addPath(K.spline(MM(q), true, 0.95));
    pen.fill(p, bc, { mottle: 0.3, grain: 0.8, inner: (c) => { P.wash(c, 0, 0.5 * b, 0, 0.8 * b, dkB, 0, 0.42); P.wash(c, -1.05 * a, 0, -0.5 * a, 0, dkB, 0.4, 0); if (fine) for (const k of [-0.8, -0.35, 0.35, 0.8]) pen.line(MM([[m + k * w * 0.35, 0.47], [m + k * w * 0.9, 0.53], [m + k * w * 1.35, 0.68]]), dkB, 0.7, 0.4); } });
  };
  // ----- beard -----
  const bl = o.beard === 'long' ? 0.68 : o.beard === 'short' ? -0.3 : o.beard === 'full' ? 0.18 : 0;
  const beard = () => {
    if (!o.beard || yaw > 172) return;
    const bc = o.beardColor, paleB = bc === GREY || K.rgb(bc)[1] > 150, dkB = paleB ? K.mix(bc, '#5E5A8C', 0.5) : K.dark(bc, 0.6), ltB = paleB ? K.light(bc, 0.5) : hl;
    if (o.beard === 'moustache') { if (yaw < 100) whiskers(bc, dkB, ltB); return; }
    const low = list(yaw, BEARD).map(([x, y]) => [x * (y > 0.9 && o.beard === 'long' ? 0.92 : 1), y > 0.75 ? y + (y - 0.75) * bl : y]);
    const top = []; for (let phi = -84; phi <= 84; phi += 7) { const c = az + phi; if (c > -90 && c < 90) { const y = curve(BEARDLINE, phi); top.push([surf(phi, y), y]); } }
    let pts;
    if (yaw <= 100) { const e = top[top.length - 1]; low[0] = [Math.max(low[0][0], e[0]), Math.min(low[0][1], e[1])]; pts = [...top, ...low.slice(1, 8), low[8]]; if (yaw > 60) pts.pop(); } else pts = low;
    const p = new Path2D(); p.addPath(K.spline(MM(pts), true, 0.72));
    const rim = low.slice(yaw > 60 && yaw <= 100 ? 1 : 2, 7);
    if (o.beard === 'short' || o.curlyBeard) curls(p, MM(rim), 0.13 * a, 0.19 * a, 4);
    else for (let i = 1; i < rim.length; i++) for (const t of [0.15, 0.6]) {    // locks that break the edge
      const k = i * 2 + (t > 0.5 ? 1 : 0), x = K.lerp(rim[i - 1][0], rim[i][0], t), y = K.lerp(rim[i - 1][1], rim[i][1], t), l = 0.015 + 0.055 * K.hash(k, o.seed, 21), m = num(yaw, [0, 0.3, 0.66, 0.7, 0]), dx = (x - m) * 0.16;
      p.addPath(K.taper(MM([[x - dx * 1.2, y - 0.26], [x - dx * 0.2, y - 0.08], [x + dx + 0.03, y + l]]), 0.3 * a, 0.6, 0.15 * a));
    }
    if (yaw < 100) { const m = num(yaw, [0, 0.42, 0.74, 0, 0]), w = num(yaw, [0.42, 0.4, 0.2, 0, 0]); p.addPath(K.spline(MM([[m - w * 1.15, 0.62], [m - w * 0.6, 0.47], [m, 0.43], [m + w * 0.6, 0.47], [m + w * 0.95, 0.6], [m, 0.58]]), true, 0.9)); }   // moustache
    pen.fill(p, bc, { mottle: 0.35, grain: 0.9, inner: (c) => {
      const yb = 1.25 + Math.max(0, bl) * 0.6, x0 = num(yaw, [-0.85, -0.75, -0.1, 0.5, 0]), x1 = num(yaw, [0.85, 0.9, 0.98, 1, 0]);
      P.wash(c, 0, b * 0.55, 0, b * yb, dkB, 0, 0.5); P.wash(c, (x0 - 0.1) * a, 0, (x0 + 0.5) * a, 0, dkB, 0.4, 0); P.blob(c, K.lerp(x0, x1, 0.62) * a, 0.86 * b, 0.42 * a, 0.24 * b, ltB, paleB ? 0.5 : 0.42);
      if (!fine) return;
      if (o.curlyBeard || o.beard === 'short') { curlMarks(c, 5, 15, x0, 0.5, x1, yb, 0.15, dkB, 0.34); curlMarks(c, 6, 9, x0, 0.5, x1, yb, 0.14, ltB, 0.36); }
      else for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = K.lerp(x0, x1, u), y = 0.6 + 0.34 * K.hash(i, o.seed, 22), m = (x0 + x1) / 2; pen.shape(K.taper(MM([[x, y], [K.lerp(x, m, 0.08), y + 0.22], [K.lerp(x, m, 0.26) + 0.03, y + 0.42 + 0.2 * bl]]), 2.4, 0.9, 0.1), i % 3 ? dkB : ltB, i % 3 ? 0.34 : 0.2); }
    } });
  };

  if (yaw > 100) { nose(); beard(); }
  pen.fill(outline, skin, { mottle: 0.3, grain: 0.9, inner: (c) => {
    const m = num(yaw, [0, 0.4, 0.8, 1, 1]);
    P.blob(c, (m - 0.1) * a, -0.5 * b, a * 0.8, b * 0.45, slt, 0.45);
    P.wash(c, -1.1 * a, 0, -0.1 * a, 0, sdk, 0.5 * Math.min(1, yaw / 40), 0);
    P.wash(c, 0, 0.5 * b, 0, 1.08 * b, sdk, 0, 0.45);
    if (yaw < 125 && fine) { P.blob(c, (m - 0.44) * a, 0.36 * b, a * 0.36, b * 0.2, red, 0.42); P.blob(c, (m + 0.42) * a, 0.34 * b, a * 0.3, b * 0.18, red, 0.36); }
  } });

  // ----- hair on the skull -----
  const lineName = style === 'bald' ? null : style === 'fringe' ? 'fringe' : style === 'curlyLong' ? 'parted' : fem ? 'soft' : style === 'slick' ? 'receding' : (o.hairline || 'short');
  const capPath = () => {
    const tab = HAIRLINE[o.headwear === 'cap' && lineName === 'short' ? 'capped' : lineName], low = [], step = 6;
    for (let c = -90; c <= 90; c += step) { const phi = c - az, y = curve(tab, phi); low.push([surf(phi, y), y]); }
    const bulk = o.hairBulk, yr = low[low.length - 1][1], yl = low[0][1], top = [];
    const rs = R.slice(1).filter((q) => q[1] < yr - 0.05).reverse(), ls = L.slice(1).filter((q) => q[1] < yl - 0.05);
    const push = (x, y) => style === 'fringe' ? [x, y] : [x * (1 + bulk * 0.7) - bulk * 0.05, y < -0.2 ? -0.2 + (y + 0.2) * (1 + bulk) : y];
    for (const q of rs) top.push(push(q[0], q[1])); top.push(push(op[0][0], op[0][1])); for (const q of ls) top.push(push(q[0], q[1]));
    return { low, top, all: [...low, ...top] };
  };
  const drawCap = () => {
    if (!lineName) return;
    const C = capPath(), p = new Path2D(); p.addPath(K.spline(MM(C.all), true, 0.7));
    if (!hood && !wrap && !o.headwear) {
      if (style === 'curly') { curls(p, MM(C.top), 0.2 * a, 0.27 * a, o.seed); }
      else if (style === 'afro') { curls(p, MM(C.top.map(([x, y]) => [x * 1.12, y * 1.12])), 0.3 * a, 0.3 * a, o.seed); }
      else if (style === 'quiff') { const x = num(yaw, [0.1, 0.42, 0.6, 0.3, 0]); p.addPath(K.spline(MM([[x - 1.1, -1.0], [x - 0.75, -1.24], [x - 0.3, -1.2], [x - 0.05, -1.33], [x + 0.3, -1.24], [x + 0.46, -0.98], [x + 0.3, -0.66], [x - 0.5, -0.72]]), true, 0.9)); }
      else if (style === 'slick') {                          // combed back from high temples, small curls over the brow and in the neck
        curls(p, MM(C.top.filter((q) => q[0] > num(yaw, [-0.3, 0.1, 0.1, 2, 2]) && q[1] < -0.62)), 0.12 * a, 0.2 * a, o.seed);
        const nape = C.low.filter((q, i) => Math.abs(-90 + i * 6 - az) > 116).map(([x, y]) => [x, y + 0.02]), e = at(L, 0.3); if (yaw < 150) nape.push([e + 0.02, 0.16], [at(L, 0.42) - 0.02, 0.4], [at(L, 0.58) + 0.08, 0.58]); curls(p, MM(nape), 0.15 * a, 0.24 * a, o.seed + 1);
      } else if (style === 'crop') curls(p, MM(C.top.slice(1, -2)), 0.13 * a, 0.22 * a, o.seed);
    } else if (style === 'curly' && o.headwear === 'cap') curls(p, MM(C.top.filter((q) => q[1] > -0.35)), 0.2 * a, 0.27 * a, o.seed);
    if (style !== 'slick' && !fem && !hood && !wrap && yaw > 100) curls(p, MM(C.low.filter((q, i) => Math.abs(-90 + i * 6 - az) > 118)), 0.1 * a, 0.2 * a, 7);     // the edge in the neck is not a ruled line
    if (style === 'bun' && !o.headwear) { const q = M(num(yaw, [0, -0.62, -1.12, -0.5, 0]), num(yaw, [-1.22, -1.05, -0.72, -0.5, -0.35])); p.moveTo(q[0] + 0.5 * a, q[1]); p.arc(q[0], q[1], 0.5 * a, 0, 6.2832); p.closePath(); }
    if (style === 'puffs' && !o.headwear) for (const s of [-1, 1]) { const ph = (az + s * 100) * RAD, q = M(Math.sin(ph) * 1.08 - 0.04, -0.86), r = 0.5 * a; curls(p, K.blobPts(q[0], q[1], r * 0.72, r * 0.72, 9, 0, 1), r * 0.42, r * 0.5, 3 + s); p.moveTo(q[0] + r * 0.8, q[1]); p.arc(q[0], q[1], r * 0.8, 0, 6.2832); p.closePath(); }
    pen.fill(p, hair, { mottle: 0.32, grain: 0.9, inner: (c) => {
      P.blob(c, -0.2 * a, -0.95 * b, a * 0.8, b * 0.35, hl, 0.5);
      if (pale) { P.wash(c, 0, -0.5 * b, 0, 0.5 * b, '#7D7AA6', 0, 0.6); P.wash(c, -1.1 * a, 0, -0.5 * a, 0, '#7D7AA6', 0.45, 0); }
      if (style === 'curly' || style === 'afro' || style === 'puffs') curlMarks(c, o.seed, 13, -1, -1.15, 0.95, 0.2, 0.2);
      else if (style === 'slick') { if (fine) for (let i = 0; i < 6; i++) { const y = -1.0 + i * 0.13, x = num(yaw, [0.3, 0.6, 0.55, 0.2, 0]) - i * 0.1; pen.shape(K.taper(K.quadPts(M(x, y), M(x - 0.8, y - 0.16), M(x - 1.5, y + 0.5), 8), 2.2, 0.8, 0.2), i % 2 ? hl : K.dark(hair, 0.5), i % 2 ? 0.34 : 0.4); } }
      else if (fine) for (let i = 0; i < 5; i++) { const x = -0.8 + i * 0.36; pen.line([M(x * 0.6, -1.12), M(x, -0.84), M(x * 1.16 - 0.04, -0.4)], hl, 0.65, 0.42); }
      if (o.streak && yaw < 104) {                             // one band along the hairline, from the parting round the face to the ear; the hanging hair takes it on
        const T = HAIRLINE[lineName], q = [12, 2, -10, -24, -38, -52, -64, -76, -90, -104].map((f) => { const y = curve(T, f) - 0.075; return M(surf(f, y), y); }); q.push(M(num(yaw, [-0.95, -0.88, -0.24, -0.5, 0]), 0.2)); pen.shape(K.taper(q, 0.24 * a, 0.32, 0.1 * a), GREY, 0.97); }
    } });
  };
  const ear = () => {
    const s = az - 95, x = surf(-95, 0.12), vis = K.smooth(-86, -60, s);
    const one = (x0, w, sg) => { const p = new Path2D(); p.ellipse(x0 * a, 0.12 * b, w * a, 0.23 * b, -0.12 * sg, 0, 6.2832); pen.fill(p, K.mix(skin, red, 0.22), { mottle: 0.2, grain: 0.7, inner: (c) => { if (fine) pen.line([[x0 * a - 0.02 * a, 0.0], [(x0 - 0.08 * sg) * a, 0.1 * b], [(x0 + 0.01) * a, 0.24 * b]], sdk2, 0.75, 0.6); } }); };
    one(yaw < 100 ? x - 0.06 * (1 - vis) : x, K.lerp(0.18, 0.22, vis), 1);
    if (yaw < 24) one(0.98 - yaw * 0.004, 0.18 * (1 - yaw / 40), -1);
    if (yaw > 156) one(-0.98 + (180 - yaw) * 0.004, 0.18 * (1 - (180 - yaw) / 40), -1);
  };
  const covered = hood || style === 'curlyLong';
  if (style === 'bald') { if (fine && yaw < 130 && o.old) for (const [y, w] of [[-0.62, 0.36], [-0.52, 0.44], [-0.43, 0.38]]) { const m = num(yaw, [0, 0.42, 0.62, 0.9, 0]), q = num(yaw, [1, 0.9, 0.42, 0.1, 0]); pen.line([M(m - w * q, y + 0.02), M(m, y - 0.03), M(m + w * q * 0.8, y + 0.02)], sdk, 0.6, 0.6); } }
  else if (hood || wrap) { if (hood && yaw < 130) drawCap(); }
  else drawCap();
  if (!covered && !(wrap && yaw > 150)) ear();

  // ----- eyes and brows -----
  if (yaw < 118) {
    ctx.save(); if (yaw > 92) ctx.clip(outline);
    const fade = K.clamp((118 - yaw) / 14), blunt = K.clamp((yaw - 45) / 45), kid = o.kid ? 1.2 : 1;
    const eyes = [[num(yaw, [-0.42, 0.04, 0.5, 0.98, 1]), num(yaw, [0.42, 0.44, 0.34, 0, 0]), 1], [num(yaw, [0.42, 0.655, 0.86, 1, 1]), num(yaw, [0.42, 0.32, 0.02, 0, 0]), 0]];
    const eyeY = -0.02 * b, eyeK = kid > 1 ? 1 : 0.92 + 0.17 * V(1), arch = 0.35 + 0.95 * V(2), eh0 = 0.198 * b * kid * eyeK * (fem ? 1.04 : 1), hc = K.dark(hair, 0.2), browC = o.browColor;
    for (const [ex, ew0, near] of eyes) {
      const w = ew0 * a * (kid > 1 ? 1.08 : 0.95 + 0.09 * V(3)), cx = ex * a; if (w < 0.09 * a) continue;
      const open = E.open * (1 - (o.blink || 0)), eh = eh0;
      if (open < 0.24) {
        const k = E.smileEye > 0.5 ? -1 : 1, y0 = eyeY + (k < 0 ? eh * 0.32 : 0);
        pen.shape(K.taper([[cx - w / 2, y0], [cx, y0 + k * eh * 0.55], [cx + w / 2, y0 - 0.2]], 1.3, 0.45, 0.45), '#24121E', 0.92);
        if (fine && !fem === false) pen.line([[cx - w / 2, y0], [cx - w / 2 - 1.1, y0 - k * 0.2 + 0.7]], '#24121E', 0.6, 0.8);
      } else {
        const up = 1.04 * open, lo = K.lerp(0.72, 0.85, K.clamp(open - 0.7)), fr = blunt, p = new Path2D(), xl = cx - w / 2, xr = cx + w / 2;
        p.moveTo(xl, eyeY + eh * 0.16); p.quadraticCurveTo(cx - w * 0.06, eyeY - eh * up, xr, eyeY - eh * (0.04 + 0.5 * fr * open)); p.quadraticCurveTo(xr + w * 0.08 * fr, eyeY, xr - w * 0.03 * fr, eyeY + eh * 0.36 * fr); p.quadraticCurveTo(cx + w * 0.04, eyeY + eh * lo, xl, eyeY + eh * 0.16); p.closePath();
        pen.shape(p, '#FBF3E2', 1, (c) => {
          const ix = cx + (o.look * 0.2 + 0.06 * fr) * w, iy = eyeY - eh * 0.1 + E.lookY * eh * 0.24, r = eh * 0.52;
          c.fillStyle = '#4A2618'; c.beginPath(); c.arc(ix, iy, r, 0, 6.2832); c.fill();
          c.fillStyle = '#170C14'; c.beginPath(); c.arc(ix, iy, r * 0.62, 0, 6.2832); c.fill();
          if (fine) { c.fillStyle = 'rgba(255,248,232,0.9)'; c.beginPath(); c.arc(ix + r * 0.35, iy - r * 0.42, r * 0.24, 0, 6.2832); c.fill(); }
        });
        const lid = new Path2D(); lid.moveTo(xl - 0.4, eyeY + eh * 0.2); lid.quadraticCurveTo(cx - w * 0.06, eyeY - eh * (up + 0.12), xr + 0.2, eyeY - eh * (0.08 + 0.5 * fr * open)); pen.curve(lid, '#24121E', fem ? 1.05 : 0.85, 0.95);
        if (fine) { const u = new Path2D(); u.moveTo(xl + 0.4, eyeY + eh * 0.95); u.quadraticCurveTo(cx, eyeY + eh * 1.35, xr - 0.4, eyeY + eh * 0.85); pen.curve(u, sdk2, 0.5, o.old ? 0.6 : 0.25); }
        if (fine && fem) pen.line([[xl - 0.2, eyeY + eh * 0.12], [xl - 1.3, eyeY - eh * 0.2]], '#24121E', 0.7, 0.9);
      }
      const inner = near ? 1 : -1, bw = w * (fem ? 1.12 : 1.24), by = eyeY - eh * (fem ? 2.0 : 1.86) - E.brow * eh * 0.7 - (near ? E.asym * eh * 0.8 : 0), tl = E.tilt * eh * 0.62 * inner;
      { const px = -0.16 + 0.34 * V(4), A = [cx - bw * 0.5, by + 0.6 * arch + tl], C2 = [cx + bw * 0.5, by + 0.45 * arch - tl]; pen.shape(K.taper(K.quadPts(A, [cx + bw * px * (near ? -1 : 1), by - 2.1 * arch], C2, 8), (fem ? 1.6 : 2.35) * (0.88 + 0.26 * V(5)) * (o.browK || 1), 0.45, fem ? 0.6 : 0.9), browC, fade); }
    }
    ctx.restore();
    if (yaw <= 100) nose();
    beard0();
    ctx.save(); if (yaw > 92) { const cl = new Path2D(outline); if (o.beard && yaw <= 100) cl.rect(0.2 * a, 0.3 * b, 1.2 * a, 0.7 * b); ctx.clip(cl); }
    // ----- mouth -----
    const hairy = o.beard && o.beard !== 'moustache', mo = E.mo * (o.talk == null ? 1 : o.talk), mx = num(yaw, [0.0, 0.44, 0.7, 1, 1]) + E.mx * 0.14, hw = num(yaw, [0.32, 0.28, 0.17, 0, 0]) * (1 - 0.35 * E.round), my = 0.64, cu = E.curve;
    const xL = mx - hw, xR = mx + hw * (yaw > 45 ? 0.95 : 1), cm = mo > 0.1 ? 0.6 : 1, yL = my - 0.07 * cu * cm, yR = my - 0.08 * cu * cm;
    if (hairy && yaw < 100 && mo < 0.1) pen.shape(K.taper(MM([[xL + hw * 0.3, my + 0.05], [mx, my + 0.13], [xR - hw * 0.3, my + 0.04]]), 2.6, 0.5, 0.6), K.mix(skin, '#C86A62', 0.4), 0.95);
    if (mo > 0.1) {
      const d = 0.1 + 0.24 * mo, rr = E.round, p = K.spline(MM([[xL, yL + 0.02], [mx, my + 0.03 - 0.1 * rr], [xR, yR + 0.01], [xR - hw * 0.28, my + d * 0.8], [mx, my + d + 0.02], [xL + hw * 0.34, my + d * 0.76]]), true, 0.95);
      pen.shape(p, '#4A1420', 1, (c) => {
        if (rr < 0.5) { c.fillStyle = '#FBF3E2'; c.fill(K.spline(MM([[xL - 0.1, yL - 0.1], [xR + 0.1, yR - 0.1], [xR + 0.02, yR + 0.04], [mx, my + 0.085], [xL - 0.02, yL + 0.05]]), true, 0.6)); }
        c.fillStyle = '#D8606A'; c.beginPath(); c.ellipse(mx * a, (my + d + 0.04) * b, hw * 0.75 * a, 0.085 * b, 0, 0, 6.2832); c.fill();
      });
      if (fine && !hairy) pen.line([M(xL - 0.03, yL - 0.03), M(xL - 0.01, yL + 0.04)], sdk2, 0.7, 0.6);
    } else {
      if (!hairy) { pen.shape(K.spline(MM([[xL + hw * 0.3, my + 0.02], [mx, my + 0.05], [xR - hw * 0.2, my + 0.01], [mx + hw * 0.2, my + (fem ? 0.15 : 0.12)], [mx - hw * 0.2, my + (fem ? 0.15 : 0.12)]]), true, 0.9), K.mix(skin, fem ? '#C24A58' : '#B0504A', fem ? 0.5 : 0.3), 0.9); }
      pen.shape(K.taper(MM([[xL, yL], [mx - hw * 0.3, my + 0.035 * cu + 0.01], [mx + hw * 0.4, my + 0.035 * cu + 0.01], [xR, yR]]), 1.3, 0.35, 0.55), '#3A1220', 0.95);
      if (fine && cu > 0.8) pen.line([M(xL - 0.05, yL - 0.045), M(xL - 0.01, yL + 0.03)], sdk2, 0.7, 0.55);
    }
    if (o.old && fine) { const m = num(yaw, [-0.42, 0.04, 0.48, 1, 1]), w = num(yaw, [0.42, 0.42, 0.34, 0, 0]); pen.line([M(m - w * 0.75, 0.0), M(m - w * 0.98, 0.07)], sdk2, 0.55, 0.6); pen.line([M(m - w * 0.75, 0.07), M(m - w * 0.95, 0.15)], sdk2, 0.55, 0.5); if (!hairy) pen.line([M(nW[0] - 0.05, 0.4), M(xL - 0.1, 0.56), M(xL - 0.08, 0.68)], sdk2, 0.6, 0.5); }
    if (o.glasses && yaw < 112) {
      const gc = '#F3E6C4', near = [eyes[0][0] + num(yaw, [-0.06, -0.1, 0.03, 0, 0])], far = [eyes[1][0] + num(yaw, [-0.04, 0.09, 0, 0, 0])], ry = 0.315 * b, rN = Math.max(a * num(yaw, [0.37, 0.45, 0.26, 0.05, 0]), 0.6), rF = a * num(yaw, [0.37, 0.25, 0.06, 0, 0]);
      const g = new Path2D(); g.ellipse(near[0] * a + 0.05 * a, eyeY, rN, ry, 0, 0, 6.2832); if (yaw < 78) { g.moveTo(far[0] * a + 0.06 * a + rF, eyeY); g.ellipse(far[0] * a + 0.06 * a, eyeY, rF, ry, 0, 0, 6.2832); }
      ctx.save(); ctx.fillStyle = 'rgba(226,246,244,0.2)'; if (!pen.flat) ctx.fill(g); ctx.restore(); pen.curve(g, gc, 0.42, 0.95);
      pen.line([[near[0] * a + 0.05 * a - rN, eyeY], M(surf(-92, 0), 0.0)], gc, 0.42, 0.85); if (yaw < 78) pen.line([[near[0] * a + 0.05 * a + rN, eyeY - 0.5], [far[0] * a + 0.06 * a - rF, eyeY - 0.5]], gc, 0.45, 0.95);
    }
    ctx.restore();
  }
  function beard0() { if (yaw <= 100) beard(); }

  // ----- long hair in front of the shoulders and round the face -----
  if (hangs) {
    if (style === 'curlyLong' && yaw < 135) {
      const s = 1 - K.clamp((yaw - 90) / 45), xl = num(yaw, [-0.98, -0.94, -0.34, -0.2, 0]), xr = num(yaw, [0.98, 0.98, 0.5, 0.5, 0]), p = new Path2D(), lock = (x, y0, y1, r, sd) => { for (let k = 0, y = y0; y < y1; k++, y += r * 0.52) { const q = M(x + 0.1 * Math.sin(k * 1.9 + sd), y), rr = r * a * (0.9 + 0.25 * K.hash(k, sd, 9)); p.moveTo(q[0] + rr, q[1]); p.arc(q[0], q[1], rr, 0, 6.2832); p.closePath(); } };
      lock(xl - 0.12, -0.5, o.hairLen - 0.75, 0.38, 2); lock(xl - 0.4, -0.2, o.hairLen - 0.5, 0.36, 7); if (yaw < 60) lock(xr + 0.06, -0.42, o.hairLen - 0.9, 0.29 * (1 - yaw / 200), 4);
      if (s > 0.02) pen.fill(p, hair, { mottle: 0.35, grain: 0.9, alpha: s < 1 ? s : undefined, inner: (c) => curlMarks(c, 4, 16, xl - 0.75, -0.6, xr + 0.35, o.hairLen - 0.6, 0.24) });
    }
    if (away) hang();
  }

  // ----- headwear: cloth, so it is graded like the clothes -----
  if (o.headwear) K.keep(o.clothKeep, headwear);
  function headwear() {
  const dkw = o.headwearColor && K.dark(o.headwearColor, 0.45), ltw = o.headwearColor && K.light(o.headwearColor, 0.4);
  if (o.headwear === 'cap') {
    const e = (y) => [at(L, y), at(R, y)], [x0, x1] = e(-0.5), up = o.capH || 1.3, m = (x0 + x1) / 2;
    const p = K.spline(MM([[x0 - 0.09, -0.42], [m, -0.5 + num(yaw, [-0.1, -0.06, 0, 0.06, 0.1])], [x1 + 0.08, -0.46], [x1 + 0.03, -0.86], [x1 - 0.24, -up + 0.05], [m, -up], [x0 + 0.24, -up + 0.05], [x0 - 0.05, -0.84]]), true, 0.72);
    pen.fill(p, o.headwearColor, { mottle: 0.35, grain: 1.1, inner: (c) => { P.blob(c, -0.2 * a, -1.1 * b, a * 0.8, b * 0.3, ltw, 0.55); P.wash(c, 0, -0.75 * b, 0, -0.42 * b, dkw, 0, 0.45); if (fine) for (const [y, w] of [[-0.62, 0.9], [-0.72, 0.6], [-1.02, 0.6]]) { const l = MM([[x0 - 0.2, y + 0.07], [m, y - 0.02], [x1 + 0.2, y + 0.04]]); if (o.capTrim === 'wavy' && y === -0.72) K.wavy(c, l, 0.9, 5, K.light(o.headwearColor, 0.65), 0.8, 0.9); else pen.line(l, ltw, w, 0.85); } } });
  } else if (wrap) {
    const [x0, x1] = [at(L, -0.35), at(R, -0.55)], m = (x0 + x1) / 2, kx = num(yaw, [0.1, -0.35, -0.7, -0.3, 0]);
    const knot = K.blob(kx * a, -1.42 * b, 0.62 * a, 0.36 * b, 9, 0.08, 5);
    pen.fill(knot, K.mix(o.headwearColor, dkw, 0.25), { mottle: 0.35, grain: 1, inner: (c) => { P.wash(c, 0, -1.4 * b, 0, -1.1 * b, dkw, 0, 0.6); if (fine) pen.line(MM([[kx - 0.5, -1.36], [kx, -1.5], [kx + 0.5, -1.38]]), dkw, 0.8, 0.5); } });
    const p = K.spline(MM([[x0 - 0.12, num(yaw, [-0.3, 0.1, 0.24, 0.36, 0.4])], [m - 0.2, num(yaw, [-0.62, -0.4, -0.2, 0.2, 0.44])], [x1 + 0.08, num(yaw, [-0.3, -0.62, -0.66, -0.2, 0.3])], [x1 + 0.12, -0.8], [x1 - 0.2, -1.18], [m, -1.28], [x0 + 0.1, -1.1], [x0 - 0.2, -0.5]]), true, 0.85);
    pen.fill(p, o.headwearColor, { mottle: 0.4, grain: 1.1, inner: (c) => { P.blob(c, 0, -1.05 * b, a * 0.9, b * 0.35, ltw, 0.4); P.wash(c, x0 * a, 0, (x0 + 0.8) * a, 0, dkw, 0.45, 0); if (fine) { pen.line(MM([[x0 - 0.1, -0.16], [m, -0.72], [x1 + 0.1, -0.92]]), dkw, 1, 0.5); pen.line(MM([[x0 - 0.12, -0.5], [m - 0.1, -1.0], [x1 - 0.1, -1.12]]), dkw, 0.9, 0.42); pen.line(MM([[x0 + 0.1, 0.1], [m, -0.5], [x1 + 0.1, -0.72]]), ltw, 0.9, 0.5); } } });
  } else if (hood) {
    const p = new Path2D(), openK = yaw < 150; p.addPath(K.spline(MM(list(yaw, HOOD)), true, 0.95));
    const face = K.spline(MM(list(yaw, OPENING)), true, 0.95);
    ctx.save();
    if (openK) { const clip = new Path2D(); clip.rect(-20 * a, -20 * b, 40 * a, 40 * b); clip.addPath(face); ctx.clip(clip, 'evenodd'); }
    pen.fill(p, o.headwearColor, { mottle: 0.4, grain: 1.1, inner: (c) => {
      P.blob(c, num(yaw, [0, -0.1, -0.4, -0.2, 0]) * a, -0.9 * b, a * 0.9, b * 0.5, ltw, 0.5); P.wash(c, 0, 0.7 * b, 0, 2.4 * b, dkw, 0, 0.5); P.wash(c, -1.5 * a, 0, -0.6 * a, 0, dkw, 0.4, 0);
      if (fine) { const k = num(yaw, [-0.95, -0.72, -0.1, -0.3, -0.45]); pen.line(MM([[k + 0.1, -0.7], [k - 0.12, 0.2], [k, 1.1], [k + 0.2, 1.9]]), dkw, 1, 0.5); pen.line(MM([[k - 0.4, -0.3], [k - 0.42, 0.7], [k - 0.3, 2]]), dkw, 1, 0.4); if (yaw > 120) pen.line(MM([[0.5, 0.2], [0.42, 1.3], [0.6, 2.4]]), dkw, 1, 0.4); pen.curve(face, ltw, 1.5, 0.5); }
    } });
    ctx.restore();
  }
  }
}
