// gallery/groups.js — children, extras of each church, silhouettes, a crowd, simple gatherings and small sizes
import { K } from '../kit/index.js';
import { ground } from './cast.js';
export const size = [2700, 2500];
export default function (ctx, P, { W, H, t, T }) {
  ground(ctx, P, W, H, T.n > 0.3); const sh = T.n > 0.3 ? '#1F6A45' : '#A87A48';
  // children with adults
  const y0 = 460, h = 400;
  K.person(ctx, P, 150, y0, h, K.cast('maiWoman', { pose: 'crouch+talk', shadow: sh, t }));
  K.person(ctx, P, 280, y0 + 6, h, K.cast('tanoGirl', { dir: -1, expr: 'smile', shadow: sh, t }));
  K.person(ctx, P, 400, y0 + 4, h, K.cast('tanoBoy', { dir: -1, pose: 'pointUp', shadow: sh, t }));
  K.person(ctx, P, 530, y0, h, K.cast('maiGirl', { pose: K.act.walk(t * 90, h), view: 'side', shadow: sh, t }));
  K.person(ctx, P, 660, y0, h, K.cast('tanoBoy', { pose: 'sit', expr: 'laugh', shadow: sh, t })); K.person(ctx, P, 790, y0, h, K.cast('tanoGirl', { view: 'side', pose: 'cheer', shadow: sh }));
  K.person(ctx, P, 900, y0, h, K.cast('tanoGirl', { view: 'back', shadow: sh }));
  // an arm round a shoulder, an embrace, pouring into a cup
  K.armRound(ctx, P, 1040, y0, h, K.cast('elder', { shadow: sh, expr: 'smile' }), K.cast('youth', { shadow: sh, expr: 'smile' }));
  { // two friends greet: hands on each other's shoulders
    const a = K.cast('plum', { view: 'side', pose: 'embrace', lean: 3, shadow: sh }), b = K.cast('maiMan', { view: 'side', pose: 'embrace', dir: -1, lean: 3, shadow: sh }), xa = 1290, xb = 1440, sa = K.personAt(xa, y0, h, a).shoulderF, sb = K.personAt(xb, y0, h, b).shoulderF;
    a.armF = { at: [sb[0] - 6, sb[1] + 16], hand: 'relaxed', handAng: 15 }; b.armF = { at: [sa[0] + 6, sa[1] + 30], hand: 'relaxed', handAng: 15 }; K.person(ctx, P, xa, y0, h, a); K.person(ctx, P, xb, y0, h, b); }
  for (let i = 0; i < 4; i++) { const u = i / 3; const e = K.cast('maiElder', { pose: K.act.pour(u), prop: 'jug', shadow: sh }), x = 1580 + i * 180; K.person(ctx, P, x, y0, h, e); if (i === 3) { const q = K.personAt(x, y0, h, e).spout; K.waterStream(ctx, q[0], q[1], q[0] + 4, y0 - 150, { t, w: 6 }); K.props.cup(ctx, P, q[0] + 4, y0 - 130, 2, {}); } }
  K.person(ctx, P, 2360, y0, h, K.cast('maiMan', { pose: 'sit+teach', prop: 'bookOpen', cushion: true, shadow: sh })); K.person(ctx, P, 2570, y0, h, K.cast('talu', { view: 'side', pose: 'bench+cup', seat: 46, prop: 'cup', shadow: sh }));
  // extras
  const who = ['man', 'woman', 'oldMan', 'oldWoman', 'youth', 'boy', 'girl'];
  ['tano', 'mai', 'jima', 'talu'].forEach((g, r) => { for (let i = 0; i < 9; i++) K.person(ctx, P, 60 + r * 675 + i * 72, 800, 290, K.extra(g, i + 1, { pose: ['rest', 'clasp', 'talk'][i % 3], shadow: sh, who: i < 7 ? who[i] : undefined })); });
  ['tano', 'mai', 'jima', 'talu'].forEach((g, r) => { for (let i = 0; i < 9; i++) K.person(ctx, P, 60 + r * 675 + i * 72, 1110, 290, K.extra(g, i + 41, { view: i % 3 === 0 ? 'side' : i % 3 === 1 ? 'q' : 'back', shadow: sh })); });
  // silhouettes of real poses, then crowds
  const col = T.n > 0.3 ? '#3E7C78' : '#9E5670';
  ['talk', 'cheer', 'sit', 'drum', 'walk', 'embrace', 'crouch', 'pray', 'sit+talk', 'lantern', 'dance'].forEach((p, i) => K.person(ctx, P, 70 + i * 118, 1420, 280, K.cast(['elder', 'curly', 'plum', 'jimaDrummer', 'scarf', 'maiMan', 'maiWoman', 'maiElder', 'taluMan', 'wrap', 'youth'][i], { pose: p, flat: col, view: i % 2 ? 'side' : 'q', prop: p === 'drum' ? 'drum' : undefined })));
  K.crowd(ctx, P, { x0: 0, x1: 1340, y: 1840, h: 200, rows: 4, color: K.light(col, 0.18), color2: K.dark(col, 0.3), raise: 0.75, seed: 4, t });
  K.crowd(ctx, P, { x0: 1380, x1: 2700, y: 1480, h: 190, rows: 3, color: '#B9788E', color2: '#8A4862', colors: ['#D98A3C', '#5F7FA8', '#3E8F88'], raise: 0.15, seed: 9, t });
  K.crowd(ctx, P, { x0: 1380, x1: 2700, y: 1840, h: 90, rows: 4, color: '#B9788E', color2: '#8A4862', raise: 0.6, seed: 12, t });
  // gatherings of simple coloured people, and one figure at falling sizes
  K.gathering(ctx, P, { x0: 0, x1: 1500, y: 2130, h: 130, rows: 3, groups: ['tano', 'mai'], face: 750, shadow: sh, seed: 3, t });
  K.gathering(ctx, P, { x0: 1560, x1: 2700, y: 2130, h: 60, rows: 4, groups: ['tano', 'mai', 'jima', 'talu'], face: 2100, shadow: sh, seed: 5, t });
  [300, 200, 140, 100, 70, 50, 34, 22, 14].reduce((x, s) => { K.person(ctx, P, x, 2470, s, K.cast('plum', { shadow: sh })); K.person(ctx, P, x + s * 0.45, 2470, s, K.cast('curly', { shadow: sh, pose: 'talk' })); K.person(ctx, P, x + s * 0.9, 2470, s, K.cast('maiMan', { shadow: sh, view: 'back', headTurn: 100 })); return x + s * 1.5 + 30; }, 90);
}
