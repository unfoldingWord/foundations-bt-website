import { K, PAL } from '../kit/index.js';
export const size = [2400, 1700];
// land and water: cliff, bay, road, far hills, river with waders and a bridge
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 2400, W / 2400);
  const bg = new Path2D(); bg.rect(0, 0, 2400, 1700); P.fill(ctx, bg, '#BDEDE0', { mottle: 0.3 });
  const far = [[0, 190], [500, 130], [1000, 170], [1500, 110], [2000, 160], [2400, 120]];
  K.ground(ctx, P, far, 0, '#9BDDA0', { color2: '#7CCB8C' }); K.hillMarks(ctx, P, far, { seed: 4, depth: 180, color: '#4FA99A', light: '#C3F0B8', tree: 0.35, treeColor: '#3FA58A', treeH: [40, 90] });
  const g = [[0, 330], [600, 320], [1100, 300], [1500, 330], [2000, 300], [2400, 280]];
  K.ground(ctx, P, g, 0, '#83D08A', { color2: '#62BE78', light: '#B9EDB0' });
  K.bay(ctx, P, [[-900, 380], [-200, 372], [500, 372], [760, 384], [840, 430], [740, 480], [800, 520], [1100, 530], [1420, 548], [1560, 610], [1500, 720], [1250, 830], [700, 900], [-900, 940]], { t, beach: 78, shallow: 56 });
  K.cliff(ctx, P, [[850, 345, 18], [1000, 352, 44], [1200, 392, 52], [1420, 420, 50], [1580, 455, 56], [1690, 530, 60], [1730, 600, 36]], { seed: 3 });
  K.hillMarks(ctx, P, [[1700, 420], [2000, 400], [2400, 390]], { seed: 9, depth: 420, color: '#3F9C62', bush: 0.35, avoid: (x) => x < 1760 });
  K.boat(ctx, P, 150, 480, 130, { people: 2, t }); K.boat(ctx, P, 1080, 700, 170, { t, seed: 4 }); K.boat(ctx, P, 560, 620, 120, { t, sail: true, seed: 2 });
  // road over a hill
  const h = [[0, 1010], [500, 960], [1100, 930], [1700, 960], [2400, 1010]];
  K.ground(ctx, P, h, 0, '#A9DA55', { color2: '#6FBF4C' });
  K.road(ctx, P, [[1500, 942, 26], [1380, 975, 40], [1450, 1020, 66], [1640, 1070, 100], [1560, 1150, 160], [1250, 1260, 260]]);
  K.hillMarks(ctx, P, h, { seed: 6, depth: 240, tree: 0.2, flower: 0.3, avoid: (x, y) => x > 1200 });
  // river
  K.river(ctx, P, [[0, 1230], [700, 1210], [1500, 1236], [2400, 1220]], [[0, 1560], [600, 1540], [1300, 1580], [2400, 1530]], { t, beach: 12 });
  // a stream runs down into it, with a road over the bridge
  const st = [[2010, 1000], [2034, 1004], [2052, 1026], [2030, 1062], [2070, 1100], [2140, 1160], [2160, 1320], [1870, 1320], [1850, 1160], [1890, 1100], [1980, 1060], [2006, 1026]];
  ctx.save(); const cl = new Path2D(); cl.rect(1700, 900, 700, 346); ctx.clip(cl); K.bay(ctx, P, st, { t, beach: 16, shallow: 10, seed: 5, ripples: 0.6 }); ctx.restore();
  K.road(ctx, P, [[1420, 1150, 70], [1560, 1136, 60], [1680, 1142, 48], [1790, 1150, 34]], {}); K.road(ctx, P, [[2230, 1150, 34], [2320, 1142, 48], [2420, 1128, 62]], {});
  K.bridge(ctx, P, 1868, 1146, 284, 104, { t }); K.person(ctx, P, 1990, K.bridgeY(1868, 1146, 284, 104, 1990) + 2, 96, K.cast('curly', { pose: 'walk' }));
  K.wade(ctx, P, 620, 1420, 90, () => K.person(ctx, P, 620, 1500, 330, K.cast('plum', { pose: 'stand', shadow: false })), { t });
  K.wade(ctx, P, 860, 1440, 90, () => K.person(ctx, P, 860, 1530, 330, K.cast('youth', { pose: 'stand', dir: -1, shadow: false })), { t });
  K.ground(ctx, P, [[0, 1590], [600, 1560], [1300, 1605], [2400, 1555]], 0, '#57B04A', { color2: '#2F8048' });
  K.reeds(ctx, P, 180, 1610, 200, { seed: 2 });
}
