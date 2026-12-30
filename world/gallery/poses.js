// gallery/poses.js — every pose and arm set, three-quarter, profile and back
import { K } from '../kit/index.js';
import { ground } from './cast.js';
export const size = [2800, 3060];
export default function (ctx, P, { W, H, t, T }) {
  ground(ctx, P, W, H, T.n > 0.3); const sh = T.n > 0.3 ? '#1F6A45' : '#A87A48', who = ['plum', 'maiMan', 'curly', 'elder', 'maiWoman', 'jima', 'scarf', 'maiDark', 'talu', 'youth', 'maiElder', 'wrap', 'taluMan', 'baldPlum'];
  const prop = { hold: 'tablet', cup: 'cup', drink: 'cup', phone: 'phone', tap: 'tablet', carry: 'basket', hipCarry: 'basket', headCarry: 'basket', lantern: 'lantern', drum: 'drum', pour: 'jug', teach: 'bookOpen' };
  const arms = Object.keys(K.ARMS), h = 300; let i = 0;
  const put = (o, col, row, n = 14, name) => K.person(ctx, P, 100 + col * (2800 / n), 330 + row * 318, h, K.cast(name || who[(i++) % who.length], Object.assign({ shadow: sh, t }, o)));
  arms.forEach((a, k) => put({ pose: 'stand+' + a, prop: prop[a] }, k % 17, Math.floor(k / 17), 17));
  arms.forEach((a, k) => put({ pose: 'stand+' + a, prop: prop[a], view: 'side' }, k % 17, 2 + Math.floor(k / 17), 17));
  const L = ['walk', 'step', 'dance', 'sit', 'sitRest', 'bench', 'kneel', 'kneelUp', 'crouch', 'crouch+talk', 'crouch+teach', 'back', 'pick'], o2 = { bench: { seat: 46 } };
  L.forEach((p, k) => put(Object.assign({ pose: p, prop: p === 'crouch+teach' ? 'bookOpen' : undefined }, o2[p]), k, 4, 13));
  const L2 = ['walk', 'sit', 'sit+talk', 'bench', 'kneel', 'crouch', 'step', 'back', 'sit', 'kneel', 'bench', 'walk', 'crouch'], n2 = ['scarf', 'scarf', 'maiWoman', 'maiWoman', 'jima', 'curly', 'taluMan', 'curly', 'plum', 'talu', 'maiElder', 'wrap', 'elder'];
  L2.forEach((p, k) => put(Object.assign({ pose: p, view: k < 7 ? 'side' : k === 8 || k === 11 ? 'back' : undefined }, k === 3 ? { seat: 46 } : {}, k === 7 ? { headTurn: 100 } : {}), k, 5, 13, n2[k]));
  for (let k = 0; k < 12; k++) put({ pose: K.act.walk(k * 0.567 * h / 12, h, { view: k < 6 ? 'side' : 'q' }) }, k, 6, 12, k < 6 ? 'baldPlum' : 'maiMan');
  // the timed actions in steps, then pairs: a baptism in four moments and an arm round the shoulders
  [0, 0.25, 0.5].forEach((q, k) => { put({ pose: K.act.drum(q * 0.5), prop: 'drum' }, 0.2 + k * 1.05, 7, 14, 'jimaDrummer'); put({ pose: K.act.clap(q * 0.9) }, 3.6 + k * 0.85, 7, 14, 'scarf'); put({ pose: K.act.dance(q * 2) }, 6.5 + k * 1.35, 7, 14, 'youth'); });
  [0, 0.5, 1].forEach((u, k) => put({ pose: K.blend('rest', 'point', u) }, 10.9 + k * 1.05, 7, 14, 'maiMan'));
  const y = 2980, b = new Path2D(); b.rect(0, 2790, 1500, 270); P.fill(ctx, b, '#63CFCB', { mottle: 0.4 });
  [0, 0.35, 0.7, 1].forEach((u, k) => K.baptism(ctx, P, 170 + k * 350, y, 330, { a: K.cast('plum'), b: K.cast('taluMan', { headwear: null }), u, t }));
  const pr = (x, a, bb, o) => K.armRound(ctx, P, x, y + 20, 320, K.cast(a, { shadow: sh, expr: 'smile', ...o.a }), K.cast(bb, { shadow: sh, ...o.b }), o);
  pr(1620, 'elder', 'youth', {}); pr(1920, 'plum', 'maiElder', { side: 1, a: { view: 'back' }, b: { view: 'back' } }); pr(2260, 'curly', 'scarf', { both: true, b: { dir: -1 } }); pr(2660, 'maiMan', 'tanoBoy', { side: -1, b: { age: 'youth' } });
}
