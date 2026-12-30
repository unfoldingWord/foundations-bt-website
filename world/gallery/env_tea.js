import { K } from '../kit/index.js';
export const size = [2400, 1500];
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 1920, W / 1920); const b = new Path2D(); b.rect(0, 0, 1920, 1200); P.fill(ctx, b, '#BDEDE0');
  const far = [[-400, 330], [300, 220], [900, 280], [1500, 190], [2400, 260]]; K.teaTerraces(ctx, P, far, { rows: 11, gap: 14, grow: 1.13, seed: 3 }); K.hillLights(ctx, P, far, { t });
  const h = [[-400, 520], [400, 560], [1000, 500], [1600, 470], [2400, 540]]; const rows = K.teaTerraces(ctx, P, h, { rows: 9, gap: 30, grow: 1.22, seed: 5, t });
  K.teaRow(ctx, P, () => 1190, 190, { seed: 9, t }); K.storyStorm(ctx, P, 330, 300, 1, { t });
}
