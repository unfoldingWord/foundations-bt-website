// people.js — the character builder. K.person(ctx, P, x, y, h, options)
// Figure space: origin on the ground under the figure, y up is negative, a standing adult is 200 units tall, facing +x (dir -1 mirrors).
// Files: people_poses (poses, solver, blending, actions), people_head, people_hands, people_held (props in the hand), people_pairs (two people who touch), people_crowd.
import { K } from './core.js';
import { G as TOD } from './grade.js';
import { solve, POSES } from './people_poses.js';
import { drawHead } from './people_head.js';
import { addHand, prayHands } from './people_hands.js';
import { held } from './people_held.js';

export const GROUPS = (K.GROUPS = {
  tano: { tops: ['#C24A72', '#A8375C', '#8A3A55', '#6E3A5E', '#9B4466', '#B5486B', '#7E3C5E'], bottoms: ['#5A2F4E', '#4A2F45', '#6B3558', '#3F3A48', '#7A3550'], scarves: ['#D66C8E', '#C85A7C', '#B96A8C', '#D98A6A'], trim: '#F3D2B4', trimStyle: 'wavy', shoe: '#4A2A3A', flat: '#9E5670' },
  mai: { tops: ['#3FBBA8', '#2FA395', '#23877E', '#56C7B5', '#48B5B0'], bottoms: ['#1F5E58', '#2B5F5A', '#234E4C', '#256B62'], scarves: ['#56C7B5', '#2FA395', '#8ADBC8'], trim: '#A9E8DA', trimStyle: 'stripe', shoe: '#3A2A2E', flat: '#3E8F88' },
  jima: { tops: ['#F3C56B', '#EFBC5C', '#F6D189', '#E3A94C'], bottoms: ['#C99A48', '#B5863C', '#D3A24E'], scarves: ['#E08A2E', '#D6782A'], trim: '#FBE6AE', trimStyle: 'stripe', shoe: '#5A3A28', scarf: '#E08A2E', flat: '#C98A3C' },
  talu: { tops: ['#5F86B8', '#7FA3CC', '#4E78AE', '#6F95C4'], bottoms: ['#3E5F8F', '#365480', '#4A6C9C'], scarves: ['#7FA3CC', '#A9C2DE', '#5F86B8'], trim: '#E9DDB8', trimStyle: 'wavy', shoe: '#33384E', flat: '#5F7FA8' },
});
const HAIR = '#261C3C', GREY = '#8E8FB3';
const lerpP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const TAU = Math.PI * 2;

// ---------- path helpers ----------
function quad(p, A, ra, B, rb) {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d;
  p.moveTo(A[0] + nx * ra, A[1] + ny * ra); p.lineTo(B[0] + nx * rb, B[1] + ny * rb); p.lineTo(B[0] - nx * rb, B[1] - ny * rb); p.lineTo(A[0] - nx * ra, A[1] - ny * ra); p.closePath();
}
const circ = (p, c, r) => { p.moveTo(c[0] + r, c[1]); p.arc(c[0], c[1], r, 0, TAU); p.closePath(); };
// a cloth or skin limb through three joints, rounded at the middle one, cut flat at the end
function limb(p, A, B, C, ra, rb, rc, roundEnd) {
  const u = 0.24, P1 = lerpP(B, A, u), P2 = lerpP(B, C, u), M = lerpP(lerpP(P1, B, 0.62), lerpP(B, P2, 0.38), 0.5);   // soften the bend a little
  const dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), turn = Math.abs(Math.atan2(Math.sin(dir(B, C) - dir(A, B)), Math.cos(dir(B, C) - dir(A, B))));
  if (turn < 0.6) {                                        // nearly straight: one outline (overlapping pieces show a hairline at the joint)
    const c = [A, P1, M, P2, C], r = [ra, K.lerp(rb, ra, u), rb, K.lerp(rb, rc, u), rc], l = [], q = [];
    c.forEach((v, i) => { const w = dir(c[Math.max(0, i - 1)], c[Math.min(4, i + 1)]), nx = -Math.sin(w) * r[i], ny = Math.cos(w) * r[i]; l.push([v[0] + nx, v[1] + ny]); q.push([v[0] - nx, v[1] - ny]); });
    const e = dir(A, P1), f = dir(P2, C); p.moveTo(q[0][0], q[0][1]); for (const v of q.slice(1)) p.lineTo(v[0], v[1]);
    if (roundEnd) p.arc(C[0], C[1], rc, f - Math.PI / 2, f + Math.PI / 2); for (const v of l.slice().reverse()) p.lineTo(v[0], v[1]); p.arc(A[0], A[1], ra, e + Math.PI / 2, e + Math.PI * 1.5); p.closePath(); return;
  }
  circ(p, A, ra); quad(p, A, ra, P1, K.lerp(rb, ra, u)); circ(p, P1, K.lerp(rb, ra, u)); quad(p, P1, K.lerp(rb, ra, u), M, rb); circ(p, M, rb); quad(p, M, rb, P2, K.lerp(rb, rc, u)); circ(p, P2, K.lerp(rb, rc, u)); quad(p, P2, K.lerp(rb, rc, u), C, rc);
  if (roundEnd) circ(p, C, rc);
}
// wavy embroidery line along a polyline
export function wavy(ctx, pts, amp, wl, color, w, alpha = 1) {
  const m = ctx.getTransform(), px = Math.hypot(m.a, m.b); if (w * px < 0.22) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= alpha; ctx.beginPath();
  let acc = 0, first = true;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, n = Math.max(2, Math.ceil(d / (wl / 7))), nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d;
    for (let k = 0; k <= n; k++) { const t = k / n, o = Math.sin(((acc + d * t) / wl) * TAU) * amp, x = a[0] + (b[0] - a[0]) * t + nx * o, y = a[1] + (b[1] - a[1]) * t + ny * o; if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }
    acc += d;
  }
  ctx.stroke(); ctx.restore();
}
K.wavy = wavy;

// glow: { side, color, power } or { at: [X, Y] (the fire, in layer px), reach (px, 2.4 h) }
function glowOf(o, x, y, h) {
  const g = o.glow, dir = o.dir || 1; let side = g.side || 1, power = g.power == null ? 1 : g.power;
  if (g.at) { const d = Math.hypot(g.at[0] - x, g.at[1] - y); side = g.at[0] >= x ? 1 : -1; power *= K.clamp(1.35 - d / (g.reach || 2.4 * h)) * K.lerp(0.55, 1, K.smooth(0, 0.35 * h, Math.abs(g.at[0] - x))); }
  return power > 0.02 ? { side: side * dir, color: g.color || '#FFB05A', power: Math.min(1.35, power) } : null;
}
// at night a face must stay readable: very dark skin is lifted (hue kept) as the light goes
export function nightSkin(c) { const n = TOD.off ? 0 : TOD.T.n, q = K.rgb(c), L = 0.3 * q[0] + 0.59 * q[1] + 0.11 * q[2]; if (n < 0.02 || L > 88) return c; const f = 1 + n * 0.8 * (88 / L - 1); return K.hex(q[0] * f, q[1] * f, q[2] * f); }
// skin and faces keep more of their own colour in the dark than clothes do
export const skinKeep = (k) => K.clamp(k + 0.36 * Math.min(1, k / 0.6));

// ---------- the pen: one place that knows about silhouettes, level of detail and side light ----------
export class Pen {
  constructor(ctx, P, o, h, x, y) {
    this.ctx = ctx; this.P = P; this.flat = o.flat || null; this.scale = P.px(ctx) * h / 200;     // device px per figure unit
    this.fine = !this.flat && this.scale / (P.res || 1) > 0.26;                                 // small lines are left out on figures under about 52 px
    this.glow = !this.flat && o.glow ? glowOf(o, x, y, h) : null; this.base = null; this.focus = [0, 27];   // focus: middle and half width of what the light falls on
  }
  fill(path, color, o = {}) {
    if (this.flat) { this.ctx.fillStyle = this.flat; this.ctx.fill(path, o.rule || 'nonzero'); return; }
    if (this.glow) { const inner = o.inner; o = Object.assign({}, o, { inner: (c) => { if (inner) inner(c); this.light(c, color); } }); }
    this.P.fill(this.ctx, path, color, o);
  }
  // firelight: the side toward the fire shows the shape's own daylight colour, warmed. So cloth keeps its hue, and a face comes out of the dark.
  light(c, color, path) {
    const g = this.glow, [cx, r] = this.focus, s = g.side, q = K.rgb(color), lum = (q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11) / 255, up = (this.face ? 0.17 : 0.08) * (1 - lum), W = K.rgb(g.color);
    const l = q.map((v, i) => Math.min(255, v * (1 - up) + W[i] * up) * (this.face ? [1.2, 1.04, 0.86] : [1.12, 1.01, 0.9])[i]), col = K.hex(l[0], l[1], l[2]), a = Math.min(1, (this.face ? 0.86 : 0.74) * g.power);
    c.save(); c.setTransform(this.base); const gr = c.createLinearGradient(cx + s * r, 0, cx - s * r * 0.62, 0);
    K.emissive(() => { gr.addColorStop(0, K.rgba(col, a)); gr.addColorStop(0.42, K.rgba(col, a * 0.62)); gr.addColorStop(0.75, K.rgba(col, a * 0.16)); gr.addColorStop(1, K.rgba(col, 0)); });
    c.fillStyle = gr; c.fillRect(-170, -320, 340, 440); c.restore();
  }
  // small untextured shape
  shape(path, color, alpha = 1, inner) {
    if (this.flat) { return; }
    const { ctx } = this; ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.fill(path); if (inner || this.glow) { ctx.clip(path); if (this.glow) this.light(ctx, color); if (inner) inner(ctx); } ctx.restore();
  }
  line(pts, color, w, alpha = 1) {
    if (this.flat || w * this.scale < 0.22) return;
    const { ctx } = this; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= alpha;
    if (pts.length < 3) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.stroke(); } else ctx.stroke(K.spline(pts, false));
    ctx.restore();
  }
  curve(path, color, w, alpha = 1) { if (this.flat || w * this.scale < 0.18) return; const { ctx } = this; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.globalAlpha *= alpha; ctx.stroke(path); ctx.restore(); }
}

// people at rest do not all wear the same half-smile. mood: { brow tilt asym curve open }, added to a quiet face; left out, it comes from the seed
function moodOf(E, o, seed) {
  if (E.mo > 0.05 || E.open < 0.3 || o.expr) return E;
  const H = (i) => K.hash(i, seed, 93) - 0.5, m = o.mood || { brow: 0.5 * H(1), asym: Math.max(0, 0.7 * H(2)), curve: 0.8 * H(3), open: 0.16 * H(4) }, r = Object.assign({}, E); for (const k in m) r[k] += m[k]; return r;
}

// ---------- measures ----------
const AGES = { child: { size: 0.62, head: 1.34, legK: 0.9, torso: 53, sw: 20.5, arm: 0.86, stoop: 0 }, youth: { size: 0.93, head: 1.06, legK: 1, torso: 56, sw: 0, arm: 0.98, stoop: 0 }, adult: { size: 1, head: 1, legK: 1, torso: 58, sw: 0, arm: 1, stoop: 0 }, old: { size: 0.96, head: 1.03, legK: 0.97, torso: 57, sw: 0, arm: 1, stoop: 3.5 } };
const BUILDS = { slim: 0.88, medium: 1, broad: 1.09, stout: 1.18 };
function measures(o) {
  const age = AGES[o.age || (o.old ? 'old' : 'adult')], fem = !!o.female, bk = typeof o.build === 'number' ? o.build : BUILDS[o.build || 'medium'], kid = o.age === 'child';
  if (!age) throw new Error(`unknown age "${o.age}" (child, youth, adult, old)`);
  const sw = (age.sw || (fem ? 21.5 : 26)) * (kid ? 1 : K.lerp(1, bk, 0.7)) * (o.age === 'youth' ? 0.93 : 1);
  return {
    fem, kid, bk, sw, size: age.size * (o.size || 1), torso: age.torso, legK: age.legK * (o.age === 'child' ? 0.98 : 1), hk: fem ? 0.92 : 1, stoop: age.stoop, arm1: 35.5 * age.arm, arm2: 32 * age.arm, wk: sw / 26,
    chest: sw * (fem ? 0.9 : 0.94), waist: (kid ? 17.5 : fem ? 16.6 : 22) * bk, hips: (kid ? 17.5 : fem ? 20 : 21) * K.lerp(1, bk, 0.9), belly: Math.max(0, bk - 1) * 34, limb: (kid ? 0.82 : fem ? 0.84 : 1) * K.lerp(1, bk, 0.45), shSide: -1.5,
    ha: (fem ? 11.9 : 12.7) * age.head * (kid ? 1.02 : 1), hb: (fem ? 16.9 : 17.6) * age.head * (kid ? 0.92 : 1), neck: fem ? 5.7 : 7.1, neckH: kid ? 10 : 15.5,
  };
}

// ---------- cloth on low figures. mass: drawn in order; hi, lo = light and dark patches [x, y, rx, ry, turn]; folds = [from, over, to, width] ----------
const LOWSKIRT = {
  sit: { hem: [[-46, -3.6], [-28, -0.6], [-8, -1.4], [6, -4.6]], mass: [
    { far: true, pts: [[-34, 0], [-38, -8], [-10, -20], [14, -20], [40, -8], [37, 0], [14, 4], [-14, 4.4]] },
    { pts: [[-4, -26], [12, -31], [30, -28.5], [45, -21], [51.5, -11], [47, -2], [31, 1.4], [12, 0], [-2, -8]], hi: [[33, -24, 17, 6, 0.4]], lo: [[0, -12, 13, 12]], folds: [[[7, -28], [22, -21], [42, -15]], [[8, -22], [20, -10], [34, -6], 2], [[14, -29.5], [26, -26], [35, -20]]] },
    { pts: [[7, -29], [-10, -31.5], [-29, -28.5], [-45, -21], [-51.5, -11], [-47, -1], [-28, 3.4], [-6, 2.8], [9, -2], [14, -8], [4, -16]], hi: [[-32, -24, 18, 6.5, -0.4]], folds: [[[-4, -29], [-22, -22], [-43, -14]], [[0, -24], [-13, -9], [-34, -5]], [[3, -20], [2, -8], [-14, -1], 2], [[-12, -30], [-25, -27], [-35, -20]]] }] },
  sitSide: { hem: [[-28, -1.4], [-6, 0], [18, -1], [36, -6]], mass: [
    { far: true, pts: [[4, -25], [28, -25], [44, -18], [49, -9], [45, -1], [28, 2], [6, 2]], hi: [[36, -20, 12, 4, 0.4]] },
    { pts: [[-24, -25], [-6, -30], [14, -29.5], [32, -23], [41, -13], [38, -2], [20, 3], [-4, 3.6], [-24, 2.6], [-32, -5], [-31, -17]], hi: [[24, -24, 16, 5.5, 0.45], [-20, -14, 9, 9]], folds: [[[-12, -27], [6, -22], [33, -14]], [[-15, -23], [2, -10], [25, -5]], [[-18, -20], [-14, -6], [2, 0], 2], [[2, -29], [16, -27], [27, -20]]] }] },
  sitBack: { hem: [[-27, 0.6], [-8, 2], [12, 2], [28, 0.4]], mass: [
    { far: true, pts: [[-10, -27], [-32, -26], [-46, -18], [-51, -9], [-45, -0.6], [-24, 2.4], [-6, 0]], hi: [[-36, -21, 13, 5, -0.4]] },
    { far: true, pts: [[10, -27], [32, -26], [46, -18], [51, -9], [45, -0.6], [24, 2.4], [6, 0]], hi: [[36, -21, 13, 5, 0.4]] },
    { pts: [[-21, -27], [0, -31], [21, -27], [32, -15], [33, -3], [18, 3.6], [0, 4.4], [-18, 3.6], [-33, -3], [-32, -15]], hi: [[-12, -20, 14, 8]], folds: [[[-15, -28], [-24, -16], [-27, -3]], [[15, -28], [24, -16], [27, -3]], [[-5, -29], [-7, -14], [-4, 1], 2], [[8, -29], [11, -16], [9, 0], 2]] }] },
  kneel: { hem: [[-26, -1.6], [-4, 0.2], [18, -0.6], [34, -4]], mass: [
    { far: true, pts: [[2, -42], [22, -38], [40, -24], [48.5, -11], [45, -1], [28, 1.6], [8, 1]], hi: [[36, -24, 13, 5, 0.75]] },
    { pts: [[-24, -40], [-6, -45], [10, -42], [26, -30], [37, -17], [38.5, -5], [30, 2.4], [6, 3.4], [-20, 2.4], [-32, -5], [-31, -24]], hi: [[20, -29, 19, 6.5, 0.72], [-22, -22, 9, 13]], folds: [[[-6, -42], [10, -32], [30, -15]], [[-12, -40], [2, -20], [24, -6]], [[-17, -36], [-14, -16], [-1, -2]], [[-22, -28], [-26, -14], [-20, -3], 2]] }] },
  kneelUp: { hem: [[-32, -1.6], [-12, 0.4], [8, 0], [24, -3]], mass: [
    { far: true, pts: [[2, -60], [18, -60], [25, -36], [31, -15], [30, -3], [18, 1.4], [0, 1]], hi: [[25, -16, 6, 10]] },
    { pts: [[-19, -61], [0, -64], [14, -61], [18, -40], [22, -18], [21, -4], [10, 2.6], [-12, 3.6], [-35, 2], [-42, -5], [-34, -14], [-24, -26], [-22, -44]], hi: [[13, -18, 8, 12], [4, -46, 9, 16]], lo: [[-22, -18, 10, 8]], folds: [[[8, -58], [12, -36], [14, -14]], [[0, -58], [2, -30], [-2, -4]], [[-10, -56], [-10, -28], [-24, -5]], [[-15, -44], [-18, -22], [-33, -6], 2]] }] },
  crouch: { hem: [[14, -10], [24, -7], [37, -10]], mass: [
    { pts: [[-24, -56], [-4, -61], [14, -52], [18, -30], [22, -12], [16, 0.6], [-4, 3.4], [-36, 1.8], [-44, -5], [-38, -14], [-30, -28]], hi: [[-20, -34, 9, 17]], lo: [[15, -26, 11, 22]], folds: [[[-14, -54], [-16, -28], [-34, -6]], [[-6, -54], [-2, -26], [-12, -2]], [[2, -48], [10, -26], [6, -3]]] },
    { pts: [[-14, -55], [4, -62], [22, -60], [36, -55], [41.5, -45], [39, -30], [40, -9], [30, -5], [17, -7], [18, -22], [11, -34], [-6, -44]], hi: [[27, -54, 15, 5.5, 0.25]], lo: [[8, -36, 12, 5, 0.6]], folds: [[[-4, -56], [14, -52], [32, -50]], [[33, -47], [30, -28], [34, -9]], [[24, -45], [24, -26], [21, -9]], [[-2, -50], [12, -42], [22, -40], 2]] }] },
};

// ---------- everything about a figure that does not depend on colour: joints in figure space ----------
const norm = (o) => (o.pose && typeof o.pose === 'object' && o.pose.pose === undefined && !o.pose.blend && !o.pose.legs && !o.pose.arms ? Object.assign({}, o, { pose: Object.assign({ pose: 'stand' }, o.pose) }) : o);
function build(x, y, h, o) {
  o = norm(o);
  const M = measures(o), dir = o.dir || 1, s = (h / 200) * M.size, seed = o.seed == null ? K.seedOf(JSON.stringify([o.group, o.skin, o.hair, o.color])) : o.seed;
  M.seed = seed; M.toFig = ([X, Y]) => [((X - x) / s) * dir, (Y - y) / s];
  const S = solve(o.pose, M, o, o.poseOverride);
  if (o.t != null) { const ph = (seed % 97) / 97, br = K.sway(o.t, 3.7, 1, ph); S.breath = br * 0.45; S.headTilt += 0.9 * K.sway(o.t, 5.3, 1, ph * 3); }
  const sy = S.sy - (S.breath || 0), side = S.view === 'side', back = S.view === 'back';
  const shB = side ? [M.shSide + 4, sy + 11] : [-(M.sw - 6), sy + 11], shF = side ? [M.shSide - 1, sy + 11] : [M.sw - 6.6, sy + 11];
  const arm = (A, sh, sg) => {
    const u = K.rad(A.u), f = K.rad(A.f), E = [sh[0] + sg * Math.sin(u) * A.l1, sh[1] + Math.cos(u) * A.l1], W = [E[0] + sg * Math.sin(f) * A.l2, E[1] + Math.cos(f) * A.l2];
    return { S: sh, E, W, sg, ang: Math.atan2(W[1] - E[1], W[0] - E[0]) + K.rad(A.hd), hand: A.hand, front: A.front, roll: A.roll, hide: A.hide, under: A.under };
  };
  const B = arm(S.armB, shB, side ? 1 : -1), F = arm(S.armF, shF, 1);
  if (B.front == null) B.front = false; if (F.front == null) F.front = true;
  const nb = side ? [-1.5, sy + 1] : [0.4, sy + 1], turn = S.headTurn, tw = Math.sin(K.rad(Math.min(180, Math.abs(turn)))) * Math.sign(turn || 1);
  const nt = [nb[0] + tw * (side ? 5 : 2.4) + (o.old && side ? 2.5 : 0), sy - M.neckH + (o.old ? 1.5 : 0)];
  return { o, M, S, s, dir, seed, sy, side, back, armB: B, armF: F, nb, nt, tw };
}
const leanPt = (F, [px, py]) => { const a = K.rad(F.S.lean), dx = px - F.S.hip[0], dy = py - F.S.hip[1]; return [F.S.hip[0] + dx * Math.cos(a) - dy * Math.sin(a), F.S.hip[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
// where the hands, head and shoulders of a figure are, in the same px as (x, y): to put a cup in a hand or a hand on a shoulder
K.personAt = (x, y, h, o = {}) => {
  const F = build(x, y, h, o), out = (p) => { const q = leanPt(F, p); return [x + q[0] * F.s * F.dir, y + q[1] * F.s]; }, tip = (a) => out([a.W[0] + Math.cos(a.ang) * 8, a.W[1] + Math.sin(a.ang) * 8]);
  return { handF: tip(F.armF), handB: tip(F.armB), wristF: out(F.armF.W), wristB: out(F.armB.W), shoulderF: out([F.armF.S[0], F.armF.S[1] - 8]), shoulderB: out([F.armB.S[0], F.armB.S[1] - 8]), head: out([F.nt[0] + F.tw * 2, F.nt[1] - F.M.hb * 0.8]), chest: out([2, F.sy + 22]), hip: out(F.S.hip), knee: [x + F.S.legF.k[0] * F.s * F.dir, y + F.S.legF.k[1] * F.s], scale: F.s, ...(o.prop === 'jug' ? { spout: spoutOf(F, out) } : {}) };
};
function spoutOf(F, out) { const a = F.S.propHand === 'B' ? F.armB : F.armF, c = K.rad((F.o.propTurn || 0) + (F.S.propRot || 0)), k = F.o.propSize || 1, q = [27 * k, -19 * k]; return out([a.W[0] + Math.cos(a.ang) * 8.5 + q[0] * Math.cos(c) - q[1] * Math.sin(c), a.W[1] + Math.sin(a.ang) * 8.5 + q[0] * Math.sin(c) + q[1] * Math.cos(c)]); }
K.poseOf = (o) => build(0, 0, 200, o).S;

// K.person(ctx, P, x, y, h, opts) — (x, y) ground point, h = standing height of an ADULT at that place, in layer units
K.person = (ctx, P, x, y, h, o = {}) => {
  const c = P.cull, m = ctx.getTransform(), X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f, r = Math.hypot(m.a, m.b) * h * 1.25;
  if (X + r < c[0] || X - r > c[2] || Y + r * 0.5 < c[1] || Y - r > c[3]) return;       // off screen
  if (o.flat) paint(ctx, P, x, y, h, o); else K.keep(o.keep == null ? 0.72 : o.keep, () => paint(ctx, P, x, y, h, o));
};

function paint(ctx, P, x, y, h, o0) {
  const F = build(x, y, h, o0), { o, M, S, s, dir, sy, side, back, seed } = F, G = GROUPS[o.group || 'tano']; if (!G) throw new Error(`unknown group "${o.group}"`);
  const r = K.rng(seed + 5), fem = M.fem, lk = M.limb;
  const kp = skinKeep(TOD.keep), onSkin = (fn) => K.keep(kp, fn), skin = nightSkin(o.skin || '#7A4630'), garment = o.garment || (fem ? 'robe' : 'tunic'), top = o.color || r.pick(G.tops), bottom = garment === 'robe' ? top : o.color2 || r.pick(G.bottoms);
  const long = garment === 'robe', dress = garment === 'dress', skirt = long || dress, sleeves = o.sleeves || (long ? 'long' : 'short'), bell = o.bell != null ? o.bell : long && fem;
  const dk = K.dark(top, 0.42), dk2 = K.dark(top, 0.7), lt = K.light(top, 0.22), trim = o.trim || G.trim, wv = (o.trimStyle || G.trimStyle) === 'wavy', bd = K.dark(bottom, 0.45), bd2 = K.dark(bottom, 0.72);
  const pen = new Pen(ctx, P, o, h * M.size, x, y), fine = pen.fine, hip = S.hip, legs = S.type;

  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); pen.base = ctx.getTransform();
  // soft contact shadow
  if (o.shadow !== false && !pen.flat && !S.wade) {
    const w = legs === 'sit' ? 50 : legs === 'kneel' || legs === 'crouch' ? 42 : legs === 'bench' ? 34 : 29, cx = legs === 'bench' ? 22 : (S.legB.a[0] + S.legF.a[0]) / 2 + (S.low ? 2 : 3), sc = o.shadow || '#1F6A45';
    ctx.save(); ctx.translate(S.low ? 2 : cx, 1); ctx.scale(1, 0.17); const gr = ctx.createRadialGradient(0, 0, w * 0.3, 0, 0, w); gr.addColorStop(0, K.rgba(sc, 0.62)); gr.addColorStop(1, K.rgba(sc, 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, w, 0, TAU); ctx.fill(); ctx.restore();
  }
  if (S.wade) { ctx.save(); const c = new Path2D(); c.moveTo(-160, -320); c.lineTo(160, -320); c.lineTo(160, 0); c.quadraticCurveTo(0, 11, -160, 0); c.closePath(); ctx.clip(c); }
  if (o.cushion) pen.fill(K.spline([[-44, -7], [-20, -11], [20, -11], [44, -7], [46, 0], [20, 4], [-20, 4], [-46, 0]], true, 0.8), o.cushion === true ? '#D98A5A' : o.cushion, { mottle: 0.45, inner: (c) => P.wash(c, 0, -8, 0, 4, '#4A2030', 0, 0.45) });

  const lean = (fn) => { ctx.save(); ctx.translate(hip[0], hip[1]); ctx.rotate(K.rad(S.lean)); ctx.translate(-hip[0], -hip[1]); fn(); ctx.restore(); };

  // ----- legs -----
  const shoe = o.shoe || G.shoe, sandals = o.sandals !== false && !o.shoes;
  const foot = (a, ang, len, dirX = 1) => {
    ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(K.rad(ang)); ctx.scale(dirX * (M.kid ? 0.86 : 1), M.kid ? 0.86 : 1);
    const p = K.spline([[-5.2, -3], [0.5, -4.5], [6, -1], [len - 3, 2], [len, 4.4], [len - 1.5, 6.6], [2, 6.8], [-5.4, 6.6]], true, 0.8);
    (sandals ? onSkin : (fn) => fn())(() => pen.fill(p, sandals ? skin : shoe, { mottle: 0.25, grain: 0.8, inner: (c) => {
      if (!sandals) { P.wash(c, 0, 0, 0, 7, K.dark(shoe, 0.5), 0, 0.5); return; }
      P.wash(c, 0, -2, 0, 7, K.dark(skin, 0.4), 0, 0.5);
      pen.line([[-3, -4], [1.4, 6]], '#4A2A2A', 2.1); pen.line([[6.4, -1.5], [9.6, 6]], '#4A2A2A', 2.1);
    } }));
    if (sandals) pen.line([[-5, 6.7], [len - 1.5, 6.7]], '#3E2226', 1.7);
    ctx.restore();
  };
  const legR = [11 * lk, 9.5 * lk, 8.1 * lk];
  const isBackLeg = back ? 0 : 1;
  const trouser = (L, near) => {
    const hem = lerpP(L.k, L.a, S.low ? 0.78 : 0.8), p = new Path2D(), sk = new Path2D(), low = S.low || S.bench;
    quad(sk, lerpP(L.k, L.a, 0.62), 4.9 * lk, L.a, 4 * lk); circ(sk, L.a, 4 * lk);
    onSkin(() => pen.fill(sk, near ? skin : K.dark(skin, 0.16), { mottle: 0.25, grain: 0.8 }));
    limb(p, L.h, L.k, hem, legR[0] * (low ? 1.12 : 1), legR[1] * (low ? 1.14 : 1), legR[2]);
    if (!low) p.addPath(K.roundPoly([[hip[0] - M.hips * 0.5 + (L.h[0] - hip[0]) * 0.5, hip[1] - 12], [hip[0] + M.hips * 0.5 + (L.h[0] - hip[0]) * 0.5, hip[1] - 12], [L.h[0] + legR[0], L.h[1] + 6], [L.h[0] - legR[0], L.h[1] + 6]], 2));
    const col = near ? bottom : K.mix(bottom, bd, 0.42);
    pen.fill(p, col, { mottle: 0.45, grain: 1.15, streak: 0.12, rot: 1.5, inner: (c) => {
      const d = [hem[0] - L.k[0], hem[1] - L.k[1]], dl = Math.hypot(d[0], d[1]) || 1, n = [-d[1] / dl, d[0] / dl];
      if (S.low) { P.wash(c, 0, L.k[1] - 8, 0, L.k[1] + 12, bd, 0, 0.6); P.blob(c, lerpP(L.h, L.k, 0.6)[0], L.k[1] - 8, 20, 6, K.light(bottom, 0.25), 0.4); }
      else { P.wash(c, 0, hip[1], 0, hip[1] + 32, bd, 0.55, 0); const x0 = Math.min(L.k[0], L.a[0]) - 11; P.wash(c, x0, 0, x0 + 14, 0, bd, 0.4, 0); }
      if (fine) {
        pen.line([[hem[0] + n[0] * 12 - d[0] / dl * 1.4, hem[1] + n[1] * 12 - d[1] / dl * 1.4], [hem[0] - n[0] * 12 - d[0] / dl * 1.4, hem[1] - n[1] * 12 - d[1] / dl * 1.4]], bd2, 0.7, 0.45);
        const bend = Math.abs(((Math.atan2(d[1], d[0]) - Math.atan2(L.k[1] - L.h[1], L.k[0] - L.h[0])) * 180) / Math.PI);
        if (bend > 14 && !S.low) { pen.line([[L.k[0] - 9, L.k[1] - 3], [L.k[0] - 1, L.k[1] + 1], [L.k[0] + 5, L.k[1] - 1]], bd2, 0.9, 0.45); pen.line([[L.k[0] - 8, L.k[1] + 4], [L.k[0] + 1, L.k[1] + 5]], bd2, 0.8, 0.35); }
        else if (!S.low) pen.line([[lerpP(L.h, L.k, 0.45)[0] + 2, lerpP(L.h, L.k, 0.45)[1]], [L.k[0] + 2.5, L.k[1] + 6], [hem[0] + 2, hem[1] - 6]], bd2, 0.8, 0.22);
      }
    } });
  };
  // robe or skirt on a low figure: two masses of cloth, one over each knee, with a valley, folds that run from the hip, a dark underside and a hem on the ground
  const lowSkirt = () => {
    const L = LOWSKIRT[legs === 'sit' ? (back ? 'sitBack' : side ? 'sitSide' : 'sit') : legs], hemLine = L.hem;
    L.mass.forEach((m, i) => {
      const last = i === L.mass.length - 1, col = m.far ? K.mix(bottom, bd, 0.34) : bottom, x = m.pts.map((q) => q[0]), y = m.pts.map((q) => q[1]), y0 = Math.min(...y), y1 = Math.max(...y), x0 = Math.min(...x), x1 = Math.max(...x);
      pen.fill(K.spline(m.pts, true, 0.82), col, { mottle: 0.45, grain: 1.2, streak: 0.1, rot: 0.2, inner: (c) => {
        P.wash(c, 0, K.lerp(y0, y1, 0.42), 0, y1 + 2, bd, 0, 0.78);
        for (const h of m.hi || []) P.blob(c, h[0], h[1], h[2], h[3], K.light(bottom, 0.3), m.far ? 0.3 : 0.55, h[4] || 0);
        for (const h of m.lo || []) P.blob(c, h[0], h[1], h[2], h[3], bd2, 0.55, h[4] || 0);
        if (fine) for (const [p0, p1, p2, w] of m.folds || []) pen.shape(K.taper(K.quadPts(p0, p1, p2, 9), w || 2.4, 0.8, 0.12), bd2, 0.42);
        if (fine && last && long && hemLine) { if (wv) wavy(c, hemLine, 0.8, 5.6, trim, 0.8, 0.85); else for (const d of [0, 2.2]) pen.line(hemLine.map((q) => [q[0], q[1] - d]), trim, 0.6, 0.6); }
      } });
    });
  };
  // robe or skirt over the legs: one soft shape made of both legs and the cloth between them
  const skirtPath = () => {
    const p = new Path2D(), { legB: B, legF: L } = S;
    if (S.bench) { limb(p, B.h, B.k, lerpP(B.k, B.a, 0.86), 14 * lk, 12.5 * lk, 12 * lk); limb(p, L.h, L.k, lerpP(L.k, L.a, 0.86), 15 * lk, 13 * lk, 12 * lk); p.addPath(K.roundPoly([[L.k[0] - 11 * lk, L.k[1]], [B.k[0] + 11 * lk, B.k[1]], [B.a[0] + 12 * lk, -14], [L.a[0] - 12 * lk, -13]], 3)); return p; }
    const wq = long ? (side ? 14 : 17) : side ? 13 : 16, xl = Math.min(B.a[0], L.a[0], B.k[0], L.k[0]), xr = Math.max(B.a[0], L.a[0], B.k[0], L.k[0]), hy = -9.5, w0 = side ? M.waist * 0.72 : M.waist, h0 = side ? 16.5 : M.hips + 1;
    const pad = side ? 14 : 13, hl = Math.min(xl - pad, -wq), hr = Math.max(xr + pad, wq);
    return K.spline([[hip[0] - w0 + 3, hip[1] - 7], [hip[0] + w0 - 3, hip[1] - 7], [hip[0] + h0, hip[1] + 6], [K.lerp(h0, hr, 0.62), -46], [hr, hy - 2], [hr * 0.45, hy + 1.6], [hl * 0.45, hy + 1.6], [hl, hy - 2], [K.lerp(-h0, hl, 0.62), -46], [hip[0] - h0, hip[1] + 6]], true, 0.62);
  };
  const drawSkirt = () => {
    if (S.low) { lowSkirt(); return; }
    const p = skirtPath();
    pen.fill(p, bottom, { mottle: 0.45, grain: 1.2, streak: 0.1, rot: S.low ? 0.1 : 1.5, inner: (c) => {
      {
        P.wash(c, 0, -62, 0, -6, bd, 0, 0.5); P.wash(c, -26, 0, -4, 0, bd, 0.42, 0);
        if (dress) P.wash(c, 0, hip[1] - 14, 0, hip[1] + 6, bd, 0.5, 0);
        if (fine) { const f = S.bench ? 0 : 1; if (f) { pen.line([[-5, hip[1] + 14], [-9, -48], [S.legB.a[0] * 0.8 - 3, -11]], bd2, 1, 0.42); pen.line([[7, hip[1] + 26], [10, -44], [S.legF.a[0] * 0.8 + 5, -11]], bd2, 1, 0.34); pen.line([[1, -44], [1.5, -11]], bd2, 0.8, 0.22); } else pen.line([[S.legF.h[0] + 4, S.legF.h[1] - 2], [S.legF.k[0] - 4, S.legF.k[1] + 4], [S.legF.a[0] - 3, -16]], bd2, 1, 0.42); }
      }
    } });
  };
  const drawLegs = () => {
    const { legB: B, legF: L } = S;
    if (S.wade) return;
    if (back) { foot([B.a[0], B.a[1]], B.f, 8, -1); foot([L.a[0], L.a[1]], L.f, 8, 1); if (skirt) { if (dress || S.low || S.bench) drawSkirt(); } else { trouser(B, true); trouser(L, true); } return; }
    if (legs === 'sit' && !side) {                          // cross-legged: far shin under, near shin over, one foot showing
      if (skirt) { drawSkirt(); return; }
      foot([L.a[0] + 4, L.a[1] + 0.5], 8, 14, -1); trouser(L, false);
      ctx.save(); foot([B.a[0] + 3, B.a[1] + 1], 16, 16, 1); ctx.restore(); trouser(B, true); return;
    }
    if (S.low && skirt) { const f = legs === 'crouch' ? [[B.a, B.f, 14], [L.a, L.f, 13]] : legs === 'sit' ? [] : [[[B.a[0] - 5, B.a[1] + 1], B.f, 12], [[L.a[0] - 5, L.a[1] + 1], L.f, 12]]; for (const q of f) foot(q[0], q[1], q[2]); drawSkirt(); return; }
    foot(B.a, B.f, side ? 16 : 14); if (!skirt) trouser(B, false);
    foot(L.a, L.f, 16); if (!skirt) trouser(L, true); else if (dress || S.bench) drawSkirt();
    if (!skirt && fine && !side && (legs === 'stand')) pen.line([[0.5, hip[1] + 4], [0, hip[1] + 18]], bd2, 1, 0.6);
  };

  // ----- torso -----
  let torsoPath = null;
  const body = () => {
    const W = M.waist, H = M.hips, C = M.chest, Sw = M.sw, hy = hip[1], overLegs = legs === 'stand' || legs === 'walk' || legs === 'step' || legs === 'dance' || legs === 'kneelUp';
    let hem = overLegs ? (dress ? hy - 5 : long ? hy + 4 : garment === 'tee' ? hy + 5 : garment === 'kurta' ? hy + 40 : hy + 14) : hy + (legs === 'sit' || legs === 'kneel' ? 4 : 2);
    if (S.wade) hem = hy + 60;
    const kid = M.kid, fl = dress ? 0 : garment === 'kurta' ? 4 : 1.8;
    let l, rr;
    if (side) {
      const b = M.belly, bust = fem && !kid ? 3 : 0;
      rr = [[4.5, sy - 3.5], [9.5, sy + 4], [13 + bust * 0.7, sy + 16], [14 + bust + b * 0.4, sy + 27], [13 + b - (fem ? 1.5 : 0), hy - 17], [15.5 + b * 0.9 + fl, hem - 6], [16 + b * 0.8 + fl, hem]];
      l = [[-7, sy - 5.5], [-12.5, sy + 1.5], [-17, sy + 14], [-17.5, sy + 28], [-14 - (fem ? 0 : 1.5), hy - 15], [-15.5 - fl, hem - 6], [-16 - fl, hem]];
    } else {
      const L = (k) => [[-(M.neck + 0.8), sy - 4.5], [-Sw * 0.52, sy - 1.6], [-Sw * 0.84, sy + 3.4], [-Sw * 0.99, sy + 13], [-C, sy + 28], [-W - 0.5, hy - 14], [-(overLegs && !dress ? H : W + 1) - fl, hem - 7], [-(overLegs && !dress ? H : W + 1.4) - fl - 0.4, hem]].map((q) => [q[0] * k, q[1]]);
      l = L(1); rr = L(-0.97);
    }
    if (S.wade && side) for (const [q, k] of [[l, -1], [rr, 1]]) { q[q.length - 1][0] += 9 * k; q[q.length - 2][0] += 8 * k; q[q.length - 3][0] += 3 * k; }     // wet cloth spreads at the water
    if (long && overLegs) {                                // a robe is one piece of cloth from the neck to the ankles
      hem = -9.5; const { legB: B2, legF: L2 } = S, x0 = Math.min(B2.a[0], L2.a[0], B2.k[0], L2.k[0]), x1 = Math.max(B2.a[0], L2.a[0], B2.k[0], L2.k[0]), wq = side ? 15 : fem ? 21 : 22, pd = side ? 14 : 13, hl = Math.min(x0 - pd, -wq), hr = Math.max(x1 + pd, wq), hh = side ? 16 : H + 0.5;
      l.splice(-2, 2, [hip[0] - hh, hy + 8], [K.lerp(-hh, hl, 0.6), -46], [hl, hem - 5], [hl + 0.8, hem]); rr.splice(-2, 2, [hip[0] + hh, hy + 8], [K.lerp(hh, hr, 0.6), -46], [hr, hem - 5], [hr - 0.8, hem]);
    }
    const low = garment === 'tee' || dress ? 2.4 : 0, pts = [[side ? 0 : 0.4, back ? sy - 5 : side ? sy - 2.5 : sy + 1.4 + low], ...l, [(l[l.length - 1][0]) * 0.4, hem + 1.6], [rr[rr.length - 1][0] * 0.4, hem + 1.6], ...rr.slice().reverse()];
    torsoPath = K.spline(pts, true, 0.7);
    pen.fill(torsoPath, top, { mottle: 0.45, grain: 1.2, streak: 0.1, rot: 1.35, inner: (c) => {
      P.blob(c, -Sw * 0.35, sy + 14, Sw * 0.95, 22, lt, 0.5); P.wash(c, 0, hem - 44, 0, hem + 2, dk, 0, 0.5);
      P.wash(c, side ? -18 : -Sw - 2, 0, side ? -4 : -Sw + 13, 0, dk, 0.42, 0); P.wash(c, side ? 18 : Sw + 2, 0, side ? 8 : Sw - 12, 0, dk, 0.3, 0);
      if (S.wade) { const w = [[-60, -6], [-30, -12], [-14, -8], [4, -14], [20, -8], [40, -13], [60, -7], [60, 60], [-60, 60]]; c.save(); c.fillStyle = K.rgba(dk2, 0.62); c.fill(K.spline(w, true, 0.8)); c.restore(); }
      if (!fine) return;
      if (long && overLegs) {
        pen.line([[-5, hy + 8], [-9, -48], [S.legB.a[0] * 0.8 - 3, -11]], dk2, 1, 0.42); pen.line([[7, hy + 20], [10, -44], [S.legF.a[0] * 0.8 + 5, -11]], dk2, 1, 0.34); pen.line([[1, -44], [1.5, -11]], dk2, 0.8, 0.22);
        if (wv) wavy(c, [[-40, -15], [0, -13.4], [44, -15]], 0.9, 6, trim, 0.8, 0.85); else for (const q of [4.4, 7]) pen.line([[-40, hem - q], [0, hem + 1.5 - q], [44, hem - q]], trim, 0.7, 0.6);
      } else if (!back) { pen.line([[-2, hem - 26], [-9, hem - 13], [-10.5, hem - 2]], dk2, 0.9, 0.3); pen.line([[8, hem - 34], [13, hem - 18], [12.5, hem - 3]], dk2, 0.9, 0.26); }
      else { pen.line([[0, sy + 8], [0.6, hem - 4]], dk2, 0.8, 0.2); pen.line([[-12, sy + 16], [-9, sy + 34], [-12, hem - 6]], dk2, 0.8, 0.28); pen.line([[13, sy + 18], [10, sy + 36], [12, hem - 8]], dk2, 0.8, 0.24); }
      if (!side && !dress && !long && overLegs) pen.line([[-W * 0.9, hem - 20], [-W * 0.4, hem - 16], [2, hem - 18]], dk2, 0.8, 0.22);
      if (back) { if (wv && !dress && overLegs) wavy(c, [[-34, hem - 3.4], [0, hem - 2.2], [34, hem - 3.4]], 0.8, 5.5, trim, 0.75, 0.7); return; }
      const nx = side ? 5 : 1;
      if (o.placket || (!wv && !fem && o.placket !== false && garment !== 'tee')) {
        const x0 = side ? 10.5 : 1.6, x1 = side ? 12 : 1.8;
        pen.line([[x0 - 2, sy + 5], [x1 - 2.2, hem]], dk2, 0.6, 0.4); pen.line([[x0 + 4, sy + 5], [x1 + 4, hem]], dk2, 0.6, 0.4);
        if (wv) wavy(c, [[x0 + 0.8, sy + 5], [x1 + 0.8, hem]], 1.9, 9, trim, 0.95, 0.95); else { pen.line([[x0, sy + 5], [x1, hem]], trim, 0.65, 0.8); pen.line([[x0 + 2, sy + 5], [x1 + 2, hem]], trim, 0.65, 0.8); }
      }
      if (o.pocket && !side) { const q = K.roundPoly([[7, sy + 23], [17.5, sy + 22.4], [17.5, sy + 33], [12.4, sy + 35.4], [7.2, sy + 33.4]], 1); c.save(); c.fillStyle = K.rgba(K.light(top, 0.25), 0.28); c.fill(q); c.restore(); pen.curve(q, dk2, 0.6, 0.45); if (wv) wavy(c, [[7.4, sy + 25.6], [17.2, sy + 25]], 0.8, 4.4, trim, 0.8, 0.95); }
      if (!dress && overLegs && !long) { if (wv) wavy(c, [[-34, hem - 3.6], [0, hem - 2.2], [36, hem - 3.6]], 0.8, 5.5, trim, 0.7, o.hemTrim ? 0.95 : 0); else if (o.hemTrim) for (const q of [3, 5]) pen.line([[-34, hem - q], [0, hem - q + 1.2], [36, hem - q]], trim, 0.65, 0.8); }
      if (o.belt) pen.line([[-30, hy - 12], [0, hy - 10], [30, hy - 12]], K.mix(top, dk2, 0.5), 5, 0.9);
    } });
  };
  // collar, drawn after the neck
  const collar = () => {
    if (pen.flat) return;
    const n = M.neck, style = o.collar || (wv ? 'band' : fem ? 'v' : garment === 'tee' ? 'round' : 'stand');
    if (o.headwear === 'scarf') return;
    // a band that hugs the neck: top edge, bottom edge
    const T = back ? [[-n - 0.4, sy - 7.4], [0.4, sy - 6], [n + 1, sy - 7.4]] : side ? [[-8.2, sy - 9.6], [-1.6, sy - 4.6], [5.4, sy - 5.6]] : [[-n - 0.6, sy - 8.4], [0.6, sy - 2.6], [n + 1.4, sy - 8.4]];
    const band = (hh, col, d = 0) => { const Bt = [[T[2][0] + 1.8, T[2][1] + hh * 0.8], [T[1][0], T[1][1] + hh], [T[0][0] - 1.8, T[0][1] + hh * 0.8]], p = new Path2D(); p.moveTo(T[0][0], T[0][1]); p.quadraticCurveTo(T[1][0], T[1][1] * 2 - (T[0][1] + T[2][1]) / 2, T[2][0], T[2][1]); p.lineTo(Bt[0][0] + d, Bt[0][1] + d); p.quadraticCurveTo(Bt[1][0], Bt[1][1] * 2 - (Bt[0][1] + Bt[2][1]) / 2 + d * 2, Bt[2][0] - d, Bt[2][1] + d); p.closePath(); pen.shape(p, col, 1); };
    const mid = (k) => K.quadPts([T[0][0] - 1.8 * k, T[0][1] + k * 6], [T[1][0], T[1][1] * 2 - (T[0][1] + T[2][1]) / 2 + k * 7.6], [T[2][0] + 1.8 * k, T[2][1] + k * 6], 10);
    if (style === 'v' && !back) {
      const v = side ? [[2, sy - 4], [8.5, sy + 11]] : [[-n - 0.2, sy - 3.4], [1.2, sy + 14], [n + 1.2, sy - 3.4]];
      if (!side) onSkin(() => pen.shape(K.roundPoly([[v[0][0], v[0][1]], [v[1][0], v[1][1]], [v[2][0], v[2][1]], [0, sy - 8]], 0.6), K.dark(skin, 0.1), 1));
      const L = (d) => (side ? [[v[0][0] - d * 0.6, v[0][1] + d * 0.4], [v[1][0], v[1][1] + d]] : null);
      for (const [d, col, w] of [[2.2, K.dark(top, 0.2), 3.6], [1.2, trim, 0.8], [3.2, trim, 0.8]]) {
        if (side) pen.line(L(d), col, w, 0.95);
        else { pen.line([[v[0][0] - d * 0.75, v[0][1] + d * 0.3], [v[1][0], v[1][1] + d]], col, w, 0.95); pen.line([[v[2][0] + d * 0.75, v[2][1] + d * 0.3], [v[1][0], v[1][1] + d]], col, w, 0.95); }
      }
      return;
    }
    if (style === 'stand') { band(9.4, K.dark(top, 0.4), 0.7); band(9, K.light(top, 0.2)); if (!back && !side) pen.line([[1.4, sy - 2], [1.6, sy + 6.6]], dk2, 0.7, 0.6); }
    else if (style === 'round') { band(5.6, K.dark(top, 0.4), 0.6); band(5.2, K.mix(top, dk, 0.35)); if (!wv && fine) pen.line(mid(1.25), trim, 0.65, 0.7); }
    else { band(8.6, K.dark(top, 0.5), 0.7); band(8.2, K.mix(top, lt, 0.4)); if (fine) wavy(ctx, mid(0.62), 0.95, 5, trim, 0.85, 1); if (!back && !side && o.placket) pen.line([[1.4, sy - 1.6], [2, sy + 6]], dk2, 0.7, 0.6); }
  };
  const neck = () => {
    const p = new Path2D(), n = M.neck; quad(p, [F.nb[0], sy + 1.5], n + 0.8, F.nt, n - 0.4); circ(p, [F.nb[0], sy + 1.5], n + 0.8); circ(p, F.nt, n - 0.4);
    onSkin(() => pen.fill(p, skin, { mottle: 0.25, grain: 0.9, inner: (c) => { P.wash(c, 0, F.nt[1] - 2, 0, F.nt[1] + 15, K.dark(skin, 0.5), 0.75, 0.05); P.wash(c, -n, 0, 2, 0, K.dark(skin, 0.4), 0.35, 0); } }));
  };

  // ----- arms -----
  const drawArm = (a, far) => {
    if (a.hide) return;
    const u = 5.8 * lk, sk = far ? K.dark(skin, 0.2) : skin, cloth = far ? K.mix(top, dk, 0.5) : top, p = new Path2D(), sr = 8.5 * lk;
    limb(p, a.S, a.E, a.W, u, u * 0.93, u * 0.72, true);
    let lines = [];
    const hs = (M.kid ? 0.9 : fem ? 0.98 : 1.1) * (M.kid ? 0.92 : 1);
    if (a.hand !== 'none' && a.hand !== 'pray') {
      const cosA = Math.cos(a.ang), roll = a.roll || (Math.abs(cosA) < 0.35 ? (back ? 1 : -1) * (a.sg > 0 || side ? 1 : -1) * (Math.sin(a.ang) > 0 ? 1 : -1) * -1 : cosA > 0 ? 1 : -1);
      lines = addHand(p, [a.W[0] - Math.cos(a.ang) * 1.2, a.W[1] - Math.sin(a.ang) * 1.2], a.ang, a.hand, roll, hs);
    }
    onSkin(() => { pen.fill(p, sk, { mottle: 0.3, grain: 0.9, inner: (c) => { const d = K.dark(sk, 0.42), x0 = Math.min(a.S[0], a.E[0], a.W[0]) - 6; P.wash(c, x0, 0, x0 + 13, 0, d, 0.4, 0); P.wash(c, 0, Math.max(a.E[1], a.W[1]) - 2, 0, Math.max(a.E[1], a.W[1]) + 12, d, 0, 0.3); } });
    if (fine && lines.length) { ctx.save(); ctx.clip(p); for (const l of lines) pen.line(l, K.dark(sk, 0.55), 0.62, 0.7); ctx.restore(); }
    if (a.hand === 'pray') prayHands(pen, [a.W[0], a.W[1]], a.ang, sk, hs * 1.12); });
    // sleeve
    const q = new Path2D(), long2 = sleeves === 'long', C = sleeves === 'short' ? lerpP(a.S, a.E, 0.7) : lerpP(a.E, a.W, sleeves === 'mid' ? 0.4 : 0.84), rc = sleeves === 'short' ? sr * 1.1 : bell && long2 ? sr * 1.16 : sr * 0.78;
    if (sleeves === 'short') { circ(q, a.S, sr); quad(q, a.S, sr, C, rc); } else limb(q, a.S, a.E, C, sr, sr * 0.9, rc);
    const A0 = sleeves === 'short' ? a.S : a.E, d = [C[0] - A0[0], C[1] - A0[1]], dl = Math.hypot(d[0], d[1]) || 1, dx = d[0] / dl, dy = d[1] / dl, cuff = (k, m = 1.1) => [[C[0] - dx * k - dy * rc * m, C[1] - dy * k + dx * rc * m], [C[0] - dx * k + dy * rc * m, C[1] - dy * k - dx * rc * m]];
    if (torsoPath && fine && !far) { ctx.save(); ctx.clip(torsoPath); const b = new Path2D(); b.rect(-80, a.S[1] + 1, 160, 200); ctx.clip(b); pen.curve(q, dk2, 2, 0.5); ctx.restore(); }     // the line where the sleeve lies on the body
    pen.fill(q, cloth, { mottle: 0.42, grain: 1.15, streak: 0.12, rot: Math.atan2(dy, dx), inner: (c) => {
      
      const e = sleeves === 'short' ? C : a.E; P.wash(c, a.S[0], a.S[1], e[0] + (e[0] - a.S[0]) * 0.5, e[1] + (e[1] - a.S[1]) * 0.5, dk, 0, 0.5);
      if (sleeves !== 'short') P.wash(c, a.E[0], a.E[1] - 5, a.E[0], a.E[1] + 10, dk, 0, 0.35);
      if (!fine) return;
      if (sleeves !== 'short') { const bn = Math.abs(Math.sin(Math.atan2(a.W[1] - a.E[1], a.W[0] - a.E[0]) - Math.atan2(a.E[1] - a.S[1], a.E[0] - a.S[0]))); if (bn > 0.4) { const m = lerpP(a.S, a.W, 0.5), v = [m[0] - a.E[0], m[1] - a.E[1]], vl = Math.hypot(v[0], v[1]) || 1; const at = (k, j) => [a.E[0] + (v[0] / vl) * k + j * (-v[1] / vl), a.E[1] + (v[1] / vl) * k + j * (v[0] / vl)]; pen.line([at(9, 0), at(2, 1.5), at(-3, 5)], dk2, 0.9, 0.5); pen.line([at(9, -1), at(3, -3), at(-1, -7)], dk2, 0.8, 0.35); } }
      if (o.cuffs) { pen.line(cuff(2.6), K.light(cloth, 0.16), 5, 0.75); pen.line(cuff(5.4), dk2, 0.7, 0.5); }
      else if (wv) wavy(c, cuff(sleeves === 'short' ? 3 : 2.6), 0.85, 4.8, trim, 0.85, 0.95);
      else { pen.line(cuff(2.4), trim, 0.65, 0.85); pen.line(cuff(4.4), trim, 0.65, 0.85); }
    } });
  };

  // ----- head -----
  const H = M;
  const hopt = { clothKeep: TOD.keep,
    a: H.ha, b: H.hb, yaw: Math.min(180, Math.abs(S.headTurn)), E: moodOf(S.expr, o, seed), skin, female: fem, seed, kid: M.kid, jaw: o.jaw || (fem ? 0.88 : M.kid ? 0.9 : 1) * (0.95 + 0.1 * K.hash(1, seed, 92)), noseK: o.nose || (M.kid ? 0.6 : (fem ? 0.84 : 1) * (0.88 + 0.24 * K.hash(2, seed, 92))), browK: M.kid ? 0.8 : 1,
    hair: o.hair || (fem ? 'long' : 'short'), hairline: o.hairline, hairColor: o.hairColor || HAIR, hairLen: o.hairLen || (o.hair === 'curlyLong' ? 2.35 : 3), hairBulk: o.hairBulk == null ? (o.hair === 'curly' ? 0.12 : o.hair === 'afro' ? 0.2 : fem ? 0.1 : 0.09) : o.hairBulk, light: K.rgb(o.hairColor || HAIR)[1] > 150, streak: o.streak,
    beard: o.beard, curlyBeard: o.curlyBeard, beardColor: o.beardColor || o.hairColor || HAIR, browColor: o.browColor || ((o.hairColor || HAIR) === GREY ? GREY : K.dark(o.hairColor || HAIR, 0.15)),
    headwear: o.headwear, headwearColor: o.headwearColor || G.scarves[0], capTrim: o.capTrim || (wv ? 'wavy' : ''), capH: o.capH, glasses: o.glasses, old: o.old || o.age === 'old', look: S.look, blink: o.blink != null ? o.blink : o.t != null ? K.blink(o.t, seed) : 0, talk: o.talking && o.t != null ? K.talking(o.t, seed) : 1,
  };
  const headXf = (fn) => { ctx.save(); ctx.translate(F.nt[0], F.nt[1]); ctx.rotate(K.rad(S.headTilt) * (S.headTurn < 0 ? -1 : 1) - K.rad(S.lean) * (S.lean > 12 ? 0.35 : 0)); const f = S.headTurn < 0 ? -1 : 1; ctx.translate(F.tw * (side ? 1.5 : 1.2), -H.hb * 0.8); if (f < 0) ctx.scale(-1, 1);
    if (pen.glow) { const m = ctx.getTransform(), b = pen.base, dt = b.a * b.d - b.b * b.c, dx = m.e - b.e, dy = m.f - b.f; pen.focus = [(dx * b.d - dy * b.c) / dt, H.ha * 1.05]; }
    pen.face = true; onSkin(fn); pen.face = false; pen.focus = [0, 27]; ctx.restore(); };
  const cowl = () => {                                      // headscarf wrapped round the neck
    if (o.headwear !== 'scarf' || S.view === 'back' && hopt.yaw > 120) return;
    const c0 = hopt.headwearColor, cd = K.dark(c0, 0.45), x0 = side ? 1.5 : 0;
    pen.fill(K.spline([[x0 - 13, sy - 11], [x0 + 1, sy - 13], [x0 + 12, sy - 11], [x0 + 15.5, sy - 3], [x0 + 12, sy + 6], [x0 + 1, sy + 10], [x0 - 13, sy + 6], [x0 - 17, sy - 2]], true, 0.95), c0, { mottle: 0.4, grain: 1.1, inner: (c) => {
      P.wash(c, 0, sy - 4, 0, sy + 10, cd, 0, 0.55); P.wash(c, 0, sy - 13, 0, sy - 6, cd, 0.55, 0); if (fine) { pen.line([[x0 - 15, sy - 4], [x0 - 2, sy + 1.5], [x0 + 13, sy - 5]], cd, 1, 0.6); pen.line([[x0 - 15, sy + 1], [x0 - 1, sy + 6], [x0 + 12, sy + 0.5]], cd, 0.9, 0.45); pen.line([[x0 - 14, sy - 7], [x0, sy - 2.8], [x0 + 13, sy - 8]], K.light(c0, 0.4), 0.9, 0.4); }
    } });
  };
  const accessories = () => {
    if (pen.flat) return;
    if (back) { if (o.bag) bag(); return; }
    const cx = side ? 9 : 0.8;
    if (o.pendant) {
      const pc = o.pendant === 'diamond' ? '#BFEFE2' : '#F6D6C8', y0 = sy + (side ? 17 : 19);
      pen.line(side ? [[-5, sy - 6], [3, sy + 5], [cx + 2, y0 - 3]] : [[-M.neck, sy - 5], [cx - 3, sy + 9], [cx, y0 - 3]], K.dark(trim, 0.35), 0.75, 0.9); if (!side) pen.line([[M.neck + 0.8, sy - 5], [cx + 3, sy + 9], [cx, y0 - 3]], K.dark(trim, 0.35), 0.75, 0.9);
      if (o.pendant === 'diamond') { pen.shape(K.roundPoly([[cx, y0 - 5], [cx + 4.6, y0], [cx, y0 + 5], [cx - 4.6, y0]], 0.5), pc); if (fine) for (const q of [-1.4, 0.4, 2.2]) pen.line([[cx - 2.4, y0 + q], [cx + 2.4, y0 + q]], '#3E9C90', 0.55, 0.8); }
      else { const d = new Path2D(), X = cx + (side ? 2 : 0); circ(d, [X, y0], 4.4); pen.fill(d, pc, { mottle: 0.2, grain: 0.5 }); if (fine) { const sp = []; for (let i = 0; i <= 26; i++) { const a = i * 0.52, rr = 0.3 + i * 0.125; sp.push([X + Math.cos(a) * rr, y0 + Math.sin(a) * rr]); } pen.line(sp, '#B8466A', 0.7, 0.95); } }
    }
    const sc = o.scarf === false ? null : o.scarf || G.scarf;
    if (sc) {
      const c0 = o.scarfColor || (typeof sc === 'string' ? sc : G.scarf || G.scarves[0]), cd = K.dark(c0, 0.42), n = M.neck, tail = new Path2D(), x0 = side ? 9 : 5, sway = o.t != null ? K.sway(o.t, 2.9, 1.2, seed % 7 / 7) : 0;
      tail.addPath(K.spline([[x0 - 4, sy], [x0 + 5, sy - 1], [x0 + 7 + sway * 0.4, sy + 20], [x0 + 6.6 + sway, sy + 39], [x0 - 2.6 + sway, sy + 40], [x0 - 3.6 + sway * 0.4, sy + 20]], true, 0.6));
      pen.fill(tail, c0, { mottle: 0.4, grain: 1.1, inner: (c) => { P.wash(c, 0, sy + 2, 0, sy + 14, cd, 0.6, 0); P.wash(c, 0, sy + 20, 0, sy + 42, cd, 0, 0.35); if (o.scarfStripe) for (const k of [-1, 1.4, 3.8]) pen.line([[x0 + k, sy], [x0 + k + sway, sy + 40]], K.light(c0, 0.5), 0.7, 0.8); else if (fine) { pen.line([[x0 + 1, sy + 6], [x0 + 1.6 + sway, sy + 36]], cd, 0.8, 0.4); for (const k of [-1, 1.4, 3.8]) pen.line([[x0 + k + sway, sy + 36], [x0 + k + sway, sy + 40]], cd, 0.7, 0.6); } } });
      const e = side ? -1.5 : 0.4;
      pen.fill(K.spline([[e - n - 3.8, sy - 9], [e, sy - 6.5], [e + n + 4.5, sy - 9], [e + n + 6.6, sy - 2], [e + n + 1, sy + 4.5], [e, sy + 7.4], [e - n - 2.4, sy + 4], [e - n - 6.6, sy - 2]], true, 0.95), c0, { mottle: 0.4, grain: 1.1, inner: (c) => { P.wash(c, 0, sy - 2, 0, sy + 8, cd, 0, 0.5); if (fine) { pen.line([[e - 14, sy - 4], [e, sy + 0.6], [e + 14, sy - 5]], cd, 0.95, 0.6); pen.line([[e - 13, sy + 1], [e, sy + 4.4], [e + 12, sy]], cd, 0.8, 0.4); if (o.scarfStripe) pen.line([[e - 14, sy - 6], [e, sy - 2], [e + 14, sy - 7]], K.light(c0, 0.5), 0.7, 0.8); } } });
    }
    if (o.bag) { pen.line(side ? [[-8, sy], [6, sy + 14], [2, sy + 40]] : [[-M.sw * 0.6, sy - 1], [-M.sw * 0.55, sy + 22], [-M.sw * 0.8, sy + 42]], '#6E4A2C', 3, 0.95); if (!side) pen.line([[M.sw * 0.56, sy - 1], [M.sw * 0.52, sy + 22], [M.sw * 0.78, sy + 42]], '#6E4A2C', 3, 0.95); }
  };
  const bag = () => {                                       // a traveller's pack
    const c0 = typeof o.bag === 'string' ? o.bag : '#9A6B3A', cd = K.dark(c0, 0.5), cx = side ? -27 : back ? 0 : -M.sw * 0.55, w = side ? 14 : 21;
    pen.fill(K.spline([[cx - w * 0.8, sy - 2], [cx, sy - 7], [cx + w * 0.8, sy - 2], [cx + w, sy + 14], [cx + w * 1.05, sy + 42], [cx + w * 0.7, sy + 54], [cx - w * 0.7, sy + 54], [cx - w * 1.05, sy + 42], [cx - w, sy + 14]], true, 0.8), c0, { mottle: 0.5, grain: 1.2, inner: (c) => { P.wash(c, 0, sy + 14, 0, sy + 56, cd, 0, 0.6); P.blob(c, cx - 5, sy + 8, w, 14, K.light(c0, 0.3), 0.4); if (fine) { pen.line([[cx - w * 1.1, sy + 18], [cx, sy + 23], [cx + w * 1.1, sy + 18]], cd, 1.2, 0.6); pen.line([[cx - 4, sy + 22], [cx - 5, sy + 50]], cd, 0.9, 0.35); } } });
  };
  const prop = () => {
    if (!o.prop) return;
    const a = S.propHand === 'B' ? F.armB : F.armF, ho = Object.assign({ t: o.t, seed, turn: (o.propTurn || 0) + (S.propRot || 0) }, o.propOpts);
    const at = o.propAt || S.propAt; let q;
    if (at) q = [at[0], sy + at[1]]; else q = [a.W[0] + Math.cos(a.ang) * 8.5, a.W[1] + Math.sin(a.ang) * 8.5];
    const ps = (o.propSize || 1) * (M.kid ? 0.86 : 1);
    if (o.prop === 'drum') pen.line(side ? [[-6, sy - 2], [8, sy + 8], [q[0] + 8, q[1] - 5]] : [[-M.neck - 4, sy - 2], [2, sy + 12], [q[0] - 12, q[1] - 4]], '#5A3A38', 1.5, 0.9);
    if (o.prop === 'lantern') { ho.turn = 0; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(-K.rad(S.lean) + (o.t != null ? K.rad(K.sway(o.t, 1.9, 4)) : 0)); held(pen, 'lantern', 0, 0, ps * 1.15, ho); ctx.restore(); return; }
    held(pen, o.prop, q[0], q[1], ps, ho);
  };

  // =================== assemble, back to front ===================
  // part: used by people_pairs to draw one arm behind or in front of somebody else
  if (o.part === 'behind' || o.part === 'onlyF') { lean(() => { if (o.part === 'onlyF') drawArm(F.armF, false); else for (const a of [F.armB, F.armF]) if (a.under && !a.hide) drawArm(a, false); }); if (S.wade) ctx.restore(); ctx.restore(); return; }
  if (o.part === 'noF') F.armF.hide = true; else if (o.part === 'body') for (const a of [F.armB, F.armF]) if (a.under) a.hide = true;
  const { armB, armF } = F, behindHead = () => headXf(() => drawHead(pen, hopt, 'behind'));
  const legsFirst = !(S.low || S.bench), propUnder = S.propAt || (S.propHand === 'B' ? armB : armF).under;
  if (back) lean(() => { if (o.prop && propUnder) prop(); if (armB.under) drawArm(armB, true); if (armF.under) drawArm(armF, true); });     // hands in front of the body are hidden by the back
  if (legsFirst && !S.wade) { drawLegs(); }
  lean(() => {
    if (!back) { if (o.bag) bag(); behindHead(); if (!armB.front) drawArm(armB, side); if (S.propBack) prop(); }
    neck(); body();
    collar(); accessories();
    if (back) { if (!armB.under) drawArm(armB, false); if (!armF.under) drawArm(armF, false); if (o.prop && !propUnder) prop(); }
  });
  if (!legsFirst) drawLegs();
  lean(() => {
    cowl(); headXf(() => drawHead(pen, hopt, 'front'));
    if (back) return;
    if (!S.propBack) prop();
    if (armB.front) drawArm(armB, false);
    drawArm(armF, false);
  });
  if (S.wade) {
    ctx.restore();
    if (!pen.flat && o.ripples !== false) for (let i = 0; i < 3; i++) {
      const u = o.t == null ? i / 3 + 0.2 : K.loop(o.t, 4.2, i / 3), w = 26 + 40 * u, al = 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.05)), p = new Path2D(); p.ellipse(hip[0], 4 + u * 2, w, 3 + 6 * u, 0, 0.15 * Math.PI, 0.85 * Math.PI); pen.curve(p, '#CFF5EE', 1.3, al);
      const p2 = new Path2D(); p2.ellipse(hip[0], 4 + u * 2, w, 3 + 6 * u, 0, 1.06 * Math.PI, 1.3 * Math.PI); pen.curve(p2, '#CFF5EE', 0.9, al * 0.6);
    }
  }
  ctx.restore();
}

// eyelids: 0 open, 1 shut. A blink about every four seconds
K.blink = (t, seed = 0) => { const p = 3.1 + (seed % 13) / 7, u = K.loop(t, p, (seed % 31) / 31) * p; return u < 0.18 ? Math.sin((u / 0.18) * Math.PI) : 0; };
// mouth opening while speaking, 0.15 .. 1
K.talking = (t, seed = 0) => 0.15 + 0.85 * K.clamp(K.noise1(t * 5.2, seed + 3) * 1.5 - 0.25) * K.smooth(0.2, 0.45, K.noise1(t * 0.9, seed + 8));

import './people_pairs.js';
import './people_crowd.js';
