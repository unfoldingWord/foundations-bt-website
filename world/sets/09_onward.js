// 09 onward: deep night. Four friends, one from each people, walk over a rise toward the lights on many hills.
import { K } from '../kit/index.js';

const H = 150, PX = 300;                                                      // set units: height of an adult, where the four walk
const at = (z, x, y) => [960 + (x * 1000) / z, 540 + (y * 1000) / z];         // set units at depth z → home px
const ridgeAt = (z, pts) => pts.map(([x, y]) => at(z, x, y));
const LAMP = '#FFB65C';

export default function (S) {
  // moonlight: a painted light plane along the back of each hill, with a dry-brushed lower edge. No blur: the hills must stay cut-paper shapes
  const moonlit = (ridge, a, env, w = 150) => (c, P) => K.emissive(() => {
    const v = env.view, x0 = Math.max(-1400, v.x0 - 60), x1 = Math.min(3400, v.x1 + 60), st = Math.max(24, w * 0.4), top = [], low = [], q = a * env.night, col = '#5FA79C', h = w * 0.34;
    for (let x = x0 - st; x <= x1 + st; x += st) { const X = Math.round(x / st) * st, y = K.ridgeY(ridge, X), n = K.noise1(X / (w * 2.6), 9 + w); top.push([X, y - 8]); low.push([X, y + h * K.smooth(0.22, 0.85, n)]); }
    const path = new Path2D(); path.moveTo(...top[0]); K.splineTo(path, top); path.lineTo(...low[low.length - 1]); K.splineTo(path, low.reverse()); path.closePath();
    c.fillStyle = K.rgba(col, q * 0.62); c.fill(path);
    for (const [X, y] of low) { const k = (y - K.ridgeY(ridge, X)) / h; if (k > 0.2) K.sponge(c, P, X, y, w * 0.6, h * 0.6 * k + 6, col, q * 0.42, { kind: 'dry', seed: Math.abs(X) | 0, rot: -0.06 }); }
  });
  // where the moon falls on a near slope: dry strokes of a lighter green, so that it never goes flat and black
  const sheen = (env, x0, y0, n, seed, a, H0 = 900) => (c, P) => K.emissive(() => { const v = env.view; P.wash(c, v.x0, y0 - 60, v.x0, y0 + 700, '#26605A', 0.2 * env.night, 0.44 * env.night); for (let i = 0; i < n * 2; i++) { const h = (k) => K.hash(i, seed, k), x = x0 + (h(1) - 0.5) * 2600, y = y0 + ((i + h(2)) / (n * 2)) * H0, g = 0.7 + 0.8 * (y - y0) / H0; if (env.vis(x, y, 420)) K.sponge(c, P, x, y, (190 + 190 * h(3)) * g, (58 + 50 * h(4)) * g, h(6) > 0.5 ? '#2F7567' : '#2A6A62', 0.62 * a * env.night, { kind: i % 4 ? 'sponge' : 'dry', seed: i, rot: 0.24 * (h(5) - 0.5) }); } });
  // dabs of the slope's own colour over the lower edge of a bush, so that it settles into the grass
  const foot = (env, ctx, P, x, y, w, h, k, col) => K.emissive(() => { for (let i = 0; i < 4; i++) K.sponge(ctx, P, x + (i / 3 - 0.5) * w * 0.86, y + h * 0.1 * K.hash(i, k, 1), w * 0.24, h * (0.16 + 0.1 * K.hash(i, k, 2)), col, 0.55 * env.night, { seed: k + i, kind: i % 2 ? 'dry' : 'sponge' }); });
  const mist = (ctx, P, ridge, dy, a, env, h = 46) => K.emissive(() => { for (let i = 0; i < 9; i++) { const x = -1300 + i * 560 + 160 * K.hash(i, 3, h) + K.sway(env.t, 14, 14, i * 0.3); P.blob(ctx, x, K.ridgeY(ridge, x) + dy, 520, h, '#3F8583', 0.55 * a * env.night); } });
  const hill = (ctx, P, env, ridge, color, color2, seed, o = {}) => {
    K.ground(ctx, P, ridge, 0, color, { color2, depth: o.depth || 170, inner: (c) => { moonlit(ridge, o.moon || 0.34, env, o.w)(c, P); if (o.sheen) sheen(env, 700, 880, 8, 13, 0.3, 500)(c, P); if (o.path) K.ribbon(c, P, o.path, '#D8D6A6'); } });
    K.hillMarks(ctx, P, ridge, { seed, depth: o.marks || 140, cell: o.cell || 150, size: o.size || 0.7, tree: o.tree || 0.18, treeH: o.treeH || [22, 46], treeColor: '#2F8058', bush: 0.25, tuft: 0.2, scallop: 0.16, avoid: o.avoid });
  };
  // a fire that people sit round, far away: the same celebration on another hill
  const fires = [];
  const fire = (name, z, x, y, s, ring, seed) => {
    fires.push({ z, x, y, s });
    const [X, Y] = at(z, x, y);
    S.light('fire_' + name, { at: [X, Y - 14 * s], z, r: (s * 170 * z) / 1000, power: 0.9, glow: 1, color: '#FFA94F' });
    return (ctx, P, env) => {
      const path = new Path2D(), front = new Path2D();
      ring.forEach((u, i) => { const b = i % 3 === 2; K.silhouette(b ? front : path, X + u * s, Y + (b ? 12 : -3) * s, 46 * s, seed + i, { raise: i % 4 === 1 ? 1 : 0, t: env.t }); });
      ctx.fillStyle = '#4C6A66'; ctx.fill(path);
      K.props.campfire(ctx, P, X, Y, s * 0.42, { t: env.t + seed, glow: false }); K.smoke(ctx, P, X, Y - 26 * s, 120 * s, env.t + seed, { w: 7 * s, alpha: 0.2 });
      ctx.fillStyle = '#2C4448'; ctx.fill(front);
    };
  };

  // ---------------- the sky takes the sparks: each one rises from the fire, slows, pales and stays as a star ----------------
  const RIM = [[-1400, -230], [-960, -300], [-829, -235], [-624, -325], [-398, -165], [-247, -200], [-60, -195], [82, -240], [247, -235], [411, -285], [560, -350], [700, -350], [836, -290], [960, -350], [1400, -300]];      // skyline of the backdrop's mountains
  const STARS = []; for (let i = 0; STARS.length < 84 && i < 400; i++) { const h = (k) => K.hash(i, 77, k), u = (h(1) - 0.5) * 2000, top = K.ridgeY(RIM, u) - 18, v = top - Math.pow(h(2), 0.8) * (700 + top); if (Math.hypot(u - 430, v + 340) > 95 && STARS.every((q) => Math.hypot(q[0] - u, q[1] - v) > 34)) STARS.push([u, v, h(3), h(4), h(5), h(6)]); }
  S.layer(5050, 'stars', (ctx, P, env) => {
    if (env.into <= 0.02 || env.night < 0.05) return;
    const c = env.cam, d = 5050 + S.origin[2] - c.z, tt = env.into * 4 + Math.max(0, env.s);
    ctx.save(); ctx.translate(960 + (c.x - S.origin[0]) / 5.05, 540 + (c.y - S.origin[1]) / 5.05); ctx.scale(d / 5050, d / 5050);      // like the moon, they stay where they are while we fly
    K.emissive(() => { for (const [u, v, a, b, e, g] of STARS) {
      const t0 = 0.1 + 2.6 * a, k = K.clamp((tt - t0) / (1.6 + 1.1 * b), 0, 1); if (k <= 0) continue;
      const up = 1 - Math.pow(1 - k, 2.4), x = u + (1 - up) * ((e - 0.5) * 260 + K.sway(env.t, 1.7 + b, 16, g)), y = v + (1 - up) * (300 + 260 * b), big = e > 0.8, r = (big ? 2.5 : 1.3 + 0.8 * g) * (1 + 0.7 * (1 - up)), al = K.smooth(0.35, 0.85, env.night) * K.smooth(0, 0.12, k) * (0.72 + 0.28 * K.sway(env.t, 2.4 + 2 * g, 1, b)), col = K.mix(a > 0.3 ? '#FFC766' : '#FF9E4A', g < 0.3 ? '#FFE9B8' : '#EEF8F2', K.smooth(0.55, 1, up));
      P.blob(ctx, x, y, r * 5, r * 5, col, (big ? 0.3 : 0.2) * al); ctx.fillStyle = K.rgba(col, al); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    } });
    ctx.restore();
  }, { lit: false, haze: 0 });

  // ---------------- the hills, far to near ----------------
  const h5 = ridgeAt(5000, [[-9000, -80], [-5200, -360], [-3700, -70], [-2300, -330], [-900, -30], [500, -350], [1700, -60], [3300, -440], [5200, -90], [9000, -260]]);
  S.layer(5000, 'hills5', (ctx, P, env) => {
    hill(ctx, P, env, h5, '#B4D6B4', '#7DB898', 3, { size: 0.5, cell: 120, treeH: [16, 30] });
    K.hillLights(ctx, P, h5, { t: env.t, seed: 9, spacing: 250, chance: 0.75, size: 1.9, spread: [44, 9], depth: [12, 48], n: [4, 11] });
    mist(ctx, P, h5, 100, 0.36, env);
  });
  const h4 = ridgeAt(4200, [[-9000, 60], [-4600, 160], [-3100, -90], [-1700, 170], [-300, -10], [900, 220], [2100, 20], [3300, 190], [4600, -40], [9000, 80]]);
  S.layer(4200, 'hills4', (ctx, P, env) => {
    hill(ctx, P, env, h4, '#9CCB90', '#5CA070', 5, { size: 0.6, cell: 130, treeH: [20, 38], path: [[1110, 572, 2], [1140, 590, 4], [1090, 606, 6], [1120, 630, 9], [1060, 660, 12]] });
    K.hillLights(ctx, P, h4, { t: env.t, seed: 21, spacing: 330, chance: 0.8, size: 2.4, spread: [60, 13], depth: [16, 62], n: [6, 15] });
    mist(ctx, P, h4, 105, 0.3, env);
  });
  // the lake under the moon
  const h3 = ridgeAt(3500, [[-9000, 330], [-4200, 210], [-2600, 330], [-1100, 250], [100, 400], [1700, 420], [3300, 300], [9000, 360]]);
  const shore = [[610, 700], [700, 683], [900, 674], [1160, 678], [1500, 672], [2000, 680], [2700, 672], [6200, 690], [6200, 830], [2400, 830], [1500, 830], [900, 800], [690, 760], [600, 724]];
  S.layer(3500, 'lake', (ctx, P, env) => {
    hill(ctx, P, env, h3, '#78B868', '#3F8A58', 7, { size: 0.7, cell: 140, treeH: [24, 46], avoid: (x, y) => x > 560 && y > 660 });
    K.hillLights(ctx, P, h3, { t: env.t, seed: 4, spacing: 380, chance: 0.75, size: 2.9, spread: [66, 13], depth: [16, 40], n: [6, 14], x1: 560 });
    K.hillLights(ctx, P, h3, { t: env.t, seed: 6, spacing: 300, chance: 0.6, size: 2.6, spread: [50, 6], depth: [10, 20], n: [5, 9], x0: 700 });
    K.bay(ctx, P, shore, { t: env.t, beach: 8, shallow: 8, ripples: 0.6 });
    const c = env.cam, mx = 960 + ((c.x - S.origin[0] + (430 * (S.origin[2] + 3500 - c.z)) / 1000) * 1000) / 3500;      // under the moon, wherever the camera is
    K.emissive(() => {
      const a = env.night; P.blob(ctx, mx, 716, 420, 40, '#8FD0C4', 0.3 * a); P.blob(ctx, mx, 712, 120, 40, '#D9F0DA', 0.3 * a);
      for (let i = 0; i < 40; i++) { const u = K.hash(i, 1, 5), y = 684 + 92 * u, w = 10 + 30 * K.hash(i, 2, 5) * (0.5 + u); ctx.fillStyle = K.rgba('#EAF6DF', a * (0.3 + 0.3 * K.sway(env.t, 2.2 + K.hash(i, 3, 5) * 2, 1, K.hash(i, 4, 5)))); ctx.beginPath(); ctx.ellipse(mx + (K.hash(i, 5, 5) - 0.5) * (50 + 150 * u), y, w * 0.6, 1.3, 0, 0, 6.3); ctx.fill(); }
for (const [x, w] of [[815, 1], [1010, 0.7], [1290, 1], [1720, 0.8]]) for (let i = 0; i < 7; i++) { const h = K.hash(i, x, 3), y = 682 + i * 4.6 + 2 * h; ctx.fillStyle = K.rgba('#FFC56E', a * 0.34 * (1 - i / 8)); ctx.beginPath(); ctx.ellipse(x + (h - 0.5) * (6 + i * 3) + K.sway(env.t, 2.6, 2, i * 0.3 + x), y, (4 + 7 * K.hash(i, x, 4)) * w, 1, 0, 0, 6.3); ctx.fill(); }
    });
  });
  const h2 = ridgeAt(2700, [[-9000, 420], [-3400, 330], [-2200, 440], [-1200, 390], [-300, 560], [600, 610], [1500, 540], [2300, 380], [3400, 420], [9000, 470]]);
  const f1 = fire('west', 2700, -372, 606, 0.5, [-62, -36, 44, 30, 66, -58, 84], 11), f2 = fire('east', 2700, 1530, 640, 0.6, [-70, -40, -30, 34, 58, 62], 31);
  S.layer(2700, 'hills2', (ctx, P, env) => {
    const T = (f, x, h, seed) => f(ctx, P, x, K.ridgeY(h2, x) + 6, h, { seed, color: '#2C7A54' });
    T(K.treeGroup, 250, 92, 3); T(K.teardrop, 640, 78, 5); T(K.treeGroup, 1950, 120, 8); T(K.roundTree, -260, 96, 9); T(K.teardrop, 1530, 84, 12);
    hill(ctx, P, env, h2, '#66AC5C', '#2F7C50', 11, { depth: 200, marks: 190, size: 0.9, treeH: [34, 62], avoid: (x, y) => y < 830 && (Math.abs(x - 822) < 130 || Math.abs(x - 1530) < 150), path: [[1030, 752, 4], [1062, 770, 8], [1010, 792, 12], [1050, 822, 18], [980, 870, 26]] });
    K.village(ctx, P, 330, 758, { rows: 2, rowH: 19, stepX: 44, scale: 0.29, xEnd: 500, gap: 0.45, seed: 21, lit: 0.45, vis: env.vis });
    K.village(ctx, P, 1810, 736, { rows: 5, rowH: 24, stepX: 36, scale: 0.38, xEnd: 2090, gap: 0.3, seed: 34, lit: 0.8, vis: env.vis, dir: -1 });
    for (const [x, y, w, h, k] of [[340, 764, 80, 17, 3], [452, 764, 90, 15, 5], [1800, 746, 100, 20, 6], [1700, 748, 90, 16, 7], [1590, 748, 110, 22, 8]]) K.bush(ctx, P, x, y, w, h, { seed: k, color: '#2C7A54' });
    K.hillLights(ctx, P, h2, { t: env.t, seed: 13, spacing: 520, chance: 0.6, size: 3.4, depth: [26, 60], n: [5, 10], x1: 200 }); K.hillLights(ctx, P, h2, { t: env.t, seed: 13, spacing: 520, chance: 0.7, size: 3.4, depth: [26, 60], n: [5, 10], x0: 2000 });
    f1(ctx, P, env); f2(ctx, P, env); mist(ctx, P, h2, 165, 0.2, env, 60);
  });
  S.light('glowW', { at: [415, 742], z: 2690, r: 300, power: 0.3, glow: 0.4, flicker: false }); S.light('glowE', { at: [1690, 720], z: 2690, r: 420, power: 0.5, glow: 0.7, flicker: false });
  // the near valley: dark and quiet, at the foot of our rise
  const h1 = ridgeAt(1900, [[-9000, 480], [-2600, 430], [-1700, 520], [-900, 610], [-100, 640], [700, 650], [1500, 560], [2200, 440], [9000, 480]]);
  S.layer(1900, 'valley', (ctx, P, env) => {
    const T = (f, x, h, seed, dy = 6) => f(ctx, P, x, K.ridgeY(h1, x) + dy, h, { seed, color: '#22694B' });
    T(K.shadeTree, 40, 190, 5); T(K.teardrop, 190, 130, 4); T(K.treeGroup, 1740, 170, 6); T(K.shadeTree, 2020, 220, 7); T(K.teardrop, 840, 74, 14); T(K.teardrop, -260, 170, 15);
    hill(ctx, P, env, h1, '#4F9A52', '#22684A', 17, { depth: 240, marks: 320, size: 1.1, treeH: [50, 90], tree: 0.1, moon: 0.2, sheen: true, path: [[905, 878, 8], [930, 900, 14], [880, 930, 22], [960, 980, 34], [900, 1060, 60]] });
    for (const [x, y, w, h, k] of [[560, 922, 120, 30, 3], [742, 918, 80, 26, 6]]) K.bush(ctx, P, x, y, w, h, { seed: k, color: '#22694B' });
  });

  // ---------------- the rise and the four who walk ----------------
  const rise = ridgeAt(1000, [[-7000, 760], [-1500, 640], [-900, 540], [-420, 410], [-60, 312], [220, 262], [480, 246], [820, 262], [1400, 330], [2400, 380], [7000, 420]]);
  const WAY = [[1262, 786, 34], [1262, 812, 46], [1246, 850, 62], [1290, 910, 84], [1236, 1000, 104], [1290, 1130, 130], [1240, 1400, 180], [1280, 2000, 310], [1240, 3400, 560], [1280, 7000, 1200]];
  const step = (env) => K.clamp(env.s + 1, -4, 9) * 3.2;                       // how far they have gone, in px: very slow
  const four = (env) => {
    const t = env.t, d = step(env), s = env.s, w = (ph) => K.act.walk(d * 5.2, H, { view: 'back', phase: ph });
    const y = (v) => 820 - d * 0.35 + v, base = { view: 'back', t, shadow: '#23583F' };
    const look = K.gesture(s, 1.6, 5.8, 0.8), point = K.gesture(s, 2.1, 5.4, 0.9);
    return [
      ['jima', 960 + PX + 96, y(-8), 1, { ...base, pose: w(0.55), dir: -1, headTurn: K.lerp(172, 88, look), armB: { a: [K.lerp(10, 82, point), K.lerp(16, 96, point)], hand: point > 0.4 ? 'point' : 'relaxed' } }],
      ['talu', 960 + PX - 104, y(-9), 0.96, { ...base, pose: w(0.3), dir: 1, headTurn: 90 }],
      ['maiMan', 960 + PX + 34, y(1), 1.04, { ...base, pose: w(0.8), dir: 1, headTurn: K.lerp(176, 142, look) }],
      ['curly', 960 + PX - 38, y(11), 0.98, { ...base, pose: { ...w(0), arms: 'lantern' }, dir: -1, headTurn: 165, prop: 'lantern' }],
    ].map(([n, X, Y, k, o]) => [n, X, Y, H * k * (1 - d * 0.0008), o]);
  };
  // Jima's orange scarf from behind (the kit draws it only on people seen from the front)
  const scarf = (ctx, P, a, t) => K.keep(0.95, () => {
    const u = a.scale, x = (a.shoulderF[0] + a.shoulderB[0]) / 2, y = (a.shoulderF[1] + a.shoulderB[1]) / 2, w = K.sway(t, 2.9, 1.2, 0.3), q = (pts) => K.spline(pts.map(([i, j]) => [x + i * u, y + j * u]), true, 0.9), c = '#F39A38', d = '#B0641F';
    P.fill(ctx, q([[-9, 0], [0, 0], [1 + w * 0.4, 18], [0 + w, 36], [-9 + w, 36], [-10 + w * 0.4, 18]]), c, { inner: (g) => P.wash(g, 0, y, 0, y + 14 * u, d, 0.6, 0) });
    P.fill(ctx, q([[-13, -9], [0, -6], [13, -9], [16, -2], [10, 4], [0, 7], [-10, 4], [-16, -2]]), c, { inner: (g) => { P.wash(g, 0, y - 2 * u, 0, y + 8 * u, d, 0, 0.5); P.line(g, [[x - 14 * u, y - 4 * u], [x, y + u], [x + 14 * u, y - 5 * u]], d, 0.9 * u, 0.6); } });
  });
  // her long curls from behind (the kit's back view is one smooth shape that reads as a cap)
  const curls = (ctx, P, a, t) => K.keep(0.9, () => {
    const u = a.scale, [hx, hy] = a.head, path = new Path2D(), dk = '#34202F', lt = '#6A4350', w = K.sway(t, 3.4, 0.7, 0.2), rows = [[-16, 9, 3], [-9, 14, 4], [-1, 16.5, 5], [7, 18, 5], [15, 19.5, 5], [23, 20.5, 6], [31, 20, 6], [38, 16, 5]], at = [];
    rows.forEach(([dy, hw, n], j) => { for (let i = 0; i < n; i++) { const q = n > 1 ? (i / (n - 1)) * 2 - 1 : 0, r = (4.6 + 2 * K.hash(i, j, 12)) * u, x = hx + (q * (hw - 4) + (dy > 10 ? w : 0)) * u, y = hy + (dy + 3 * K.hash(j, i, 13) - 2 * q * q) * u; path.moveTo(x + r, y); path.arc(x, y, r, 0, 6.3); at.push([x, y, r, i + j]); } });
    P.fill(ctx, path, dk, { mottle: 0.4, inner: (c) => { for (const [x, y, r, k] of at) if (k % 3) { const m = k % 2 ? 1 : -1, e = 0.5 * K.hash(k, Math.round(r * 9), 2); P.line(c, [[x - m * r * 0.8, y - r * (0.5 - e)], [x + m * r * 0.15, y - r * 0.35], [x + m * r * 0.4, y + r * 0.3], [x - m * r * 0.35, y + r * (0.9 + e)]], lt, r * 0.17, 0.6); } } });
  });
  const lampAt = (env) => { const q = four(env)[3], a = K.personAt(q[1], q[2], q[3], K.cast(q[0], q[4])).handB; return [a[0], a[1] + 14]; };
  S.layer(1000, 'four', (ctx, P, env) => {
    K.ground(ctx, P, rise, 0, '#4B9A56', { color2: '#358359', depth: 260, inner: (c) => { moonlit(rise, 0.26, env, 200)(c, P); sheen(env, 1300, 860, 8, 3, 0.3)(c, P); K.road(c, P, WAY, { color: '#C9C795', seed: 5 }); } });
    K.hillMarks(ctx, P, rise, { seed: 23, depth: 420, cell: 150, size: 1, tuft: 0.7, bush: 0.3, rock: 0.14, flower: 0.2, scallop: 0.08, avoid: (x, y) => Math.abs(x - 1255) < 130 + (y - 800) * 0.4 });
    const L = lampAt(env); K.emissive(() => { P.blob(ctx, L[0], 826, 170, 30, '#D9A050', 0.4 * env.lamp); });
    for (const [n, X, Y, h, o] of four(env)) {
      const who = K.cast(n, { ...o, glow: { at: L, reach: 210, power: n === 'maiMan' ? 0.35 : 0.6 } }); K.person(ctx, P, X, Y, h, who);
      if (n === 'jima') scarf(ctx, P, K.personAt(X, Y, h, who), env.t);
      if (n === 'curly') curls(ctx, P, K.personAt(X, Y, h, who), env.t);
    }
    for (const [x, w, h, k] of [[1000, 90, 26, 1], [1120, 60, 18, 2], [1470, 110, 30, 3], [1590, 90, 24, 4], [900, 120, 34, 5], [1760, 150, 40, 6]]) { const y = K.ridgeY(rise, x) + 30; K.grass(ctx, P, x + 10, y, w, h * 1.5, { seed: k, t: env.t, colors: ['#1F6B4A', '#2C7F4E', '#175540'] }); K.fgBush(ctx, P, x, y + 6, w * 1.15, h, { seed: k, flowers: k % 3, t: env.t, color: '#469C6A', dark: '#32795A' }); foot(env, ctx, P, x, y + 6 + h * 0.14, w * 1.15, h, k, '#326F66'); }
  }, { near: 20 });
  S.light('lantern', { at: lampAt, z: 1000, r: 190, power: 0.8, glow: 1, color: LAMP });
  // ---------------- grass and bushes close to us ----------------
  const lawn = ridgeAt(700, [[-5000, 250], [-1000, 262], [-640, 240], [-330, 262], [-120, 330], [120, 392], [330, 372], [470, 290], [640, 232], [900, 250], [1500, 240], [5000, 260]]);
  const plants = (env, X, Y, P, ctx, list, color) => { for (const [x, dy, w, h, k, f] of list) if (env.vis(x, Y(x) + dy, w)) { const y = Y(x) + dy; if (f < 0) K.grass(ctx, P, x, y, w, h, { seed: k, t: env.t, colors: ['#1F6B4A', '#2C7F4E', '#175540'] }); else if (f > 90) K.rocks(ctx, P, x, y, w, k); else { K.fgBush(ctx, P, x, y, w, h, { seed: k, flowers: f, kind: k % 2 ? 'blades' : 'lobes', t: env.t, color, dark: K.mix(color, '#174F41', 0.55), skirt: 0.12 });
    if (f >= 0 && f < 91) foot(env, ctx, P, x, y + h * 0.14, w, h, k, '#1C4C48'); } } };
  const below = (ridge) => { const q = new Path2D(), n = ridge.length; q.moveTo(ridge[0][0], 9000); q.lineTo(...ridge[0]); K.splineTo(q, ridge); q.lineTo(ridge[n - 1][0], 9000); q.closePath(); return q; };      // a path runs on over the folds of a slope, in one piece
  // more bushes, grass and stones farther down a slope, in uneven rows, larger toward us and clear of the path at X
  const scatter = (seed, X, rows, x0, x1, path) => rows.flatMap(([dy, w, gap]) => { const out = []; for (let x = x0, i = 0; x < x1; x += gap, i++) { const h = (k) => K.hash(i, seed + dy, k), px = x + h(1) * gap * 0.7, ww = w * (0.75 + 0.5 * h(2)), q = h(3); if (Math.abs(px - X) < ww * 0.55 + path + dy * 0.1) continue; out.push([px, dy + h(4) * w * 0.5, q > 0.86 ? ww * 0.4 : ww, ww * (q < 0.2 ? 0.44 : 0.33), seed * 50 + i + dy, q > 0.86 ? 99 : q < 0.2 ? -1 : 3 + ((q * 40) | 0) % 4]); } return out; });
  S.layer(700, 'front', (ctx, P, env) => {
    const X = env.aspect === 'm' ? 1390 : 1300, Y = (x) => K.ridgeY(lawn, x);
    K.ground(ctx, P, lawn, 0, '#3B8A54', { color2: '#317F58', depth: 340, inner: (c) => { moonlit(lawn, 0.34, env, 170)(c, P); sheen(env, 1250, 960, 12, 5, 0.38)(c, P); } });
    if (env.aspect === 'm') { const fold = [[-3000, 1660], [300, 1600], [900, 1670], [1500, 1690], [2200, 1590], [5000, 1640]]; K.ground(ctx, P, fold, 0, '#3B8A54', { color2: '#317F58', depth: 340, inner: (c) => { moonlit(fold, 0.3, env, 170)(c, P); } }); }
    ctx.save(); ctx.clip(below(lawn)); K.road(ctx, P, [[X + 12, 1000, 84], [X + 12, 1070, 96], [X + 4, 1130, 112], [X - 40, 1260, 142], [X + 46, 1430, 164], [X - 30, 1660, 196], [X + 60, 2000, 262], [X - 40, 2700, 380], [X, 4200, 680], [X, 8000, 1400]], { color: '#C9C795', seed: 6 }); ctx.restore();
    for (const [d, w, h, k] of [[-80, 74, 34, 1], [84, 90, 40, 2], [-52, 34, 17, 3], [54, 30, 15, 4]]) K.grass(ctx, P, X + d, Y(X + d) + 8, w, h, { seed: k, t: env.t, colors: ['#2C7F4E', '#3B8A54', '#1F6B4A'] });
    plants(env, X, Y, P, ctx, [[330, 16, 240, 70, 1, 5], [470, 30, 150, 80, 2, -1], [600, 40, 190, 52, 3, 4], [760, 34, 130, 60, 4, -1], [900, 40, 200, 50, 5, 4], [1060, 22, 90, 40, 6, -1], [1110, 34, 110, 30, 7, 3], [1610, 22, 160, 90, 8, -1], [1720, 34, 260, 86, 9, 6], [1900, 26, 180, 90, 10, -1], [2060, 30, 260, 80, 11, 5], [60, 20, 260, 76, 12, 5], [-240, 20, 280, 84, 13, 5], [2400, 24, 280, 80, 14, 4],
      [1540, 210, 220, 62, 15, 4], [1010, 230, 240, 66, 16, 4], [700, 300, 300, 90, 17, 5], [1130, 130, 74, 46, 18, 99], [1880, 300, 320, 100, 19, 6], [1560, 380, 120, 60, 20, -1], [1700, 420, 90, 60, 21, 99], [1020, 480, 300, 96, 22, 5], [1120, 420, 110, 54, 23, -1], [420, 480, 340, 110, 24, 5], [1660, 640, 320, 110, 25, 6], [1000, 760, 340, 120, 26, 6], [2200, 560, 360, 120, 27, 5], [100, 640, 360, 120, 28, 5]], '#48A071');
    if (env.aspect === 'm') plants(env, X, Y, P, ctx, scatter(3, X, [[170, 190, 230], [330, 230, 250], [500, 260, 280], [700, 290, 310], [940, 330, 360], [1250, 390, 430], [1650, 460, 520]], 500, 2300, 110), '#48A071');
  }, { near: 20 });
  // two trees and dark bushes at the foot of the rise: the camera passes between them
  const gate = ridgeAt(1000, [[-7000, 250], [-1500, 270], [-900, 262], [-420, 360], [-80, 470], [200, 500], [520, 450], [900, 320], [1300, 276], [2200, 290], [7000, 250]]);
  S.layer(-150, 'gate', (ctx, P, env) => {
    const Y = (x) => K.ridgeY(gate, x), X = env.aspect === 'm' ? 1208 : 1124;
    K.treeGroup(ctx, P, 452, Y(452) + 14, 250, { n: 3, seed: 5, color: '#1C5B45' }); K.teardrop(ctx, P, -230, Y(-230) + 14, 330, { seed: 9, color: '#1C5B45' }); K.teardrop(ctx, P, 2010, Y(2010) + 14, 400, { seed: 4, shape: 'fat', color: '#1C5B45' }); K.teardrop(ctx, P, 2190, Y(2190) + 14, 270, { seed: 12, color: '#1C5B45' });
    K.ground(ctx, P, gate, 0, '#3A8652', { color2: '#2E7A55', depth: 260, inner: (c) => { moonlit(gate, 0.26, env, 200)(c, P); sheen(env, 1100, 900, 20, 7, 0.42, 1900)(c, P); } });
    if (env.aspect === 'm') { const fold = [[-3000, 1740], [300, 1680], [900, 1750], [1500, 1770], [2200, 1670], [5000, 1720]]; K.ground(ctx, P, fold, 0, '#3A8652', { color2: '#2E7A55', depth: 340, inner: (c) => { moonlit(fold, 0.3, env, 200)(c, P); } }); }
    ctx.save(); ctx.clip(below(gate)); K.road(ctx, P, [[X, 990, 76], [X, 1050, 86], [X - 34, 1160, 110], [X + 40, 1330, 146], [X - 40, 1660, 214], [X + 60, 2300, 340], [X - 40, 4200, 720], [X, 8000, 1500]], { color: '#C9C795', seed: 9 }); ctx.restore();
    for (const [d, w, h, k] of [[-74, 74, 34, 1], [78, 90, 40, 2], [-46, 34, 17, 3], [48, 30, 15, 4]]) K.grass(ctx, P, X + d, Y(X + d) + 8, w, h, { seed: k, t: env.t, colors: ['#2C7F4E', '#3B8A54', '#1F6B4A'] });
    plants(env, X, Y, P, ctx, [[-60, 30, 380, 120, 1, 6], [260, 36, 300, 96, 2, 5], [430, 40, 160, 90, 3, -1], [600, 60, 260, 80, 4, 5], [820, 50, 150, 70, 5, -1], [900, 90, 170, 50, 6, 3], [1360, 60, 170, 70, 7, -1], [1480, 70, 260, 76, 8, 5], [1720, 50, 330, 110, 9, 6], [1980, 40, 340, 116, 10, 5], [2260, 40, 360, 120, 11, 5], [700, 240, 340, 120, 12, 6], [1500, 260, 340, 120, 13, 6], [880, 420, 300, 100, 14, 4], [1420, 470, 260, 90, 15, 4], [600, 480, 260, 110, 16, -1], [1700, 420, 170, 110, 17, 99], [380, 640, 460, 160, 18, 7], [1640, 700, 460, 160, 19, 7], [840, 700, 200, 120, 20, 99], [1440, 860, 260, 130, 21, -1], [560, 960, 520, 180, 22, 7], [1720, 1080, 520, 190, 23, 6], [860, 1250, 300, 150, 24, -1], [1560, 1400, 560, 200, 25, 6], [500, 1500, 600, 210, 26, 6]], '#419668');
    plants(env, X, Y, P, ctx, scatter(7, X, [[170, 260, 400], [360, 320, 440], [600, 380, 500], [880, 440, 560], [1250, 520, 680]], -1500, 3700, 90), '#419668');
  }, { dist: 1000, near: 24 });

  // ---------------- the way here: up from the fire; its sparks climb with us, thin out and turn into stars ----------------
  const crest = ridgeAt(1000, [[-7000, 120], [-2300, 60], [-1300, 150], [-500, 236], [0, 262], [420, 240], [1200, 130], [2100, 50], [3000, 110], [7000, 90]]);
  S.layer(-2300, 'crest', (ctx, P, env) => {
    const T = (f, x, h, seed) => f(ctx, P, x, K.ridgeY(crest, x) + 12, h, { seed, color: '#22694B' });
    T(K.shadeTree, -260, 380, 3); T(K.teardrop, 90, 260, 5); T(K.shadeTree, 2330, 420, 7); T(K.treeGroup, 1980, 280, 8); T(K.teardrop, 2800, 300, 9);
    K.ground(ctx, P, crest, 0, '#4B8F50', { color2: '#2F7D55', depth: 260, inner: (c) => { moonlit(crest, 0.34, env, 220)(c, P); sheen(env, 1000, 800, 10, 9, 0.36)(c, P); K.road(c, P, [[972, 760, 30], [968, 830, 44], [940, 920, 68], [1010, 1080, 116], [900, 1400, 220], [1000, 2000, 390], [960, 3600, 760], [1000, 8000, 1700]].map(([x, y, w]) => [x + (env.aspect === 'm' ? 52 : 0), y, w]), { color: '#C9C795', seed: 8 }); } });
    K.hillMarks(ctx, P, crest, { seed: 41, depth: 460, cell: 160, bush: 0.4, tuft: 0.7, rock: 0.14, flower: 0.2, avoid: (x, y) => Math.abs(x - 980) < 110 + (y - 800) * 0.5 });
    plants(env, 980, (x) => K.ridgeY(crest, x), P, ctx, [[640, 60, 230, 70, 1, 4], [1330, 70, 240, 74, 2, 4], [380, 150, 280, 90, 3, 5], [1620, 170, 300, 96, 4, 5], [760, 200, 130, 70, 5, -1], [1220, 210, 120, 80, 6, 99], [560, 330, 330, 110, 7, 6], [1420, 360, 340, 110, 8, 6], [120, 340, 360, 120, 9, 5], [1950, 380, 380, 120, 10, 5], [1220, 560, 240, 120, 11, -1], [620, 620, 420, 140, 12, 6], [1560, 700, 440, 150, 13, 6], [240, 760, 480, 160, 14, 6], [700, 980, 260, 150, 15, 99], [1400, 1040, 480, 170, 16, 6], [420, 1200, 540, 190, 17, 6], [1300, 1500, 560, 200, 18, 6]], '#419668');
  }, { dist: 1000, near: 18 });
  const embers = (z, n, seed, star) => S.layer(z, 'embers' + seed, (ctx, P, env) => {
    const a0 = K.smooth(0, 0.12, env.into) * (1 - K.smooth(0.6, 2.2, env.s)); if (a0 < 0.01) return;
    K.emissive(() => { for (let i = 0; i < n; i++) {
      const h = (k) => K.hash(i, seed, k), u = K.loop(env.t, 5 + 4 * h(1), h(2)), a = a0 * K.smooth(0, 0.15, u) * (1 - K.smooth(0.7, 1, u)); if (a < 0.02) continue;
      const x = 960 + (h(3) - 0.5) * 2300 + K.sway(env.t, 3 + 2 * h(4), 22, h(5)), y = 900 - 1300 * h(6) - 240 * u, r = (1.6 + 2.6 * h(7) * h(7)) * (1 - 0.3 * u);
      const col = K.mix(i % 3 ? '#FFD27A' : '#FF9E4A', '#EEF6E6', star); if (h(7) > 0.55) P.blob(ctx, x, y, r * 5, r * 5, col, 0.3 * a); ctx.fillStyle = K.rgba(col, a); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    } });
  }, { dist: 1000, lit: false, haze: 0 });
  embers(-5200, 90, 1, 0); embers(-4400, 80, 2, 0.08); embers(-3600, 70, 3, 0.25); embers(-2800, 56, 4, 0.5); embers(-1800, 40, 5, 0.75); embers(-700, 26, 6, 1);

  // ---------------- shots ----------------
  const who = { at: [960 + PX, 745], z: 1000, h: H };
  S.shot('d', 'in', { x: 60, y: 110, z: -900 });
  S.shot('d', 'hero', { ...who, size: 0.17, screen: [0.64, 0.72], sy: -0.02 });
  S.shot('d', 'out', { ...who, size: 0.182, screen: [0.64, 0.78], sy: -0.02 });
  S.shot('m', 'in', { x: 200, y: 110, z: -900, sy: -0.12 });
  S.shot('m', 'hero', { ...who, size: 0.1, screen: [0.5, 0.46], sy: -0.18 });
  S.shot('m', 'out', { ...who, size: 0.106, screen: [0.5, 0.5], sy: -0.18 });
}
