// 02 mai: the edge of the Mai village, late morning. Three Mai leaders welcome the two men from Tano; behind them the table is being set.
// Way in: the pale road over green hills, the two travellers seen from behind, sheep, a red car far off.
import { K, PAL } from '../kit/index.js';

const H = 150;                                             // a grown person at z 1000
const TEAL = '#2C968B';

// ---------------- ridges (home px of their own layer) ----------------
const far = [[-1800, 470], [-900, 430], [-300, 452], [150, 500], [520, 556], [860, 590], [1080, 580], [1400, 500], [1900, 420], [2600, 380], [3600, 410]];
const vHillD = [[-1500, 640], [-300, 650], [500, 668], [900, 672], [1020, 640], [1100, 586], [1200, 552], [1290, 486], [1400, 436], [1520, 420], [1640, 356], [1800, 316], [2100, 270], [3400, 200]];
// the phone picture is narrow and tall: there the houses start nearer to the middle and climb higher, over the roof of the near one
const vHillM = [[-1500, 640], [-300, 650], [500, 668], [900, 672], [1010, 626], [1080, 530], [1150, 440], [1220, 370], [1310, 300], [1440, 240], [1760, 190], [2200, 150], [3400, 110]];
const mid = [[-1500, 610], [-600, 590], [-100, 584], [260, 612], [560, 660], [860, 704], [1080, 712], [1400, 690], [1900, 640], [2600, 600], [3400, 620]];
const yard = [[-1500, 800], [0, 790], [500, 782], [800, 772], [1000, 764], [1300, 762], [1800, 764], [2400, 780], [3400, 830]];
const place = [[-1500, 900], [-300, 850], [200, 822], [560, 806], [820, 796], [1080, 794], [1400, 800], [1800, 816], [2400, 850], [3400, 910]];

const bank = [[-1500, 900], [-200, 850], [300, 826], [560, 816], [700, 834], [860, 872], [970, 882], [1090, 868], [1220, 842], [1360, 820], [1800, 830], [3300, 920]];
const near = [[-1200, 1120], [-300, 1064], [200, 1040], [700, 1044], [1200, 1036], [1700, 1046], [2200, 1070], [3200, 1140]];
const h1 = [[-1500, 640], [-500, 600], [100, 640], [560, 690], [900, 706], [1300, 690], [1800, 620], [2500, 560], [3400, 590]];
const h2 = [[-1500, 560], [-600, 610], [0, 650], [500, 672], [960, 668], [1400, 640], [2000, 590], [2700, 620], [3400, 580]];

// ---------------- the red car's road, far off on the left ----------------
const CAR = [[-420, 618], [-60, 640], [220, 652], [430, 668], [600, 694]];

// ---------------- one road over many layers ----------------
// Where a nearer layer hides the lower part of a road, the place of the cut wanders as the camera flies. So below its crest every piece of the road follows
// the line on which the camera of the film sees the crest of the next nearer piece: then the two meet at every moment, not only at one.
// CAM: that camera (x, y, z in set units) every quarter of a second from FROM on. If the shots of this set change, sample it again (this.film.camera minus this set's origin).
const FROM = 19;
const CAM = /*CAM*/{
  d: [[-1005, -206, -4775], [-905, -234, -4486], [-802, -257, -4197], [-698, -271, -3908], [-594, -273, -3621], [-493, -263, -3336], [-398, -241, -3055], [-310, -210, -2778], [-232, -174, -2507], [-165, -138, -2243], [-113, -106, -1986], [-77, -83, -1738], [-60, -70, -1500], [-53, -59, -1254], [-47, -41, -990], [-41, -18, -717], [-35, 8, -446], [-31, 36, -187], [-27, 63, 50], [-24, 88, 254], [-21, 108, 416], [-20, 122, 526], [-19, 127, 572], [-19, 127, 577], [-20, 127, 580], [-20, 126, 583], [-20, 126, 584], [-21, 125, 586], [-21, 125, 587], [-22, 124, 590], [-23, 124, 593], [-24, 124, 598], [-65, 128, 610], [-162, 139, 636], [-269, 150, 675], [-338, 157, 727], [-318, 122, 823], [-213, -22, 1030], [-146, -139, 1234], [-158, -181, 1362], [-170, -200, 1500], [-162, -197, 1722], [-139, -187, 2027], [-103, -172, 2403], [-56, -152, 2838], [0, -128, 3320], [63, -102, 3839], [131, -73, 4382], [202, -43, 4938]],
  m: [[-969, -206, -4767], [-887, -234, -4478], [-800, -257, -4189], [-709, -271, -3901], [-616, -274, -3614], [-524, -263, -3330], [-434, -241, -3049], [-348, -211, -2774], [-269, -175, -2504], [-199, -138, -2240], [-139, -106, -1985], [-92, -83, -1737], [-60, -70, -1500], [-36, -58, -1255], [-12, -38, -992], [10, -12, -721], [30, 19, -451], [49, 51, -193], [65, 82, 42], [78, 111, 246], [88, 134, 408], [95, 150, 518], [97, 157, 565], [97, 157, 572], [97, 157, 576], [97, 157, 579], [97, 156, 582], [96, 156, 584], [96, 156, 586], [95, 156, 589], [94, 155, 593], [93, 155, 600], [49, 154, 613], [-54, 150, 637], [-168, 143, 674], [-243, 134, 723], [-235, 86, 818], [-178, -74, 1026], [-141, -206, 1232], [-165, -263, 1361], [-190, -290, 1500], [-184, -286, 1722], [-167, -273, 2023], [-141, -254, 2393], [-105, -229, 2820], [-62, -199, 3294], [-12, -166, 3803], [43, -130, 4337], [103, -92, 4884]],
}/*END*/;
const camAt = (a, t) => { const C = CAM[a], u = K.clamp((t - FROM) * 4, 0, C.length - 1.001), i = Math.floor(u), f = u - i, q = (k) => C[Math.max(0, Math.min(C.length - 1, i + k))]; return [0, 1, 2].map((n) => { const [p, b, c, d] = [q(-1)[n], q(0)[n], q(1)[n], q(2)[n]]; return b + 0.5 * f * (c - p + f * (2 * p - 5 * b + 4 * c - d + f * (3 * (b - c) + d - p))); }); };
const home = (L, x, y) => [960 + (x * 1000) / L.dist, 540 + (y * 1000) / L.dist], unit = (L, X, Y) => [((X - 960) * L.dist) / 1000, ((Y - 540) * L.dist) / 1000];
const LAY = { hillB: { z: -1650, dist: 1000, ridge: h2 }, hillC: { z: -700, dist: 1000, ridge: h1 }, near: { z: 640, dist: 640, ridge: near }, front: { z: 860, dist: 860, ridge: bank }, people: { z: 1000, dist: 1000, ridge: place }, mid: { z: 2300, dist: 2300, ridge: mid }, village: { z: 3400, dist: 3400 }, farHill: { z: 4700, dist: 4700, ridge: far } };
// the road on layer L below its crest: the trail of the crest (at x, width w, in set units) of the nearer layer N while the camera flies from t0 to t1.
// It is led there from the crest of L at set x `from` in an easy bend (or by the points `lead` in home px).
/** two lines joined, the corner between them rounded off as feet would */
function ease(a, b, W) {
  const R = W * 0.55, st = W * 0.045, i0 = Math.max(1, a.findIndex((q) => Math.hypot(q[0] - b[0][0], q[1] - b[0][1]) < R)), n = b.findIndex((q) => Math.hypot(q[0] - b[0][0], q[1] - b[0][1]) > R), i1 = n < 1 ? b.length - 1 : n, src = [...a.slice(i0 - 1), ...b.slice(0, i1 + 1)]; let o = [src[0]], d = 0;
  for (let i = 1; i < src.length; i++) { const p = src[i - 1], q = src[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); for (d += L; d >= st; d -= st) { const k = 1 - (d - st) / L; o.push([K.lerp(p[0], q[0], k), K.lerp(p[1], q[1], k)]); } }
  o.push(src[src.length - 1]); const w = o.map((q, i) => (i && i < o.length - 1 ? 0.5 * K.clamp(1.3 - Math.hypot(q[0] - b[0][0], q[1] - b[0][1]) / R, 0, 1) : 0));
  for (let k = 0; k < 28; k++) o = o.map((q, i) => (w[i] ? [0, 1].map((j) => K.lerp(q[j], (o[i - 1][j] + o[i + 1][j]) / 2, w[i])) : q));
  return [...a.slice(0, i0 - 1), ...o.filter((q, i) => i % 2 === 0 || i === o.length - 1), ...b.slice(i1 + 1)];
}
function trail(a, L, N, x, w, t0, t1, from, lead) {
  const E = [x - w / 2, x + w / 2].map((q) => { const X = home(N, q, 0)[0]; return unit(N, X, K.ridgeY(N.ridge, X)); }), side = [[], []];
  for (let t = t0; t <= t1; t += 0.1) {
    const c = camAt(a, t), k = (L.z - c[2]) / (N.z - c[2]); if (N.z - c[2] < 12) break;
    E.forEach((e, i) => { const q = home(L, c[0] + (e[0] - c[0]) * k, c[1] + (e[1] - c[1]) * k), p = side[i][side[i].length - 1]; if (!p || q[1] > p[1] + 1.5) side[i].push(q); });
  }
  const n0 = Math.min(side[0].length, side[1].length); for (const q of side) { const e = q[q.length - 1], o = q[q.length - 2]; for (const k of [2, 6]) q.push([e[0] + (e[0] - o[0]) * k * 600 / (e[1] - o[1]), e[1] + k * 600]); }
  const [l, r] = side, b = (i) => [(l[i][0] + r[i][0]) / 2, (l[i][1] + r[i][1]) / 2, r[i][0] - l[i][0]], B = b(0);
  const given = !!lead;
  if (!lead) {
    const X = home(L, from, 0)[0], Y = K.ridgeY(L.ridge, X), V = (w * 1000) / L.dist, q = (u, v) => [K.lerp(X, B[0], u), K.lerp(Y, B[1], v), K.lerp(V, B[2], v)];
    lead = [[X, Y - V * 0.25, V], q(0, 0.12), q(0.14, 0.42), q(0.5, 0.62), q(0.86, 0.8)];
  }
  // one outline: the edges of the bend (seen flat, as K.ribbon does), then those two lines of sight
  const m = lead.length, all = lead.concat([B, b(1), b(Math.min(3, n0 - 1))]), c = K.sample(all.map((q) => [q[0], q[1]]), false, 5).slice(0, m * 5 + 2).map((q, i) => { const k = Math.min(m, Math.floor(i / 5)); return [...q, K.lerp(all[k][2], all[k + 1][2], i / 5 - k)]; }), eL = [], eR = [];
  if (!given) for (let i = 0; i <= 5; i++) c[i][0] = lead[0][0];      // straight over the crest
  for (let i = 0; i < m * 5 - 1; i += 2) { const p = c[Math.max(0, i - 1)], q = c[i + 1], dx = i < 5 && !given ? 0 : q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, h = c[i][2] / 2; eL.push([c[i][0] - (dy / d) * h, c[i][1] + (dx / d) * h * 0.45]); eR.push([c[i][0] + (dy / d) * h, c[i][1] - (dx / d) * h * 0.45]); }
  const turn = (e, s) => ease(given || e.length < 6 ? e : ease(e.slice(0, 3), e.slice(3), lead[0][2] * 0.8), s, B[2]), J = Math.min(n0 - 1, 1); for (const [e, q] of [[eL, l[J]], [eR, r[J]]]) while (e.length > 3 && e[e.length - 1][1] > q[1] - Math.max(3, B[2] * 0.06)) e.pop();      // no loop on the inside of the bend
  return { l, r, c, lead, eL: turn(eL, l.slice(J)), eR: turn(eR, r.slice(J)) };
}
const cross = (s, y) => { let i = 1; while (i < s.length - 1 && s[i][1] < y) i++; const a = s[i - 1], b = s[i]; return a[0] + (b[0] - a[0]) * K.clamp((y - a[1]) / (b[1] - a[1] || 1), 0, 1.5); };
const onWay = (T, x, y, pad = 0) => (y > T.l[0][1] && x > cross(T.l, y) - pad && x < cross(T.r, y) + pad) || T.c.some((q) => Math.abs(x - q[0]) < q[2] * 0.55 + pad && Math.abs(y - q[1]) < q[2] * 0.3 + pad * 0.5);
/** the road between two edges, painted as K.road paints its own */
function way(ctx, P, T, sd = 5) {
  const p = new Path2D(); p.moveTo(...T.eL[0]); K.splineTo(p, T.eL); K.splineTo(p, T.eR.slice().reverse()); p.closePath();
  const v = K.viewOf(ctx, P), r = K.rng(sd), y0 = T.l[0][1], list = T.c.filter((q, i) => i % 3 === 0 && q[1] < y0).map(([x, y, w]) => [x - w / 2, x + w / 2, y]), n0 = list.length; for (let y = y0, i = 0; y < Math.min(v.y1 + 60, T.l[T.l.length - 1][1]) && i < 60; i++) { const a = cross(T.l, y), b = cross(T.r, y); list.push([a, b, y]); y += Math.max(6, (b - a) * 0.22); }
  P.fill(ctx, p, PAL.path, { mottle: 0.5, mottlePx: 3, grain: 1, inner: (c) => {
    for (const [a, b, y] of list) {
      const w = b - a, m = (a + b) / 2;
      K.sponge(c, P, m + r.range(-0.3, 0.3) * w, y, w * r.range(0.5, 0.9), w * r.range(0.12, 0.24), r() < 0.6 ? '#F6F0C4' : '#BFBE78', r.range(0.3, 0.6), { seed: Math.floor(r() * 99), rot: r.range(-0.15, 0.15) });
      if (r() < 0.6) { c.fillStyle = K.rgba('#A8A05E', 0.55); c.beginPath(); c.ellipse(m + r.range(-0.4, 0.4) * w, y, w * r.range(0.018, 0.045), w * r.range(0.01, 0.02), 0, 0, 6.3); c.fill(); }
    }
  } });
  if (!T.bare) for (const [a, b, y] of list.slice(n0 + 2)) for (const [x, d] of [[a, -1], [b, 1]]) if (r() < 0.45) K.tuft(ctx, x + d * r.range(0, 0.04) * (b - a), y + r.range(-2, 5), K.clamp((b - a) * 0.14, 3, 15) * r.range(0.7, 1.2), r() < 0.5 ? '#5FAE4B' : '#A9DB62', { seed: Math.floor(r() * 999), alpha: 0.9 });
}
const W = 96, WX = { d: { hillB: 150, hillC: 20, near: 130, front: 20, mid: -100, village: 0 }, m: { hillB: 60, hillC: 0, near: 90, front: 45, mid: -100, village: 0 } };   // where the road goes over each crest (set x)
const WAYS = {}; for (const a of ['d', 'm']) {
  const X = WX[a], { hillB, hillC, people, front, farHill } = LAY, village = { ...LAY.village, ridge: a === 'm' ? vHillM : vHillD };
  WAYS[a] = {
    hillC: trail(a, hillC, hillB, X.hillB, W, 19.25, 22.2, X.hillC),
    near: trail(a, LAY.near, hillC, X.hillC, W, 20, 22.9, X.near),
    front: trail(a, front, LAY.near, X.near, W, 21, 24.8, X.front),
    people: trail(a, people, front, X.front, W, 23, 28.2, 0, [[3300, 936, 34], [2500, 880, 44], [2000, 846, 52], [1700, 830, 60], [1420, 826, 70], [1160, 836, 76], [1078, 841, 80], [1016, 851, 90]]),
    village: trail(a, village, LAY.mid, X.mid, W, 27.7, 29.4, X.village),
    farHill: trail(a, farHill, village, X.village, W, 27.7, 30.2, 0, [[898, 574, 21], [898, 594, 21], [935, 622, 24]]),
  };
}

{ const e = WAYS.m.front.eR, y = e[0][1]; WAYS.m.front.eR = e.map((q) => [q[0] + 6 * K.clamp(1 - (q[1] - y) / 90, 0, 1), q[1]]); }   // the phone's hero stands still over this crest: there the right edges of both pieces meet
WAYS.m.people.bare = true;   // its only tuft in sight would stand on the open road, beside the bush, all through the phone's hero

/**
 * A meadow on a near layer, as in the videos: smooth sunny ground with a rolling fold or two, a road, brushed strokes, slim trees, and only a few low clumps.
 * o: size (nearest clump), reach (how far under the ridge things go), folds [[[x, y under the ridge], ...], ...], road [[x, y under the ridge, width]],
 * trees [[x, y under the ridge, height, seed, color], ...], add [[x, y under the ridge, w, h, flowers, bare: no grass at its right foot (a road is there)], ...], few (share of cells with a clump), colors
 */
function meadow(ctx, P, env, ridge, o) {
  const { size, reach, seed, way: T } = o, t = env.t, v = env.view, y0 = T ? T.lead[0][1] + T.lead[0][2] * 0.25 : K.ridgeY(ridge, o.road[0][0]), R = T ? null : o.road.map((q) => [q[0], y0 + q[1], q[2]]);
  const roadAt = (y) => { let i = 1; while (i < R.length - 1 && R[i][1] < y) i++; const a = R[i - 1], b = R[i], u = K.clamp((y - a[1]) / (b[1] - a[1])); return [K.lerp(a[0], b[0], u), K.lerp(a[2], b[2], u)]; };
  const off = (x, y, w) => { if (T) return !onWay(T, x, y, w) && !(o.clear && o.clear(x, y, w)); const q = roadAt(y); return Math.abs(x - q[0]) > q[1] * 0.58 + w; };
  const land = K.ground(ctx, P, ridge, 0, o.color, { color2: o.color2, depth: reach * 0.9, light: o.light || '#CDEB78', mottlePx: 3 });
  ctx.save(); ctx.clip(land);
  for (const [k, f] of (o.folds || []).entries()) {         // the next swell of the same slope: sunny along its top, then fading into the ground
    const q = f.map(([x, y]) => [x, y0 + y]), top = Math.min(...q.map((a) => a[1])), F = new Path2D(); F.moveTo(-9000, q[0][1]); F.lineTo(q[0][0], q[0][1]); K.splineTo(F, q); F.lineTo(11000, q[q.length - 1][1]); F.lineTo(11000, top + reach * 3); F.lineTo(-9000, top + reach * 3); F.closePath();
    P.fill(ctx, F, K.mix(o.color, o.color2, 0.3 + 0.25 * k), { mottlePx: 3, inner: (c) => P.wash(c, 0, top, 0, top + reach * 1.1, o.color2, 0, 0.8) });
  }
  if (o.swell) {                                            // one more swell with the sun on its back, and the shade of the dip behind it
    const q = o.swell.map(([x, y]) => [x, y0 + y]), F = new Path2D(), n = q.length - 1; F.moveTo(...q[0]); K.splineTo(F, q); F.lineTo(q[n][0], y0 + 3000); F.lineTo(q[0][0], y0 + 3000); F.closePath();
    for (const [x, y, r] of [[200, 400, 0], [520, 385, 0], [830, 440, 0.3], [1120, 560, 0.35]]) P.blob(ctx, x, y0 + y, 320, 95, '#3F9440', 0.5, r);
    P.fill(ctx, F, K.mix(o.color, '#C4E860', 0.45), { mottlePx: 3, inner: (c) => P.wash(c, 0, y0 + 430, 0, y0 + 900, o.color2, 0, 1) });
  }
  if (T) way(ctx, P, T, seed); else K.road(ctx, P, R, {}); ctx.restore();
  const Z = size / 110;
  K.hillMarks(ctx, P, ridge, { seed: seed + 2, depth: reach, cell: size * 2.1, size: Z, color: K.mix(o.color2, '#2F8650', 0.3), light: '#D3F07C', scallop: 0.6, mound: 0.45, tuft: 0.9, flower: 0.4, tree: o.tree || 0, treeH: [50 * Z, 104 * Z], treeColor: K.mix(o.color2, '#2F8650', 0.45), avoid: (x, y) => !off(x, y, size * 1.25) });
  const L = [];
  for (const [x, dy, w, h, n, bare] of o.add || []) L.push([y0 + dy, () => { K.fgBush(ctx, P, x, y0 + dy, w, h, { seed: x, color: '#1F6B4A', flowers: n, t }); if (!bare) K.grass(ctx, P, x + w * 0.42, y0 + dy + 3, w * 0.6, h * 0.8, { seed: x, t, colors: ['#2F8650', '#1F6B42', '#3E9B4A', '#17573F'] }); }]);
  for (const [x, dy, h, sd, c] of o.trees || []) L.push([y0 + dy, () => { P.blob(ctx, x, y0 + dy, h * 0.34, h * 0.045, '#2F7A3C', 0.5); K.teardrop(ctx, P, x, y0 + dy, h, { seed: sd, color: c || '#3A9649' }); }]);
  for (let j = 0, u = 0.12; u < (o.deep || (env.aspect === 'm' ? 1.9 : 1.02)); j++, u = u * 1.4 + 0.12) {
    const k = size * (0.4 + 0.4 * u), gap = k * 7;
    for (let i = Math.floor((v.x0 - k * 2) / gap); i <= (v.x1 + k * 2) / gap; i++) {
      const h = (n) => K.hash(i, j * 9 + n, seed), x = (i + 0.1 + 0.8 * h(1)) * gap, y = K.ridgeY(ridge, x) + reach * u + (h(2) - 0.5) * k * 1.6, w = k * (0.8 + 0.6 * h(3)), id = 1 + Math.floor(h(5) * 9999);
      if (h(4) > (o.few || 0.5) || !off(x, y, w * 0.7) || y - k > v.y1) continue;
      const col = K.mix(o.color2, '#1F6B42', 0.45 + 0.2 * h(7));
      L.push([y, () => {
        if (h(8) < 0.3) { K.rocks(ctx, P, x, y, k * 0.8, id); return; }
        if (h(8) > 0.55) K.bush(ctx, P, x, y, w, k * 0.42, { seed: id, color: col });
        K.grass(ctx, P, x + w * 0.3, y + 2, k * 0.6, k * 0.5, { seed: id, t, colors: ['#3E9B4A', '#2F8650', '#58A843'] });
      }]);
    }
  }
  for (const [x, dy, w, sd] of o.stones || []) L.push([y0 + dy, () => K.rocks(ctx, P, x, y0 + dy, w, sd)]);
  L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
}

const HY = H / 1.18;                                       // the same person in the yard, z 1180
function yardArt(ctx, P, env) {
  const t = env.t, SH = '#A87A48';
  K.heroHouse(ctx, P, 1206, 780, 350, 214, { kit: 'mai', door: 'open', doorX: 0.15, doorW: 0.34, doorH: 0.66, steps: 1, side: -46, seed: 31, windows: [[0.8, 0.44, 0.13, 0.28, 'arch']], jug: false, pot: false, t });
  K.rug(ctx, P, 1370, 784, 240, 44, { color: '#2FA395', band: '#F3E3BC', stripe: '#1F7F78' });
  // one of the Mai brings food out of the house, one kneels and sets the table
  const u = K.ease(K.ramp(env.s, 0.2, 2.6)), go = env.aspect === 'm' ? 112 : 76, x = 1246 + go * u;
  K.person(ctx, P, x, 772, HY * 0.98, K.extra('mai', 12, { who: 'youth', pose: K.blend(K.act.walk(go * u, HY, { arms: 'carry' }), 'stand+carry', K.smooth(0.85, 1, u)), dir: 1, t, prop: 'tray', color: '#7FD6C4', shadow: SH }));
  K.person(ctx, P, 1406, 774, HY, K.extra('mai', 7, { who: 'woman', pose: 'kneel+offer', headTilt: 13, dir: -1, t, shadow: SH, hair: 'short', headwear: 'scarf', headwearColor: '#7FD6C4', color: '#2C968B', armF: { a: [34 + 14 * K.gesture(env.s, 2.2, 4.8, 0.8), 70], hand: 'relaxed' } }));
  const T = [1370, 794, 128, 24, 20]; K.lowTable(ctx, P, ...T, { cloth: TEAL });
  const at = (a, b) => K.tableTop(...T, a, b);
  for (const [n, a, b, s, o] of [['jug', -0.78, 0.35, 0.74, {}], ['plate', -0.36, 0.5, 0.7, { food: 'bread' }], ['cup', 0.0, 0.2, 0.74, {}], ['cup', 0.1, 0.35, 0.74, {}], ['plate', 0.3, 0.75, 0.64, { food: 'berries' }], ['plate', 0.74, 0.45, 0.68, { food: 'fruit' }]]) K.props[n](ctx, P, ...at(a, b), s, o);
  K.awning(ctx, P, 1376, 654, 236, 40, { kit: 'mai', posts: 134, t, seed: 4 });
}

const s0 = (env) => env.s > 4;
function people(ctx, P, env) {
  const t = env.t, s = env.s;
  // the travellers step out from behind the flowering bush on the left, then stand before their hosts
  const w = 1 - Math.pow(1 - K.ramp(s, 0.05, 2), 1.5), left = 1 - w, dist = -left * 270, set = K.smooth(0.86, 1, w);
  const px = (x) => x - 270 * left, py = (y) => y - 32 * Math.sqrt(left) + 95 * K.smooth(0.62, 0.95, left);
  // ---- the hosts open their arms one after the other ----
  const open = (a, b, arms, more) => K.blend('rest', { pose: arms, ...more, headTilt: K.sway(t, 3.1, 2, a) }, K.smooth(a, b, s));
  K.person(ctx, P, 1130, 818, H * 0.97, K.cast('maiWoman', { pose: open(0.7, 1.9, 'welcome', { armF: { a: [30, 104], hand: 'open' }, armB: { a: [14, 128], hand: 'open' } }), dir: -1, t, expr: 'happy' }));
  K.person(ctx, P, 1196, 829, H * 1.03, K.cast('maiMan', { pose: open(1.2, 2.4, 'welcome', { armF: { to: [4, 24], hand: 'relaxed', front: true }, armB: { a: [17, 30], hand: 'open' } }), dir: -1, t, expr: 'happy' }));
  K.person(ctx, P, 1062, 836, H * 0.97, K.cast('maiElder', { pose: open(0.2, 1.4, 'welcome', { armB: { a: [12, 122], hand: 'open' } }), dir: -1, t, expr: 'laugh' }));
  // ---- the travellers ----
  if (s > 0) {
    K.person(ctx, P, px(946), py(836), H, K.cast('elder', { pose: K.blend(K.act.walk(dist, H, { view: 'side' }), { pose: 'stand+offer', armF: { a: [24, 66], hand: 'open' }}, set), view: 'side', dir: 1, t, expr: 'happy' }));
    K.person(ctx, P, px(893), py(848), H * 1.04, K.cast('plum', { pose: K.blend(K.act.walk(dist + 30, H, { view: 'back' }), K.blend('stand', { pose: 'stand', armB: { a: [15, 150], hand: 'open' } }, K.gesture(s, 1.3, 7, 0.9)), set), view: 'back', dir: 1, headTurn: 90, bag: '#B9783E', t, expr: 'smile' }));
  }
}

export default function (S) {
  S.layer(4700, 'farHill', (ctx, P, env) => {
    const land = K.ground(ctx, P, far, 0, '#C8E45A', { color2: '#93C94C', depth: 240, light: '#DDEE86' });
    K.hillMarks(ctx, P, far, { seed: 12, depth: 230, cell: 130, color: '#8DBB45', light: '#E4F297', tree: 0.4, treeH: [40, 84], treeColor: '#6DB548', tuft: 0.2 });
    // seen from close by when the camera leaves over it: a path going down to the river, bushes and a few trees
    ctx.save(); ctx.clip(land); way(ctx, P, WAYS[env.aspect].farHill, 7); ctx.restore();
    for (const [x, y, w] of [[1130, 630, 60], [890, 700, 80], [1180, 690, 96], [770, 752, 104], [660, 670, 80], [1300, 650, 80], [720, 860, 130], [1240, 880, 150], ...(env.aspect === 'm' ? [[1092, 772, 92], [838, 806, 84], [1074, 846, 74]] : [])]) { K.bush(ctx, P, x, y, w * 0.8, w * 0.4, { seed: x, color: '#5DAE4A' }); if (x % 40) K.grass(ctx, P, x + w * 0.4, y + 2, w * 0.4, w * 0.3, { seed: x, colors: ['#5DAE4A', '#4FA246', '#7CC055'] }); }
    for (const [x, y, w] of [[868, 596, 40], [930, 598, 34], [850, 604, 54]]) K.bush(ctx, P, x, y, w, w * 0.45, { seed: x, color: '#4FA246' });
    K.teardrop(ctx, P, 780, 645, 84, { seed: 5, color: '#4FA246' }); K.teardrop(ctx, P, 1220, 740, 120, { seed: 23, color: '#3E9B4A' }); if (env.aspect === 'm') K.teardrop(ctx, P, 1084, 706, 88, { seed: 9, color: '#4FA246' });
  }, { haze: 0.45 });
  S.layer(3400, 'village', (ctx, P, env) => {
    const m = env.aspect === 'm', vHill = m ? vHillM : vHillD;
    const land = K.ground(ctx, P, vHill, 0, '#B0DB50', { color2: '#6DB648', depth: 330, light: '#D3EC7E' });
    K.hillMarks(ctx, P, vHill, { seed: 8, depth: 330, cell: 140, color: '#5DAE4A', bush: 0.25, tree: 0.2, treeH: [60, 110], avoid: (x) => x > 1040 });
    K.village(ctx, P, m ? 1026 : 1090, 706, { kit: 'mai', rows: m ? 11 : 8, rowH: 50, stepX: m ? 34 : 50, scale: 0.84, seed: 77, xEnd: 2700, gap: 0.34, ridge: vHill.filter((q) => q[0] < 1750).concat(m ? [[1900, 200], [2150, 330], [2400, 480], [2700, 640], [3400, 700]] : [[1800, 316], [2000, 330], [2200, 440], [2450, 560], [2700, 650], [3400, 700]]), vis: env.vis });
    for (const [x, y, h, sd] of [[2590, 705, 190, 23], [2680, 720, 240, 9], [2790, 704, 170, 5], [2420, 600, 130, 41], [2250, 480, 120, 6]]) if (env.vis(x, y - h / 2, h)) K.teardrop(ctx, P, x, y, h, { seed: sd, color: sd % 2 ? '#4FA246' : '#3E9B4A' });
    // grass and bushes along the foot of the lowest houses, and the path that goes on down to the river
    const x0 = m ? 1026 : 1090, foot = [[x0 - 190, 800], [x0 - 90, 722], [x0 + 10, 700], [x0 + 330, 704], [x0 + 700, 697], [x0 + 1200, 703], [3600, 700], [3600, 1700], [x0 - 190, 1700]];
    P.fill(ctx, K.spline(foot.slice(0, 7).concat([[3600, 1700], [x0 - 190, 1700]]), true, 0.3), '#7FC04C', { mottlePx: 3, inner: (c) => P.wash(c, 0, 760, 0, 1000, '#5CAB45', 0, 1) });
    for (let i = 0, x = x0 - 24; x < Math.min(2700, env.view.x1 + 60); i++) { const h = (n) => K.hash(i, n, 71), w = 34 + 54 * h(1); if (env.vis(x, 700, 80)) K.bush(ctx, P, x, 708 + 5 * h(2), w, w * 0.46, { seed: i + 3, color: h(3) < 0.5 ? '#3E9B4A' : '#4FA246' }); x += w * 0.7 + 90 * h(4) * h(4) + 14; }
    if (m) for (const [x, y, h, sd] of [[770, 905, 150, 41], [560, 800, 120, 9], [1170, 985, 170, 5]]) { P.blob(ctx, x, y, h * 0.34, h * 0.05, '#3E8E45', 0.45); K.teardrop(ctx, P, x, y, h, { seed: sd, color: '#4FA246' }); K.bush(ctx, P, x + h * 0.55, y + 14, h * 0.5, h * 0.22, { seed: sd, color: '#4FA246' }); }
    ctx.save(); ctx.clip(land); way(ctx, P, WAYS[env.aspect].village, 9); ctx.restore();
  }, { haze: 0.5 });
  S.layer(2300, 'mid', (ctx, P, env) => {
    K.treeGroup(ctx, P, 110, K.ridgeY(mid, 110) + 10, 170, { seed: 5 }); K.teardrop(ctx, P, 690, K.ridgeY(mid, 690) + 8, 150, { seed: 9, color: '#3A9649' });
    K.treeGroup(ctx, P, -560, K.ridgeY(mid, -560) + 10, 200, { seed: 8 }); K.roundTree(ctx, P, 1180, 716, 190, { seed: 6, shape: 'cloud' }); K.treeGroup(ctx, P, 1980, 650, 210, { seed: 3 });
    const land = K.ground(ctx, P, mid, 0, '#A6D84C', { color2: '#5FAE45', depth: 230, light: '#C9EA74' });
    K.road(ctx, P, [[-900, 596, 20], ...CAR.map((q, i) => [q[0], q[1] + 2, 24 + i * 5]), [700, 742, 56], [860, 800, 84], [900, 900, 120], [860, 1100, 200], [900, 1600, 420]], {});
    ctx.save(); ctx.clip(land); K.road(ctx, P, [[916, 696, 42], [916, 716, 42], [902, 746, 50], [878, 784, 66], [872, 822, 84]], { seed: 8 }); ctx.restore();
    K.hillMarks(ctx, P, mid, { seed: 22, depth: 500, cell: 110, flower: 0.25, color: '#4FA246', bush: 0.25, rock: 0.12, tuft: 0.7, avoid: (x, y) => (x > -500 && x < 960 && y < 790) || (x > 720 && x < 1080) });
    const c = K.travel(CAR, env.t, 26, 15); K.props.car(ctx, P, c.x, c.y + 4, 0.82, { t: env.t });
  }, { haze: 0.65 });
  S.layer(1180, 'yard', (ctx, P, env) => {
    K.teardrop(ctx, P, 470, K.ridgeY(yard, 470) + 8, 190, { seed: 41, shape: 'single', color: '#3A9649' });
    if (env.aspect === 'm') ctx.translate(-130, -50);      // on the phone the table is seen above and between the hosts
    K.ground(ctx, P, yard, 0, '#A4D84C', { color2: '#62B045', depth: 170 });
    K.hillMarks(ctx, P, yard, { seed: 27, depth: 150, cell: 100, size: 0.6, scallop: 0.4, tuft: 0.8, flower: 0.4, bush: 0.12, avoid: (x) => x > 960 });
    if (env.aspect !== 'm') ctx.translate(-24, 0);
    yardArt(ctx, P, env);
  }, { near: 24 });
  S.layer(1000, 'people', (ctx, P, env) => {
    K.ground(ctx, P, place, 0, '#A2D64B', { color2: '#5CAB43', depth: 200, mottlePx: 3 });
    way(ctx, P, WAYS[env.aspect].people, 5);
    K.hillMarks(ctx, P, place, { seed: 64, depth: 160, cell: 80, size: 0.5, scallop: 0.35, tuft: 0.9, flower: 0.4, avoid: (x, y) => y < K.ridgeY(place, x) + 12 || (x > 760 && x < 1500) });
    if (env.aspect === 'm' && s0(env)) { K.fgBush(ctx, P, 640, 896, 120, 52, { seed: 12, t: env.t, color: '#1F6B4A', flowers: 4 }); K.rocks(ctx, P, 748, 872, 40, 6); K.grass(ctx, P, 700, 940, 60, 40, { seed: 4, t: env.t, colors: ['#2F8650', '#1F6B42', '#3E9B4A'] }); }   // seen when the phone camera slides past
    people(ctx, P, env);
  }, { near: 20 });
  // the bush on the left hides the travellers until they step out; it gets lower while the camera comes close, and on the phone it is out of the picture from then on
  const hide = (env) => [640, 24, 250, K.lerp(180, 88, K.smooth(0.9, 2.2, env.s)), 6];
  S.layer(860, 'front', (ctx, P, env) => meadow(ctx, P, env, bank, { seed: 5, size: 80, reach: 300, few: 0.4, color: '#97D04A', color2: '#58A843',
    way: WAYS[env.aspect].front,
    add: env.aspect === 'm' ? [[1310, 296, 190, 96, 7], [800, 214, 110, 50, 4], [905, 12, 124, 36, 6, true], [1090, 4, 44, 16, 0], ...(env.s < 4 ? [hide(env)] : [])] : [hide(env), [1302, 46, 130, 54, 4]] }), { near: 18 });
  S.layer(640, 'near', (ctx, P, env) => meadow(ctx, P, env, near, { seed: 17, size: 130, reach: 620, tree: 0.14, folds: [[[-1600, 150], [-200, 190], [500, 120], [1100, 210], [1900, 110], [3600, 180]]], color: '#93CE4A', color2: '#52A344',
    way: WAYS[env.aspect].near, ...(env.aspect === 'm' ? { trees: [[330, 330, 470, 23, '#2F8A4B'], [150, 440, 360, 5, '#3E9B4A'], [1730, 560, 540, 9, '#3A9649']], add: [[1560, 640, 330, 140, 5], [380, 860, 420, 170, 6], [1640, 1250, 480, 200, 7]] } : {}) }), { near: 16 });

  // ---------------- travel art: the road over the hills ----------------
  const D = { dist: 1000 };
  S.layer(-700, 'hillC', (ctx, P, env) => {
    K.treeGroup(ctx, P, 240, K.ridgeY(h1, 240) + 10, 270, { seed: 15 }); K.teardrop(ctx, P, 1720, K.ridgeY(h1, 1720) + 10, 330, { seed: 23, color: '#3A9649' });
    meadow(ctx, P, env, h1, { seed: 31, size: 120, reach: 760, tree: 0.22, color: '#A2D64C', color2: '#5BAC44', folds: [[[-1600, 40], [-500, 160], [300, 260], [900, 210], [1500, 90], [2300, 150], [3600, 60]], [[-1600, 420], [0, 520], [800, 470], [1700, 330], [3600, 420]]],
      trees: [[560, 150, 190, 41, '#4FA246'], [1380, 130, 210, 9, '#3A9649'], [130, 330, 330, 5, '#2F8A4B'], [1660, 330, 300, 41, '#3E9B4A'], ...(env.aspect === 'm' ? [[500, 430, 430, 23, '#2F8A4B'], [640, 455, 310, 9, '#3E9B4A']] : [])],
      // the phone looks straight down this slope: a sunlit swell, flowers and stones pass close by there
      ...(env.aspect === 'm' ? { swell: [[-1600, 700], [-300, 560], [300, 400], [700, 400], [1000, 520], [1300, 640], [2000, 600], [3600, 700]], add: [[850, 545, 260, 112, 6], [470, 860, 330, 140, 7], [772, 50, 92, 38, 4], [980, 245, 150, 60, 5]], stones: [[1068, 262, 46, 4], [690, 575, 120, 7], [716, 56, 38, 6], [650, 905, 130, 4]] } : {}),
      way: WAYS[env.aspect].hillC });
  }, D);
  // near things that the camera flies past on the way in: a tall pair of trees on the left, stones, grass and flowers low on the right
  S.layer(-2650, 'passing', (ctx, P, env) => {
    const m = env.aspect === 'm', t = env.t, L = m ? 260 : -560, R = m ? 1330 : 1290;
    P.blob(ctx, L, 1016, 230, 34, '#2F7A3C', 0.5);
    K.teardrop(ctx, P, L - 96, 990, 560, { seed: 23, color: '#2F8A4B' }); K.teardrop(ctx, P, L + 60, 1020, 440, { seed: 9, color: '#3E9B4A' });
    K.fgBush(ctx, P, L + (m ? -230 : 190), 1050, 230, 92, { seed: 8, t, color: '#1F6B4A', flowers: 5 }); K.rocks(ctx, P, L + (m ? 110 : -230), 1036, m ? 90 : 120, 4);
    K.rocks(ctx, P, R - 60, 1064, 130, 7); K.fgBush(ctx, P, R + 90, 1090, 260, 110, { seed: 15, t, color: '#1F6B4A', flowers: 7 }); K.grass(ctx, P, R - 130, 1080, 110, 80, { seed: 3, t, colors: ['#2F8650', '#1F6B42', '#3E9B4A'] });
  }, { dist: 1000, near: 24 });
  // the two men from Tano on the road, seen from behind; sheep on the slope
  S.layer(-1650, 'hillB', (ctx, P, env) => {
    const T = env.t, X = (x) => x + (env.aspect === 'm' ? -10 : 40);
    K.teardrop(ctx, P, 270, K.ridgeY(h2, 270) + 10, 270, { seed: 6, color: '#2F8A4B' }); K.teardrop(ctx, P, 395, K.ridgeY(h2, 395) + 10, 205, { seed: 41, color: '#3E9B4A' }); K.roundTree(ctx, P, 1640, K.ridgeY(h2, 1640) + 10, 280, { seed: 3, shape: 'dome' });
    // below y 850 this road must stay as it is: the last hill of the church's bay carries it on (01_church.js, WAY.mai)
    const m = env.aspect === 'm', rx = 960 + WX[env.aspect].hillB, y0 = K.ridgeY(h2, rx), road = (m ? [[rx, 652, 96], [rx, 680, 96], [1062, 720, 150], [1010, 780, 158]] : [[rx, 652, 96], [rx + 8, 680, 100], [1310, 702, 170], [1350, 742, 210], [1170, 796, 196]]).concat([[X(955), 850, 180], [X(900), 970, 240], [X(860), 1200, 380], [X(950), 1700, 640], [X(900), 2600, 1100], [X(900), 5200, 2300]]).map(([x, y, w]) => [x, y - y0, w]);
    meadow(ctx, P, env, h2, { seed: 44, size: 170, reach: 1500, few: 0.45, deep: 1.6, tree: 0.2, color: '#AEDC4E', color2: '#66B246', road,
      folds: [[[-6200, 260], [-5200, 40], [-4300, 230], [-3300, 150], [-2300, -10], [-1500, 60], [-700, 210], [100, 190], [600, 250], [1200, 330], [2000, 170], [3700, 260]], [[-1700, 620], [200, 760], [1300, 560], [3700, 720]]] });
    for (const [x, y, h, sd, c] of [[250, 960, 300, 23, '#3E9B4A'], [120, 1010, 380, 9, '#2F8A4B'], [1560, 900, 290, 5, '#3A9649'], [1330, 1500, 400, 41, '#2F8A4B']]) { P.blob(ctx, x, y, h * 0.34, h * 0.05, '#2F7A3C', 0.5); K.teardrop(ctx, P, x, y, h, { seed: sd, color: c }); }
    for (const [x, y, k, o] of [[1210, 716, 1.6, {}], [1300, 742, 1.75, { dir: -1 }], [1390, 712, 1.5, {}], [1268, 690, 1.4, { goat: true, graze: 0 }], [1440, 760, 1.8, { dir: -1 }]]) K.props.sheep(ctx, P, x + (m ? 60 : 380), y - (m ? 0 : 16), k, { ...o, seed: x, t: T });
    const pair = m ? [1030, 716] : [1318, 712];
    K.person(ctx, P, pair[0], pair[1], H, K.cast('elder', { pose: K.act.walkInPlace(T, { view: 'back' }), view: 'back', headTurn: 168 + 16 * K.sway(T, 5, 1), t: T, shadow: '#8E8550' }));
    K.person(ctx, P, pair[0] + 82, pair[1] + 9, H * 1.04, K.cast('plum', { pose: K.act.walkInPlace(T, { view: 'back', phase: 0.4 }), view: 'back', bag: '#B9783E', t: T, shadow: '#8E8550' }));
  }, D);

  const g = { at: [1062, 755], z: 1000, h: H };
  S.shot('d', 'in', { x: -60, y: -70, z: -1500 });
  S.shot('d', 'hero', { ...g, size: 0.325, screen: [0.648, 0.61], sy: -0.08 });
  // the way out: first aside, almost at the same distance and height, so the group leaves whole by the right edge; then up and on
  S.shot('d', 'hold', { x: -24, y: 124, z: 598, sy: -0.08 }, 0.68);
  S.shot('d', 'turn', { x: -345, y: 158, z: 750, sy: -0.08 }, 0.835);
  S.shot('d', 'away', { x: -146, y: -141, z: 1240, sy: -0.015 }, 0.93);
  S.shot('d', 'out', { x: -170, y: -200, z: 1500 });
  S.shot('m', 'in', { x: -60, y: -70, z: -1500, sy: -0.06 });
  S.shot('m', 'hero', { ...g, size: 0.18, screen: [0.51, 0.43], sy: -0.14 });
  S.shot('m', 'hold', { x: 93, y: 155, z: 600, sy: -0.14 }, 0.68);
  S.shot('m', 'turn', { x: -250, y: 130, z: 745, sy: -0.13 }, 0.835);
  S.shot('m', 'away', { x: -141, y: -209, z: 1238, sy: -0.075 }, 0.93);
  S.shot('m', 'out', { x: -190, y: -290, z: 1500, sy: -0.06 });
}
