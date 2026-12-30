// demo set 3: a hill at night with a campfire.
import { K, PAL } from '../../kit/index.js';

export default function (S) {
  const far = [[-1600, 640], [-700, 596], [100, 616], [800, 580], [1500, 604], [2300, 570], [3400, 610]];
  S.layer(4200, 'farHill', (ctx, P, env) => {
    for (const [x, h, k] of [[-560, 120, 0], [-430, 92, 1], [60, 104, 0], [420, 132, 0], [500, 96, 1], [1010, 88, 1], [1120, 124, 0], [1700, 110, 0], [2180, 128, 0], [2290, 90, 1]]) (k ? K.teardrop : K.roundTree)(ctx, P, x, K.ridgeY(far, x) + 8, h, { seed: 7 + ((x + 600) % 97), color: '#4FA24A' });
    K.ground(ctx, P, far, 0, '#8CC84A', { color2: '#4FA049', depth: 220 }); K.hillMarks(ctx, P, far, { seed: 3, depth: 200, tree: 0.2, bush: 0.2 });
    K.village(ctx, P, 1330, 668, { rows: 3, rowH: 34, stepX: 26, scale: 0.5, xEnd: 1640, gap: 0.4, seed: 21, vis: env.vis }); K.hillLights(ctx, P, far, { t: env.t, seed: 5 });
  });
  S.light('windows', { at: [1480, 620], z: 4180, r: 420, power: 0.5, glow: 0.6 });
  const mid = [[-1500, 760], [-300, 700], [500, 716], [1100, 690], [1700, 712], [2600, 676], [3400, 720]];
  S.layer(2300, 'midHill', (ctx, P) => {
    K.treeGroup(ctx, P, 250, 716, 270, { seed: 4 }); K.shadeTree(ctx, P, 1760, 722, 330, { seed: 9 }); K.roundTree(ctx, P, 640, 720, 190, { seed: 15 }); K.bush(ctx, P, 470, 718, 160, 60, { seed: 3 }); K.bush(ctx, P, 1540, 712, 190, 66, { seed: 4 });
    K.ground(ctx, P, mid, 0, '#7CC04A', { color2: '#3F9148', depth: 260 }); K.hillMarks(ctx, P, mid, { seed: 8, depth: 200, bush: 0.35, tuft: 0.8 });
  });
  const hill = [[-1500, 850], [-200, 800], [600, 776], [1200, 770], [1800, 792], [2600, 830], [3400, 860]];
  S.layer(1060, 'behindFire', (ctx, P) => {
    K.ground(ctx, P, hill, 0, '#6DB548', { color2: '#2F8048', depth: 240 });
    K.person(ctx, P, 1010, 800, 150, K.cast('maiDark', { pose: 'welcome' }));
    K.person(ctx, P, 1360, 806, 150, K.cast('jima', { pose: 'talk', dir: -1 }));
  });
  S.layer(1000, 'fire', (ctx, P, env) => {
    K.ground(ctx, P, hill.map((q) => [q[0], q[1] + 44]), 0, '#5FA846', { color2: '#2A7A45', depth: 240 });
    K.person(ctx, P, 930, 868, 150, K.cast('elder', { pose: 'sitRest' }));
    K.person(ctx, P, 1430, 868, 150, K.cast('talu', { pose: 'sit', dir: -1 }));
    K.props.campfire(ctx, P, 1185, 868, 1.35, { t: env.t, glow: false }); K.rocks(ctx, P, 760, 884, 90, 5); K.grass(ctx, P, 1580, 878, 120, 60, { seed: 4, t: env.t });
  });
  S.light('fire', { at: [1185, 810], z: 1000, r: 400, relight: true, power: 1, glow: 1 });
  const front = [[-1500, 960], [-200, 916], [600, 912], [1200, 924], [1800, 908], [2600, 930], [3400, 970]];
  S.layer(820, 'front', (ctx, P, env) => K.foreground(ctx, P, front, { seed: 6, size: 120, depth: 210, density: 1.25, t: env.t, color: '#4C9A44', clear: [[860, 1500]], path: [1130, 58, 90] }));

  S.shot('d', 'in', { x: 60, y: 10, z: -500 });
  S.shot('d', 'hero', { at: [1185, 800], z: 1000, h: 150, size: 0.27, screen: [0.64, 0.62] });
  S.shot('d', 'out', { x: 160, y: -20, z: 860 });
  S.shot('m', 'in', { x: 60, y: 10, z: -500, sy: -0.06 });
  S.shot('m', 'hero', { at: [1185, 800], z: 1000, h: 150, size: 0.17, screen: [0.5, 0.42], sy: -0.1 });
  S.shot('m', 'out', { x: 160, y: -20, z: 860, sy: -0.1 });
}
