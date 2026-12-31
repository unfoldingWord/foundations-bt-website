// 03 table: a shared meal inside the Tano house (episode 2). In at home.door, out at the window in the back wall.
// Everything is placed as it looks in the 16:9 hero picture: at(z, u, v) turns a point of that picture into home px of the layer at depth z.
import { K, PAL } from '../kit/index.js';

const CAM = { x: 0, y: 0, z: 500, sy: -0.08 }, H0 = 540 + CAM.sy * 1080, TALL = 420;     // hero camera; its horizon; height of a standing adult in world units
const at = (z, u, v) => [960 + (((u - 960) * (z - CAM.z)) / 1000 + CAM.x) / z * 1000, 540 + (((v - H0) * (z - CAM.z)) / 1000 + CAM.y) / z * 1000];
const sz = (z) => (z - CAM.z) / z;                           // home px per hero px on layer z
const SH = '#6B3A26', WALL = 1560, WZ = sz(WALL);
const W0 = at(WALL, 1400, 396), WIN = [W0[0], W0[1], 450 * WZ, 330 * WZ], window_ = () => K.rectPath(...WIN);

export default function (S) {
  S.haze = 0;
  const wall = (u, v) => at(WALL, u, v);

  S.layer(WALL, 'backWall', (ctx, P, env) => {
    K.wall(ctx, P, { color: '#F4DCA2', shade: '#E2B26C', hole: window_(), seed: 5, reveal: 9, beams: [[330, 470], [620, 690]], bricks: 0.8, skirt: { y: wall(0, 671)[1], h: 34, color: '#D08A5E' } });
    K.shelf(ctx, P, ...wall(360, 300), 380 * WZ, { things: [['jug', 2.0 * WZ * 1.5, { color: '#A8486A' }], ['cup', 1.9 * WZ * 1.5], ['cup', 1.9 * WZ * 1.5], ['pot', 2.1 * WZ * 1.5, { color: '#C9774A' }]] });
    K.niche(ctx, P, ...wall(700, 470), 118 * WZ, 190 * WZ, { lamp: 0.5 }); K.props.lantern(ctx, P, ...wall(700, 352), 4.2 * WZ, { t: env.t });
    K.niche(ctx, P, ...wall(1800, 440), 118 * WZ, 190 * WZ, {}); K.props.pot(ctx, P, ...wall(1800, 440), 3.4 * WZ, { color: '#A8536A' });
  }, { hole: window_ });
  S.portal('window', { z: WALL, path: window_, at: [WIN[0], WIN[1] - WIN[3] / 2] });
  S.layer(WALL - 10, 'frame', (ctx, P, env) => { K.windowFrame(ctx, P, ...WIN, { t: env.t, curtain: '#8A3A55' }); K.ceiling(ctx, P, wall(0, -26)[1], { gap: 150 }); });
  S.layer(1500, 'floor', (ctx, P, env) => {
    K.floor(ctx, P, at(1500, 0, 678)[1], { seed: 3 }); const k = sz(1500);
    K.cushion(ctx, P, ...at(1500, 300, 716), 230 * k, 62 * k, { stack: 3 }); K.props.pot(ctx, P, ...at(1500, 500, 712), 4.2 * k, { color: '#C9774A' }); K.props.basket(ctx, P, ...at(1500, 640, 726), 4 * k, { fill: 'bread' }); K.props.plantPot(ctx, P, ...at(1500, 90, 712), 4.6 * k);
  });
  S.layer(1420, 'light', (ctx, P, env) => K.emissive(() => {     // daylight that falls from the window across the wall and the floor
    const q = (u, v) => at(1420, u, v), y0 = q(0, 400)[1], y1 = q(0, 1060)[1], g = ctx.createLinearGradient(0, y0, 0, y1), al = 0.34 * (1 - env.night);
    for (const [u, k] of [[0, 0], [0.22, 0.7], [0.55, 1], [1, 0]]) g.addColorStop(u, K.rgba('#FFF1C4', al * k)); ctx.fillStyle = g;
    for (const [a0, a1, b0, b1] of [[1190, 1360, 300, 640], [1390, 1600, 700, 1120]]) for (const i of [0, 14]) ctx.fill(K.roundPoly([q(a0 + i, 400), q(a1 - i, 400), q(b1 - i * 2, 1060), q(b0 + i * 2, 1060)], 3));
  }));

  // ---- the ones who sit behind the table ----
  const M = (env, d) => (env.aspect === 'm' ? d : 0);           // a small shift in 9:16, where the camera stands farther to the right
  const DOWN = (base) => ({ base, lookY: 0.95, open: 0.92 });      // eyes on the glass
  const who = (ctx, P, z, u, v, name, o) => K.person(ctx, P, ...at(z, u, v), (TALL / z) * 1000 * (o.k || 1), K.cast(name, { shadow: SH, ...o }));
  S.layer(1260, 'rowBack', (ctx, P, env) => {
    const w = K.gesture(env.s, 1.8, 6, 0.9), lean = 5 * w;       // they bend a little toward the water while it falls
    who(ctx, P, 1260, 1108, 738, 'plum', { pose: 'kneelUp+clasp', dir: 1, t: env.t, k: 0.95, expr: DOWN('smile'), look: 0.8, headTilt: 8 + lean, lean: lean * 0.5 });
    who(ctx, P, 1260, 1006 + M(env, -14), 742, 'scarf', { pose: 'sit', dir: 1, t: env.t, k: 1.04, expr: DOWN('calm'), look: 0.8, headTilt: 5 + lean, headTurn: 50 });
    who(ctx, P, 1260, 1244 + M(env, -26), 742, 'maiMan', { pose: 'kneelUp+rest', dir: 1, t: env.t, k: 0.93, expr: DOWN('smile'), look: 0.8, headTilt: 9 + lean, lean: lean * 0.5 });
  });
  S.layer(1180, 'rowMid', (ctx, P, env) => {
    const lean = 5 * K.gesture(env.s, 1.6, 5.8, 0.9);
    who(ctx, P, 1180, 1172 + M(env, -4), 780, 'curly', { pose: 'sit+heart', dir: 1, t: env.t, headTilt: 5 + lean, expr: DOWN('smile'), look: 0.8 });
    who(ctx, P, 1180, 1326 + M(env, -46), 776, 'elder', { pose: 'sit', dir: 1, t: env.t, k: 1.07, headTilt: 8 + lean, expr: DOWN('smile'), look: 0.6 });
  });
  // ---- table, food, water; the old Mai man at its right end ----
  const TZ = 1040, tk = sz(TZ), [tx, ty] = at(TZ, 1336, 948), T = [tx, ty, 890 * tk, 232 * tk, 62 * tk], on = (u, v) => K.tableTop(...T, u, v);
  const POUR = { t0: 1, t1: 6.6, from: 0.05, to: 0.88 };
  S.layer(TZ, 'table', (ctx, P, env) => {
    K.rug(ctx, P, ...at(TZ, 1336, 930), 1660 * tk, 330 * tk, { color: '#A8425E' });
    K.lowTable(ctx, P, ...T, { color: '#7E4E32' });
    const s = (q) => q * tk;
    const cup = (u, v) => K.props.cup(ctx, P, ...on(u, v), s(4.2)), plate = (u, v, k, food, seed) => K.props.plate(ctx, P, ...on(u, v), s(k), { food, seed });
    cup(-0.56, 0.12); cup(-0.16, 0.1); plate(-0.36, 0.3, 3.6, 'berries', 3); plate(0.04, 0.3, 3.7, 'bread', 2); plate(0.6, 0.42, 3.5, 'dates', 6);
    cup(-0.12, 0.6); plate(-0.42, 0.74, 4.5, 'bread', 1); plate(0.02, 0.92, 4.3, 'fruit', 4); plate(0.5, 0.94, 4.2, 'berries', 8);
    // the old Mai man pours: the jug tips, the water falls, the glass fills, the jug comes back up
    const q = K.pourState({ ...POUR, t: env.s }), tip = q.tilt, me = (u) => K.cast('maiElder', { shadow: SH, dir: -1, t: env.t, cushion: '#C2607C', pose: { ...K.act.pour(u, { legs: 'sit' }), headTilt: 12 }, look: 0.9, prop: 'jug', propSize: 1.12, armF: { to: [K.lerp(38, 50, u), K.lerp(10, -50, u)], hand: 'hold', handAng: -10 + 30 * u }, armB: { idle: true }, expr: DOWN('smile') });
    const [mx, my] = at(TZ, 1774, 950), mh = (TALL / TZ) * 1000, full = K.personAt(mx, my, mh, me(1)).spout, now = K.personAt(mx, my, mh, me(tip)).spout, gx = full[0] - s(3), gy = on(0, 0.66)[1], GS = s(5), top = gy - GS * (1.2 + 14.2 * q.level);
    if (q.flow > 0.01) K.waterStream(ctx, now[0], K.lerp(now[1], top, q.tail), gx, K.lerp(now[1], top + GS * 2, q.head), { t: env.t, w: s(14), color: '#6CCBE0' });
    K.props.glass(ctx, P, gx, gy, GS, { level: q.level, t: env.t, stir: q.flow * q.head });
    K.person(ctx, P, mx, my, mh, me(tip));
    who(ctx, P, TZ, 950 - M(env, 52), 950, 'maiWoman', { pose: 'sit+cup', prop: 'cup', view: 'side', dir: 1, t: env.t, cushion: '#C2607C', headTilt: 9, look: 0.6, expr: DOWN('smile') });
  });
  S.layer(1150, 'lamp', (ctx, P, env) => K.hangLamp(ctx, P, ...at(1150, 806, 8), 2.3 * sz(1150), { t: env.t }));
  // things on the floor nearer to the door: passed on the way in, and what lies under the words in 9:16
  const fl = (z, x) => [960 + (x / z) * 1000, 540 + 230000 / z];
  S.layer(745, 'tea', (ctx, P, env) => {
    const k = 1000 / 745, [x, y] = fl(745, env.aspect === 'd' ? -430 : 215), w = 190 * k, d = 38 * k, h = 30 * k, on2 = (u, v) => K.tableTop(x, y, w, d, h, u, v);
    K.lowTable(ctx, P, x, y, w, d, h, { cloth: '#A8425E', seed: 9 }); K.props.kettle(ctx, P, ...on2(-0.42, 0.66), 1.5 * k, { t: env.t, steam: true }); K.props.cup(ctx, P, ...on2(0.3, 0.45), 1.45 * k); K.props.cup(ctx, P, ...on2(0.62, 0.8), 1.45 * k);
  });
  S.layer(705, 'mat', (ctx, P) => {                            // the woven mat inside the door, seen on the way in and under the words in 9:16
    const q = (u, z) => [1262 + (u * 118000) / z, fl(z, 0)[1]], band = (z0, z1, x0, x1) => K.roundPoly([q(x0, z1), q(x1, z1), q(x1, z0), q(x0, z0)], 2);
    P.blob(ctx, ...q(0, 612), 270, 40, '#5E3420', 0.35);
    P.fill(ctx, band(560, 665, -1, 1), '#2A7F78', { mottle: 0.5, streak: 0.4, inner: (c) => { for (const [a, b, col] of [[568, 575, '#F0D2A0'], [580, 596, '#A8425E'], [602, 606, '#F0D2A0'], [615, 619, '#F0D2A0'], [626, 642, '#A8425E'], [648, 655, '#F0D2A0']]) { c.fillStyle = col; c.fill(band(a, b, -2, 2)); } } });
  }, { near: 24 });
  S.layer(700, 'sandals', (ctx, P) => {                        // left at the door, lying on the mat
    const k = 1000 / 700, one = (X, Y, a, c) => { ctx.save(); ctx.translate(X, Y); ctx.scale(k, k * 0.42); ctx.rotate(a); P.blob(ctx, 2, 4, 15, 31, '#4E2A1E', 0.4); P.fill(ctx, K.spline([[-9, -21], [0, -29], [10, -21], [8, 3], [8, 23], [0, 29], [-8, 23], [-7, 2]], true, 0.9), c, { mottle: 0.5, inner: (q) => P.blob(q, -2, -12, 6, 10, K.light(c, 0.4), 0.6) }); P.fill(ctx, K.spline([[-11, -6], [0, -17], [12, -6], [11, 2], [0, -9], [-10, 2]], true, 0.6), K.dark(c, 0.5), { mottle: 0.4 }); ctx.restore(); };
    for (const [x, y, a, c] of [[70, 0, 0.12, '#5E3A5E'], [102, 3, 0.02, '#5E3A5E'], [160, 8, -0.2, '#8A3A55'], [193, 4, -0.06, '#8A3A55'], [252, -2, 0.1, '#7A4A2E'], [286, 4, 0.24, '#7A4A2E']]) one(fl(700, x + 34)[0], fl(616, 0)[1] + y * k * 0.7, a, c);
  }, { near: 24 });
  S.layer(560, 'jars', (ctx, P) => {                           // by the door: 9:16 sees much floor on the way in; they are out of the picture at the hero shot
    const k = 1000 / 560, at2 = (x, z) => [fl(560, x)[0], fl(z, 0)[1]];
    K.props.pot(ctx, P, ...at2(-136, 585), 2.7 * k, { color: '#A8536A' }); K.props.pot(ctx, P, ...at2(-76, 572), 1.9 * k, { color: '#C9774A' }); K.props.basket(ctx, P, ...at2(-108, 548), 1.9 * k, { fill: 'fruit' });
  }, { near: 30, when: (env) => env.aspect === 'm' });
  S.layer(1012, 'sun', (ctx, P, env) => K.emissive(() => {       // the same daylight, very soft, over the people
    const q = (u, v) => at(1012, u, v), [, y0] = q(0, 240), [, y1] = q(0, 1000), g = ctx.createLinearGradient(0, y0, 0, y1), al = 0.035 * (1 - env.night);
    for (const [u, k] of [[0, 0], [0.4, 1], [1, 0]]) g.addColorStop(u, K.rgba('#FFF3C8', al * k)); ctx.fillStyle = g;
    for (const [a0, a1, b0, b1] of [[1330, 1500, 860, 1120], [1580, 1660, 1250, 1370]]) for (let i = 0; i < 5; i++) ctx.fill(K.roundPoly([q(a0 + i * 9, 240), q(a1 - i * 9, 240), q(b1 - i * 13, 1000), q(b0 + i * 13, 1000)], 3));   // several inside each other: no hard edge
  }));
  S.layer(1000, 'air', (ctx, P, env) => K.dust(ctx, ...at(1000, 800, 200), 700 * sz(1000), 500 * sz(1000), env.t, { alpha: 0.4, size: 1.3 }));

  // from outside in the sun the room looks dark; it opens to the eye as the camera comes near (and until then the four on the road are not seen twice)
  const shade = (env) => 1 - (env.aspect === 'm' ? K.smooth(0.61, 0.74, env.into) : K.smooth(0.59, 0.71, env.into));
  S.layer(40, 'shade', (ctx, P, env) => { ctx.save(); ctx.globalAlpha *= shade(env); ctx.fillStyle = '#7A4636'; ctx.fillRect(-9000, -9000, 20000, 20000); ctx.restore(); }, { dist: 1000, when: (env) => shade(env) > 0.004 });

  S.shot('d', 'in', { x: 4, y: -6, z: 200 });
  S.shot('d', 'hero', { ...CAM, x: 30, z: 458 });
  S.shot('d', 'hold', { x: 42, y: -6, z: 495, sy: -0.083 });
  S.shot('d', 'rise', { x: 190, y: -52, z: 704, sy: -0.09 }, 0.906);   // forward at eye level, all faces in the picture, then quickly up over them: every face passes the edge within a third of a second
  S.shot('d', 'out', { x: 330, y: -225, z: 1100, sy: 0 });
  S.shot('m', 'in', { x: 135, y: -6, z: 265, sy: -0.1 });
  S.shot('m', 'hero', { x: 214, y: 0, z: 382, sy: -0.13 });
  S.shot('m', 'rise', { x: 285, y: -200, z: 610, sy: -0.09 }, 0.87);
  S.shot('m', 'out', { x: 330, y: -232, z: 1100, sy: 0 });
}
