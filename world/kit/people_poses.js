// people_poses.js — poses as data, the solver that turns them into joints, blending, and time-driven actions.
//
// Figure space: ground point (0,0), y up is negative, a standing adult is 200 units tall, the figure faces +x.
// Arms: angles in degrees, 0 = hanging down, 90 = horizontal, 180 = straight up.
//   In the 'q' and 'back' views they open AWAY from the body on their own side (B = screen left, F = screen right).
//   In the 'side' view they swing FORWARD for both arms (F = near arm, drawn over the body; B = far arm, behind it).
// An arm marked `idle` has nothing to do: it hangs when the figure is upright and lies in the lap when it sits, kneels or crouches.
import { K } from './core.js';

// ---------- arm sets: q (three-quarter and back) and side (profile). Any arm set fits any legs. ----------
// { a: [upper, fore] } or { to: [x, y below the shoulder line] }; hand, handAng (degrees, 0 = +x, 90 = down), front
const both = (B, F, more) => Object.assign({ armB: B, armF: F }, more);
const IB = { a: [9, 4], idle: true }, SB = { a: [2, 10], idle: true };    // idle arm: q / back, and side
const HID = { a: [10, 60], hand: 'none', hide: true };                    // the far arm in profile when the near one covers it
export const ARMS = {
  rest: { q: both(IB, IB), side: both(SB, { a: [-4, 12], idle: true }) },
  clasp: { q: both({ to: [-6, 56], front: true, hand: 'relaxed', handAng: 30 }, { to: [8, 57], hand: 'relaxed', handAng: 152 }), side: both(HID, { to: [15, 57], hand: 'relaxed', handAng: 8 }) },
  talk: { q: both(IB, { a: [30, 118], hand: 'open' }), side: both(SB, { a: [22, 112], hand: 'open' }), expr: 'talk' },
  explain: { q: both({ a: [26, 100], hand: 'open' }, { a: [28, 108], hand: 'open' }), side: both({ a: [38, 98], hand: 'open' }, { a: [18, 104], hand: 'open' }), expr: 'talk' },
  welcome: { q: both({ a: [58, 100], hand: 'open' }, { a: [58, 100], hand: 'open' }), side: both({ a: [74, 104], hand: 'open' }, { a: [48, 88], hand: 'open' }), expr: 'laugh' },
  wave: { q: both(IB, { a: [66, 164], hand: 'spread' }), side: both(SB, { a: [70, 150], hand: 'spread' }), expr: 'smile' },
  point: { q: both(IB, { a: [66, 92], hand: 'point' }), side: both(SB, { a: [70, 92], hand: 'point' }), expr: 'talk' },
  pointUp: { q: both(IB, { a: [30, 158], hand: 'point' }), side: both(SB, { a: [26, 152], hand: 'point' }), expr: 'talk' },
  cheer: { q: both({ a: [142, 170], hand: 'spread' }, { a: [138, 166], hand: 'spread' }), side: both({ a: [150, 172], hand: 'spread' }, { a: [128, 162], hand: 'spread' }), expr: 'laugh' },
  worship: { q: both({ a: [64, 150], hand: 'open' }, { a: [62, 146], hand: 'open' }), side: both({ a: [82, 150], hand: 'open' }, { a: [60, 142], hand: 'open' }), expr: 'pray' },
  clap: { q: both({ to: [-3, 33], hand: 'edge', handAng: -68, front: true }, { to: [11, 33], hand: 'edge', handAng: -112, roll: -1 }), side: both({ to: [25, 27], hand: 'edge', handAng: -74 }, { to: [20, 28], hand: 'edge', handAng: -66 }), expr: 'laugh' },
  cross: { q: both({ a: [10, -94], front: true, hand: 'none', under: true }, { a: [12, -103], hand: 'relaxed', handAng: 203, under: true }), side: both({ to: [17, 38], hand: 'none', reach: 0.9 }, { to: [13, 31], hand: 'grip', handAng: -28, reach: 0.86 }) },
  hips: { q: both({ a: [46, -36], hand: 'relaxed', handAng: 62, front: true }, { a: [46, -36], hand: 'relaxed', handAng: 118 }), side: both(SB, { a: [-46, 34], hand: 'relaxed', handAng: 60 }) },
  pray: { q: both({ to: [-2, 24], hand: 'none', front: true }, { to: [7, 24], hand: 'pray', handAng: -84 }), side: both(HID, { to: [18, 25], hand: 'pray', handAng: -72 }), expr: 'pray', headTilt: 11 },
  think: { q: both({ to: [13, 40], front: true, hand: 'relaxed', handAng: 0 }, { a: [24, 210], reach: [0.75, 1.1], under: true, hand: 'fist', handAng: -116 }), side: both({ to: [15, 42], hand: 'none' }, { to: [17, 8], hand: 'fist', handAng: -104 }), expr: 'puzzled' },
  heart: { q: both(IB, { to: [4, 24], hand: 'relaxed', handAng: 192 }), side: both(SB, { to: [12, 31], hand: 'relaxed', handAng: -62 }), expr: 'smile' },
  offer: { q: both({ to: [22, 40], front: true, hand: 'open', handAng: -4 }, { to: [42, 38], hand: 'open', handAng: -4 }), side: both({ a: [46, 82], hand: 'open' }, { a: [34, 78], hand: 'open' }), expr: 'smile' },
  shoulder: { q: both(IB, { to: [50, 6], hand: 'relaxed', handAng: 42 }), side: both(SB, { a: [78, 96], hand: 'relaxed', handAng: 40 }), expr: 'smile' },
  // holding things: `propAt` is relative to the shoulder line; a prop without propAt sits in the hand of armF
  hold: { q: both({ to: [-13, 44], front: true, hand: 'hold', handAng: -18 }, { to: [16, 44], hand: 'hold', handAng: 198 }, { propAt: [1.5, 41] }), side: both({ a: [26, 78], hand: 'hold' }, { a: [14, 84], hand: 'hold' }, { propAt: [27, 36] }), headTilt: 7 },
  cup: { q: both(IB, { to: [36, 30], hand: 'hold', handAng: -14 }), side: both(SB, { a: [18, 100], hand: 'hold' }) },
  drink: { q: both(IB, { a: [30, 207], reach: [0.72, 1.12], under: true, hand: 'hold', handAng: -116 }), side: both(SB, { to: [27, 4], hand: 'hold', handAng: -112 }, { propRot: -34 }), headTilt: -5 },
  phone: { q: both({ to: [-2, 42], front: true, hand: 'relaxed', handAng: -20 }, { to: [35, 25], hand: 'hold', handAng: -58 }), side: both({ to: [18, 50], hand: 'relaxed', handAng: 0 }, { a: [20, 108], hand: 'hold', handAng: -58 }), headTilt: 9 },
  // a book open in one hand and a word with the other: prop 'book' or 'bookOpen'. The book stays with arm B.
  teach: { q: both({ to: [-17, 50], front: true, hand: 'hold', handAng: -14 }, { a: [30, 112], hand: 'open' }, { propAt: [1, 41], propRot: -9, propHand: 'B' }), side: both({ to: [27, 45], hand: 'hold', handAng: -6 }, { a: [26, 116], hand: 'open' }, { propAt: [32, 34], propRot: 8, propHand: 'B' }), expr: 'talk', headTilt: 4 },
  tap: { q: both({ to: [-10, 43], front: true, hand: 'hold', handAng: -20 }, { to: [18, 30], hand: 'point', handAng: 150 }, { propAt: [-1, 40] }), side: both({ a: [30, 82], hand: 'hold' }, { a: [22, 100], hand: 'point', handAng: 20 }, { propAt: [29, 36] }), headTilt: 9 },
  carry: { q: both({ to: [-19, 47], front: true, hand: 'hold', handAng: 62 }, { to: [22, 47], hand: 'hold', handAng: 118 }, { propAt: [1.5, 60] }), side: both({ a: [28, 74], hand: 'hold' }, { a: [18, 76], hand: 'hold' }, { propAt: [30, 54] }) },
  hipCarry: { q: both({ to: [-30, 52], front: true, hand: 'hold', handAng: 40 }, IB, { propAt: [-25, 58], propBack: true }), side: both(SB, { to: [14, 50], hand: 'hold', handAng: 70 }, { propAt: [6, 62] }) },
  headCarry: { q: both({ a: [140, 196], hand: 'hold' }, IB, { propAt: [2, -53] }), side: both(SB, { a: [136, 196], hand: 'hold' }, { propAt: [4, -53] }) },
  lantern: { q: both(IB, { a: [30, 74], hand: 'hold' }), side: both(SB, { a: [34, 76], hand: 'hold' }) },
  drum: { q: both({ to: [-14, 47], front: true, hand: 'edge', handAng: 14 }, { to: [38, 48], hand: 'edge', handAng: 166, bend: 1, reach: 0.82, roll: -1 }, { propAt: [13, 58] }), side: both({ to: [22, 43], hand: 'edge', handAng: 10 }, { to: [12, 45], hand: 'edge', handAng: 8 }, { propAt: [31, 55] }), expr: 'smile' },
  pour: { q: both({ to: [22, 50], front: true, hand: 'open', handAng: 12 }, { to: [40, 14], hand: 'hold', handAng: -10 }), side: both({ a: [40, 70], hand: 'open' }, { a: [58, 118], hand: 'hold', handAng: 6 }), headTilt: 9 },
  pick: { q: both({ to: [18, 56], front: true, hand: 'relaxed', handAng: 40 }, { to: [38, 50], hand: 'relaxed', handAng: 52 }), side: both({ a: [44, 58], hand: 'relaxed' }, { a: [30, 50], hand: 'relaxed' }), headTilt: 13, lean: 9 },
  embrace: { q: both({ a: [50, 104], hand: 'open' }, { a: [62, 92], hand: 'open' }), side: both({ a: [86, 98], hand: 'relaxed' }, { a: [70, 90], hand: 'relaxed' }), expr: 'smile' },
  lap: { q: both({ to: [-25, 57], front: true, hand: 'relaxed', handAng: 118 }, { to: [28, 57], hand: 'relaxed', handAng: 62 }), side: both({ a: [16, 58], hand: 'relaxed', handAng: 30 }, { a: [8, 60], hand: 'relaxed', handAng: 30 }) },
};

// ---------- legs: joints per figure type. hip = pelvis centre; each leg = knee, ankle, foot angle (0 flat, + toe down) ----------
// seat: height of the seat in figure units (bench 46, cushion 16); ph: walk phase 0..1
const L1 = 44, L2 = 43;
export const LEGS = {
  stand: (o) => (o.view === 'side'
    ? { hip: [0, -93], B: { h: [2, 0], k: [4, -50], a: [3, -7], f: 0 }, F: { h: [-1, 0], k: [0, -50], a: [-3, -7], f: 0 } }
    : { hip: [0, -93], B: { h: [-9, 0], k: [-9.5, -50], a: [-10, -7], f: 0 }, F: { h: [9, 0], k: [9.5, -50], a: [9.5, -7], f: 0 } }),
  walk: (o) => {
    const ph = o.ph == null ? 0.06 : o.ph, sw = o.view === 'side' ? 0.6 : 5.5, A = 34 * (o.stride == null ? 1 : o.stride);
    const foot = (p) => {                                // one foot over a cycle: on the ground for .6, swinging for .4
      p -= Math.floor(p);
      if (p < 0.6) { const u = p / 0.6, x = A * (1 - 2 * u), h = K.smooth(0.72, 1, u); return { x: x + h * 5, y: -7 - 11 * h, f: K.lerp(-16, 0, K.smooth(0, 0.14, u)) + 40 * h }; }
      const u = (p - 0.6) / 0.4, e = u * u * (3 - 2 * u), lift = Math.sin(Math.PI * u);
      return { x: K.lerp(-A + 5, A, e), y: -7 - 9 * lift - 11 * (1 - K.smooth(0, 0.6, u)), f: K.lerp(40, -16, K.smooth(0.05, 0.8, u)) };
    };
    const c = Math.cos(ph * 4 * Math.PI), hip = [1, -91.5 - 2.6 * (0.5 - 0.5 * c) * (A / 34)];
    const leg = (p, side) => { const q = foot(p); return { h: [side, 0], a: [q.x + side * 0.7, q.y], f: q.f, solve: true }; };
    return { hip, B: leg(ph + 0.5, sw), F: leg(ph, -sw), ph };
  },
  step: () => ({ hip: [0, -91], B: { h: [-9, 0], k: [-14, -49], a: [-18, -7], f: 0 }, F: { h: [9, 0], k: [20, -54], a: [17, -7], f: 0 } }),
  dance: (o) => { const s = K.sway(o.ph || 0, 1, 1); return { hip: [3 * s, -88 - 3 * Math.abs(s)], B: { h: [-9, 0], a: [-14, -7 - 14 * Math.max(0, s)], f: 24 * Math.max(0, s), solve: true, bend: 1 }, F: { h: [9, 0], a: [14, -7 - 14 * Math.max(0, -s)], f: 24 * Math.max(0, -s), solve: true, bend: -1 } }; },
  sit: (o) => (o.view === 'side'
    ? { hip: [-8, -14], B: { h: [2, 0], k: [34, -15], a: [2, -6], f: 0 }, F: { h: [0, 1], k: [30, -11], a: [-4, -4], f: 0 }, low: true }
    : { hip: [0, -15], B: { h: [-9, 1], k: [-38, -12], a: [10, -4], f: 0 }, F: { h: [9, 1], k: [38, -12], a: [-8, -7], f: 0 }, low: true }),
  bench: (o) => { const s = o.seat == null ? 46 : o.seat, r = Math.sqrt(Math.max(0, 1 - ((s - 6) / 46) ** 2)) * 30, d = o.view === 'side' ? 3 : 8; return { hip: [-6, -s - 9], B: { h: [2 + d / 2, 0], k: [32 + d * 0.6, -Math.max(s, 34) - 9], a: [32 + r + d * 0.8, -8], f: 0 }, F: { h: [-d / 2, 1], k: [30 - d * 0.6, -Math.max(s, 34) - 6], a: [29 + r - d * 0.6, -6], f: 0 }, bench: s }; },
  kneel: (o) => ({ hip: [-7, -31], B: { h: [3, 0], k: [27, -12], a: [-20, -14], f: 98 }, F: { h: [-2, 1], k: [22, -9], a: [-26, -13], f: 98 }, low: true }),
  kneelUp: () => ({ hip: [-2, -52], B: { h: [5, 0], k: [9, -11], a: [-28, -14], f: 98 }, F: { h: [-4, 1], k: [2, -9], a: [-35, -13], f: 98 }, low: true }),
  crouch: () => ({ hip: [-9, -47], B: { h: [4, 0], k: [27, -47], a: [24, -7], f: 0 }, F: { h: [-3, 2], k: [3, -9], a: [-34, -13], f: 95 }, low: true }),
  wade: (o) => ({ hip: [0, -16 + (o.depth || 0)], wade: true, B: { h: [-8, 0], k: [-8, 30], a: [-8, 60], f: 0 }, F: { h: [8, 0], k: [8, 30], a: [8, 60], f: 0 } }),
};

// where an idle hand rests when the figure is low: x from the middle of the figure, y from the hips (up is negative). [q arm B, q arm F, side arm B, side arm F]; [x, y, hand angle]
const LAP = {
  sit: [[-27, -1, 112], [28, -1, 64], [25, -7, 20], [19, -6, 24]], kneel: [[-3, -1, 58], [29, 3, 50], [27, 2, 30], [20, 1, 34]], kneelUp: [[-17, 10, 78], [17, 9, 74], [12, 6, 74], [5, 9, 82]],
  crouch: [[-4, -1, 40], [36, -8, 40], [32, -9, 26], [25, -8, 30]], bench: [[0, -9, 32], [27, -9, 34], [29, -10, 20], [22, -9, 24]],
};

// ---------- named poses = legs + arms + a few numbers ----------
const P0 = (legs, arms, more) => Object.assign({ legs, arms }, more);
export const POSES = {
  back: P0('stand', 'rest', { view: 'back' }),
  walk: P0('walk', 'rest', { lean: 3, swing: 1 }),
  pick: P0('stand', 'pick', { view: 'side', lean: 16 }),
  dance: P0('dance', 'cheer', {}),
  kneel: P0('kneel', 'pray', { lean: 5 }),
  sit: P0('sit', 'clasp', {}),
  sitRest: P0('sit', 'lap', {}),
  listen: P0('stand', 'clasp', {}),
};
for (const k in LEGS) if (!POSES[k]) POSES[k] = P0(k, 'rest', {});
for (const k in ARMS) if (!POSES[k]) POSES[k] = P0('stand', k, {});
K.POSES = POSES; K.ARMS = ARMS; K.LEGS = LEGS;

// 'sit+talk' = legs (and lean, view) of the first, arms, face and head of the second
export function parsePose(p) {
  if (p == null) p = 'stand';
  if (typeof p !== 'string') return p;
  const parts = p.split('+').map((s) => s.trim());
  const base = POSES[parts[0]];
  if (!base) throw new Error(`unknown pose "${parts[0]}". Poses: ${Object.keys(POSES).join(', ')}`);
  if (parts.length === 1) return base;
  const A = ARMS[parts[1]] ? { arms: parts[1] } : (POSES[parts[1]] && { arms: POSES[parts[1]].arms });
  if (!A) throw new Error(`unknown arms "${parts[1]}". Arms: ${Object.keys(ARMS).join(', ')}`);
  return Object.assign({}, base, { expr: undefined, headTilt: undefined }, A);
}

// ---------- expressions: numbers, so they can be blended ----------
// brow height, tilt (+ inner ends up = worried), asym (one brow up), open (eyelids 0..1.2), smileEye (closed eyes curve up),
// curve (mouth corners), mo (mouth opening), round (o-shaped), mx (mouth pulled sideways), lookY
const E = (o) => Object.assign({ brow: 0, tilt: 0, asym: 0, open: 1, smileEye: 0, curve: 0.45, mo: 0, round: 0, mx: 0, lookY: 0 }, o);
export const EXPR = (K.EXPRESSIONS = {
  calm: E({}), smile: E({ brow: 0.15, open: 0.88, curve: 1 }), laugh: E({ brow: 0.4, open: 0, smileEye: 1, curve: 1, mo: 1 }), happy: E({ brow: 0.35, open: 0.95, curve: 1, mo: 0.8 }),
  talk: E({ brow: 0.2, curve: 0.7, mo: 0.6 }), puzzled: E({ brow: 0.1, tilt: 0.35, asym: 0.8, open: 0.95, curve: -0.35, mx: 0.25 }), discouraged: E({ brow: 0, tilt: 1, open: 0.72, curve: -0.9, lookY: 0.7 }),
  pray: E({ open: 0, curve: 0.35, brow: -0.1 }), surprised: E({ brow: 1, open: 1.22, curve: 0.1, mo: 0.75, round: 1 }), focus: E({ brow: -0.35, open: 0.75, curve: 0.15, lookY: 0.6 }), sing: E({ brow: 0.5, tilt: 0.3, open: 0, curve: 0.4, mo: 0.85, round: 0.6 }),
});
export function exprOf(e) {
  if (e == null) return EXPR.calm;
  if (typeof e === 'string') { if (!EXPR[e]) throw new Error(`unknown expression "${e}". Expressions: ${Object.keys(EXPR).join(', ')}`); return EXPR[e]; }
  if (e.blend) return lerpNum(exprOf(e.blend[0]), exprOf(e.blend[1]), e.blend[2]);
  return Object.assign({}, exprOf(e.base), e);
}
const lerpNum = (a, b, u) => { const o = {}; for (const k in a) o[k] = typeof a[k] === 'number' ? K.lerp(a[k], b[k], u) : (u < 0.5 ? a[k] : b[k]); return o; };

// ---------- the solver ----------
export function ik(S, T, l1, l2, bend) {
  let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy) || 1e-6;
  const max = (l1 + l2) * 0.997;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const min = Math.abs(l1 - l2) + 0.5; if (d < min) { dx *= min / d; dy *= min / d; d = min; }
  const a = Math.atan2(dy, dx), c = K.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), b = Math.acos(c) * bend;
  return { E: [S[0] + Math.cos(a + b) * l1, S[1] + Math.sin(a + b) * l1], W: [S[0] + dx, S[1] + dy] };
}
const wrap = (d) => d - 360 * Math.round(d / 360);
// → { u, f: angles, l1, l2, hd: hand angle relative to the forearm (deg), hand, front, roll }. sg = +1 when positive angles go to +x
function solveArm(A, S, sg, M, toBody) {
  let u, f, l1 = M.arm1, l2 = M.arm2;
  if (A.to || A.at) {
    const T = A.at ? toBody(A.at) : [A.to[0] * M.wk, M.sy + A.to[1]];
    const d = Math.hypot(T[0] - S[0], T[1] - S[1]), rk = A.reach || K.clamp(d / ((l1 + l2) * 0.84), 0.66, 1);
    l1 *= rk; l2 *= rk;
    // elbows hang down and out: away from the body when the hand is in front of it, below the arm when it reaches out
    let bend = A.bend;
    if (!bend) bend = M.side ? 1 : sg * (T[0] - S[0]) > 14 ? sg : -sg;
    const r = ik(S, T, l1, l2, bend);
    u = Math.atan2(sg * (r.E[0] - S[0]), r.E[1] - S[1]) * 180 / Math.PI;
    f = Math.atan2(sg * (r.W[0] - r.E[0]), r.W[1] - r.E[1]) * 180 / Math.PI;
  } else { u = A.a[0]; f = A.a[1]; const k = Array.isArray(A.reach) ? A.reach : [A.reach || 1, A.reach || 1]; l1 *= k[0]; l2 *= k[1]; }      // reach [upper, fore]: an arm that points at us or away looks shorter
  if (u < -130) u += 360;
  f = u + wrap(f - u);
  // hand angle: given as an absolute screen angle for dir 1; stored relative to the forearm so that it blends
  const foreAbs = Math.atan2(Math.cos(K.rad(f)), sg * Math.sin(K.rad(f))) * 180 / Math.PI;
  const hd = A.handAng != null ? wrap(A.handAng - foreAbs) : 0;
  return { u, f, l1, l2, hd, hand: A.hand || 'relaxed', front: A.front, roll: A.roll, hide: A.hide, under: A.under != null ? A.under : !!A.to };
}
const lerpArm = (a, b, t) => ({ u: K.lerp(a.u, b.u, t), f: K.lerp(a.f, b.f, t), l1: K.lerp(a.l1, b.l1, t), l2: K.lerp(a.l2, b.l2, t), hd: K.lerp(a.hd, a.hd + wrap(b.hd - a.hd), t), hand: (t < 0.5 ? a : b).hand, front: (t < 0.5 ? a : b).front, roll: (t < 0.5 ? a : b).roll, hide: (t < 0.5 ? a : b).hide, under: (t < 0.5 ? a : b).under });
const lerpPt = (a, b, t) => [K.lerp(a[0], b[0], t), K.lerp(a[1], b[1], t)];

const UPRIGHT = new Set(['stand', 'step', 'walk', 'dance']);
export const YAW = { q: 42, side: 90, back: 180, front: 0 };

// raw pose spec → plain numbers for this figure. M = body measures, o = person options
export function solve(spec, M, o, over) {
  if (spec && spec.blend) {
    const [a, b, u] = spec.blend, A = solve(a, M, o, over), B = solve(b, M, o, over), t = K.clamp(u), N = t < 0.5 ? A : B, F = t < 0.5 ? B : A;
    if (A.type !== B.type && !(UPRIGHT.has(A.type) && UPRIGHT.has(B.type))) throw new Error(`a blend cannot go from "${A.type}" legs to "${B.type}" legs: the body would tear. Blend only between poses on the same legs, for example K.blend('sit', 'sit+talk', u), or between ${[...UPRIGHT].join(', ')}. To show somebody getting up, let the camera look away between the two poses.`);
    const leg = (p, q) => ({ h: lerpPt(p.h, q.h, t), k: lerpPt(p.k, q.k, t), a: lerpPt(p.a, q.a, t), f: K.lerp(p.f, q.f, t) });
    const out = Object.assign({}, N, { hip: lerpPt(A.hip, B.hip, t), lean: K.lerp(A.lean, B.lean, t), headTilt: K.lerp(A.headTilt, B.headTilt, t), headTurn: K.lerp(A.headTurn, B.headTurn, t), look: K.lerp(A.look, B.look, t), expr: lerpNum(A.expr, B.expr, t) });
    out.legB = leg(A.legB, B.legB); out.legF = leg(A.legF, B.legF);
    if (A.view === B.view) { out.armB = lerpArm(A.armB, B.armB, t); out.armF = lerpArm(A.armF, B.armF, t); } else { out.armB = N.armB; out.armF = N.armF; }
    if (A.propAt && B.propAt) out.propAt = lerpPt(A.propAt, B.propAt, t); else if (!N.propAt && F.propAt) out.propAt = undefined;
    out.propRot = K.lerp(A.propRot || 0, B.propRot || 0, t);
    return out;
  }
  let p = Object.assign({}, parsePose(typeof spec === 'object' && spec ? spec.pose || spec : spec));
  if (spec && typeof spec === 'object' && spec.pose) Object.assign(p, spec);
  if (over) Object.assign(p, over);
  if (o.arms) p.arms = o.arms;
  const view = o.view || p.view || 'q', side = view === 'side';
  const armsName = p.arms || 'rest';
  const AS = typeof armsName === 'string' ? ARMS[armsName] : armsName.q ? armsName : { q: armsName, side: armsName };
  if (!AS) throw new Error(`unknown arms "${armsName}". Arms: ${Object.keys(ARMS).join(', ')}`);
  const arms = side ? AS.side : AS.q;
  const lf = LEGS[p.legs || 'stand']; if (!lf) throw new Error(`unknown legs "${p.legs}". Legs: ${Object.keys(LEGS).join(', ')}`);
  const lg = lf({ view, ph: p.ph != null ? p.ph : o.ph, seat: o.seat != null ? o.seat : p.seat, stride: p.stride, depth: o.depth != null ? o.depth : p.depth });
  const lk = M.legK, hip = [lg.hip[0], (lg.hip[1]) * (lg.low || lg.wade ? 1 : lk)];
  const leg = (q) => {
    const h = [hip[0] + q.h[0] * M.hk, hip[1] + q.h[1]]; let a = [q.a[0], q.a[1]], k = q.k && [q.k[0], q.k[1] * (lg.low || lg.wade ? 1 : lk)];
    if (q.solve) { const r = ik(h, a, L1 * lk, L2 * lk, q.bend || -1); k = r.E; a = r.W; }
    return { h, k, a, f: q.f };
  };
  const lean = (p.lean == null ? AS.lean || 0 : p.lean) + (o.lean || 0) + M.stoop;
  const mm = Object.assign({}, M, { sy: hip[1] - M.torso, side });
  const cl = Math.cos(K.rad(lean)), sl = Math.sin(K.rad(lean));
  const toBody = ([X, Y]) => { const q = M.toFig([X, Y]), dx = q[0] - hip[0], dy = q[1] - hip[1]; return [dx * cl + dy * sl, hip[1] - dx * sl + dy * cl]; };   // undo the lean
  const out = {
    view, hip, type: p.legs || 'stand', low: !!lg.low, wade: !!lg.wade, bench: lg.bench, legB: leg(lg.B), legF: leg(lg.F), lean, ph: lg.ph,
    headTilt: (p.headTilt == null ? AS.headTilt || 0 : p.headTilt) + (o.headTilt || 0),
    headTurn: o.headTurn != null ? o.headTurn : p.headTurn != null ? p.headTurn : YAW[view],
    look: o.look != null ? o.look : p.look != null ? p.look : 0.45 + 0.5 * (K.hash(9, M.seed || 0, 77) - 0.6),
    expr: exprOf(o.expr || (p.expr !== undefined ? p.expr : AS.expr)), propAt: p.propAt || arms.propAt, propBack: p.propBack || arms.propBack, propRot: p.propRot != null ? p.propRot : arms.propRot || 0, propHand: o.propHand || p.propHand || arms.propHand || 'F', sy: mm.sy,
  };
  const Sb = side ? [M.shSide + 4, mm.sy + 11] : [-(M.sw - 6), mm.sy + 11], Sf = side ? [M.shSide - 1, mm.sy + 11] : [M.sw - 6.6, mm.sy + 11];
  let ab = p.armB || arms.armB, af = p.armF || arms.armF;
  if (o.armB) ab = Object.assign({}, o.armB.to || o.armB.at || o.armB.a ? {} : ab, o.armB);
  if (o.armF) af = Object.assign({}, o.armF.to || o.armF.at || o.armF.a ? {} : af, o.armF);
  // idle arms: into the lap when the figure is low; when it stands they differ a little from person to person
  if (o.propHand === 'B' && ab.idle && o.prop) ab = side ? { to: [24, 40], hand: 'hold', handAng: -20 } : { to: [-4, 42], front: true, hand: 'hold', handAng: -34 };
  const low = LAP[p.legs], H = (i) => K.hash(i, M.seed || 0, 77) - 0.5;
  const idle = (A, i) => {
    if (!A.idle) return A;
    if (low && (lg.low || lg.bench)) { const q = low[(side ? 2 : 0) + i]; return { to: [q[0], M.torso + q[1]], hand: 'relaxed', handAng: q[2], front: true, under: view === 'back' }; }
    if (p.swing || side) return A;
    return { a: [A.a[0] + 3 * H(i + 1), A.a[1] - 3 + 13 * H(i + 3)], idle: true };
  };
  if (ab.idle && af.idle && !side && !p.swing && !lg.low && !lg.bench && !lg.wade) { out.lean += 1.6 * H(7); out.headTilt += 4 * H(8); }
  ab = idle(ab, 0); af = idle(af, 1);
  out.armB = solveArm(ab, Sb, side ? 1 : -1, mm, toBody); out.armF = solveArm(af, Sf, 1, mm, toBody);
  if (p.swing) {                                           // arms counter the legs of the walk cycle
    const s = Math.cos((lg.ph || 0) * 2 * Math.PI) * 24 * p.swing;
    const sw = (A, k) => { if (Math.abs(A.u) <= 12.5 && !A.under) { A.u += k; A.f += k * 0.8 + Math.abs(k) * 0.35; } };   // only arms that hang free
    sw(out.armF, side ? -s : -s * 0.32 + 2); sw(out.armB, side ? s : -s * 0.32 + 2); if (!side) { out.armF.f += Math.max(0, s) * 0.2 + Math.max(0, -s) * 0.9; out.armB.f -= Math.max(0, s) * 0.8; }
  }
  return out;
}

// ---------- blending ----------
// K.blend('listen', 'talk', u): a pose u of the way from one to the other. Use it as `pose`. Poses may be names, objects or blends.
K.blend = (a, b, u) => ({ blend: [a, b, K.clamp(u)] });
// K.poseKeys([[0, 'listen'], [1.2, 'wave'], [2.4, 'listen']], t): eased from key to key
K.poseKeys = (keys, t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return K.blend(keys[i - 1][1], keys[i][1], K.smooth(keys[i - 1][0], keys[i][0], t));
  return keys[keys.length - 1][1];
};

// ---------- time-driven actions: K.act.name(t, opts) → pose. Pure functions of t. ----------
const A2 = (n, k) => ARMS[n][k];
K.act = {
  // distance driven walk: no sliding feet when the figure moves `dist` px and is h px tall (one cycle = .567 h)
  walk: (dist, h, o = {}) => Object.assign({ pose: o.pose || 'walk', legs: 'walk', ph: dist / (h * (o.cycle || 0.567)) + (o.phase || 0), swing: 1, lean: 3 }, o.arms ? { arms: o.arms } : {}, o.view ? { view: o.view } : {}),
  walkInPlace: (t, o = {}) => K.act.walk((t / (o.period || 1.15)) * 0.567, 1, o),
  wave: (t, o = {}) => { const s = K.sway(t, o.period || 0.9, 16, o.phase || 0); return { pose: o.pose || 'wave', arms: 'wave', armF: { a: [68, 160 + s], hand: 'spread', handAng: undefined } }; },
  talk: (t, o = {}) => { const a = K.wander(t, o.seed || 1, 1.4, 1), b = K.wander(t, (o.seed || 1) + 9, 1.7, 1); return { pose: `${o.legs || 'stand'}+explain`, armF: { a: [28 + 8 * a, 108 + 24 * b], hand: 'open' }, armB: o.two ? { a: [22 + 7 * b, 92 + 22 * a], hand: 'open' } : { a: [10, 6], idle: true }, headTilt: 3 * a }; },
  clap: (t, o = {}) => {                                  // palms meet at the breastbone and part by a hand's width
    const g = Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * (t / (o.period || 0.7) + (o.phase || 0))), 0.75), q = g * 8;
    return { pose: o.legs || 'stand', arms: { ...ARMS.clap, side: both({ to: [25 + g * 7, 27 + g * 5], hand: 'edge', handAng: -74 + g * 22 }, { to: [20 - g * 3, 28 + g * 9], hand: 'edge', handAng: -66 + g * 26 }),
      q: both({ to: [-3 - q, 33 + g * 3], hand: 'edge', handAng: -68 + g * 8, front: true }, { to: [11 + q, 33 + g * 3], hand: 'edge', handAng: -112 - g * 8, roll: -1 }) } };
  },
  cheer: (t, o = {}) => { const s = K.sway(t, o.period || 1.4, 8, o.phase || 0), q = K.sway(t, (o.period || 1.4) * 0.5, 6, o.phase || 0); return { pose: `${o.legs || 'stand'}+cheer`, armB: { a: [142 + s, 168 + s + q], hand: 'spread' }, armF: { a: [138 - s, 166 - s + q], hand: 'spread' }, headTilt: -4 + s * 0.3 }; },
  dance: (t, o = {}) => { const ph = t / (o.period || 1.5) + (o.phase || 0), s = K.sway(ph, 1, 1); return { pose: 'dance', ph, lean: 4 * s, headTilt: -4 * s, armB: { a: [118 + 24 * s, 158 + 18 * s], hand: 'spread' }, armF: { a: [118 - 24 * s, 158 - 18 * s], hand: 'spread' } }; },
  drum: (t, o = {}) => {                                  // hands alternate, each on its own side of the skin: a fast fall, a slow lift
    const beat = (p) => { p -= Math.floor(p); return Math.pow(Math.sin(Math.PI * Math.pow(p, 1.35)), 1.2); }, per = o.period || 0.8, a = beat(t / per + (o.phase || 0)), b = beat(t / per + 0.5 + (o.phase || 0));
    const D = ARMS.drum; return { pose: o.legs || 'stand', headTilt: K.sway(t, per, 3), arms: { ...D, side: { ...D.side, ...both({ to: [22 - 2 * a, 43 - 24 * a], hand: 'edge', handAng: 10 - 44 * a }, { to: [12 - 2 * b, 45 - 24 * b], hand: 'edge', handAng: 8 - 44 * b }) },
      q: { ...D.q, ...both({ to: [-14 - 3 * a, 47 - 24 * a], hand: 'edge', handAng: 14 - 50 * a, front: true }, { to: [38 + 3 * b, 48 - 24 * b], hand: 'edge', handAng: 166 + 50 * b, bend: 1, reach: 0.82, roll: -1 }) } } };
  },
  pour: (u, o = {}) => ({ pose: `${o.legs || 'stand'}+pour`, propRot: 66 * K.smooth(0, 1, u), armF: { to: [40, 26 - 16 * K.smooth(0, 1, u)], hand: 'hold', handAng: -10 + 30 * K.smooth(0, 1, u) } }),
  pick: (t, o = {}) => { const p = t / (o.period || 2.4) + (o.phase || 0), a = Math.sin(2 * Math.PI * p), b = Math.cos(2 * Math.PI * p); return { pose: 'pick', armF: { a: [32 + 9 * a, 54 + 24 * a], hand: 'relaxed' }, armB: { a: [44 + 7 * b, 62 + 18 * b], hand: 'relaxed' }, headTilt: 13 + 2 * a }; },
  nod: (t, o = {}) => ({ pose: o.pose || 'listen', headTilt: (o.base || 4) + 5 * Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * t / (o.period || 1.6)), 2) }),
};
