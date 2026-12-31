import { K, PAL } from '../kit/index.js';
export const size = [2400, 1700];
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 2400, W / 2400);
  const bg = new Path2D(); bg.rect(0, 0, 2400, 1700); P.fill(ctx, bg, '#BDEDE0', { mottle: 0.3 });
  const hill = [[0, 660], [200, 620], [500, 480], [900, 300], [1300, 160], [1700, 90], [2400, 40]];
  K.ground(ctx, P, hill, 0, '#8FD488', { color2: '#58B765', depth: 520 });
  K.village(ctx, P, 160, 730, { rows: 7, rowH: 84, stepX: 120, scale: 1.05, ridge: hill, xEnd: 2400, seed: 2031 });
  K.town(ctx, P, 1890, 84, 260, { seed: 3, ridge: hill });
  const g = [[0, 800], [900, 770], [1700, 790], [2400, 770]]; K.ground(ctx, P, g, 0, '#8FD24E', { color2: '#4FAA49' }); K.hillMarks(ctx, P, g, { seed: 2, depth: 420, flower: 0.2 });
  K.heroHouse(ctx, P, 60, 1200, 500, 330, { seed: 12, awning: false, t });
  K.heroHouse(ctx, P, 780, 1200, 520, 340, { kit: 'mai', seed: 14, awning: true, line: [0.03, 0.42, 3], windows: [[0.24, 0.5, 0.13, 0.26, 'rect']], t });
  K.heroHouse(ctx, P, 1500, 1180, 300, 300, { seed: 17, door: 'open', doorX: 0.42, windows: [[0.8, 0.5, 0.18, 0.2, 'rect']], jar: false });
  K.halfHouse(ctx, P, 1960, 1210, 400, 300);
  K.ground(ctx, P, [[0, 1290], [2400, 1290]], 0, '#7CC44C', { color2: '#3F9A47' });
  K.village(ctx, P, 40, 1640, { rows: 3, rowH: 80, stepX: 40, scale: 0.9, xEnd: 1100, kit: 'mai', seed: 8 });
  K.village(ctx, P, 2380, 1640, { rows: 3, rowH: 80, stepX: 90, scale: 0.9, xEnd: 1300, dir: -1, seed: 9 });
}
