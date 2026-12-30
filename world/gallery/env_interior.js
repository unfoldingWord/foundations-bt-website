import { K } from '../kit/index.js';
export const size = [2400, 1350];
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 1920, W / 1920);
  const hole = () => K.rectPath(1240, 500, 330, 270), sky = new Path2D(); sky.rect(1000, 200, 500, 330); P.fill(ctx, sky, '#BDEDE0'); K.ground(ctx, P, [[900, 430], [1200, 380], [1600, 420]], 540, '#8FD488', { color2: '#58B765', extend: false }); K.village(ctx, P, 1100, 480, { rows: 3, rowH: 60, stepX: 60, scale: 0.4, xEnd: 1500 });
  K.wall(ctx, P, { hole: hole(), seed: 3, beams: [[300, 520], [600, 700], [1560, 1700]] });
  K.windowFrame(ctx, P, 1240, 500, 330, 270, { t }); K.shelf(ctx, P, 560, 330, 330); K.niche(ctx, P, 860, 520, 90, 150, {}); K.props.pot(ctx, P, 860, 520, 2); K.niche(ctx, P, 1640, 520, 90, 150, { lamp: 0.8 }); K.props.lantern(ctx, P, 1640, 436, 2, { t });
  K.ceiling(ctx, P, 90); K.floor(ctx, P, 740); K.rug(ctx, P, 960, 870, 1250, 210);
  K.lightRay(ctx, P, [[1080, 500], [1400, 500], [1000, 1000], [520, 1000]], 0.5); K.dust(ctx, 600, 480, 600, 420, t);
  K.cushion(ctx, P, 330, 800, 170, 52); K.cushion(ctx, P, 1580, 820, 190, 52, { stack: 2, seed: 1 });
  const T = [960, 990, 820, 130, 80]; K.lowTable(ctx, P, ...T, { cloth: '#C24A72' }); const at = (u, v) => K.tableTop(...T, u, v);
  for (const [n, u, v, s, o] of [['plate', -0.62, 0.4, 2.6, { food: 'bread' }], ['jug', -0.28, 0.35, 2.6, {}], ['plate', 0.02, 0.75, 2.4, { food: 'berries' }], ['glass', 0.3, 0.4, 2.6, { t }], ['cup', 0.42, 0.5, 2.6, {}], ['plate', 0.68, 0.7, 2.4, { food: 'fruit' }]]) K.props[n](ctx, P, ...at(u, v), s, o);
  K.hangLamp(ctx, P, 760, 60, 2.3, { t });
}
