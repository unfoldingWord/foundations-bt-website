import { K } from '../kit/index.js';
export const size = [1920, 1080];
// the lane as the home camera of a set sees it, with people in doors
export default function (ctx, P, { W, t }) {
  ctx.scale(W / 1920, W / 1920); const b = new Path2D(); b.rect(0, 0, 1920, 1080); P.fill(ctx, b, '#A6E2DC');
  const L = []; const doors = K.lane({ layer: (z, n, f) => L.push([z, f]) }, { kit: 'mai', y: 880, gap: 260 });
  const env = { t, vis: () => true }; L.forEach(([z, f], i) => { f(ctx, P, env); const d = doors[i], h = 215 * d.k; if (i > 0) K.person(ctx, P, d[i % 2 ? 'left' : 'right'].x, d.left.y + 4 * d.k, h * 0.86, K.cast('maiWoman', { pose: 'welcome', dir: i % 2 ? 1 : -1, shadow: '#8A5A34' })); });
}
