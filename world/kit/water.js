// water.js — bays, rivers, ripples, standing in water, a small bridge.
import { K, PAL } from './palette.js';

// move a closed, densely sampled outline outward (d > 0) or inward. Far edges (small y) move less, as seen at a slant.
function offset(pts, d, o) {
  let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  const sg = a > 0 ? 1 : -1, n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p = pts[(i + n - 2) % n], q = pts[(i + 2) % n], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
    const k = K.lerp(o.far, 1, K.clamp((pts[i][1] - o.y0) / (o.y1 - o.y0 || 1))), w = d * k * (o.f ? o.f[i] : 1) * (1 + (o.wob || 0) * (K.noise1(i * 0.37, o.seed) - 0.5) * 2 + (o.fine || 0) * (K.noise1(i * 1.3, o.seed + 5) - 0.5) * 2);
    out.push([pts[i][0] + (sg * dy * w) / L, pts[i][1] - (sg * dx * w * o.ky) / L]);
  }
  return out;
}
// long jumps in an outline (out to the sides of the world) get extra points next to their ends, so the curve does not overshoot
function tame(pts) {
  const n = pts.length, out = [], d = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), at = (i) => pts[((i % n) + n) % n], mid = (a, b, u) => [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u), K.lerp(a[2] == null ? 1 : a[2], b[2] == null ? 1 : b[2], u)];
  for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), L = d(a, b), p = d(at(i - 1), a), q = d(b, at(i + 2)); out.push(a); if (L > 3 * p) out.push(mid(a, b, Math.min(0.3, Math.max(p, 40) / L))); if (L > 3 * q) out.push(mid(a, b, 1 - Math.min(0.3, Math.max(q, 40) / L))); }
  return out;
}
/**
 * K.bay(ctx, P, pts, o): a body of water with a beach. pts = closed outline of the waterline (it may run far out of the picture);
 * a third number in a point makes the beach there wider or narrower ([x, y, 2] = twice as wide).
 * o: { t, beach (width of the sand, 0 = none), sand, sandShade, shallow (width of the pale rim), color, deep, far (how much narrower
 * the bands are at the far shore, .25), ripples (1), seed }
 */
K.bay = function (ctx, P, pts, o = {}) {
  const t = o.t || 0, sd = o.seed || 7, tp = tame(pts), s = K.sample(tp, true, 10), wide = s.map((_, i) => { const a = tp[Math.floor(i / 10)], b = tp[(Math.floor(i / 10) + 1) % tp.length]; return K.lerp(a[2] == null ? 1 : a[2], b[2] == null ? 1 : b[2], K.smooth(0, 1, (i % 10) / 10)); }); let y0 = Infinity, y1 = -Infinity; for (const p of s) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const O = { y0, y1, far: o.far == null ? 0.25 : o.far, ky: 0.5, seed: sd }, B = o.beach == null ? 60 : o.beach, S = o.shallow == null ? 44 : o.shallow, breathe = K.sway(t, 5.5, S * 0.05);
  const path = (q) => K.spline(q, true, 1), sand = o.sand || '#FBD9B8', wet = o.sandShade || '#E8AF92', col = o.color || '#4FC9D2', deep = o.deep || '#2FB2C2';
  if (B > 0) P.fill(ctx, path(offset(s, B, { ...O, f: wide, wob: 0.28, fine: 0.1 })), sand, { mottle: 0.5, mottlePx: 3, grain: 1.2, inner: (c) => {
    c.fillStyle = K.rgba(wet, 0.42); c.fill(path(offset(s, B * 0.6, { ...O, f: wide, wob: 0.5, fine: 0.2, seed: sd + 3 }))); c.fillStyle = K.rgba(wet, 0.5); c.fill(path(offset(s, B * 0.24, { ...O, f: wide, wob: 0.5, seed: sd + 4 })));
  } });
  const full = path(offset(s, breathe, O));
  P.fill(ctx, full, o.rim || '#B9F0EA', { mottle: 0.35, mottlePx: 5, streak: 0.2, streakPx: 2.5, grain: 0.9, inner: (c) => {
    c.fillStyle = K.rgba('#86DFE2', 0.85); c.fill(path(offset(s, -S * 0.75 + breathe, { ...O, wob: 0.3, fine: 0.12, seed: sd + 1 })));
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix(col, '#8FE2DE', 0.45)); g.addColorStop(0.35, col); g.addColorStop(1, deep);
    c.fillStyle = g; c.fill(path(offset(s, -S * 1.5 + breathe, { ...O, wob: 0.42, fine: 0.16, seed: sd + 2 })));
    c.save(); c.clip(path(offset(s, -S * 1.6, { ...O, wob: 0.3, seed: sd + 2 }))); K.waterTexture(c, P, { y0, y1, t, seed: sd, deep, gain: o.ripples == null ? 1 : o.ripples }); c.restore();
  } });
};
/** brushed bands, ripple dashes and glints on water between y0 (far) and y1 (near); endless in x, drifting with t. Use inside a clip. */
K.waterTexture = function (c, P, o) {
  const v = K.viewOf(c, P), t = o.t || 0, D = o.y1 - o.y0, li = new Path2D(), dk = new Path2D(), sd = o.seed || 1, gain = o.gain == null ? 1 : o.gain; if (gain <= 0) return;
  for (let row = 0; row < 9; row++) {
    const u = Math.pow((row + 0.5) / 9, 1.5), y = o.y0 + D * u, z = 0.25 + 0.9 * u, cell = 230 * z * (o.size || 1); if (y < v.y0 - 60 || y > v.y1 + 60) continue;
    if (row % 2) K.cells(v, cell * 2.4, sd + row, (r, x) => K.sponge(c, P, x + r() * cell, y + r.range(-0.03, 0.03) * D, cell * r.range(0.7, 1.4), cell * 0.12, r() < 0.55 ? o.deep || '#2FA6B8' : '#A6EBE6', 0.42 * gain, { seed: r.int(0, 9), kind: 'dry' }));
    K.cells(v, cell, sd * 3 + row, (r, x0) => {
      for (let i = 0; i < 2; i++) {
        const a = r(), x = x0 + r() * cell, yy = y + r.range(-0.05, 0.05) * D, ph = r(), L = cell * r.range(0.1, 0.34) * (0.55 + 0.45 * Math.abs(K.sway(t, 5 + 4 * a, 1, ph))), dx = K.sway(t, 7, cell * 0.03, ph), hh = K.clamp(2.6 * z, 0.5, 3) * (o.size || 1);
        if (a < 0.8) (a < 0.52 ? li : dk).addPath(K.taper([[x - L + dx, yy], [x + dx, yy + (ph - 0.5) * 2 * z], [x + L + dx, yy]], hh, 0.6));
      }
    });
  }
  c.save(); c.globalAlpha = 0.72 * gain; c.fillStyle = '#D6F8F2'; c.fill(li); c.globalAlpha = 0.4 * gain; c.fillStyle = '#1F93A8'; c.fill(dk); c.restore();
};
/**
 * K.river(ctx, P, far, near, o): water between two banks. far, near = [[x, y], ...] left → right (the two waterlines).
 * Runs on to both sides. o as K.bay plus bank (colour of the earth edge at the far side), bankH.
 */
K.river = function (ctx, P, far, near, o = {}) {
  const E = 7000, f = [[-E, far[0][1]], ...far, [E, far[far.length - 1][1]]], n = [[-E, near[0][1]], ...near, [E, near[near.length - 1][1]]];
  if (o.bank !== null) { const h = o.bankH || 14; K.cliff(ctx, P, f.slice(1, -1).map((p, i) => [p[0], p[1] - h * (0.8 + 0.5 * K.noise1(i, 4)), h * 1.3]), { color: o.bank || '#B08F6C', dark: '#8A6A55', light: '#CDB08A', seed: 9, extend: true }); }
  const beach = o.beach == null ? 14 : o.beach, v = K.viewOf(ctx, P), sd = o.seed || 7, z = o.size || 1;
  K.bay(ctx, P, [...f, ...n.slice().reverse()], { shallow: 24, far: 0.5, ...o, beach });
  if (o.marks !== false) for (const [rg, side, m] of [[far, -1, 0.7], [near, 1, 1.1]]) K.cells(v, 150 * z * m, sd + side * 3, (r, x0) => {   // the banks are never one clean line: little beaches, stones in the water, grass hanging over
    const x = x0 + r() * 130 * z * m, y = K.ridgeY(rg, x), k = r(), s = r.int(1, 999), u = z * m;
    if (k < 0.34) { P.fill(ctx, K.spline([[x - 80 * u, y + side * 7 * u], [x - 44 * u, y - side * 9 * u], [x + 6 * u, y - side * (13 + 8 * r()) * u], [x + 52 * u, y - side * 7 * u], [x + 88 * u, y + side * 7 * u], [x, y + side * 12 * u]], true, 0.95), o.sand || '#F3CFA6', { mottle: 0.5, grain: 1.2 }); if (r() < 0.6) K.rock(ctx, P, x + 20 * u, y - side * 3 * u, 26 * u, 13 * u, s, { grass: false }); }
    else if (k < 0.66) { K.rock(ctx, P, x, y - side * 4 * u, r.range(34, 58) * u, r.range(18, 28) * u, s, { grass: false }); K.rock(ctx, P, x + r.sign() * 34 * u, y - side * 9 * u, 24 * u, 12 * u, s + 1, { grass: false, shadow: false }); K.rings(ctx, x, y - side * 3 * u, 30 * u, t0(o), { alpha: 0.5 }); }
    if (k > 0.5) K.grass(ctx, P, x + r.range(-40, 40) * u, y + (side < 0 ? 4 : 12) * u, r.range(40, 80) * u, r.range(20, 36) * u, { seed: s, t: o.t, colors: ['#3E8E46', '#5FAE4B', '#2C7A3F', '#8CC84A'] });
  });
};
const t0 = (o) => o.t || 0;
/** rings on the water round something standing in it. rx = half width of the thing at the waterline */
K.rings = function (ctx, x, y, rx, t = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, o.flat || 0.24); ctx.lineCap = 'round'; ctx.strokeStyle = o.color || '#D9F8F3';
  const a0 = ctx.globalAlpha * (o.alpha == null ? 0.9 : o.alpha);
  for (let i = 0; i < 3; i++) {
    const u = K.loop(t, 4.2, i / 3), R = rx * (1.04 + 0.62 * u), g = 1 - K.smooth(0.45, 1, u), s = K.smooth(0, 0.12, u); if (g * s < 0.02) continue;
    ctx.globalAlpha = a0 * g * s; ctx.lineWidth = rx * 0.075 * (1.2 - u * 0.6);
    for (const [q, w] of [[0.15, 1.5], [2.1, 1.2], [3.6, 1.7], [5.5, 0.6]]) { ctx.beginPath(); ctx.arc(0, 0, R, q + i * 0.7, q + i * 0.7 + w); ctx.stroke(); }
  }
  ctx.restore();
};
/**
 * K.wade(ctx, P, x, y, w, draw, o): draw someone standing in water. Everything `draw()` paints below the waterline y is hidden; a soft
 * reflection and rings are added. w = width of the body there. o: { t, reflect (colour), below: (keep this much visible, 0) }
 */
K.wade = function (ctx, P, x, y, w, draw, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.fillStyle = o.reflect || '#5B4A6E';
  for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.3 - i * 0.05; ctx.beginPath(); ctx.ellipse(x + K.sway(t, 3, w * 0.03, i * 0.23), y + w * (0.03 + i * 0.075), w * (0.5 - i * 0.05), w * 0.042, 0, 0, 6.3); ctx.fill(); }
  ctx.restore(); ctx.save(); const c = new Path2D(), W = w * 3; c.moveTo(x - W, y - 9 * W); c.lineTo(x + W, y - 9 * W); c.lineTo(x + W, y);
  const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, d = (u - 0.5) * 6; pts.push([x + W - 2 * W * u, y + w * 0.05 * Math.sqrt(Math.max(0, 1 - d * d)) + K.sway(t, 2.6, w * 0.008, u * 4)]); }
  for (const p of pts) c.lineTo(p[0], p[1]); c.closePath(); ctx.clip(c); draw(); ctx.restore();
  K.rings(ctx, x, y + w * 0.02, w * 0.56, t, o);
};
/**
 * K.bridge(ctx, P, x, y, w, h, o): a small stone bridge seen from the side. (x, y) = left foot at the water; w = between the feet. A ramp of .34 * w runs into the bank at both ends, so let it lie over both banks.
 * o: {arches (2), road (colour of the way over it, or false), t, color, shade, lip, seed, marks (true: stones and grass where the ramps meet the bank)}. K.bridgeY(x, y, w, h, X) = height of the way, ramps included.
 */
const RAMP = 0.34;
K.bridgeY = (x, y, w, h, X) => { const u = (X - x) / w, d = u < 0 ? -u : u > 1 ? u - 1 : 0; return y - h * (0.5 + 0.46 * Math.sin(Math.PI * K.clamp(u))) * (1 - K.smooth(0, RAMP, d)) + h * 0.1 * K.smooth(0, RAMP, d); };
K.bridge = function (ctx, P, x, y, w, h, o = {}) {
  const n = o.arches || 2, col = o.color || '#E9BE86', dk = o.shade || '#C08A5A', sd = o.seed || 4, r = K.rng(sd), N = 40, X = (i) => x - w * RAMP + (w * (1 + 2 * RAMP) * i) / N, Y = (q) => K.bridgeY(x, y, w, h, q), top = []; for (let i = 0; i <= N; i++) top.push([X(i), Y(X(i)) + (K.noise1(i * 0.8, sd) - 0.5) * h * 0.035]);
  const line = (d, a = 0, b = N) => top.slice(a, b + 1).map((q) => [q[0], q[1] + d]);
  if (o.road !== false) {                                   // the far wall and the way between the two walls
    const strip = (a, b) => { const p = new Path2D(); line(a).forEach((q, i) => p[i ? 'lineTo' : 'moveTo'](...q)); line(b).reverse().forEach((q) => p.lineTo(...q)); p.closePath(); return p; };
    P.fill(ctx, strip(-h * 0.27, -h * 0.1), K.mix(col, dk, 0.45), { mottle: 0.5, grain: 1.1 }); P.fill(ctx, strip(-h * 0.17, h * 0.03), typeof o.road === 'string' ? o.road : PAL.path, { mottle: 0.5, inner: (c) => P.wash(c, 0, y - h * 1.2, 0, y - h * 0.9, '#A98A54', 0.35, 0) });
  }
  const p = new Path2D(); p.moveTo(top[0][0], top[0][1] + h * 0.12); for (const q of top) p.lineTo(q[0], q[1]); p.lineTo(top[N][0], top[N][1] + h * 0.12); p.quadraticCurveTo(x + w * 1.14, y + h * 0.2, x + w * 1.02, y + h * 0.32); p.lineTo(x - w * 0.02, y + h * 0.32); p.quadraticCurveTo(x - w * 0.14, y + h * 0.2, top[0][0], top[0][1] + h * 0.12); p.closePath();
  const hole = new Path2D(), aw = (w * 0.5) / n, step = (w * 0.76) / n; for (let i = 0; i < n; i++) { const cx = x + w * 0.5 + (i - (n - 1) / 2) * step, H = Math.max(h * 0.2, y - Y(cx) - h * 0.32), k = 1 + (r() - 0.5) * 0.08; hole.addPath(K.spline([[cx - (aw / 2) * 1.04, y + h * 0.34], [cx - aw / 2, y - H * 0.42], [cx - aw * 0.36, y - H * 0.84], [cx + aw * 0.02, y - H * k], [cx + aw * 0.36, y - H * 0.86], [cx + aw / 2, y - H * 0.4], [cx + (aw / 2) * 1.02, y + h * 0.34]], true, 0.75)); }
  const body = new Path2D(); body.addPath(p); body.addPath(hole);
  ctx.fillStyle = K.rgba('#1C7F92', 0.3); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x + w / 2 + K.sway(o.t || 0, 3.4, w * 0.008, i * 0.3), y + h * (0.33 + i * 0.08), w * (0.5 - i * 0.05), h * 0.05, 0, 0, 6.3); ctx.fill(); }
  ctx.save(); ctx.fillStyle = K.rgba('#5E4A5E', 0.55); ctx.translate(w * 0.012, 0); ctx.clip(hole); ctx.fillRect(x, y - h * 2, w, h * 1.96); ctx.restore();   // shade under the arches
  P.fill(ctx, body, col, { rule: 'evenodd', mottle: 0.5, grain: 1.1, streak: 0.1, inner: (c) => {
    c.save(); c.strokeStyle = K.rgba(dk, 0.9); c.lineWidth = h * 0.14; c.stroke(hole); c.restore(); P.wash(c, 0, y - h * 0.5, 0, y + h * 0.3, dk, 0, 0.7);
    for (let i = 0; i < 26; i++) { const bx = x + r.range(-0.24, 1.2) * w, by = K.lerp(Y(bx) + h * 0.1, y + h * 0.2, r()), bw = w * r.range(0.025, 0.05); c.fillStyle = K.rgba(i % 2 ? '#F8DCAC' : '#CB9560', 0.5); const b = new Path2D(); b.roundRect(bx, by, bw, bw * 0.42, bw * 0.14); c.fill(b); }
    K.sponge(c, P, x + w * 0.28, y - h * 0.68, w * 0.24, h * 0.2, '#FFE9B8', 0.6, { seed: 2 }); K.sponge(c, P, x + w * 0.76, y - h * 0.4, w * 0.18, h * 0.22, dk, 0.4, { seed: 3 });
  } });
  P.fill(ctx, K.taper(line(h * 0.01), h * 0.07, 0.6, h * 0.02), o.lip || K.mix(PAL.roof, col, 0.45), { mottle: 0.4, grain: 1 });
  if (o.marks !== false) for (const e of [-1, 1]) { const X0 = e < 0 ? x - w * 0.1 : x + w * 1.1, u = h * 0.5; K.rock(ctx, P, X0 + e * u * 0.1, y + h * 0.28, u * 1.0, u * 0.5, sd + 2 + e, { grass: false }); K.rock(ctx, P, X0 - e * u * 0.6, y + h * 0.33, u * 0.6, u * 0.3, sd + 5 + e, { grass: false, shadow: false }); K.bush(ctx, P, X0 + e * w * 0.16, y + h * 0.2, u * 1.5, u * 0.62, { seed: sd + e, color: '#3C9556' }); K.grass(ctx, P, X0 + e * w * 0.05, y + h * 0.3, u * 0.9, u * 0.55, { seed: sd + 9 + e, t: o.t, colors: ['#3E8E46', '#5FAE4B', '#2C7A3F', '#8CC84A'] }); }
};
