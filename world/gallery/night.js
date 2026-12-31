// gallery/night.js — people round a fire, with and without the cheap side light (`glow`). Use with --tod night
import { K } from '../kit/index.js';
export const size = [2400, 1500];
export default function (ctx, P, { W, H, t, T }) {
  const b = new Path2D(); b.rect(0, 0, W, H); P.fill(ctx, b, '#7FCFC0', { grad: { x0: 0, y0: 0, x1: 0, y1: 700, c: '#A9DD9A' } });
  const g = new Path2D(); g.moveTo(-10, 420); g.quadraticCurveTo(1200, 330, 2410, 420); g.lineTo(2410, 1510); g.lineTo(-10, 1510); g.closePath(); P.fill(ctx, g, '#6FBF4C', { grad: { x0: 0, y0: 400, x1: 0, y1: 1500, c: '#3E9A48' }, mottle: 0.5 });
  K.crowd(ctx, P, { x0: 0, x1: 2400, y: 520, h: 250, rows: 4, color: '#8A6A84', color2: '#5A4468', raise: 0.6, seed: 4, t });
  K.emissive(() => P.blob(ctx, 1200, 900, 1100, 560, '#FFB05A', 0.34));
  const L = [['talu', 330, 940, { view: 'side', pose: 'kneel+clasp' }], ['plum', 560, 860, { pose: 'sitRest', headTurn: 60 }], ['curly', 800, 800, { pose: K.act.clap(t) }], ['maiDark', 1200, 800, { pose: 'welcome', expr: 'talk' }], ['jimaDrummer', 1560, 800, { pose: K.act.drum(t), prop: 'drum', dir: -1 }], ['maiMan', 1820, 860, { pose: 'sitRest', dir: -1, headTurn: 60 }], ['jima', 2060, 940, { view: 'side', pose: 'kneel+clasp', dir: -1 }]];
  for (const [n, x, y, o] of L) K.person(ctx, P, x, y, 430, K.cast(n, Object.assign({ glow: { side: x < 1150 ? 1 : x > 1250 ? -1 : 1, power: x === 1200 ? 0.5 : 1 } }, o)));
  K.props.campfire(ctx, P, 1200, 980, 2.6, { t });
  ['elder', 'maiWoman', 'maiElder', 'scarf', 'taluMan', 'jimaWoman', 'youth', 'tanoGirl', 'grandma'].forEach((n, i) => K.person(ctx, P, 160 + i * 260, 1460, 430, K.cast(n, { pose: ['rest', 'lantern', 'clasp'][i % 3], prop: i % 3 === 1 ? 'lantern' : undefined, t, ...(i % 2 ? { glow: { side: 1 } } : {}) })));
}
