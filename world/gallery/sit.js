// gallery/sit.js — every arm set on somebody who sits on the ground, on a bench or kneels: q, side, back. No hand may end below the ground or in the air.
import { K } from '../kit/index.js';
import { ground } from './cast.js';
export const size = [3000, 3060];
export default function (ctx, P, { W, H, t, T }) {
  ground(ctx, P, W, H, T.n > 0.3); const sh = T.n > 0.3 ? '#1F6A45' : '#A87A48', who = ['plum', 'curly', 'maiMan', 'scarf', 'jima', 'maiWoman', 'taluMan'], arms = Object.keys(K.ARMS), n = 17, h = 320;
  const prop = { hold: 'tablet', cup: 'cup', drink: 'cup', phone: 'phone', tap: 'tablet', carry: 'basket', hipCarry: 'basket', headCarry: 'basket', lantern: 'lantern', drum: 'drum', pour: 'jug', teach: 'bookOpen' };
  ['q', 'side', 'back'].forEach((view, v) => arms.forEach((a, k) => K.person(ctx, P, 95 + (k % n) * 175, 290 + (v * 2 + Math.floor(k / n)) * 285, h, K.cast(who[k % who.length], { pose: 'sit+' + a, view, prop: prop[a], shadow: sh, t }))));
  const few = ['rest', 'talk', 'point', 'cup', 'teach', 'pray', 'clasp', 'phone'];
  ['bench', 'kneel', 'crouch', 'kneelUp'].forEach((l, r) => few.forEach((a, k) => K.person(ctx, P, 130 + k * 375 + (r % 2) * 185, 2090 + Math.floor(r / 2) * 330 + (r % 2) * 20, h, K.cast(who[(k + r) % who.length], { pose: l + '+' + a, seat: 46, view: k % 3 === 1 ? 'side' : 'q', prop: prop[a], shadow: sh, t }))));
  few.forEach((a, k) => K.person(ctx, P, 130 + k * 375, 2960, 480, K.cast(who[(k + 1) % 4 === 0 ? 5 : (k * 2 + 1) % 7], { pose: 'sit+' + a, prop: prop[a], view: k % 3 === 2 ? 'side' : 'q', shadow: sh, t })));
}
