// interiors.js — rooms seen through a doorway, and openings for portals.
import { K, PAL } from './palette.js';
import { G } from './grade.js';

// openings, as Path2D in home px. (x, y) = bottom centre
K.archPath = (x, y, w, h) => { const p = new Path2D(); p.moveTo(x - w / 2, y); p.lineTo(x - w / 2, y - h + w / 2); p.arc(x, y - h + w / 2, w / 2, Math.PI, 0); p.lineTo(x + w / 2, y); p.closePath(); return p; };
K.rectPath = (x, y, w, h, r = 6) => { const p = new Path2D(); p.roundRect(x - w / 2, y - h, w, h, r); return p; };

const box = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
// a wall that fills the whole frame at any distance, with an optional hole cut in it.
// o: {color, shade, hole: Path2D, reveal: width of the lit edge round the hole, bricks (1), beams: [[x0, x1], ...] big soft diagonal light shapes on the wall,
//     slant (sideways run of those beams, 520), skirt: {y, h, color} painted band above the floor, seed, inner}
K.wall = function (ctx, P, o = {}) {
  const E = 9000, col = o.color || '#F6D796', shade = o.shade || '#EDBB6C';
  const path = new Path2D(); path.rect(-E, -E, 2 * E, 2 * E); if (o.hole) path.addPath(o.hole);
  P.fill(ctx, path, col, {
    rule: 'evenodd', mottle: 0.55, mottlePx: 5, streak: 0.14, rot: -0.7, grain: 1,
    inner: (c) => {
      const r = K.rng(o.seed || 7), br = o.bricks == null ? 1 : o.bricks;
      P.wash(c, 0, 300, 0, 1000, shade, 0, 0.7); P.wash(c, 0, 260, 0, -300, shade, 0, 0.55);
      for (let i = 0; i < 22; i++) K.sponge(c, P, r.range(-500, 2400), r.range(-160, 900), r.range(110, 300), r.range(50, 130), i % 3 ? '#FFEFB9' : '#E6A95C', i % 3 ? 0.42 : 0.24, { seed: i, rot: -0.6 });
      for (let i = 0; i < 24 * br; i++) {                    // brick courses showing through the plaster
        const x = r.range(-400, 2300), y = r.range(-100, 900), w = r.range(46, 78), h = w * 0.42, n = r.int(1, 3);
        for (let j = 0; j < n; j++) for (let k = 0; k < r.int(1, 3); k++) { c.fillStyle = K.rgba(r() < 0.55 ? '#FCEABB' : '#E2A85C', 0.5); c.fill(box(x + k * (w + 6) + (j % 2) * w * 0.5, y + j * (h + 6), w * r.range(0.8, 1), h, 5)); }
      }
      for (const b of o.beams || []) { const s = o.slant == null ? 520 : o.slant; for (const [g, a] of [[0, 0.24], [26, 0.2]]) { c.fillStyle = K.rgba('#FFF6D2', a); c.fill(K.roundPoly([[b[0] + s + g, -400], [b[1] + s - g, -400], [b[1] - s - g, 1300], [b[0] - s + g, 1300]], 4)); } }
      if (o.skirt) { const q = o.skirt, C = q.color || '#D98E62'; c.fillStyle = K.rgba(C, 0.75); c.fillRect(-E, q.y - q.h, 2 * E, q.h + 60); c.fillStyle = K.rgba('#FBEBC4', 0.8); c.fillRect(-E, q.y - q.h - 7, 2 * E, 5); }
      if (o.hole) { c.save(); c.lineJoin = 'round'; c.strokeStyle = K.rgba('#D99A4C', 0.9); c.lineWidth = (o.reveal || 12) * 2; c.stroke(o.hole); c.restore(); }
      if (o.inner) o.inner(c);
    },
  });
};
// a soft parallelogram of light falling from a window: pts four corners in home px (the first two at the window)
K.lightRay = function (ctx, P, pts, alpha = 0.35, color = '#FFF3C8') {
  const [a, b, c, d] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = (c[0] + d[0]) / 2, ny = (c[1] + d[1]) / 2;
  K.emissive(() => { for (const [g, k] of [[0, 0.4], [0.06, 0.34], [0.13, 0.26]]) { const L = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)], gr = ctx.createLinearGradient(mx, my, nx, ny); gr.addColorStop(0, K.rgba(color, alpha * k)); gr.addColorStop(0.5, K.rgba(color, alpha * k * 0.62)); gr.addColorStop(1, K.rgba(color, 0)); ctx.fillStyle = gr; ctx.fill(K.roundPoly([L(a, b, g), L(b, a, g), L(c, d, g), L(d, c, g)], 4)); } });
};
/** dust that drifts in a ray. (x, y, w, h) = the area. */
K.dust = (ctx, x, y, w, h, t, o = {}) => K.emissive(() => { const n = o.n || 16; for (let i = 0; i < n; i++) { const u = K.loop(t, 9 + 5 * K.hash(i, 1, 9), K.hash(i, 2, 9)), a = Math.sin(u * Math.PI) * (o.alpha || 0.7); ctx.fillStyle = K.rgba('#FFF6D0', a); ctx.beginPath(); ctx.arc(x + K.hash(i, 3, 9) * w + K.sway(t, 7, 12, i * 0.3), y + ((K.hash(i, 4, 9) + u * 0.3) % 1) * h, (o.size || 2) * (0.6 + 0.8 * K.hash(i, 5, 9)), 0, 6.3); ctx.fill(); } });

/** wooden window frame round K.rectPath(x, y, w, h). o: {color, sill, cross (glazing bars), curtain: color or null, curtainSide: -1 | 1 | 0 (both), t, thick} */
K.windowFrame = function (ctx, P, x, y, w, h, o = {}) {
  const T = o.thick || Math.min(w, h) * 0.075, col = o.color || '#9A6240', t = o.t || 0, l = x - w / 2, top = y - h;
  const p = new Path2D(); p.roundRect(l - T, top - T, w + 2 * T, h + 2 * T, T * 0.35); p.roundRect(l, top, w, h, 4);
  P.fill(ctx, p, col, { rule: 'evenodd', mottle: 0.5, streak: 0.4, inner: (c) => { c.strokeStyle = K.rgba('#D79C6C', 0.85); c.lineWidth = T * 0.36; c.stroke(box(l - T, top - T, w + 2 * T, h + 2 * T, T * 0.35)); c.strokeStyle = K.rgba('#5E3420', 0.6); c.lineWidth = T * 0.3; c.stroke(box(l, top, w, h, 4)); } });
  if (o.cross) { P.fill(ctx, box(x - T * 0.24, top, T * 0.48, h, 1), col, { mottle: 0.4 }); P.fill(ctx, box(l, top + h * 0.36, w, T * 0.42, 1), col, { mottle: 0.4 }); }
  if (o.sill !== false) { P.fill(ctx, box(l - T * 2.2, y + T * 0.35, w + T * 4.4, T * 1.25, T * 0.25), K.light(col, 0.18), { mottle: 0.4, streak: 0.4, inner: (c) => { c.fillStyle = K.rgba('#E9B98A', 0.7); c.fillRect(l - T * 3, y, w + T * 6, T * 0.62); } }); }
  if (o.curtain !== null) {
    const cc = o.curtain || '#8A3A55', ry = top - T * 2.4; P.fill(ctx, box(l - T * 3.4, ry - T * 0.22, w + T * 6.8, T * 0.44, T * 0.2), '#6B3F26', { mottle: 0.4 }); ctx.fillStyle = '#6B3F26'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(x + d * (w / 2 + T * 3.5), ry, T * 0.5, 0, 6.3); ctx.fill(); }
    for (const d of o.curtainSide ? [o.curtainSide] : [-1, 1]) {
      const e = x + d * (w / 2 + T * 3), W = w * 0.36, sw = (v) => K.sway(t, 4.2, T * 0.35 * v, d * 0.2 + v * 0.2), q = new Path2D(), by = y + T * 3.4, tie = top + h * 0.66;
      q.moveTo(e, ry); q.lineTo(e - d * W, ry); q.bezierCurveTo(e - d * W * 0.98, ry + h * 0.34, e - d * W * 0.6, tie - h * 0.12, e - d * W * 0.36, tie); q.bezierCurveTo(e - d * W * 0.42 + sw(1), tie + h * 0.12, e - d * W * 0.56 + sw(1), by - h * 0.1, e - d * W * 0.54 + sw(1), by); q.quadraticCurveTo(e - d * W * 0.2 + sw(1), by + T * 0.5, e + d * T * 0.3 + sw(0.5), by); q.quadraticCurveTo(e + d * T * 0.1, tie, e, ry); q.closePath();
      P.fill(ctx, q, cc, { mottle: 0.5, streak: 0.4, rot: 1.5, inner: (c) => { for (const u of [0.16, 0.38, 0.6, 0.82]) { c.fillStyle = K.rgba(K.dark(cc, 0.5), 0.5); c.fill(K.taper([[e - d * W * u, ry], [e - d * W * u * 0.72, tie - h * 0.2], [e - d * W * (0.06 + u * 0.32), tie]], W * 0.1, 0.5)); c.fill(K.taper([[e - d * W * (0.06 + u * 0.32), tie], [e - d * W * u * 0.6 + sw(1), by]], W * 0.07, 0.5)); c.fillStyle = K.rgba(K.light(cc, 0.4), 0.45); c.fill(K.taper([[e - d * W * (u - 0.1), ry], [e - d * W * (u - 0.1) * 0.72, tie - h * 0.2], [e - d * W * (0.02 + u * 0.3), tie]], W * 0.06, 0.5)); } } });
      P.fill(ctx, K.capsule(new Path2D(), e - d * W * 0.38, tie + 1, T * 0.28, e + d * T * 0.1, tie - T * 0.3, T * 0.28), '#E59D33', { mottle: 0.4 });
    }
  }
};
/** floor from y (where the wall meets it) downward. o: {color, color2, tiles (true), vx (vanishing point x, 960), horizon (540)} */
K.floor = function (ctx, P, y, o = {}) {
  const E = 9000, vx = o.vx == null ? 960 : o.vx, hz = o.horizon || 540, p = new Path2D(); p.rect(-E, y, 2 * E, E);
  P.fill(ctx, p, o.color || '#DDAE6E', { grad: { x0: 0, y0: y, x1: 0, y1: y + 330, c: o.color2 || '#B77C48' }, mottle: 0.5, mottlePx: 4, streak: 0.25, inner: (c) => {
    const r = K.rng(o.seed || 5); P.wash(c, 0, y, 0, y + 40, '#8A5230', 0.5, 0);
    for (let i = 0; i < 16; i++) K.sponge(c, P, r.range(-500, 2400), y + r.range(20, 420), r.range(120, 320), r.range(16, 46), i % 2 ? '#F0C98A' : '#A2683A', 0.4, { seed: i });
    if (o.tiles !== false) { c.strokeStyle = K.rgba('#8A5230', 0.32); c.lineWidth = 2.4; c.beginPath(); for (let i = -22; i <= 22; i++) { const X = vx + i * 120; c.moveTo(X, y); c.lineTo(vx + (X - vx) * ((y + 1400 - hz) / (y - hz)), y + 1400); } for (let k = 1; k < 12; k++) { const Y = hz + (y - hz) / (1 - k * 0.075); c.moveTo(-E, Y); c.lineTo(E, Y); } c.stroke(); }
  } });
};
/** woven rug lying on the floor. (x, y) = middle; w wide, d deep (as seen, foreshortened). o: {color, band, stripe, round, seed} */
K.rug = function (ctx, P, x, y, w, d, o = {}) {
  const col = o.color || '#A8425E', band = o.band || '#F0D2A0', st = o.stripe || '#23877E', k = 0.86, q = (g) => K.roundPoly([[x - (w / 2) * k + g * 1.7, y - d / 2 + g * 0.55], [x + (w / 2) * k - g * 1.7, y - d / 2 + g * 0.55], [x + w / 2 - g * 1.9, y + d / 2 - g * 0.75], [x - w / 2 + g * 1.9, y + d / 2 - g * 0.75]], 5), el = (g) => { const p = new Path2D(); p.ellipse(x, y, w / 2 - g * 1.8, d / 2 - g * 0.62, 0, 0, 6.3); return p; }, f = o.round ? el : q, u = d * 0.085;
  P.blob(ctx, x, y + d * 0.06, w * 0.56, d * 0.6, '#5E3420', 0.35);
  if (!o.round) { const fr = new Path2D(); for (let i = 0; i < 34; i++) { const v = (i + 0.5) / 34 - 0.5; for (const e of [-1, 1]) { const X = x + v * w * (e < 0 ? k : 1), Y = y + (e * d) / 2; fr.addPath(K.taper([[X, Y - e * 2], [X + (K.hash(i, e, 4) - 0.5) * 4, Y + e * d * 0.055]], w * 0.007, 0.4)); } } ctx.fillStyle = band; ctx.fill(fr); }
  P.fill(ctx, f(0), col, { mottle: 0.5, streak: 0.3, grain: 1.3, inner: (c) => {
    c.fillStyle = band; c.fill(f(u)); c.fillStyle = st; c.fill(f(u * 1.5)); c.fillStyle = band; c.fill(f(u * 2.6)); c.fillStyle = col; c.fill(f(u * 2.95));
    for (let i = 0; i < 5; i++) { const X = x + ((i - 2) / 5) * w * 0.68, a = w * 0.055, b = d * 0.17; for (const [m, C] of [[1, band], [0.68, '#7A2C4A'], [0.34, '#E59D33']]) { c.fillStyle = C; c.fill(K.roundPoly([[X - a * m, y], [X, y - b * m], [X + a * m, y], [X, y + b * m]], 1.5)); } }
    K.sponge(c, P, x - w * 0.1, y, w * 0.4, d * 0.3, '#FFE3C0', 0.2, { seed: 3 }); P.wash(c, 0, y, 0, y + d / 2, '#5E2036', 0, 0.3);
  } });
};
/** low table. (x, y) = middle of its front edge at the floor; w wide, d depth of the top as seen, h leg height. Put things at K.tableTop(x, y, w, d, h, u, v). o: {color, round, cloth} */
K.tableTop = (x, y, w, d, h, u = 0, v = 0.5) => [x + u * w * 0.5 * (0.86 + 0.14 * v), y - h - d * (1 - v)];
K.lowTable = function (ctx, P, x, y, w, d, h, o = {}) {
  const col = o.color || '#96603C', dk = K.dark(col, 0.4), T = Math.max(6, h * 0.24), k = 0.86; P.blob(ctx, x, y - d * 0.2, w * 0.56, d * 0.55 + h * 0.2, '#4E2A1E', 0.42);
  for (const [a, yy] of [[-0.4, y - d * 0.8], [0.4, y - d * 0.8], [-0.46, y], [0.46, y]]) P.fill(ctx, K.roundPoly([[x + a * w - T * 0.7, yy - h], [x + a * w + T * 0.7, yy - h], [x + a * w + T * 0.42, yy], [x + a * w - T * 0.42, yy]], 2), dk, { mottle: 0.4 });
  const top = (dy) => { if (o.round) { const p = new Path2D(); p.ellipse(x, y - h - d / 2 + dy, w / 2, d / 2, 0, 0, 6.3); return p; } return K.roundPoly([[x - (w / 2) * k, y - h - d + dy], [x + (w / 2) * k, y - h - d + dy], [x + w / 2, y - h + dy], [x - w / 2, y - h + dy]], 8); };
  P.fill(ctx, top(T * 0.6), dk, { mottle: 0.4 });
  P.fill(ctx, top(0), col, { mottle: 0.5, streak: 0.5, streakPx: 2.4, grain: 1.2, inner: (c) => { const r = K.rng(o.seed || 3); P.wash(c, 0, y - h - d, 0, y - h, '#D9A06A', 0.5, 0.05); for (let i = 0; i < 5; i++) K.sponge(c, P, x + r.range(-0.45, 0.45) * w, y - h - r() * d, w * 0.16, d * 0.12, i % 2 ? '#C98F5E' : dk, 0.4, { seed: i, kind: 'dry' }); if (!o.round) { c.strokeStyle = K.rgba(dk, 0.45); c.lineWidth = 1.6; for (const v of [0.3, 0.62]) { c.beginPath(); c.moveTo(x - w, y - h - d * v); c.lineTo(x + w, y - h - d * v); c.stroke(); } } if (o.cloth) { c.fillStyle = o.cloth; c.fill(K.roundPoly([[x - w * 0.15, y - h - d - 2], [x + w * 0.15, y - h - d - 2], [x + w * 0.175, y - h + 4], [x - w * 0.175, y - h + 4]], 1)); c.fillStyle = K.rgba('#FBEBCB', 0.8); for (const s of [-1, 1]) c.fill(K.roundPoly([[x + s * w * 0.136, y - h - d - 2], [x + s * w * 0.142, y - h - d - 2], [x + s * w * 0.166, y - h + 4], [x + s * w * 0.159, y - h + 4]], 0.5)); } } });
};
/** seat cushion on the floor. (x, y) = bottom middle. o: {color, stripe, stack (1..3)} */
K.cushion = function (ctx, P, x, y, w, h, o = {}) {
  const cs = o.color ? [o.color] : ['#9A8FB4', '#C2607C', '#23877E'], sd = o.seed || 0; P.blob(ctx, x, y, w * 0.56, h * 0.2, '#4E2A1E', 0.4);
  for (let i = 0; i < (o.stack || 1); i++) { const c = cs[(i + sd) % cs.length], Y = y - i * h * 0.8; P.fill(ctx, K.spline([[x - w * 0.5, Y - h * 0.16], [x - w * 0.49, Y - h * 0.72], [x - w * 0.3, Y - h * 0.96], [x + w * 0.3, Y - h * 0.96], [x + w * 0.49, Y - h * 0.72], [x + w * 0.5, Y - h * 0.16], [x + w * 0.36, Y], [x - w * 0.36, Y]], true, 0.8), c, { mottle: 0.5, inner: (q) => { P.wash(q, 0, Y - h * 0.5, 0, Y, K.dark(c, 0.45), 0, 0.7); K.sponge(q, P, x - w * 0.1, Y - h * 0.72, w * 0.32, h * 0.24, K.light(c, 0.5), 0.65, { seed: i }); q.strokeStyle = K.rgba(o.stripe || '#F3DDB4', 0.85); q.lineWidth = h * 0.06; for (const s of [-1, 1]) { q.beginPath(); q.moveTo(x + s * w * 0.3, Y - h * 1.1); q.quadraticCurveTo(x + s * w * 0.37, Y - h * 0.4, x + s * w * 0.31, Y + 2); q.stroke(); } } }); }
};
/** arched niche in the wall. (x, y) = bottom middle. Put a thing at the same (x, y). o: {color, lamp (0..1 warm light inside; follows the evening when true)} */
K.niche = function (ctx, P, x, y, w, h, o = {}) {
  P.fill(ctx, K.archPath(x, y + h * 0.03, w * 1.16, h * 1.08), '#FBE4AE', { mottle: 0.4 }); const L = o.lamp === true ? G.T.lamp : o.lamp || 0;
  P.fill(ctx, K.archPath(x, y, w, h), o.color || '#C98848', { mottle: 0.4, inner: (c) => { P.wash(c, 0, y - h, 0, y, '#6E3C2A', 0.72, 0.1); P.wash(c, x - w / 2, 0, x + w * 0.1, 0, '#6E3C2A', 0.45, 0); if (L > 0.02) K.emissive(() => P.blob(c, x, y - h * 0.4, w * 0.9, h * 0.7, '#FFD27A', 0.8 * L)); } });
  P.fill(ctx, box(x - w * 0.64, y - 1, w * 1.28, h * 0.055, 2), '#E3A865', { mottle: 0.4 });
};
/** wall shelf with brackets; things: list of names from K.props with a scale, spread along it. (x, y) = middle of its top. o: {things: [['jug', 1.6, {..}], ...], color} */
K.shelf = function (ctx, P, x, y, w, o = {}) {
  const T = w * 0.045, col = o.color || '#8B5A35'; P.wash && ctx.save(); ctx.fillStyle = K.rgba('#A05F30', 0.28); ctx.fill(K.roundPoly([[x - w / 2 + T, y + T], [x + w / 2 + T, y + T], [x + w / 2 - T, y + T * 3.6], [x - w / 2 + T * 2, y + T * 3.6]], 3)); ctx.restore();
  for (const d of [-0.36, 0.36]) P.fill(ctx, K.roundPoly([[x + d * w - T * 0.4, y + T * 0.6], [x + d * w + T * 0.4, y + T * 0.6], [x + d * w + T * 0.3, y + T * 3.2], [x + d * w - T * 0.3, y + T * 3.2]], 2), K.dark(col, 0.3), { mottle: 0.4 });
  P.fill(ctx, box(x - w / 2, y, w, T, T * 0.2), col, { mottle: 0.4, streak: 0.5, inner: (c) => { c.fillStyle = K.rgba('#C98F5E', 0.7); c.fillRect(x - w, y, 2 * w, T * 0.35); } });
  const it = o.things || [['jug', 1.7], ['pot', 1.7, { color: '#C9774A' }], ['cup', 1.8], ['cup', 1.8]]; it.forEach((q, i) => K.props[q[0]](ctx, P, x - w / 2 + (w * (i + 0.6)) / (it.length + 0.2), y + 0.5, q[1], q[2] || {}));
};
/** pierced metal lamp hanging on a cord. (x, y) = where the cord meets the lamp; the cord goes up out of the picture. o: {color, cord, t, on (0..1; default a weak light by day, full in the evening)} */
K.hangLamp = function (ctx, P, x, y, s = 1, o = {}) {
  const col = o.color || '#B9783A', on = o.on == null ? 0.45 + 0.55 * G.T.lamp : o.on, t = o.t || 0, f = 0.9 + 0.1 * K.flicker(t, 5); ctx.save(); ctx.translate(x, y - (o.cord || 1400)); ctx.rotate(K.sway(t, 5.2, 0.004)); ctx.translate(0, o.cord || 1400); ctx.scale(s, s);
  ctx.fillStyle = '#6B3F26'; ctx.fillRect(-0.9, -(o.cord || 1400) / s, 1.8, (o.cord || 1400) / s); if (on > 0.02) K.emissive(() => P.blob(ctx, 0, 34, 130, 110, '#FFCF7A', 0.34 * on * f));
  P.fill(ctx, K.spline([[-4, 0], [4, 0], [7, 5], [22, 15], [27, 30], [20, 48], [8, 55], [-8, 55], [-20, 48], [-27, 30], [-22, 15], [-7, 5]], true, 0.8), col, { mottle: 0.5, inner: (c) => { P.wash(c, 0, 0, 28, 0, K.dark(col, 0.5), 0, 0.7); K.sponge(c, P, -10, 26, 9, 14, '#F0C27A', 0.7, { seed: 2 }); } });
  const p = new Path2D(); for (let j = 0; j < 3; j++) for (let i = -3; i <= 3; i++) { const Y = 20 + j * 12, W = 25 * Math.sqrt(1 - ((Y - 30) / 30) ** 2), u = (i + (j % 2) * 0.5) / 3.7; if (Math.abs(u) > 0.92) continue; const X = W * Math.sin(u * 1.45), k = Math.cos(u * 1.3); p.moveTo(X, Y - 4); p.lineTo(X + 2.6 * k, Y); p.lineTo(X, Y + 4); p.lineTo(X - 2.6 * k, Y); p.closePath(); }
  ctx.fillStyle = '#7A4526'; ctx.fill(p); if (on > 0.02) K.emissive(() => { ctx.save(); ctx.globalAlpha *= Math.min(1, on * 1.2) * f; ctx.fillStyle = '#FFE7A0'; ctx.fill(p); ctx.restore(); });
  P.fill(ctx, K.capsule(new Path2D(), -20, 15.4, 1.6, 20, 15.4, 1.6), K.light(col, 0.3), { mottle: 0.3 }); ctx.fillStyle = K.dark(col, 0.4); ctx.beginPath(); ctx.arc(0, 57, 3, 0, 6.3); ctx.fill(); ctx.restore();
};
/** ceiling with round beams seen from below. y = its lower edge at the back wall; beams run toward the viewer. o: {color, n, vx, horizon} */
K.ceiling = function (ctx, P, y, o = {}) {
  const E = 9000, vx = o.vx == null ? 960 : o.vx, hz = o.horizon || 540, p = new Path2D(); p.rect(-E, -E, 2 * E, E + y);
  P.fill(ctx, p, o.color || '#D79B5C', { grad: { x0: 0, y0: y, x1: 0, y1: y - 420, c: '#8E5534' }, mottle: 0.5, inner: (c) => { P.wash(c, 0, y - 30, 0, y, '#6B3A22', 0, 0.55); } });
  const n = o.n || 9, a = new Path2D(), b = new Path2D(); for (let i = -n; i <= n; i++) { const X = vx + (i + 0.5) * (o.gap || 190), W = 13, k = (y - 1500 - hz) / (y - hz), at = (d, m) => [vx + (X + d - vx) * m, hz + (y - hz) * m]; a.addPath(K.roundPoly([at(-W, 1), at(W, 1), at(W, k), at(-W, k)], 1)); b.addPath(K.roundPoly([at(-W, 1), at(-W * 0.2, 1), at(-W * 0.2, k), at(-W, k)], 1)); }
  P.fill(ctx, a, '#8E5534', { mottle: 0.5, inner: (c) => { c.fillStyle = K.rgba('#C48A56', 0.75); c.fill(b); } });
};
