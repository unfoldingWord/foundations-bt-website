// tea.js — terraced tea fields: rows of rounded bushes that follow a slope.
import { K, PAL } from './palette.js';

const TEA = ['#4FA548', '#2A7446', '#A4D65A', '#1F6542'];
/**
 * K.teaRow(ctx, P, yAt, h, o): one long clipped hedge with an uneven top, soft merged crowns and a gap here and there. yAt(x) = its foot line (or a ridge list); h = height of the bushes.
 * Endless in x unless x0 / x1 are given. o: {x0, x1, colors: [base, shade, light, dark], seed, shadow (true), gaps (0..1 chance, .5), t (leaves stir), detail (true)}
 */
K.teaRow = function (ctx, P, yAt, h, o = {}) {
  if (Array.isArray(yAt)) { const rg = yAt; yAt = (x) => K.ridgeY(rg, x); }
  const v = K.viewOf(ctx, P), [col, shade, light, dark] = o.colors || TEA, sd = (o.seed || 1) % 9973, px = h * v.k, A = Math.max(o.x0 == null ? -1e9 : o.x0, v.x0 - h * 2), B = Math.min(o.x1 == null ? 1e9 : o.x1, v.x1 + h * 2);
  if (B - A < h * 0.5 || px < 1.2) return;
  const st = Math.max(h * 0.2, 5 / v.k), cell = h * 10, gaps = [];
  for (let i = Math.floor(A / cell) - 1; i <= B / cell + 1; i++) if (K.hash(i, 1, sd) < (o.gaps == null ? 0.5 : o.gaps)) gaps.push([(i + K.hash(i, 2, sd)) * cell, h * (0.14 + 0.3 * K.hash(i, 3, sd))]);
  const ends = gaps.map((g) => g); if (o.x0 != null) ends.push([o.x0 - 1e5, 1e5]); if (o.x1 != null) ends.push([o.x1 + 1e5, 1e5]);
  const top = (x) => { let e = 9; for (const [g, w] of ends) e = Math.min(e, (Math.abs(x - g) - w) / (h * 0.95)); if (e <= 0) return 0; const q = e < 1 ? Math.sqrt(1 - (1 - e) * (1 - e)) : 1; return h * q * (0.64 + 0.38 * Math.pow(K.noise1(x / (h * 0.95), sd), 0.8) + 0.16 * (K.noise1(x / (h * 0.34), sd + 1) - 0.4)); };
  const runs = []; let run = null;
  const xs = []; for (let i = Math.floor(A / st); i <= B / st + 1; i++) xs.push(K.clamp(i * st, A, B));
  for (const [g, w] of ends) for (const d of [-1, 1]) for (const u of [0.001, 0.012, 0.04, 0.09, 0.17, 0.3]) { const x = g + d * (w + u * h * 0.95); if (x > A && x < B) xs.push(x); }   // round ends
  xs.sort((a, b) => a - b);
  for (const x of xs) { const t = top(x); if (t > 0) { if (!run) runs.push((run = [])); run.push([x, yAt(x), t]); } else run = null; }
  const band = (f, g) => { const p = new Path2D(); for (const R of runs) { if (R.length < 2) continue; p.moveTo(R[0][0], R[0][1] - f(R[0])); for (const q of R) p.lineTo(q[0], q[1] - f(q)); for (let i = R.length - 1; i >= 0; i--) p.lineTo(R[i][0], R[i][1] - g(R[i])); p.closePath(); } return p; };
  const n1 = (q, k, s) => K.noise1(q[0] / (h * k), sd + s);
  if (o.shadow !== false) { ctx.fillStyle = K.rgba('#1C5E3C', 0.5); ctx.fill(band((q) => q[2] * 0.3, (q) => -h * (0.08 + 0.1 * n1(q, 0.8, 2)) * Math.min(1, (q[2] / h) * 2))); }
  P.fill(ctx, band((q) => q[2], (q) => -h * 0.04 * n1(q, 0.5, 3)), col, { mottle: 0.5, streak: 0.1, grain: 1.1, inner: (c) => {
    c.fillStyle = K.rgba(shade, 0.62); c.fill(band((q) => q[2] * (0.2 + 0.42 * n1(q, 0.7, 4)), () => -h));
    c.fillStyle = K.rgba(light, px > 26 ? 0.45 : 0.62); c.fill(band((q) => q[2] + 4, (q) => q[2] * (0.6 + 0.32 * n1(q, 0.62, 5))));     // light along the plucked top
    if (px > 16) {
      const near = K.smooth(16, 40, px), cr = new Path2D();
      K.cells(v, h * 1.1, sd + 7, (r, x0) => {               // each bush: a dab of light on its crown, a soft crease beside it
        const x = x0 + r() * h, t = top(x), y = yAt(x); if (t < h * 0.4) return;
        K.sponge(c, P, x, y - t * 0.84, h * r.range(0.5, 0.85), h * r.range(0.14, 0.22), light, 0.7 * near, { seed: r.int(0, 9), kind: r() < 0.4 ? 'dry' : 'sponge' });
        K.sponge(c, P, x + h * 0.4, y - t * 0.24, h * r.range(0.4, 0.7), h * 0.26, r() < 0.5 ? shade : dark, 0.5 * near, { seed: r.int(0, 9) });
        if (r() < 0.75) { const X = x + h * r.range(0.3, 0.6), T = top(X); cr.addPath(K.taper([[X, yAt(X) - T * r.range(0.72, 0.9)], [X + h * 0.05, yAt(X) - T * 0.45], [X - h * 0.02, yAt(X)]], h * 0.05, 0.6)); }
      });
      c.fillStyle = K.rgba(dark, 0.42 * near); c.fill(cr);
    }
    if (px > 20 && o.detail !== false) {                    // leaves, more of them the nearer we are
      const lf = new Path2D(), ld = new Path2D(), m = Math.round(K.lerp(12, 46, K.smooth(45, 130, px)));
      K.cells(v, h * 1.2, sd + 11, (r, x0) => { for (let i = 0; i < m; i++) { const x = x0 + r() * h * 1.2, t = top(x), u = r.range(0.06, 0.97), a = r.range(-2.8, -0.35), L = h * r.range(0.07, 0.13), Y = yAt(x) - t * u; if (t < h * 0.2) continue; (r() < 0.35 + 0.5 * u ? lf : ld).addPath(K.taper([[x, Y], [x + Math.cos(a) * L * 0.5 + L * 0.08, Y + Math.sin(a) * L * 0.5], [x + Math.cos(a) * L, Y + Math.sin(a) * L]], L * 0.42, 0.7)); } });
      c.save(); c.globalAlpha *= K.smooth(20, 50, px); c.fillStyle = K.rgba(light, 0.7); c.fill(lf); c.fillStyle = K.rgba(dark, 0.5); c.fill(ld); c.restore();
    }
  } });
  if (px > 24 && o.detail !== false) {                      // young shoots on top
    const s = new Path2D(); K.cells(v, h * 0.32, sd + 13, (r, x0) => { const X = x0 + r() * h * 0.3, t = top(X); if (t < h * 0.5 || r() < 0.3) return; const Y = yAt(X) - t + h * 0.03, L = h * r.range(0.06, 0.14), sw = K.sway(o.t || 0, 2.7, L * 0.1, X / 300); for (const d of [-0.5, 0.1, 0.6]) s.addPath(K.taper([[X, Y], [X + d * L * 0.4 + sw * 0.5, Y - L * 0.55], [X + d * L * 0.8 + sw, Y - L]], L * 0.24, 0.6)); });
    ctx.save(); ctx.globalAlpha *= K.smooth(24, 50, px) * 0.9; ctx.fillStyle = K.mix(light, '#D8EE7A', 0.35); ctx.fill(s); ctx.restore();
  }
};

/**
 * K.teaTerraces(ctx, P, ridge, o): a whole slope of tea. Draws the ground, then rows from far to near; endless in x.
 * o: {rows (12), first (distance of the first row under the ridge, 14), gap (distance between the first two rows, 22), grow (each gap is this much larger, 1.14),
 *     fill (bush height as a share of the gap, .82), path (every n-th gap is a sandy footpath, 4; 0 = none), down (true: more rows are added below, as far as the picture shows), gaps, color, color2, colors (see teaRow), wave (sideways wave of rows, 10), x0, x1, seed, t}
 * Returns K.teaRowsAt(ridge, o): [{y(x), h}], so people and more rows can be put between them.
 */
K.teaRowsAt = function (ridge, o = {}) {
  const n = o.rows || 12, out = []; let d = o.first == null ? 14 : o.first, g = o.gap || 22; const gr = o.grow || 1.14, wv = o.wave == null ? 10 : o.wave, sd = o.seed || 1;
  for (let i = 0; i < n; i++) { const D = d, G0 = g, amp = wv * (0.4 + (0.9 * i) / n), ph = K.hash(i >> 2, 3, sd) * 3; out.push({ i, y: (x) => K.ridgeY(ridge, x) + D + amp * Math.sin(x / 410 + ph + i * 0.13), h: G0 * (o.fill || 0.82), gap: G0 }); d += g; g *= gr; }
  return out;
};
K.teaTerraces = function (ctx, P, ridge, o = {}) {
  const rows = K.teaRowsAt(ridge, o), v = K.viewOf(ctx, P), every = o.path == null ? 4 : o.path, N = rows.length, foot = rows[N - 1].y(ridge[ridge.length >> 1][0]) - ridge[ridge.length >> 1][1] + rows[N - 1].gap;
  const all = o.down === false ? rows : K.teaRowsAt(ridge, { ...o, rows: Math.min(N + 14, 40) }), A = o.color || '#B9DF62', B = o.color2 || '#4C9A47', C = o.colors || TEA;   // rows run on below the last one until the picture ends
  K.ground(ctx, P, ridge, 0, A, { color2: B, depth: foot * 0.9, brush: 0.6 });
  const mid = (v.x0 + v.x1) / 2;
  all.forEach((q, i) => {
    if (i >= N && q.y(mid) - q.h > v.y1 + 40) return;
    const st = Math.max(24, (v.x1 - v.x0) / 60), xs = []; for (let x = Math.floor(v.x0 / st) * st - st; x <= v.x1 + st * 2; x += st) xs.push(x);
    const band = (a, b, c, al) => { const p = new Path2D(), w = (x, k) => (K.noise1(x / (q.gap * 2.4), i * 9 + k) - 0.5) * q.gap * 0.22; xs.forEach((x, j) => p[j ? 'lineTo' : 'moveTo'](x, q.y(x) + a + w(x, 1))); for (let j = xs.length - 1; j >= 0; j--) p.lineTo(xs[j], q.y(xs[j]) + b + w(xs[j], 2)); p.closePath(); if (al >= 1) P.fill(ctx, p, c, { mottle: 0.5, mottlePx: 3 }); else { ctx.fillStyle = K.rgba(c, al); ctx.fill(p); } };
    if (every && q.i % every === every - 1) band(q.gap * 0.1, q.gap * 0.46, K.mix('#EFE0A8', '#B9A870', K.clamp(i / N) * 0.6), 1);  // footpath
    else if (q.gap * v.k > 14) band(-q.gap * 0.05, q.gap * 0.16, '#A9824E', 0.45);                                                   // earth at the terrace edge
    const u = K.clamp(i / (N * 1.15)), hz = 0.5 * (1 - K.smooth(6, 26, q.h * v.k));                                                 // the whole slope goes from light at its crest to deep green at its foot; far rows melt into it
    const cs = [K.mix(K.mix(K.mix(C[0], C[2], 0.5), C[1], u * 0.95), A, hz), K.mix(K.mix(C[1], C[0], 0.7 * (1 - u)), A, hz * 0.7), K.mix(C[2], C[0], u * 0.75), K.mix(C[3], C[1], 0.6 * (1 - u))];
    K.teaRow(ctx, P, q.y, q.h, { colors: cs, seed: (o.seed || 1) * 31 + q.i, t: o.t, x0: o.x0, x1: o.x1, gaps: o.gaps });
  });
  return rows;
};
