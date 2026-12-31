// 03 home: the way back to Tano (seen only in the travel c03). A small stone bridge, five walkers, a Tano house; the camera goes in at its door.
import { K, PAL } from '../kit/index.js';

const HOUSE = [772, 709, 476, 350, { doorX: 0.6, doorW: 0.34, doorH: 0.62, steps: 1 }], door = K.heroDoor(...HOUSE);
// The five come home after the greeting at Mai: they are not drawn before UP0 (the group in Mai has left the picture by then), rise into sight from behind the bridge until UP1, and walk on up the road.
const UP0 = 28.2, UP1 = 30.6, T0 = 28.5, RISE = 262, up = (t) => (1 - K.clamp((t - UP0) / (UP1 - UP0))) ** 1.6 * RISE;     // UP0, UP1, T0 in film seconds

// The path up to the doorstep lies partly on the house's layer (1600) and partly on the yard's (1540). Close to the door the yard slides away under the camera, so the
// house's piece runs from the doorstep to the place where the camera now sees the yard's path cross its ridge: one path with straight edges at every moment.
const PATH = 135, CREST = 720;                           // width and height of the yard's path at its ridge (home px of the yard)
function lastPiece(env) {
  const cx = env.cam.x - env.set.origin[0], cy = env.cam.y - env.set.origin[1], cz = env.cam.z - env.set.origin[2], q = Math.min(4, (1600 - cz) / Math.max(12, 1540 - cz));
  const x = 960 + (cx + ((door.x - 960) * 1.54 - cx) * q) / 1.6, y = 540 + (cy + ((CREST - 540) * 1.54 - cy) * q) / 1.6, w = (PATH * 1.54 * q) / 1.6, w0 = (PATH * 1.54) / 1.6;
  const y0 = 704, y1 = Math.max(y0 + 8, y), on = (k) => [K.lerp(door.x, x, k), K.lerp(y0, y1, k), K.lerp(w0, w, k)];
  return [[door.x, 690, w0], on(0), on(1), on(1.6)];
}

// The yard's path below the doorstep. As the camera comes near, the meadow's crest slides down over the yard. Each point is the place (yard px) and width where the middle of
// the meadow's road (1042, 866, width 200) covers the yard at one moment, so the two pieces meet at every moment. The two formats have different cameras, so each has its own points.
// If the camera of c03, the meadow's crest or the first points of its road change, work these out again: q = (1540 - cz) / (960 - cz), X = 960 + (cx + (82 * 0.96 - cx) * q) / 1.54,
// Y = 540 + (cy + (325.5 * 0.96 - cy) * q) / 1.54, width = 200 * 0.96 * q / 1.54 (cx, cy, cz = camera in this set); then a few px of correction, because K.ribbon tilts its
// edges on a slanting path: what must meet is the two edges, not the middle.
const YARD_PATH = {
  d: [[1058, 805, 155], [1056, 841, 182], [1053, 890, 219], [1047, 1007, 308], [1040, 1136, 404], [1020, 1500, 678]],
  m: [[1073, 809, 153], [1082, 842, 179], [1096, 885, 211], [1115, 952, 261], [1132, 1019, 311], [1164, 1150, 409], [1276, 1540, 696]],
};

export default function (S) {
  // haze: this country is seen from far off, behind Mai, for a long time. With full haze it stood there as a flat mint band; so the layers take about half of it, the near ones more.
  // ---------------- behind the house: a hill with a far town, the village on its slope ----------------
  const far = [[-2400, 566], [-900, 520], [-200, 500], [300, 524], [800, 560], [1300, 520], [1800, 470], [2500, 486], [3600, 540]];
  S.layer(4300, 'farHill', (ctx, P) => {
    K.ground(ctx, P, far, 0, '#B2DD60', { color2: '#7FC552', depth: 200, light: '#D6EE92', shade: '#6DB956' });
    K.hillMarks(ctx, P, far, { seed: 14, depth: 130, cell: 130, color: '#68B250', light: '#DDF2A0', tree: 0.35, treeH: [30, 60], treeColor: '#4FA552', mound: 0.3 });
    K.town(ctx, P, 90, 540, 250, { n: 9, seed: 3 });
  }, { haze: 0.45 });
  const vHill = [[-1500, 640], [-400, 640], [300, 650], [800, 630], [1100, 560], [1320, 470], [1560, 420], [1760, 340], [2100, 300], [2600, 260], [3400, 240]];
  S.layer(3000, 'village', (ctx, P, env) => {
    K.ground(ctx, P, vHill, 0, '#8DD368', { color2: '#48A955', depth: 330, light: '#C6EC8E' });
    K.hillMarks(ctx, P, vHill, { seed: 21, depth: 330, cell: 130, color: '#3C9556', bush: 0.3, scallop: 0.3 });
    K.village(ctx, P, 1330, 690, { rows: 6, rowH: 58, stepX: 46, scale: 0.95, seed: 77, xEnd: 2700, gap: 0.38, ridge: vHill, vis: env.vis });
    K.house(ctx, P, 210, 668, 130, 58, { seed: 5, door: 'arch', windows: [[0.2, 0.6], [0.8, 0.6]], winSize: 11 }); K.house(ctx, P, 330, 676, 84, 44, { seed: 8, door: null, windows: [[0.3, 0.6], [0.7, 0.6]], winSize: 9 });
    K.bush(ctx, P, 200, 674, 70, 24, { seed: 3 }); K.bush(ctx, P, 420, 680, 80, 26, { seed: 6 });
  }, { haze: 0.5 });
  const mid = [[-1500, 640], [-500, 646], [100, 660], [600, 690], [1000, 696], [1500, 684], [2100, 650], [3400, 630]];
  S.layer(2150, 'midHill', (ctx, P) => {
    K.treeGroup(ctx, P, 520, 700, 210, { n: 2, seed: 5 }); K.roundTree(ctx, P, 160, 676, 180, { seed: 3, shape: 'dome' }); K.treeGroup(ctx, P, 1610, 694, 240, { n: 2, seed: 9 }); K.roundTree(ctx, P, 1980, 672, 190, { seed: 8, shape: 'cloud' });
    K.ground(ctx, P, mid, 0, '#9EDB5C', { color2: '#55AF4C', depth: 200 });
    K.hillMarks(ctx, P, mid, { seed: 6, depth: 200, color: '#4FA246', bush: 0.25, flower: 0.15 });
  }, { haze: 0.5 });
  // ---------------- the house ----------------
  const foot = [[-1500, 690], [-300, 696], [400, 702], [772, 706], [1300, 706], [2000, 698], [3400, 686]];
  S.layer(1600, 'house', (ctx, P, env) => {
    K.ground(ctx, P, foot, 0, '#93D452', { color2: '#56AC49', depth: 150 });
    K.road(ctx, P, lastPiece(env), { grass: false });   // the last piece of the path, up to the doorstep
    K.heroHouse(ctx, P, 330, 704, 330, 250, { seed: 31, door: null, side: -40, windows: [[0.3, 0.42, 0.17, 0.3, 'arch'], [0.7, 0.42, 0.17, 0.3, 'arch']], jug: false, pot: false, jar: false, t: env.t });
    K.heroHouse(ctx, P, 1330, 705, 390, 290, { seed: 44, door: 'plank', doorX: 0.62, doorW: 0.3, windows: [[0.24, 0.42, 0.15, 0.3, 'rect']], side: 60, jug: false, bush: false, t: env.t });
    K.heroHouse(ctx, P, ...HOUSE.slice(0, 4), { ...HOUSE[4], door: 'portal', seed: 12, side: -56, windows: [[0.22, 0.42, 0.15, 0.32, 'arch']], pot: false, jug: false, t: env.t });
  }, { haze: 0.5, wall: true });
  S.portal('door', { z: 1600, path: () => K.archPath(door.x, door.y, door.w, door.h), at: [door.x, door.y - door.h * 0.48] });
  // ---------------- the yard in front of the door ----------------
  const yard = [[-1500, 706], [-300, 712], [400, 716], [780, 719], [1057, 720], [1400, 719], [2000, 712], [3400, 700]];
  S.layer(1540, 'yard', (ctx, P, env) => {
    // the path begins behind the ridge, square to the doorstep, and then follows YARD_PATH, so that it meets the meadow's road at the meadow's crest
    const g = K.ground(ctx, P, yard, 0, '#8FD150', { color2: '#48A548', depth: 230 }); ctx.save(); ctx.clip(g);
    K.road(ctx, P, [[door.x, 690, 130], [door.x, 738, 138], ...YARD_PATH[env.aspect === 'm' ? 'm' : 'd']]); ctx.restore();
    K.hillMarks(ctx, P, yard, { seed: 64, depth: 240, cell: 90, size: 0.55, scallop: 0.35, tuft: 0.9, flower: 0.4, avoid: (x, y) => Math.abs(x - 1060) < 100 + (y - 719) * 0.6 || y < 730 });
    K.props.plantPot(ctx, P, 950, 732, 1.55, { seed: 2 }); K.props.pot(ctx, P, 912, 738, 1.25, { color: '#C9774A' }); K.props.jug(ctx, P, 1160, 733, 1.45, {}); K.props.pot(ctx, P, 1196, 737, 1.6, { color: '#A8536A' });
    // washing on two posts, beside the house
    const post = (x) => P.fill(ctx, K.roundPoly([[x - 4, 566], [x + 4, 566], [x + 5, 734], [x - 5, 734]], 2), '#9C5A78', { mottle: 0.4 });
    post(566); post(752); K.clothLine(ctx, P, 566, 574, 752, 574, { n: 4, h: 74, t: env.t, seed: 9, colors: ['#C24A72', '#F3DDB4', '#8A3A55', '#E59D33'] });
    K.fgBush(ctx, P, 1290, 746, 170, 62, { seed: 4, t: env.t, flowers: 4, color: '#2A7A48' }); K.fgBush(ctx, P, 640, 752, 190, 56, { seed: 8, t: env.t, flowers: 4, color: '#2A7A48' }); K.rocks(ctx, P, 1430, 752, 90, 11);
  }, { haze: 0.5, near: 16 });
  // ---------------- the meadow before the yard ----------------
  const m1 = [[-1500, 850], [-300, 846], [400, 856], [900, 866], [1200, 864], [1800, 850], [3400, 850]];
  S.layer(960, 'meadow', (ctx, P, env) => {
    K.teardrop(ctx, P, 110, 862, 430, { seed: 41, color: '#3A9649' }); K.teardrop(ctx, P, -60, 862, 330, { seed: 44, color: '#58A848' }); K.roundTree(ctx, P, 1900, 862, 440, { seed: 20, shape: 'dome' });
    const g = K.ground(ctx, P, m1, 0, '#A2DA55', { color2: '#52AC4A', depth: 300 }); ctx.save(); ctx.clip(g);
    K.road(ctx, P, [[1042, 838, 192], [1042, 880, 202], [1034, 908, 222], [1012, 950, 262], [985, 1060, 370], [1010, 1240, 560], [1090, 1560, 900], [1150, 2300, 1500]], { seed: 23418 }); ctx.restore();   // this seed has only light paint and no pebbles at the crest, so no line shows across the path there
    K.hillMarks(ctx, P, m1, { seed: 14, depth: 380, cell: 120, size: 0.8, tuft: 0.9, flower: 0.5, rock: 0.12, bush: 0.12, color: '#4FA246', avoid: (x, y) => Math.abs(x - 1030) < 170 + (y - 860) * 0.8 });
    for (const [x, y, w, h, c, q] of [[560, 930, 300, 86, '#2F8048', 4], [330, 1010, 360, 110, '#256F45', 5], [1480, 940, 320, 92, '#2F8048', 4], [1730, 1030, 380, 120, '#256F45', 6]]) K.fgBush(ctx, P, x, y, w, h, { seed: x, t: env.t, color: c, flowers: q });
    K.rocks(ctx, P, 1290, 926, 110, 7); K.grass(ctx, P, 690, 948, 130, 70, { seed: 3, t: env.t });
  }, { haze: 0.6, near: 16 });
  // ---------------- the road, with the five on their way to the house ----------------
  const m2 = [[-1500, 830], [-400, 812], [300, 806], [800, 812], [1300, 822], [1900, 806], [3400, 830]];
  const road2 = [[1165, 798, 120], [1020, 830, 220], [915, 885, 340], [860, 965, 440], [860, 1090, 540], [930, 1240, 640], [1060, 1500, 800], [1100, 2300, 1400]];
  S.layer(260, 'walkers', (ctx, P, env) => {
    const g = K.ground(ctx, P, m2, 0, '#9AD852', { color2: '#58AE48', depth: 300 });
    ctx.save(); ctx.clip(g); K.road(ctx, P, road2); ctx.restore();
    K.hillMarks(ctx, P, m2, { seed: 31, depth: 340, cell: 110, size: 0.7, tuft: 0.9, flower: 0.4, bush: 0.12, avoid: (x, y) => Math.abs(x - 860) < 340 + (y - 812) * 0.4 });
    K.fgBush(ctx, P, 300, 900, 260, 84, { seed: 6, t: env.t, color: '#2F8048', flowers: 4 }); K.fgBush(ctx, P, 1520, 890, 280, 90, { seed: 9, t: env.t, color: '#2F8048', flowers: 5 }); K.rocks(ctx, P, 1370, 884, 90, 5);
    if (env.t < UP0) return;
    const d = K.clamp((env.t - T0) / 6) * 156, H = 222, rise = up(env.t), way = d * 2.4 + (RISE - rise) * 0.8;
    for (const [n, x, y, k, ph, turn] of [['maiMan', 1034, 890, 0.98, 0.55, -152], ['elder', 868, 878, 1, 0, 128], ['maiElder', 952, 872, 0.97, 0.4, -138], ['maiWoman', 784, 908, 0.98, 0.7, 150], ['plum', 700, 920, 1.02, 0.15, 160]])
      K.person(ctx, P, x + d * 0.42, y + rise - d * 0.16, H * k * (1 - d * 0.0005), K.cast(n, { view: 'back', dir: 1, headTurn: turn, pose: K.act.walk(way, H * k, { view: 'back', phase: ph }), t: env.t }));
  }, { haze: 0.7, dist: 1000, near: 30 });
  // ---------------- the stream and the stone bridge ----------------
  const b0 = [[-1500, 850], [-300, 826], [400, 812], [900, 806], [1300, 812], [1900, 836], [3400, 860]];
  const BR = [610, 966, 450, 164];
  S.layer(-800, 'bridge', (ctx, P, env) => {
    const g = K.ground(ctx, P, b0, 0, '#93D452', { color2: '#4FAA49', depth: 300 });
    ctx.save(); ctx.clip(g);
    K.bay(ctx, P, [[-7000, 872], [-3600, 884], [-2700, 868], [-1900, 880], [-1300, 862], [-800, 872], [-300, 852], [200, 856], [480, 868], [760, 884], [930, 916], [1010, 980], [1050, 1070], [1240, 1210], [1560, 1500], [1800, 2300], [-200, 2300], [150, 1500], [450, 1240], [620, 1080], [650, 1000], [540, 950], [200, 930], [-300, 912], [-800, 942], [-1300, 936], [-1900, 960], [-2700, 936], [-3600, 962], [-7000, 950]], { t: env.t, beach: 22, shallow: 20, seed: 5 });
    K.road(ctx, P, [[-900, 1500, 380], [-500, 1270, 270], [-100, 1120, 190], [220, 1024, 128], [420, 984, 96], [490, 976, 84]]);
    K.road(ctx, P, [[1180, 976, 84], [1260, 962, 92], [1330, 924, 82], [1300, 880, 68], [1220, 850, 56], [1190, 824, 48], [1230, 796, 42]]);
    ctx.restore();
    K.hillMarks(ctx, P, b0, { seed: 12, depth: 420, cell: 120, tuft: 0.9, flower: 0.4, rock: 0.15, bush: 0.2, avoid: (x, y) => x < 1460 || y > 930 });
    K.bridge(ctx, P, ...BR, { t: env.t });
    K.reeds(ctx, P, 1130, 1130, 150, { seed: 2 }); K.reeds(ctx, P, 470, 1160, 170, { seed: 5 });
    for (const [x, y, w, h] of [[1560, 940, 280, 90], [140, 838, 150, 44], [1420, 1080, 300, 100]]) K.fgBush(ctx, P, x, y, w, h, { seed: x, t: env.t, color: '#2F8048', flowers: 4 });
  }, { haze: 0.8, dist: 1000, near: 20 });
  // ---------------- the near bank ----------------
  const b1 = [[-1500, 1010], [-300, 960], [300, 990], [800, 1040], [1300, 1030], [2000, 970], [3400, 1010]];
  S.layer(-1900, 'nearBank', (ctx, P, env) => {
    K.treeGroup(ctx, P, -40, 990, 620, { n: 2, seed: 15 }); K.roundTree(ctx, P, 2030, 1000, 640, { seed: 6, shape: 'cloud' });
    K.ground(ctx, P, b1, 0, '#8CCF50', { color2: '#4FAA49', depth: 420 });
    K.hillMarks(ctx, P, b1, { seed: 23, depth: 700, cell: 170, size: 1.1, tuft: 0.9, flower: 0.5, rock: 0.12, bush: 0.12, color: '#4FA246' });
    for (const [x, y, w, h] of [[260, 1100, 420, 130], [1620, 1120, 460, 140], [900, 1290, 520, 150], [-240, 1200, 460, 150]]) K.fgBush(ctx, P, x, y, w, h, { seed: x + 300, t: env.t, color: '#2A7A48', flowers: 5 });
  }, { dist: 1000, near: 16 });
}
