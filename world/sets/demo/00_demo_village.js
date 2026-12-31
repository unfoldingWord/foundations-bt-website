// demo set 1: a village above a bay in the morning. The camera comes over the grass, passes the people and goes in at the house door.
import { K, PAL } from '../../kit/index.js';

function people(ctx, P, env) {
  const H = 128;
  K.person(ctx, P, 700, 806, H, K.cast('elder', { pose: 'listen', dir: 1 }));
  K.person(ctx, P, 782, 812, H * 0.95, K.cast('curly', { pose: 'talk', dir: 1, poseOverride: { headTilt: K.sway(env.t, 3.2, 3) } }));
  K.person(ctx, P, 962, 808, H, K.cast('plum', { pose: 'kneel', dir: -1 }));
  K.person(ctx, P, 876, 822, H * 0.97, K.cast('scarf', { pose: 'sit', prop: 'book', dir: -1 }));
}
const HOUSE = [1200, 802, 330, 214, { doorX: 0.6, doorW: 0.34, doorH: 0.66, steps: 1 }], door = K.heroDoor(...HOUSE);

export default function (S) {
  // ---------------- far shore: a mint hill with blue-green strokes, cypresses and a few houses ----------------
  const far = [[-2400, 520], [-900, 500], [-200, 520], [120, 486], [420, 520], [720, 566], [1000, 540], [1500, 440], [2200, 380], [3600, 420]];
  S.layer(5200, 'farHill', (ctx, P) => {
    K.ground(ctx, P, far, 0, '#8ED9A0', { color2: '#5FBF80', depth: 170, light: '#C4F0B4', shade: '#3FA58A' });
    K.hillMarks(ctx, P, far, { seed: 14, depth: 90, cell: 120, color: '#3F9C96', light: '#CDF3BC', tree: 0.42, treeH: [34, 74], treeColor: '#2F9A7C', tuft: 0.3, mound: 0.3 });
    K.house(ctx, P, 130, 640, 176, 64, { seed: 5, door: null, windows: [[0.16, 0.66], [0.27, 0.6], [0.86, 0.62]], winSize: 13, color: '#F7CC94' });
    K.house(ctx, P, 480, 646, 116, 44, { seed: 9, door: 'rect', doorX: 0.7, doorW: 14, doorH: 20, windows: [[0.2, 0.62], [0.42, 0.62]], winSize: 10, color: '#F7CC94' });
    for (const [x, w] of [[20, 120], [300, 74], [470, 60], [610, 70]]) K.bush(ctx, P, x, 648, w, w * 0.34, { seed: x, color: '#3FA075' });
  });
  // ---------------- bay ----------------
  S.layer(4600, 'bay', (ctx, P, env) => {
    K.ground(ctx, P, [[-1500, 648], [300, 646], [800, 640], [1200, 640], [2600, 600]], 0, '#7CCB7A', { color2: '#4FAF62', depth: 200, light: '#B6E796' });
    P.fill(ctx, K.spline([[690, 700], [800, 688], [960, 700], [1120, 716], [1270, 752], [1300, 800], [1220, 830], [1060, 790], [800, 780], [680, 746]], true, 0.9), '#FBD9B8', { mottle: 0.5, mottlePx: 3, grain: 1.2 });
    K.bay(ctx, P, [[-2600, 672, 1.2], [-600, 670, 1.2], [300, 668, 1.2], [600, 672, 1.4], [724, 704, 1.9], [668, 742, 3.2], [800, 766, 3], [1060, 772, 2.6], [1230, 806, 1.2], [1210, 860, 1], [960, 920, 1.2], [300, 970, 1], [-2600, 990, 1]], { t: env.t, beach: 46, shallow: 34, far: 0.5, seed: 4 });
    K.cliff(ctx, P, [[742, 676, 14], [860, 672, 30], [1000, 684, 34], [1140, 696, 38], [1250, 722, 44], [1320, 768, 46], [1346, 818, 30]], { seed: 3 });
    K.boat(ctx, P, 170, 702, 96, { people: 2, t: env.t }); K.boat(ctx, P, 900, 842, 122, { t: env.t, seed: 4 });
  });
  // ---------------- village on the hillside ----------------
  const vHill = [[-1500, 1000], [780, 900], [900, 836], [980, 748], [1060, 706], [1140, 690], [1200, 610], [1262, 556], [1360, 530], [1420, 440], [1490, 372], [1610, 346], [1690, 268], [1800, 220], [1960, 204], [2200, 130], [3400, 60]];   // rounded shoulders, one above the other
  S.layer(3300, 'village', (ctx, P, env) => {
    K.ground(ctx, P, vHill, 0, '#7FCB72', { color2: '#3F9F55', depth: 420, light: '#BCE88E' });
    K.hillMarks(ctx, P, vHill, { seed: 21, depth: 420, cell: 130, color: '#3C9556', bush: 0.3, scallop: 0.3 });
    K.village(ctx, P, 1100, 806, { rows: 9, rowH: 62, stepX: 40, scale: 0.98, seed: 2044, xEnd: 2900, gap: 0.36, ridge: vHill, vis: env.vis });
  });
  // ---------------- the foot of our hill ----------------
  const mid = [[-1500, 800], [-500, 780], [-100, 790], [250, 824], [600, 850], [1000, 846], [1500, 800], [2100, 760], [3400, 740]];
  S.layer(2100, 'midHills', (ctx, P) => {
    K.roundTree(ctx, P, -40, K.ridgeY(mid, -40) + 10, 190, { seed: 3, shape: 'dome' }); K.treeGroup(ctx, P, -330, K.ridgeY(mid, -330) + 12, 230, { seed: 5 }); K.treeGroup(ctx, P, 1900, K.ridgeY(mid, 1900) + 12, 210, { seed: 8 });
    K.ground(ctx, P, mid, 0, '#96D65A', { color2: '#4FAA4C', depth: 230 });
    K.hillMarks(ctx, P, mid, { seed: 6, depth: 260, color: '#4FA246', bush: 0.25, rock: 0.12, flower: 0.15 });
  });
  // ---------------- the gathering place ----------------
  const rise = [[-1200, 960], [-400, 884], [0, 832], [330, 796], [600, 782], [840, 774], [1080, 772], [1320, 782], [1600, 808], [1900, 848], [2300, 902], [3200, 990]];
  S.layer(1040, 'riseBack', (ctx, P, env) => {
    K.teardrop(ctx, P, 330, K.ridgeY(rise, 330) + 8, 262, { seed: 41, color: '#3A9649' }); K.teardrop(ctx, P, 236, K.ridgeY(rise, 236) + 10, 190, { seed: 44, color: '#58A848' });
    K.roundTree(ctx, P, 1680, K.ridgeY(rise, 1680) + 6, 270, { seed: 20, shape: 'dome' });
    K.heroHouse(ctx, P, ...HOUSE.slice(0, 4), { ...HOUSE[4], door: 'portal', seed: 12, side: -44, windows: [[0.24, 0.42, 0.13, 0.3, 'arch']], t: env.t, jar: false });
  }, { wall: true });
  S.portal('door', { z: 1040, path: () => K.archPath(door.x, door.y, door.w, door.h), at: [door.x, door.y - door.h * 0.48] });
  S.layer(1000, 'rise', (ctx, P, env) => {
    K.ground(ctx, P, rise, 0, '#93D452', { color2: '#48A548', depth: 210, mottlePx: 3 });
    K.hillMarks(ctx, P, rise, { seed: 64, depth: 190, cell: 74, size: 0.5, scallop: 0.35, tuft: 0.9, flower: 0.4, avoid: (x, y) => y < K.ridgeY(rise, x) + 12 });
    K.rocks(ctx, P, 585, 826, 92, 11); K.rock(ctx, P, 1062, 832, 42, 19, 13);
    people(ctx, P, env);
  }, { near: 20 });
  // dark bushes, a path and flowers just in front of the gathering place: they fill the lower part of the frame
  const bank = [[-1500, 940], [-200, 862], [300, 842], [620, 834], [840, 846], [1040, 838], [1300, 822], [1800, 858], [3300, 960]];
  S.layer(885, 'riseFront', (ctx, P, env) => K.foreground(ctx, P, bank, { seed: 4, size: 58, depth: 105, t: env.t, color: '#5FAE4B', color2: '#226B45', path: [872, 30, -60], clear: [[640, 860]], flowers: 0.8, rocks: 0.5 }), { near: 18 });
  // ---------------- near meadow and the dark grass the camera flies through ----------------
  const near = [[-1200, 1060], [-300, 990], [200, 966], [700, 972], [1200, 964], [1700, 980], [2200, 1010], [3200, 1090]];
  S.layer(780, 'near', (ctx, P, env) => K.foreground(ctx, P, near, { seed: 12, size: 125, depth: 230, density: 0.6, t: env.t, color: '#74BE4A', color2: '#2F8048', bush: '#2A7A48', path: [808, 98, -120], clear: [[540, 1060]], flowers: 0.4 }), { near: 16 });
  const close = (y) => [[-1400, y + 60], [-300, y], [500, y - 26], [900, y + 14], [1300, y - 10], [2200, y + 10], [3300, y + 70]];
  S.layer(520, 'fgA', (ctx, P, env) => K.foreground(ctx, P, close(1270), { seed: 23, size: 330, depth: 520, t: env.t, color: '#3F9148', color2: '#1A5A40', path: [600, 327, -100], clear: [[300, 1000]], flowers: 0.7 }));
  S.layer(330, 'fgB', (ctx, P, env) => {
    K.fgBush(ctx, P, 1700, 1230, 760, 290, { seed: 9, flowers: 6, color: '#124C38', t: env.t }); K.fgBush(ctx, P, 60, 1210, 640, 320, { seed: 11, flowers: 5, color: '#0F4635', t: env.t }); K.grass(ctx, P, 480, 1240, 500, 330, { seed: 33, t: env.t, colors: ['#124C38', '#1F6B42', '#2C7A3F', '#0F4635'] });
  });

  const hero = { at: [850, 742], z: 1000, h: 128 };
  S.shot('d', 'in', { x: -60, y: 20, z: -900, sy: -0.06 });
  S.shot('d', 'hero', { ...hero, size: 0.27, screen: [0.62, 0.64], sy: -0.12 });
  S.shot('d', 'out', { x: 260, y: 160, z: 700, sy: -0.04 });
  S.shot('m', 'in', { x: -80, y: 60, z: -900, sy: -0.06 });
  S.shot('m', 'hero', { ...hero, size: 0.17, screen: [0.5, 0.46], sy: -0.2 });
  S.shot('m', 'out', { x: 260, y: 160, z: 700, sy: -0.06 });
}
