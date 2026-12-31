// gallery/faces.js — heads turning, expressions and hands, at twice the closest size used in the film (40 % of a 1080 px frame)
import { K } from '../kit/index.js';
import { ground } from './cast.js';
export const size = [2700, 3560];
export default function (ctx, P, { W, H, t, T }) {
  ground(ctx, P, W, H, T.n > 0.3);
  const cut = (x, y, w, h, fn) => { ctx.save(); const c = new Path2D(); c.rect(x, y, w, h); ctx.clip(c); fn(); ctx.restore(); };
  const bust = (x, y, o) => cut(x - 145, y - 60, 295, 320, () => K.person(ctx, P, x, y + 830, 860, Object.assign({ shadow: false }, o)));
  const yaws = [0, 30, 42, 60, 78, 90, 115, 145, 180], turn = ['plum', 'curly', 'maiWoman', 'maiElder', 'scarf', 'jimaWoman'];
  turn.forEach((n, r) => yaws.forEach((yaw, i) => bust(150 + i * 300, 70 + r * 330, K.cast(n, { headTurn: yaw, view: yaw > 110 ? 'back' : yaw > 70 ? 'side' : 'q', pose: 'stand' }))));
  const ex = Object.keys(K.EXPRESSIONS).filter((e) => !['happy', 'sing'].includes(e));
  ex.forEach((e, i) => { bust(150 + i * 300, 70 + 6 * 330, K.cast(['talu', 'maiMan', 'elder'][i % 3], { expr: e })); bust(150 + i * 300, 70 + 7 * 330, K.cast(['youth', 'jimaWoman', 'baldPlum'][i % 3], { expr: e, view: i % 2 ? 'side' : 'q' })); });
  const hs = ['open', 'spread', 'relaxed', 'point', 'hold', 'fist', 'grip', 'edge'];
  hs.forEach((h, i) => cut(10 + i * 245, 2690, 237, 300, () => K.person(ctx, P, -240 + i * 245, 3370, 860, K.cast(i % 2 ? 'elder' : 'maiMan', { shadow: false, armF: { a: [40, 104], hand: h } }))));
  const two = [['scarf', 'pray'], ['maiMan', 'clasp'], ['elder', 'cross'], ['plum', 'stand'], ['curly', 'phone', 'phone'], ['talu', 'hold', 'tablet'], ['maiDark', 'hold', 'book'], ['jimaDrummer', 'drum', 'drum'], ['maiElder', 'pour', 'jug']];
  two.slice(0, 3).forEach(([n, p], i) => cut(1970 + i * 245, 2690, 237, 300, () => K.person(ctx, P, 2085 + i * 245, [3400, 3240, 3330][i], 860, K.cast(n, { pose: p, shadow: false }))));
  two.slice(3).forEach(([n, p, pr], i) => cut(10 + i * 450, 3010, 440, 540, () => K.person(ctx, P, 190 + i * 450, 3860, 860, K.cast(n, { pose: p, shadow: false, prop: pr }))));
}
