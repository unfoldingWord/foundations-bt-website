// buildings.js — sand-coloured flat-roofed houses: small ones for villages, a detailed one for near shots, building sites, lanes.
import { K, PAL } from './palette.js';
import { G } from './grade.js';

// the two peoples build the same sand houses; doors, shutters and cloth differ
K.KITS = {
  tano: { door: '#D08A45', doorDark: '#A9652F', trim: '#E8A85E', cloth: ['#C24A72', '#F3DDB4'], cloth2: '#8A3A55', cloth3: '#E59D33' },
  mai: { door: '#2F9C92', doorDark: '#1F746F', trim: '#6CC6B8', cloth: ['#3FBBA8', '#F3E6C4'], cloth2: '#23877E', cloth3: '#7FD0C4' },
};
const lit = () => G.T.lamp;                                 // lamps in windows come on by themselves in the evening
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const quad = (a, b, c, d, r = 0.6) => K.roundPoly([a, b, c, d], r);
function glowWindow(c, P, path, x, y, s, a = 1) {
  if (a < 0.02) return;
  K.emissive(() => { c.save(); c.globalAlpha *= a; c.fillStyle = '#FFCF73'; c.fill(path); if (s * P.px(c) > 5) { c.clip(path); P.blob(c, x, y, s, s, '#FFF3C2', 0.9); } c.restore(); });
}

// House: (x,y) = bottom-left of the front face, w x h.
// o: {color, shade, light, roof, roofH, door: 'arch'|'rect'|null, doorX (0..1), doorW, doorH, doorC, windows: [[u, v]...], winSize, windowC, arches: [[u,v,w,h]],
//     side (width of the shaded side strip, + right / - left), slant (the roof climbs by slant*h to the right), patches, lit (share of windows lit at night), seed, inner}
K.house = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 21), col = o.color || PAL.sand, shade = o.shade || PAL.sandShade, roof = o.roof || PAL.roof, doorC = o.doorC || PAL.door, winC = o.windowC || PAL.windowC, light = o.light || '#FFE59A';
  const sl = (o.slant || 0) * h, u = Math.min(w, h), rc = Math.max(u * 0.012, 0.4), topL = y - h, topR = y - h - sl, side = o.side || 0, px = (u * P.px(ctx)) / P.res, x0 = x + Math.min(0, side), x1 = x + w + Math.max(0, side), lamp = lit();
  const roofY = (X) => K.lerp(topL, topR, K.clamp((X - x) / w));
  // hand-built: the roof line and the walls bend a little (1 to 3 px on a house of 150)
  const hs = (k) => K.hash((o.seed || 21) % 9973, k, 41) - 0.5, bow = px > 12 ? u * 0.034 * hs(1) : 0, bl = px > 12 ? u * 0.03 * hs(2) : 0, br = px > 12 ? u * 0.03 * hs(3) : 0, tilt = px > 12 ? u * 0.03 * hs(4) : 0, xm = (x0 + x1) / 2, yl = roofY(x0) - tilt, yr = roofY(x1) + tilt, ym = (yl + yr) / 2 + bow * 2;
  const body = new Path2D(); body.moveTo(x0, y); body.lineTo(x1, y); body.quadraticCurveTo(x1 + br * 2, (y + yr) / 2, x1, yr); body.quadraticCurveTo(xm, ym, x0, yl); body.quadraticCurveTo(x0 + bl * 2, (y + yl) / 2, x0, y); body.closePath();
  P.fill(ctx, body, col, {
    mottle: 0.45, mottlePx: 3, streak: 0.12, streakPx: 2, rot: -0.85 + 1.1 * hs(5), grain: 1.1, grad: { x0: x, y0: y - h, x1: x + w * 0.75, y1: y, c: K.mix(col, shade, 0.62) },
    inner: (c) => {
      if (px > 14) {
        c.save(); c.globalAlpha *= K.smooth(14, 30, px);
        const r = K.rng((o.seed || 21) + 77), n = o.patches == null ? 2 + Math.round(((w * h) / (u * u)) * 0.6) : o.patches;
        for (let i = 0; i < 2; i++) { const a = x + r.range(-0.1, 0.8) * w, q = u * r.range(0.1, 0.22); c.fillStyle = K.rgba('#FFF0CC', 0.17); c.fill(quad([a, y + 2], [a + q, y + 2], [a + q + h * 0.8, y - h * 1.2], [a + h * 0.8, y - h * 1.2])); }
        for (let i = 0; i < n; i++) K.sponge(c, P, x + r.range(0.12, 0.88) * w, y - r.range(0.4, 0.85) * h, u * r.range(0.2, 0.42), u * r.range(0.13, 0.26), light, r.range(0.55, 0.9), { seed: r.int(0, 99), rot: r.range(-0.6, 0.3) });
        c.restore();
      }
      const wins = new Path2D(), ws = o.winSize || u * 0.1, lw = [], share = o.lit == null ? 0.55 : o.lit;
      for (const q of o.windows || []) { const wx = x + q[0] * w, wy = y - q[1] * h - sl * q[0], ww = ws * r.range(0.78, 0.95), wh = ws * r.range(1.05, 1.4), p = rr(wx - ww / 2, wy - wh / 2, ww, wh, ws * 0.13); wins.addPath(p); const on = r() < share; if (lamp > 0.02 && on) lw.push([p, wx, wy, ws]); }
      if (o.door !== null) {
        const dw = o.doorW || u * 0.2, dh = o.doorH || Math.min(h * 0.45, dw * 1.7), dx = x + (o.doorX == null ? 0.5 : o.doorX) * w, dp = (o.door || 'arch') === 'arch' ? K.archPath(dx, y + 2, dw, dh + 2) : rr(dx - dw / 2, y - dh, dw, dh + 4, dw * 0.05);
        c.fillStyle = doorC; c.fill(dp);
        if (px > 40) { c.save(); c.clip(dp); P.wash(c, 0, y - dh, 0, y, K.dark(doorC, 0.35), 0.55, 0); c.restore(); }
      }
      for (const a of o.arches || []) { const p = K.archPath(x + a[0] * w, y - a[1] * h, a[2] * w, a[3] * h); c.fillStyle = doorC; c.fill(p); c.save(); c.clip(p); P.wash(c, 0, y - (a[1] + a[3]) * h, 0, y - a[1] * h, K.dark(doorC, 0.35), 0.5, 0); c.restore(); if (lamp > 0.02) lw.push([p, x + a[0] * w, y - (a[1] + a[3] * 0.4) * h, a[2] * w]); }
      c.fillStyle = winC; c.fill(wins);
      for (const q of lw) glowWindow(c, P, ...q, lamp);
      if (side) { const X = side > 0 ? x + w : x0; c.fillStyle = K.rgba(K.mix(shade, '#D9884A', 0.35), 0.72); c.fillRect(X, y - h * 2, Math.abs(side) + 1, h * 3); c.fillStyle = K.rgba('#A9693C', 0.55); c.fillRect((side > 0 ? x + w : x) - rc * 0.5, y - h * 2, Math.max(rc, u * 0.012), h * 3); }
      P.wash(c, 0, y - h * 0.2, 0, y, K.mix(shade, '#C98A4C', 0.4), 0, 0.5);
      c.fillStyle = K.rgba('#B8743F', 0.3); c.fill(quad([x0 - 2, roofY(x0) - 1], [x + w, topR - 1], [x + w, topR + u * 0.05], [x0 - 2, roofY(x0) + u * 0.05]));
      if (o.inner) o.inner(c);
    },
  });
  // roof line: a thin overhanging orange lip
  const rh = o.roofH || Math.max(u * 0.05, 0.8), ov = Math.max(u * 0.04, rh * 0.6);
  const lip = new Path2D(), k1 = 1 + 0.5 * hs(6), k2 = 1 + 0.5 * hs(7); lip.moveTo(x0 - ov, yl + rh * 0.35); lip.quadraticCurveTo(xm, ym + rh * 0.35, x1 + ov, yr + rh * 0.35); lip.lineTo(x1 + ov * 1.1, yr - rh * 0.6 * k2); lip.quadraticCurveTo(xm, ym - rh * 0.7, x0 - ov * 1.1, yl - rh * 0.6 * k1); lip.closePath();
  P.fill(ctx, lip, roof, { mottle: 0.35, grain: 0.9 });
};

/**
 * K.village(ctx, P, x, y, o): a hillside village of separate houses. (x, y) = foot of the first row; rows climb away from there.
 * o: {rows, rowH, stepX (each row starts this much further in), xEnd, scale, dir (1 climbs to the right, -1 to the left; xEnd is then to the left),
 *     ridge (points of the hill: houses stay below it), kit: 'tano' | 'mai', gap (0..1 share of green gaps, .3), bushes (.5), lit (.55), green, greenDark, seed, vis (env.vis)}
 */
K.village = function (ctx, P, x, y, o = {}) {
  const r = K.rng(o.seed || 77), rows = o.rows || 6, s = o.scale || 1, rowH = (o.rowH || 62) * s, stepX = (o.stepX == null ? 95 : o.stepX) * s, dir = o.dir || 1, xEnd = Math.abs((o.xEnd == null ? x + dir * 900 : o.xEnd) - x);
  const green = o.green || '#4FA552', gD = o.greenDark || '#2F8A5C', kit = K.KITS[o.kit || 'tano'], mai = o.kit === 'mai', gap = o.gap == null ? 0.3 : o.gap, list = [];
  for (let i = rows - 1; i >= 0; i--) {
    const by = y - i * rowH, z0 = s * (1.1 - 0.35 * (i / Math.max(1, rows - 1))); let cx = i * stepX + r.range(-20, 40) * s;
    while (cx < xEnd) {
      const z = z0 * (0.76 + 0.56 * r()), k = r(), tall = k < 0.22, long = k > 0.72, w = (tall ? r.range(84, 124) : long ? r.range(190, 270) : r.range(110, 170)) * z, h = (tall ? r.range(124, 176) : long ? r.range(70, 96) : r.range(80, 118)) * z;
      const b = { w, h, y: by + r.range(-0.2, 0.2) * rowH, seed: r.int(1, 1e6), slant: !tall && !long && r() < 0.34 ? r.range(0.18, 0.34) : 0, annex: r() < 0.3, side: r() < 0.36, bush: r() < (o.bushes == null ? 0.5 : o.bushes) };
      const X = dir > 0 ? x + cx : x - cx - w, g = r() < gap ? r.range(30, 110) * z : r.range(-6, 14) * z;
      if (!(o.ridge && K.ridgeY(o.ridge, X + w * (dir > 0 ? 0.2 : 0.8)) > b.y - h * 0.35)) list.push({ ...b, x: X });
      cx += w + g;
    }
  }
  for (const b of list) {
    if (o.vis && !o.vis(b.x + b.w / 2, b.y - b.h / 2, Math.max(b.w, b.h) * 1.4)) continue;
    const q = K.rng(b.seed), z = b.h / 100, wins = [], n = Math.max(2, Math.round(b.w / (46 * z))), door = q() < 0.62, dX = q.range(0.18, 0.82), tint = q(), sd = dir > 0 ? 1 : -1;
    for (let k = 0; k < n; k++) { const u = (k + 0.5 + q.range(-0.22, 0.22)) / n; if (q() < 0.82) wins.push([u, Math.abs(u - dX) < 0.16 && door ? q.range(0.7, 0.8) : q.range(0.5, 0.78)]); if (b.h > 118 * s && q() < 0.6) wins.push([u + 0.04, q.range(0.24, 0.42)]); }
    const col = K.mix(tint < 0.5 ? '#F9D6A0' : '#F7CD8C', '#F5C48C', q.range(0, 0.6)), wsz = 13 * s * q.range(0.8, 1.1), base = { color: col, shade: '#EBAF6C', roofH: 5.5 * s, lit: o.lit, light: '#FFE48E', windowC: '#DDA25C', doorC: mai && q() < 0.75 ? kit.door : q() < 0.7 ? '#DE9C4C' : '#CF8640' };
    if (b.annex) { const aw = b.w * q.range(0.35, 0.55), ah = b.h * q.range(0.5, 0.7); K.house(ctx, P, sd > 0 ? b.x - aw * 0.75 : b.x + b.w - aw * 0.25, b.y + 2 * s, aw, ah, { ...base, seed: b.seed + 1, windows: [[sd > 0 ? 0.35 : 0.65, 0.6]], winSize: wsz * 0.9, door: null, patches: 1 }); }
    K.house(ctx, P, b.x, b.y, b.w, b.h, { ...base, seed: b.seed, slant: b.slant * sd * (sd > 0 ? 1 : 0) || (b.slant && sd < 0 ? -b.slant * 0.7 : 0), windows: wins, winSize: wsz, door: door ? (q() < 0.55 ? 'arch' : 'rect') : null, doorX: dX, doorW: 20 * s * q.range(0.85, 1.15), doorH: 33 * s, side: b.side ? 16 * s * q.range(0.8, 1.5) : 0, patches: 2 });
    if (mai && q() < 0.4) K.awning(ctx, P, b.x + dX * b.w, b.y - 40 * s, 40 * s, 14 * s, { kit: 'mai', posts: false, seed: b.seed });
    if (b.bush) K.bush(ctx, P, b.x + b.w * q.pick([0.02, 0.2, 0.9, 1.02]), b.y + 3 * s, q.range(48, 104) * s, q.range(20, 36) * s, { seed: b.seed + 5, color: q() < 0.5 ? green : gD });
    if (q() < 0.4) K.bush(ctx, P, b.x + b.w * q.range(0.1, 0.9), b.y + 5 * s, q.range(26, 56) * s, q.range(12, 22) * s, { seed: b.seed + 6, color: q() < 0.5 ? K.mix(green, '#8CC84A', 0.35) : green });   // on the foot of the wall
    if (q() < 0.32) { const hh = b.y - b.h - (b.slant && sd > 0 ? b.slant * b.h * 0.8 : 0); K.bush(ctx, P, b.x + b.w * (b.slant ? 0.8 : q.range(0.25, 0.75)), hh - 3 * s, q.range(44, 80) * s, q.range(16, 28) * s, { seed: b.seed + 9, color: q() < 0.6 ? green : gD }); }
  }
};
/** K.town(ctx, P, x, y, w, o): a small far town of plain blocks along a hill top. (x, y) = middle of its foot. Cheap. */
K.town = function (ctx, P, x, y, w, o = {}) {
  const r = K.rng(o.seed || 31), n = o.n || 6, u = w / n;
  for (let i = 0; i < n; i++) { const m = 1 - Math.abs((i + 0.5) / n - 0.45) * 1.7, bw = u * r.range(0.9, 1.5), bh = u * (0.5 + 0.95 * Math.max(0, m)) * r.range(0.8, 1.2); K.house(ctx, P, x - w / 2 + i * u, y + (o.ridge ? K.ridgeY(o.ridge, x - w / 2 + i * u) - y : 0) + u * 0.1, bw, bh, { seed: (o.seed || 31) + i, color: o.color || '#F6D08C', shade: '#EDB566', roof: o.roof || '#F0A860', roofH: u * 0.05, windowC: '#E2A24E', windows: [[r.range(0.2, 0.8), 0.66], [r.range(0.2, 0.8), 0.4]], winSize: u * 0.12, door: null, patches: 1, side: r() < 0.4 ? u * 0.14 : 0 }); }
};

// ---------- cloth ----------
/** striped awning on two posts. (x, y) = middle of the front edge, w wide, d deep (up the wall). o: {kit, colors, posts (height, or false), t, seed} */
K.awning = function (ctx, P, x, y, w, d, o = {}) {
  const [a, b] = o.colors || K.KITS[o.kit || 'tano'].cloth, n = o.stripes || Math.max(4, Math.round(w / (d * 0.55)) | 1), t = o.t || 0, top = y - d, W = w * 0.92, val = d * 0.3, px = (w * P.px(ctx)) / P.res;
  if (o.posts) for (const s of [-1, 1]) P.fill(ctx, quad([x + s * w * 0.47 - w * 0.011, y], [x + s * w * 0.47 + w * 0.011, y], [x + s * w * 0.47 + w * 0.012, y + o.posts], [x + s * w * 0.47 - w * 0.012, y + o.posts]), '#8B5A44', { mottle: 0.4 });
  const e = (u) => y + K.sway(t, 3.4, d * 0.02, u * 0.8), p = new Path2D(); p.moveTo(x - W / 2, top); p.lineTo(x + W / 2, top); p.lineTo(x + w / 2, e(1)); 
  for (let i = n; i > 0; i--) { const x1 = x - w / 2 + (w * i) / n, x0 = x1 - w / n; p.quadraticCurveTo(x1, e(i / n) + val, (x0 + x1) / 2, e(i / n) + val); p.quadraticCurveTo(x0, e((i - 1) / n) + val, x0, e((i - 1) / n)); } p.closePath();
  P.fill(ctx, p, a, { mottle: 0.4, streak: 0.25, rot: 1.5, inner: (c) => {
    c.fillStyle = b; for (let i = 1; i < n; i += 2) { const u0 = i / n - 0.5, u1 = (i + 1) / n - 0.5; const q = new Path2D(); q.moveTo(x + u0 * W, top - 1); q.lineTo(x + u1 * W, top - 1); q.lineTo(x + u1 * w, y); q.lineTo(x + u1 * w, y + val * 1.2); q.lineTo(x + u0 * w, y + val * 1.2); q.lineTo(x + u0 * w, y); q.closePath(); c.fill(q); }
    P.wash(c, 0, top, 0, y, '#FFF4D0', 0.3, 0); c.fillStyle = K.rgba('#3E2A4A', 0.2); c.fillRect(x - w, y, w * 2, val * 1.4); if (px > 60) K.sponge(c, P, x - w * 0.15, y - d * 0.55, w * 0.28, d * 0.35, '#FFF7DA', 0.4, { seed: o.seed });
  } });
};
/** a cloth hanging from a rail or a line. (x, y) = top left, w x h. o: {color, stripe, t, seed} */
K.cloth = function (ctx, P, x, y, w, h, o = {}) {
  const t = o.t || 0, sd = o.seed || 1, ph = K.hash(sd, 2, 3), col = o.color || '#C24A72', sw = (v) => K.sway(t, 3.1, w * 0.035 * v, ph + v * 0.3), dk = K.dark(col, 0.4);
  const p = new Path2D(); p.moveTo(x, y); p.quadraticCurveTo(x + w / 2, y + h * 0.03, x + w, y); p.bezierCurveTo(x + w * 0.98 + sw(0.4), y + h * 0.4, x + w * 1.02 + sw(0.8), y + h * 0.7, x + w + sw(1), y + h); p.bezierCurveTo(x + w * 0.7 + sw(1), y + h * 1.06, x + w * 0.35 + sw(1), y + h * 0.95, x + sw(1), y + h * 1.02); p.bezierCurveTo(x - w * 0.02 + sw(0.8), y + h * 0.7, x + w * 0.02 + sw(0.4), y + h * 0.35, x, y); p.closePath();
  P.fill(ctx, p, col, { mottle: 0.5, streak: 0.3, rot: 1.5, inner: (c) => {
    for (const u of [0.24, 0.55, 0.8]) { c.fillStyle = K.rgba(dk, 0.45); c.fill(K.taper([[x + w * u, y + h * 0.02], [x + w * (u + 0.02) + sw(0.5), y + h * 0.5], [x + w * (u - 0.02) + sw(1), y + h]], w * 0.09, 0.5)); }
    const st = o.stripe || K.light(col, 0.55); c.fillStyle = K.rgba(st, 0.9); for (const v of o.bands || [0.74, 0.82]) { const q = new Path2D(); q.rect(x - w, y + h * v, w * 3, h * 0.032); c.fill(q); }
  } });
};
/** washing line between two points with n cloths. o: {colors, n, sag, h, t, seed} */
K.clothLine = function (ctx, P, x0, y0, x1, y1, o = {}) {
  const r = K.rng(o.seed || 3), n = o.n || 3, W = x1 - x0, sag = o.sag || Math.abs(W) * 0.05, cs = o.colors || ['#C24A72', '#F0D9AE', '#7A3550', '#E59D33'], Y = (u) => K.lerp(y0, y1, u) + 4 * sag * u * (1 - u);
  P.line(ctx, [[x0, y0], [x0 + W * 0.25, Y(0.25)], [x0 + W / 2, Y(0.5)], [x0 + W * 0.75, Y(0.75)], [x1, y1]], '#7E5648', Math.max(0.8, Math.abs(W) * 0.005));
  for (let i = 0; i < n; i++) { const u = (i + 0.24) / n, w = (W / n) * r.range(0.46, 0.7); K.cloth(ctx, P, x0 + u * W, Y(u + 0.1), w, (o.h || W * 0.2) * r.range(0.8, 1.1), { color: cs[i % cs.length], t: o.t, seed: i + (o.seed || 3) }); }
};

// ---------- the detailed house ----------
/** where the door of K.heroHouse is: {x, y, w, h} (bottom centre), for S.portal: path: () => K.archPath(d.x, d.y, d.w, d.h) */
K.heroDoor = (x, y, w, h, o = {}) => ({ x: x + (o.doorX == null ? 0.62 : o.doorX) * w, y: y - (o.steps === 0 ? 0 : h * 0.035), w: h * (o.doorW || 0.3), h: h * (o.doorH || 0.6) });
function plankDoor(c, P, d, kit) {
  const p = K.archPath(d.x, d.y + 1, d.w, d.h);
  P.fill(c, p, kit.door, { mottle: 0.5, streak: 0.5, rot: Math.PI / 2, streakPx: 2, inner: (q) => {
    P.wash(q, 0, d.y - d.h, 0, d.y - d.h * 0.45, '#3A2030', 0.42, 0); q.fillStyle = K.rgba(kit.doorDark, 0.75);
    for (let i = 1; i < 5; i++) q.fillRect(d.x - d.w / 2 + (d.w * i) / 5 - d.w * 0.008, d.y - d.h, d.w * 0.018, d.h);
    q.fillStyle = K.rgba(kit.doorDark, 0.8); for (const v of [0.24, 0.64]) q.fillRect(d.x - d.w / 2, d.y - d.h * v, d.w, d.h * 0.04);
    K.sponge(q, P, d.x - d.w * 0.12, d.y - d.h * 0.4, d.w * 0.3, d.h * 0.2, kit.trim, 0.45, { seed: 3, kind: 'dry', rot: 1.5 });
    q.fillStyle = '#F4D58A'; q.beginPath(); q.arc(d.x + d.w * 0.33, d.y - d.h * 0.42, d.w * 0.035, 0, 6.3); q.fill();
  } });
}
/**
 * K.heroHouse(ctx, P, x, y, w, h, o): a house that holds up large in the frame. (x, y) = bottom left of the front wall.
 * o: {kit: 'tano' | 'mai', door: 'plank' | 'open' (warm dark inside: people can stand in it) | 'portal' (only the frame; add S.portal with K.heroDoor) | null,
 *     doorX (.62), doorW, doorH, steps (2; 0 = none), windows: [[u, v, w, h, 'arch' | 'rect']] (shares of w and h; [] = none), shutters (true), side (shaded side wall, + right / - left),
 *     awning (over the door), line (washing on the wall), jug, pot, bush (on the roof), jar (on the roof), beams (true), shadow (its colour, or false), color, seed, t, lit}
 */
K.heroHouse = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 12), kit = { ...K.KITS[o.kit || 'tano'], ...(o.colors || {}) }, col = o.color || '#F7CB84', shade = o.shade || '#E9A65C', side = o.side == null ? h * 0.2 : o.side, x0 = x + Math.min(0, side), x1 = x + w + Math.max(0, side), top = y - h, t = o.t || 0, lamp = lit(), door = o.door === undefined ? 'plank' : o.door, d = K.heroDoor(x, y, w, h, o);
  const wins = o.windows || [[(o.doorX == null ? 0.62 : o.doorX) > 0.5 ? 0.25 : 0.75, 0.36, 0.15, 0.34, 'arch']];
  if (o.shadow !== false) P.blob(ctx, (x0 + x1) / 2, y, (x1 - x0) * 0.56, h * 0.07, o.shadow || '#1C5A3A', 0.45);
  if (o.jar !== false) { K.props.pot(ctx, P, x + w * 0.16, top + 1, h * 0.0042, { color: '#C9774A' }); }
  if (o.bush !== false) K.bush(ctx, P, x + w * 0.42, top + 2, h * 0.62, h * 0.17, { seed: (o.seed || 1) + 2, color: '#4B9F4B' });
  P.fill(ctx, K.roundPoly([[x0, y], [x1, y], [x1, top], [x0, top]], h * 0.012), col, {
    mottle: 0.55, mottlePx: 4, streak: 0.2, streakPx: 2.6, rot: -0.85, grain: 1.2, grad: { x0: x, y0: top, x1: x + w * 0.8, y1: y, c: K.mix(col, shade, 0.7) },
    inner: (c) => {
      for (let i = 0; i < 3; i++) { const a = x + (i * 0.36 - 0.12 + r.range(-0.06, 0.06)) * w, q = h * r.range(0.12, 0.3); c.fillStyle = K.rgba('#FFF2CF', 0.26); c.fill(quad([a, y + 4], [a + q, y + 4], [a + q + h * 0.85, top - 9], [a + h * 0.85, top - 9])); }
      for (let i = 0; i < 9; i++) K.sponge(c, P, x + r.range(0.04, 0.96) * w, y - r.range(0.2, 0.92) * h, h * r.range(0.14, 0.36), h * r.range(0.08, 0.2), i % 4 === 3 ? '#DE9A58' : '#FFE595', i % 4 === 3 ? 0.3 : 0.7, { seed: r.int(0, 99), rot: r.range(-0.7, 0.2) });
      for (let i = 0; i < 6; i++) {                        // plaster worn away to the bricks
        const bw = h * 0.085, bx = x + r.range(0.03, 0.9) * w, by = y - r.range(0.12, 0.88) * h; c.fillStyle = K.rgba(i % 2 ? '#DB9A55' : '#FBE3A8', 0.55);
        for (let k = 0; k < 1 + (i % 3); k++) { const p = new Path2D(); p.roundRect(bx + (k % 2) * bw * 0.6, by + k * bw * 0.52, bw * r.range(0.75, 1.1), bw * 0.42, bw * 0.07); c.fill(p); }
      }
      P.wash(c, 0, top, 0, top + h * 0.12, '#A9603A', 0.42, 0); P.wash(c, 0, y - h * 0.24, 0, y, '#C88246', 0, 0.62);
      for (let i = 0; i < 7; i++) K.sponge(c, P, x0 + ((i + r()) / 7) * (x1 - x0), y - h * 0.02, h * 0.12, h * 0.07, '#8FB45A', 0.42, { seed: i });
      if (o.beams !== false) { const n = Math.round(w / (h * 0.17)); for (let i = 0; i < n; i++) { const bx = x + ((i + 0.5) / n) * w, bs = h * 0.026; c.fillStyle = K.rgba('#A9603A', 0.45); c.fillRect(bx - bs * 0.5, top + h * 0.115, bs, bs * 1.8); c.fillStyle = '#8E5638'; c.fill(rr(bx - bs * 0.62, top + h * 0.08, bs * 1.24, bs * 1.5, bs * 0.3)); c.fillStyle = K.rgba('#C98A5A', 0.8); c.fill(rr(bx - bs * 0.4, top + h * 0.087, bs * 0.7, bs * 0.7, bs * 0.3)); } }
      if (side) { const X = side > 0 ? x + w : x0; c.fillStyle = K.rgba('#D98C48', 0.62); c.fillRect(X, top - 5, Math.abs(side), h + 9); c.fillStyle = K.rgba('#8E5433', 0.5); c.fillRect((side > 0 ? x + w : x) - h * 0.005, top - 5, h * 0.01, h + 9); K.sponge(c, P, X + Math.abs(side) / 2, y - h * 0.62, Math.abs(side) * 0.6, h * 0.24, '#F0B26A', 0.55, { seed: 4 }); }
    },
  });
  // windows: a recess with a sill, shutters and, at night, lamp light
  for (const q of wins) {
    const wx = x + q[0] * w, ww = q[2] * w, wh = q[3] * h, wy = y - q[1] * h, at = (g) => (q[4] === 'rect' ? rr(wx - ww / 2 - g, wy - wh - g, ww + 2 * g, wh + g, h * 0.012) : K.archPath(wx, wy, ww + 2 * g, wh + g)), p = at(0);
    P.fill(ctx, at(h * 0.028), K.mix(col, '#FFF0C8', 0.45), { mottle: 0.4, grain: 1 });
    P.fill(ctx, p, '#B4693B', { mottle: 0.4, inner: (c) => {
      P.wash(c, 0, wy - wh, 0, wy, '#4A2636', 0.72, 0.3); if (lamp > 0.02 && o.lit !== false) glowWindow(c, P, p, wx, wy - wh * 0.45, ww * 0.9, lamp);
      if (o.shutters !== false) { c.fillStyle = kit.door; c.fillRect(wx - ww / 2, wy - wh - 9, ww * 0.24, wh + 18); c.fillRect(wx + ww / 2 - ww * 0.24, wy - wh - 9, ww * 0.24, wh + 18); c.fillStyle = K.rgba(kit.doorDark, 0.8); for (let i = 1; i < 7; i++) { c.fillRect(wx - ww / 2, wy - (wh * i) / 7, ww * 0.24, wh * 0.03); c.fillRect(wx + ww * 0.26, wy - (wh * i) / 7, ww * 0.24, wh * 0.03); } }
      c.fillStyle = K.mix(kit.doorDark, '#6B3F2E', 0.4); c.fillRect(wx - ww * 0.02, wy - wh, ww * 0.04, wh);
    } });
    P.fill(ctx, rr(wx - ww / 2 - h * 0.05, wy - h * 0.002, ww + h * 0.1, h * 0.032, h * 0.008), '#E0A05A', { mottle: 0.4 });
  }
  // door
  if (door !== null) {
    P.fill(ctx, K.archPath(d.x, d.y + 1, d.w * 1.24, d.h + d.w * 0.13), K.mix(col, '#FFF0C8', 0.4), { mottle: 0.4, inner: (c) => { c.fillStyle = K.rgba('#CF9150', 0.6); for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); c.save(); c.translate(d.x, d.y - d.h + d.w / 2); c.rotate(-a); c.fillRect(d.w * 0.5, -d.w * 0.008, d.w * 0.2, d.w * 0.016); c.restore(); } } });
    if (door === 'plank') plankDoor(ctx, P, d, kit);
    else if (door === 'open') P.fill(ctx, K.archPath(d.x, d.y + 1, d.w, d.h), '#8A4E38', { mottle: 0.4, inner: (c) => { P.wash(c, 0, d.y - d.h, 0, d.y, '#3A1D30', 0.85, 0.35); P.blob(c, d.x + d.w * 0.2, d.y - d.h * 0.3, d.w * 0.6, d.h * 0.4, '#D98C48', 0.4); if (lamp > 0.02) K.emissive(() => { P.wash(c, 0, d.y - d.h, 0, d.y, '#F7B65A', 0.55 * lamp, 0.9 * lamp); P.blob(c, d.x, d.y - d.h * 0.5, d.w * 0.7, d.h * 0.5, '#FFE9A8', 0.7 * lamp); }); } });
  }
  const st = o.steps == null ? 2 : o.steps;
  for (let i = st - 1; i >= 0; i--) { const g = d.w * (0.72 + i * 0.16), sy = d.y + (h * 0.035 * i) - h * 0.001; P.fill(ctx, K.roundPoly([[d.x - g, sy], [d.x + g, sy], [d.x + g * 1.03, sy + h * 0.037], [d.x - g * 1.03, sy + h * 0.037]], h * 0.007), i ? '#DDAA6C' : '#EBC188', { mottle: 0.45, inner: (c) => { c.fillStyle = K.rgba('#FFE9BC', 0.7); c.fillRect(d.x - g, sy, g * 2, h * 0.01); } }); }
  // roof lip
  const rh = h * 0.062, ov = h * 0.045;
  P.fill(ctx, K.roundPoly([[x0 - ov, top + rh * 0.4], [x1 + ov, top + rh * 0.4], [x1 + ov, top - rh * 0.6], [x0 - ov, top - rh * 0.6]], rh * 0.24), o.roof || '#EC9A50', { mottle: 0.45, streak: 0.3, inner: (c) => { c.fillStyle = K.rgba('#FFC783', 0.7); c.fillRect(x0 - ov, top - rh, x1 - x0 + 2 * ov, rh * 0.58); c.fillStyle = K.rgba('#B4603A', 0.4); c.fillRect(x0 - ov, top + rh * 0.18, x1 - x0 + 2 * ov, rh); } });
  if (o.line) K.clothLine(ctx, P, x + w * o.line[0], y - h * 0.78, x + w * o.line[1], y - h * 0.76, { n: o.line[2] || 3, h: h * 0.3, t, seed: (o.seed || 1) + 3, colors: [kit.cloth[0], kit.cloth[1], kit.cloth2, kit.cloth3] });
  if (o.awning) K.awning(ctx, P, d.x, d.y - d.h - d.w * 0.02, d.w * 2.0, h * 0.17, { kit: o.kit, colors: o.colors && o.colors.cloth, posts: d.h * 1.02, t, seed: o.seed });
  if (o.jug !== false) K.props.jug(ctx, P, d.x + d.w * 0.98, y + h * 0.02, h * 0.0044, { color: o.kit === 'mai' ? '#A8486A' : '#2FA89A' });
  if (o.pot !== false) K.props.plantPot(ctx, P, d.x - d.w * 1.12, y + h * 0.015, h * 0.0044, { seed: o.seed });
  return d;
};

/** a house being built: a low stepped brick wall, a door gap, a timber frame. (x, y) = bottom left. o: {wall (height share .42), seed} */
K.halfHouse = function (ctx, P, x, y, w, h, o = {}) {
  const r = K.rng(o.seed || 6), wh = h * (o.wall || 0.42), bw = w / 15, bh = wh / 7, gap = [0.58, 0.76], timber = (a, b, c, d, k = 0.03) => K.props.beam(ctx, P, x + a * w, y - b * h, x + c * w, y - d * h, h * k, { seed: r.int(1, 99) });
  P.blob(ctx, x + w / 2, y, w * 0.6, h * 0.06, '#1C5A3A', 0.4);
  timber(0.12, 0.3, 0.12, 0.98); timber(0.9, 0.3, 0.9, 0.98); timber(0.1, 0.94, 0.92, 0.94, 0.036); timber(0.45, 0.1, 0.45, 0.98); timber(0.14, 0.66, 0.3, 0.92, 0.02); timber(0.88, 0.66, 0.72, 0.92, 0.02);
  const cells = [], hAt = (u) => (u < 0.2 ? 7 : u < 0.42 ? 6 : u < gap[0] ? 5 : u < gap[1] ? 0 : u < 0.9 ? 4 : 6), base = new Path2D();
  for (let c = 0; c < 15; c++) { const n = hAt((c + 0.5) / 15); if (n) base.rect(x + c * bw - 0.5, y - n * bh, bw + 1, n * bh); }
  P.fill(ctx, base, '#D99A5C', { mottle: 0.5 });
  for (let j = 0; j < 7; j++) for (let i = -1; i < 15; i++) { const a = x + (i + (j % 2) * 0.5) * bw, u = (a + bw / 2 - x) / w; if (u < 0.01 || u > 0.99 || j >= hAt(u) || j >= hAt(u - 0.49 / 15) || j >= hAt(u + 0.49 / 15)) continue; cells.push([a + bw * 0.05, y - (j + 1) * bh + bh * 0.07, bw * 0.9, bh * 0.86, r()]); }
  for (const [lo, hi, c] of [[0, 0.4, '#F3C184'], [0.4, 0.75, '#EDB06C'], [0.75, 1, '#F8D69B']]) { const p = new Path2D(); cells.filter((q) => q[4] >= lo && q[4] < hi).forEach((q) => p.roundRect(q[0], q[1], q[2], q[3], bh * 0.16)); P.fill(ctx, p, c, { mottle: 0.5, grain: 1.1 }); }
  K.sponge(ctx, P, x + w * 0.28, y - wh * 0.4, w * 0.2, wh * 0.3, '#FFE9A8', 0.4, { seed: 2 });
};

/**
 * K.lane(S, o): adds a village lane to a set: houses on both sides, one pair per depth, with doors people can stand in, and a sandy road between.
 * o: {z: depths far to near ([2600, 1900, 1400, 1000]), y: foot of the nearest pair in home px (850), x: middle of the lane (960), gap: half width of the road at the nearest pair (300),
 *     w, h: size of the nearest houses (520, 400), kit, road (colour), seed, name ('lane'), cloths (washing lines over the lane, true)}.
 * Farther pairs are smaller and higher by perspective (horizon y 540). Returns, far to near, [{z, y, k (scale against the nearest pair), left: {x, y, w, h}, right: {...}}]: the doors, bottom centre, in home px of layer z.
 * To put people in a door or on the road, add a layer at that z after this call.
 */
K.lane = function (S, o = {}) {
  const zs = o.z || [2600, 1900, 1400, 1000], out = [], cx = o.x == null ? 960 : o.x, y0 = o.y || 850, nm = o.name || 'lane', last = zs[zs.length - 1];
  zs.forEach((z, i) => {
    const k = last / z, W = (o.w || 520) * k, H = (o.h || 400) * k, g = (o.gap || 300) * k, y = 540 + (y0 - 540) * k, sd = (o.seed || 40) + i * 7, Hs = [0, 1].map((n) => H * (0.86 + 0.3 * K.hash(i, n, sd))), L = { x: cx - g - W, doorX: 0.66, side: H * 0.16, doorW: 0.27 * H / Hs[0], doorH: 0.54 * H / Hs[0] }, R = { x: cx + g, doorX: 0.34, side: -H * 0.16, doorW: 0.27 * H / Hs[1], doorH: 0.54 * H / Hs[1] };
    const opt = (q, n) => { const m = (i + n) % 3; return { kit: o.kit, seed: sd + n, shadow: '#8A5A34', doorW: 0.27 * H / Hs[n], doorH: 0.54 * H / Hs[n], door: 'open', doorX: q.doorX, side: q.side, awning: m === 0, line: m === 1 ? (n ? [0.56, 0.96, 2] : [0.04, 0.44, 2]) : null, windows: [[n ? 0.76 : 0.24, 0.4, 0.13, 0.3, (i + n) % 2 ? 'arch' : 'rect']], jug: (i + n) % 2 === 0, pot: (i + n) % 2 === 1 }; };
    out.push({ z, y, k, left: K.heroDoor(L.x, y, W, Hs[0], L), right: K.heroDoor(R.x, y, W, Hs[1], R) });
    S.layer(z, nm + i, (ctx, P, env) => {
      K.ground(ctx, P, [[-3000, y - 5 * k], [cx - g * 1.4, y - 4 * k], [cx, y + 2 * k], [cx + g * 1.4, y - 4 * k], [5000, y - 5 * k]], 0, o.road || '#E3CB94', { color2: o.road ? K.dark(o.road, 0.08) : '#D6BA80', depth: 230 * k, light: '#F8EBC4', shade: '#B8935C', grain: 1.1 });
      for (const [q, n] of [[L, 0], [R, 1]]) {
        const f = n ? 1 : -1; for (const j of [2, 1]) { const X = q.x + f * j * (W * 1.02 + H * 0.14); if (env.vis(X + W / 2, y - H / 2, W)) K.heroHouse(ctx, P, X, y - 3 * k, W, H * (j === 1 ? 0.84 : 1.06), { ...opt(q, n), seed: sd + n * 3 + 40 * j, door: j === 1 ? 'plank' : null, awning: false, line: null, steps: j === 1 ? 1 : 0, jug: false, pot: false }); }
        K.heroHouse(ctx, P, q.x, y, W, Hs[n], { ...opt(q, n), t: env.t });
      }
      if (o.cloths !== false && i % 2 === 1) K.clothLine(ctx, P, cx - g, y - H * 0.8, cx + g, y - H * 0.78, { n: 4, h: H * 0.24, t: env.t, seed: sd, colors: K.KITS[o.kit || 'tano'].cloth.concat([K.KITS[o.kit || 'tano'].cloth2, '#E59D33']) });
      const r = K.rng(sd); for (let j = 0; j < 10; j++) K.tuft(ctx, cx + (j % 2 ? 1 : -1) * g * r.range(0.86, 1.02), y + r.range(3, 12) * k, r.range(10, 20) * k, j % 3 ? '#8FB95A' : '#5FA04C', { seed: j + sd });
    });
  });
  return out;
};
