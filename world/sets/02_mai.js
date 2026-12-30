// 02 mai: the edge of the Mai village, late morning. Three Mai leaders welcome the two men from Tano; behind them the table is being set.
// Way in: the pale road over green hills, the two travellers seen from behind, sheep, a red car far off.
import { K, PAL } from '../kit/index.js';

const H = 150;                                             // a grown person at z 1000
const TEAL = '#2C968B';

// ---------------- ridges (home px of their own layer) ----------------
const far = [[-1800, 470], [-900, 430], [-300, 452], [150, 500], [520, 556], [860, 590], [1080, 580], [1400, 500], [1900, 420], [2600, 380], [3600, 410]];
const vHillD = [[-1500, 640], [-300, 650], [500, 668], [900, 672], [1020, 640], [1100, 586], [1200, 552], [1290, 486], [1400, 436], [1520, 420], [1640, 356], [1800, 316], [2100, 270], [3400, 200]];
// the phone picture is narrow and tall: there the houses start nearer to the middle and climb higher, over the roof of the near one
const vHillM = [[-1500, 640], [-300, 650], [500, 668], [820, 672], [920, 620], [980, 520], [1040, 440], [1110, 370], [1210, 300], [1360, 240], [1700, 190], [2200, 150], [3400, 110]];
const mid = [[-1500, 610], [-600, 590], [-100, 584], [260, 612], [560, 660], [860, 704], [1080, 712], [1400, 690], [1900, 640], [2600, 600], [3400, 620]];
const yard = [[-1500, 800], [0, 790], [500, 782], [800, 772], [1000, 764], [1300, 762], [1800, 764], [2400, 780], [3400, 830]];
const place = [[-1500, 900], [-300, 850], [200, 822], [560, 806], [820, 796], [1080, 794], [1400, 800], [1800, 816], [2400, 850], [3400, 910]];

// ---------------- the red car's road, far off on the left ----------------
const CAR = [[-420, 618], [-60, 640], [220, 652], [430, 668], [600, 694]];

/**
 * A meadow on a near layer, as in the videos: smooth sunny ground with a rolling fold or two, a road, brushed strokes, slim trees, and only a few low clumps.
 * o: size (nearest clump), reach (how far under the ridge things go), folds [[[x, y under the ridge], ...], ...], road [[x, y under the ridge, width]],
 * trees [[x, y under the ridge, height, seed, color], ...], add [[x, y under the ridge, w, h, flowers], ...], few (share of cells with a clump), colors
 */
function meadow(ctx, P, env, ridge, o) {
  const { size, reach, seed, road } = o, t = env.t, v = env.view, y0 = K.ridgeY(ridge, road[0][0]), R = road.map((q) => [q[0], y0 + q[1], q[2]]);
  const roadAt = (y) => { let i = 1; while (i < R.length - 1 && R[i][1] < y) i++; const a = R[i - 1], b = R[i], u = K.clamp((y - a[1]) / (b[1] - a[1])); return [K.lerp(a[0], b[0], u), K.lerp(a[2], b[2], u)]; };
  const off = (x, y, w) => { const q = roadAt(y); return Math.abs(x - q[0]) > q[1] * 0.58 + w; };
  const land = K.ground(ctx, P, ridge, 0, o.color, { color2: o.color2, depth: reach * 0.9, light: o.light || '#CDEB78', mottlePx: 3 });
  ctx.save(); ctx.clip(land);
  for (const [k, f] of (o.folds || []).entries()) {         // the next swell of the same slope: sunny along its top, then fading into the ground
    const q = f.map(([x, y]) => [x, y0 + y]), top = Math.min(...q.map((a) => a[1])), F = new Path2D(); F.moveTo(-9000, q[0][1]); F.lineTo(q[0][0], q[0][1]); K.splineTo(F, q); F.lineTo(11000, q[q.length - 1][1]); F.lineTo(11000, top + reach * 3); F.lineTo(-9000, top + reach * 3); F.closePath();
    P.fill(ctx, F, K.mix(o.color, o.color2, 0.3 + 0.25 * k), { mottlePx: 3, inner: (c) => P.wash(c, 0, top, 0, top + reach * 1.1, o.color2, 0, 0.8) });
  }
  K.road(ctx, P, R, {}); ctx.restore();
  const Z = size / 110;
  K.hillMarks(ctx, P, ridge, { seed: seed + 2, depth: reach, cell: size * 2.1, size: Z, color: K.mix(o.color2, '#2F8650', 0.3), light: '#D3F07C', scallop: 0.6, mound: 0.45, tuft: 0.9, flower: 0.4, tree: o.tree || 0, treeH: [50 * Z, 104 * Z], treeColor: K.mix(o.color2, '#2F8650', 0.45), avoid: (x, y) => !off(x, y, size * 1.25) });
  const L = [];
  for (const [x, dy, w, h, n] of o.add || []) L.push([y0 + dy, () => { K.fgBush(ctx, P, x, y0 + dy, w, h, { seed: x, color: '#1F6B4A', flowers: n, t }); K.grass(ctx, P, x + w * 0.42, y0 + dy + 3, w * 0.6, h * 0.8, { seed: x, t, colors: ['#2F8650', '#1F6B42', '#3E9B4A', '#17573F'] }); }]);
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
  L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
}

const HY = H / 1.18;                                       // the same person in the yard, z 1180
function yardArt(ctx, P, env) {
  const t = env.t, SH = '#A87A48';
  K.heroHouse(ctx, P, 1206, 780, 350, 214, { kit: 'mai', door: 'open', doorX: 0.15, doorW: 0.34, doorH: 0.66, steps: 1, side: -46, seed: 31, windows: [[0.8, 0.44, 0.13, 0.28, 'arch']], jug: false, pot: false, t });
  K.rug(ctx, P, 1388, 802, 240, 44, { color: '#2FA395', band: '#F3E3BC', stripe: '#1F7F78' });
  // one of the Mai brings food out of the house, one kneels and sets the table
  const u = K.ease(K.ramp(env.s, 0.2, 2.6)), go = env.aspect === 'm' ? 112 : 76, x = 1262 + go * u;
  K.person(ctx, P, x, 788, HY * 0.98, K.extra('mai', 12, { who: 'youth', pose: K.blend(K.act.walk(go * u, HY, { arms: 'carry' }), 'stand+carry', K.smooth(0.85, 1, u)), dir: 1, t, prop: 'tray', color: '#7FD6C4', shadow: SH }));
  K.person(ctx, P, 1424, 791, HY, K.extra('mai', 7, { who: 'woman', pose: 'kneel+offer', headTilt: 13, dir: -1, t, shadow: SH, hair: 'short', headwear: 'scarf', headwearColor: '#7FD6C4', color: '#2C968B', armF: { a: [34 + 14 * K.gesture(env.s, 2.2, 4.8, 0.8), 70], hand: 'relaxed' } }));
  const T = [1388, 812, 128, 24, 20]; K.lowTable(ctx, P, ...T, { cloth: TEAL });
  const at = (a, b) => K.tableTop(...T, a, b);
  for (const [n, a, b, s, o] of [['jug', -0.78, 0.35, 0.74, {}], ['plate', -0.36, 0.5, 0.7, { food: 'bread' }], ['cup', 0.0, 0.2, 0.74, {}], ['cup', 0.1, 0.35, 0.74, {}], ['plate', 0.3, 0.75, 0.64, { food: 'berries' }], ['plate', 0.74, 0.45, 0.68, { food: 'fruit' }]]) K.props[n](ctx, P, ...at(a, b), s, o);
  K.awning(ctx, P, 1388, 654, 236, 40, { kit: 'mai', posts: 150, t, seed: 4 });
}

function people(ctx, P, env) {
  const t = env.t, s = env.s;
  // the travellers come up the path from the side of the camera, then stand before their hosts
  const w = 1 - Math.pow(1 - K.ramp(s, 0, 1.75), 1.7), left = 1 - w, dist = -left * 190, set = K.smooth(0.86, 1, w);
  const px = (x) => x + (env.aspect === 'm' ? 30 : 0) * left, py = (y) => y + 150 * left;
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
  S.layer(4700, 'farHill', (ctx, P) => {
    K.ground(ctx, P, far, 0, '#C8E45A', { color2: '#93C94C', depth: 240, light: '#DDEE86' });
    K.hillMarks(ctx, P, far, { seed: 12, depth: 230, cell: 130, color: '#8DBB45', light: '#E4F297', tree: 0.4, treeH: [40, 84], treeColor: '#6DB548', tuft: 0.2 });
    // seen from close by when the camera leaves over it: a path going down to the river, bushes and a few trees
    K.road(ctx, P, [[1010, 592, 12], [1000, 612, 20], [1040, 640, 30], [1020, 690, 46], [960, 770, 74], [1000, 900, 120], [980, 1200, 230]], {});
    for (const [x, y, w] of [[1130, 630, 60], [890, 700, 80], [1180, 690, 96], [770, 752, 104], [660, 670, 80], [1300, 650, 80], [720, 860, 130], [1240, 880, 150]]) { K.bush(ctx, P, x, y, w * 0.8, w * 0.4, { seed: x, color: '#5DAE4A' }); if (x % 40) K.grass(ctx, P, x + w * 0.4, y + 2, w * 0.4, w * 0.3, { seed: x, colors: ['#5DAE4A', '#4FA246', '#7CC055'] }); }
    K.teardrop(ctx, P, 880, 655, 84, { seed: 5, color: '#4FA246' }); K.teardrop(ctx, P, 1220, 740, 120, { seed: 23, color: '#3E9B4A' });
  });
  S.layer(3400, 'village', (ctx, P, env) => {
    const m = env.aspect === 'm', vHill = m ? vHillM : vHillD;
    K.ground(ctx, P, vHill, 0, '#B0DB50', { color2: '#6DB648', depth: 330, light: '#D3EC7E' });
    K.hillMarks(ctx, P, vHill, { seed: 8, depth: 330, cell: 140, color: '#5DAE4A', bush: 0.25, tree: 0.2, treeH: [60, 110], avoid: (x) => x > 1040 });
    K.village(ctx, P, m ? 930 : 1090, 706, { kit: 'mai', rows: m ? 11 : 8, rowH: 50, stepX: m ? 34 : 50, scale: 0.84, seed: 77, xEnd: 2700, gap: 0.34, ridge: vHill, vis: env.vis });
    // grass and bushes along the foot of the lowest houses, and the path that goes on down to the river
    const x0 = m ? 930 : 1090, foot = [[x0 - 190, 800], [x0 - 90, 722], [x0 + 10, 700], [x0 + 330, 704], [x0 + 700, 697], [x0 + 1200, 703], [3600, 700], [3600, 1700], [x0 - 190, 1700]];
    P.fill(ctx, K.spline(foot.slice(0, 7).concat([[3600, 1700], [x0 - 190, 1700]]), true, 0.3), '#7FC04C', { mottlePx: 3, inner: (c) => P.wash(c, 0, 760, 0, 1000, '#5CAB45', 0, 1) });
    for (let i = 0, x = x0 - 24; x < Math.min(2700, env.view.x1 + 60); i++) { const h = (n) => K.hash(i, n, 71), w = 34 + 54 * h(1); if (env.vis(x, 700, 80)) K.bush(ctx, P, x, 708 + 5 * h(2), w, w * 0.46, { seed: i + 3, color: h(3) < 0.5 ? '#3E9B4A' : '#4FA246' }); x += w * 0.7 + 90 * h(4) * h(4) + 14; }
    if (m) for (const [x, y, h, sd] of [[770, 905, 150, 41], [560, 800, 120, 9], [1010, 985, 170, 5]]) { P.blob(ctx, x, y, h * 0.34, h * 0.05, '#3E8E45', 0.45); K.teardrop(ctx, P, x, y, h, { seed: sd, color: '#4FA246' }); K.bush(ctx, P, x + h * 0.55, y + 14, h * 0.5, h * 0.22, { seed: sd, color: '#4FA246' }); }
    if (!m) K.road(ctx, P, [[966, 652, 50], [950, 690, 72], [880, 760, 116], [800, 880, 190], [740, 1100, 330], [700, 1700, 640]], {});
  });
  S.layer(2300, 'mid', (ctx, P, env) => {
    K.treeGroup(ctx, P, 110, K.ridgeY(mid, 110) + 10, 170, { seed: 5 }); K.teardrop(ctx, P, 690, K.ridgeY(mid, 690) + 8, 150, { seed: 9, color: '#3A9649' });
    K.treeGroup(ctx, P, -560, K.ridgeY(mid, -560) + 10, 200, { seed: 8 }); K.roundTree(ctx, P, 1180, 716, 190, { seed: 6, shape: 'cloud' }); K.treeGroup(ctx, P, 1980, 650, 210, { seed: 3 });
    K.ground(ctx, P, mid, 0, '#A6D84C', { color2: '#5FAE45', depth: 230, light: '#C9EA74' });
    K.road(ctx, P, [[-900, 596, 20], ...CAR.map((q, i) => [q[0], q[1] + 2, 24 + i * 5]), [700, 742, 56], [860, 800, 84], [900, 900, 120], [860, 1100, 200], [900, 1600, 420]], {});
    K.hillMarks(ctx, P, mid, { seed: 22, depth: 500, cell: 110, flower: 0.25, color: '#4FA246', bush: 0.25, rock: 0.12, tuft: 0.7, avoid: (x, y) => x > -500 && x < 960 && y < 760 });
    const c = K.travel(CAR, env.t, 26, 15); K.props.car(ctx, P, c.x, c.y + 4, 0.82, { t: env.t });
  });
  S.layer(1180, 'yard', (ctx, P, env) => {
    K.teardrop(ctx, P, 640, K.ridgeY(yard, 640) + 8, 190, { seed: 41, shape: 'single', color: '#3A9649' });
    if (env.aspect === 'm') ctx.translate(-130, -50);      // on the phone the table is seen above and between the hosts
    K.ground(ctx, P, yard, 0, '#A4D84C', { color2: '#62B045', depth: 170 });
    if (env.aspect !== 'm') ctx.translate(-24, 0);
    yardArt(ctx, P, env);
  }, { near: 24 });
  S.layer(1000, 'people', (ctx, P, env) => {
    K.ground(ctx, P, place, 0, '#A2D64B', { color2: '#5CAB43', depth: 200, mottlePx: 3 });
    K.road(ctx, P, [[3300, 936, 34], [2500, 880, 44], [2000, 846, 52], [1700, 830, 60], [1420, 826, 70], [1160, 839, 74], [1050, 851, 78], [985, 868, 92], [962, 892, 112], [972, 930, 140], [990, 1000, 190]], {});
    K.hillMarks(ctx, P, place, { seed: 64, depth: 160, cell: 80, size: 0.5, scallop: 0.35, tuft: 0.9, flower: 0.4, avoid: (x, y) => y < K.ridgeY(place, x) + 12 || (x > 760 && x < 1500) });
    people(ctx, P, env);
  }, { near: 20 });
  const bank = [[-1500, 900], [-200, 850], [300, 826], [560, 816], [700, 834], [860, 872], [970, 882], [1090, 868], [1220, 842], [1360, 820], [1800, 830], [3300, 920]];
  S.layer(860, 'front', (ctx, P, env) => meadow(ctx, P, env, bank, { seed: 5, size: 80, reach: 300, few: 0.4, color: '#97D04A', color2: '#58A843',
    road: env.aspect === 'm' ? [[980, -8, 100], [1008, 60, 114], [1070, 150, 144], [1070, 260, 190], [1000, 420, 290], [1000, 1400, 700]] : [[978, -8, 108], [944, 50, 126], [900, 140, 164], [880, 420, 290], [880, 1400, 700]],
    add: env.aspect === 'm' ? [[1268, 296, 190, 96, 7], [868, 214, 110, 50, 4]] : [[600, 36, 190, 92, 6], [704, 40, 84, 30, 3], [1302, 46, 130, 54, 4]] }), { near: 18 });
  const near = [[-1200, 1120], [-300, 1064], [200, 1040], [700, 1044], [1200, 1036], [1700, 1046], [2200, 1070], [3200, 1140]];
  S.layer(640, 'near', (ctx, P, env) => meadow(ctx, P, env, near, { seed: 17, size: 130, reach: 620, tree: 0.14, folds: [[[-1600, 150], [-200, 190], [500, 120], [1100, 210], [1900, 110], [3600, 180]]], color: '#93CE4A', color2: '#52A344',
    road: env.aspect === 'm' ? [[1064, -14, 180], [1072, 110, 236], [1010, 300, 330], [950, 560, 450], [930, 1000, 680], [930, 3200, 1700]] : [[884, -14, 130], [840, 120, 210], [880, 340, 330], [800, 900, 560], [820, 3200, 1700]] }), { near: 16 });

  // ---------------- travel art: the road over the hills ----------------
  const D = { dist: 1000 };
  const h1 = [[-1500, 640], [-500, 600], [100, 640], [560, 690], [900, 706], [1300, 690], [1800, 620], [2500, 560], [3400, 590]];
  S.layer(-700, 'hillC', (ctx, P, env) => {
    K.treeGroup(ctx, P, 240, K.ridgeY(h1, 240) + 10, 270, { seed: 15 }); K.teardrop(ctx, P, 1720, K.ridgeY(h1, 1720) + 10, 330, { seed: 23, color: '#3A9649' });
    meadow(ctx, P, env, h1, { seed: 31, size: 120, reach: 760, tree: 0.22, color: '#A2D64C', color2: '#5BAC44', folds: [[[-1600, 40], [-500, 160], [300, 260], [900, 210], [1500, 90], [2300, 150], [3600, 60]], [[-1600, 420], [0, 520], [800, 470], [1700, 330], [3600, 420]]],
      trees: [[560, 150, 190, 41, '#4FA246'], [1380, 130, 210, 9, '#3A9649'], [130, 330, 330, 5, '#2F8A4B'], [1660, 330, 300, 41, '#3E9B4A']],
      road: [[926, -14, 76], [900, 90, 134], [960, 240, 220], [1050, 480, 340], [1120, 900, 520], [1150, 2600, 1300]] });
  }, D);
  // the two men from Tano on the road, seen from behind; sheep on the slope
  const h2 = [[-1500, 560], [-600, 610], [0, 650], [500, 672], [960, 668], [1400, 640], [2000, 590], [2700, 620], [3400, 580]];
  S.layer(-1650, 'hillB', (ctx, P, env) => {
    const T = env.t, X = (x) => x + (env.aspect === 'm' ? -10 : 40);
    K.teardrop(ctx, P, 270, K.ridgeY(h2, 270) + 10, 270, { seed: 6, color: '#2F8A4B' }); K.teardrop(ctx, P, 395, K.ridgeY(h2, 395) + 10, 205, { seed: 41, color: '#3E9B4A' }); K.roundTree(ctx, P, 1640, K.ridgeY(h2, 1640) + 10, 280, { seed: 3, shape: 'dome' });
    const y0 = K.ridgeY(h2, X(930)), road = [[930, 640, 58], [920, 690, 80], [950, 760, 124], [955, 850, 180], [900, 970, 240], [860, 1200, 380], [950, 1700, 640], [900, 2600, 1100], [900, 5200, 2300]].map(([x, y, w]) => [X(x), y - y0, w]);
    meadow(ctx, P, env, h2, { seed: 44, size: 170, reach: 1500, few: 0.45, deep: 1.6, tree: 0.2, color: '#AEDC4E', color2: '#66B246', road,
      folds: [[[-1700, 190], [-300, 90], [500, 230], [1200, 330], [2000, 170], [3700, 260]], [[-1700, 620], [200, 760], [1300, 560], [3700, 720]]] });
    for (const [x, y, h, sd, c] of [[250, 960, 300, 23, '#3E9B4A'], [120, 1010, 380, 9, '#2F8A4B'], [1560, 900, 290, 5, '#3A9649'], [1330, 1500, 400, 41, '#2F8A4B']]) { P.blob(ctx, x, y, h * 0.34, h * 0.05, '#2F7A3C', 0.5); K.teardrop(ctx, P, x, y, h, { seed: sd, color: c }); }
    for (const [x, y, k, o] of [[1210, 716, 1.6, {}], [1300, 742, 1.75, { dir: -1 }], [1390, 712, 1.5, {}], [1268, 690, 1.4, { goat: true, graze: 0 }], [1440, 760, 1.8, { dir: -1 }]]) K.props.sheep(ctx, P, x, y, k, { ...o, seed: x, t: T });
    K.person(ctx, P, X(905), 884, H, K.cast('elder', { pose: K.act.walkInPlace(T, { view: 'back' }), view: 'back', headTurn: 168 + 16 * K.sway(T, 5, 1), t: T, shadow: '#8E8550' }));
    K.person(ctx, P, X(988), 892, H * 1.04, K.cast('plum', { pose: K.act.walkInPlace(T, { view: 'back', phase: 0.4 }), view: 'back', bag: '#B9783E', t: T, shadow: '#8E8550' }));
  }, D);

  const g = { at: [1062, 755], z: 1000, h: H };
  S.shot('d', 'in', { x: -60, y: -70, z: -1500 });
  S.shot('d', 'hero', { ...g, size: 0.325, screen: [0.648, 0.61], sy: -0.08 });
  S.shot('d', 'out', { x: -170, y: -200, z: 1500 });
  S.shot('m', 'in', { x: -60, y: -70, z: -1500, sy: -0.06 });
  S.shot('m', 'hero', { ...g, size: 0.18, screen: [0.51, 0.43], sy: -0.14 });
  S.shot('m', 'out', { x: -190, y: -290, z: 1500, sy: -0.06 });
}
