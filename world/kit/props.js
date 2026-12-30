// props.js — small objects. Each: K.props.name(ctx, P, x, y, s, opts), drawn around (x,y) at scale s.
import { K, PAL } from './palette.js';
const stroke = (ctx, pts, color, w, alpha = 1) => { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= alpha; ctx.stroke(K.spline(pts, false)); ctx.restore(); };
const bars = (ctx, x, y, w, rows, gap, h, color, seed) => {
  const r = K.rng(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < rows; i++) {
    let cx = x; const end = x + w * (i === rows - 1 ? r.range(0.4, 0.75) : 1);
    while (cx < end - 1) {
      const bw = Math.min(end - cx, w * r.range(0.14, 0.36));
      const p = new Path2D(); p.roundRect(cx, y + i * gap, bw, h, h / 2); ctx.fill(p);
      cx += bw + h * 0.9;
    }
  }
};
K.textBars = bars;
K.props = {
  // open book, pages toward the viewer; (x,y) = bottom centre of the spine
  book(ctx, P, x, y, s = 1, o = {}) {
    const cover = o.color || '#2FA395', page = '#F7EBD2';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const cv = K.roundPoly([[-25, -19], [0, -15.5], [25, -19], [25.5, 3.2], [0, 6.6], [-25.5, 3.2]], 1.4);
    P.fill(ctx, cv, cover, { mottle: 0.35, grain: 1, inner: (c) => P.wash(c, 0, -5, 0, 7, K.dark(cover, 0.5), 0, 0.6) });
    const pg = new Path2D();
    pg.addPath(K.spline([[-23.5, -20.5], [-12, -22], [0, -17.5], [0, 3.4], [-12, 0.2], [-23.5, 1.2]], true, 0.6));
    pg.addPath(K.spline([[23.5, -20.5], [12, -22], [0, -17.5], [0, 3.4], [12, 0.2], [23.5, 1.2]], true, 0.6));
    P.fill(ctx, pg, page, {
      mottle: 0.3, grain: 0.9,
      inner: (c) => {
        P.wash(c, -7, 0, 0, 0, '#C9A36E', 0, 0.55); P.wash(c, 7, 0, 0, 0, '#C9A36E', 0, 0.55);
        c.save(); c.transform(1, 0.1, 0, 1, 0, 0); bars(c, -21, -16.5, 16.5, 5, 3.3, 1.3, K.rgba('#8A3A55', 0.8), 3); c.restore();
        c.save(); c.transform(1, -0.1, 0, 1, 0, 0); bars(c, 4.5, -16.5, 16.5, 5, 3.3, 1.3, K.rgba('#8A3A55', 0.8), 4); c.restore();
      },
    });
    stroke(ctx, [[0, -17.5], [0, 3.6]], '#B48B5E', 0.7, 0.8);
    ctx.restore();
  },
  // tablet in a plum case, screen toward the viewer; (x,y) = centre
  tablet(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#6E3A5E';
    ctx.save(); ctx.translate(x, y - (o.held ? 8 : 0)); ctx.scale(s, s); ctx.rotate(o.rot == null ? -0.08 : o.rot);
    const c1 = new Path2D(); c1.roundRect(-15, -20, 30, 40, 3.2);
    P.fill(ctx, c1, col, { mottle: 0.35, grain: 1, inner: (c) => P.wash(c, 0, 5, 0, 20, K.dark(col, 0.5), 0, 0.5) });
    const sc = new Path2D(); sc.roundRect(-12.2, -17, 24.4, 33.5, 1.6);
    P.fill(ctx, sc, '#EAF3E4', {
      mottle: 0.25, grain: 0.7,
      inner: (c) => {
        P.blob(c, -4, -9, 16, 12, '#FFFFFF', 0.6);
        bars(c, -9.5, -13.5, 19, 4, 3.4, 1.4, K.rgba('#23877E', 0.85), 11);
        bars(c, -9.5, 2.5, 19, 4, 3.4, 1.4, K.rgba('#8A3A55', 0.85), 12);
      },
    });
    ctx.restore();
  },
  // teal ceramic jug: round belly, narrow neck, flared lip with a spout to the left; (x,y) = bottom centre. o: {color, rot (radians, about its middle), flip}
  jug(ctx, P, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); if (o.rot) { ctx.translate(0, -20); ctx.rotate(o.rot); ctx.translate(0, 20); }
    jugShape(ctx, P, { ...o, ang: o.rot || 0 }); ctx.restore();
  },
  // tall teal cup; (x,y) = bottom centre (or held: centre)
  cup(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#23897E', dk = K.dark(col, 0.45), lt = K.light(col, 0.35);
    ctx.save(); ctx.translate(x, y + (o.held ? 6 : 0)); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(-6, -15.6); p.lineTo(-5.3, -1.6); p.quadraticCurveTo(-5.1, 0, -3.8, 0.2); p.lineTo(3.8, 0.2); p.quadraticCurveTo(5.1, 0, 5.3, -1.6); p.lineTo(6, -15.6); p.closePath();
    P.fill(ctx, p, col, { mottle: 0.4, grain: 1, inner: (c) => { P.wash(c, -1, 0, 6, 0, dk, 0, 0.7); P.blob(c, -3.4, -8, 3, 8, lt, 0.55); } });
    const m = new Path2D(); m.ellipse(0, -15.6, 6, 1.7, 0, 0, 6.3); ctx.fillStyle = lt; ctx.fill(m); ctx.fillStyle = K.mix(dk, '#0E4B47', 0.4); ctx.beginPath(); ctx.ellipse(0, -15.4, 5.1, 1.2, 0, 0, 6.3); ctx.fill();
    ctx.restore();
  },
  // clear cup with water in it; (x,y) = bottom centre. o.level 0..1, o.t (surface moves), o.stir 0..1 (more movement while water falls in)
  glass(ctx, P, x, y, s = 1, o = {}) {
    const lv = o.level == null ? 0.65 : o.level, t = o.t || 0, w = (h) => 5 + 1.5 * (h / 17), top = -1.2 - 14.2 * lv;
    ctx.save(); ctx.translate(x, y + (o.held ? 7 : 0)); ctx.scale(s, s);
    const body = (g) => { const p = new Path2D(); p.moveTo(-6.5 + g, -17); p.lineTo(-5.1 + g, -1.4 - g); p.quadraticCurveTo(-4.9 + g, 0 - g, -3.6, 0 - g); p.lineTo(3.6, 0 - g); p.quadraticCurveTo(4.9 - g, 0 - g, 5.1 - g, -1.4 - g); p.lineTo(6.5 - g, -17); p.closePath(); return p; };
    ctx.save(); ctx.globalAlpha *= 0.42; ctx.fillStyle = '#F4FBF6'; ctx.fill(body(0)); ctx.restore();
    if (lv > 0.01) {
      ctx.save(); ctx.clip(body(0.8)); const a = 0.35 + 0.9 * (o.stir || 0), q = [[-7, top + K.sway(t, 0.7, a, 0)], [-3, top + K.sway(t, 0.6, a, 0.3)], [1, top + K.sway(t, 0.8, a, 0.6)], [7, top + K.sway(t, 0.7, a, 0.8)]], p = new Path2D(); p.moveTo(-8, 3); K.splineTo(p, q); p.lineTo(8, 3); p.closePath();
      P.fill(ctx, p, '#6CCBE0', { mottle: 0.4, grain: 0.8, inner: (c) => { P.wash(c, 0, top, 0, 0, '#2E9FC2', 0, 0.55); c.fillStyle = K.rgba('#E3FAFB', 0.75); c.beginPath(); c.ellipse(0, top + 0.3, w(-top), 0.9, 0, 0, 6.3); c.fill(); if (o.stir) for (let i = 0; i < 6; i++) { const u = K.loop(t, 0.7, i / 6); c.fillStyle = K.rgba('#F2FFFF', 0.8 * (1 - u) * o.stir); c.beginPath(); c.arc((K.hash(i, 3, 1) - 0.5) * 7, K.lerp(top * 0.35, top, u), 0.55, 0, 6.3); c.fill(); } } });
      ctx.restore();
    }
    ctx.save(); ctx.strokeStyle = '#F8FFFA'; ctx.lineWidth = 0.7; ctx.globalAlpha *= 0.75; ctx.stroke(body(0.3)); ctx.beginPath(); ctx.ellipse(0, -17, 6.2, 1.5, 0, 0, 6.3); ctx.stroke(); ctx.restore();
    stroke(ctx, [[-4.4, -14.5], [-3.7, -4]], '#FFFFFF', 0.9, 0.6);
    ctx.restore();
  },
  /**
   * water poured from a jug into a clear cup. (x,y) = foot of the cup. o: {t, t0, t1 (start and end of the whole action, 5 s or more), color, clear (glass jug), flip (jug on the left), from, to (water level before and after)}
   * K.pourHand(x, y, s, o) gives where the hand holds the jug.
   */
  pour(ctx, P, x, y, s = 1, o = {}) {
    const q = K.pourState(o), f = o.flip ? -1 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
    const lip = [0.6 + 7 * (1 - q.tilt), -27 - 5 * (1 - q.tilt)], top = -1.2 - 14.2 * q.level;
    if (q.flow > 0.01) {                                   // the stream falls from the lip; it starts at the lip and ends from the lip
      const y0 = K.lerp(lip[1], top, q.tail), y1 = K.lerp(lip[1], top + 2.5, q.head), pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8, Y = K.lerp(y0, y1, u), v = (Y - lip[1]) / (top - lip[1] || 1); pts.push([lip[0] - 1.7 * Math.sin(Math.min(1, v) * 1.5) + K.sway(o.t, 0.45, 0.22 * v, -v), Y]); }
      P.fill(ctx, K.taper(pts, 2.9, 0.35, 1.5), '#6CCBE0', { mottle: 0.3, grain: 0.7, inner: (c) => stroke(c, pts.map((p) => [p[0] - 0.5, p[1]]), '#E9FCFC', 0.7, 0.85) });
    }
    K.props.glass(ctx, P, 0, 0, 1, { level: q.level, t: o.t, stir: q.flow * q.head });
    ctx.save(); const a = -1.12 * q.tilt, L = [-9.4, -41.6]; ctx.translate(lip[0], lip[1]); ctx.rotate(a); ctx.translate(-L[0], -L[1]); jugShape(ctx, P, { ...o, water: 1 - 0.5 * q.level, ang: a }); ctx.restore();
    ctx.restore();
  },
  // round plate or tray of food seen at a slant; (x,y) = bottom middle. o.food: 'bread' | 'berries' | 'fruit' | 'dates' | 'cakes' | null
  plate(ctx, P, x, y, s = 1, o = {}) {
    const food = o.food === undefined ? 'bread' : o.food, r = K.rng(o.seed || 5), rx = 25, ry = 7.6, col = o.color || '#6B3D2C';
    ctx.save(); ctx.translate(x, y - ry * s); ctx.scale(s, s);
    P.blob(ctx, 0, 3.4, rx * 1.16, ry * 0.95, '#33190F', 0.45);
    const p = new Path2D(); p.ellipse(0, 0.9, rx, ry, 0, 0, 6.3); ctx.fillStyle = K.dark(col, 0.4); ctx.fill(p);
    const q = new Path2D(); q.ellipse(0, 0, rx, ry, 0, 0, 6.3); P.fill(ctx, q, col, { mottle: 0.4, inner: (c) => { c.fillStyle = K.rgba('#3E2018', 0.45); c.beginPath(); c.ellipse(0, 0.5, rx * 0.86, ry * 0.8, 0, 0, 6.3); c.fill(); stroke(c, [[-24, 1.5], [-12, 5.6], [2, 6.9]], '#B57B5A', 0.8, 0.6); } });
    if (food === 'bread') for (let i = 0; i < 4; i++) { const e = new Path2D(); e.ellipse(r.range(-0.8, 0.8), -0.4 - i * 1.6, 19.5 - i * 0.3, 5.3, r.range(-0.02, 0.02), 0, 6.3); ctx.fillStyle = '#A9636B'; ctx.save(); ctx.translate(0, 0.9); ctx.fill(e); ctx.restore(); P.fill(ctx, e, i === 3 ? '#D79A9C' : '#C98A90', { mottle: 0.6, inner: (c) => { if (i < 3) return; K.sponge(c, P, -4, -6, 11, 3, '#F0C3B8', 0.7, { seed: 2 }); for (let k = 0; k < 7; k++) stroke(c, [[r.range(-14, 12), -5.3 + r.range(-3, 3)], [r.range(-14, 12), -5 + r.range(-3, 3)]], '#A9636B', 0.45, 0.4); } }); }
    else if (food) {
      const F = { berries: ['#C93A4E', '#E0596A', '#A82C42', 1.95, 46], fruit: ['#F3B93A', '#FFD868', '#DB9424', 3.3, 19], dates: ['#8A3F5C', '#A9597A', '#6B2C49', 2.6, 30], cakes: ['#E2AE74', '#F3CD98', '#BF8449', 4.2, 11] }[food], it = [];
      for (let i = 0; i < F[4]; i++) { const a = r() * 6.28, d = Math.sqrt(r()), hh = (1 - d) * 5.6; it.push([Math.cos(a) * d * 18, Math.sin(a) * d * 4.2, hh, r()]); }
      it.sort((m, n) => m[1] - n[1]).forEach(([a, b, hh, k]) => { const R = F[3] * (0.82 + 0.36 * k), Y = b - hh - R * 0.5, e = new Path2D(); e.ellipse(a, Y, R * 1.08, R * (food === 'fruit' ? 0.94 : 0.84), k * 2, 0, 6.3); P.fill(ctx, e, K.mix(F[0], F[2], k * 0.5), { mottle: 0.3, inner: (c) => { P.blob(c, a - R * 0.3, Y - R * 0.35, R * 0.8, R * 0.7, F[1], 0.95); P.wash(c, 0, Y, 0, Y + R, F[2], 0, 0.75); } }); });
    }
    ctx.restore();
  },
  // clay pot with a neck; (x,y) = bottom centre
  pot(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#C9774A', dk = K.dark(col, 0.4); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    P.fill(ctx, K.spline([[-7, 0], [-13, -7], [-14, -17], [-8, -26], [-6, -29], [-8.5, -32.5], [8.5, -32.5], [6, -29], [8, -26], [14, -17], [13, -7], [7, 0]], true, 0.8), col, { mottle: 0.5, inner: (c) => { P.wash(c, 2, 0, 14, 0, dk, 0, 0.6); K.sponge(c, P, -5, -17, 7, 9, K.light(col, 0.5), 0.7, { seed: 1 }); stroke(c, [[-15, -21], [0, -19.6], [15, -21]], '#F0D2A4', 1.1, 0.75); } });
    ctx.fillStyle = K.dark(col, 0.65); ctx.beginPath(); ctx.ellipse(0, -32.2, 6.6, 1.5, 0, 0, 6.3); ctx.fill(); ctx.restore();
  },
  // pot with leaves; (x,y) = bottom centre
  plantPot(ctx, P, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = K.rng(o.seed || 2), a = new Path2D(), b = new Path2D();
    for (let i = 0; i < 13; i++) { const u = (i / 12 - 0.5) * 2, L = 34 * r.range(0.65, 1) * (1 - 0.25 * Math.abs(u)), an = u * 1.05, q = K.quadPts([u * 5, -19], [u * 7 + Math.sin(an) * L * 0.4, -19 - L * 0.65], [u * 6 + Math.sin(an) * L, -19 - Math.cos(an) * L], 7); (i % 2 ? a : b).addPath(K.taper(q, 5.2, 0.8)); }
    P.fill(ctx, a, '#2F8048', { mottle: 0.4 }); P.fill(ctx, b, '#58A84A', { mottle: 0.4 });
    const col = o.color || '#C9774A'; P.fill(ctx, K.roundPoly([[-11, -20], [11, -20], [8, 0], [-8, 0]], 1.6), col, { mottle: 0.5, inner: (c) => { P.wash(c, 0, 0, 11, 0, K.dark(col, 0.4), 0, 0.55); c.fillStyle = K.rgba('#F0D2A4', 0.75); c.fillRect(-14, -12, 28, 1.6); } });
    P.fill(ctx, K.roundPoly([[-12.4, -22], [12.4, -22], [12, -17.4], [-12, -17.4]], 1.3), K.light(col, 0.18), { mottle: 0.4 }); ctx.restore();
  },
  // metal kettle; (x,y) = bottom centre. o.steam, o.t
  kettle(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#5F6E8C', dk = K.dark(col, 0.45), lt = K.light(col, 0.5); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.steam) K.smoke(ctx, P, -19, -27, 34, o.t || 0, { w: 5, alpha: 0.5, seed: 2 });
    stroke(ctx, [[-9.5, -24], [-9, -34], [0, -38], [9, -34], [9.5, -24]], '#7A4A38', 2.2);
    const p = new Path2D(); p.addPath(K.spline([[-9, 0], [-14.5, -6], [-13.5, -17], [-8, -23], [8, -23], [13.5, -17], [14.5, -6], [9, 0]], true, 0.85)); p.addPath(K.spline([[-12, -9], [-17, -14], [-21, -23.5], [-17.6, -24.6], [-14, -17], [-10, -15]], true, 0.7));
    P.fill(ctx, p, col, { mottle: 0.5, inner: (c) => { P.wash(c, 2, 0, 15, 0, dk, 0, 0.7); K.sponge(c, P, -5, -13, 6, 8, lt, 0.8, { seed: 1 }); P.wash(c, 0, -5, 0, 0, '#2E2A3C', 0, 0.6); } });
    P.fill(ctx, K.spline([[-8, -22.6], [-5, -25.4], [5, -25.4], [8, -22.6]], true, 0.7), lt, { mottle: 0.4 }); ctx.fillStyle = '#7A4A38'; ctx.beginPath(); ctx.arc(0, -26.8, 1.9, 0, 6.3); ctx.fill(); ctx.restore();
  },
  // low wooden bench or stool; (x,y) = bottom middle. o: {w (70), h (16), color, cloth}
  bench(ctx, P, x, y, s = 1, o = {}) {
    const w = o.w || 70, h = o.h || 16, col = o.color || '#9A6240'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P.blob(ctx, 0, 0, w * 0.58, 4, '#1F4A34', 0.4);
    for (const d of [-1, 1]) P.fill(ctx, K.roundPoly([[d * w * 0.4 - 2.4, -h + 1], [d * w * 0.4 + 2.4, -h + 1], [d * w * 0.43 + 2, 0], [d * w * 0.43 - 2, 0]], 0.7), K.dark(col, 0.3), { mottle: 0.4 });
    P.fill(ctx, K.roundPoly([[-w / 2, -h - 3.6], [w / 2, -h - 3.6], [w / 2, -h + 1], [-w / 2, -h + 1]], 1.4), col, { mottle: 0.4, streak: 0.5, inner: (c) => { c.fillStyle = K.rgba('#D79C6C', 0.75); c.fillRect(-w, -h - 4, w * 2, 1.6); } });
    if (o.cloth) P.fill(ctx, K.roundPoly([[-w * 0.3, -h - 4], [w * 0.3, -h - 4], [w * 0.32, -h + 6], [-w * 0.32, -h + 6]], 1), o.cloth, { mottle: 0.4, inner: (c) => { c.fillStyle = K.rgba('#FBEBCB', 0.8); c.fillRect(-w, -h + 3, w * 2, 1.2); } });
    ctx.restore();
  },
  // woven basket; (x,y) = bottom centre. o.fill: 'tea' | 'bread' | 'fruit' | null, o.handle
  basket(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#CF9350', dk = '#8F5A2E', r = K.rng(o.seed || 3); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.handle) stroke(ctx, [[-15, -19], [-12, -36], [0, -42], [12, -36], [15, -19]], K.mix(col, dk, 0.5), 2.4);
    if (o.fill) { const c0 = { tea: '#4F9F48', bread: '#E2AE74', fruit: '#F3B93A' }[o.fill], p = new Path2D(); for (let i = 0; i < 15; i++) { const u = i / 14 - 0.5; p.addPath(K.blob(u * 28, -20 - 7.5 * (1 - 4 * u * u) * r.range(0.6, 1.05), 4.4, 3.4, 7, 0.14, i + 3)); } P.fill(ctx, p, c0, { mottle: 0.5, inner: (c) => { for (let i = 0; i < 34; i++) { const X = r.range(-15, 15), Y = r.range(-29, -20), a = r.range(-2.4, -0.7), cc = i % 3 ? (i % 2 ? K.light(c0, 0.45) : K.dark(c0, 0.35)) : K.light(c0, 0.2); c.fillStyle = K.rgba(cc, 0.9); if (o.fill === 'tea') c.fill(K.taper([[X, Y], [X + Math.cos(a) * 2, Y + Math.sin(a) * 1.8], [X + Math.cos(a) * 4.4, Y + Math.sin(a) * 3.4]], 2.1, 0.7)); else P.blob(c, X, Y, 3, 2.7, cc, 0.9); } } }); }
    P.fill(ctx, K.spline([[-16, -20], [16, -20], [14.6, -9], [10, 0], [-10, 0], [-14.6, -9]], true, 0.5), col, { mottle: 0.5, inner: (c) => {
      const a = new Path2D(), b = new Path2D(); for (let j = 0; j < 6; j++) for (let i = -5; i < 6; i++) (((i + j) & 1) ? a : b).roundRect(i * 3.4, -20 + j * 3.4, 3.1, 3, 0.9); c.fillStyle = K.rgba(dk, 0.42); c.fill(a); c.fillStyle = K.rgba('#F0C384', 0.5); c.fill(b); P.wash(c, 2, 0, 16, 0, dk, 0, 0.6);
    } });
    P.fill(ctx, K.capsule(new Path2D(), -15.6, -20, 1.9, 15.6, -20, 1.9), K.light(col, 0.15), { mottle: 0.4 }); ctx.restore();
  },
  // flat round tray of drying tea leaves; (x,y) = bottom middle. o.dry 0 (fresh green) .. 1 (dark)
  tray(ctx, P, x, y, s = 1, o = {}) {
    const r = K.rng(o.seed || 4), rx = 32, ry = 8.4, g = K.mix('#6FAE48', '#5A5A3A', o.dry == null ? 0.35 : o.dry); ctx.save(); ctx.translate(x, y - ry * s); ctx.scale(s, s); P.blob(ctx, 0, 4, rx * 1.1, ry, '#1F4A34', 0.42);
    const e = (a, b, dy) => { const p = new Path2D(); p.ellipse(0, dy, a, b, 0, 0, 6.3); return p; }; ctx.fillStyle = '#9A6234'; ctx.fill(e(rx, ry, 1.6)); P.fill(ctx, e(rx, ry, 0), '#D9A25E', { mottle: 0.5 });
    P.fill(ctx, e(rx * 0.88, ry * 0.8, 0.3), g, { mottle: 0.6, inner: (c) => { for (let k = 0; k < 3; k++) { const p = new Path2D(); for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()), X = Math.cos(a) * d * rx * 0.86, Y = Math.sin(a) * d * ry * 0.74, q = r.range(-0.8, 0.8); p.addPath(K.taper([[X, Y], [X + Math.cos(q) * 1.6, Y + Math.sin(q) * 0.5 - 0.3], [X + Math.cos(q) * 3.4, Y + Math.sin(q)]], 1.15, 0.7)); } c.fillStyle = K.rgba([K.light(g, 0.4), K.dark(g, 0.45), '#A5CF62'][k], 0.85); c.fill(p); } } }); ctx.restore();
  },
  // drum with a laced skin body, as in episode 7; (x,y) = bottom centre; about 46 tall. o: {color, rot, held}
  drum(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#B4738A', dk = '#6B3A4E'; ctx.save(); ctx.translate(x, y + (o.held ? 22 * s : 0)); ctx.scale(s, s); if (o.rot) { ctx.translate(0, -23); ctx.rotate(o.rot); ctx.translate(0, 23); }
    P.fill(ctx, K.spline([[-15.5, -40], [15.5, -40], [17, -26], [14, -8], [11.5, 0], [-11.5, 0], [-14, -8], [-17, -26]], true, 0.6), col, { mottle: 0.6, inner: (c) => {
      P.wash(c, 2, 0, 17, 0, dk, 0, 0.6); K.sponge(c, P, -6, -24, 9, 14, '#D79AAC', 0.6, { seed: 3 }); const n = 5; c.lineJoin = 'round';
      for (let i = 0; i <= n; i++) { const u = (i / n - 0.5) * 2; stroke(c, [[u * 17, -39], [u * 16 + 2.6, -29], [u * 15, -20], [u * 13 - 2.2, -9], [u * 12, 0]], dk, 1, 0.85); stroke(c, [[u * 17 + 5.5, -39], [u * 16 + 2.9, -29], [u * 15 + 3.6, -20], [u * 13 + 2.6, -9], [u * 12 + 4, 0]], dk, 1, 0.85); }
    } });
    P.fill(ctx, K.capsule(new Path2D(), -11.4, -1, 1.9, 11.4, -1, 1.9), dk, { mottle: 0.4 });
    const h = new Path2D(); h.ellipse(0, -40.5, 16.6, 5, 0, 0, 6.3); ctx.fillStyle = dk; ctx.save(); ctx.translate(0, 1.6); ctx.fill(h); ctx.restore(); P.fill(ctx, h, '#EBD6BC', { mottle: 0.5, inner: (c) => { K.sponge(c, P, 2, -40, 9, 3, '#C9A58A', 0.6, { seed: 2 }); } }); ctx.restore();
  },
  // closed cream book (the finished Gospel), lying or standing. (x,y) = bottom centre. o: {flat: lying seen from the side-top, color, band}
  closedBook(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#F6E7C4', band = o.band || '#C24A72'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.flat) { P.fill(ctx, K.roundPoly([[-18, -5.6], [18, -5.6], [18.6, 0], [-18.6, 0]], 1), '#FFF8E4', { mottle: 0.3, inner: (c) => { for (let i = 0; i < 3; i++) { c.fillStyle = K.rgba('#CDB283', 0.7); c.fillRect(-20, -4.6 + i * 1.5, 40, 0.5); } } }); P.fill(ctx, K.roundPoly([[-15, -11], [15, -11], [19, -5], [-19, -5]], 1.2), col, { mottle: 0.4, inner: (c) => { c.fillStyle = band; c.fill(K.roundPoly([[-11.4, -11.4], [-8.6, -11.4], [-11.2, -4.6], [-14.6, -4.6]], 0.2)); K.sponge(c, P, 3, -8, 9, 2.6, '#FFFFFF', 0.7, { seed: 1 }); } }); P.fill(ctx, K.roundPoly([[-19.2, -0.6], [19.2, -0.6], [19.2, 1], [-19.2, 1]], 0.6), K.dark(col, 0.25), { mottle: 0.3 }); }
    else { P.fill(ctx, K.roundPoly([[-11.5, -31], [13, -31], [13, 0], [-11.5, 0]], 1.4), K.dark(col, 0.22), { mottle: 0.3 }); P.fill(ctx, K.roundPoly([[-13, -31.6], [11.2, -31.6], [11.2, -0.4], [-13, -0.4]], 1.6), col, { mottle: 0.45, inner: (c) => { c.fillStyle = band; c.fillRect(-9.8, -33, 2.2, 35); K.sponge(c, P, 2, -20, 8, 9, '#FFFFFF', 0.6, { seed: 1 }); const q = new Path2D(); q.roundRect(-4.4, -25.6, 12.4, 18.6, 1.4); c.strokeStyle = K.rgba(band, 0.75); c.lineWidth = 0.8; c.stroke(q); K.star(c, 1.8, -16.4, 4.2, { n: 6, color: band, seed: 3 }); } }); }
    ctx.restore();
  },
  // the Gospel on a cloth-covered stand; (x,y) = bottom middle, about 62 tall. o: {cloth, cloth2, open, t}
  bookStand(ctx, P, x, y, s = 1, o = {}) {
    const col = o.cloth || '#8A3A55', st = o.cloth2 || '#F0D2A0', t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P.blob(ctx, 0, 0, 34, 5, '#14402E', 0.45);
    const sw = (k) => K.sway(t, 3.4, 0.5, k), p = new Path2D(); p.moveTo(-21, -40); p.lineTo(21, -40); p.bezierCurveTo(23, -26, 25 + sw(0), -12, 26 + sw(0), -1.4); for (let i = 0; i < 5; i++) { const a = 26 - i * 10.4, b = a - 10.4; p.quadraticCurveTo((a + b) / 2, i % 2 ? -3.4 : 2.4, b + sw(i * 0.2), -0.8); } p.bezierCurveTo(-25, -12, -23, -26, -21, -40); p.closePath();
    P.fill(ctx, p, col, { mottle: 0.5, streak: 0.3, rot: 1.5, inner: (c) => { for (const u of [-15, -5.5, 4.5, 14]) { c.fillStyle = K.rgba(K.dark(col, 0.5), 0.5); c.fill(K.taper([[u * 0.9, -38], [u, -18], [u * 1.24, 0]], 4, 0.5)); } P.wash(c, 0, -40, 0, -30, K.light(col, 0.4), 0.4, 0); K.wavy(c, [[-28, -9], [28, -9]], 1.8, 8, st, 1.3, 0.95); c.fillStyle = K.rgba(st, 0.9); c.fillRect(-30, -5.6, 60, 1); c.fillRect(-30, -13.4, 60, 0.8); } });
    P.fill(ctx, K.roundPoly([[-19, -45], [19, -45], [23, -38.6], [-23, -38.6]], 1.4), K.light(col, 0.18), { mottle: 0.4 });
    if (o.open) K.props.book(ctx, P, 0, -43.4, 0.85, { color: '#D9BE8C' }); else { P.fill(ctx, K.roundPoly([[-13, -43], [13, -43], [9, -51], [-9, -51]], 1), '#8B5A44', { mottle: 0.4 }); K.props.closedBook(ctx, P, 0, -44.4, 0.92, o); }
    ctx.restore();
  },
  // phone in a plum case, screen toward the viewer (o.back: the back of it); (x,y) = centre
  phone(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#6E3A5E'; ctx.save(); ctx.translate(x, y - (o.held ? 4 : 0)); ctx.scale(s, s); ctx.rotate(o.rot || 0); const q = (g) => { const p = new Path2D(); p.roundRect(-6 + g, -11.5 + g, 12 - 2 * g, 23 - 2 * g, 2.2 - g * 0.5); return p; };
    P.fill(ctx, q(0), col, { mottle: 0.4 }); if (o.back) { ctx.fillStyle = K.light(col, 0.5); ctx.beginPath(); ctx.arc(-2.6, -8, 1.3, 0, 6.3); ctx.fill(); } else P.fill(ctx, q(1.2), '#EAF3E4', { mottle: 0.2, grain: 0.7, inner: (c) => { bars(c, -3.6, -7.6, 7.2, 3, 2.2, 1, K.rgba('#23877E', 0.9), 5); bars(c, -3.6, 0.6, 7.2, 3, 2.2, 1, K.rgba('#8A3A55', 0.9), 6); } }); ctx.restore();
  },
  // laptop; (x,y) = bottom middle. Screen toward the viewer, or o.back: its plum lid with a ring, as in episode 4
  laptop(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#5A2F50', pk = '#D77A97'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const L = K.roundPoly([[-21, -29], [21, -29], [22.5, -1.5], [-22.5, -1.5]], 1.6);
    if (o.back) { P.fill(ctx, K.roundPoly([[-20, -30], [23, -30], [24, 0], [-22, 0]], 1.6), pk, { mottle: 0.3 }); P.fill(ctx, L, col, { mottle: 0.5, inner: (c) => { K.sponge(c, P, -6, -20, 12, 7, '#8A5278', 0.6, { seed: 1, rot: -0.6 }); c.strokeStyle = '#D9C6D6'; c.lineWidth = 1.1; c.beginPath(); c.arc(0, -15, 3.4, 0, 6.3); c.stroke(); } }); }
    else { P.fill(ctx, L, col, { mottle: 0.4 }); P.fill(ctx, K.roundPoly([[-19, -27], [19, -27], [20.2, -4], [-20.2, -4]], 0.8), '#EAF3E4', { mottle: 0.25, inner: (c) => { bars(c, -16.5, -23.6, 14, 5, 3.4, 1.4, K.rgba('#23877E', 0.9), 21); bars(c, 2.6, -23.6, 14, 5, 3.4, 1.4, K.rgba('#8A3A55', 0.9), 22); } }); P.fill(ctx, K.roundPoly([[-22.5, -1.6], [22.5, -1.6], [27, 5], [-27, 5]], 1), K.light(col, 0.2), { mottle: 0.4, inner: (c) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { c.fillStyle = K.rgba('#3E2140', 0.75); c.fillRect(-18 + i * 3.05 - j * 0.35, -0.7 + j * 1.3, 2.4, 0.9); } } }); P.fill(ctx, K.roundPoly([[-27, 4.6], [27, 4.6], [26.6, 6.2], [-26.6, 6.2]], 0.7), pk, { mottle: 0.3 }); }
    ctx.restore();
  },
  // spiral notebook; (x,y) = centre. o.open shows the page with rows of bars (default true); o.pen
  notebook(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#5A2F50', open = o.open !== false; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); const p = new Path2D(); p.roundRect(-12, -16, 24, 32, 1.6); P.fill(ctx, p, col, { mottle: 0.4 });
    if (open) { const q = new Path2D(); q.roundRect(-10.4, -15, 21, 30, 0.8); P.fill(ctx, q, '#F8EED6', { mottle: 0.3, inner: (c) => { bars(c, -6.6, -11.6, 15, 6, 4, 1.5, K.rgba('#8A3A55', 0.85), o.seed || 7); } }); } else ctx.fillStyle = K.rgba('#B98AA8', 0.8), ctx.fillRect(-5, -10, 12, 2);
    for (let i = 0; i < 9; i++) stroke(ctx, [[-13.6, -13 + i * 3.25], [-11.4, -13.8 + i * 3.25], [-9.8, -12.6 + i * 3.25]], '#C98AA0', 0.8); if (o.pen !== false && open) { ctx.save(); ctx.translate(6, 7); ctx.rotate(0.7); P.fill(ctx, K.roundPoly([[-1.1, -13], [1.1, -13], [1.1, 1], [0, 4], [-1.1, 1]], 0.4), '#A8486A', { mottle: 0.3 }); ctx.restore(); } ctx.restore();
  },
  // loose sheet of paper lying on a table; (x,y) = middle
  paper(ctx, P, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.transform(1, 0, o.skew == null ? -0.5 : o.skew, 0.42, 0, 0); ctx.rotate(o.rot || 0); const p = new Path2D(); p.roundRect(-13, -17, 26, 34, 0.6); P.fill(ctx, p, '#FBF2DC', { mottle: 0.3, inner: (c) => bars(c, -9.5, -12, 19, 6, 4.2, 1.8, K.rgba(o.ink || '#8A3A55', 0.8), o.seed || 3) }); ctx.restore();
  },
  /** sheep (or o.goat). (x,y) = ground middle; about 26 tall. o: {color, face, dir, graze (0..1), t, seed} */
  sheep(ctx, P, x, y, s = 1, o = {}) {
    const g = o.goat, col = o.color || (g ? '#7A3A48' : '#F4E6CC'), fc = o.face || (g ? col : '#5E3A4A'), t = o.t || 0, ph = K.hash(o.seed || 1, 2, 4), gz = o.graze == null ? (ph < 0.6 ? 1 : 0) : o.graze, nod = gz * (0.85 + K.sway(t, 1.9, 0.08, ph)) + (1 - gz) * K.sway(t, 4.5, 0.05, ph);
    ctx.save(); ctx.translate(x, y); ctx.scale((o.dir || 1) * s, s); P.blob(ctx, 0, 0, 18, 2.6, '#1C5A3A', 0.42); ctx.fillStyle = K.dark(fc, 0.25); if (g) { for (const [a, far] of [[-7.6, 1], [6, 1], [-10.4, 0], [9, 0]]) { ctx.fillStyle = K.dark(fc, far ? 0.42 : 0.22); const b = a < 0 ? -1.3 : 0.5; ctx.fill(K.spline([[a - 2.3, -11], [a + 2.4, -11], [a + 1.3 + b * 0.4, -5.6], [a + 0.75 + b, -1.2], [a + 1.5 + b, 0], [a - 0.7 + b, 0], [a - 0.75 + b * 0.8, -4.6]], true, 0.7)); } } else for (const a of [-9, -5.6, 5.4, 8.6]) ctx.fill(K.roundPoly([[a - 1.2, -9], [a + 1.2, -9], [a + 0.8, 0], [a - 0.9, 0]], 0.5));
    P.fill(ctx, g ? K.spline([[-12.4, -8.8], [-13.6, -13.4], [-15.4, -17.4], [-12.2, -16], [-5, -16.4], [3, -18], [8.4, -20.6], [12.8, -21], [13.4, -15], [11, -9.4], [3, -7.8], [-5, -8.4]], true, 0.85) : K.spline(Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 6.283, k = i % 2 ? 1.06 : 0.93; return [Math.cos(a) * 13.4 * k, -13.4 + Math.sin(a) * 7.8 * k]; }), true, 1), col, { mottle: 0.45, inner: (c) => { P.wash(c, 0, -13, 0, -5, K.dark(col, 0.3), 0, 0.65); if (!g) for (let i = 0; i < 6; i++) stroke(c, K.quadPts([-9 + i * 3.4, -14 - (i % 3)], [-7.4 + i * 3.4, -16.6 - (i % 3)], [-6 + i * 3.4, -14 - (i % 3)], 4), '#D9BE9C', 0.7, 0.8); } });
    ctx.save(); ctx.translate(11, -17); ctx.rotate(1.05 * nod); P.fill(ctx, K.spline([[-3.4, 2], [-2.6, -3], [1.4, -5], [5, -3.4], [9, -0.4], [8.6, 1.8], [3.6, 2.4], [0, 4.6]], true, 0.85), fc, { mottle: 0.3 }); ctx.fillStyle = fc; ctx.fill(K.taper([[0.6, -3.4], [-2.4, -3.8], [-4.4, -1.6]], 2.4, 0.6)); if (g) { for (const [d, c] of [[1.5, 0.45], [0, 0]]) { ctx.fillStyle = K.mix('#E8CFA8', '#6B4A44', c); ctx.fill(K.taper([[1 + d, -3.8], [0.6 + d, -7.2], [-1.6 + d, -10], [-5 + d, -11]], 1.9, 0.1, 1.5)); } ctx.fillStyle = K.dark(fc, 0.25); ctx.fill(K.taper([[5.6, 1.6], [5.4, 4.2], [4.4, 6.4]], 1.8, 0.1, 1.4)); } else P.fill(ctx, K.blob(0.4, -4.6, 3.6, 2.3, 8, 0.12, 4), col, { mottle: 0.3 }); ctx.fillStyle = '#FFF8E4'; ctx.beginPath(); ctx.arc(3.6, -1.7, 0.6, 0, 6.3); ctx.fill(); ctx.restore(); ctx.restore();
  },
  /** small red pick-up, side view, driving to the right. (x,y) = ground middle, about 58 long. o: {color, dir, t (wheels bounce, dust), dust} */
  car(ctx, P, x, y, s = 1, o = {}) {
    const col = o.color || '#C5405A', dk = K.dark(col, 0.4), t = o.t || 0, b = K.sway(t, 0.42, 0.35); ctx.save(); ctx.translate(x, y); ctx.scale((o.dir || 1) * s, s);
    if (o.dust !== false) for (let i = 0; i < 6; i++) { const u = K.loop(t, 1.1, i / 6); ctx.fillStyle = K.rgba('#F6F3E2', 0.75 * (1 - u) * K.smooth(0, 0.15, u)); ctx.fill(K.blob(-31 - u * 17, -3 - u * 6 - (i % 2) * 2, 2.4 + u * 4.6, 2 + u * 3.6, 8, 0.16, i + 4)); }
    P.blob(ctx, 0, 0, 32, 2.6, '#1C5A3A', 0.45); ctx.save(); ctx.translate(0, b);
    P.fill(ctx, K.roundPoly([[-28, -16.5], [2, -16.5], [6.5, -26.5], [18, -26.5], [22, -16.6], [28, -15], [29.5, -5], [-28.6, -5]], [1.4, 1, 2.4, 2.8, 1.6, 2.6, 1.6, 1.4]), col, { mottle: 0.5, inner: (c) => { P.wash(c, 0, -12, 0, -4, dk, 0, 0.75); K.sponge(c, P, -10, -14, 12, 3, '#E8788A', 0.6, { seed: 1, kind: 'dry' }); c.fillStyle = K.rgba(dk, 0.8); c.fillRect(-29, -13.8, 31, 0.9); c.fillRect(1.6, -17, 0.8, 12); c.fillRect(20.6, -17, 0.8, 12); } });
    P.fill(ctx, K.roundPoly([[4.8, -17.4], [8, -24.6], [12, -24.6], [12, -17.4]], 0.8), '#CFEDE6', { mottle: 0.3 }); P.fill(ctx, K.roundPoly([[13.2, -17.4], [13.2, -24.6], [16.8, -24.6], [19.8, -17.4]], 0.8), '#CFEDE6', { mottle: 0.3 }); ctx.fillStyle = '#FBE7A8'; ctx.fill(K.roundPoly([[26.8, -13], [29, -12.6], [29.2, -9.8], [27, -9.8]], 0.7)); ctx.fillStyle = '#F2D9C4'; ctx.fillRect(27, -7.4, 3.4, 1.7); ctx.restore();
    for (const a of [-17, 17]) { const w = new Path2D(); w.arc(a, -5, 5.4, 0, 6.3); P.fill(ctx, w, '#2E2438', { mottle: 0.3 }); ctx.fillStyle = '#C9B8C4'; ctx.beginPath(); ctx.arc(a, -5, 2.3, 0, 6.3); ctx.fill(); }
    ctx.restore();
  },
  // stack of mud bricks; (x,y) = bottom middle. o: {cols, rows, seed}
  bricks(ctx, P, x, y, s = 1, o = {}) {
    const n = o.cols || 5, m = o.rows || 4, bw = 12, bh = 6, r = K.rng(o.seed || 3); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P.blob(ctx, 0, 0, n * bw * 0.6, 4, '#1C5A3A', 0.45);
    for (let j = 0; j < m; j++) { const k = n - (j === m - 1 ? 2 : j === m - 2 ? 1 : 0); for (let i = 0; i < k; i++) { const a = (i - k / 2) * bw + (j % 2) * 1.6 + r.range(-0.7, 0.7), c = r.pick(['#EDB06C', '#E2A05C', '#F5C88C']); P.fill(ctx, K.roundPoly([[a + 0.3, -(j + 1) * bh + 0.3], [a + bw - 0.4, -(j + 1) * bh + 0.3 + r.range(-0.2, 0.2)], [a + bw - 0.4, -j * bh], [a + 0.3, -j * bh]], 0.8), c, { mottle: 0.5, inner: (q) => { P.wash(q, 0, -(j + 1) * bh + 2, 0, -j * bh, '#B8703C', 0, 0.55); q.fillStyle = K.rgba('#FFE6B4', 0.6); q.fillRect(a, -(j + 1) * bh, bw, 1.3); } }); } }
    ctx.restore();
  },
  // one squared timber between two points (absolute coordinates). w = thickness
  beam(ctx, P, x0, y0, x1, y1, w, o = {}) {
    const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), col = o.color || '#A8703F'; ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
    P.fill(ctx, K.roundPoly([[-w * 0.4, -w / 2], [L + w * 0.4, -w / 2], [L + w * 0.4, w / 2], [-w * 0.4, w / 2]], w * 0.12), col, { mottle: 0.4, streak: 0.6, streakPx: 2, inner: (c) => { P.wash(c, 0, -w * 0.1, 0, w * 0.5, '#6B3F26', 0, 0.6); c.fillStyle = K.rgba('#DBA36A', 0.7); c.fillRect(-w, -w / 2, L + 2 * w, w * 0.2); } }); ctx.restore();
  },
  // pile of timbers seen from the end and side; (x,y) = bottom middle
  timber(ctx, P, x, y, s = 1, o = {}) {
    const r = K.rng(o.seed || 5), n = o.n || 5; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P.blob(ctx, 0, 0, 40, 3.4, '#1C5A3A', 0.42); let i = 0;
    for (const [j, m] of [[0, Math.ceil(n * 0.6)], [1, Math.floor(n * 0.4)]]) for (let k = 0; k < m; k++, i++) { const d = r.range(-4, 4), Y = -3 - j * 6 - k * 0.0 - (m - 1 - k) * 1.6; K.props.beam(ctx, P, -34 + d + k * 2.4, Y, 32 + d + k * 2.4, Y + r.range(-0.8, 0.8), 5.4, { color: r.pick(['#A8703F', '#B87E4A', '#96603A']) }); ctx.fillStyle = '#E2B47C'; ctx.beginPath(); ctx.ellipse(34 + d + k * 2.4, Y, 1.6, 2.6, 0, 0, 6.3); ctx.fill(); } ctx.restore();
  },
  /**
   * campfire as in episode 7: two fat curling tongues and a small lick, coral outside, orange, yellow, on heavy crossed logs between dark stones. (x,y) = ground middle; flames about 85 tall at s = 1.
   * o: {t (film time), seed, glow (soft halo; use false with an S.light), sparks, smoke, size (flame height factor)}
   */
  campfire(ctx, P, x, y, s = 1, o = {}) {
    const t = o.t || 0, seed = o.seed || 3, H = o.size || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow !== false) K.emissive(() => { const f = K.flicker(t, seed); P.blob(ctx, 0, -18, 120, 90, '#FFA850', 0.24 * f); P.blob(ctx, 0, -14, 70, 50, '#FFC46A', 0.3 * f); });
    if (o.smoke) K.smoke(ctx, P, 6, -84 * H, 120, t, { w: 13, alpha: 0.34, seed });
    const stone = { color: '#5F6482', light: '#8C92B0', dark: '#3F4462', grass: false, shadow: false };
    for (const [a, b, w, h, k] of [[-40, -7, 24, 14, 20], [42, -8, 26, 15, 21], [-22, -13, 17, 9, 23], [24, -14, 18, 10, 22]]) K.rock(ctx, P, a, b, w, h, k, stone);
    // a heavy log with a cut end toward the viewer. warm = the fire lights its top
    const log = (x0, y0, x1, y1, w, end, warm) => {
      const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
      const p = K.spline([[-w * 0.5, -w * 0.55], [L * 0.2, -w * 1.02], [L * 0.52, -w * 0.9], [L * 0.8, -w * 1.04], [L + w * 0.4, -w * 0.86], [L + w * 0.62, 0], [L + w * 0.4, w * 0.92], [L * 0.7, w * 1.0], [L * 0.3, w * 0.9], [-w * 0.4, w * 0.8], [-w * 0.7, 0.1]], true, 0.75);
      P.fill(ctx, p, '#8A4A28', { mottle: 0.5, grain: 1.2, inner: (c) => {
        P.wash(c, 0, -w * 0.1, 0, w * 1.05, '#4A2418', 0, 0.85);
        for (const [u, v, k] of [[0.05, -0.36, 0.7], [0.3, 0.2, 0.5], [0.1, 0.55, 0.4]]) { c.fillStyle = K.rgba('#54291B', 0.8); c.fill(K.taper([[L * u, w * v], [L * (u + k * 0.4), w * (v + 0.16)], [L * (u + k), w * (v - 0.05)]], w * 0.17, 0.5)); }
        c.fillStyle = K.rgba('#54291B', 0.7); c.beginPath(); c.ellipse(L * 0.62, -w * 0.16, w * 0.32, w * 0.2, 0.2, 0, 6.3); c.fill();
        if (warm) K.emissive(() => { P.blob(c, L * 0.46, -w * 1.1, L * 0.46, w * 1.15, '#FF8A3A', 0.72 * K.flicker(t, seed)); });
      } });
      const ex = end > 0 ? L + w * 0.2 : -w * 0.15, e = K.blob(ex, 0, w * 0.86, w * 0.98, 9, 0.05, seed + 3); P.fill(ctx, e, '#A9683E', { mottle: 0.4, inner: (c) => { c.strokeStyle = K.rgba('#6B3A24', 0.9); c.lineWidth = w * 0.11; for (const q of [0.24, 0.52, 0.8]) c.stroke(K.blob(ex + w * 0.04, w * 0.03, w * 0.86 * q, w * 0.98 * q, 8, 0.08, seed + 5)); } });
      ctx.restore();
    };
    log(-37, -11, 24, -15, 6.6, -1, true); log(34, -13, -8, -17, 6, 1, true);
    /* a tongue: a bent spine from the base to the tip, fat at a third of its height, drawn as one smooth curl. bx = foot, w = half width, h = height, c = how far it curls. Slow noise in time bends it. */
    const tongue = (p, bx, w, h, c, k) => {
      const f = 0.9 + 0.2 * K.noise1(t * 1.9 + k * 5, seed + k), hh = h * f * H, q = c * (0.8 + 0.4 * K.noise1(t * 1.4 + k * 3, seed + k + 40)), sw = K.sway(t, 1.35, 2.6, k * 0.37), tip = K.wander(t, seed + k * 7, 0.75, 5);
      const sp = K.sample([[bx, 3], [bx - q * 0.55, -hh * 0.2], [bx - q * 0.3 + sw * 0.4, -hh * 0.42], [bx + q * 0.55 + sw, -hh * 0.64], [bx + q * 0.5 + sw + tip * 0.5, -hh * 0.82], [bx - q * 0.05 + tip * 1.4, -hh]], false, 5), n = sp.length - 1, L = [], R = [];
      for (let i = 0; i < n; i++) { const u = i / n, a = sp[Math.max(0, i - 1)], b = sp[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, g = w * (u < 0.3 ? 0.82 + 0.18 * Math.sin((u / 0.3) * 1.57) : Math.pow(Math.cos(((u - 0.3) / 0.7) * 1.5708), 0.92)); L.push([sp[i][0] + (dy / d) * g, sp[i][1] - (dx / d) * g]); R.push([sp[i][0] - (dy / d) * g, sp[i][1] + (dx / d) * g]); }
      p.addPath(K.spline(L.concat([sp[n]], R.reverse()), true, 0.9));
    };
    const body = (parts, k, bw, bh) => { const p = new Path2D(); parts.forEach((q, i) => tongue(p, ...q, k * 10 + i)); p.addPath(K.spline([[-bw * 0.8, 0], [-bw, -bh * 0.5], [-bw * 0.72, -bh * 0.98], [0, -bh * 1.12], [bw * 0.7, -bh * 0.95], [bw, -bh * 0.45], [bw * 0.82, 0], [0, 4]], true, 0.95)); return p; };
    ctx.save(); ctx.translate(0, -15);
    K.emissive(() => {
      P.fill(ctx, body([[-7, 16, 88, 15], [13, 12.5, 66, 11], [23, 7, 34, -9]], 0, 28, 25), '#E2503F', { mottle: 0.5, grain: 1.6, inner: (c) => P.wash(c, 0, -64 * H, 0, 0, '#F2803A', 0, 0.75) });
      P.fill(ctx, body([[-8, 12.5, 58, 10], [10, 9.5, 43, 8], [18, 6, 21, -5]], 1, 22.5, 20), '#F6A23C', { mottle: 0.4, grain: 1.6, inner: (c) => P.wash(c, 0, -40 * H, 0, 0, '#FFD24E', 0, 0.9) });
      P.fill(ctx, body([[-6, 9.5, 39, 7], [7.5, 7, 28, 6]], 2, 17, 14.5), '#FFDA5A', { mottle: 0.3, grain: 1.4, inner: (c) => P.blob(c, -1, -4, 22, 19, '#FFF9CC', 1) });
      for (let i = 0; i < 5; i++) {                        // loose yellow leaves of flame, curved like petals
        const u = K.loop(t, 2.1, i / 5 + seed * 0.13), q = (1 - K.smooth(0.62, 1, u)) * K.smooth(0, 0.16, u), d = i % 2 ? 1 : -1, px = d * (16 + 12 * K.hash(i, seed, 5)) + K.sway(t, 1.9, 3, i * 0.4), py = -34 - u * 58 * H, a = d * 0.25 + K.sway(t, 2.1, 0.3, i * 0.27), g = (6.4 - 3.4 * u) * (0.7 + 0.5 * K.hash(i, seed, 6));
        if (q < 0.02) continue; ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.globalAlpha *= q; P.fill(ctx, K.spline([[-g * 0.1, -g * 1.5], [g * 0.5, -g * 0.3], [g * 0.42, g * 0.8], [-g * 0.1, g * 1.4], [-g * 0.32, g * 0.3], [-g * 0.3, -g * 0.6]], true, 0.9), '#F9CF55', { mottle: 0.3 }); ctx.restore();
      }
    });
    ctx.restore();
    log(-30, -4, 33, -8.5, 7.4, -1, true); log(30, -1, 2, -7.5, 7, -1, true);
    for (const [a, b, w, h, k] of [[-43, 4, 27, 15, 31], [45, 4, 25, 14, 34], [-24, 7, 18, 8, 36], [17, 8, 17, 8, 32]]) K.rock(ctx, P, a, b, w, h, k, stone);
    if (o.sparks !== false) K.sparks(ctx, 0, -66 * H, t, { seed, n: 12, h: 110, w: 44, size: 1.4 });
    ctx.restore();
  },
};
function jugShape(ctx, P, o) {
  const col = o.color || '#2FA08F', dk = K.dark(col, 0.5), lt = K.light(col, 0.4), clear = o.clear, hd = new Path2D(); hd.moveTo(5.8, -39.5); hd.bezierCurveTo(21, -45, 25, -22, 12, -17);
  ctx.save(); if (clear) ctx.globalAlpha *= 0.62; ctx.strokeStyle = clear ? '#F3F4E4' : K.mix(col, dk, 0.3); ctx.lineWidth = 3.8; ctx.lineCap = 'round'; ctx.stroke(hd); if (!clear) { ctx.strokeStyle = K.rgba(lt, 0.6); ctx.lineWidth = 1.1; ctx.stroke(hd); } ctx.restore();
  const body = K.spline([[-7.5, 0], [-13.6, -5.5], [-15, -13.5], [-11.4, -21.6], [-5.6, -26.6], [-5, -32], [-8.6, -39.4], [-10.2, -42.2], [-2, -41.2], [7, -42], [5.6, -37], [5, -31.6], [5.9, -26.6], [11.6, -21.6], [15, -13.5], [13.6, -5.5], [7.5, 0]], true, 0.85);
  if (clear) { ctx.save(); ctx.globalAlpha *= 0.4; ctx.fillStyle = '#F6F6E8'; ctx.fill(body); ctx.restore(); const an = o.ang || 0, lv = o.water == null ? 0.6 : o.water; ctx.save(); ctx.clip(body); ctx.globalAlpha *= 0.88; ctx.translate(-4, -16 + 6 * (1 - lv)); ctx.rotate(-an); const L = -8 * lv - 3 * Math.abs(an); ctx.fillStyle = '#6CCBE0'; ctx.fillRect(-60, L, 120, 90); ctx.fillStyle = K.rgba('#2E9FC2', 0.3); ctx.fillRect(-60, L + 12, 120, 90); ctx.fillStyle = '#C6F1F5'; ctx.fillRect(-60, L, 120, 1.2); ctx.restore(); ctx.save(); ctx.strokeStyle = K.rgba('#FFFDF0', 0.85); ctx.lineWidth = 0.9; ctx.stroke(body); ctx.restore(); return; }
  P.fill(ctx, body, col, { mottle: 0.5, grain: 1.2, inner: (c) => {
    P.wash(c, 1, 0, 15, 0, dk, 0, 0.7); K.sponge(c, P, -5, -14, 8.5, 9.5, lt, 0.85, { seed: 2 }); K.sponge(c, P, -3, -36, 4, 6, lt, 0.6, { seed: 3 }); P.wash(c, 0, -5, 0, 1, dk, 0, 0.6); stroke(c, [[-7, -26.8], [0, -25.6], [7, -26.8]], dk, 1, 0.5); stroke(c, [[-16, -17], [0, -14.6], [16, -17]], K.light(col, 0.6), 0.9, 0.65);
  } });
  ctx.fillStyle = K.rgba(K.mix(dk, '#0E4B47', 0.4), 0.9); ctx.beginPath(); ctx.ellipse(-1.4, -41.2, 6.7, 1.2, 0.02, 0, 6.3); ctx.fill();
}
// timing of K.props.pour at film time o.t: {tilt 0..1, flow 0..1, head, tail (front and end of the falling water), level 0..1}
K.pourState = (o) => {
  const t = o.t || 0, t0 = o.t0 == null ? 0 : o.t0, t1 = o.t1 == null ? t0 + 6 : o.t1, a = t0 + 1.1, b = t1 - 1.3, from = o.from == null ? 0.06 : o.from, to = o.to == null ? 0.8 : o.to;
  return { tilt: K.smooth(t0, t0 + 1.2, t) * (1 - K.smooth(b - 0.1, t1, t)), flow: K.smooth(a - 0.1, a + 0.12, t) * (1 - K.smooth(b + 0.25, b + 0.42, t)), head: K.smooth(a - 0.1, a + 0.28, t), tail: K.smooth(b, b + 0.4, t), level: K.lerp(from, to, K.clamp((t - a - 0.25) / (b - a))) };
};
// where the hand grips the jug of K.props.pour with the same (x, y, s, o): {x, y, ang}
K.pourHand = (x, y, s, o) => { const q = K.pourState(o), a = -1.12 * q.tilt, f = o.flip ? -1 : 1, dx = 19 + 9.4, dy = -29 + 41.6, X = 0.6 + 7 * (1 - q.tilt) + dx * Math.cos(a) - dy * Math.sin(a), Y = -27 - 5 * (1 - q.tilt) + dx * Math.sin(a) + dy * Math.cos(a); return { x: x + f * s * X, y: y + s * Y, ang: a * f }; };
/** a soft curling column of smoke rising h from (x,y). o: {w, alpha, color, seed} */
K.smoke = function (ctx, P, x, y, h, t, o = {}) {
  const w = o.w || 12, sd = o.seed || 1, n = 9, col = o.color || '#DCEBE6';
  for (let i = 0; i < n; i++) { const u = K.loop(t, 5.5, i / n), a = (o.alpha == null ? 0.35 : o.alpha) * K.smooth(0, 0.18, u) * (1 - K.smooth(0.5, 1, u)); if (a < 0.01) continue; P.blob(ctx, x + Math.sin(u * 5 + sd) * w * (0.3 + u) + w * u, y - h * u, w * (0.6 + 1.5 * u), w * (0.6 + 1.3 * u), col, a); }
};
// sparks rising from (x,y): n sparks, over h px, spread w; emissive. Loops for ever, reversible.
K.sparks = function (ctx, x, y, t, o = {}) {
  const n = o.n || 10, h = o.h || 100, w = o.w || 40, seed = o.seed || 1, size = o.size || 1.4, period = o.period || 2.6;
  K.emissive(() => {
    for (let i = 0; i < n; i++) {
      const per = period * (0.7 + 0.6 * K.hash(i, seed, 1)), u = K.loop(t, per, K.hash(i, seed, 2));
      const a = K.smooth(0, 0.12, u) * (1 - K.smooth(0.55, 1, u));
      if (a < 0.02) continue;
      const px = x + (K.hash(i, seed, 3) - 0.5) * w * (0.4 + u) + K.sway(t, 1.7, w * 0.08 * u, i * 0.17), py = y - h * u;
      ctx.fillStyle = K.rgba(i % 3 ? '#FFD27A' : '#FF9E4A', a); ctx.beginPath(); ctx.arc(px, py, size * (1 - 0.5 * u), 0, 6.3); ctx.fill();
    }
  });
};
// hand lantern hanging from (x,y), about 26 units tall at s = 1; glass is emissive. o.t animates the flame.
K.props.lantern = function (ctx, P, x, y, s = 1, o = {}) {
  const f = K.flicker(o.t || 0, o.seed || 4);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  stroke(ctx, [[-5, 8], [-4, 1], [0, -1], [4, 1], [5, 8]], '#4A3040', 1, 1);
  K.emissive(() => {
    P.blob(ctx, 0, 16, 26, 26, '#FFD27A', 0.45 * f);
    const g = new Path2D(); g.roundRect(-6, 9, 12, 14, 2.5); ctx.fillStyle = '#FFE7A3'; ctx.fill(g);
    ctx.fillStyle = '#FDB73E'; ctx.fill(K.taper([[0, 21], [0.4 * K.sway(o.t || 0, 0.8, 1), 16], [0, 11]], 5 * f, 0.7));
  });
  const c = new Path2D(); c.roundRect(-7, 6, 14, 3.4, 1.4); c.roundRect(-7, 22.4, 14, 3.4, 1.4);
  P.fill(ctx, c, '#5A3A48', { mottle: 0.2, grain: 0.8 });
  ctx.restore();
};
