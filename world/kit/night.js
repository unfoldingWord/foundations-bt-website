// night.js — small warm lights of villages on far hills. They come on with the evening by themselves.
import { K, PAL } from './palette.js';
import { G } from './grade.js';
/**
 * K.hillLights(ctx, P, ridge, o): groups of tiny lit windows scattered over a slope, endless in x. Nothing shows by day.
 * o: {spacing (420: one place for a village), chance (.6), n: [min, max] lights (4, 14), spread: [w, h] (60, 18), depth: [min, max] under the ridge (16, 120), size (2.4), houses (true: little dark blocks behind the lights; they too appear only with the evening. 'day' shows them by day as well),
 *     color, glow (1), seed, t (some lights tremble), amount (0..1; default follows the evening), x0, x1}
 */
K.hillLights = function (ctx, P, ridge, o = {}) {
  const on = o.amount == null ? G.T.lamp : o.amount, v = K.viewOf(ctx, P), sp = o.spacing || 420, n = o.n || [4, 14], [sw, sh] = o.spread || [60, 18], dp = o.depth || [16, 120], z = o.size || 2.4, sd = o.seed || 7, t = o.t || 0;
  const hs = o.houses === false ? 0 : o.houses === 'day' ? 1 : K.smooth(0.12, 0.5, on); if (on < 0.02 && !hs) return;
  K.cells(v, sp, sd, (r, X0) => {
    if (r() > (o.chance == null ? 0.6 : o.chance)) return;
    const X = X0 + r() * sp, Y = K.ridgeY(ridge, X) + r.range(dp[0], dp[1]), N = r.int(n[0], n[1]), it = [];
    if ((o.x0 != null && X < o.x0) || (o.x1 != null && X > o.x1)) return;
    for (let i = 0; i < N; i++) { const a = r.range(-1, 1), b = r.range(-1, 1); it.push([X + a * sw * (1 - 0.3 * Math.abs(b)), Y + b * sh, r(), r(), r()]); }
    it.sort((p, q) => p[1] - q[1]);
    if (hs > 0 && z * v.k > 0.8) for (const q of it) { const w = z * (4.2 + 3.4 * q[2]), h = z * (3 + 2.6 * q[3]); ctx.save(); ctx.globalAlpha *= hs; K.house(ctx, P, q[0] - w / 2, q[1] + h * 0.5, w, h, { seed: 5 + ((q[4] * 999) | 0), door: null, windows: [], patches: 0, color: K.mix('#EFC48C', '#8A6A5A', on), roofH: z * 0.45 }); ctx.restore(); }
    if (on < 0.02) return;
    K.emissive(() => {
      P.blob(ctx, X, Y, sw * 1.5, sh * 2.4, '#FFB85C', 0.2 * on * (o.glow == null ? 1 : o.glow));
      for (const q of it) { const a = on * (0.75 + 0.25 * q[4]) * (q[2] < 0.3 ? 0.8 + 0.2 * Math.sin(t * (1.5 + q[3] * 2) + q[4] * 6) : 1), s = z * (0.8 + 0.5 * q[3]); P.blob(ctx, q[0], q[1], s * 3.2, s * 3, '#FFC56E', 0.34 * a); ctx.fillStyle = K.rgba(o.color || (q[2] < 0.7 ? '#FFE09A' : '#FFC062'), a); ctx.fillRect(q[0] - s * 0.45, q[1] - s * 0.65, s * 0.9, s * 1.3); if (q[4] > 0.6) ctx.fillRect(q[0] + s * 0.95, q[1] - s * 0.55, s * 0.8, s * 1.1); }
    });
  });
};
