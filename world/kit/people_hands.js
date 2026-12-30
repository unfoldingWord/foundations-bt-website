// people_hands.js — hands. Wrist at the origin, fingers along +x, about 18 units long.
// side = +1 puts the thumb toward -y, -1 toward +y. Large flat hands with finger lines, as in the videos.
import { K } from './core.js';

const F = (len, ang, curl = 0) => ({ len, ang, curl });
const SHAPES = {
  open: { f: [F(9.6, -13), F(11.2, -4), F(10.6, 5), F(8.6, 15)], th: [2.2, -3.6, 8.2, -10.4], gap: 0.5 },
  spread: { f: [F(9.4, -27), F(10.8, -9), F(10.4, 9), F(8.6, 27)], th: [2, -3.6, 6, -11.4], gap: 1 },
  // one soft shape with the fingers together: hanging beside the leg, lying in the lap
  relaxed: { pts: [[-3, -3.1], [2.5, -3.7], [7.5, -3.9], [12.4, -2.7], [16, -0.4], [17.4, 2], [16, 3.7], [12, 4], [6, 4.1], [1, 3.8], [-3, 3.1]], th: [2.2, -2.7, 9.4, -4.2], lines: [[[8.6, -1], [12.4, 0.1], [15.6, 1.9]], [[8.8, 1.5], [12, 2.2], [14.4, 3]]] },
  // lying flat on something, four fingers seen: on the upper arm, a shoulder, a knee
  grip: { f: [F(7.6, -5, 0.5), F(8.8, 1, 0.5), F(8.4, 7, 0.5), F(6.8, 13, 0.5)], th: [2.2, -3.2, 7.4, -7.2], gap: 0 },
  // the narrow side of a flat hand: clapping, on the skin of a drum
  edge: { pts: [[-3, -3], [2, -3.3], [8, -2.8], [13.5, -1.9], [18.4, -0.2], [18.6, 1.3], [14, 2.4], [8, 3.2], [2, 3.5], [-3, 3.1]], th: [2, -2.4, 8.4, -5.8], lines: [[[7, 0.6], [16.4, 0.7]]] },
  point: { f: [F(11.8, -4), F(3.2, 16), F(2.8, 14), F(2.2, 12)], th: [3, -2.6, 9.2, -0.8], gap: 0, curled: true },
  hold: { f: [F(5, 3, 0.6), F(5.6, 3, 0.7), F(5.4, 3, 0.8), F(4.4, 4, 0.8)], th: [2.6, -3.2, 9.4, -6.2], gap: 0 },
  fist: { f: [F(3, 0), F(3.4, 0), F(3.2, 0), F(2.4, 0)], th: [3, -3.6, 8.6, -2.8], gap: 0, curled: true },
};
const cache = new Map();
function build(type, side) {
  const key = type + side; let c = cache.get(key); if (c) return c;
  const S = SHAPES[type]; if (!S) throw new Error(`unknown hand "${type}". Hands: ${Object.keys(SHAPES).join(', ')}, pray, none`);
  const p = new Path2D(), lines = [], y = (v) => v * side;
  if (S.pts) { p.addPath(K.spline(S.pts.map((q) => [q[0], y(q[1])]), true, 0.9)); K.capsule(p, S.th[0], y(S.th[1]), 1.9, S.th[2], y(S.th[3]), 1.35); c = { p, lines: S.lines.map((l) => l.map((q) => [q[0], y(q[1])])) }; cache.set(key, c); return c; }
  p.addPath(K.roundPoly([[-3, y(-3.9)], [3, y(-4.7)], [8.4, y(-5)], [9.4, y(4.9)], [4, y(5)], [-3, y(3.9)]], 1.6));
  const tips = [];
  S.f.forEach((f, i) => {
    const a = K.rad(f.ang), by = -3.7 + i * 2.5, bx = 7.6 + (i === 1 || i === 2 ? 0.5 : 0), r = 1.62 - (i === 3 ? 0.14 : 0);
    const mx = bx + Math.cos(a) * f.len * 0.55, my = by + Math.sin(a) * f.len * 0.55, a2 = a + f.curl * 0.55;
    const tx = mx + Math.cos(a2) * f.len * 0.45, ty = my + Math.sin(a2) * f.len * 0.45;
    K.capsule(p, bx - 1.5, y(by), r, mx, y(my), r); K.capsule(p, mx, y(my), r, tx, y(ty), r * 0.86);
    tips.push([[bx, by], [mx, my], [tx, ty]]);
  });
  for (let i = 0; i < 3; i++) if (S.gap < 1) {             // dark lines between neighbouring fingers
    const a = tips[i], b = tips[i + 1], m = (k) => [(a[k][0] + b[k][0]) / 2, y((a[k][1] + b[k][1]) / 2)];
    const e = m(2); e[0] = Math.min(a[2][0], b[2][0]) + 0.6; const s = m(0); s[0] -= S.gap ? 0.4 : 1.4;
    lines.push(S.curled ? [s, [s[0] + 3.4, s[1]]] : [s, m(1), e]);
  }
  K.capsule(p, S.th[0], y(S.th[1]), 2.15, S.th[2], y(S.th[3]), 1.6);
  if (S.curled) lines.push([[S.th[0] + 0.5, y(S.th[1] + 2.3)], [S.th[2] + 1, y(S.th[3] + 1.9)]]);
  else if (type !== 'hold') lines.push([[3.2, y(-1.6)], [5.4, y(-0.2)], [6.4, y(2.4)]]);
  c = { p, lines }; cache.set(key, c); return c;
}
// add the hand to the arm's skin path; returns the finger lines in arm space
export function addHand(path, W, ang, type, side, s) {
  const h = build(type, side), c = Math.cos(ang), n = Math.sin(ang), m = new DOMMatrix([c * s, n * s, -n * s, c * s, W[0], W[1]]);
  path.addPath(h.p, m);
  return h.lines.map((l) => l.map(([x, y]) => [W[0] + (x * c - y * n) * s, W[1] + (x * n + y * c) * s]));
}
// two palms pressed together, pointing along ang
export function prayHands(pen, W, ang, skin, s) {
  const { ctx } = pen, dk = K.dark(skin, 0.5);
  ctx.save(); ctx.translate(W[0], W[1]); ctx.rotate(ang); ctx.scale(s, s);
  const leaf = (dy, k) => K.spline([[-4, -4.2 + dy], [4, -5 + dy], [11, -4.2 + dy], [18.5 * k, -2.2 + dy], [21.5 * k, 0 + dy], [18.5 * k, 2.2 + dy], [11, 4 + dy], [4, 4.8 + dy], [-4, 4.2 + dy]], true, 0.9);
  pen.fill(leaf(-2.6, 0.97), K.dark(skin, 0.24), { mottle: 0.25, grain: 0.8 });
  const p = new Path2D(); p.addPath(leaf(0.9, 1)); K.capsule(p, 1.5, -1.6, 2.2, 9, -6.4, 1.6);
  pen.fill(p, skin, { mottle: 0.25, grain: 0.8, inner: (c) => { pen.P.wash(c, 0, 1, 0, 7, dk, 0, 0.4); } });
  for (const l of [[[9, -1.4], [19.5, -0.5]], [[9, 2.8], [18.5, 2]], [[9.5, 0.8], [20.5, 0.8]]]) pen.line(l, dk, 0.55, 0.55);
  ctx.restore();
}
// the four fingers of a hand that comes from behind and lies over an edge (a far shoulder, a neck). Base of the fingers at (0, 0), fingers along ang
export function overFingers(pen, W, ang, skin, s) {
  const { ctx } = pen, dk = K.dark(skin, 0.5), p = new Path2D(), L = [8.6, 10.4, 10, 8];
  ctx.save(); ctx.translate(W[0], W[1]); ctx.rotate(ang); ctx.scale(s, s);
  L.forEach((l, i) => { const y = -5 + i * 3.35; K.capsule(p, -1.5, y, 1.95, l * 0.55, y + 0.3 * (i - 1.5), 1.9); K.capsule(p, l * 0.55, y + 0.3 * (i - 1.5), 1.9, l, y + 0.55 * (i - 1.5), 1.55); });
  pen.fill(p, skin, { mottle: 0.25, grain: 0.8, inner: (c) => { pen.P.wash(c, -4, 0, 4, 0, dk, 0.5, 0); } });
  for (let i = 0; i < 3; i++) pen.line([[-1, -3.3 + i * 3.35], [L[i] * 0.86, -3.3 + i * 3.35 + 0.45 * (i - 1)]], dk, 0.6, 0.6);
  ctx.restore();
}
