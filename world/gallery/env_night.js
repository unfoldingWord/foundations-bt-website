import { K } from '../kit/index.js';
export const size = [1920, 1080];
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 1920, W / 1920); const b = new Path2D(); b.rect(0, 0, 1920, 1080); P.fill(ctx, b, '#9ADBD8');
  const far = [[-400, 330], [300, 260], [900, 300], [1500, 230], [2400, 280]], mid = [[-400, 520], [400, 500], [1000, 540], [1600, 440], [2400, 480]], near = [[-400, 820], [800, 790], [2400, 830]];
  K.ground(ctx, P, far, 0, '#7CC07A'); K.hillLights(ctx, P, far, { t, spacing: 260, size: 2 }); K.ground(ctx, P, mid, 0, '#7CC04A'); K.hillLights(ctx, P, mid, { t, size: 4, spread: [90, 26], chance: 0.8 });
  K.village(ctx, P, 1150, 760, { rows: 4, rowH: 60, stepX: 60, xEnd: 2000, scale: 0.8 }); K.ground(ctx, P, near, 0, '#5FA846', { color2: '#2A7A45' });
  K.heroHouse(ctx, P, 120, 930, 520, 340, { door: 'open', t }); K.props.campfire(ctx, P, 960, 960, 2, { t }); K.shadeTree && K.teardrop(ctx, P, 760, 800, 260, { seed: 4 }); K.props.lantern(ctx, P, 1300, 860, 2.4, { t });
}
