// 01 church: the gathering place of the Tano church, beside the first houses, under a big round tree. Morning.
// Left of the trunk a few people sit round a large open book they can hardly understand; right of it the four leaders pray.
import { K } from '../kit/index.js';

const H = 262;                                                              // height of an adult on the people layer
const HILL = [[-1500, 1040], [500, 930], [860, 850], [1010, 770], [1120, 716], [1250, 676], [1360, 600], [1450, 548], [1560, 520], [1660, 430], [1760, 372], [1900, 342], [2050, 260], [2250, 214], [2700, 150], [3400, 100]];
const SHORE = [[-1500, 716], [-400, 726], [100, 742], [420, 752], [700, 744], [900, 716], [1200, 690], [1700, 700], [2400, 690], [3400, 700]];
const YARD = [[-1500, 900], [-300, 872], [200, 846], [560, 812], [800, 790], [1100, 778], [1500, 776], [1900, 786], [2500, 820], [3400, 880]];
const GREEN = [[-1500, 960], [-300, 900], [200, 862], [560, 822], [840, 800], [1150, 792], [1500, 794], [1800, 806], [2300, 850], [3400, 940]];
const FRONT = [[-1500, 1010], [-200, 926], [240, 900], [560, 908], [900, 926], [1250, 930], [1600, 916], [2000, 910], [3300, 990]];

// --- the reading group: a tight ring, everybody bent over the open book ---
function readers(ctx, P, env) {
  const t = env.t, s = env.s, q = K.gesture(s, 1.4, 5.4, 0.8), shake = K.gesture(s, 0.4, 3.0, 0.6), line = K.clamp((s - 2.2) / 2.6);
  K.person(ctx, P, 1076, 842, H, K.cast('tanoBoy', { t, pose: 'sit', dir: -1, expr: { base: 'puzzled', lookY: 1.9, open: 0.52 }, headTurn: 44, headTilt: 17, lean: 8, look: 1 }));
  K.person(ctx, P, 1004, 846, H, K.cast('youth', { t, pose: 'sitRest', dir: -1, expr: { base: 'puzzled', lookY: 1.9, open: 0.4, brow: -0.4 }, headTurn: 46, headTilt: 23 + K.sway(t, 5, 2), lean: 7, look: 0.6 }));
  K.rug(ctx, P, 1002, 888, 214, 40, { color: '#C24A72', band: '#F3DDB4' });
  K.cushion(ctx, P, 1002, 894, 98, 22, { color: '#8A3A55', stripe: '#F3DDB4' });
  K.props.book(ctx, P, 1002, 880, 1.8, { color: '#6E3A5E' });
  K.person(ctx, P, 896, 890, H, K.cast('baldPlum', { t, view: 'side', pose: 'sit', dir: 1, expr: { base: 'discouraged', lookY: 1.9, open: 0.52 }, headTilt: 27, lean: 9, look: 0.6, headTurn: 78 + 12 * Math.sin(s * 3.1) * shake }));
  // she follows a line of the page with her finger and cannot make it out
  const page = [1058 - 26 * q + 20 * line, 872 - 14 * q];
  K.person(ctx, P, 1132, 890, H * 0.98, K.cast('wrap', { t, pose: 'sit', dir: -1, expr: { base: 'puzzled', lookY: 1.9, open: 0.52 }, headTilt: 25, headTurn: 56, lean: 7, look: 1, armF: { at: page, hand: 'point' } }));
}
// --- grandma and a child, close behind the readers ---
function family(ctx, P, env) {
  const t = env.t, u = K.gesture(env.s, 2.2, 5.6, 0.7);
  K.person(ctx, P, 926, 818, H * 0.98, K.cast('grandma', { t, pose: 'listen', dir: 1, expr: { base: 'calm', brow: 0.3 }, headTilt: 11, headTurn: 48 }));
  K.person(ctx, P, 858, 832, H, K.cast('tanoGirl', { t, pose: 'listen', dir: 1, expr: 'calm', headTilt: 4 - 11 * u, look: 0.5 }));
}
// --- the four leaders pray, shoulder to shoulder ---
function leadersBack(ctx, P, env) {
  const t = env.t, n = K.sway(t, 5.2, 1.6);
  K.person(ctx, P, 1456, 822, H * 0.98, K.cast('scarf', { t, pose: 'stand+pray', dir: -1, expr: 'pray', headTilt: 13 - n }));
  K.person(ctx, P, 1376, 822, H * 1.02, K.cast('elder', { t, pose: 'stand+pray', dir: 1, expr: 'pray', headTilt: 15 + n }));
}
function leadersFront(ctx, P, env) {
  const t = env.t, n = K.sway(t, 6, 1.6, 1);
  K.person(ctx, P, 1312, 882, H, K.cast('plum', { t, pose: 'kneel', dir: 1, expr: 'pray', headTilt: 12 + n }));
  K.person(ctx, P, 1516, 884, H, K.cast('curly', { t, view: 'side', pose: 'kneel', dir: -1, expr: 'pray', headTilt: 11 - n }));
}

// --- the tree: the kit's trunk and dark inner crown, and over it seven overlapping masses of leaves that catch the light ---
const TREE = [1238, 806, 760];
const LEAF = [[235, -4, 330, 220, '#4B9E48', 'flat', -1, 3], [-228, 14, 340, 214, '#4FA348', 'flat', 1, 5], [196, -118, 330, 230, '#58AB48', 'dome', -1, 11], [-170, -104, 350, 236, '#60B24A', 'dome', 1, 7], [20, -172, 380, 230, '#6ABA4C', 'cloud', 1, 13], [118, 34, 300, 176, '#55A848', 'flat', 1, 17], [-70, 26, 330, 190, '#69B84A', 'dome', -1, 21]];
function bigTree(ctx, P, env) {
  const [x, y, h] = TREE, r = K.rng(31), cy = y - h * 0.665;
  P.blob(ctx, x, y + 46, 480, 74, '#1C6A46', 0.55); P.blob(ctx, x + 40, y + 30, 330, 46, '#17583F', 0.45);
  K.shadeTree(ctx, P, x, y, h, { seed: 8, widthK: 0.98, shade: 0.6, color: '#3F8E48' });
  LEAF.forEach(([a, b, w, q, color, shape, flip, seed], i) => {
    const X = x + a + K.sway(env.t, 5 + (i % 3), 1.6, i * 0.3), Y = cy + b;
    K.leaves(ctx, P, X, Y, w, q, { color, shape, flip, seed, dark: K.mix(color, '#1D6E48', 0.7), flecks: 10, tilt: K.sway(env.t, 7, 0.006, i * 0.2) });
  });
  for (let i = 0; i < 40; i++) {                               // spots of morning light that come through the leaves
    const X = x + r.range(-1, 1) * 400, Y = y + 14 + r() * 84, q = r.range(7, 22), on = 0.26 + 0.12 * Math.sin(env.t * 0.9 + i * 1.7);
    P.blob(ctx, X, Y, q * 1.5, q * 0.42, '#E4F58E', on);
  }
}
// trodden earth where the path reaches the people: it thins out into the grass between the two groups
function worn(ctx, P, env) {
  const pts = WAY.worn.pts(env.aspect), X = pts[4][0];
  P.blob(ctx, X - 14, 892, 170, 26, '#DCD79A', 0.55); P.blob(ctx, X + 40, 880, 330, 20, '#D5DB8E', 0.4);
  K.road(ctx, P, pts, { seed: 9 });
  K.sponge(ctx, P, X - 20, 896, 130, 16, '#DCD79A', 0.6, { seed: 6 }); K.sponge(ctx, P, X - 70, 906, 90, 10, '#DCD79A', 0.4, { seed: 4 });
}
// --- the path: one road over several swells of ground ---
// Each piece starts where the piece behind it goes down behind this crest, as seen from the camera of this frame, and eases back to its own course further down.
// So the pieces meet at every ridge, whatever the camera does. z, dist = of the layer; ridge = its crest; back = the piece behind; pts [x, y, width].
const wide = (a, pts, k, y0, y1) => (a === 'm' ? pts.map(([x, y, w]) => [x, y, w * (1 + k * K.smooth(y0, y1, y))]) : pts);
const NEAR = [[-1500, 1080], [200, 1070], [640, 1096], [1100, 1122], [1500, 1106], [2000, 1060], [3400, 1090]], NEARY = (a) => (a === 'd' ? 0 : 400);
const nearRidge = (a) => NEAR.map(([x, y]) => [x, y + NEARY(a)]);
const MEAD = [[-1500, 900], [-300, 850], [300, 830], [900, 826], [1400, 816], [2000, 800], [3400, 820]];
const SLOPE = [[-1500, 800], [-200, 800], [400, 822], [900, 836], [1500, 822], [2100, 800], [3400, 790]];
const FAR = [[-3400, 560], [-1500, 520], [-700, 560], [-150, 520], [240, 536], [600, 576], [900, 566], [1300, 520], [2200, 470], [3600, 480]];
const WAY = {
  worn: { z: 1130, dist: 1130, pts: (a) => { const X = a === 'd' ? 1264 : 1172; return [[X - 40, 866, 6], [X - 36, 880, 26], [X - 24, 900, 48], [X - 6, 930, 72], [X, 965, 84], [X - 10, 1060, 110]]; } },
  front: { z: 850, dist: 850, ridge: () => FRONT, back: 'worn', ease: 200, pts: (a) => wide(a, [[1236, 900, 70], [1222, 934, 82], [1192, 980, 102], [1140, 1050, 130], [1085, 1240, 210], [1180, 1420, 280], [1060, 1700, 380], [980, 2700, 800]], 0.28, 980, 1240) },
  near: { z: 560, dist: 560, ridge: nearRidge, back: 'front', ease: 260, pts: (a) => { const Y = NEARY(a); return [[1108, 1070 + Y, 150], [1106, 1120 + Y, 168], [1100, 1180 + Y, 200], [1128, 1480 + Y * 0.6, 330], [1040, 1800 + Y, 470], [960, 2900 + Y, 1100]]; } },
  wayHouse: { z: -300, dist: 1000, ridge: () => MEAD, back: 'near', ease: 160, pts: () => [[934, 796, 56], [930, 822, 64], [920, 870, 88], [965, 945, 134], [1020, 1030, 186], [985, 1240, 300], [1040, 1560, 460], [1000, 2700, 1000]] },
  slope: { z: -950, dist: 1000, ridge: () => SLOPE, back: 'wayHouse', ease: 160, pts: () => [[905, 806, 66], [890, 838, 74], [850, 880, 110], [900, 980, 190], [1010, 1160, 320], [940, 1560, 560], [900, 2700, 1100]] },
  // the road of 02_mai's hillB layer (its local z -1650), written in this set's coordinates, and the piece that brings it over the last hill to the village
  mai: { z: 5750, dist: 1000, pts: (a) => [[930, 640, 58], [920, 690, 80], [950, 760, 124], [955, 850, 180], [900, 970, 240], [860, 1200, 380], [950, 1700, 640], [900, 2600, 1100]].map(([x, y, w]) => [x + 700 + (a === 'm' ? -10 : 40), y - 40, w]) },
  over: { z: 3260, dist: 3260, ridge: () => FAR, back: 'mai', ease: 90, pts: () => [[925, 560, 16], [940, 590, 19], [985, 622, 23], [1040, 660, 28], [1080, 700, 33], [1120, 760, 42]] },
};
function roadAt(pts, y) {                                      // centre, width and slant of a road at height y
  const s = K.sample(pts.map((p) => [p[0], p[1]]), false, 6), n = s.length - 1; let i = 0;
  while (i < n - 1 && s[i + 1][1] < y) i++;
  const [a, b] = [s[i], s[i + 1]], u = K.clamp((y - a[1]) / (b[1] - a[1] || 1)), v = (i + u) / 6, j = Math.min(pts.length - 2, Math.floor(v));
  return { x: K.lerp(a[0], b[0], u), w: K.lerp(pts[j][2], pts[j + 1][2], v - j), m: K.clamp((b[0] - a[0]) / (b[1] - a[1] || 1), -1.2, 1.2) };
}
function wayPts(name, env, O) {
  const q = WAY[name], own = q.pts(env.aspect); if (!q.back) return own;
  const b = WAY[q.back], bp = wayPts(q.back, env, O), cx = env.cam.x - O[0], cy = env.cam.y - O[1], cz = env.cam.z - O[2], d = q.z - cz, e = b.z - cz, ridge = q.ridge(env.aspect);
  if (d < 20 || e < 20) return own;
  let X = own[1][0], Y, r; const k = (d * b.dist) / (e * q.dist);
  for (let i = 0; i < 6; i++) {
    Y = K.ridgeY(ridge, X); r = roadAt(bp, 540 + ((((Y - 540) * q.dist) / 1000 - cy) * (e / d) + cy) * (1000 / b.dist));
    X = K.clamp(960 + (((((r.x - 960) * b.dist) / 1000 - cx) * d) / e + cx) * (1000 / q.dist), own[1][0] - 260, own[1][0] + 260);
  }
  const o = roadAt(own, Y), W = r.w * k, u = q.ease * 0.16;
  return [[X - r.m * u, Y - u, W * 0.97], [X, Y, W]].concat(own.filter((p) => p[1] > Y + u).map(([x, y, w]) => { const f = 1 - K.smooth(Y, Y + q.ease, y); return [x + (X - o.x) * f, y, w * K.lerp(1, W / o.w, f)]; }));
}
// a path drawn inside its own ground, so that it goes over the crest and is not cut off square
const way = (P, name, env, O, seed) => (c) => K.road(c, P, wayPts(name, env, O), { seed });
// loose stands of grass with a few flowers, scattered over a slope: [x, y, size]
function stands(ctx, P, list, t) {
  for (const [x, y, w] of list) {
    P.blob(ctx, x, y - w * 0.02, w * 0.72, w * 0.2, '#3F9A45', 0.5);
    K.grass(ctx, P, x, y, w, w * 0.42, { n: 16, seed: Math.round(x + y), t, colors: ['#2F8547', '#4C9E49', '#7CC24A'] });
    for (let i = 0; i < 4; i++) K.star(ctx, x + (K.hash(i, x, 1) - 0.4) * w * 1.7, y + (K.hash(i, y, 2) - 0.5) * w * 0.5, w * 0.07 * (0.8 + 0.5 * K.hash(i, x, 3)), { seed: i + Math.round(x), color: (i + Math.round(x)) % 3 ? '#F6F1CF' : '#E0607E' });
  }
}
// grass that breaks the line of a crest
function crest(ctx, P, ridge, x0, x1, step, h, t, seed) {
  const r = K.rng(seed); for (let x = x0; x < x1; x += step * r.range(0.5, 1.5)) { const X = x, y = K.ridgeY(ridge, X) + h * 0.12; K.grass(ctx, P, X, y, h * r.range(1.2, 3), h * r.range(0.45, 1), { n: 9, seed: seed + Math.round(X), t, colors: ['#3E9A46', '#62B44C', '#8CCB4E'] }); }
}
// bushes, long grass and a stone grown together, so that no foot is a straight line
function clump(ctx, P, x, y, w, seed, t, o = {}) {
  const d = o.d || 1, h = w * 0.36, g = ['#1F6B42', '#2C7A3F', '#4C9E49'];
  K.grass(ctx, P, x - d * w * 0.52, y + h * 0.06, w * 0.4, h * 0.9, { seed, t, colors: g });
  K.fgBush(ctx, P, x + d * w * 0.3, y - h * 0.04, w * 0.6, h * 0.72, { seed: seed + 1, kind: 'lobes', color: '#2E8550', t });
  K.fgBush(ctx, P, x, y, w * 0.76, h, { seed, flowers: o.flowers == null ? 5 : o.flowers, color: '#1F7048', t });
  if (o.rock) K.rocks(ctx, P, x - d * w * 0.46, y + h * 0.16, w * 0.32, seed);
  for (let i = 0; i < 5; i++) K.grass(ctx, P, x + (i - 2) * w * 0.2, y + h * (0.16 + 0.07 * K.hash(i, seed, 2)), w * 0.24, h * (0.2 + 0.2 * K.hash(i, seed, 1)), { seed: seed + i, n: 9, t, colors: ['#2C7A3F', '#4C9E49', '#7CC24A'] });
}
// a few leaves come down slowly
function falling(ctx, P, env) {
  const r = K.rng(5);
  for (let i = 0; i < 7; i++) {
    const per = r.range(7, 11), u = K.loop(env.t, per, r()), x0 = [850, 960, 1075, 1130, 1420, 1625, 1680][i], X = x0 + Math.sin(u * 9 + i) * 24 + u * 40, Y = 560 + u * (270 + r() * 40), s = r.range(4, 6), al = K.smooth(0, 0.08, u) * (1 - K.smooth(0.9, 1, u));
    ctx.save(); ctx.translate(X, Y); ctx.rotate(Math.sin(u * 14 + i) * 0.9); ctx.fillStyle = K.rgba(i % 3 ? '#8CCB45' : '#D9E36A', al); ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.42, 0, 0, 6.3); ctx.fill(); ctx.restore();
  }
}
// gulls over the bay
function gulls(ctx, env) {
  for (let i = 0; i < 4; i++) {
    const X = 330 + i * 46 + K.sway(env.t, 17, 50, i * 0.12), Y = 566 + (i % 2) * 15 - i * 4 + K.sway(env.t, 6, 4, i * 0.3), s = 9 - (i % 3), f = 0.55 + 0.45 * Math.sin(env.t * 4.2 + i * 1.9);
    ctx.fillStyle = '#F6FBF0'; for (const d of [-1, 1]) ctx.fill(K.taper([[X, Y], [X + d * s * 0.6, Y - s * 0.55 * f], [X + d * s * 1.3, Y - s * 0.2 * f]], s * 0.3));
  }
}

export default function (S) {
  // ---------------- the bay on the left, with the far shore ----------------
  const far = FAR;
  S.layer(3260, 'bay', (ctx, P, env) => {
    // blue-green by the water, turning yellow-green towards the crest, where the country of the Mai begins
    K.ground(ctx, P, far, 0, '#9ADB7C', { color2: '#5FBC78', depth: 150, light: '#CDF1AE', shade: '#49A886', inner: (c) => {
      for (let i = 0; i < 14; i++) P.line(c, far.map(([x, y]) => [x, y + 2]), '#AEDC52', 236 - i * 17, 0.1);
      for (let i = 0; i < 9; i++) { const x = 60 + i * 190; K.sponge(c, P, x, K.ridgeY(far, x) + 50 + 34 * K.hash(i, 1, 3), 120, 20, i % 2 ? '#B4DF62' : '#78C66E', 0.4, { seed: i, rot: -0.08 }); }
      way(P, 'over', env, S.origin, 4)(c);
    } });
    const onWay = (x, y) => x > 870 && x < 1130 && Math.abs(x - 925 - (y - 560) * 1.15) < 44;
    K.hillMarks(ctx, P, far, { seed: 14, depth: 74, cell: 130, size: 0.55, color: '#58AD74', light: '#D5F4B8', tree: 0.4, treeH: [30, 66], treeColor: '#2F9A74', tuft: 0.2, scallop: 0, mound: 0.3, bush: 0.22, avoid: onWay });
    for (const [x, y, w, sd] of [[886, 584, 34, 3], [1006, 606, 40, 7], [1100, 592, 46, 5], [742, 600, 40, 9], [1210, 560, 50, 2]]) K.bush(ctx, P, x, y, w, w * 0.42, { seed: sd, color: '#4FA85E' });
    K.teardrop(ctx, P, 978, 594, 50, { seed: 9, color: '#3E9B5A' }); K.teardrop(ctx, P, 1002, 598, 36, { seed: 23, color: '#58A848' });
    K.house(ctx, P, 250, 622, 122, 42, { seed: 5, door: null, windows: [[0.2, 0.62], [0.36, 0.62], [0.8, 0.62]], winSize: 9 });
    K.house(ctx, P, 520, 626, 84, 34, { seed: 9, door: 'rect', doorX: 0.7, doorW: 11, doorH: 17, windows: [[0.25, 0.62]], winSize: 8 });
    for (const [x, w] of [[222, 70], [390, 56], [506, 44], [612, 60]]) K.bush(ctx, P, x, 628, w, w * 0.36, { seed: x, color: '#3FA075' });
    K.bay(ctx, P, [[-6000, 640, 1.2], [-600, 640, 1.2], [300, 638, 1.2], [640, 644, 1.4], [826, 670, 1.7], [928, 732, 1.9], [950, 812, 1.8], [700, 880, 1.4], [0, 920, 1], [-6000, 930, 1]], { t: env.t, beach: 34, shallow: 26, far: 0.5, seed: 4 });
    K.boat(ctx, P, 330, 690, 74, { people: 2, t: env.t }); K.boat(ctx, P, 690, 724, 84, { t: env.t, seed: 4, sail: true });
    gulls(ctx, env);
  }, { haze: 0.5 });
  // ---------------- the village climbs the hill on the right ----------------
  S.layer(3150, 'village', (ctx, P, env) => {
    K.ground(ctx, P, HILL, 0, '#8FD36C', { color2: '#4BA656', depth: 420, light: '#C6EB8C' });
    K.hillMarks(ctx, P, HILL, { seed: 21, depth: 420, cell: 140, color: '#3C9556', bush: 0.3, scallop: 0.3 });
    K.village(ctx, P, 1090, 806, { rows: 8, rowH: 62, stepX: 44, scale: 0.98, seed: 77, xEnd: 2700, gap: 0.38, ridge: HILL, vis: env.vis });
  });
  // ---------------- meadow down to the shore ----------------
  S.layer(2100, 'shore', (ctx, P, env) => {
    K.treeGroup(ctx, P, -210, K.ridgeY(SHORE, -210) + 10, 230, { seed: 5 }); K.roundTree(ctx, P, 200, K.ridgeY(SHORE, 200) + 10, 176, { seed: 3, shape: 'dome' });
    K.teardrop(ctx, P, 760, K.ridgeY(SHORE, 760) + 8, 170, { seed: 41, color: '#3A9649' }); K.teardrop(ctx, P, 838, K.ridgeY(SHORE, 838) + 10, 118, { seed: 44, color: '#58A848' });
    K.treeGroup(ctx, P, 1960, K.ridgeY(SHORE, 1960) + 10, 220, { seed: 8 });
    K.ground(ctx, P, SHORE, 0, '#A8DC5C', { color2: '#5FB54C', depth: 200, light: '#D3EE7E' });
    K.hillMarks(ctx, P, SHORE, { seed: 6, depth: 230, color: '#4FA246', bush: 0.25, rock: 0.1, flower: 0.12 });
    // low growth on the open grass beside the water, for the moment when the people have left the picture
    K.bush(ctx, P, 640, 790, 84, 32, { seed: 12, color: '#3F9A4A' }); K.bush(ctx, P, 694, 795, 54, 22, { seed: 18, color: '#58A848' });
    clump(ctx, P, 850, 868, 104, 61, env.t, { flowers: 3, rock: true }); stands(ctx, P, [[560, 850, 44], [735, 830, 36], [1010, 905, 50]], env.t);
  });
  // ---------------- the first houses, just behind the gathering ----------------
  S.layer(1500, 'houses', (ctx, P, env) => {
    K.ground(ctx, P, YARD, 0, '#9AD655', { color2: '#4FAA4A', depth: 200 });
    K.hillMarks(ctx, P, YARD, { seed: 31, depth: 120, cell: 100, size: 0.7, tuft: 0.8, flower: 0.2, avoid: (x) => x > 1180 && x < 2100 });
    K.heroHouse(ctx, P, 1700, 792, 340, 372, { seed: 19, side: -40, doorX: 0.6, windows: [[0.24, 0.5, 0.14, 0.24, 'arch']], t: env.t, jug: false });
    K.heroHouse(ctx, P, 1300, 800, 400, 300, { seed: 12, side: 36, doorX: 0.3, windows: [[0.66, 0.44, 0.13, 0.28, 'arch']], pot: true, t: env.t });
    K.bush(ctx, P, 1262, 802, 90, 40, { seed: 4, color: '#3F9A4A' });
  }, { wall: true });
  // ---------------- the tree and the grass in its shade ----------------
  S.layer(1130, 'tree', (ctx, P, env) => {
    K.ground(ctx, P, GREEN, 0, '#96D552', { color2: '#48A548', depth: 200, mottlePx: 3 });
    K.hillMarks(ctx, P, GREEN, { seed: 64, depth: 190, cell: 78, size: 0.5, scallop: 0.3, tuft: 0.9, flower: 0.35, avoid: (x, y) => y < K.ridgeY(GREEN, x) + 10 });
    bigTree(ctx, P, env); worn(ctx, P, env); falling(ctx, P, env);
  }, { near: 30 });
  S.layer(1060, 'standing', (ctx, P, env) => { family(ctx, P, env); leadersBack(ctx, P, env); }, { near: 24 });
  S.layer(1000, 'people', (ctx, P, env) => {
    K.rocks(ctx, P, 744, 862, 104, 11);
    readers(ctx, P, env); leadersFront(ctx, P, env);
  }, { near: 24 });
  // ---------------- the path comes up to the tree over two low swells of the meadow ----------------
  S.layer(850, 'front', (ctx, P, env) => {
    crest(ctx, P, FRONT, -300, 2300, 150, 26, env.t, 3);
    K.ground(ctx, P, FRONT, 0, '#93D350', { color2: '#58AF4C', depth: 420, light: '#C4EA74', inner: way(P, 'front', env, S.origin, 5) });
    K.hillMarks(ctx, P, FRONT, { seed: 12, depth: 640, cell: 90, size: 0.9, color: '#4A9F48', bush: 0.12, mound: 0.22, scallop: 0.4, rock: 0.12, flower: 0.5, tuft: 0.95, avoid: (x, y) => Math.abs(x - 1120) < 90 + (y - 920) * 0.5 || y < K.ridgeY(FRONT, x) + 14 || (env.aspect === 'm' && Math.abs(x - 1540) < 170 && Math.abs(y - 1350) < 60) });
    const m = env.aspect === 'm';
    stands(ctx, P, [[1300, 1010, 60], [1560, 1020, 70], [960, 985, 60], [1330, 1185, 90], [930, 1110, 80], [m ? 1700 : 1560, 1250, 110], [780, 1000, 60], [m ? 960 : 900, m ? 1330 : 1350, m ? 80 : 110], [1480, m ? 1450 : 1400, 120], [1340, 1080, 56]], env.t);
    clump(ctx, P, 560, 1010, 190, 21, env.t, { rock: true }); clump(ctx, P, 1790, 1000, 230, 33, env.t, { d: -1, flowers: 4 });
    clump(ctx, P, 1440, 1120, env.aspect === 'm' ? 270 : 190, 41, env.t, { flowers: 3, rock: true }); clump(ctx, P, 840, 1210, env.aspect === 'm' ? 280 : 210, 52, env.t, { d: -1, flowers: 4 }); K.rocks(ctx, P, 1390, 1290, 120, 5); if (env.aspect === 'm') { clump(ctx, P, 1540, 1330, 250, 91, env.t, { flowers: 4 }); clump(ctx, P, 800, 1390, 260, 94, env.t, { d: -1, flowers: 3 }); clump(ctx, P, 900, 1050, 130, 97, env.t, { flowers: 0, rock: true }); } clump(ctx, P, 170, 1130, 260, 71, env.t, { flowers: 3 });
  }, { near: 18 });
  S.layer(560, 'near', (ctx, P, env) => {
    const d = env.aspect === 'd', near = nearRidge(env.aspect);
    crest(ctx, P, near, -400, 2400, 200, 44, env.t, 8);
    K.ground(ctx, P, near, 0, '#8CCD4E', { color2: '#48A04A', depth: 360, light: '#C4EA74', inner: way(P, 'near', env, S.origin, 6) });
    K.hillMarks(ctx, P, near, { seed: 44, depth: 620, cell: 130, color: '#469C48', mound: 0.2, flower: 0.5, tuft: 0.95, bush: 0.08, avoid: (x, y) => Math.abs(x - 1110) < 130 + (y - near[3][1]) * 0.45 || y < K.ridgeY(near, x) + 18 });
    if (d) { clump(ctx, P, 430, 1100, 520, 11, env.t); clump(ctx, P, 1720, 1110, 330, 9, env.t, { d: -1, flowers: 3, rock: true }); }
    else { stands(ctx, P, [[820, 1620, 130], [1420, 1580, 120], [1560, 1720, 150], [700, 1780, 160], [1330, 1860, 150], [930, 1560, 90], [1640, 1560, 100]], env.t); clump(ctx, P, 760, 1760, 300, 27, env.t, { flowers: 4 }); clump(ctx, P, 1480, 1960, 330, 25, env.t, { flowers: 3, rock: true }); clump(ctx, P, 800, 1512, 460, 11, env.t); clump(ctx, P, 1700, 1500, 440, 9, env.t, { d: -1, flowers: 3, rock: true }); }
  });

  // ================ travel: the meadow and the first house on the way in ================
  const mead = MEAD, slope = SLOPE;
  S.layer(-300, 'wayHouse', (ctx, P, env) => {
    crest(ctx, P, mead, -600, 2600, 170, 26, env.t, 5);
    K.ground(ctx, P, mead, 0, '#8FD04E', { color2: '#45A048', depth: 330, inner: way(P, 'wayHouse', env, S.origin, 7) });
    K.hillMarks(ctx, P, mead, { seed: 17, depth: 420, cell: 110, color: '#3F9A48', bush: 0.2, rock: 0.14, flower: 0.4, tuft: 0.8, avoid: (x, y) => (x > 780 && x < 1190) || y < K.ridgeY(mead, x) + 24 });
    K.heroHouse(ctx, P, 1440, 830, 420, 320, { seed: 23, side: -46, doorX: 0.62, t: env.t, line: [0.1, 0.45, 3] });
    clump(ctx, P, 690, 1010, 170, 81, env.t, { flowers: 3 }); clump(ctx, P, 1330, 1130, 210, 84, env.t, { d: -1, flowers: 4, rock: true }); clump(ctx, P, 720, 1290, 280, 87, env.t, { flowers: 5 }); K.rocks(ctx, P, 1290, 1390, 120, 3);
    K.roundTree(ctx, P, 270, 858, 420, { seed: 20, shape: 'dome' });
  }, { dist: 1000 });
  S.layer(-950, 'slope', (ctx, P, env) => {
    K.treeGroup(ctx, P, 60, 814, 460, { seed: 5 }); K.teardrop(ctx, P, 1700, 822, 430, { seed: 41 }); K.teardrop(ctx, P, 1910, 814, 320, { seed: 44, color: '#58A848' });
    crest(ctx, P, slope, -600, 2600, 170, 26, env.t, 9);
    K.ground(ctx, P, slope, 0, '#A2D955', { color2: '#58B24C', depth: 360, inner: way(P, 'slope', env, S.origin, 8) });
    K.hillMarks(ctx, P, slope, { seed: 27, depth: 700, cell: 150, color: '#46A048', bush: 0.3, rock: 0.14, flower: 0.5, tuft: 0.9, avoid: (x, y) => (x > 640 && x < 1300) || y < K.ridgeY(slope, x) + 26 });
    clump(ctx, P, 330, 960, 400, 3, env.t); clump(ctx, P, 1590, 930, 300, 6, env.t, { d: -1, rock: true, flowers: 3 }); clump(ctx, P, 90, 1240, 620, 8, env.t, { d: -1 }); clump(ctx, P, 1800, 1200, 560, 12, env.t, { rock: true });
  }, { dist: 1000 });

  S.shot('d', 'in', { x: -250, y: -130, z: -1100, sy: -0.03 });
  S.shot('d', 'hero', { at: [1200, 850], z: 1000, mag: 1.32, screen: [0.685, 0.8] });
  // the way out: the camera first slides left at almost the same distance, so the people leave by the right edge only, and flies on when they are gone
  S.shot('d', 'hold', { x: -40, y: 60, z: 270 }, 0.64);
  S.shot('d', 'turn', { x: -370, y: 60, z: 330 }, 0.75);
  S.shot('d', 'away', { x: -800, y: 40, z: 440 }, 0.86);
  S.shot('d', 'out', { x: -620, y: -170, z: 1500 });
  S.shot('m', 'in', { x: -100, y: -130, z: -1100, sy: -0.1 });
  S.shot('m', 'hero', { at: [1200, 850], z: 1000, mag: 1.24, screen: [0.5, 0.53], sy: -0.12 });
  S.shot('m', 'hold', { x: 236, y: 77, z: 214, sy: -0.12 }, 0.64);
  S.shot('m', 'turn', { x: -120, y: 74, z: 280, sy: -0.115 }, 0.75);
  S.shot('m', 'away', { x: -590, y: 40, z: 420, sy: -0.1 }, 0.86);
  S.shot('m', 'out', { x: -500, y: -170, z: 1500, sy: -0.08 });
}
