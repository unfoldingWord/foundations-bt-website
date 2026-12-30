// story.js — the flat cut-out motif for the story told under the tree: a storm over a small boat.
import { K, PAL } from './palette.js';
/**
 * K.storyStorm(ctx, P, x, y, s, o): a torn-edged cloud with rain strokes above a tilted sail boat. (x, y) = middle of the boat's water line; about 220 wide and 230 tall at s = 1.
 * o: {t, color (plum), light, show (0..1: it grows in, cloud first), rain (true), boat (true), waves (true), seed}
 */
K.storyStorm = function (ctx, P, x, y, s = 1, o = {}) {
  const t = o.t || 0, col = o.color || '#6B2F56', lt = o.light || '#A8638C', show = o.show == null ? 1 : o.show, sd = o.seed || 4, r = K.rng(sd), a = K.smooth(0, 0.45, show), b = K.smooth(0.4, 0.8, show), c0 = K.smooth(0.6, 1, show);
  if (show <= 0.002) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // cloud
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(K.sway(t, 9, 3), -168 + K.sway(t, 6, 2, 0.3) - (1 - a) * 14);
  // three flat cut-paper cloud shapes laid over each other, light behind, dark in front; the paper has grain and a thin pale cut edge, nothing else
  const sheet = (pts, c, e) => { const p = K.spline(pts, true, 0.95); ctx.save(); ctx.translate(1.5, 2.5); ctx.fillStyle = K.rgba('#2C1430', 0.28); ctx.fill(p); ctx.restore(); P.fill(ctx, p, K.mix(c, '#F2D9E2', 0.28), { flat: true }); ctx.save(); ctx.translate(0.6, 1.5); P.fill(ctx, p, c, { mottle: 0.55, grain: 1.7, streak: 0, grad: { x0: 0, y0: -60, x1: 0, y1: 36, c: e } }); ctx.restore(); };
  sheet([[-26, 6], [-34, -16], [-22, -40], [2, -46], [16, -62], [42, -60], [56, -40], [80, -36], [92, -14], [78, 8], [30, 14]], K.mix(col, lt, 0.62), K.mix(col, lt, 0.3));
  sheet([[-98, 16], [-104, -2], [-88, -18], [-70, -20], [-60, -42], [-34, -48], [-14, -32], [4, -34], [16, -14], [6, 14], [-46, 22]], K.mix(col, lt, 0.28), col);
  sheet([[-58, 26], [-62, 10], [-44, -4], [-26, -4], [-12, -22], [14, -26], [34, -12], [48, -14], [70, -8], [84, 10], [70, 26], [16, 32]], col, K.mix(col, '#33142C', 0.45));
  ctx.restore();
  // rain: slanted dashes that fall and fade
  if (o.rain !== false && b > 0) { const d = new Path2D(), e = new Path2D(); ctx.save(); ctx.globalAlpha *= b; const q = K.rng(sd + 9);
    for (let i = 0; i < 30; i++) { const u = K.loop(t, 1.5, q()), X = q.range(-84, 86), L = q.range(9, 17), Y = -134 + u * 88, f = K.smooth(0, 0.14, u) * (1 - K.smooth(0.8, 1, u)), k = f; (i % 3 ? d : e).addPath(K.taper([[X - u * 24, Y], [X - u * 24 - L * 0.28 * k, Y + L * k]], 2.9 * k + 0.02, 0.4, 1.4 * k)); }
    ctx.fillStyle = col; ctx.fill(d); ctx.fillStyle = lt; ctx.fill(e); ctx.restore(); }
  // boat and waves
  if (o.boat !== false) { ctx.save(); ctx.globalAlpha *= c0; ctx.translate(0, K.sway(t, 3.1, 3)); ctx.rotate(-0.16 + K.sway(t, 3.1, 0.07, 0.22));
    P.fill(ctx, K.spline([[-44, -17], [-20, -12.6], [14, -12.6], [46, -20], [38, -4], [24, 4], [-20, 4], [-36, -4]], true, 0.7), col, { mottle: 0.5, inner: (g) => { K.sponge(g, P, -6, -7, 30, 5, lt, 0.7, { seed: 2, kind: 'dry' }); } });
    ctx.fillStyle = col; ctx.fill(K.taper([[2, -12], [3.4, -40], [3, -72]], 3, 0.4, 3)); P.fill(ctx, K.roundPoly([[5.4, -70], [38, -26], [6, -21]], 3), lt, { mottle: 0.5, streak: 0.3 }); { const q = new Path2D(); q.moveTo(1, -64); q.quadraticCurveTo(-26, -44, -25, -22); q.lineTo(1, -19); q.closePath(); P.fill(ctx, q, col, { mottle: 0.5 }); }
    for (const [X, h] of [[-15, 13], [22, 12]]) { ctx.fillStyle = '#4B1F40'; ctx.fill(K.taper([[X, -9], [X, -9 - h]], 7.4, 0.5, 8)); ctx.beginPath(); ctx.ellipse(X, -h - 13.4, 3.1, 3.7, 0, 0, 6.3); ctx.fill(); } ctx.restore(); }
  if (o.waves !== false && c0 > 0) { ctx.save(); ctx.globalAlpha *= c0; for (let j = 0; j < 3; j++) { const pts = [], w = 88 - j * 20, ph = K.loop(t, 3.4 + j * 0.6) * 6.283; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([(u - 0.5) * 2 * w + j * 9, 1 + j * 9 + Math.sin(u * 15 + ph) * 3.4]); } P.fill(ctx, K.taper(pts, 4.6 - j * 0.8, 0.4, 0.4), j % 2 ? lt : col, { mottle: 0.4 }); } ctx.restore(); }
  ctx.restore();
};
