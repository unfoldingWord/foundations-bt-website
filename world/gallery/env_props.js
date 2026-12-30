import { K, PAL } from '../kit/index.js';
export const size = [2400, 1600];
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 2400, W / 2400); const p = K.props;
  const bg = new Path2D(); bg.rect(0, 0, 2400, 1600); P.fill(ctx, bg, '#F5E1B4', { grad: { x0: 0, y0: 0, x1: 0, y1: 1600, c: '#EFCB8E' }, mottle: 0.5, mottlePx: 6 });
  const sh = (x, y, w) => P.blob(ctx, x, y + 2, w, 9, '#8A5A2E', 0.4);
  let y = 330; for (const x of [110, 270, 380, 500]) sh(x, y, 50);
  p.jug(ctx, P, 110, y, 5); p.jug(ctx, P, 270, y, 3.4, { color: '#A8486A' }); p.cup(ctx, P, 380, y, 5); p.glass(ctx, P, 500, y, 5, { level: 0.7, t });
  for (const [i, T] of [[0, 0.6], [1, 1.5], [2, 3], [3, 4.95]]) { sh(700 + i * 300, y, 50); p.pour(ctx, P, 680 + i * 300, y, 5, { t: T, t0: 0, t1: 6, clear: i === 3 }); }
  p.kettle(ctx, P, 1920, y, 4.4, { steam: true, t: 1 }); p.pot(ctx, P, 2110, y, 4.6); p.plantPot(ctx, P, 2280, y, 4);
  y = 620; ['bread', 'berries', 'fruit', 'dates', 'cakes'].forEach((f, i) => p.plate(ctx, P, 160 + i * 260, y, 4.4, { food: f, seed: i + 2 }));
  p.basket(ctx, P, 1440, y, 4.6, { fill: 'tea' }); p.basket(ctx, P, 1640, y, 4.2, { fill: 'fruit', handle: true }); p.tray(ctx, P, 1900, y, 4); p.tray(ctx, P, 2210, y, 4, { dry: 0.9, seed: 9 });
  y = 940; p.book(ctx, P, 140, y - 20, 4.4); p.closedBook(ctx, P, 370, y, 5); p.closedBook(ctx, P, 560, y, 4.6, { flat: true }); p.bookStand(ctx, P, 800, y, 3.9, { t }); p.tablet(ctx, P, 1010, y - 95, 4.4); p.laptop(ctx, P, 1230, y - 24, 4.6); p.laptop(ctx, P, 1500, y, 4.4, { back: true }); p.phone(ctx, P, 1680, y - 60, 5); p.phone(ctx, P, 1770, y - 60, 5, { back: true, rot: 0.2 }); p.notebook(ctx, P, 1900, y - 76, 4.6); p.paper(ctx, P, 2060, y - 30, 4); p.drum(ctx, P, 2220, y, 4.6);
  y = 1290; p.bench(ctx, P, 240, y, 5, { cloth: '#23877E' }); p.kettle(ctx, P, 180, y - 98, 2.6); p.cup(ctx, P, 270, y - 98, 2.6); p.cup(ctx, P, 320, y - 98, 2.6);
  p.bricks(ctx, P, 620, y, 4.6); p.timber(ctx, P, 960, y, 4); p.sheep(ctx, P, 1230, y, 5, { graze: 0, t }); p.sheep(ctx, P, 1430, y, 5, { graze: 1, t, dir: -1 }); p.sheep(ctx, P, 1620, y, 5, { goat: true, graze: 0 }); p.car(ctx, P, 1950, y, 5, { t: 0.6 });
  p.lantern(ctx, P, 2250, y - 180, 5, { t });
  y = 1570; p.campfire(ctx, P, 300, y, 2.6, { t }); p.campfire(ctx, P, 760, y, 2.6, { t: t + 0.4 }); p.campfire(ctx, P, 1220, y, 2.6, { t: t + 0.9, smoke: true });
  K.storyStorm && K.storyStorm(ctx, P, 1650, 1530, 1.05, { t }); K.cloth(ctx, P, 1900, 1370, 110, 170, { t }); K.clothLine(ctx, P, 2040, 1370, 2380, 1360, { t, h: 110 });
}
