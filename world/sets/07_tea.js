// 07 tea: the tea farms of Tano at golden hour. A hillside of tea rows climbs to the right; at the edge of the field, beside a bench with a kettle and cups,
// two Mai and two Tano leaders talk while the pickers work. The way in is the footpath up the hill between the first rows; the way out is over the low saddle on the left.
import { K } from '../kit/index.js';

const EARTH = '#EBCF96', TEAK = ['#5FAE4A', '#2C7546', '#BFDF66', '#1F6542'], SHADE = '#235B3E';
// ridges and roads are written in world units (x, y of the set) so that the hillside is one slope over all the layers
const at = (d, x, y) => [960 + (x * 1000) / d, 540 + (y * 1000) / d], ridgeAt = (d, pts) => pts.map(([x, y]) => at(d, x, y));
// THE FOOTPATH. Each layer's piece of it follows the line on which the crest of the next nearer layer slides over it while the camera flies by,
// at the width the path has there: so the pieces meet at every moment of the flight. [x, y, width]; the first point lies behind the crest. [16:9, 9:16] where the two cameras differ
const roadAt = (d, pts) => pts.map(([x, y, w]) => [...at(d, x, y), (w * 1000) / d]);
const WAY = {
  way3: roadAt(1000, [[-296, 500, 88], [-300, 545, 104], [-318, 660, 130], [-300, 900, 200], [-360, 1400, 330], [-460, 2900, 700]]),
  way2: roadAt(1000, [[-150, 380, 88], [-165, 425, 104], [-196, 560, 116], [-240, 695, 133], [-278, 792, 146], [-310, 950, 167], [-352, 1171, 200], [-405, 1383, 233], [-500, 1802, 302], [-620, 2900, 480]]),
  way1: roadAt(1000, [[-56, 290, 86], [-66, 335, 104], [-90, 430, 114], [-112, 540, 129], [-131, 635, 144], [-150, 742, 165], [-174, 832, 188], [-200, 992, 230], [-290, 1408, 343], [-420, 2900, 640]]),
  front: roadAt(740, [[-26, 214, 84], [-22, 244, 90], [2, 340, 108], [-3, 441, 130], [-14, 501, 142], [-26, 545, 158], [-42, 605, 191], [-75, 772, 262], [-125, 984, 340], [-280, 1620, 575], [-420, 2600, 800]]),
  yard: [roadAt(1000, [[-34, 270, 150], [-36, 320, 134], [-44, 376, 143], [-50, 424, 160], [-60, 520, 184], [-110, 700, 230]]), roadAt(1000, [[-120, 270, 170], [-140, 318, 150], [-160, 352, 164], [-184, 420, 180], [-210, 700, 240]])],
  rows: roadAt(1380, [[-180, 204, 62], [-190, 234, 72], [-206, 300, 92], [-198, 372, 104], [-214, 520, 140], [-240, 900, 210], [-300, 2200, 460]]),
  slope: [roadAt(2050, [[-200, 96, 30], [-190, 126, 36], [-120, 180, 52], [-128, 236, 72], [-230, 292, 92], [-316, 346, 108], [-334, 382, 118], [-290, 416, 124], [-262, 470, 134], [-270, 900, 200], [-300, 2200, 420]]),
    roadAt(2050, [[-200, 96, 30], [-190, 126, 36], [-126, 170, 48], [-160, 220, 66], [-300, 268, 92], [-420, 306, 117], [-390, 346, 122], [-292, 394, 128], [-262, 470, 134], [-270, 900, 200], [-300, 2200, 420]])],
  mid: roadAt(3100, [[80, 40, 26], [60, 76, 32], [-70, 108, 44], [-230, 152, 60], [-318, 192, 74], [-290, 232, 80], [-207, 280, 86], [-150, 420, 104], [-200, 640, 124], [-240, 880, 150], [-200, 2600, 380]]),
  far: roadAt(4500, [[440, 30, 9], [300, 62, 18], [140, 84, 32], [90, 106, 44], [150, 132, 47], [200, 160, 50], [250, 310, 58], [160, 520, 84], [270, 900, 130], [120, 1500, 190], [200, 2900, 380]]),
};
const HOME = WAY.mid.slice(3, 10).reverse().map(([x, y]) => [x, y]);   // two pickers walk home along this stretch of the road
/** where a road runs at height y: [x, half the width of the gap in the rows] */
const roadGap = (rd, k = 0.5, more = 12) => (y) => { let i = 0; while (i < rd.length - 2 && rd[i + 1][1] < y) i++; const a = rd[i], b = rd[i + 1], u = K.clamp((y - a[1]) / (b[1] - a[1])); return [K.lerp(a[0], b[0], u), K.lerp(a[2], b[2], u) * k + more]; };

/** grass and low growth along the crest of a layer, so that its edge is never a ruled line. One path per colour: cheap */
function fringe(ctx, env, ridge, h, seed, gap, colors = ['#7DB04C', '#C6D66A']) {
  const a = new Path2D(), b = new Path2D(), st = h * 1.5;
  for (let i = Math.floor((env.view.x0 - st) / st); i * st < env.view.x1 + st; i++) {
    const x = (i + K.hash(i, 1, seed)) * st, y = K.ridgeY(ridge, x) + h * 0.12, q = K.noise1(x / (h * 7), seed); if (gap && Math.abs(x - gap[0]) < gap[1] + h * 0.3) continue;
    if (q > 0.36) { const w = h * (0.9 + 1.5 * K.hash(i, 2, seed)), t = h * (0.2 + 0.5 * q); a.moveTo(x - w, y + h * 0.2); a.bezierCurveTo(x - w * 0.8, y - t, x - w * 0.1, y - t * 1.3, x + w * 0.2, y - t * 0.7); a.bezierCurveTo(x + w * 0.5, y - t, x + w * 0.9, y - t * 0.6, x + w, y + h * 0.2); a.closePath(); }
    const n = 2 + Math.floor(K.hash(i, 3, seed) * 4); for (let j = 0; j < n; j++) { const L = h * (0.5 + 0.8 * K.hash(i, 4 + j, seed)), lean = (j - (n - 1) / 2) * 0.26 + (K.hash(i, 9 + j, seed) - 0.5) * 0.3 + K.sway(env.t, 3.3, 0.04, x / 200), X = x + j * h * 0.13; (j % 2 ? b : a).addPath(K.taper([[X, y + h * 0.1], [X + lean * L * 0.4, y - L * 0.6], [X + lean * L, y - L]], h * 0.1, 0.7)); }
  }
  ctx.save(); ctx.fillStyle = colors[0]; ctx.fill(a, 'nonzero'); ctx.fillStyle = colors[1]; ctx.fill(b, 'nonzero'); ctx.restore();
}
/** a plot planted this season: brown earth with one seedling beside the other. A field is planted, tended, harvested, and then tended again */
function seedlings(ctx, P, env, q, x0, x1, seed) {
  const furrow = new Path2D(), lo = new Path2D(), hi = new Path2D(), st = q.h * 0.46, a = Math.max(x0, env.view.x0 - st), b = Math.min(x1, env.view.x1 + st);
  if (b < a) return;
  for (let i = Math.ceil(a / st); i * st < b; i++) {
    const x = (i + 0.4 * K.hash(i, 1, seed)) * st, r = q.h * (0.1 + 0.07 * K.hash(i, 2, seed)), y = q.y(x); furrow.addPath(K.blob(x, y + r * 0.25, st * 0.6, q.h * 0.11, 8, 0.2, seed + i)); if (K.hash(i, 5, seed) < 0.1) continue;
    for (const [d, L] of [[-0.75, 1.5], [-0.3, 2.3], [0.2, 2.6], [0.65, 1.7]]) (d === -0.3 ? hi : lo).addPath(K.taper([[x, y + r * 0.2], [x + d * r * 1.3, y - L * r * 0.6], [x + d * r * 2.2, y - L * r]], r * 0.75, 0.6));   // a few leaves on a short stem
  }
  ctx.save(); ctx.fillStyle = K.rgba('#8F6540', 0.5); ctx.fill(furrow, 'nonzero'); ctx.restore(); P.fill(ctx, lo, '#4C9446', { mottle: 0.4, rule: 'nonzero' }); P.fill(ctx, hi, '#BEDB62', { mottle: 0.2, rule: 'nonzero' });
}
/** tea rows on a slope with the footpath through them and people between them. road: a WAY; who[i] = draw(row, y) for somebody standing behind row i; young = [x0, x1]: seedlings there */
function field(ctx, P, env, ridge, o) {
  const rows = K.teaRowsAt(ridge, o), n = o.shadeRows || rows.length, foot = o.depth || 300, C = o.colors || TEAK, rd = o.road, gap = rd && roadGap(rd, 0.56, 6), V = env.view;
  K.ground(ctx, P, ridge, 0, o.color || '#CFE27A', { color2: o.color2 || '#5DA24A', depth: foot, brush: 0.6, light: '#EDEB98', inner: (c) => {
    if (o.young) {                                                       // the bare earth of the new plot, uneven at its sides
      const p = new Path2D(), top = (x) => rows[0].y(x) - rows[0].h * 0.4 + 12 * K.noise1(x / 60, 5), a = o.young[0], L = [], B = [];
      for (let y = 40; y < 2600; y += 45) { const wob = (k) => y * 0.1 * (K.noise1(y / 95, k) - 0.5) + 26 * (K.noise1(y / 60, k + 1) - 0.5); L.push([a - y * 0.16 + wob(3), top(a) + y]); const g = gap(top(o.young[1]) + y); B.push([Math.min(o.young[1] + y * 0.2, g[0] - g[1] - 16) + wob(8), top(o.young[1]) + y]); }
      const T = []; for (let x = a; x <= o.young[1]; x += 60) T.push([x, top(x)]);
      P.fill(c, K.spline([...T, ...B, ...L.reverse()], true, 0.8), '#C9A06A', { mottle: 0.7, streak: 0.2 });
    }
    if (rd) K.road(c, P, rd, { color: EARTH, grass: true, seed: o.seed });
  } });
  if (o.fringe !== 0) { const g = gap && gap(K.ridgeY(ridge, rd[1][0])); fringe(ctx, env, ridge, o.fringe || 12, o.seed || 1, g && [g[0], g[1]], o.edge); }
  rows.forEach((q, i) => {
    if (o.hide && Math.min(q.y(V.x0), q.y((V.x0 + V.x1) / 2), q.y(V.x1)) - q.h * 2.5 > o.hide) return;   // behind the crest of a nearer layer
    const Y = [q.y(V.x0), q.y((V.x0 + V.x1) / 2), q.y(V.x1)]; if (Math.min(...Y) - q.h * 2.5 > V.y1 + 60 || Math.max(...Y) + q.h < V.y0) return;   // outside the picture
    if (o.who && o.who[i]) o.who[i](q);
    const u = K.clamp(Math.min(1, i / (n * 1.1))), colors = [K.mix(K.mix(C[0], C[2], 0.4), C[1], u * (o.deep || 0.6)), K.mix(C[1], C[0], 0.6 * (1 - u)), K.mix(C[2], '#FBE27A', 0.62 * (1 - 0.6 * u)), C[3]], base = { colors, seed: (o.seed || 1) * 31 + i, gaps: o.gaps == null ? 0.35 : o.gaps, t: env.t, detail: o.detail };
    if (!gap) return K.teaRow(ctx, P, q.y, q.h, base);
    let g = gap(q.y(960)); g = gap(q.y(g[0]) - q.h * 0.3); const L = g[0] - g[1], B = g[0] + g[1];
    if (o.young && i < 12) { const off = q.y(o.young[0]) - rows[0].y(o.young[0]); seedlings(ctx, P, env, q, o.young[0] - off * 0.13 + 14, Math.min(o.young[1] + off * 0.17, L - q.h * 0.5) - 10, i * 40 + 7); K.teaRow(ctx, P, q.y, q.h, { ...base, x1: o.young[0] - off * 0.16 - q.h * 0.7 }); } else K.teaRow(ctx, P, q.y, q.h, { ...base, x1: L });
    K.teaRow(ctx, P, q.y, q.h, { ...base, x0: B });
  });
  if (o.dusk) { ctx.save(); const p = new Path2D(); p.moveTo(V.x0 - 50, 5000); for (let x = V.x0 - 50; x <= V.x1 + 50; x += 30) p.lineTo(x, K.ridgeY(ridge, x) + 3); p.lineTo(V.x1 + 50, 5000); p.closePath(); ctx.clip(p); o.dusk(); ctx.restore(); }
  return rows;
}
// the long soft shadows of a group in the last light: the sun is low on the left and a little beyond them. list: [x, y, length, width]; one path, so that they do not darken each other
function longShadows(ctx, P, list) {
  const p = new Path2D();
  for (const [x, y, h, w] of list) { p.addPath(K.taper([[x - h * 0.06, y - h * 0.02], [x + h * 0.45, y + h * 0.13], [x + h * 0.95, y + h * 0.3], [x + h * 1.3, y + h * 0.42]], h * 0.17 * w, 0.45, h * 0.13 * w)); P.blob(ctx, x + h * 0.08, y + h * 0.01, h * 0.24 * w, h * 0.045, '#5B4A3A', 0.4); }
  ctx.save(); ctx.fillStyle = K.rgba('#5C4636', 0.36); ctx.fill(p, 'nonzero'); ctx.restore();
}
const SUN = { side: -1, color: '#FFD58A', power: 0.62 };
const picker = (ctx, P, env, x, y, h, who, o = {}) => K.person(ctx, P, x, y, h, { ...who, ...K.act.pick(env.t, { phase: o.phase || 0, period: o.period || 2.6 }), dir: o.dir || 1, t: env.t, shadow: false, glow: SUN, ...(o.more || {}) });

// ---------------- the four at the field's edge ----------------
const H = 226, WX = (env) => (env.aspect === 'm' ? 1604 : 1460);   // WX: the woman at the trays; on the phone she kneels outside the hero picture, or its edge would cut her
function leaders(ctx, P, env) {
  const s = env.s, t = env.t, showing = K.gesture(s, 1.5, 6.2, 0.9), hope = K.smooth(2.4, 4, s), sh = '#8A6A44';
  const x = { maiElder: 966, elder: 1064, curly: 1178, maiWoman: 1284 }, y = 804;
  const wx = WX(env);
  longShadows(ctx, P, [[x.maiElder, y, H, 1.1], [x.elder, y + 4, H, 1.15], [x.maiWoman, y, H, 1], [x.curly, y + 16, H * 0.7, 1.5], [wx, 816, H * 0.62, 1.5]]);
  K.person(ctx, P, x.maiElder, y, H, K.cast('maiElder', { t, shadow: sh, glow: SUN, expr: 'talk', talking: true, headTurn: 42 - 6 * showing, headTilt: K.sway(t, 3.1, 2),
    armB: { a: [K.lerp(10, 72, showing) + K.sway(t, 2.7, 2.5) * showing, K.lerp(8, 92, showing)], hand: showing > 0.4 ? 'open' : 'relaxed' }, armF: { to: [4, 46], hand: 'relaxed', handAng: 170 } }));
  K.person(ctx, P, x.elder, y + 4, H, K.cast('elder', { t, dir: -1, shadow: sh, glow: SUN, pose: K.blend('think', 'heart', hope), expr: { blend: ['discouraged', 'smile', hope] }, headTurn: 46 + 14 * showing }));
  K.person(ctx, P, x.maiWoman, y, H * 0.97, K.cast('maiWoman', { t, dir: -1, shadow: sh, glow: SUN, pose: 'cup', prop: 'cup', expr: 'smile', headTurn: 44 + 8 * K.gesture(s, 4.4, 6.6, 0.6) }));
  K.props.bench(ctx, P, 1206, y + 16, 2.1, { w: 104, h: 24, cloth: '#2FA396' });
  K.person(ctx, P, x.curly, y + 20, H * 0.98, K.cast('curly', { t, dir: -1, shadow: false, glow: SUN, pose: 'bench+cup', seat: 53, prop: 'cup', headTurn: 40 + 20 * showing, expr: { blend: ['focus', 'smile', hope] } }));
  K.props.kettle(ctx, P, 1262, y + 16 - 56, 1.15, { steam: true, t }); K.props.cup(ctx, P, 1236, y + 16 - 56, 1.1, {});
}

export default function (S) {
  /** height on the layer at depth `at` (1:1 at `dist`) below which a nearer layer at `z`, whose crest is nowhere lower than `crest`, hides everything: no need to draw rows there */
  const hidden = (env, z0, dist, z, crest) => { const cy = env.cam.y - S.origin[1], cz = env.cam.z - S.origin[2]; return cz > z - 160 ? 1e9 : 540 + ((cy + ((crest - cy) * (z0 - cz)) / (z - cz)) * 1000) / dist + 8; };
  // ---------------- far slopes: more tea farms in the evening haze ----------------
  const far = ridgeAt(4500, [[-9000, -260], [-5200, -420], [-3400, -330], [-2000, -120], [-700, 20], [300, 60], [1100, -20], [2300, -330], [3700, -620], [5600, -700], [9000, -500]]);
  S.layer(4500, 'far', (ctx, P, env) => {
    K.ground(ctx, P, far, 0, '#C9DE7E', { color2: '#7DB45C', depth: 260, brush: 0.7, light: '#EDEBA0', inner: (c) => K.road(c, P, WAY.far, { color: EARTH, grass: false }) });
    const g = roadGap(WAY.far, 0.56, 4);
    for (const [i, q] of K.teaRowsAt(far, { rows: 17, first: 16, gap: 17, grow: 1.13, seed: 3 }).entries()) {
      if (Math.min(q.y(960), q.y(env.view.x0), q.y(env.view.x1)) - q.h * 2 > Math.min(env.view.y1 + 160, hidden(env, 4500, 4500, 3100, 80))) continue;
      const e = g(q.y(1000)), c = { colors: [K.mix('#8FC25A', '#4C9450', i / 13), '#6FAE52', '#D2E07A', '#4C9150'], seed: 40 + i, gaps: 0.6, detail: false, shadow: i > 8 }; K.teaRow(ctx, P, q.y, q.h * 0.8, { ...c, x1: e[0] - e[1] }); K.teaRow(ctx, P, q.y, q.h * 0.8, { ...c, x0: e[0] + e[1] });
    }
    K.town(ctx, P, ...at(4500, -2350, -40), 190, { n: 7, seed: 6 });
    for (const [x, y, h, k] of [[1010, 250, 74, 6], [-760, 330, 92, 11], [980, 640, 130, 3], [-520, 900, 150, 8]]) (k % 2 ? K.roundTree : K.treeGroup)(ctx, P, ...at(4500, x, y), h, { seed: k, color: '#5C9A48' });
    K.treeGroup(ctx, P, ...at(4500, 2050, -210), 60, { seed: 4 }); K.treeGroup(ctx, P, ...at(4500, -1500, -120), 52, { seed: 9 });
  });
  // ---------------- the farm: houses at the foot of its own rows; the road goes on over the saddle ----------------
  const mid = ridgeAt(3100, [[-7000, 20], [-3800, -130], [-2400, -80], [-1300, 30], [-300, 74], [500, 76], [1300, -30], [2400, -340], [4000, -540], [7000, -420]]);
  S.layer(3100, 'mid', (ctx, P, env) => {
    for (const [x, h, s] of [[-2300, 78, 2], [-1980, 60, 5], [-820, 58, 8], [900, 66, 12]]) { const q = at(3100, x, 0); K.treeGroup(ctx, P, q[0], K.ridgeY(mid, q[0]) + 5, h, { seed: s, color: '#5C9A48' }); }
    const yard = (q, i) => (x0, x1) => K.teaRow(ctx, P, q.y, q.h * 0.86, { x0, x1, colors: [K.mix('#86B955', '#4E9A4A', i / 12), K.mix('#4F9449', '#2F7A48', i / 12), '#D6DE72', '#2C7044'], seed: 60 + i, gaps: 0.45, detail: false }), g = roadGap(WAY.mid, 0.56, 5);
    K.ground(ctx, P, mid, 0, '#C4DE68', { color2: '#58A04A', depth: 260, light: '#D9E582', brush: 0.5, inner: (c) => K.road(c, P, WAY.mid, { color: EARTH }) });
    fringe(ctx, env, mid, 6, 4, [WAY.mid[1][0], 8]);
    for (const [i, q] of K.teaRowsAt(mid, { rows: 14, first: 26, gap: 24, grow: 1.13, seed: 8, wave: 16 }).entries()) {
      if (Math.min(q.y(960), q.y(env.view.x0), q.y(env.view.x1)) - q.h * 2 > Math.min(env.view.y1 + 160, hidden(env, 3100, 3100, 2050, 330))) continue;
      const e = g(q.y(900)), y = q.y(800), draw = yard(q, i);
      draw(undefined, y > 566 && y < 640 ? 610 : e[0] - e[1]);   // no tea in front of the doors
      if (y > 566 && y < 640) { draw(e[0] + e[1], 1150); draw(1330); } else draw(e[0] + e[1]);
    }
    K.house(ctx, P, ...at(3100, -720, 212), 92, 58, { seed: 5, lit: 0.6 }); K.house(ctx, P, ...at(3100, -500, 226), 66, 42, { seed: 8, doorX: 0.3 }); K.house(ctx, P, ...at(3100, 700, 210), 74, 50, { seed: 11, lit: 0.6 });
    for (const [x, y, w] of [[-760, 222, 40], [-380, 236, 36], [690, 222, 34], [940, 222, 44]]) K.bush(ctx, P, ...at(3100, x, y), w, w * 0.5, { seed: x + 900, color: '#4E9447' });
    for (const [d, o] of [[0, { group: 'tano', seed: 44, who: 'woman' }], [54, { group: 'tano', seed: 47, who: 'man' }]]) { const q = K.travel(HOME, env.t - 78, 6, 0), w = K.along(HOME, K.clamp(q.u + d / 420)); K.person(ctx, P, w.x + (d ? 5 : -4), w.y, 42, K.extra(o.group, o.seed, { who: o.who, ...K.act.walk(env.t * 6 + d, 42, { arms: 'headCarry', view: 'back' }), prop: 'basket', shadow: false, t: env.t })); }
    K.treeGroup(ctx, P, ...at(3100, -930, 214), 96, { seed: 21, color: '#5C9A48' }); K.roundTree(ctx, P, ...at(3100, 1060, 216), 92, { seed: 20, color: '#66A548' });
  });
  // ---------------- the big terraced slope, climbing to the right, with pickers in its rows ----------------
  const slope = ridgeAt(2050, [[-6000, 330], [-2600, 210], [-1500, 170], [-700, 130], [-250, 120], [150, 60], [560, -120], [1000, -330], [1560, -470], [2400, -560], [3600, -520], [6000, -300]]);
  S.layer(2050, 'terraces', (ctx, P, env) => {
    const who = (group, seed, x, h, o = {}) => (q) => picker(ctx, P, env, x, q.y(x) - q.h * 0.3, h, K.extra(group, seed, { who: o.who }), o);
    const m = env.aspect === 'm', tx = m ? 1350 : 1476; K.roundTree(ctx, P, tx + 64, K.ridgeY(slope, tx + 64) + 8, 74, { seed: 5, color: '#4F9446', shadow: false }); K.shadeTree(ctx, P, tx, K.ridgeY(slope, tx) + 8, 132, { seed: 7, color: '#5B9A45', widthK: 1.25, shade: 0 });   // the old tree on the crest, whole against the evening sky
    field(ctx, P, env, slope, { hide: hidden(env, 2050, 2050, 1380, 330), rows: 14, first: 12, gap: 21, grow: 1.1, seed: 5, depth: 420, fringe: 7, road: WAY.slope[m ? 1 : 0], who: {
      3: who('tano', 3, m ? 1400 : 1440, 62, { dir: -1, who: 'woman' }), 5: who('tano', 8, m ? 1368 : 1290, 68, { who: 'man', phase: 0.4 }), 7: who('mai', 4, 1545, 72, { dir: -1, who: 'woman', phase: 0.1 }),
      8: who('tano', 12, 700, 76, { who: 'woman', phase: 0.7 }) }, dusk: () => { P.wash(ctx, 1000, 380, 1330, 860, '#1E5C52', 0, 0.5); P.wash(ctx, 560, 0, 1060, 0, '#FFE08A', 0.34, 0); } });
  });
  // warm air between the slope and the near rows: the low sun comes from the left
  S.layer(1700, 'air', (ctx, P, env) => {
    const a = K.smooth(-3, 1.5, env.s) * (1 - K.smooth(6, 9, env.s)); if (a <= 0) return;
    P.wash(ctx, -200, 0, 1500, 0, '#FFDD96', 0.42 * a, 0); P.wash(ctx, 0, 420, 0, 760, '#FFE3A0', 0, 0.16 * a);
  }, { haze: 0 });
  // ---------------- the rows just behind the group ----------------
  const near = ridgeAt(1380, [[-4600, 330], [-2000, 262], [-900, 240], [-300, 236], [200, 226], [620, 170], [1100, 90], [1800, 20], [3000, 0], [5000, 60]]);
  S.layer(1380, 'rows', (ctx, P, env) => {
    field(ctx, P, env, near, { hide: hidden(env, 1380, 1380, 1000, 330), rows: 10, shadeRows: 5, first: 34, gap: 46, grow: 1.12, seed: 9, depth: 260, gaps: 0.25, fringe: 11, road: WAY.rows, dusk: () => { P.wash(ctx, 1000, 0, 1500, 0, '#1E5C52', 0, 0.34); P.wash(ctx, 420, 0, 1000, 0, '#FFDC80', 0.3, 0); }, who: {
      1: (q) => picker(ctx, P, env, 560, q.y(560) - 4, 128, K.extra('tano', 21, { who: 'woman', headwear: 'scarf', headwearColor: '#D66C8E' }), { phase: 0.2 }),
      2: (q) => picker(ctx, P, env, env.aspect === 'm' ? 650 : 715, q.y(715) - 4, 134, K.extra('tano', 30, { who: 'youth' }), { dir: -1, phase: 0.6 }) } });
  });
  // ---------------- the field's edge ----------------
  const yard = ridgeAt(1000, [[-4000, 330], [-1400, 262], [-600, 236], [-200, 226], [200, 224], [520, 222], [900, 214], [1600, 190], [4000, 220]]);
  S.layer(1080, 'tree', (ctx, P, env) => K.shadeTree(ctx, P, 2130, 772, 560, { seed: 7, color: '#5B9A45', widthK: 1.3 }));
  S.layer(1000, 'people', (ctx, P, env) => {
    const m = env.aspect === 'm' ? 1 : 0;
    // the last steps of the path up to the yard: on the crest it stands where this camera sees the path of the rows behind arrive
    const cx = env.cam.x - S.origin[0], cz = Math.min(env.cam.z - S.origin[2], 900), gx = K.clamp(cx + ((-196 - cx) * (1000 - cz)) / (1380 - cz), -196, -50), GATE = roadAt(1000, [[gx, 200, 66], [gx, 228, 72], [gx * 0.7 - 34, 262, 92], [-108, 300, 130]]);
    K.ground(ctx, P, yard, 0, '#D6DC7C', { color2: '#7DB04C', depth: 220, light: '#F0E69A', inner: (c) => K.road(c, P, GATE, { color: EARTH, seed: 6, grass: false }) });
    fringe(ctx, env, yard, 17, 3, [GATE[1][0], 36], ['#6FA648', '#CBD463']);
    for (const [x, w, k] of [[330, 120, 2], [610, 84, 5], [1580, 130, 4], [120, 150, 7]]) K.bush(ctx, P, x, K.ridgeY(yard, x) + 14, w, w * 0.36, { seed: k, color: '#4E8F45' });
    K.road(ctx, P, [[-900, 872, 60], [300, 846, 84], [700, 816, 100], [1100, 822, 124], [1600, 822, 116], [2900, 800, 80]], { color: EARTH });
    K.road(ctx, P, WAY.yard[m], { color: EARTH, seed: 8 });
    if (env.cam.z - S.origin[2] > 520) for (const [y, h, a] of [[1000, 62, 1040], [1102, 74, 1062], [1226, 88, 1050]]) for (const e of m ? [{ x0: a - 112 }, { x1: a - 400 }] : [{ x0: a }, { x1: a - 300 }]) K.teaRow(ctx, P, (x) => y + 9 * Math.sin(x / 260), h, { ...e, colors: ['#5FA548', '#2C7546', '#CFE070', '#1F6542'], seed: y, gaps: 0.3, t: env.t });   // seen only when the row in front is behind us: until then it hides them
    leaders(ctx, P, env);
    const wx = WX(env), stir = K.bob(env.t, 2.8, 1), turn = K.bob(env.t, 2.8, 1, 0.35);
    K.props.tray(ctx, P, wx - 76, 838, 2.1, { dry: 0.35 }); K.props.tray(ctx, P, 1262, 854, 1.8, { dry: 0.8, seed: 6 });
    K.person(ctx, P, wx, 814, H * 0.96, K.extra('tano', 5, { who: 'woman', headwear: 'wrap', headwearColor: '#D97A98', dir: -1, view: 'side', pose: 'kneel+pick', lean: 12, armF: { at: [wx - 92 + 16 * stir, 830 - 10 * stir], hand: 'relaxed' }, armB: { at: [wx - 112 + 14 * turn, 822 - 8 * turn], hand: 'relaxed' }, expr: 'smile', t: env.t, glow: SUN, shadow: '#8A6A44' }));   // she turns the leaves: her hands are in the tray
    K.props.basket(ctx, P, 1020, 842, 1.6, { fill: 'tea', handle: true });
  }, { near: 20 });
  // ---------------- the row in front ----------------
  const front = ridgeAt(740, [[-3000, 300], [-900, 244], [-300, 238], [200, 240], [700, 236], [1500, 226], [3000, 280]]);
  S.layer(740, 'front', (ctx, P, env) => { field(ctx, P, env, front, { hide: hidden(env, 740, 740, -250, 390), rows: 13, shadeRows: 6, first: env.aspect === 'm' ? 46 : 14, gap: 86, grow: 1.16, seed: 13, depth: 420, deep: 0.7, color: '#A9CC62', color2: '#2F7E48', colors: ['#4A9A48', '#1D5C44', '#BCDD62', '#124A38'], gaps: 0.2, fringe: 20, road: WAY.front }); }, { near: 18 });

  // ---------------- the way up: the footpath between the first rows ----------------
  const climb = (z, dist, name, y, px, seed, o = {}) => {
    const rg = ridgeAt(dist, [[-5000, y + 60], [-2200, y - 60], [-900, y - 34], [px - 200, y - 6], [px, y], [px + 260, y - 12], [900 + px, y - 70], [2200, y - 120], [5000, y]]);
    S.layer(z, name, (ctx, P, env) => {
      if (o.behind) o.behind(ctx, P, env, rg);
      field(ctx, P, env, rg, { hide: name === 'way1' ? hidden(env, z, dist, -1150, 560) : name === 'way2' ? hidden(env, z, dist, -2150, 600) : 0, rows: 13, shadeRows: 7, first: 40, gap: 52, grow: 1.16, seed, wave: 26, depth: 330, gaps: 0.3, fringe: 15, young: o.young, road: WAY[name], who: o.who && Object.fromEntries(Object.entries(o.who).map(([i, f]) => [i, (q) => f(ctx, P, env, q)])) });
      if (o.more) o.more(ctx, P, env, rg);
    }, { dist, near: 18 });
  };
  const by = (group, seed, x, o = {}) => (ctx, P, env, q) => picker(ctx, P, env, x, q.y(x) - q.h * 0.05, 205, K.extra(group, seed, { who: o.who }), { ...o, dir: o.dir });
  climb(-250, 1000, 'way1', 330, -66, 21, { behind: (ctx, P, env, rg) => {                  // a shelter among the rows: the picked leaves wait in its shade
    const x = env.aspect === 'm' ? 396 : 486, y = K.ridgeY(rg, x) + 16; P.blob(ctx, x + 60, y - 8, 170, 16, '#1F5B3C', 0.5);
    K.person(ctx, P, x + 30, y, 196, K.extra('tano', 17, { who: 'oldWoman', pose: 'hipCarry', prop: 'basket', dir: -1, t: env.t, glow: SUN, shadow: false })); K.props.basket(ctx, P, x - 62, y - 6, 1.7, { fill: 'tea' }); K.props.basket(ctx, P, x + 104, y - 6, 1.5, { fill: 'tea', handle: true });
    K.awning(ctx, P, x, y - 226, 270, 46, { kit: 'tano', posts: 226, t: env.t }); }, who: { 1: (c, P, e, q) => by('mai', 14, e.aspect === 'm' ? 1530 : 1300, { who: 'man', phase: 0.3, dir: -1 })(c, P, e, q) }, more: (ctx, P) => K.props.basket(ctx, P, 938, 926, 1.4, { fill: 'tea', handle: true }) });
  climb(-1150, 1000, 'way2', 420, -165, 22, { young: [-420, 640], who: { 1: by('tano', 24, 1240, { who: 'woman', dir: -1 }), 3: by('tano', 33, 1500, { who: 'man', phase: 0.5 }) }, behind: (ctx, P, env, rg) => {
    K.teardrop(ctx, P, 1700, K.ridgeY(rg, 1700) + 30, 330, { seed: 3, color: '#4E9447' }); K.treeGroup(ctx, P, 1790, K.ridgeY(rg, 1790) + 30, 230, { seed: 6, color: '#5C9A48' }); K.roundTree(ctx, P, 30, K.ridgeY(rg, 30) + 30, 320, { seed: 5, color: '#66A548' }); },
    more: (ctx, P) => K.props.basket(ctx, P, 822, 1096, 1.6, { fill: 'tea', handle: true }) });
  climb(-2150, 1000, 'way3', 540, -300, 23);

  const hero = { at: [1130, 700], z: 1000, h: H };
  S.shot('d', 'in', { x: -60, y: 40, z: -900, sy: -0.06 });
  S.shot('d', 'hero', { ...hero, size: 0.35, screen: [0.63, 0.61], sy: -0.12 });
  S.shot('d', 'pass', { x: -170, y: -50, z: 740 }, 0.87);   // past the group on its left, following the road
  S.shot('d', 'out', { x: -170, y: -200, z: 1500 });
  S.shot('m', 'in', { x: -60, y: 40, z: -900, sy: -0.06 });
  S.shot('m', 'hero', { ...hero, at: [1112, 700], size: 0.208, screen: [0.5, 0.42], sy: -0.12 });
  S.shot('m', 'pass', { x: -200, y: -40, z: 740, sy: -0.08 }, 0.87);
  S.shot('m', 'out', { x: -170, y: -210, z: 1500, sy: -0.06 });
}
