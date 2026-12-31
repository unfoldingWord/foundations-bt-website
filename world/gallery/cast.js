// gallery/cast.js — the named cast, standing. `node world/render.mjs gallery` (add --tod night)
import { K } from '../kit/index.js';
export const size = [2400, 1560];
export const ground = (ctx, P, W, H, tod) => { const b = new Path2D(); b.rect(0, 0, W, H); P.fill(ctx, b, tod ? '#8CC84A' : '#F5E1B4', { grad: { x0: 0, y0: 0, x1: 0, y1: H, c: tod ? '#5DAE4A' : '#EFCB8E' }, mottle: 0.5, mottlePx: 6, grain: 1.1 }); };
export default function (ctx, P, { W, H, t, T }) {
  ground(ctx, P, W, H, T.n > 0.3); const sh = T.n > 0.3 ? '#1F6A45' : '#A87A48';
  const rows = [['elder', 'curly', 'scarf', 'plum', 'youth', 'baldPlum', 'grandma', 'wrap'], ['maiWoman', 'maiMan', 'maiElder', 'maiDark', 'jima', 'jimaDrummer', 'jimaWoman', 'talu', 'taluMan'], ['tanoGirl', 'tanoBoy', 'maiGirl']];
  const poses = ['rest', 'talk', 'clasp', 'rest', 'hips', 'cross', 'clasp', 'rest'], P2 = ['clasp', 'welcome', 'rest', 'cross', 'rest', 'drum', 'talk', 'clasp', 'rest'];
  rows[0].forEach((n, i) => K.person(ctx, P, 170 + i * 295, 700, 590, K.cast(n, { pose: poses[i], shadow: sh, t, dir: i > 3 ? -1 : 1 })));
  rows[1].forEach((n, i) => K.person(ctx, P, 140 + i * 265, 1490, 590, K.cast(n, { pose: P2[i], shadow: sh, t, dir: i > 4 ? -1 : 1, prop: P2[i] === 'drum' ? 'drum' : undefined })));
}
