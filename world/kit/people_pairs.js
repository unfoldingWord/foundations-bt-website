// people_pairs.js — two people who touch. Each helper places and draws both, because the arm of one goes behind the other and the hand comes out in front.
import { K } from './core.js';
import { G as TOD } from './grade.js';
import { Pen, nightSkin, skinKeep } from './people.js';
import { overFingers } from './people_hands.js';

// the fingers of person o (standing at x, y, h) that come from behind and lie over an edge at [X, Y]; ang in degrees on the picture
function fingers(ctx, P, x, y, h, o, [X, Y], ang, size = 1) {
  const q = K.personAt(x, y, h, o), s = q.scale * (o.female ? 0.98 : 1.1), pen = new Pen(ctx, P, o, h, x, y), k = o.keep == null ? 0.72 : o.keep;
  if (pen.flat) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(q.scale, q.scale); pen.base = ctx.getTransform(); if (pen.glow && o.dir === -1) pen.glow = { ...pen.glow, side: -pen.glow.side }; pen.focus = [(X - x) / q.scale, 9];
  K.keep(k, () => { const c = nightSkin(o.skin || '#7A4630'); K.keep(skinKeep(k), () => overFingers(pen, [(X - x) / q.scale, (Y - y) / q.scale], K.rad(ang), c, (s / q.scale) * size)); });
  ctx.restore();
}

// K.armRound(ctx, P, x, y, h, a, b, o): a stands at (x, y) with an arm round the shoulders of b, who stands beside him.
// a, b = person options. o: side 1 (b on the right of the picture) or -1, gap (px between them, .255 h), dy (b nearer: +), y2, both (b's arm is round a as well)
K.armRound = function (ctx, P, x, y, h, a, b, o = {}) {
  const side = o.side || 1, x2 = x + side * (o.gap || 0.255 * h), y2 = o.y2 != null ? o.y2 : y + (o.dy || 0);
  for (const q of [a, b]) if (q.view === 'side') throw new Error('K.armRound needs both people in view q or back');
  const outer = (q, i) => (q.shoulderF[0] * i > q.shoulderB[0] * i ? q.shoulderF : q.shoulderB);
  const arm = (p, px, py, other, ox, oy, i) => {              // the arm of p that goes behind `other`, who is on side i of p
    const F = outer(K.personAt(ox, oy, h, other), i), M = K.personAt(px, py, h, p), S = outer(M, i), key = (i === 1) === ((p.dir || 1) === 1) ? 'armF' : 'armB', T = [F[0] - i * 5 * M.scale, F[1] + 3 * M.scale];
    return { hand: [F[0] + i * 1.5 * M.scale, F[1] + 5 * M.scale], o: { ...p, [key]: { at: T, hand: 'none', reach: K.clamp(Math.hypot(T[0] - S[0], T[1] - S[1] - 8 * M.scale) / (66.5 * M.scale), 0.8, 1.12), front: false, under: true } } };
  };
  const A = arm(a, x, y, b, x2, y2, side), ang = side === 1 ? 112 : 68;
  if (o.both) { const B = arm(b, x2, y2, a, x, y, -side); K.person(ctx, P, x2, y2, h, { ...B.o, part: 'behind' }); K.person(ctx, P, x, y, h, A.o); K.person(ctx, P, x2, y2, h, { ...B.o, part: 'body' }); fingers(ctx, P, x2, y2, h, b, B.hand, 180 - ang); } else { K.person(ctx, P, x, y, h, A.o); K.person(ctx, P, x2, y2, h, b); }
  fingers(ctx, P, x, y, h, a, A.hand, ang);
};

// K.baptism(ctx, P, x, y, h, o): one person baptizes another. (x, y) = the water line under the one who is baptized.
// o: a (the one who baptizes, on the right of the picture), b (the one who is baptized), u (0 standing together, 1 leaning back to the water), dir -1 mirrors, t, water (colour of the ripples), drops
K.baptism = function (ctx, P, x, y, h, o) {
  const u = o.u == null ? 1 : K.clamp(o.u), d = o.dir || 1, s = h / 200, X = (v) => x + v * s * d, base = { shadow: false, ripples: false, view: 'side', t: o.t };
  const b = { ...o.b, ...base, dir: d, pose: { pose: 'wade', depth: K.lerp(2, 15, u), lean: K.lerp(-4, -50, u), headTilt: K.lerp(8, 16, u), headTurn: 62, expr: 'pray' }, armB: { a: [10, 60], hide: true, hand: 'none' }, armF: { to: [17, 31], hand: 'relaxed', handAng: K.lerp(-66, -106, u) }, ...o.bMore };
  const bx = X(0), ax = X(K.lerp(53, 39, u)), q = K.personAt(bx, y, h, b);
  const along = (k) => [K.lerp(q.shoulderF[0], q.head[0], k), K.lerp(q.shoulderF[1], q.head[1], k)], nape = along(K.lerp(-0.18, 0.24, u)), lean = K.lerp(-4, -50, u);
  const back = [nape[0] - 7 * s * d * Math.cos(K.rad(lean)), nape[1] - 7 * s * Math.sin(K.rad(lean))];
  const a = { ...o.a, ...base, dir: -d, pose: { pose: 'wade', depth: 0, lean: K.lerp(8, 37, u), headTilt: K.lerp(6, 2, u), headTurn: 80, expr: 'smile', look: 0.7 }, armB: { at: [nape[0], nape[1] + 3 * s], hand: 'none' }, armF: { at: [q.wristF[0] + 11 * s * d, q.wristF[1] + K.lerp(2, -5, u) * s], hand: 'grip', handAng: K.lerp(-6, 22, u) }, ...o.aMore };
  K.person(ctx, P, ax, y, h, { ...a, part: 'noF' });
  K.person(ctx, P, bx, y, h, b);
  fingers(ctx, P, ax, y, h, a, back, d === 1 ? lean * 0.75 : 180 - lean * 0.75, 0.86);
  K.person(ctx, P, ax, y, h, { ...a, part: 'onlyF' });
  // one set of ripples round both, and drops from the arm
  const col = o.water || '#CFF5EE', m = X(18), t = o.t || 0;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col;
  for (let i = 0; i < 3; i++) { const v = o.t == null ? i / 3 + 0.15 : K.loop(t, 4.6, i / 3), rx = (62 + 34 * v) * s, ry = (5 + 9 * v) * s; ctx.globalAlpha = 0.8 * Math.sin(Math.PI * Math.min(1, v * 0.96 + 0.04)); ctx.lineWidth = 1.5 * s; for (const [p0, p1] of [[0.06, 0.42], [0.5, 0.93], [1.08, 1.2], [1.8, 1.9]]) { ctx.beginPath(); ctx.ellipse(m, y + (3 + v * 2) * s, rx, ry, 0, p0 * Math.PI, p1 * Math.PI); ctx.stroke(); } }
  if (o.drops !== false) for (let i = 0; i < 4; i++) { const v = o.t == null ? 0.25 + i * 0.2 : K.loop(t, 1.5, i * 0.27), px = X([-58, -30, -17, -44][i]), y0 = y - [44, 26, 22, 30][i] * s; ctx.globalAlpha = K.smooth(0, 0.15, v) * (1 - K.smooth(0.85, 1, v)) * 0.9 * u; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(px, y0 + (y - y0) * v * v, 1.1 * s, 2.7 * s, 0, 0, 6.2832); ctx.fill(); }
  ctx.restore();
};
