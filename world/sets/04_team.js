// Place 4, "How do we get started?": the community plans on the green hill beside a house that is being built.
// The land is laid out in world units: at depth 1000 one unit is one home px, the horizon is y 540.
import { K, PAL } from '../kit/index.js';

const BLADES = ['#4B9A44', '#6DB04A', '#3B8745'];
const H = 150;                                                             // height of an adult, world units
const at = (z, x, y) => [960 + (x - 960) * 1000 / z, 540 + (y - 540) * 1000 / z]; // world point -> home px of a layer
const land = (z, pts) => pts.map(([x, y]) => at(z, x, y));

// ---------------------------------------------------------------- the people in the circle
function circle(ctx, P, env) {
  const { t, s } = env, sh = '#2F7F3C', put = (x, y, k, who, o) => K.person(ctx, P, x, y, H * k, K.cast(who, { t, shadow: sh, ...o }));
  const ask = K.gesture(s, 2.4, 5.6, 0.7), greet = K.gesture(s, 2, 6.2, 0.7), nod = K.gesture(s, 4.6, 6.4, 0.6);
  const blades = (list) => list.forEach(([x, y], i) => K.tuft(ctx, x, y, 11 + (i % 3) * 3, i % 2 ? '#CFE886' : '#B2DA66', { n: 4, seed: 7 * i + x }));   // light grass in front of those who sit
  // back row, standing: two on each side of the gap through which we see the others come
  put(876, 780, 0.94, 'wrap', { pose: 'rest', armF: { a: [K.lerp(7, 30, greet), K.lerp(12, 158 + K.sway(t, 0.9, 11), greet)], hand: greet > 0.5 ? 'open' : 'relaxed' }, dir: 1, headTurn: 46, expr: { blend: ['calm', 'smile', greet] } });   // she sees them
  put(812, 789, 0.98, 'curly', { pose: 'cup', prop: 'cup', dir: 1, headTurn: 46 });
  put(1154, 781, 0.96, 'baldPlum', { pose: 'cross', dir: -1, headTurn: 46, headTilt: 5 });
  put(1091, 787, 0.97, 'youth', { pose: K.blend('rest', 'think', K.ease(K.ramp(s, 1, 2))), dir: -1, headTurn: 34, expr: 'calm' });
  // sitting, far side
  put(1019, 799, 0.96, 'grandma', { pose: 'sit', dir: 1, headTilt: 5 * nod });
  put(906, 807, 1.02, 'elder', { pose: 'sit+cup', prop: 'cup', dir: 1, headTurn: 46, headTilt: K.sway(t, 5, 2) });
  // sitting, near side, with the things they share
  put(1137, 838, 1.12, 'maiMan', { pose: 'sit+teach', prop: 'book', dir: -1, expr: 'talk', talking: true, poseOverride: { headTilt: K.sway(t, 3.4, 2.5) }, ...speak(t) });
  K.props.jug(ctx, P, 1050, 852, 0.76, { flip: true }); K.props.cup(ctx, P, 1072, 859, 0.85);
  put(850, 846, 1.13, 'plum', { pose: K.blend('sit', 'sit+talk', ask), view: 'side', dir: 1 });
  blades([[812, 812], [1040, 816]]);
  put(972, 863, 1.17, 'scarf', { pose: 'sit', view: 'back', dir: 1, headTurn: 98 });
  blades([[832, 852], [906, 872], [1016, 877], [1100, 850], [1184, 850], [1210, 822]]);
}
// the open hand of the man who teaches rises and falls while he speaks
const speak = (t) => ({ armF: { a: [44 + K.sway(t, 4.2, 7), 112 + K.sway(t, 4.2, 14, 0.12)], hand: 'open' } });

// ---------------------------------------------------------------- the people who come up the path to join
const WAY = [[815, 820], [850, 800], [910, 783], [980, 773], [1040, 767], [1075, 763], [1200, 762], [1420, 762]];
// they come from behind the house that is being built and walk along the top of the hill with their feet on the ground, one after the other, into the gap between the two standing pairs
function joiners(ctx, P, env) {
  const { t, s } = env, z = 1400, u = Math.max(0, 4.7 - s), left = u > 0.9 ? 26 * (u - 0.45) : 26 * u * u / 1.8, stop = K.smooth(3.95, 4.8, s);   // left: how far the first still has to go
  const one = (x0, k, pace, who, o) => {                                   // pace: those behind walk a little faster, so that the family closes up as it arrives
    const go = left * pace, x = x0 + go, h = H / 1.4 * k;
    const [X, Y] = at(z, x, K.ridgeY(WAY, x) + (o.dy || 0));
    if (env.vis(X, Y - h / 2, h)) K.person(ctx, P, X, Y, h, { ...who, t, dir: -1, shadow: '#5F9E40', pose: K.blend(K.act.walk((560 + (o.step || 0) - go) / 1.4, h * (o.kid ? 0.62 : 1), { arms: o.arms }), o.end || 'stand', stop) });
  };
  one(1068, 0.96, 1.5, K.extra('tano', 21, { who: 'woman', prop: 'basket', propOpts: { fill: '#E8B040' } }), { arms: 'headCarry', end: 'headCarry' });
  one(1023, 1, 1.25, K.cast('tanoGirl'), { kid: true, dy: 3 });
  one(984, 1, 1, K.extra('tano', 5, { who: 'man', color: '#A8375C' }), { dy: 2, step: 40 });
}

const LANE = [[1080, 526, 8], [1075, 541, 9], [1056, 566, 13], [1104, 596, 19], [1092, 636, 27], [1010, 684, 38], [972, 744, 52], [1010, 830, 74], [1090, 960, 105]];   // the way on, beyond the village
const LANE_M = [[1076.5, 526, 8], [1071.5, 541, 9], ...LANE.slice(2)];         // 9:16: over the crest a little farther left, onto the foot of the path in the next place

const FAR = [[-1500, 556], [200, 561], [520, 548], [700, 555], [860, 545], [1010, 551], [1100, 538], [1230, 546], [1390, 527], [1560, 536], [1900, 518], [2600, 520]];   // the far meadow, a gently rolling edge
// a road over a crest: cut by the outline of its ground, so that it starts behind the crest without a visible end
const roadOn = (ctx, P, ground, pts, o = {}) => { ctx.save(); ctx.clip(ground); K.road(ctx, P, pts, o); ctx.restore(); };

// ---------------------------------------------------------------- one road over many folds
// Where the flight passes (set-local x, y, z), every half second from 41.0 s to 47.5 s and 50.0 s to 51.5 s: `node world/render.mjs info` minus the origin of this set.
const FLIGHT = {
  d: [[-336, -29, -3660], [-213, -40, -3279], [-169, -35, -2874], [-135, -18, -2441], [-108, 8, -1994], [-87, 37, -1554], [-72, 64, -1138], [-63, 86, -764], [-60, 96, -450], [-62, 99, -162], [-68, 101, 125], [-74, 103, 376], [-80, 105, 559], [-82, 105, 639], [-70, 101, 666], [-28, 91, 791], [21, 30, 1037], [38, -138, 1244]],
  m: [[-336, -36, -3660], [-217, -40, -3280], [-157, -36, -2874], [-111, -20, -2438], [-71, 4, -1990], [-39, 31, -1548], [-15, 57, -1131], [1, 78, -759], [10, 90, -450], [14, 96, -169], [18, 101, 109], [20, 104, 352], [22, 107, 526], [23, 108, 599], [25, 105, 612], [35, 93, 764], [48, 27, 1046], [53, -146, 1250]],
};
// Where the road goes over the ridge of each ground: depth, x and y (set-local), width there.
const FOLDS = {
  d: [[1250, -110, 239, 24], [1000, -190, 233, 32], [820, -175, 316, 50], [250, -130, 288, 52], [-450, -60, 292, 52], [-1200, -170, 300, 52], [-2000, -60, 306, 52], [-2800, -250, 312, 52]],
  m: [[1250, -110, 239, 24], [1000, -190, 233, 32], [820, -74, 316, 50], [250, -55, 288, 52], [-450, -50, 292, 52], [-1200, -110, 300, 52], [-2000, -50, 306, 52], [-2800, -250, 312, 52]],
};
// The road on ground z, below the bends `top` that are drawn freely: it follows the points of this ground that lie behind the start of the next, nearer
// piece as the camera flies on. So the two pieces meet at the fold in every frame. Everything set-local: [[x, y, width], ...]
function follow(aspect, z, top) {
  const F = FOLDS[aspect], n = F.find((f) => f[0] < z), out = top.slice(), slope = z === 1400 ? 8 : z === 1000 ? 2.4 : 1.1, last = () => out[out.length - 1];
  if (n) {
    const cams = FLIGHT[aspect], N = (cams.length - 1) * 10;
    for (let i = n[0] > -1500 ? 20 : n[0] > -2500 ? 12 : 0; i <= N; i++) {
      const j = Math.min(cams.length - 2, Math.floor(i / 10)), c = [0, 1, 2].map((q) => K.lerp(cams[j][q], cams[j + 1][q], i / 10 - j)), d = n[0] - c[2];
      if (d < 130) break;
      const k = (z - c[2]) / d, p = [c[0] + (n[1] - c[0]) * k, c[1] + (n[2] - c[1]) * k, n[3] * k];
      if (p[1] > last()[1] + Math.max(14, last()[2] * 0.42)) out.push(p);
    }
    // no hairpins: the points for the far, early part of the flight give way to the later ones, which are seen large
    for (let i = out.length - 2; i >= top.length; i--) { const r = slope * (out[i + 1][1] - out[i][1]); out[i][0] = K.clamp(out[i][0], out[i + 1][0] - r, out[i + 1][0] + r); }
    const e = top[top.length - 1]; while (out.length > top.length + 1 && Math.abs(out[top.length][0] - e[0]) > slope * 1.2 * (out[top.length][1] - e[1])) out.splice(top.length, 1);
    const [p, q, n2] = [e, out[top.length], out[top.length + 1]];   // an even bend from the free part into the followed part
    if (p && q && n2 && q[1] - p[1] > 1.2 * p[2]) { const D = q[1] - p[1], m0 = (q[0] - p[0]) / D, m1 = (n2[0] - q[0]) / (n2[1] - q[1]); out.splice(top.length, 0, ...[0.25, 0.5, 0.75].map((u) => [p[0] + (3 * u * u - 2 * u ** 3) * (q[0] - p[0]) + ((u ** 3 - 2 * u * u + u) * m0 + (u ** 3 - u * u) * m1) * D, p[1] + u * D, K.lerp(p[2], q[2], u)])); }
  }
  const a = out[out.length - 2], b = last(), g = (b[0] - a[0]) / Math.max(1, b[1] - a[1]), m = K.clamp(g, -0.8, 0.8);   // then on toward the viewer
  for (const q of [160, 460, 1300]) out.push([b[0] + m * q * 0.7, b[1] + q, b[2] * (1 + q / 330)]);
  return out;
}
const home = (z, pts) => pts.map(([x, y, w]) => [960 + x * 1000 / z, 540 + y * 1000 / z, w * 1000 / z]);
const both = (f) => ({ d: f('d'), m: f('m') });
const local = (pts) => pts.map(([x, y, w]) => [x - 960, y - 540, w]);
// height and half width of a road at Y, to keep plants off it
const offRoad = (road, margin) => (x, Y) => { for (let k = 1; k < road.length; k++) if (road[k][1] >= Y) { const a = road[k - 1], b = road[k], u = K.clamp((Y - a[1]) / Math.max(1, b[1] - a[1])); return Math.abs(x - K.lerp(a[0], b[0], u)) < K.lerp(a[2], b[2], u) * 0.6 + margin; } return false; };

export default function (S) {
  // ---------------- the bay, far off ----------------
  S.layer(4700, 'bay', (ctx, P, env) => {
    for (const [x, w, k] of [[640, 60, 1], [742, 44, 0], [838, 72, 1], [905, 38, 0], [985, 58, 0], [1040, 34, 1], [1168, 64, 1], [1216, 40, 0], [1330, 76, 0], [1424, 50, 1]]) if (env.vis(x, K.ridgeY(FAR, x), w)) { if (k) K.fgBush(ctx, P, x, K.ridgeY(FAR, x) + 5, w, w * 0.32, { seed: x, kind: 'lobes', flowers: 0, color: '#6FB04A' }); else K.roundTree(ctx, P, x, K.ridgeY(FAR, x) + 5, w * 0.8, { seed: x, shape: 'cloud' }); }
    const g0 = K.ground(ctx, P, FAR, 0, '#AEDD72', { color2: '#6FBE5C', depth: 130, light: '#D8EE94', shade: '#5DB06A' });
    roadOn(ctx, P, g0, env.aspect === 'm' ? LANE_M : LANE);
    K.bay(ctx, P, [[-6000, 574], [-600, 573], [420, 574], [640, 578, 1.6], [760, 588, 2], [800, 604, 2], [740, 624, 2], [560, 640, 2], [200, 654], [-6000, 660]], { t: env.t, beach: 13, shallow: 11, far: 0.4, seed: 4 });
    // the valley behind the village: a lane, trees and bushes, seen when the camera has flown over the roofs
    const r = K.rng(77);
    [566, 584, 608, 640, 684, 744, 830].forEach((y, j) => {
      const q = 0.34 + j * 0.17, step = 78 + j * 16;
      for (let X = 90 + j * 9; X < 1960; X += step) {
        const x = X + r.range(-0.4, 0.4) * step, Y = y + r.range(-6, 9) * (1 + j * 0.3), kind = r(), sd = r.int(1, 999), lane = LANE.reduce((a, b) => (Math.abs(b[1] - Y) < Math.abs(a[1] - Y) ? b : a));
        if ((x < 900 && Y < 690) || Math.abs(x - lane[0]) < 30 + lane[2] * 1.6 || !env.vis(x, Y, 90)) continue;
        if (kind < 0.16) K.treeGroup(ctx, P, x, Y, 84 * q, { seed: sd }); else if (kind < 0.32) K.roundTree(ctx, P, x, Y, 76 * q, { seed: sd, shape: sd % 2 ? 'dome' : 'cloud' });
        else if (kind < 0.8) K.fgBush(ctx, P, x, Y, 64 * q, 20 * q, { seed: sd, kind: sd % 3 ? 'lobes' : 'blades', flowers: 0, color: sd % 2 ? '#3A9A58' : '#2B8250' }); else K.rocks(ctx, P, x, Y, 34 * q, sd);
      }
    });
    K.boat(ctx, P, 620, 606, 34, { t: env.t, seed: 4 }); K.boat(ctx, P, 440, 598, 26, { t: env.t, people: 2, seed: 7 });
  });
  // ---------------- the village below ----------------
  const vHill = [[-1500, 690], [300, 640], [560, 622], [760, 606], [960, 588], [1200, 560], [1500, 520], [2000, 470], [3400, 440]];
  S.layer(3300, 'village', (ctx, P, env) => {
    K.ground(ctx, P, vHill, 0, '#8FD477', { color2: '#4FAE5C', depth: 240, light: '#C4EC94' });
    K.hillMarks(ctx, P, vHill, { seed: 21, depth: 200, cell: 110, size: 0.7, color: '#4AA35A', bush: 0.3 });
    K.village(ctx, P, 500, 706, { rows: 4, rowH: 34, stepX: 70, scale: 0.55, seed: 2044, xEnd: 1190, gap: 0.3, ridge: vHill, vis: env.vis });
    // gardens at the foot of the village, seen on the way out
    for (const [x, y, h, c] of [[590, 742, 40, 0], [690, 752, 46, 1], [775, 738, 34, 1], [860, 758, 50, 0], [935, 742, 38, 1], [1010, 764, 52, 1], [1095, 744, 42, 0], [1180, 760, 48, 1], [1290, 730, 44, 0]]) if (env.vis(x, y, h)) { if (c) K.roundTree(ctx, P, x, y, h, { seed: x, shape: x % 2 ? 'dome' : 'cloud' }); else K.treeGroup(ctx, P, x, y, h, { seed: x }); }
    for (const [x, y, w] of [[640, 748, 40], [735, 768, 52], [905, 772, 48], [965, 754, 34], [1060, 780, 56], [1140, 752, 38], [820, 790, 60], [1238, 656, 84], [1196, 662, 50]]) K.fgBush(ctx, P, x, y, w, w * 0.34, { seed: x, kind: 'lobes', flowers: 0, color: '#3A9A55' });
  });
  // ---------------- a sunny slope with trees ----------------
  const slope = land(2300, [[-4000, 1000], [-900, 930], [-200, 850], [300, 800], [700, 790], [1100, 740], [1600, 660], [2300, 600], [5200, 560]]);
  S.layer(2300, 'slope', (ctx, P, env) => {
    const R = (X) => K.ridgeY(slope, X);
    K.roundTree(ctx, P, 640, R(640) + 6, 130, { seed: 3, shape: 'dome' });
    for (const [X, h] of [[1130, 70], [1160, 92], [1330, 84]]) K.teardrop(ctx, P, X, R(X) + 5, h, { seed: X, slim: true, color: X % 3 ? '#6DB33F' : '#A9CF3F' });
    const g0 = K.ground(ctx, P, slope, 0, '#C6E35C', { color2: '#8CCB4B', depth: 200, light: '#E2F08C' });
    roadOn(ctx, P, g0, [[1080, R(1080) - 20, 5], [1075, R(1075) - 2, 5], [1062, R(1062) + 24, 12], [1090, R(1090) + 62, 22], [1060, R(1060) + 124, 36], [1000, R(1000) + 220, 58], [1050, R(1050) + 380, 92]]);
    K.hillMarks(ctx, P, slope, { seed: 6, depth: 200, cell: 110, size: 0.75, color: '#8DB53C', scallop: 0.7, tree: 0.1, treeH: [26, 50], flower: 0.1, avoid: (x, y) => x > 940 && x < 1130 });
    for (const [X, d, h, c] of [[820, 60, 56, 1], [1250, 150, 60, 0], [720, 130, 80, 0], [1330, 170, 90, 1]]) if (env.vis(X, R(X) + d, h)) { if (c) K.roundTree(ctx, P, X, R(X) + d, h, { seed: X, shape: 'dome' }); else K.treeGroup(ctx, P, X, R(X) + d, h, { seed: X }); }
    for (const [X, d, w] of [[900, 40, 34], [1170, 90, 36], [860, 120, 50], [1160, 170, 60], [1200, 130, 44]]) K.fgBush(ctx, P, X, R(X) + d, w, w * 0.36, { seed: X, kind: 'lobes', flowers: 0, color: '#6BAA45' });
  });
  // ---------------- the shoulder of our hill: tall trees ----------------
  const crest = land(1400, [[-3000, 1010], [-600, 890], [200, 812], [600, 786], [820, 772], [940, 766], [1100, 758], [1300, 754], [1800, 766], [2600, 800], [5000, 900]]);
  const crestRoad = both((a) => home(1400, follow(a, 1400, local([[1110, 748, 4], [1078, 757, 5], [1040, 767, 8], [980, 774, 12], [910, 781, 17]]))));
  S.layer(1400, 'crest', (ctx, P, env) => {
    const R = (X) => K.ridgeY(crest, X);
    K.teardrop(ctx, P, 826, R(826) + 12, 236, { seed: 41, color: '#5C9F42', shape: 'fat' }); K.teardrop(ctx, P, 884, R(884) + 12, 276, { seed: 48, color: '#4C8F3F', shape: 'tall' });
    K.teardrop(ctx, P, 1340, R(1340) + 6, 190, { seed: 47, color: '#5FA145' });
    const g0 = K.ground(ctx, P, crest, 0, '#A8D352', { color2: '#78B648', depth: 180 });
    roadOn(ctx, P, g0, crestRoad[env.aspect]);
    K.hillMarks(ctx, P, crest, { seed: 16, depth: 160, cell: 90, size: 0.7, color: '#6FA83F', tuft: 0.8, flower: 0.2 });
    joiners(ctx, P, env);
  });
  // ---------------- the house that is being built, and the path the others come by ----------------
  const yard = land(1250, [[-3000, 1000], [-500, 880], [200, 815], [560, 794], [800, 780], [1000, 777], [1100, 774], [1500, 778], [2000, 800], [2800, 860], [5000, 960]]);
  const yardRoad = both((a) => home(1250, follow(a, 1250, local([[905, 762, 18], [850, 779, 24], [800, 787, 28]]))));
  S.layer(1250, 'yard', (ctx, P, env) => {
    const g0 = K.ground(ctx, P, yard, 0, '#97C74D', { color2: '#80B848', depth: 160 });
    roadOn(ctx, P, g0, yardRoad[env.aspect]);
    K.hillMarks(ctx, P, yard, { seed: 31, depth: 120, cell: 80, size: 0.6, scallop: 0.2, tuft: 0.9, flower: 0.3 });
    const [hx, hy] = at(1250, 1112, 802);
    // the wall stands in the grass: its shadow falls toward us, tufts and loose bricks lie along its foot
    P.blob(ctx, hx + 74, hy + 3, 92, 11, '#3E7E34', 0.6); P.blob(ctx, hx + 224, hy + 3, 58, 10, '#3E7E34', 0.6); P.blob(ctx, hx + 120, hy + 9, 170, 13, '#4C8C3A', 0.35);
    K.halfHouse(ctx, P, hx, hy, 262, 216, { seed: 6 });
    const f = K.rng(29);
    for (let X = hx - 8; X < hx + 262; X += f.range(5, 17)) if (X < hx + 142 || X > hx + 192) K.tuft(ctx, X, hy + f.range(1, 5), f.range(6, 14), f() < 0.55 ? '#4F9440' : '#86BC4A', { n: f.int(3, 5), seed: Math.round(X) });
    for (const [x, y, r] of [[22, 11, -7], [33, 15, 12], [116, 9, 6]]) { ctx.save(); ctx.translate(hx + x, hy + y); ctx.rotate(K.rad(r)); P.blob(ctx, 0, 1, 9, 3, '#3E7E34', 0.6); P.fill(ctx, K.rectPath(0, 0, 13, 6.5, 1), '#E79A50'); ctx.restore(); }
    K.props.bricks(ctx, P, hx + 176, hy + 16, 0.9, { cols: 4, rows: 4 }); K.props.timber(ctx, P, hx + 60, hy + 22, 1.1, { n: 4 });
  });
  // ---------------- the circle ----------------
  const top = [[-3000, 1010], [-600, 880], [200, 806], [560, 787], [680, 779], [780, 773], [880, 778], [975, 768], [1080, 775], [1190, 767], [1290, 777], [1400, 773], [1800, 806], [2600, 880], [5000, 1010]];
  const circleRoad = { d: home(1000, follow('d', 1000, local([[800, 746, 27], [770, 773, 32], [741, 794, 36], [744, 826, 43], [768, 858, 51]]))), m: home(1000, follow('m', 1000, local([[800, 746, 27], [770, 773, 32], [741, 794, 36], [744, 828, 43], [784, 860, 50]]))) };
  S.layer(1000, 'circle', (ctx, P, env) => {
    const g0 = K.ground(ctx, P, top, 0, '#88B949', { color2: '#5F9A3C', depth: 200, mottlePx: 3 });
    roadOn(ctx, P, g0, circleRoad[env.aspect]);
    const on = offRoad(circleRoad[env.aspect], 24);
    K.hillMarks(ctx, P, top, { seed: 64, depth: 270, cell: 74, size: 0.5, scallop: 0.2, tuft: 0.9, flower: 0.4, avoid: (x, y) => y < K.ridgeY(top, x) + 10 || on(x, y) });
    { const r = K.rng(58); for (let X = 480; X < 1420; X += r.range(14, 74)) if (!on(X, K.ridgeY(top, X) + 3)) K.tuft(ctx, X, K.ridgeY(top, X) + r.range(2, 6), r.range(5, 12), r() < 0.5 ? '#6FA83F' : '#A5CF58', { n: r.int(3, 5), seed: Math.round(X) }); }   // grass breaks the line of the fold
    K.rocks(ctx, P, 770, 806, 84, 11);
    circle(ctx, P, env);
    // flowers at the edge of the circle
    K.fgBush(ctx, P, 1226, 872, 124, 62, { seed: 9, flowers: 8, color: '#1B5F41', t: env.t }); K.fgBush(ctx, P, 1166, 880, 66, 28, { seed: 12, flowers: 4, color: '#2A7A48', t: env.t });
    K.fgBush(ctx, P, 548, 880, 170, 70, { seed: 13, kind: 'lobes', flowers: 0, color: '#1F6644', t: env.t });
  }, { near: 20 });

  const near = [[-3000, 1100], [-600, 985], [200, 934], [560, 916], [740, 925], [900, 925], [1010, 917], [1150, 927], [1330, 906], [1800, 930], [2600, 990], [5000, 1100]];
  const nearRoad = both((a) => { const n = FOLDS[a][2]; return home(820, follow(a, 820, [[n[1] - 6, n[2] - 26, n[3]], [n[1], n[2], n[3]]])); });
  S.layer(820, 'near', (ctx, P, env) => {
    const g = (X) => K.ridgeY(near, X), road = nearRoad[env.aspect], on = offRoad(road, 40);
    const g0 = K.ground(ctx, P, near, 0, '#7FB445', { color2: '#5F9A3C', depth: 200, mottlePx: 3 });
    roadOn(ctx, P, g0, road);
    K.hillMarks(ctx, P, near, { seed: 15, depth: 330, cell: 84, size: 0.62, color: '#5C9E40', scallop: 0.3, mound: 0.4, tuft: 0.9, flower: 0.45, avoid: (x, y) => y < g(x) + 12 || on(x, y) });
    // low bushes and stones that break the wide meadow while the camera passes over it (below the picture by the time of the hero)
    for (const [x, y, w, h, sd] of [[1215, 1138, 250, 74, 61], [1330, 1262, 300, 92, 64], [560, 1190, 260, 78, 66], [1130, 1392, 330, 100, 68]]) if (env.vis(x, y, w) && !on(x - w * 0.5, y) && !on(x + w * 0.5, y)) { K.fgBush(ctx, P, x, y, w, h, { seed: sd, color: sd % 2 ? '#2F7A48' : '#3F8B46', flowers: 6, t: env.t }); K.grass(ctx, P, x - w * 0.62, y + 12, w * 0.5, h * 0.55, { seed: sd, t: env.t, colors: BLADES }); K.rocks(ctx, P, x + w * 0.58, y + 16, w * 0.26, sd); }
    const r = K.rng(12);
    for (const [y0, cell, k] of [[30, 180, 0.6], [84, 170, 0.75], [150, 190, 0.9], [235, 210, 1.05], [340, 260, 1.25], [450, 300, 1.6], [580, 340, 1.9], [730, 380, 2.2]]) for (let x0 = -600 + y0; x0 < 2600; x0 += cell) {
      const x = x0 + r.range(0, 0.8) * cell, y = g(x) + y0 + r.range(-26, 26), w = r.range(56, 104) * k, h = r.range(20, 32) * k, kind = r(), sd = r.int(1, 999);
      if (r() < 0.2 || on(x - w * 0.5, y) || on(x + w * 0.5, y) || !env.vis(x, y, w)) continue;
      if (kind < 0.55) K.fgBush(ctx, P, x, y, w, h, { seed: sd, kind: sd % 3 ? 'lobes' : 'blades', color: sd % 2 ? '#3F8B46' : '#569A44', flowers: sd % 3 ? 0 : 3, t: env.t });
      else if (kind < 0.7) K.rocks(ctx, P, x, y, w * 0.45, sd); else K.grass(ctx, P, x, y, w * 0.7, h * 0.9, { seed: sd, t: env.t, colors: BLADES });
    }
  }, { near: 16 });

  // ---------------- on the way: from the window up through the meadow ----------------
  const tone = [null, ['#88BB48', '#66A440'], ['#9BCB4E', '#6CAC43'], ['#8CC04B', '#62A242'], ['#9FCF50', '#6CAE44'], ['#8ABF4A', '#5E9E42']];
  const side = {
    1: (ctx, P, e, g) => { K.rocks(ctx, P, 640, g(640) + 34, 110, 5); K.fgBush(ctx, P, 1500, g(1500) + 40, 300, 92, { seed: 5, flowers: 8, color: '#1F6644', t: e.t }); K.grass(ctx, P, 560, g(560) + 30, 150, 60, { seed: 3, t: e.t, colors: BLADES }); K.fgBush(ctx, P, 1440, g(1440) + 215, 270, 92, { seed: 35, flowers: 9, color: '#236B45', t: e.t }); K.rocks(ctx, P, 1090, g(1090) + 330, 120, 14); K.fgBush(ctx, P, 520, g(520) + 390, 330, 110, { seed: 37, flowers: 8, color: '#2A7A48', t: e.t }); },
    2: (ctx, P, e, g) => { K.roundTree(ctx, P, 330, g(330) + 12, 400, { seed: 20, shape: 'dome' }); K.fgBush(ctx, P, 560, g(560) + 44, 230, 70, { seed: 8, flowers: 7, color: '#236B45', t: e.t }); K.teardrop(ctx, P, 1540, g(1540) + 12, 420, { seed: 41, color: '#4A9A43' }); K.teardrop(ctx, P, 1670, g(1670) + 14, 330, { seed: 46, color: '#6DB33F' }); },
    3: (ctx, P, e, g) => { K.fgBush(ctx, P, 1200, g(1200) + 46, 270, 84, { seed: 15, flowers: 8, color: '#1F6644', t: e.t }); K.rocks(ctx, P, 1010, g(1010) + 40, 100, 9); K.grass(ctx, P, 480, g(480) + 40, 180, 80, { seed: 6, t: e.t, colors: BLADES }); },
    4: (ctx, P, e, g) => { K.teardrop(ctx, P, 270, g(270) + 14, 430, { seed: 52, color: '#3F9144' }); K.teardrop(ctx, P, 390, g(390) + 16, 330, { seed: 55, color: '#7ABB3F' }); K.roundTree(ctx, P, 1610, g(1610) + 14, 430, { seed: 23, shape: 'cloud' }); K.fgBush(ctx, P, 620, g(620) + 50, 210, 66, { seed: 18, flowers: 6, color: '#236B45', t: e.t }); },
    5: (ctx, P, e, g) => { K.fgBush(ctx, P, 380, g(380) + 60, 330, 104, { seed: 25, flowers: 9, color: '#1B5C40', t: e.t }); K.fgBush(ctx, P, 1230, g(1230) + 60, 380, 110, { seed: 28, flowers: 9, color: '#1F6644', t: e.t }); },
  };
  // flowers, bushes, stones and grass along the path, larger toward the viewer
  const verge = (ctx, P, env, road, i, on) => {
    const r = K.rng(i === 1 ? 432 : 400 + i);
    for (let k = 2; k < road.length - 2; k += k < 5 ? 2 : 1) for (const d of [-1, 1, -1, 1]) {
      const [x, y, w] = road[k], q = w / 52, j = r.range(0.9, 5.4), X = x + d * w * j, Y = y + r.range(-14, 30) * q, sd = r.int(1, 999), kind = r(), S = r.range(0.7, 1.2) * q;
      if (!env.vis(X, Y, 120 * q) || on(X - 50 * S, Y) || on(X + 50 * S, Y)) continue;
      if (kind < 0.3) K.fgBush(ctx, P, X, Y, 92 * S, 40 * S, { seed: sd, flowers: 6, color: sd % 2 ? '#33834A' : '#4A9446', t: env.t });
      else if (kind < 0.5) for (let n = 0; n < 5; n++) K.star(ctx, X + r.range(-50, 50) * S, Y + r.range(-14, 14) * S, 5.5 * S, { color: n % 2 ? '#F2A0B4' : '#E0607E' });
      else if (kind < 0.72) K.rocks(ctx, P, X, Y, 46 * S, sd); else K.grass(ctx, P, X, Y, 80 * S, 34 * S, { seed: sd, t: env.t, colors: BLADES });
    }
  };
  const way = (a, i) => {
    const [z, px, y] = FOLDS[a][i + 2];
    const ridge = [[-4200, y + 60], [-1200, y - 16], [-420, y - 40], [px - 90, y - 8], [px, y], [px + 90, y - 5], [560, y - 34], [1300, y - 20], [4200, y + 50]].map(([p, q]) => [960 + p, 540 + q]);
    const road = follow(a, z, [[px - 8, y - 40, 50], [px, y, 52]]).map(([x, Y, w]) => [960 + x, 540 + Y, w]);
    return { ridge, road, on: offRoad(road, 88) };
  };
  for (let i = 1; i < 6; i++) {
    const w = { d: way('d', i), m: way('m', i) };
    S.layer(FOLDS.d[i + 2][0], 'way' + i, (ctx, P, env) => {
      const { ridge, road, on } = w[env.aspect], g = (X) => K.ridgeY(ridge, X);
      const g0 = K.ground(ctx, P, ridge, 0, tone[i][0], { color2: tone[i][1], depth: 260 });
      roadOn(ctx, P, g0, road);
      K.hillMarks(ctx, P, ridge, { seed: 70 + i, depth: 240, cell: 120, size: 0.9, scallop: 0.35, tuft: 0.9, mound: 0.3, flower: 0.5, color: '#5C9E40', avoid: (x, yy) => yy < g(x) + 14 || on(x, yy) });
      side[i](ctx, P, env, g); verge(ctx, P, env, road, i, offRoad(road, 6));
    }, { dist: 1000, near: 24 });
  }

  // ---------------- shots ----------------
  const hero = { at: [992, 725], z: 1000, h: H };
  S.shot('d', 'in', { x: -60, y: 96, z: -450, sy: -0.07 });
  S.shot('d', 'hero', { ...hero, size: 0.385, screen: [0.665, 0.605], sy: -0.1 });
  S.shot('d', 'pass', { x: 6, y: 76, z: 925, sy: -0.075 }, 0.82);             // first forward between the two standing pairs, then up: people leave by the sides
  S.shot('d', 'out', { x: 60, y: -240, z: 1500 });
  S.shot('m', 'in', { x: 10, y: 90, z: -450, sy: -0.12 });
  S.shot('m', 'hero', { at: [992, 725], z: 1000, h: H, size: 0.195, screen: [0.52, 0.42], sy: -0.18 });
  S.shot('m', 'hold', { x: 25, y: 104, z: 614, sy: -0.18 });                    // straight in, so that nobody at the sides is cut
  S.shot('m', 'pass', { x: 44, y: 76, z: 925, sy: -0.13 }, 0.82);
  S.shot('m', 'out', { x: 60, y: -250, z: 1500 });
}
