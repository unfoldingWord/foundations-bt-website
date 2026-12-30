import { K, PAL } from '../kit/index.js';
export const size = [2400, 1500];
// K.foreground: three settings of the ready-made near layer
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 2400, W / 2400); const b = new Path2D(); b.rect(0, 0, 2400, 1500); P.fill(ctx, b, '#BDEDE0', { mottle: 0.3 });
  const back = [[0, 120], [800, 90], [1700, 130], [2400, 100]]; K.ground(ctx, P, back, 0, '#B9E260', { color2: '#7CC44C' }); K.hillMarks(ctx, P, back, { seed: 3, tree: 0.2 });
  K.foreground(ctx, P, [[0, 270], [900, 250], [1700, 280], [2400, 250]], { size: 100, depth: 200, seed: 3, t, path: [1300, 70, -160] });
  K.ground(ctx, P, [[0, 640], [2400, 620]], 0, '#93D452', { color2: '#58AE48' }); K.foreground(ctx, P, [[0, 720], [900, 700], [1700, 730], [2400, 700]], { size: 170, depth: 260, seed: 8, t, clear: [[800, 1500]], rocks: 0.8, flowers: 0.2 });
  K.ground(ctx, P, [[0, 1130], [2400, 1110]], 0, '#93D452', { color2: '#58AE48' }); K.foreground(ctx, P, [[0, 1230], [900, 1210], [1700, 1240], [2400, 1210]], { size: 240, depth: 300, seed: 5, t, rows: 2, flowers: 1, density: 1.2 });
}
