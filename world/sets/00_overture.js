// 00 overture: morning over the Tano region. Two leaders on a grassy rise look across the bay at their village.
import { K, PAL } from '../kit/index.js';

// ---------------- the lie of the land (home px of each layer) ----------------
const farHill = [[-2600, 560], [-1200, 500], [-500, 520], [-60, 470], [260, 486], [560, 514], [800, 548], [1060, 576], [1300, 564], [1500, 520], [2000, 420], [3600, 420]];
const backHill = [[-2400, 700], [500, 660], [820, 648], [960, 612], [1080, 562], [1180, 492], [1270, 412], [1370, 352], [1460, 282], [1560, 246], [1660, 172], [1780, 138], [1900, 70], [2060, 30], [2300, -40], [3600, -120]];
const midHill = [[-2400, 720], [300, 706], [700, 690], [860, 672], [980, 640], [1110, 588], [1220, 560], [1330, 498], [1460, 470], [1560, 402], [1700, 370], [1830, 300], [2000, 270], [2300, 190], [3600, 120]];
const shore = [[-2600, 612], [-400, 606], [300, 604], [640, 606], [860, 622], [1040, 628], [1240, 610], [1440, 590], [1700, 560], [2200, 520], [3600, 480]];
const sandFlat = [[748, 664], [860, 668], [1000, 678], [1150, 692], [1300, 722], [1410, 764], [1480, 814], [1500, 868], [1474, 926], [1408, 984], [1290, 1030], [1130, 1052], [940, 1058], [640, 1052], [900, 1006], [1180, 960], [1320, 890], [1330, 800], [1200, 780], [960, 760], [800, 742], [720, 700]];   // the broad beach under the cliff
const water = [[-2600, 648, 1.1], [-600, 646, 1.1], [120, 644, 1.1], [430, 646, 1.2], [600, 656, 1.4], [690, 680, 1.8], [716, 706, 2.1], [800, 726, 2.4], [960, 738, 2.4], [1160, 754, 2.1], [1310, 788, 1.7], [1384, 836, 1.4], [1364, 888, 1.3], [1240, 940, 1.4], [1000, 990, 1.4], [600, 1030, 1.2], [-600, 1060, 1], [-2600, 1080, 1]];
const cliff = [[700, 655, 0], [742, 651, 7], [800, 648, 19], [880, 646, 30], [1020, 654, 34], [1160, 668, 38], [1300, 694, 44], [1410, 732, 48], [1472, 780, 44], [1502, 822, 30], [1512, 852, 12]];
const slope = [[-1600, 760], [-700, 742], [-240, 748], [120, 776], [430, 812], [720, 850], [980, 884], [1300, 900], [1700, 880], [2300, 850], [3600, 840]];
const rise = [[-1400, 960], [-500, 900], [0, 868], [420, 836], [760, 808], [1010, 794], [1200, 790], [1440, 798], [1760, 822], [2200, 872], [3400, 980]];
const ROAD_UP = [[1470, 1010], [1640, 950], [1614, 896], [1566, 852], [1586, 806], [1482, 744], [1380, 694], [1262, 670], [1180, 650]];   // the road from the beach up to the houses
// the path over the rise: from the first camera places its upper end lies just behind the end of the near path (PATH), so each format has its own
const RISE_ROAD = {
  d: [[1000, 780, 20], [1010, 800, 40], [1017, 816, 49], [1015, 845, 60], [990, 905, 92], [905, 975, 135], [900, 1060, 190], [760, 1200, 280]],
  m: [[952, 780, 20], [940, 797, 42], [926, 808, 50], [886, 834, 58], [830, 868, 66], [856, 902, 76], [936, 944, 94], [950, 988, 120], [890, 1070, 180], [740, 1200, 280]],
};
// The road on the slope behind it runs through the points where the path goes over the edge of the rise as the camera moves (9:16: from .2 to .86 of the
// section, one point after the other), so the two pieces meet in every frame. Moving either path or the camera breaks this.
const SLOPE_ROAD = {
  d: [[640, 838, 14], [566, 862, 22], [690, 886, 32], [890, 906, 42], [1070, 926, 52], [1190, 956, 68], [1080, 1012, 94], [820, 1090, 140], [700, 1240, 220], [760, 1500, 380]],
  m: [[600, 826, 20], [700, 852, 28], [800, 864, 38], [838, 882, 48], [795, 908, 53], [742, 938, 58], [742, 966, 62], [847, 989, 66], [961, 1019, 70], [1050, 1064, 80], [1090, 1126, 100], [1040, 1290, 180], [1010, 1500, 340]],
};
// low bushes beside that road: [x, y, width, height, seed, flowers]
const SLOPE_BUSH = {
  d: [[1330, 990, 170, 50, 1, 4], [1010, 1100, 170, 50, 2, 3], [1240, 1090, 200, 64, 3, 5], [690, 852, 60, 15, 4, 0], [800, 1010, 90, 26, 5, 0], [1350, 912, 90, 24, 6, 0], [1110, 1200, 210, 66, 8, 5]],
  m: [[1180, 964, 140, 42, 1, 4], [790, 1062, 150, 44, 2, 3], [1270, 1090, 200, 60, 3, 5], [936, 890, 70, 18, 4, 0], [880, 952, 90, 24, 5, 0], [1330, 912, 90, 24, 6, 0], [830, 1170, 190, 56, 7, 4], [1210, 1210, 200, 64, 8, 5]],
};
const near = [[-1400, 800], [-300, 752], [300, 728], [560, 712], [700, 713], [860, 738], [980, 752], [1100, 740], [1220, 716], [1320, 704], [1450, 698], [1700, 716], [2300, 760], [3400, 850]];

const PATH = Array.from({ length: 24 }, (_, i) => { const u = -0.06 + i * 0.13; return [985 - 70 * (Math.sin(u * 2.6) * 0.75 + u * 0.4), 752 + 300 * u, 50 * (1 + 2.3 * Math.max(0, u))]; });   // the path on the near ground

// ---------------- the lower houses, placed by hand: [x, foot, width, height, options] ----------------
const LOW = [
  [1500, 640, 150, 66, { slant: 0.2, door: null, windows: [[0.2, 0.6], [0.7, 0.62]] }], [1690, 636, 190, 120, { door: null }], [1900, 640, 210, 150, {}],
  [1310, 668, 128, 72, { door: 'rect', doorX: 0.7 }], [1452, 690, 176, 112, { slant: 0.24, side: 16 }], [1640, 700, 130, 156, { side: 18, door: null }], [1786, 706, 230, 108, {}], [2040, 700, 260, 170, {}],
  [1500, 752, 150, 58, { door: 'arch', doorX: 0.72 }], [1664, 772, 160, 104, { side: 16 }], [1840, 780, 250, 104, { door: 'arch', doorX: 0.3 }], [2120, 790, 240, 150, {}],
  [1596, 856, 118, 88, { door: 'arch', doorX: 0.62, arches: [[0.16, 0.3, 0.12, 0.26], [0.36, 0.3, 0.12, 0.26]] }], [1712, 858, 112, 62, { door: null }], [1900, 880, 230, 120, {}], [2170, 900, 260, 150, {}],
];
const BUSH = [[1470, 644, 60], [1660, 640, 54], [1880, 642, 70], [1430, 694, 56], [1622, 704, 60], [1770, 708, 66], [1650, 760, 50], [1822, 784, 76], [1580, 862, 50], [1826, 866, 80], [1290, 672, 44], [2090, 792, 90]];

// bushes and houses go down the hill together, row by row, so that a bush stands behind the houses of the row in front of it
const HILLSIDE = [...LOW.map((q, i) => ({ y: q[1], house: q, seed: 60 + i * 7 })), ...BUSH.map((q) => ({ y: q[1], bush: q }))].sort((a, b) => a.y - b.y);

// The hills are mint in the wide view of the bay. On the way to the church they take on the warm green of its meadow.
const warm = (env, cold, sunny) => K.mix(cold, sunny, K.smooth(0, 0.36, env.away));
// K.ground seeds its brush patches with its colour unless told otherwise, so a colour that warms would reshuffle them on every frame: hold the seed of the cold colour
const patches = (ridge, cold) => Math.min(...ridge.map((q) => q[1])) + K.mix(cold, cold, 0);

// ---------------- the way to the church: one road over three hills ----------------
// Each piece starts where the piece behind it goes down behind this crest, as seen from the camera of this frame, and eases back to its own course. pts: [x, y, width], far to near.
const FAR_ROAD = [[1086, 550, 20], [1086, 574, 21], [1090, 592, 23], [1130, 612, 25], [1166, 638, 26], [1158, 664, 28], [1200, 694, 31], [1310, 722, 36], [1500, 770, 44], [1900, 900, 62]];
const BACK_ROAD = [[1092, 540, 13], [1088, 560, 14], [1064, 604, 14], [1052, 650, 15], [1104, 686, 17], [1066, 722, 21], [1050, 770, 27], [1040, 840, 36], [960, 960, 50]];
// the nearest piece of the church's path (its layer `slope`: z -950, dist 1000), written in this set's coordinates: 900, 160, 7000 from here
const CHURCH_ROAD = [[905, 806, 66], [890, 838, 74], [850, 880, 110], [900, 980, 190], [1010, 1160, 320], [940, 1560, 560], [900, 2700, 1100]].map(([x, y, w]) => [x + 900, y + 160, w]);
function roadAt(pts, y) {                                      // centre and width of a road at height y
  const s = K.sample(pts.map((p) => [p[0], p[1]]), false, 6), n = s.length - 1; let i = 0; while (i < n - 1 && s[i + 1][1] < y) i++;
  const [a, b] = [s[i], s[i + 1]], u = K.clamp((y - a[1]) / (b[1] - a[1] || 1)), v = (i + u) / 6, j = Math.min(pts.length - 2, Math.floor(v));
  return { x: K.lerp(a[0], b[0], u), w: K.lerp(pts[j][2], pts[j + 1][2], v - j) };
}
// bend (0 to 1): the piece goes over the crest in the direction of the piece behind it and only then turns into its own course, so that no corner sticks up at the join
function meet(env, own, ridge, z, ease, wMin, back, bz, bd = bz, bend = 0) {
  const c = env.cam, d = z - c.z, e = bz - c.z; if (d < 20 || e < 20) return own;
  // follow the piece behind, carried over to this layer, until it dips under the ridge
  const k = (d * bd) / (e * z), q = K.sample(back.map((p) => [p[0], p[1]]), false, 12), n = q.length;
  const at = (i) => { const X = 960 + (((((q[i][0] - 960) * bd) / 1000 - c.x) * d) / e + c.x) * (1000 / z), Y = 540 + (((((q[i][1] - 540) * bd) / 1000 - c.y) * d) / e + c.y) * (1000 / z), v = i / 12, j = Math.min(back.length - 2, Math.floor(v)); return { X, Y, w: K.lerp(back[j][2], back[j + 1][2], v - j), f: Y - K.ridgeY(ridge, X) }; };
  let r = at(0), v = 0; for (let i = 1; i < n && r.f < 0; i++) { const g = at(i), m = g.f > 0 ? r.f / (r.f - g.f) : 1; v = i - 1 + m; r = { X: K.lerp(r.X, g.X, m), w: K.lerp(r.w, g.w, m), f: g.f }; }
  const X = K.clamp(r.X, own[1][0] - 60, own[1][0] + 60), Y = K.ridgeY(ridge, X);
  const o = roadAt(own, Y), W = Math.max(wMin, r.w * k), u = ease * 0.14;
  let head = [[X, Y - u, W * 0.97], [X, Y, W]];
  if (bend > 0) {
    const i = Math.floor(v), way = (j) => { const a = at(Math.max(0, j - 2)), b = at(Math.min(n - 1, j + 2)); return [b.X - a.X, b.Y - a.Y]; }, a = way(i), b = way(Math.min(n - 1, i + 1));
    const dx = K.lerp(a[0], b[0], v - i), dy = K.lerp(a[1], b[1], v - i), l = Math.hypot(dx, dy) || 1, tx = (dx / l) * bend, ty = K.lerp(1, dy / l, bend);
    head = [[X - tx * u, Y - ty * u, W * 0.97], [X, Y, W], [X + tx * W * 0.3, Y + ty * W * 0.3 + bend * W * 0.12, W]];
  }
  return head.concat(own.filter((p) => p[1] > Y + u).map(([x, y, w]) => { const f = 1 - K.smooth(Y, Y + ease, y); return [x + (X - o.x) * f, y, w * K.lerp(1, W / o.w, f)]; }));
}
const farRoad = (env) => meet(env, FAR_ROAD, farHill, 5000, 70, 13, CHURCH_ROAD, 6050, 1000);
const backRoad = (env) => meet(env, BACK_ROAD, backHill, 4300, 90, 9, farRoad(env), 5000, 5000, K.smooth(0.05, 0.25, env.away));

// two soft strokes: a gull
function gull(ctx, x, y, s, flap, color) {
  const w = s * (0.92 + 0.08 * flap), up = s * (0.16 + 0.3 * flap), p = K.taper([[x - w, y - up * 0.55], [x - w * 0.45, y - up], [x, y]], s * 0.15, 0.7);
  p.addPath(K.taper([[x + w, y - up * 0.55], [x + w * 0.45, y - up], [x, y]], s * 0.15, 0.7)); ctx.fillStyle = color; ctx.fill(p);
}
const FLOCK = [[0, 0, 13], [44, 16, 11], [-40, 20, 11], [86, 40, 10], [-92, 34, 9], [24, 50, 9]];

const EX = 1106, H = 190, GAP = 66;   // where the older man stands, how tall they are, how far apart
// Plum first looks at his friend, then turns to the village and shows it to him.
function leaders(ctx, P, env) {
  const s = env.s, point = K.gesture(s, 1.1, 6.6, 1.2), v = K.lerp(268, 90, K.ease(K.ramp(s, 0.7, 2.3))), turn = v > 180 ? v - 360 : v;
  const elder = K.cast('elder', { view: 'back', pose: 'back', dir: 1, t: env.t, headTurn: 90, headTilt: 2 + 3 * K.gesture(s, 3.0, 5.0, 0.7), shadow: '#1C5636' });
  const plum = K.cast('plum', { view: 'back', pose: 'back', dir: 1, t: env.t, headTurn: turn, shadow: '#1C5636', armF: { a: [K.lerp(9, 74 + K.sway(env.t, 3.6, 2), point), K.lerp(14, 86 + K.sway(env.t, 3.6, 4, 0.2), point)], hand: point > 0.4 ? 'open' : 'relaxed' } });
  // From behind, an arm round the shoulders lies across the friend's back: plum first, then the elder with his arm over him.
  K.person(ctx, P, EX + GAP, 809, H, { ...plum, armB: { a: [6, 12], hand: 'relaxed' } });
  const q = K.personAt(EX + GAP, 809, H, plum), L = q.shoulderB[0] < q.shoulderF[0] ? [q.shoulderB, q.shoulderF] : [q.shoulderF, q.shoulderB];
  const hand = [K.lerp(L[0][0], L[1][0], 0.72), K.lerp(L[0][1], L[1][1], 0.72) + 7];
  K.person(ctx, P, EX, 808, H, { ...elder, armF: { at: hand, hand: 'relaxed', handAng: 8, front: true, under: false, bend: 1 }, armB: { a: [9, 14], hand: 'relaxed' } });
}

// small things on the bare flanks of the hills, which the camera passes close by on its way to the houses
// a mass of low bushes and grass whose foot is lost in shade and grass, so that it grows out of the ground
function thicket(ctx, P, x, y, w, h, sd, t, o = {}) {
  const c = o.color || '#1F6B42', r = K.rng(sd);
  P.blob(ctx, x, y, w * 0.62, h * 0.26, '#1C5F3D', 0.6);
  K.grass(ctx, P, x - w * 0.36, y - h * 0.1, w * 0.4, h * 1.35, { seed: sd + 1, t, colors: ['#124C38', '#1F6B42', '#2C7A3F', '#3E8E46'] });
  K.fgBush(ctx, P, x + w * 0.24, y - h * 0.1, w * 0.62, h * 0.92, { seed: sd + 2, kind: 'lobes', color: K.mix(c, '#3E9A4C', 0.4), t });
  K.fgBush(ctx, P, x - w * 0.1, y, w * 0.72, h * 0.72, { seed: sd + 3, color: c, flowers: o.flowers == null ? 5 : o.flowers, t });
  for (let i = 0; i < 5; i++) K.grass(ctx, P, x + w * (-0.46 + i * 0.23), y + h * (0.02 + 0.16 * Math.sin((Math.PI * i) / 4) + r.range(-0.03, 0.05)), w * 0.26, h * r.range(0.22, 0.42), { seed: sd + 5 + i, t, colors: ['#1F6B42', '#2C7A3F', '#3E8E46', '#58A344'] });
}
// loose flowers and grass in the open sunny ground between the bushes
function meadow(ctx, P, x, y, w, d, n, s, sd, t) {
  const r = K.rng(sd);
  for (let i = 0; i < n; i++) { const X = x + r.range(-0.5, 0.5) * w, Y = y + ((i + r()) / n - 0.5) * d, k = s * r.range(0.7, 1.2); K.grass(ctx, P, X, Y, k * 2.6, k * 1.5, { seed: sd + i, n: 7, t, colors: ['#2C7A3F', '#3E8E46', '#6DB64C'] }); if (r() < 0.65) K.star(ctx, X + r.range(-1, 1) * k, Y - k * r.range(0.7, 1.4), k * 0.5, { color: r() < 0.7 ? '#E0607E' : '#FBE7B0' }); }
}

// a Tano fisherman paddles home along the bay; he sits low, so boat and man leave the picture together
function fisherman(ctx, P, env, x0, y, w, speed, haste = 0) {
  const t = env.t, per = 2.6, ph = t / per * 6.2832, x = x0 - speed * t - haste * Math.max(0, t - 4) ** 2 + 5 * Math.sin(ph), up = K.bob(t, 3.2, w * 0.018, K.hash(4, 3, 1)), h = w * 0.84, u = 0.5 + 0.5 * Math.cos(ph), px = x + w * 0.17, py = y - up - w * 0.1;
  const man = K.extra('tano', 5, { who: 'man', view: 'side', dir: -1, pose: 'sit', t, shadow: false, lean: 5 + 5 * u, armF: { at: [px - h * (0.2 + 0.12 * u), py - h * 0.24], hand: 'fist' }, armB: { at: [px - h * (0.13 + 0.05 * u), py - h * (0.42 + 0.03 * u)], hand: 'fist' } });
  K.person(ctx, P, px, py, h, man);
  const { handF: low, handB: over } = K.personAt(px, py, h, man), top = [over[0] + (over[0] - low[0]) * 0.25, over[1] + (over[1] - low[1]) * 0.25];   // the shaft runs through both hands
  const tip = [low[0] + (low[0] - over[0]) * 1.1 + h * 0.03, y + w * 0.07 - w * 0.05 * Math.max(0, Math.sin(ph))];
  K.boat(ctx, P, x, y, w, { t, seed: 4, people: 0 });
  ctx.fillStyle = '#7A4A3A'; ctx.fill(K.taper([top, low, tip], w * 0.022, 0.2)); const d = Math.hypot(tip[0] - low[0], tip[1] - low[1]) || 1, ex = (tip[0] - low[0]) / d, ey = (tip[1] - low[1]) / d;
  ctx.fill(K.taper([[tip[0] - ex * w * 0.1, tip[1] - ey * w * 0.1], tip, [tip[0] + ex * w * 0.05, tip[1] + ey * w * 0.05]], w * 0.06, 0.6));
  ctx.fillStyle = K.rgba('#D9F7F2', 0.75); ctx.beginPath(); ctx.ellipse(tip[0], y + w * 0.09, w * 0.07, w * 0.012, 0, 0, 6.3); ctx.fill();
}

function dress(ctx, P, items) {
  for (const [kind, x, y, h, sd, c] of items) {
    if (kind === 'tear') K.teardrop(ctx, P, x, y, h, { seed: sd, color: c || '#3A9C60' }); else if (kind === 'slim') K.teardrop(ctx, P, x, y, h, { seed: sd, slim: true, color: c || '#2F9A6C' });
    else if (kind === 'round') K.roundTree(ctx, P, x, y, h, { seed: sd, shape: 'dome', color: c || '#5CB25A' }); else if (kind === 'bush') K.bush(ctx, P, x, y, h * 2.4, h, { seed: sd, color: c || '#38935A' });
    else K.house(ctx, P, x, y, h * 1.5, h, { seed: sd, door: sd % 2 ? 'arch' : 'rect', doorX: 0.7, doorW: h * 0.22, doorH: h * 0.44, windows: [[0.22, 0.62], [0.44, 0.6]], winSize: h * 0.17, color: '#F9D3A0' });
  }
}
const FIELD = (c, P, rows, color) => { for (const [x0, y0, x1, y1, w] of rows) { c.fillStyle = K.rgba(color, 0.55); c.fill(K.taper([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - 5], [x1, y1]], w, 0.4)); } };   // brushed furrows

export default function (S) {
  // ---------------- far shore: mint hills with blue-green strokes, cypresses, two low houses ----------------
  S.layer(5000, 'farHill', (ctx, P, env) => {
    K.ground(ctx, P, farHill, 0, warm(env, '#8ED9A0', '#A2D955'), { seed: patches(farHill, '#8ED9A0'), color2: warm(env, '#5FBF80', '#5BB44E'), depth: 170, light: warm(env, '#C4F0B4', '#D0EC7E'), shade: warm(env, '#3FA58A', '#4BA453'), inner: (c) => { K.road(c, P, farRoad(env), { grass: false, seed: 8 }); FIELD(c, P, [0, 1, 2, 3, 4].map((i) => [900 - i * 8, 612 + i * 11, 1046 - i * 6, 606 + i * 13, 4]), '#5FBF7A'); } });
    K.hillMarks(ctx, P, farHill, { seed: 14, depth: 110, cell: 120, size: 0.45, color: warm(env, '#3F9C96', '#4A9F48'), light: warm(env, '#CDF3BC', '#D8F08C'), tree: 0.4, treeH: [34, 78], treeColor: warm(env, '#2F9A7C', '#3A9649'), tuft: 0.4, mound: 0.4, avoid: (x, y) => x > 850 && x < 1290 && y > 560 });
    meadow(ctx, P, 1090, 655, 230, 110, 34, 3.4, 75, env.t);   // before the trees and houses, which stand in front of its flowers
    dress(ctx, P, [['round', 930, 660, 36, 51, '#58B47C'], ['round', 872, 636, 30, 52, '#66BC82'], ['tear', 1112, 668, 34, 53, '#3FA57A'], ['tear', 1126, 684, 44, 54, '#4FAE80'], ['round', 1096, 742, 42, 55, '#58B47C'], ['bush', 1064, 640, 9, 56, '#3FA57A'], ['bush', 980, 610, 8, 57, '#4FAE80']]);
    dress(ctx, P, [['slim', 930, 602, 40, 3], ['slim', 948, 606, 30, 4], ['house', 1190, 628, 26, 5], ['round', 1240, 634, 44, 6, '#58B47C'], ['house', 1010, 678, 28, 8], ['tear', 990, 680, 42, 9, '#3FA57A'], ['bush', 1060, 682, 11, 2, '#3FA57A'], ['round', 880, 668, 40, 11, '#58B47C'], ['tear', 1290, 662, 50, 12, '#3FA57A']]);
    // the slope the camera skims over: an orchard, a flock and a flower meadow, small because they are seen at five times this size
    dress(ctx, P, [['round', 1012, 606, 26, 61, '#4FAE70'], ['round', 1038, 612, 30, 62, '#58B47C'], ['round', 1064, 607, 24, 63, '#5DB872'], ['tear', 1212, 604, 34, 64, '#3FA57A'], ['round', 1052, 648, 30, 65, '#4FAE70'], ['tear', 1127, 650, 30, 66, '#3E9F6A'], ['round', 1180, 700, 38, 67, '#58B47C'], ['tear', 1020, 720, 44, 68, '#3FA57A'], ['bush', 1150, 604, 6, 69, '#3FA57A'], ['bush', 1002, 640, 7, 70, '#3E9F6A'], ['bush', 1148, 672, 8, 71, '#3FA57A'], ['bush', 1076, 700, 9, 72, '#3E9F6A']]);
    for (const [x, y, d, g] of [[1078, 628, 1, 1], [1092, 624, -1, 0], [1104, 631, 1, 1], [1116, 625, 1, 0]]) K.props.sheep(ctx, P, x, y, 0.27, { dir: d, graze: g, t: env.t + x });
  });
  // ---------------- the village hill, in two depths behind the shore ----------------
  S.layer(4300, 'villageTop', (ctx, P, env) => {
    K.ground(ctx, P, backHill, 0, warm(env, '#93D987', '#9BD658'), { seed: patches(backHill, '#93D987'), color2: warm(env, '#58B56A', '#56AF4E'), depth: 420, light: warm(env, '#CDF0A4', '#D0EC7E'), shade: warm(env, '#45A066', '#46A050'), inner: (c) => { K.road(c, P, backRoad(env), { grass: false, seed: 9 }); FIELD(c, P, [0, 1, 2, 3, 4, 5].map((i) => [930 - i * 14, 648 + i * 11, 1040 - i * 8, 634 + i * 12, 4]), '#4FA862'); } });
    K.hillMarks(ctx, P, backHill, { seed: 21, depth: 300, cell: 130, size: 0.6, color: warm(env, '#459F6A', '#46A048'), bush: 0.3, scallop: 0.3, tree: 0.1, treeH: [40, 70], treeColor: '#3E9C68' });
    dress(ctx, P, [['round', 985, 612, 40, 21], ['round', 1034, 596, 34, 22, '#4FA85C'], ['tear', 1108, 634, 38, 23], ['slim', 1130, 576, 34, 24], ['bush', 1090, 656, 11, 25], ['house', 1128, 660, 30, 27], ['bush', 1160, 663, 10, 28], ['tear', 905, 696, 42, 29], ['bush', 1010, 674, 12, 30], ['round', 1000, 712, 44, 31, '#4FA85C']]);
    K.village(ctx, P, 1150, 590, { rows: 8, rowH: 62, stepX: 78, scale: 0.9, seed: 311, xEnd: 2900, gap: 0.52, ridge: backHill, vis: env.vis });
    K.smoke(ctx, P, 1404, 306, 130, env.t, { w: 8, seed: 2, alpha: 0.5, color: '#F1FAF4' });
  });
  S.layer(3700, 'villageMid', (ctx, P, env) => {
    K.ground(ctx, P, midHill, 0, warm(env, '#80CE76', '#8FD04E'), { seed: patches(midHill, '#80CE76'), color2: warm(env, '#44A65A', '#4CA94A'), depth: 380, light: warm(env, '#BCE88E', '#C8EA78'), inner: (c) => K.ribbon(c, P, [...(env.aspect === 'm' ? [[1560, 900, 40], [1400, 800, 26]] : [[760, 960, 40], [1020, 820, 26]]), [1230, 742, 18], [1190, 700, 13], [1090, 668, 10], [1170, 644, 7], [1150, 612, 5], [1200, 590, 3]], '#E3E0A4') });
    K.hillMarks(ctx, P, midHill, { seed: 33, depth: 300, cell: 120, size: 0.6, color: '#3C9556', bush: 0.3, scallop: 0.3 });
    K.house(ctx, P, 1010, 652, 84, 42, { seed: 91, door: 'rect', doorX: 0.7, doorW: 11, doorH: 18, windows: [[0.25, 0.6]], winSize: 9 }); K.house(ctx, P, 1106, 636, 70, 60, { seed: 93, door: null, windows: [[0.3, 0.66], [0.7, 0.4]], winSize: 9, slant: 0.2 });
    dress(ctx, P, [['round', 960, 660, 42, 41, '#55AE55'], ['tear', 990, 650, 40, 42], ['bush', 1070, 660, 10, 43], ['slim', 1192, 640, 44, 44], ['slim', 1206, 644, 32, 45]]);
    K.bush(ctx, P, 1100, 655, 50, 20, { seed: 4, color: '#2C8450' }); K.bush(ctx, P, 1008, 655, 34, 14, { seed: 6, color: '#3FA075' });
    K.village(ctx, P, 1210, 650, { rows: 5, rowH: 64, stepX: 96, scale: 1.12, seed: 555, xEnd: 2900, gap: 0.42, ridge: midHill, vis: env.vis });
  });
  // ---------------- the shore: lower houses, cliff, beach, bay, boats ----------------
  S.layer(3100, 'bay', (ctx, P, env) => {
    K.ground(ctx, P, shore, 0, warm(env, '#7CCB72', '#8ACD50'), { seed: patches(shore, '#7CCB72'), color2: warm(env, '#48A958', '#4BA84A'), depth: 260, light: warm(env, '#B6E796', '#C4EA74') });
    K.hillMarks(ctx, P, shore, { seed: 8, depth: 280, cell: 110, size: 0.6, color: '#3C9556', bush: 0.25, scallop: 0.4 });
    K.house(ctx, P, 96, 624, 196, 70, { seed: 5, door: null, windows: [[0.16, 0.66], [0.27, 0.6], [0.86, 0.62]], winSize: 13, color: '#F7CC94' });
    K.house(ctx, P, 470, 626, 124, 48, { seed: 9, door: 'rect', doorX: 0.7, doorW: 14, doorH: 20, windows: [[0.2, 0.62], [0.42, 0.62]], winSize: 10, color: '#F7CC94' });
    for (const [x, w] of [[20, 120], [292, 74], [452, 60], [600, 70]]) K.bush(ctx, P, x, 628, w, w * 0.34, { seed: x, color: '#3FA075' });
    for (const { house, bush, seed } of HILLSIDE) {
      if (bush) { const [x, y, w] = bush; K.bush(ctx, P, x, y, w, w * 0.4, { seed: x, color: '#2C8450' }); continue; }
      const [x, y, w, h, o] = house; if (env.vis(x + w / 2, y - h / 2, w)) K.house(ctx, P, x, y, w, h, { seed, ...o });
    }
    K.ribbon(ctx, P, ROAD_UP.map(([x, y], i) => [x, y, [46, 34, 24, 21, 17, 13, 10, 8, 6][i]]), '#E6DDA6');
    P.fill(ctx, K.spline(sandFlat, true, 0.9), '#FBD9B8', { mottle: 0.5, mottlePx: 3, grain: 1.2 });
    K.cliff(ctx, P, cliff, { seed: 3 });
    // where the rock and the sand run out into the grass
    K.rocks(ctx, P, 1508, 872, 44, 12); K.bush(ctx, P, 1528, 884, 40, 15, { seed: 15, color: '#38935A' }); K.bush(ctx, P, 1490, 930, 46, 15, { seed: 16, color: '#2C8450' }); K.rock(ctx, P, 1462, 952, 22, 11, 18); for (const [x, y, w] of [[1500, 902, 26], [1482, 945, 30], [1448, 970, 34], [1536, 868, 24]]) K.grass(ctx, P, x, y, w, w * 0.62, { n: 9, seed: x, t: env.t, colors: ['#2C7A3F', '#3E8E46', '#6DB64C'] }); K.bush(ctx, P, 1428, 988, 56, 17, { seed: 17, color: '#38935A' });
    { const w = K.travel(ROAD_UP, env.t, 9, -32), h = 30 + 12 * K.clamp((w.y - 690) / 160); K.person(ctx, P, w.x, w.y + 3, h, K.cast('wrap', { ...K.act.walk(w.dist, h), dir: w.ang > 1.6 || w.ang < -1.6 ? -1 : 1, prop: null })); }
    K.bay(ctx, P, water, { t: env.t, beach: 40, shallow: 36, far: 0.5, seed: 4 });
    K.boat(ctx, P, 190 + env.t * 1.5, 684, 100, { people: 2, t: env.t });
    K.boat(ctx, P, 560 - env.t * 10, 760, 96, { t: env.t + 2, seed: 6, sail: true, people: 1 });
  }, { near: 30 });
  S.layer(3090, 'boat', (ctx, P, env) => (env.aspect === 'm' ? fisherman(ctx, P, env, 820, 770, 126, 22) : fisherman(ctx, P, env, 970, 766, 130, 36, 8)));
  // ---------------- our side of the bay: a green slope with the winding road ----------------
  S.layer(2000, 'slope', (ctx, P, env) => {
    K.treeGroup(ctx, P, -260, K.ridgeY(slope, -260) + 12, 210, { seed: 5 });
    K.ground(ctx, P, slope, 0, '#9BD858', { color2: '#4FAA4C', depth: 240, inner: (c) => K.road(c, P, SLOPE_ROAD[env.aspect], {}) });
    for (const [x, d, g, sd] of [[372, 1, 0.8, 1], [430, -1, 0, 2], [330, 1, 0, 3]]) K.props.sheep(ctx, P, x, K.ridgeY(slope, x) + 30 + sd * 9, 1.05, { dir: d, graze: g * (0.6 + 0.4 * K.sway(env.t, 5, 1)), t: env.t + sd });
    K.hillMarks(ctx, P, slope, { seed: 6, depth: 260, color: '#4FA246', bush: 0.25, rock: 0.12, flower: 0.15, avoid: (x, y) => x > 520 && x < 1320 && y > K.ridgeY(slope, x) + 4 });
    for (const [x, y, w, h, sd, f] of SLOPE_BUSH[env.aspect]) thicket(ctx, P, x, y, w, h, 300 + sd * 11, env.t, { flowers: f, color: '#2C7A44' });
    meadow(ctx, P, 1090, 1010, 240, 120, 16, 7, 121, env.t); meadow(ctx, P, env.aspect === 'm' ? 920 : 800, 940, env.aspect === 'm' ? 130 : 200, 50, 8, 5, 122, env.t);
  });
  // ---------------- the rise with the two leaders ----------------
  S.layer(1000, 'rise', (ctx, P, env) => {
    K.ground(ctx, P, rise, 0, '#4A9D49', { color2: '#246F43', depth: 190, light: '#7FBF53', shade: '#1F643E', mottlePx: 3, inner: (c) => K.road(c, P, RISE_ROAD[env.aspect], { color: '#D0D193' }) });
    K.hillMarks(ctx, P, rise, { seed: 64, depth: 190, cell: 80, size: 0.55, color: '#1F6B42', light: '#7CC258', scallop: 0.3, tuft: 0.9, flower: 0.3, avoid: (x, y) => y < K.ridgeY(rise, x) + 12 || Math.abs(env.aspect === 'm' ? x - 930 + (y - 806) * 1.4 : x - 1010 + (y - 800) * 0.6) < 70 });
    for (const [x, y, w] of [[1036, 826, 60], [1110, 830, 90], [1200, 829, 80], [1290, 828, 44]]) P.blob(ctx, x, y, w, 9, '#1C5F3D', 0.75);   // shade under the grass they stand in
    leaders(ctx, P, env);
    // the tall grass they stand in, like the poster: it hides their feet, higher on both sides than between them
    thicket(ctx, P, 1090, 832, 112, 66, 81, env.t, { flowers: 3 }); thicket(ctx, P, 1194, 835, 128, 72, 82, env.t, { flowers: 4 }); thicket(ctx, P, 1310, 846, 120, 32, 83, env.t, { flowers: 0, color: '#2C7A44' });
    for (const [x, y, w, h, sd] of [[1040, 822, 50, 58, 3], [1072, 828, 60, 46, 14], [1112, 829, 60, 54, 5], [1146, 830, 50, 40, 8], [1184, 830, 60, 50, 12], [1240, 828, 60, 76, 15], [1280, 834, 60, 50, 16]]) K.grass(ctx, P, x, y, w, h, { seed: sd, t: env.t, width: 1.25, colors: ['#1F6B42', '#2C7A3F', '#185A3C', '#4B9A48'] });
    thicket(ctx, P, 1300, 985, 200, 62, 84, env.t); thicket(ctx, P, 1050, 1045, 150, 44, 85, env.t, { flowers: 3 }); meadow(ctx, P, 1160, 920, 330, 120, 16, 8, 86, env.t);
  }, { near: 20 });
  // ---------------- dark grass and flowers in front of them, higher at both sides ----------------
  S.layer(660, 'near', (ctx, P, env) => {
    const c = ['#0F4635', '#124C38', '#1F6B42', '#17573C', '#4C8A48'];
    for (const [x, w, h, sd] of [[566, 120, 88, 31], [640, 90, 74, 33], [1330, 110, 84, 35], [1420, 130, 110, 37], [1560, 120, 80, 39], [420, 140, 80, 41]]) K.grass(ctx, P, x, K.ridgeY(near, x) + 8, w, h, { seed: sd, t: env.t, colors: c });
    K.ground(ctx, P, near, 0, '#44974A', { color2: '#28794A', depth: 380, light: '#7DBC52', shade: '#1A5A3C', mottlePx: 3, inner: (c) => K.road(c, P, PATH, { color: '#D6D49A' }) });
    K.hillMarks(ctx, P, near, { seed: 15, depth: 300, cell: 60, size: 0.44, color: '#1F6B42', light: '#7CC850', scallop: 0, mound: 0.6, tuft: 0.9, avoid: (x, y) => Math.abs(x - 960) < 110 });
    for (const [x, y, w, d, n, k, sd] of [[1060, 750, 170, 16, 8, 12, 106], [1230, 800, 330, 70, 14, 9, 101], [700, 800, 420, 80, 14, 9, 102], [1300, 950, 420, 170, 16, 13, 103], [720, 1010, 260, 200, 10, 14, 104], [1360, 1300, 420, 300, 14, 20, 105]]) meadow(ctx, P, x, y, w, d, n, k, sd, env.t);
    // big masses in the corners, open ground between them. The rows come toward us.
    for (const [x, y, w, h, sd, f] of [[628, 752, 170, 50, 18, 4], [1316, 744, 150, 46, 19, 4], [-240, 820, 420, 130, 1, 4], [150, 800, 260, 74, 2, 0], [500, 782, 190, 58, 3, 4], [1390, 768, 170, 56, 4, 3], [1640, 800, 280, 90, 5, 5], [2000, 830, 400, 140, 6, 4],
      [1180, 862, 170, 46, 20, 3], [760, 880, 170, 52, 21, 4], [1250, 1040, 240, 80, 22, 4], [-20, 912, 420, 120, 7, 6], [330, 925, 260, 66, 8, 0], [1830, 912, 400, 130, 9, 6], [1500, 905, 250, 78, 10, 4], [620, 1120, 300, 110, 11, 5], [1650, 1130, 420, 170, 12, 6], [1450, 1200, 260, 90, 13, 0], [560, 1430, 420, 180, 14, 5], [1640, 1500, 520, 230, 15, 6], [1330, 1640, 420, 150, 16, 4], [640, 1690, 460, 190, 17, 0]]) if (env.vis(x, y - h / 2, w * 0.75)) thicket(ctx, P, x, y, w, h, 200 + sd * 11, env.t, { flowers: f });
  }, { near: 16 });
  // ---------------- gulls over the water ----------------
  S.layer(2400, 'gulls', (ctx, P, env) => {
    const x = 640 + env.t * 16, y = 330 - env.t * 3;
    FLOCK.forEach(([dx, dy, s], i) => gull(ctx, x + dx + K.sway(env.t, 6, 5, i * 0.7), y + dy + K.sway(env.t, 4.3, 3, i), s, 0.5 + 0.5 * K.sway(env.t, 1.1 + i * 0.07, 1, i * 0.37), '#F3FBF4'));
  });

  const at = [EX + GAP / 2, 712];
  S.shot('d', 'in', { x: -62, y: -140, z: -30, sy: -0.02 });
  S.shot('d', 'hero', { at, z: 1000, h: H, size: 0.3, screen: [0.66, 0.7], sy: -0.12 });
  S.shot('d', 'hold', { x: 0, y: -31, z: 446, sy: -0.12 }, 0.66);
  S.shot('d', 'pass', { x: -270, y: 0, z: 640, sy: -0.12 }, 0.83);
  S.shot('d', 'leave', { x: -42, y: -122, z: 1135, sy: -0.085 }, 0.93);   // from here on the flight is the one the church was lined up to
  S.shot('d', 'out', { x: 40, y: -190, z: 1450, sy: -0.06 });
  S.shot('m', 'in', { x: 120, y: -112, z: -10, sy: -0.13 });
  S.shot('m', 'hero', { at, z: 1000, h: H, size: 0.185, screen: [0.45, 0.47], sy: -0.24 });
  S.shot('m', 'hold', { x: 196, y: -45, z: 490, sy: -0.24 }, 0.66);
  S.shot('m', 'pass', { x: -120, y: -50, z: 650, sy: -0.2 }, 0.83);
  S.shot('m', 'leave', { x: 30, y: -128, z: 1102, sy: -0.15 }, 0.93);
  S.shot('m', 'out', { x: 40, y: -190, z: 1450, sy: -0.1 });
}
