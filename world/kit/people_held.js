// people_held.js — things people hold. held(pen, name, x, y, s, o): (x, y) is the middle of the object in the hands, in figure units.
import { K } from './core.js';

const T = {
  // open book seen from outside (the reader looks into it)
  book(p, o) {
    const col = o.color || '#23877E', dk = K.dark(col, 0.45);
    p.fill(K.roundPoly([[-21, -13], [-9, -17.5], [0, -14], [9, -18], [22, -14], [21, -9], [0, -7], [-20, -8]], 1.4), '#F6E7C8', { mottle: 0.2, inner: (c) => { p.P.wash(c, -4, 0, 1, 0, '#C99A62', 0, 0.6); p.P.wash(c, 5, 0, 0, 0, '#C99A62', 0, 0.6); p.line([[-20, -12], [-9, -15.5], [0, -11.5], [9, -16], [21, -12]], '#D9B987', 0.7, 0.8); } });
    p.fill(K.roundPoly([[-22, -12], [-1.4, -9.5], [1.4, -9.5], [23, -13], [21, 11], [1.6, 15.5], [-1.6, 15.5], [-20, 11]], 1.6), col, { mottle: 0.4, inner: (c) => { p.P.wash(c, 0, 0, 22, 0, dk, 0.5, 0); p.P.wash(c, 0, -4, 0, 16, dk, 0, 0.4); p.line([[-1.6, -9], [-1.6, 15]], dk, 0.9, 0.6); p.line([[1.6, -9], [1.6, 15]], K.light(col, 0.3), 0.8, 0.6); } });
  },
  // open book with the pages toward the viewer
  bookOpen(p, o) { K.props.book(p.ctx, p.P, 0, 8, 0.82, { color: o.color }); },
  notebook(p, o) {
    const col = o.color || '#4E2C52'; p.ctx.rotate(-0.12);
    p.fill(K.roundPoly([[-11, -15], [13, -15], [13, 16], [-11, 16]], 1.4), '#F1E5CB', { mottle: 0.2 });
    p.fill(K.roundPoly([[-13, -16], [11, -16], [11, 15], [-13, 15]], 1.6), col, { mottle: 0.4, inner: (c) => p.P.wash(c, 0, -4, 0, 16, K.dark(col, 0.5), 0, 0.5) });
    for (let i = 0; i < 7; i++) p.line([[-14.6, -13 + i * 4.3], [-11.4, -13 + i * 4.3]], '#E3D8C4', 1, 0.9);
  },
  // tablet in a plum case, back toward the viewer; screen: true shows the screen
  tablet(p, o) {
    if (o.screen) { K.props.tablet(p.ctx, p.P, 0, 0, 0.8, { rot: o.rot || 0, color: o.color }); return; }
    const col = o.color || '#5C3358', q = new Path2D(); p.ctx.rotate(-0.05); q.roundRect(-21, -14, 42, 28, 3);
    p.fill(q, col, { mottle: 0.4, inner: (c) => { p.P.wash(c, 0, -4, 0, 15, K.dark(col, 0.5), 0, 0.55); p.P.blob(c, -8, -8, 18, 10, K.light(col, 0.3), 0.4); p.line([[-21, -11.6], [21, -11.6]], K.light(col, 0.3), 0.8, 0.5); } });
    const d = new Path2D(); d.arc(16.5, -9.2, 1.7, 0, 6.2832); p.shape(d, '#2C1830', 0.8);
  },
  phone(p, o) {
    const col = o.color || '#5C3358', q = new Path2D(); p.ctx.rotate(0.24); q.roundRect(-6, -13, 12, 22, 2);
    p.fill(q, col, { mottle: 0.35, inner: (c) => p.P.wash(c, 0, -4, 0, 10, K.dark(col, 0.5), 0, 0.5) });
    const d = new Path2D(); d.arc(2.8, -9.6, 1.5, 0, 6.2832); p.shape(d, '#E8D9EC', 0.9);
  },
  cup(p, o) { K.props.cup(p.ctx, p.P, 0, 5, 0.95, { color: o.color }); },
  jug(p, o) { p.ctx.scale(-1, 1); K.props.jug(p.ctx, p.P, -17, 20, 0.95, { color: o.color }); },
  pen(p, o) { const q = new Path2D(); K.capsule(q, -7, 7, 1.5, 9, -9, 1.7); p.fill(q, o.color || '#A8375C', { mottle: 0.2 }); const e = new Path2D(); K.capsule(e, -7, 7, 1.4, -10, 10, 0.4); p.shape(e, '#3A2036', 1); },
  basket(p, o) {
    const col = o.color || '#C98F4E', dk = K.dark(col, 0.5), g = o.fill === undefined ? '#5DAE4A' : o.fill;
    if (g) { const l = new Path2D(); for (let i = 0; i < 9; i++) { const x = -19 + i * 4.8, r = 4.2 + K.hash(i, 3, 1) * 2.4; l.moveTo(x + r, -15); l.arc(x, -15 - K.hash(i, 3, 2) * 2.4 - (4 - Math.abs(i - 4)) * 0.7, r, 0, 6.2832); l.closePath(); } p.fill(l, g, { mottle: 0.4, inner: (c) => { p.P.wash(c, 0, -20, 0, -11, K.dark(g, 0.5), 0, 0.5); if (p.fine) for (let i = 0; i < 8; i++) p.line([[-17 + i * 5, -15], [-15 + i * 5, -18.5]], K.light(g, 0.4), 1, 0.7); } }); }
    p.fill(K.spline([[-23, -15], [0, -12.5], [23, -15], [21, -2], [16, 10], [0, 12.5], [-16, 10], [-21, -2]], true, 0.6), col, { mottle: 0.4, inner: (c) => {
      p.P.wash(c, 4, 0, 23, 0, dk, 0, 0.5); p.P.wash(c, 0, 0, 0, 13, dk, 0, 0.45);
      if (p.fine) { for (let i = 0; i < 4; i++) p.line([[-23, -9 + i * 5.4], [0, -6 + i * 5.6], [23, -9 + i * 5.4]], dk, 0.9, 0.45); for (let i = -4; i < 5; i++) p.line([[i * 5.2, -14], [i * 3.8, 13]], K.light(col, 0.35), 0.8, 0.4); }
    } });
    p.line([[-23, -14.6], [0, -12], [23, -14.6]], K.light(col, 0.25), 3, 1);
  },
  // drum on a strap: a tapered body with cord lacing, skin on top, tilted toward the player
  drum(p, o) {
    const col = o.color || '#A05A72', dk = K.dark(col, 0.5); p.ctx.rotate(o.rot == null ? 0.2 : o.rot);
    p.fill(K.spline([[-17, -6], [0, -1], [17, -6], [15.5, 12], [12, 28], [0, 31.5], [-12, 28], [-15.5, 12]], true, 0.5), col, { mottle: 0.45, inner: (c) => {
      p.P.wash(c, 2, 0, 18, 0, dk, 0, 0.55); p.P.wash(c, 0, 10, 0, 32, dk, 0, 0.35);
      if (p.fine) { for (let i = 0; i < 5; i++) { const x = -15 + i * 7.5; p.line([[x, -5], [x * 0.86 + 3, 28]], '#5A3440', 1, 0.75); p.line([[x + 7.5, -5], [x * 0.86, 28]], '#5A3440', 1, 0.75); } }
      p.line([[-13, 26.6], [0, 30], [13, 26.6]], '#7A5038', 3.2, 1);
    } });
    const t = new Path2D(); t.ellipse(0, -6, 18, 6.4, 0, 0, 6.2832); p.fill(t, '#D9BFA6', { mottle: 0.35, inner: (c) => { p.P.blob(c, -4, -7, 13, 5, '#F2E2C8', 0.7); p.P.wash(c, 4, 0, 18, 0, '#8A5F58', 0, 0.4); } });
    p.line([[-17.8, -5], [-12, -1], [0, 0.6], [12, -1], [17.8, -5]], '#8E5A52', 1.6, 0.9);
  },
  tray(p, o) {
    for (let i = 0; i < 9; i++) { const q = new Path2D(); q.roundRect(-15 + (i % 5) * 6 + (i > 4 ? 3 : 0), -7 - (i > 4 ? 4.6 : 0), 6.4, 5.4, 2); p.fill(q, i % 2 ? '#D9A066' : '#CC8E58', { mottle: 0.3 }); }
    p.fill(K.spline([[-25, -2.5], [0, -1.4], [25, -2.5], [20, 2], [0, 3], [-20, 2]], true, 0.6), o.color || '#7A5A3A', { mottle: 0.3 });
  },
  lantern(p, o) { K.props.lantern(p.ctx, p.P, 0, 4, 1, { t: o.t, seed: o.seed }); },
  bundle(p, o) { const col = o.color || '#D9A24E'; p.fill(K.blob(0, 0, 24, 13, 10, 0.05, 4), col, { mottle: 0.45, inner: (c) => { p.P.wash(c, 0, 0, 0, 13, K.dark(col, 0.5), 0, 0.5); p.line([[-6, -13], [-4, 0], [-7, 13]], K.dark(col, 0.5), 1, 0.5); p.line([[7, -13], [9, 0], [6, 13]], K.dark(col, 0.5), 1, 0.5); } }); },
};
export const HELD = T;
K.HELD = Object.keys(T);
export function held(pen, name, x, y, s, o) {
  const f = T[name]; if (!f) throw new Error(`unknown prop "${name}". Held props: ${K.HELD.join(', ')}`);
  if (pen.flat) { if (name === 'lantern') return; }
  const { ctx } = pen; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.turn) ctx.rotate(K.rad(o.turn));
  if (pen.flat && (name === 'jug' || name === 'cup' || name === 'bookOpen')) { const q = new Path2D(); name === 'jug' ? q.ellipse(17, 5, 13, 17, 0, 0, 6.3) : q.rect(-7, -7, 14, 13); pen.fill(q, '#000000'); } else f(pen, o);
  ctx.restore();
}

// water falling from (x0, y0) into a cup at (x1, y1); u 0..1 how strongly it runs, t film time, w width in px
K.waterStream = (ctx, x0, y0, x1, y1, o = {}) => {
  const u = o.u == null ? 1 : o.u, w = (o.w || 3) * Math.min(1, u * 1.6), t = o.t || 0; if (w < 0.05) return;
  const pts = K.quadPts([x0, y0], [x1 + (x0 - x1) * 0.12, y0 + (y1 - y0) * 0.12], [x1, y1], 10).map((p, i) => [p[0] + Math.sin(i * 1.3 - t * 16) * w * 0.09 * i * 0.3, p[1]]);
  ctx.save(); ctx.fillStyle = o.color || '#A6E4E4'; ctx.globalAlpha *= 0.92; ctx.fill(K.taper([[pts[0][0], pts[0][1]], ...pts.slice(1)], w, 0.25, w * 0.55)); ctx.strokeStyle = '#F2FFFC'; ctx.lineWidth = w * 0.22; ctx.lineCap = 'round'; ctx.globalAlpha *= 0.8; ctx.stroke(K.spline(pts.slice(1, 9).map((p) => [p[0] - w * 0.16, p[1]]), false)); ctx.restore();
};
