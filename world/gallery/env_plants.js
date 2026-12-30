import { K, PAL } from '../kit/index.js';
export const size = [2400, 2350];
// trees, the big shade tree, bushes, foreground plants, leaves overhead
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 2400, W / 2400);
  const bg = new Path2D(); bg.rect(0, 0, 2400, 2350); P.fill(ctx, bg, '#BDEDE0', { mottle: 0.3 });
  K.canopy(ctx, P, 0, 2400, -30, 260, { t, seed: 4, branch: true, fall: (u) => 1 - 0.55 * Math.sin(Math.PI * u) });
  const g0 = [[0, 660], [900, 630], [1700, 650], [2400, 620]], g1 = [[0, 1150], [800, 1120], [1600, 1140], [2400, 1110]], g2 = [[0, 1900], [900, 1860], [1700, 1900], [2400, 1850]], g3 = [[0, 2270], [2400, 2280]];
  K.ground(ctx, P, g0, 0, '#C2E66A', { color2: '#8CCB4E' }); K.hillMarks(ctx, P, g0, { seed: 3, depth: 420, tree: 0.2, flower: 0.2, color: '#8DB845' });
  ['single', 'fat', 'lean', 'drop', 'smooth', 'tall', 'cluster'].forEach((s, i) => K.teardrop(ctx, P, 160 + i * 235, 665, s === 'cluster' ? 260 : 400 + (i % 3) * 30, { shape: s, seed: i + 2, color: ['#4C9A49', '#3A9649', '#58A848', '#69A83F', '#2F8A55', '#8CC83E', '#2F7F4A'][i] }));
  for (let i = 0; i < 5; i++) K.teardrop(ctx, P, 1850 + i * 62, 650, 150 + (i % 3) * 50, { slim: true, seed: i, color: i % 2 ? '#8CC84A' : '#4FA05A' }); K.teardrop(ctx, P, 2260, 640, 330, { seed: 21 });
  K.ground(ctx, P, g1, 0, '#A9DA5C', { color2: '#6FBF4C' });
  K.roundTree(ctx, P, 240, 1160, 420, { shape: 'dome', seed: 3 }); K.roundTree(ctx, P, 720, 1150, 390, { shape: 'flat', seed: 7 }); K.roundTree(ctx, P, 1200, 1150, 420, { shape: 'cloud', seed: 11, color: '#77B943' }); K.treeGroup(ctx, P, 1680, 1150, 460, { seed: 5 }); K.treeGroup(ctx, P, 2140, 1140, 430, { seed: 8, n: 3, color: '#3A9649' });
  K.ground(ctx, P, g2, 0, '#7CC44C', { color2: '#3F9A47' });
  K.shadeTree(ctx, P, 620, 1900, 700, { seed: 8 });
  K.rock(ctx, P, 1290, 1900, 190, 96, 11); K.rock(ctx, P, 1450, 1910, 80, 38, 12); K.rocks(ctx, P, 1720, 1920, 300, 4);
  K.bush(ctx, P, 2010, 1920, 240, 96, { seed: 5 }); K.bush(ctx, P, 2240, 1910, 160, 70, { seed: 8, color: '#5BB04A' }); K.reeds(ctx, P, 1380, 1810, 170, { seed: 3 }); K.grass(ctx, P, 1900, 1800, 220, 180, { t });
  K.ground(ctx, P, g3, 0, '#2F8048', { color2: '#1F6A45' });
  K.fgBush(ctx, P, 380, 2290, 640, 240, { seed: 5 }); K.fgBush(ctx, P, 980, 2290, 420, 190, { seed: 6, kind: 'lobes' }); K.fgBush(ctx, P, 1420, 2280, 260, 90, { seed: 8, skirt: 0.06, color: '#1C6444' }); K.fgBush(ctx, P, 1960, 2300, 560, 280, { seed: 9 });
}
