// 06 check: the lane that opens onto the river, afternoon. Pairs from the team share the draft; a man is baptized.
import { K } from '../kit/index.js';

// The picture is laid out in pixels of the 16:9 hero frame (1920 x 1080). q(z) turns them into home px of the layer at depth z.
const CAM = { x: 0, y: 0, z: 250, sy: -0.1 }, HZ = 540 + CAM.sy * 1080, GROUND = 310, ADULT = 350;   // GROUND, ADULT: world units
const q = (z) => {
  const m = z / (z - CAM.z), X = (x) => 960 + (x - 960) / m, Y = (y) => 540 + (y - HZ) / m;
  return { m, X, Y, L: (v) => v / m, h: (ADULT * 1000) / z, foot: 540 + (GROUND * 1000) / z, pts: (a) => a.map(([x, y, w]) => (w == null ? [X(x), Y(y)] : [X(x), Y(y), w])) };
};
// Cost: a layer is painted only down to the line where nearer ground hides it for certain. fronts = [ridge, z, dist] ...
const behind = (S, z, dist, fronts, draw) => (ctx, P, env) => {
  const cy = env.cam.y - S.origin[1], cz = env.cam.z - S.origin[2]; let low = Infinity;
  for (const [ridge, zf, df] of fronts) {
    const d = zf - cz; if (d < 150 || d > 3000) continue;
    let m = -Infinity; for (const f of ridge) m = Math.max(m, f[1]);
    low = Math.min(low, cy + ((((m - 540) * df) / 1000 - cy) * (z - cz)) / d);
  }
  if (low === Infinity) return draw(ctx, P, env);
  ctx.save(); ctx.beginPath(); ctx.rect(-9000, -9000, 20000, 9000 + 540 + (low * 1000) / dist + (fronts.some((f) => f[1] < 0 && f[1] - cz > 150) ? 210 : 40)); ctx.clip(); draw(ctx, P, env); ctx.restore();
};
const SAND = '#E6CE98', DUST = '#A87A48';

// ---------------------------------------------------------------- the lane on the way in (1 home px = 1 world unit, dist 1000)
const LANE = [
  { z: -3700, cx: 440, gap: 430, L: [820, 520, 1], R: [700, 610, 2] },
  { z: -2700, cx: 720, gap: 410, L: [720, 640, 3], R: [840, 500, 4] },
  { z: -1750, cx: 910, gap: 420, L: [800, 560, 5], R: [720, 640, 6] },
  { z: -850, cx: 960, gap: 430, L: [760, 610, 7], R: [820, 540, 8] },
  { z: -100, cx: 970, gap: 450, L: [780, 520, 9], R: [700, 600, 10] },
];
const FEET = 540 + GROUND;
function laneCard(c, i) {
  const CX = c.cx;
  const ridge = [[CX - 4000, FEET - 30], [CX - 1900, FEET - 12], [CX - 660, FEET - 4], [CX, FEET - 2], [CX + 660, FEET - 4], [CX + 1940, FEET - 12], [CX + 4000, FEET - 30]];
  return (ctx, P, env) => {
    for (const [x, h, s] of [[CX - 1580, 760, 3], [CX + 1540, 820, 5], [i % 2 ? CX - 900 : CX + 920, 800, 8]]) if (env.vis(x, FEET - h / 2, h * 0.6)) K.roundTree(ctx, P, x, FEET, h, { seed: s + i, color: i % 2 ? '#4FA84E' : '#3C9650' });
    // The top of the sand is left out of the ground and fades in, so that it melts into the sand of the farther card.
    const HW = i === LANE.length - 1 ? 0 : c.gap - 70;
    ctx.save(); ctx.beginPath(); ctx.rect(-9000, -9000, 20000, 30000); ctx.moveTo(CX - HW, FEET - 60); ctx.lineTo(CX + HW, FEET - 60); ctx.lineTo(CX + HW, FEET + 80); ctx.lineTo(CX - HW, FEET + 80); ctx.closePath(); ctx.clip('evenodd');
    K.ground(ctx, P, ridge, 0, i === LANE.length - 1 ? '#5DB04C' : '#8FCF5A', { color2: '#4FA54C', depth: 260, light: i === LANE.length - 1 ? '#7CC257' : '#C4E77E' });
    ctx.restore();
    // The sand of the last pair narrows to the footpath that goes on to the river; the others meet the sand of the next pair.
    const last = i === LANE.length - 1, sand = last
      ? [[CX - 172, FEET - 6], [CX - 60, FEET - 10], [CX + 62, FEET - 6], [CX + 120, FEET + 26], [CX + 330, FEET + 62], [CX + 780, FEET + 92], [CX + 700, FEET + 210], [CX + 950, FEET + 520], [CX + 1500, FEET + 1300], [CX - 1440, FEET + 1300], [CX - 950, FEET + 520], [CX - 680, FEET + 210], [CX - 800, FEET + 92], [CX - 400, FEET + 60], [CX - 220, FEET + 24]]
      : [[CX - c.gap - 260, FEET - 6], [CX, FEET - 14], [CX + c.gap + 260, FEET - 6], [CX + c.gap + 420, FEET + 60], [CX + 1.5 * c.gap, FEET + 210], [CX + 2.1 * c.gap, FEET + 520], [CX + 3.4 * c.gap, FEET + 1300], [CX - 3.2 * c.gap, FEET + 1300], [CX - 2.1 * c.gap, FEET + 520], [CX - 1.45 * c.gap, FEET + 210], [CX - c.gap - 400, FEET + 60]];
    P.fill(ctx, K.spline(sand, true, 0.9), SAND, { grad: { x0: 0, x1: 0, y0: FEET - 4, y1: FEET + 76, stops: last ? [[0, SAND], [1, SAND]] : [[0, K.rgba(SAND, 0)], [0.25, K.rgba(SAND, 0.12)], [1, SAND]] }, mottle: 0.55, streak: 0.3, streakPx: 3, grain: 1.2, inner: (g) => {
      for (let j = 0; j < 9; j++) { const r = K.hash(j, i, 5), y = FEET + 110 + 60 * j; K.sponge(g, P, CX + (r - 0.5) * 2 * c.gap, y, 200 + 90 * r, 20 + 5 * j, j % 2 ? '#C9A66B' : '#F6E7BE', 0.5, { seed: j, kind: 'dry' }); }
      for (const d of [-1, 1]) P.blob(g, CX + d * (c.gap + 60), FEET + 26, 330, 44, '#B98A55', 0.42);   // warm shade at the foot of the walls
    } });
    // stones, tufts and low plants along the brow, so that the ground never ends in a ruled line
    for (let j = 0; j < 9; j++) { const u = K.hash(j, i, 21), v = K.hash(j, i, 22), x = CX + (j / 8 - 0.5) * 2 * (c.gap - 40), mid = Math.abs(x - CX) < 130; if (mid) continue; if (last || j % 3) K.grass(ctx, P, x + 40 * u, FEET + 8 + 10 * v, 60 + 40 * u, 26 + 26 * v, { seed: j + 9 * i, t: env.t }); if (last) K.bush(ctx, P, x + 30, FEET + 16, 130 + 60 * v, 34 + 22 * u, { seed: j, color: '#3E9A4E' }); }
    for (const [dx, dy, w] of [[-170, 70, 40], [236, 128, 52], [-300, 250, 66], [330, 330, 70], [-190, 520, 90]]) K.rocks(ctx, P, CX + dx + 30 * K.hash(i, dy, 4), FEET + dy, w, i * 7 + dy);
    for (const [dx, dy, w] of [[-240, 150, 80], [290, 230, 96], [-380, 400, 130], [420, 540, 150], [-60, 700, 130]]) K.grass(ctx, P, CX + dx * (1 + 0.2 * K.hash(i, dy, 6)), FEET + dy, w, w * 0.6, { seed: i + dy, t: env.t });
    for (const [side, H] of [[-1, c.L], [1, c.R]]) {
      const [w, h, s] = H, near = CX + side * c.gap, x = side < 0 ? near - w : near;
      // the houses behind, so that the side streets are never empty
      for (const j of [2, 1]) { const w2 = 640, X = side < 0 ? near - w - 150 - j * w2 : near + w + 150 + (j - 1) * w2, h2 = (j === 1 ? 0.8 : 1.05) * 560; if (env.vis(X + w2 / 2, FEET - h2 / 2, w2 * 0.62)) K.heroHouse(ctx, P, X, FEET - 14, w2, h2, { seed: s + 30 * j, door: j === 1 ? 'plank' : null, steps: 0, jug: false, pot: false, side: side * -70, shadow: DUST, t: env.t }); }
      if (!env.vis(x + w / 2, FEET - h / 2, w)) continue;
      K.heroHouse(ctx, P, x, FEET, w, h, { seed: s, side: -side * 96, door: s % 3 === 1 ? 'open' : 'plank', doorX: side < 0 ? 0.68 : 0.32, doorW: 150 / h, doorH: 320 / h, windows: [[side < 0 ? 0.27 : 0.75, 0.4, 0.15, 0.3, s % 2 ? 'arch' : 'rect']], awning: s % 3 === 0, line: s % 4 === 2 ? (side < 0 ? [0.04, 0.46, 3] : [0.54, 0.97, 3]) : null, jug: s % 2 === 0, pot: s % 2 === 1, shadow: DUST, t: env.t });
      K.bush(ctx, P, side < 0 ? near + 20 : near - 14, FEET + 16, 150, 62, { seed: s, color: '#3E9A4E' });
      K.grass(ctx, P, near - side * 60, FEET + 22, 90, 54, { seed: s, t: env.t });
    }
    if (i === 3) { K.props.sheep(ctx, P, CX + 250, FEET + 74, 1.9, { goat: true, color: '#F1E4CE', face: '#7A5566', dir: -1, graze: 1, seed: 4, t: env.t }); K.props.sheep(ctx, P, CX + 330, FEET + 48, 1.5, { goat: true, color: '#F1E4CE', face: '#7A5566', dir: 1, seed: 9, t: env.t }); K.props.basket(ctx, P, CX - 330, FEET + 44, 2, { fill: 'fruit' }); }
    if (i === 4) { K.props.pot(ctx, P, CX + 330, FEET + 46, 2.2, { seed: 2 }); K.props.pot(ctx, P, CX + 392, FEET + 54, 1.7, { seed: 5, color: '#C9764A' }); K.props.basket(ctx, P, CX - 350, FEET + 56, 2.2, { fill: 'bread' }); }
    if (i === 3) line(ctx, P, CX - 460, 262, CX + 460, 250, 5, 130, env.t, 3);
    if (i === 4) line(ctx, P, CX - 480, 246, CX + 480, 236, 6, 118, env.t, 8);
    if (i === 2) {   // a pair from the team at a door in the lane
      const h = ADULT, y = FEET + 26;
      K.person(ctx, P, CX - 600, y, h * 0.92, K.extra('tano', 61, { who: 'oldWoman', pose: 'listen', dir: 1, t: env.t, shadow: DUST, expr: 'smile' }));
      K.person(ctx, P, CX - 462, y + 12, h, K.cast('baldPlum', { pose: 'phone', prop: 'phone', dir: -1, t: env.t, shadow: DUST }));
      K.person(ctx, P, CX - 340, y + 4, h * 0.95, K.extra('tano', 63, { who: 'youth', color: '#E08AA8', ...K.act.talk(env.t, { seed: 3 }), dir: -1, t: env.t, shadow: DUST }));
    }
  };
}
const line = (ctx, P, x0, y0, x1, y1, n, h, t, seed) => K.clothLine(ctx, P, x0, y0, x1, y1, { n, h, t, seed, sag: 34, colors: ['#D0587F', '#FBEFD6', '#8A3F62', '#F3C56B', '#E9A0B4', '#FBEFD6'] });

// ---------------------------------------------------------------- the people
const BAPTIZED = { group: 'tano', skin: '#6B4029', hair: 'curly', hairColor: '#1E1830', beard: 'full', garment: 'tunic', sleeves: 'long', color: '#A8436A', color2: '#6E3560', collar: 'round', headwear: null, seed: 77 };

export default function (S) {
  const slopeR = q(2500).pts([[-3000, 470], [600, 450], [860, 430], [1000, 424], [1100, 444], [1200, 474], [1320, 480], [1440, 458], [1580, 420], [1720, 392], [1880, 370], [2100, 360], [3000, 400], [5000, 440]]), turfR = q(1150).pts([[-3000, 700], [0, 690], [500, 682], [860, 672], [1050, 670], [1400, 690], [5000, 760]]);
  const laneF = LANE.map((c) => [[[0, FEET - 2]], c.z, 1000]);
  LANE.forEach((c, i) => S.layer(c.z, 'lane' + i, behind(S, c.z, 1000, laneF.slice(0, i), laneCard(c, i)), { dist: 1000 }));

  // ---------------- the town on the far hill, a saddle beside it for the way out ----------------
  const Z1 = 4600, a = q(Z1), far = a.pts([[-3000, 330], [-600, 330], [200, 310], [760, 318], [960, 352], [1060, 378], [1150, 388], [1230, 368], [1310, 306], [1390, 284], [1470, 286], [1560, 318], [1660, 334], [1760, 312], [1880, 306], [2100, 330], [3200, 310], [5200, 340]]);
  S.layer(Z1, 'townHill', behind(S, Z1, Z1, [[slopeR, 2500, 2500], ...laneF], (ctx, P) => {
    const y = (x) => K.ridgeY(far, a.X(x)) + 5;
    K.town(ctx, P, a.X(1410), y(1410) + 4, a.L(250), { n: 7, seed: 12, ridge: far }); K.town(ctx, P, a.X(1800), y(1800) + 4, a.L(130), { n: 5, seed: 23, ridge: far });
    for (const [x, h] of [[1000, 56], [1020, 40], [1290, 60], [1542, 62], [1560, 44], [1716, 58], [1880, 60]]) K.teardrop(ctx, P, a.X(x), y(x), a.L(h), { slim: true, seed: x, color: '#8DBB58' });
    for (const [x, w] of [[1310, 70], [1520, 64], [1700, 60], [1880, 90]]) K.bush(ctx, P, a.X(x), y(x) + 4, a.L(w), a.L(w * 0.34), { seed: x, color: '#5FAE5A' });
    K.ground(ctx, P, far, 0, '#C6E26C', { color2: '#8CCB58', depth: 120, light: '#E4F09A' });
    K.hillMarks(ctx, P, far, { seed: 4, depth: 120, cell: 120, size: 0.7, color: '#7DBB55', tree: 0.1, treeH: [20, 40] });
    // the way over the saddle, with sheep and bushes beside it: the camera leaves along it
    K.road(ctx, P, a.pts([[1146, 389, a.L(9)], [1128, 398, a.L(15)], [1158, 414, a.L(24)], [1118, 438, a.L(38)], [1160, 474, a.L(58)], [1120, 540, a.L(90)], [1130, 700, a.L(150)]]), {});
    for (const [x, y, z] of [[1040, 408, 40], [1212, 404, 44], [1236, 430, 60], [1010, 446, 66], [1070, 470, 50], [1226, 478, 70], [960, 420, 54], [1300, 414, 56], [1180, 452, 30]]) K.bush(ctx, P, a.X(x), a.Y(y), a.L(z), a.L(z * 0.36), { seed: x, color: x % 4 ? '#5FAE4C' : '#4A9F4C' });
    for (const [x, y, h] of [[1066, 402, 44], [1056, 404, 30], [1254, 416, 50], [980, 452, 60]]) K.teardrop(ctx, P, a.X(x), a.Y(y), a.L(h), { seed: x, color: '#6DB24C' });
    for (const [x, y, o] of [[1088, 424, 1], [1102, 430, 0], [1076, 434, 1], [1194, 440, 0], [1206, 446, 1]]) K.props.sheep(ctx, P, a.X(x), a.Y(y), a.L(0.42), { dir: o ? 1 : -1, graze: o, seed: x });
  }));
  // bushes and flowers at the foot of the saddle: hidden behind the hills until the camera has climbed over them
  const Z1b = 4250, a2 = q(Z1b), foot = a2.pts([[-3000, 446], [700, 442], [980, 436], [1130, 450], [1290, 434], [1600, 440], [5000, 446]]);
  S.layer(Z1b, 'saddleFoot', (ctx, P, env) => K.foreground(ctx, P, foot, { seed: 27, size: a2.L(56), depth: a2.L(150), density: 0.55, t: env.t, color: '#7CC64C', color2: '#3F9E4A', bush: '#38954C', flowers: 0.5, rocks: 0.3, path: [a2.X(1140), a2.L(46), a2.L(-20)] }), { when: (env) => env.s > 6.2 });
  const Z2 = 3400, b = q(Z2), hills = b.pts([[-3000, 420], [0, 400], [700, 380], [900, 366], [1010, 372], [1110, 408], [1190, 420], [1270, 398], [1390, 352], [1500, 340], [1620, 362], [1720, 366], [1840, 340], [2060, 350], [3000, 340], [5000, 380]]);
  S.layer(Z2, 'hills', behind(S, Z2, Z2, [[slopeR, 2500, 2500], ...laneF], (ctx, P) => {
    K.ground(ctx, P, hills, 0, '#9FD452', { color2: '#6DBB4A', depth: 150, brush: 0.5, light: '#D3EC7C', inner: (c) => {
      K.ribbon(c, P, b.pts([[1450, 330, b.L(6)], [1404, 366, b.L(10)], [1440, 392, b.L(13)], [1372, 416, b.L(17)], [1372, 440, b.L(21)], [1290, 462, b.L(25)], [1196, 476, b.L(28)]]), '#E4E6A8'); K.ribbon(c, P, b.pts([[1860, 326, b.L(7)], [1810, 362, b.L(11)], [1836, 390, b.L(16)], [1770, 430, b.L(24)], [1790, 640, b.L(40)]]), '#E4E6A8');
    } });
    K.hillMarks(ctx, P, hills, { seed: 9, depth: 130, cell: 100, size: 0.9, color: '#5DAA48', scallop: 0.8, tree: 0.08, treeH: [30, 60], bush: 0.2 });
    K.road(ctx, P, b.pts([[1176, 422, b.L(8)], [1192, 432, b.L(13)], [1160, 446, b.L(20)], [1200, 466, b.L(30)], [1166, 496, b.L(44)], [1210, 560, b.L(70)], [1190, 700, b.L(110)], [1250, 900, b.L(170)], [1180, 1400, b.L(300)]]), {});
    for (const [x, y, z] of [[1090, 432, 54], [1250, 440, 60], [1050, 462, 80], [1290, 470, 76], [1110, 492, 60], [980, 440, 70], [1390, 450, 70], [940, 486, 90], [1250, 506, 80]]) K.bush(ctx, P, b.X(x), b.Y(y), b.L(z), b.L(z * 0.36), { seed: x, color: x % 4 ? '#4DA64A' : '#3E9A4C' });
    for (const [x, y, h] of [[1074, 440, 60], [1060, 444, 42], [1310, 452, 66], [1000, 470, 80]]) K.teardrop(ctx, P, b.X(x), b.Y(y), b.L(h), { seed: x, color: '#4F9F48' });
    for (const [x, y, z] of [[1230, 462, 24], [1130, 470, 28]]) K.rocks(ctx, P, b.X(x), b.Y(y), b.L(z), x);
  }));
  const Z3 = 2500, c3 = q(Z3), slope = slopeR;
  S.layer(Z3, 'slope', behind(S, Z3, Z3, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    const y = (x) => K.ridgeY(slope, c3.X(x)) + 8;
    K.roundTree(ctx, P, c3.X(1850), y(1850), c3.L(250), { seed: 6, shape: 'flat', tilt: -6, color: '#2F8A4E' }); K.treeGroup(ctx, P, c3.X(2040), y(2040), c3.L(230), { seed: 5 }); K.teardrop(ctx, P, c3.X(935), y(935), c3.L(190), { seed: 41, color: '#4B9F4E' }); K.teardrop(ctx, P, c3.X(1000), y(1000), c3.L(130), { seed: 43, color: '#6DB24C' });
    for (const [x, w] of [[1760, 110], [1930, 130], [1050, 100], [1610, 70], [1382, 96], [1790, 90]]) K.bush(ctx, P, c3.X(x), y(x) + 3, c3.L(w), c3.L(w * 0.42), { seed: x, color: '#3E9A50' });
    K.ground(ctx, P, slope, 0, '#8CCB4C', { color2: '#4FA84A', depth: 170, light: '#C6E66E' });
    K.hillMarks(ctx, P, slope, { seed: 31, depth: 150, cell: 86, size: 0.9, color: '#4A9C46', scallop: 0.85, tuft: 0.7, bush: 0.15, flower: 0.1, avoid: (x) => x > c3.X(1130) && x < c3.X(1300) });
    // the path from the town comes on down to the river
    K.road(ctx, P, c3.pts([[1216, 473, c3.L(40)], [1186, 488, c3.L(50)], [1236, 512, c3.L(66)], [1196, 552, c3.L(92)], [1260, 640, c3.L(140)], [1210, 800, c3.L(210)], [1290, 1080, c3.L(320)], [1190, 1700, c3.L(520)]]), {});
    for (const [X, Y, W] of [[1176, 480, 56], [1262, 484, 70], [1140, 520, 84], [1300, 540, 90], [1120, 640, 130], [1390, 620, 120]]) K.bush(ctx, P, c3.X(X), c3.Y(Y), c3.L(W), c3.L(W * 0.38), { seed: X, color: '#3E9A50' });
  }));
  // ---------------- the last houses of the lane, and the family at the door ----------------
  const Z4 = 2300, d = q(Z4), street = d.pts([[-3000, 578], [0, 578], [700, 580], [1000, 582], [1150, 590], [1400, 640], [5200, 700]]);
  S.layer(Z4, 'family', behind(S, Z4, Z4, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    const t = env.t, put = (x, y, k, o) => K.person(ctx, P, d.X(x), d.Y(y), d.h * k, { t, shadow: DUST, ...o });
    K.teardrop(ctx, P, d.X(500), d.foot, d.L(430), { seed: 41, shape: 'fat', color: '#3F9A4C' }); K.teardrop(ctx, P, d.X(612), d.foot, d.L(370), { seed: 44, color: '#69B24C' }); K.teardrop(ctx, P, d.X(958), d.foot, d.L(350), { seed: 47, color: '#5BAE4C' }); K.bush(ctx, P, d.X(1130), d.foot, d.L(110), d.L(46), { seed: 21, color: '#3E9A50' });
    K.ground(ctx, P, street, 0, '#A6DA5E', { color2: '#6DBB4C', depth: 110, brush: 0.35 });
    P.fill(ctx, K.spline(d.pts([[640, 584], [900, 580], [1080, 590], [1120, 606], [1060, 632], [940, 690], [840, 800], [820, 1100], [380, 1100], [410, 800], [500, 690], [570, 620]]), true, 0.9), SAND, { mottle: 0.5, streak: 0.3, grain: 1.2 });
    K.heroHouse(ctx, P, d.X(530), d.foot, d.L(420), d.L(300), { seed: 16, side: d.L(46), door: 'open', doorX: 0.86, doorW: 0.25, doorH: 0.6, steps: 1, t, shadow: DUST, windows: [[0.26, 0.42, 0.13, 0.3, 'arch'], [0.55, 0.42, 0.13, 0.3, 'arch']], jug: false, pot: false });
    const man = K.extra('tano', 4, { who: 'man', color: '#B8506F', color2: '#4A3050', skin: '#A5683F', headwear: null, beard: 'short', hair: 'crop' }), woman = K.extra('tano', 9, { who: 'woman', color: '#E08AA8', garment: 'robe', hair: 'bun', headwear: null });
    put(884, 588, 0.98, { ...man, pose: 'think', dir: 1, expr: 'focus' }); put(934, 590, 0.94, { ...woman, pose: 'clasp', dir: 1, expr: 'smile' });
    put(1082, 591, 0.95, K.cast('scarf', { ...K.act.talk(t, { seed: 5 }), dir: -1 }));
    put(1030, 596, 0.95, K.cast('youth', { pose: 'phone', prop: 'phone', dir: -1, expr: 'talk', talking: true }));
    put(972, 602, 1, K.extra('tano', 31, { who: 'boy', pose: 'rest', dir: 1, headTilt: -8, color: '#C24A72' }));
  }));
  const Z4b = 1600, n = q(Z4b), corner = n.pts([[-3000, 655], [0, 655], [430, 658], [700, 690], [1200, 800], [5000, 900]]);
  S.layer(Z4b, 'corner', behind(S, Z4b, Z4b, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    K.roundTree(ctx, P, n.X(150), n.foot, n.L(540), { seed: 11, shape: 'cloud', color: '#2F8A4E' });
    K.ground(ctx, P, corner, 0, '#93D056', { color2: '#58AC4C', depth: 140, brush: 0.35 });
    K.heroHouse(ctx, P, n.X(-420), n.foot, n.L(700), n.L(385), { seed: 24, side: n.L(70), door: 'plank', doorX: 0.55, doorW: 0.26, doorH: 0.58, steps: 1, t: env.t, shadow: DUST, windows: [[0.83, 0.42, 0.13, 0.3, 'rect']], line: [0.7, 0.98, 2], jug: false, pot: false });
    K.props.plantPot(ctx, P, n.X(388), n.Y(668), n.L(1.9), { seed: 4 }); K.bush(ctx, P, n.X(300), n.Y(668), n.L(120), n.L(50), { seed: 6, color: '#3E9A4E' });
  }));
  // ---------------- the far bank with the people who watch ----------------
  const Z5 = 1500, e = q(Z5), bank = e.pts([[-3000, 900], [700, 760], [1010, 660], [1110, 590], [1190, 552], [1320, 536], [1460, 542], [1580, 568], [1720, 584], [1900, 580], [2300, 566], [5000, 590]]);
  S.layer(Z5, 'farBank', behind(S, Z5, Z5, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    const t = env.t, put = (x, y, k, o) => K.person(ctx, P, e.X(x), e.Y(y), e.h * k, { t, ...o }), joy = K.gesture(env.s, 3.4, 7.5, 0.7);
    K.ground(ctx, P, bank, 0, '#86C94E', { color2: '#4DA54B', depth: 90, light: '#BFE36A' });
    K.hillMarks(ctx, P, bank, { seed: 14, depth: 60, cell: 60, size: 0.5, color: '#449A48', tuft: 0.9, flower: 0.3, bush: 0.2, avoid: (x) => x < e.X(1150) });
    for (const [X, Y, W] of [[1212, 556, 110], [1286, 548, 90], [1370, 548, 70]]) K.bush(ctx, P, e.X(X), e.Y(Y), e.L(W), e.L(W * 0.36), { seed: X, color: '#3E9A50' });
    K.bush(ctx, P, e.X(1130), e.Y(600), e.L(130), e.L(54), { seed: 5, color: '#3E9A50' }); K.bush(ctx, P, e.X(1470), e.Y(556), e.L(120), e.L(44), { seed: 9, color: '#4BA552' });
    put(1560, 586, 0.97, K.cast('wrap', { pose: 'heart', dir: -1, expr: 'smile' })); put(1634, 598, 1, K.cast('elder', { pose: K.blend('listen', 'pray', joy), dir: -1, expr: 'smile' }));
    put(1792, 602, 0.92, K.cast('grandma', { pose: 'pray', dir: -1, expr: 'smile' })); put(1850, 614, 1, K.extra('tano', 12, { who: 'girl', ...(env.s > 0 ? { pose: K.blend('rest', K.act.clap(t, { period: 0.8 }).pose || 'clap', joy) } : { pose: 'rest' }), dir: -1, expr: 'smile' }));
  }));
  // ---------------- the river, our bank, the children ----------------
  const Z6 = 1150, w = q(Z6), turf = turfR;
  const river = w.pts([[1130, 600, 0.6], [1200, 576, 0.4], [1330, 566, 0.4], [1480, 574, 0.5], [1600, 608, 0.7], [1760, 624, 0.7], [2100, 630, 0.7], [7000, 640, 1], [7000, 3400, 1], [700, 3400, 1], [860, 1700, 1], [980, 1240, 1], [1062, 1050, 1.2], [1112, 940, 1.4], [1126, 850, 1.2], [1122, 750, 1], [1112, 660, 0.8]]);
  S.layer(Z6, 'river', behind(S, Z6, Z6, laneF, (ctx, P, env) => {
    const t = env.t, put = (x, y, k, o) => K.person(ctx, P, w.X(x), w.Y(y), w.h * k, { t, shadow: '#2C7A3F', ...o });
    K.ground(ctx, P, turf, 0, '#9AD45A', { color2: '#4FA84C', depth: 230 });
    K.hillMarks(ctx, P, turf, { seed: 3, depth: 300, cell: 110, size: 0.8, color: '#4FA246', tuft: 0.8, flower: 0.4, avoid: (x, y) => x > w.X(420) && x < w.X(1100) && y < w.Y(860) });
    P.fill(ctx, K.spline(w.pts([[560, 668], [900, 664], [1000, 676], [900, 712], [700, 770], [560, 850], [500, 980], [560, 1240], [700, 1700], [-300, 1700], [60, 1240], [130, 980], [250, 830], [420, 730]]), true, 0.9), SAND, { mottle: 0.55, streak: 0.3, streakPx: 3, grain: 1.2, inner: (c) => { for (let i = 0; i < 8; i++) K.sponge(c, P, w.X(620 - i * 40 + 60 * K.hash(i, 2, 1)), w.Y(690 + i * 46), 110, 12 + 2 * i, i % 2 ? '#C9A66B' : '#F6E7BE', 0.5, { seed: i, kind: 'dry' }); } });
    for (const [x, y, z] of [[566, 850, 60], [512, 960, 76], [905, 716, 44], [250, 838, 60], [140, 965, 80], [700, 778, 50]]) K.grass(ctx, P, w.X(x), w.Y(y), w.L(z), w.L(z * 0.55), { seed: x, t });
    K.bay(ctx, P, river, { t, beach: 24, shallow: 26, far: 0.4, seed: 5, color: '#56CDD3', deep: '#35B4C2' });
    for (const [x, y, z] of [[1118, 930, 60], [1064, 1040, 70]]) K.reeds(ctx, P, w.X(x), w.Y(y), w.L(z * 1.5), { seed: x, t });
    K.rocks(ctx, P, w.X(1084), w.Y(1000), w.L(64), 7);
    // a low stone step where curly sits with three children
    for (const [x0, x1, y0, y1, col] of [[744, 876, 726, 790, '#EBC188'], [726, 904, 772, 800, '#DDAA6C']]) P.fill(ctx, K.roundPoly(w.pts([[x0, y0], [x1, y0], [x1 + 4, y1], [x0 - 4, y1]]), 6), col, { mottle: 0.5, grain: 1.2, inner: (c) => { c.fillStyle = K.rgba('#FFE9BC', 0.7); c.fillRect(w.X(x0 - 6), w.Y(y0), w.L(x1 - x0 + 12), w.L(9)); } });
    const lis = K.gesture(env.s, 1.2, 6.2, 1);
    put(806, 800, 0.98, K.cast('curly', { pose: 'bench+phone', seat: 42, prop: 'phone', dir: 1, expr: 'smile', headTurn: 42 + 16 * lis, shadow: false }));
    put(1014, 802, 1.02, K.cast('tanoBoy', { ...K.act.talk(t, { seed: 2, two: true }), dir: -1 }));
    put(956, 838, 1, K.extra('tano', 44, { who: 'girl', pose: 'sit', dir: 1, view: 'back', headTurn: 130, color: '#E9A0B4' }));
    put(872, 848, 1.02, K.cast('tanoGirl', { pose: 'sit', dir: 1, expr: 'laugh' }));
  }));
  // ---------------- the baptism ----------------
  const Z7 = 1000, v = q(Z7);
  S.layer(Z7, 'baptism', (ctx, P, env) => {
    const u = K.smooth(0.6, 4.7, env.s), x = v.X(env.aspect === 'm' ? 1446 : 1386), y = v.Y(848), h = v.h * 1.36, s = h / 200;
    for (const [dx, r, a] of [[2, 30, 0.42], [47, 32, 0.46]]) for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = a * (1 - i * 0.18); ctx.fillStyle = i < 2 ? '#5B4A7E' : '#3E86A0'; ctx.beginPath(); ctx.ellipse(x + dx * s + K.sway(env.t, 3, 2.4 * s, i * 0.23), y + (2 + i * 6) * s, (r - i * 3.4) * s, 3.4 * s, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    K.baptism(ctx, P, x, y, h, { a: K.cast('plum'), b: BAPTIZED, u, t: env.t, drops: false, bMore: { pose: { pose: 'wade', depth: K.lerp(2, 30, u), lean: K.lerp(-4, -56, u), headTilt: K.lerp(8, 10, u), headTurn: 62, expr: 'pray' } } });
    // drops fall from his hair and shoulders, clear of the faces
    ctx.save(); ctx.fillStyle = '#CFF5EE';
    for (let i = 0; i < 4; i++) { const l = K.loop(env.t, 1.5, i * 0.27), y0 = y - [34, 20, 26, 16][i] * s; ctx.globalAlpha = K.smooth(0, 0.15, l) * (1 - K.smooth(0.85, 1, l)) * 0.9 * K.smooth(0.6, 0.9, u); ctx.beginPath(); ctx.ellipse(x + [-60, -52, -66, -46][i] * s, y0 + (y - y0) * l * l, 0.8 * s, 2.1 * s, 0, 0, 6.3); ctx.fill(); }
    ctx.restore();
    // the water laps round the cloth, so the hem is never a ruled line
    ctx.save(); ctx.fillStyle = '#B5EFE9'; ctx.globalAlpha = 0.92;
    for (const [dx, r] of [[2, 29], [K.lerp(53, 52, u), K.lerp(36, 43, u)]]) { const a = x + (dx - r) * s, b = x + (dx + r) * s, m = (a + b) / 2, l = K.sway(env.t, 3.1, 0.5 * s, dx * 0.01); ctx.beginPath(); ctx.moveTo(a - 2 * s, y + 1.2 * s); ctx.quadraticCurveTo(m, y + 5 * s + l, b + 2 * s, y + 1.2 * s); ctx.quadraticCurveTo(m, y + 12.6 * s + l, a - 2 * s, y + 1.2 * s); ctx.fill(); }
    ctx.restore();
  });
  // ---------------- near bank ----------------
  const Z8 = 700, g = q(Z8), near = g.pts([[-3000, 960], [0, 1022], [420, 1050], [900, 1120], [1200, 1210], [1500, 1240], [1720, 1190], [1900, 1120], [2200, 1070], [5000, 1090]]);
  S.layer(Z8, 'nearBank', behind(S, Z8, Z8, laneF, (ctx, P, env) => {
    K.foreground(ctx, P, near, { seed: 12, size: 80, depth: 330, t: env.t, color: '#86C94E', color2: '#46A44C', bush: '#38954C', flowers: 0.7, rocks: 0.4, density: 0.42, rows: 2, clear: [[g.X(20), g.X(520)]] });
    P.fill(ctx, K.spline(g.pts([[112, 1026], [300, 1030], [470, 1046], [560, 1180], [800, 1500], [1300, 2200], [2800, 4600], [6000, 9000], [-3000, 9000], [-900, 4600], [-160, 2200], [40, 1500], [84, 1180]]), true, 0.9), SAND, { mottle: 0.55, streak: 0.3, streakPx: 3, grain: 1.2, inner: (c) => { for (let i = 0; i < 6; i++) K.sponge(c, P, g.X(300 + 60 * i), g.Y(1090 + i * 130), 90 + 16 * i, 10 + 3 * i, i % 2 ? '#C9A66B' : '#F6E7BE', 0.5, { seed: i, kind: 'dry' }); } });
    for (const [x, y, z] of [[60, 1080, 80], [470, 1084, 80], [600, 1230, 110], [40, 1240, 110], [830, 1520, 150], [60, 1540, 150]]) K.grass(ctx, P, g.X(x), g.Y(y), g.L(z), g.L(z * 0.6), { seed: x + y, t: env.t });
    // tall dark reeds on the near bank, against the water
    const dark = ['#1F6B42', '#2C7A3F', '#16553C'];
    K.grass(ctx, P, g.X(1860), g.Y(1140), g.L(280), g.L(190), { seed: 5, t: env.t, colors: dark }); K.reeds(ctx, P, g.X(1770), g.Y(1180), g.L(170), { seed: 3, t: env.t, colors: dark }); K.reeds(ctx, P, g.X(1940), g.Y(1110), g.L(230), { seed: 8, t: env.t, colors: dark });
    K.fgBush(ctx, P, g.X(1920), g.Y(1150), g.L(420), g.L(150), { seed: 9, flowers: 5, color: '#1F6B42', t: env.t });
  }), { near: 18 });

  S.shot('d', 'in', { x: 0, y: -60, z: -1300, sy: -0.06 });
  S.shot('d', 'hero', { ...CAM });
  S.shot('d', 'lift', { x: 90, y: -270, z: 470, sy: -0.08 }, 0.85);
  S.shot('d', 'out', { x: 400, y: -290, z: 1500, sy: -0.04 });
  S.shot('m', 'in', { x: 0, y: -60, z: -1300, sy: -0.12 });
  S.shot('m', 'hero', { x: 232, y: 0, z: 250, sy: -0.17 });
  S.shot('m', 'lift', { x: 270, y: -300, z: 450, sy: -0.13 }, 0.85);
  S.shot('m', 'out', { x: 480, y: -290, z: 1500, sy: -0.08 });
}
