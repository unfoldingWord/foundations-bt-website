// demo set 2: a room with a meal on the rug. Home camera = standing in the doorway. Leaves through the window in the back wall.
import { K, PAL } from '../../kit/index.js';

const WIN = [1236, 566, 390, 330], window_ = () => K.rectPath(...WIN), T = [800, 930, 560, 96, 58];   // window; low table
const SH = '#7A4A2E';                                        // shadow colour on a floor

export default function (S) {
  S.haze = 0;                                                // interior: no air between us and the wall

  S.layer(1500, 'backWall', (ctx, P, env) => {
    K.wall(ctx, P, { hole: window_(), seed: 3, beams: [[260, 420], [520, 600]], skirt: { y: 742, h: 74 } });
    K.shelf(ctx, P, 640, 330, 320); K.niche(ctx, P, 900, 560, 88, 146, { lamp: true }); K.props.lantern(ctx, P, 900, 474, 1.9, { t: env.t });
    K.niche(ctx, P, 1660, 560, 96, 158, {}); K.props.pot(ctx, P, 1660, 560, 2.2);
  }, { hole: window_ });
  S.portal('window', { z: 1500, path: window_, at: [WIN[0], 402] });
  S.layer(1490, 'frame', (ctx, P, env) => { K.windowFrame(ctx, P, ...WIN, { t: env.t }); K.ceiling(ctx, P, 84); });
  S.layer(1420, 'floor', (ctx, P) => {
    K.floor(ctx, P, 734); K.cushion(ctx, P, 1420, 800, 190, 52, { stack: 2, seed: 1 }); K.props.jug(ctx, P, 1580, 800, 3);
  });
  S.layer(1440, 'light', (ctx, P, env) => K.lightRay(ctx, P, [[1060, 540], [1410, 540], [980, 1000], [500, 1000]], 0.4 * (1 - env.night)));
  S.layer(1130, 'people', (ctx, P, env) => {
    K.rug(ctx, P, 800, 884, 1120, 190);
    K.cushion(ctx, P, 520, 880, 240, 40); K.cushion(ctx, P, 1080, 880, 240, 40, { seed: 1 });
    K.person(ctx, P, 520, 864, 330, K.cast('maiElder', { pose: 'sitRest', dir: 1, shadow: SH }));
    K.person(ctx, P, 800, 846, 320, K.cast('scarf', { pose: 'sit', dir: 1, shadow: SH }));
    K.person(ctx, P, 1080, 864, 330, K.cast('curly', { pose: 'sit', dir: -1, shadow: SH, poseOverride: { headTilt: K.sway(env.t, 3.4, 3) } }));
  });
  S.layer(960, 'table', (ctx, P, env) => {
    K.lowTable(ctx, P, ...T, { cloth: '#C24A72' }); const at = (u, v) => K.tableTop(...T, u, v);
    for (const [n, u, v, s, o] of [['plate', -0.64, 0.4, 1.9, { food: 'bread' }], ['jug', -0.3, 0.36, 1.9, {}], ['plate', 0.02, 0.72, 1.8, { food: 'berries' }], ['glass', 0.32, 0.4, 1.9, { t: env.t }], ['cup', 0.42, 0.55, 1.9, {}], ['plate', 0.7, 0.66, 1.8, { food: 'fruit' }]]) K.props[n](ctx, P, ...at(u, v), s, o);
  });
  S.layer(940, 'air', (ctx, P, env) => K.dust(ctx, 640, 430, 640, 420, env.t, { alpha: 0.5 }));

  S.shot('d', 'in', { x: 0, y: -10, z: 60 });
  S.shot('d', 'hero', { at: [860, 720], z: 1130, h: 330, size: 0.44, screen: [0.5, 0.6] });
  S.shot('d', 'out', { x: 200, y: -60, z: 640 });
  S.shot('m', 'in', { x: 0, y: -10, z: 60, sy: -0.03 });
  S.shot('m', 'hero', { at: [840, 720], z: 1130, h: 330, size: 0.25, screen: [0.5, 0.66], sy: 0 });
  S.shot('m', 'out', { x: 200, y: -90, z: 640, sy: -0.04 });
}
