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
const SAND = '#E5DCA2', DUST = '#A87A48';   // SAND: the one colour of the lane, the footpath and the road over the hills

// THE ROAD OUT, in world units of the set: [x, y, width], far to near, for the two cameras. From the crest of each layer downward, a piece follows the line on which the crest of the
// next nearer layer slides over it while the camera flies by, at the width the road has there; so the pieces meet at every moment. The town piece ends where the footpath of the tea fields begins.
const ROAD = {
  d: { slope: [[500,30,86], [500,86,90], [552,130,106], [478,190,130], [600,275,176], [566,360,226], [673,472,292], [666,600,334], [703,900,451], [759,3200,1604]],
    hills: [[620,-90,46], [620,-42,52], [684,-12,60], [606,26,76], [708,76,100], [698,136,127], [701,220,131], [685,310,143], [628,360,155], [583,450,179], [555,620,219], [515,900,288], [452,1400,406], [358,3200,928]],
    foot: [[722,30,70], [715,74,74], [702,130,83], [692,210,95], [682,330,112], [671,500,136], [654,800,177], [620,1300,265], [569,3200,652]],
    town: [[692,-240,38], [692,-191,40], [752,-166,44], [704,-138,50], [810,-104,60], [853,-55,69], [854,30,71], [812,90,76], [755,120,82], [749,200,93], [749,330,112], [753,600,153], [763,1200,244], [778,3200,651]] },
  m: { slope: [[500,30,86], [500,86,90], [552,130,106], [478,190,130], [600,275,176], [566,360,226], [650,472,292], [645,600,334], [661,900,450], [685,3200,1600]],
    hills: [[620,-90,46], [620,-42,52], [684,-12,60], [606,26,76], [640,76,100], [604,136,127], [610,220,131], [606,310,143], [558,360,155], [508,450,179], [461,620,219], [388,900,288], [270,1400,405], [93,3200,926]],
    foot: [[686,30,70], [679,74,74], [664,130,83], [652,210,95], [637,330,112], [619,500,135], [589,800,176], [530,1300,261], [442,3200,642]],
    town: [[692,-240,38], [692,-191,40], [752,-166,44], [704,-138,50], [750,-104,60], [764,-55,69], [772,30,71], [752,90,76], [705,120,82], [695,200,93], [688,330,111], [674,600,152], [636,1200,272], [579,3200,725]] },
};
// the footpath on the near bank, made in the same way between the lane and the path at the river
const NEAR = {
  d: [[-358, 284, 206], [-358, 298, 212], [-300, 380, 236], [-190, 480, 266], [-150, 560, 292], [-185, 690, 360], [-228, 800, 418], [-300, 1010, 526], [-420, 1450, 760], [-700, 3200, 1660]],
  m: [[-297, 284, 206], [-297, 298, 212], [-240, 380, 236], [-170, 480, 262], [-165, 560, 292], [-280, 690, 360], [-380, 800, 418], [-560, 1010, 526], [-940, 1450, 760], [-2300, 3200, 1660]],
};
/** a road given in world units, drawn on the ground whose path is gp (so that a crest cuts it cleanly) */
const road = (ctx, P, z, pts, gp, o = {}) => {
  ctx.save(); if (gp) ctx.clip(gp); const p = K.road(ctx, P, pts.map(([x, y, w]) => [960 + (x * 1000) / z, 540 + (y * 1000) / z, (w * 1000) / z]), { color: SAND, ...o });
  if (o.tint) { ctx.clip(p); P.wash(ctx, 0, 540 + (o.tint[1] * 1000) / z, 0, 540 + (o.tint[2] * 1000) / z, o.tint[0], 0.85, 0); }
  ctx.restore();
};
/** a bush that stands in the grass: a soft shadow under it and blades over its foot */
const rooted = (ctx, P, x, y, w, h, o) => {
  P.blob(ctx, x, y + h * 0.05, w * 0.56, h * 0.17, '#1F5B3C', 0.42); K.bush(ctx, P, x, y, w, h, o);
  for (let i = 0; i < 5; i++) K.tuft(ctx, x + (i / 4 - 0.5) * w * 0.78, y + h * (0.13 + 0.05 * K.hash(i, 3, o.seed)), h * (0.26 + 0.16 * K.hash(i, 7, o.seed)), i % 2 ? '#7CC250' : '#9AD65C', { seed: o.seed + i });
};

// ---------------------------------------------------------------- the lane on the way in (1 home px = 1 world unit, dist 1000)
const LANE = [
  { z: -3700, cx: 440, gap: 430, L: [820, 520, 1], R: [700, 610, 2] },
  { z: -2700, cx: 720, gap: 410, L: [720, 640, 3], R: [840, 500, 4] },
  { z: -1750, cx: 910, gap: 420, L: [800, 560, 5], R: [720, 640, 6] },
  { z: -850, cx: 960, gap: 430, L: [760, 610, 7], R: [820, 540, 8] },
  { z: -100, cx: 970, gap: 450, L: [780, 520, 9], R: [700, 600, 10] },
];
const RISE = 330, FEET = 540 + GROUND, ROOF = '#EDBE84';
function laneCard(c, i) {
  const CX = c.cx;
  const ridge = [[CX - 4000, FEET - 30], [CX - 1900, FEET - 12], [CX - 660, FEET - 4], [CX, FEET - 2], [CX + 660, FEET - 4], [CX + 1940, FEET - 12], [CX + 4000, FEET - 30]];
  return (ctx, P, env) => {
    for (const [x, h, s] of [[CX - 1580, 760, 3], [CX + 1540, 820, 5], [i % 2 ? CX - 900 : CX + 920, 800, 8]]) if (env.vis(x, FEET - h / 2, h * 0.6)) K.roundTree(ctx, P, x, FEET, h, { seed: s + i, color: i % 2 ? '#4FA84E' : '#3C9650' });
    // The sand is a lane with green verges, narrower on the phone. The ground is left out where the sand lies, and the top of the sand fades in, so that it melts into the sand of the farther card.
    const m = env.aspect === 'm', last = i === LANE.length - 1, H = c.gap * (m ? (i === 3 ? 0.4 : 0.47) : 0.8), half = (o) => H * (1 + Math.max(o, -14) / 370), side = (d) => [[-14, 0], [40, 6], [130, -10], [270, 14], [520, -20], [900, 20], [1700, 0], [3000, 0]].map(([o, wob]) => [CX + d * (half(o) + wob * (d > 0 ? 1 : -1)), FEET + o]);
    // On the phone the third pair stands to the left of the fourth: its right edge starts where the sand of the fourth comes over the crest (+50 to +126 while the camera flies in) and widens from there.
    const bend = m && i === 2, right = side(1); if (bend) right.splice(0, 4, [CX + 60, FEET - 14], [CX + 92, FEET + 40], [CX + 158, FEET + 130], [CX + 268, FEET + 270]);
    const edge = (d, o) => (bend && d > 0 && o < 520 ? 76 + 0.73 * o : half(o));
    const sand = !last ? K.spline([...side(-1).reverse(), ...right], true, 0.7)
      : K.spline((m ? [[-172, -6], [-100, -10], [-28, -6], [20, 24], [96, 58], [214, 104], [250, 210], [410, 520], [500, 700], [800, 1300], [-800, 1300], [-520, 700], [-430, 520], [-290, 210], [-310, 110], [-262, 58], [-206, 24]]
        : [[-190, -6], [-100, -10], [-12, -6], [70, 26], [290, 62], [620, 96], [620, 210], [820, 520], [1400, 1300], [-1400, 1300], [-860, 520], [-640, 210], [-690, 96], [-380, 60], [-226, 24]]).map(([x, y]) => [CX + x, FEET + y]), true, 0.9);
    ctx.save(); if (!last) { const hole = new Path2D(); hole.rect(-9000, -9000, 20000, 30000); hole.addPath(sand); ctx.clip(hole, 'evenodd'); }
    K.ground(ctx, P, ridge, 0, last ? '#5DB04C' : '#8FCF5A', { color2: '#4FA54C', depth: 260, light: last ? '#7CC257' : '#C4E77E' });
    ctx.restore();
    // The sand of the last pair narrows to the footpath that goes on to the river; the others meet the sand of the next pair.
    P.fill(ctx, sand, SAND, { grad: { x0: 0, x1: 0, y0: FEET - 6, y1: FEET + 34, stops: last ? [[0, SAND], [1, SAND]] : [[0, K.rgba(SAND, 0)], [1, SAND]] }, mottle: 0.5, mottlePx: 3, grain: 1.1, inner: (g) => {
      for (let j = 0; j < 14; j++) { const u = K.hash(j, i, 5), y = FEET + 70 + 46 * j, h = half(y - FEET); K.sponge(g, P, CX + (u - 0.5) * 1.7 * h, y, 90 + 90 * u, 15 + 2 * j, j % 2 ? '#C9BE80' : '#F6F0C4', 0.5, { seed: j + 20 * i }); }
      g.fillStyle = K.rgba('#A8955C', 0.55); for (let j = 0; j < 16; j++) { const y = FEET + 60 + 640 * K.hash(j, i, 8) ** 1.5; g.beginPath(); g.ellipse(CX + (K.hash(j, i, 9) - 0.5) * 1.8 * half(y - FEET), y, 5 + 0.012 * (y - FEET), 2.4 + 0.005 * (y - FEET), 0, 0, 6.3); g.fill(); }
    } });
    // what grows on the verges stands beside the sand, never on it
    for (const d of [-1, 1]) for (const [o, w, k] of last ? [[16, 74, 0], [150, 96, 1], [330, 120, 2]] : [[14, 84, 0], [70, 70, 1], [150, 96, 2], [330, 130, 3], [600, 170, 4]]) {
      const u = K.hash(i, k, 6 + d), x = CX + d * ((last ? (o < 60 ? 260 : m ? 270 + 0.36 * o : 660 + 0.4 * o) : edge(d, o)) + w * (0.3 + 0.35 * u)), y = FEET + o;
      if ((k + i) % 3 === 1 && o > 60) K.rocks(ctx, P, x, y, w * 0.6, i * 7 + o); else K.grass(ctx, P, x, y, w, w * 0.6, { seed: i + o + d, t: env.t });
      if (m && o > 60) K.fgBush(ctx, P, x + d * w * 1.1, y - 6, w * 1.9, w * 0.72, { seed: i * 5 + k + 3 * d, color: k % 2 ? '#3E9A4E' : '#2F8A4A', flowers: k % 2 ? 4 : 0, t: env.t });
    }
    if (bend) { K.fgBush(ctx, P, CX + 158, FEET + 12, 130, 46, { seed: 23, color: '#3E9A4E', t: env.t }); K.grass(ctx, P, CX + 112, FEET + 16, 70, 40, { seed: 31, t: env.t }); }
    if (last) for (let j = 0; j < 9; j++) { const u = K.hash(j, i, 21), v = K.hash(j, i, 22), x = CX + (j / 8 - 0.5) * 2 * (c.gap - 40); if (Math.abs(x - CX + 100) < 150) continue; K.grass(ctx, P, x + 40 * u, FEET + 8 + 10 * v, 60 + 40 * u, 26 + 26 * v, { seed: j + 9 * i, t: env.t }); K.bush(ctx, P, x + 30, FEET + 16, 130 + 60 * v, 34 + 22 * u, { seed: j, color: '#3E9A4E' }); }
    // While the story of the storm hangs over the far shore of the place before (until about .8 of it), nothing may stand on that crest: the tall parts of the first two cards
    // are sunk behind the lane houses and come up as the camera climbs over the bay.
    const sink = i < 2 ? RISE * (1 - K.smooth(-5.5, -3.1, env.s)) : 0, F = FEET + sink;
    for (const [side, H] of [[-1, c.L], [1, c.R]]) {
      const [w, h, s] = H, near = CX + side * c.gap, x = side < 0 ? near - w : near;
      // the houses behind, so that the side streets are never empty
      for (const j of [2, 1]) { const w2 = 640, X = side < 0 ? near - w - 150 - j * w2 : near + w + 150 + (j - 1) * w2, h2 = (j === 1 ? 0.8 : 1.05) * 560; if (sink < RISE && env.vis(X + w2 / 2, F - h2 / 2, w2 * 0.62)) K.heroHouse(ctx, P, X, F - 14, w2, h2, { seed: s + 30 * j, door: j === 1 ? 'plank' : null, steps: 0, jug: false, pot: false, side: side * -70, shadow: DUST, t: env.t }); }
      if (!env.vis(x + w / 2, FEET - h / 2, w)) continue;
      // the first houses of the lane come over the hill as roofs only: an upper room and a dome break the long roof line
      if (i < 2 && sink < RISE) {
        const ux = x + w * (side < 0 ? 0.08 : 0.5), dx = x + w * (side < 0 ? 0.76 : 0.24), top = F - h, dome = new Path2D(); dome.ellipse(dx, top + 6, w * 0.15, h * 0.24, 0, Math.PI, 0); dome.closePath();
        P.fill(ctx, dome, '#F1D3A0', { mottle: 0.4, inner: (g) => { P.blob(g, dx - w * 0.05, top - h * 0.15, w * 0.1, h * 0.1, '#FFF0CC', 0.7); P.blob(g, dx + w * 0.12, top, w * 0.09, h * 0.26, '#CF9A62', 0.5); } });
        K.heroHouse(ctx, P, ux, top + 6, w * 0.42, h * 0.46, { seed: s + 60, side: -side * 40, door: null, steps: 0, jug: false, pot: false, jar: false, bush: false, shadow: false, roof: ROOF, windows: [[0.5, 0.46, 0.16, 0.36, 'arch']], t: env.t });
      }
      K.heroHouse(ctx, P, x, FEET, w, h, { seed: s, ...(i < 2 ? { roof: ROOF } : {}), side: -side * 96, door: s % 3 === 1 ? 'open' : 'plank', doorX: side < 0 ? 0.68 : 0.32, doorW: 150 / h, doorH: 320 / h, windows: [[side < 0 ? 0.27 : 0.75, 0.4, 0.15, 0.3, s % 2 ? 'arch' : 'rect']], awning: s % 3 === 0, line: s % 4 === 2 ? (side < 0 ? [0.04, 0.46, 3] : [0.54, 0.97, 3]) : null, jug: s % 2 === 0, pot: s % 2 === 1, shadow: DUST, t: env.t });
      K.bush(ctx, P, side < 0 ? near + 20 : near - 14, FEET + 16, 150, 62, { seed: s, color: '#3E9A4E' });
      K.grass(ctx, P, near - side * 60, FEET + 22, 90, 54, { seed: s, t: env.t });
    }
    if (i === 3) { const g = m ? -10 : 190; K.props.sheep(ctx, P, CX + g, FEET + 96, 3.4, { goat: true, color: '#F1E4CE', face: '#7A5566', dir: -1, graze: 1, seed: 4, t: env.t }); K.props.sheep(ctx, P, CX + g + 104, FEET + 60, 2.8, { goat: true, color: '#F1E4CE', face: '#7A5566', dir: 1, seed: 9, t: env.t }); K.props.basket(ctx, P, CX - (m ? 236 : 366), FEET + 40, 2, { fill: 'fruit' }); }
    if (i === 4) { K.props.pot(ctx, P, CX + 330, FEET + 46, 2.2, { seed: 2 }); K.props.pot(ctx, P, CX + 392, FEET + 54, 1.7, { seed: 5, color: '#C9764A' }); K.props.basket(ctx, P, CX - 350, FEET + 56, 2.2, { fill: 'bread' }); }
    if (i === 3) line(ctx, P, CX - 460, 262, CX + 460, 250, 5, 130, env.t, 3);
    if (i === 4) line(ctx, P, CX - 480, 246, CX + 480, 236, 6, 118, env.t, 8);
    // A pair from the team at a door in the lane. They leave the picture through its side, whole: on the phone from this card; in 16:9, where the camera is still high here, from the next one.
    if (i === (m ? 2 : 3)) {
      const h = ADULT, y = FEET + 26, X = m ? CX : CX - 150;
      K.person(ctx, P, X - 600, y, h * 0.92, K.extra('tano', 61, { who: 'oldWoman', pose: 'listen', dir: 1, t: env.t, shadow: '#3C7A3E', expr: 'smile' }));
      K.person(ctx, P, X - 462, y + 12, h, K.cast('baldPlum', { pose: 'phone', prop: 'phone', dir: -1, t: env.t, shadow: '#3C7A3E' }));
      K.person(ctx, P, X - 340, y + 4, h * 0.95, K.extra('tano', 63, { who: 'youth', color: '#E08AA8', ...K.act.talk(env.t, { seed: 3 }), dir: -1, t: env.t, shadow: '#3C7A3E' }));
    }
  };
}
const line = (ctx, P, x0, y0, x1, y1, n, h, t, seed) => K.clothLine(ctx, P, x0, y0, x1, y1, { n, h, t, seed, sag: 34, colors: ['#D0587F', '#FBEFD6', '#8A3F62', '#F3C56B', '#E9A0B4', '#FBEFD6'] });

// where the hems of the two robes meet the water, in units of 1/200 of their height from the middle of the man who is baptized: [left, right] of each, by u
const HEM = (u) => [[-6 - 32 * u, 17 + 8 * u], [44 - 17 * u, 79 + 5 * u]];
// ---------------------------------------------------------------- the people
const BAPTIZED = { group: 'tano', skin: '#6B4029', hair: 'curly', hairColor: '#1E1830', beard: 'full', garment: 'tunic', sleeves: 'long', color: '#A8436A', color2: '#6E3560', collar: 'round', headwear: null, seed: 77 };

export default function (S) {
  const slopeR = q(2500).pts([[-3000, 470], [600, 450], [860, 430], [1000, 424], [1100, 444], [1200, 474], [1320, 480], [1440, 458], [1580, 420], [1720, 392], [1880, 370], [2100, 360], [3000, 400], [5000, 440]]), turfR = q(1150).pts([[-3000, 700], [0, 690], [500, 682], [860, 672], [1050, 670], [1400, 690], [5000, 760]]);
  const laneF = LANE.map((c) => [[[0, FEET - 2]], c.z, 1000]);
  LANE.forEach((c, i) => S.layer(c.z, 'lane' + i, behind(S, c.z, 1000, laneF.slice(0, i), laneCard(c, i)), { dist: 1000 }));

  // ---------------- the town on the far hill, a saddle beside it for the way out ----------------
  const Z1 = 4600, a = q(Z1), far = a.pts([[-3000, 330], [-600, 330], [200, 310], [760, 318], [950, 352], [1040, 378], [1119, 388], [1215, 370], [1310, 306], [1390, 284], [1470, 286], [1560, 318], [1660, 334], [1760, 312], [1880, 306], [2100, 330], [3200, 310], [5200, 340]]);
  S.layer(Z1, 'townHill', behind(S, Z1, Z1, [[slopeR, 2500, 2500], ...laneF], (ctx, P, env) => {
    const y = (x) => K.ridgeY(far, a.X(x)) + 5;
    const low = far.map(([X, Y]) => [X, Y + a.L(11)]);   // the houses stand a little below the crest, which the ground then covers
    K.town(ctx, P, a.X(1410), y(1410), a.L(250), { n: 7, seed: 64, ridge: low }); K.town(ctx, P, a.X(1800), y(1800), a.L(130), { n: 5, seed: 32, ridge: low });
    for (const [x, h] of [[1000, 56], [1020, 40], [1290, 60], [1542, 62], [1560, 44], [1716, 58], [1880, 60]]) K.teardrop(ctx, P, a.X(x), y(x), a.L(h), { slim: true, seed: x, color: '#8DBB58' });
    for (const [x, w] of [[1296, 70], [1512, 84], [1548, 56], [1722, 60], [1880, 90]]) K.bush(ctx, P, a.X(x), y(x) + 4, a.L(w), a.L(w * 0.34), { seed: x, color: '#5FAE5A' });
    const gp = K.ground(ctx, P, far, 0, '#C6E26C', { color2: '#8CCB58', depth: 120, light: '#E4F09A' });
    K.hillMarks(ctx, P, far, { seed: 4, depth: 120, cell: 120, size: 0.7, color: '#7DBB55', scallop: 0, tree: 0.1, treeH: [20, 40] });
    // the way over the saddle, with sheep and bushes beside it: the camera leaves along it
    road(ctx, P, Z1, ROAD[env.aspect].town, gp, { tint: ['#EBCF96', -195, 60] });
    for (const [x, y, z] of [[1040, 408, 40], [1212, 404, 44], [1236, 430, 60], [1010, 446, 66], [1070, 470, 50], [1226, 478, 70], [960, 420, 54], [1300, 414, 56], [1190, 452, 30]]) rooted(ctx, P, a.X(x), a.Y(y), a.L(z), a.L(z * 0.36), { seed: x, color: x % 4 ? '#5FAE4C' : '#4A9F4C' });
    for (const [x, y, h] of [[1066, 402, 44], [1056, 404, 30], [1254, 416, 50], [980, 452, 60]]) K.teardrop(ctx, P, a.X(x), a.Y(y), a.L(h), { seed: x, color: '#6DB24C' });
    for (const [x, y, o] of [[1088, 424, 1], [1102, 430, 0], [1076, 434, 1], [1194, 440, 0], [1206, 446, 1]]) K.props.sheep(ctx, P, a.X(x), a.Y(y), a.L(0.42), { dir: o ? 1 : -1, graze: o, seed: x });
  }));
  // bushes and flowers at the foot of the saddle: hidden behind the hills until the camera has climbed over them
  const Z1b = 4250, a2 = q(Z1b), foot = a2.pts([[-3000, 446], [700, 442], [980, 436], [1130, 450], [1290, 434], [1600, 440], [5000, 446]]);
  S.layer(Z1b, 'saddleFoot', (ctx, P, env) => {
    const rd = ROAD[env.aspect].foot;   // K.foreground keeps its bushes clear of a path of this place and width; the road itself is drawn like its neighbours
    K.foreground(ctx, P, foot, { seed: 27, size: a2.L(56), depth: a2.L(150), density: 0.55, t: env.t, color: '#8CCB52', color2: '#5DB04C', bush: '#4A9F4C', flowers: 0.5, rocks: 0.3, clear: [[960 + rd[1][0] / 4.25 - 60, 960 + rd[1][0] / 4.25 + 60]], path: [960 + rd[2][0] / 4.25, 5, -8], pathColor: SAND });
    ctx.save(); const c = new Path2D(); c.moveTo(-9000, 9000); for (let x = 560; x <= 1560; x += 20) c.lineTo(x, K.ridgeY(foot, x)); c.lineTo(9000, 9000); c.closePath(); road(ctx, P, Z1b, rd, c); ctx.restore();
  }, { when: (env) => env.s > 6.2 });
  const Z2 = 3400, b = q(Z2), hills = b.pts([[-3000, 420], [0, 400], [700, 380], [900, 366], [1010, 372], [1110, 408], [1190, 420], [1270, 398], [1390, 352], [1500, 340], [1620, 362], [1720, 366], [1840, 340], [2060, 350], [3000, 340], [5000, 380]]);
  S.layer(Z2, 'hills', behind(S, Z2, Z2, [[slopeR, 2500, 2500], ...laneF], (ctx, P, env) => {
    const gp = K.ground(ctx, P, hills, 0, '#9FD452', { color2: '#6DBB4A', depth: 150, brush: 0.5, light: '#D3EC7C', inner: (c) => {
      K.ribbon(c, P, b.pts([[1450, 330, b.L(6)], [1404, 366, b.L(10)], [1440, 392, b.L(13)], [1372, 416, b.L(17)], [1372, 440, b.L(21)], [1290, 462, b.L(25)], [970 + (ROAD[env.aspect].hills[5][0] + 8) / 3.15, 475, b.L(28)]]), '#E4E6A8'); K.ribbon(c, P, b.pts([[1860, 326, b.L(7)], [1810, 362, b.L(11)], [1836, 390, b.L(16)], [1770, 430, b.L(24)], [1790, 640, b.L(40)]]), '#E4E6A8');
    } });
    K.hillMarks(ctx, P, hills, { seed: 9, depth: 130, cell: 100, size: 0.9, color: '#5DAA48', scallop: 0, tree: 0.08, treeH: [30, 60], bush: 0.2 });
    road(ctx, P, Z2, ROAD[env.aspect].hills, gp);
    for (const [x, y, z] of [[1090, 432, 54], [1250, 440, 60], [1050, 462, 80], [1290, 470, 76], [1110, 492, 60], [980, 440, 70], [1390, 450, 70], [940, 486, 90], [1262, 506, 80], [1236, 556, 74], [1066, 548, 80], [1262, 622, 100], [1046, 640, 96]]) rooted(ctx, P, b.X(x), b.Y(y), b.L(z), b.L(z * 0.36), { seed: x, color: x % 4 ? '#4DA64A' : '#3E9A4C' });
    for (const [x, y, h] of [[1074, 440, 60], [1060, 444, 42], [1310, 452, 66], [1000, 470, 80]]) K.teardrop(ctx, P, b.X(x), b.Y(y), b.L(h), { seed: x, color: '#4F9F48' });
    for (const [x, y, z] of [[1230, 462, 24], [1106, 474, 28]]) K.rocks(ctx, P, b.X(x), b.Y(y), b.L(z), x);
  }));
  const Z3 = 2500, c3 = q(Z3), slope = slopeR;
  S.layer(Z3, 'slope', behind(S, Z3, Z3, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    const y = (x) => K.ridgeY(slope, c3.X(x)) + 8;
    K.roundTree(ctx, P, c3.X(1850), y(1850), c3.L(250), { seed: 6, shape: 'flat', tilt: -6, color: '#2F8A4E' }); K.treeGroup(ctx, P, c3.X(2040), y(2040), c3.L(230), { seed: 5 }); K.teardrop(ctx, P, c3.X(935), y(935), c3.L(190), { seed: 41, color: '#4B9F4E' }); K.teardrop(ctx, P, c3.X(1000), y(1000), c3.L(130), { seed: 43, color: '#6DB24C' });
    for (const [x, w] of [[1760, 110], [1930, 130], [1050, 100], [1610, 70], [1382, 96], [1790, 90]]) K.bush(ctx, P, c3.X(x), y(x) + 3, c3.L(w), c3.L(w * 0.42), { seed: x, color: '#3E9A50' });
    const gp = K.ground(ctx, P, slope, 0, '#8CCB4C', { color2: '#4FA84A', depth: 170, light: '#C6E66E' });
    K.hillMarks(ctx, P, slope, { seed: 31, depth: 150, cell: 86, size: 0.9, color: '#4A9C46', scallop: 0, tuft: 0.7, bush: 0.15, flower: 0.1, avoid: (x) => x > c3.X(1130) && x < c3.X(1300) });
    // the path from the town comes on down to the river
    road(ctx, P, Z3, ROAD[env.aspect].slope, gp);
    for (const [X, Y, W] of [[1122, 482, 56], [1264, 484, 70], [1092, 520, 84], [1312, 540, 90], [1120, 640, 130], [1400, 620, 120]]) rooted(ctx, P, c3.X(X), c3.Y(Y), c3.L(W), c3.L(W * 0.38), { seed: X, color: '#3E9A50' });
  }));
  // ---------------- the last houses of the lane, and the family at the door ----------------
  const Z4 = 2300, d = q(Z4), street = d.pts([[-3000, 578], [0, 578], [700, 580], [1000, 582], [1150, 590], [1400, 640], [5200, 700]]);
  S.layer(Z4, 'family', behind(S, Z4, Z4, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    const t = env.t, put = (x, y, k, o) => K.person(ctx, P, d.X(x), d.Y(y), d.h * k, { t, shadow: DUST, ...o });
    K.teardrop(ctx, P, d.X(500), d.foot, d.L(430), { seed: 41, shape: 'fat', color: '#3F9A4C' }); K.teardrop(ctx, P, d.X(612), d.foot, d.L(370), { seed: 44, color: '#69B24C' }); K.teardrop(ctx, P, d.X(958), d.foot, d.L(350), { seed: 47, color: '#5BAE4C' }); K.bush(ctx, P, d.X(1130), d.foot, d.L(110), d.L(46), { seed: 21, color: '#3E9A50' });
    const gp = K.ground(ctx, P, street, 0, '#A6DA5E', { color2: '#6DBB4C', depth: 110, brush: 0.35 });
    // the sand before the door goes on to the right and over the edge, where the road up the hills begins
    // Its left edge, and that of the next two pieces, follow the line on which the nearer crest slides over them while the camera climbs, so the edge stays in one piece.
    ctx.save(); ctx.clip(gp); P.fill(ctx, K.spline(d.pts([[640, 584], [900, 578], [1060, 586], [1108, 610], [1160, 616], [1194, 596], [1323, 616], [1300, 660], [1200, 690], [1060, 704], [940, 740], [850, 830], [820, 1100], [176, 1100], [176, 955], [310, 880], [388, 832], [442, 778], [482, 722], [507, 681], [521, 663], [548, 630]]), true, 0.8), SAND, { mottle: 0.5, grain: 1.1, inner: (c) => { for (let i = 0; i < 9; i++) K.sponge(c, P, d.X(560 + 84 * i), d.Y(690 - 6 * i + 20 * K.hash(i, 1, 4)), d.L(60), d.L(12), i % 2 ? '#C9BE80' : '#F6F0C4', 0.5, { seed: i }); } }); ctx.restore();
    K.heroHouse(ctx, P, d.X(530), d.foot, d.L(420), d.L(300), { seed: 16, side: d.L(46), door: 'open', doorX: 0.86, doorW: 0.25, doorH: 0.6, steps: 1, t, shadow: DUST, windows: [[0.26, 0.42, 0.13, 0.3, 'arch'], [0.55, 0.42, 0.13, 0.3, 'arch']], jug: false, pot: false });
    const man = K.extra('tano', 4, { who: 'man', color: '#B8506F', color2: '#4A3050', skin: '#A5683F', headwear: null, beard: 'short', hair: 'crop' }), woman = K.extra('tano', 9, { who: 'woman', color: '#E08AA8', garment: 'robe', hair: 'bun', headwear: null });
    // In 16:9 the three before the door go to it as the camera leaves, so that the family goes out of the picture with its house, through the side.
    const wide = env.aspect === 'd', go = wide ? K.clamp((env.s - 5.3) / 2) : 0, on = K.smooth(0, 0.14, go), goes = (x0, x1, k) => { const D = (x0 - x1) * go * (0.4 + 0.6 * Math.min(1, go * 2)); return [x0 - D, K.act.walk(d.L(D), d.h * k)]; };
    const walk = (pose, step) => (go > 0 ? K.blend(pose, step, on) : pose), [xs, ws] = goes(1082, 800, 0.95), [xy, wy] = goes(1030, 748, 0.95), [xb, wb] = goes(972, 868, 0.62);
    put(wide ? 856 : 884, 588, 0.98, { ...man, pose: 'think', dir: 1, expr: 'focus' }); put(wide ? 902 : 934, 590, 0.94, { ...woman, pose: 'clasp', dir: 1, expr: 'smile' });
    put(xs, 591, 0.95, K.cast('scarf', { pose: walk(K.act.talk(t, { seed: 5 }), ws), dir: -1 }));
    put(xy, 596, 0.95, K.cast('youth', { pose: walk('phone', wy), prop: go > 0.02 ? null : 'phone', dir: -1, expr: 'talk', talking: true }));
    put(xb, 602, 1, K.extra('tano', 31, { who: 'boy', pose: walk('rest', wb), dir: go > 0.05 ? -1 : 1, headTilt: -8, color: '#C24A72' }));
  }));
  const Z4b = 1600, n = q(Z4b), corner = n.pts([[-3000, 655], [0, 655], [430, 658], [700, 690], [1200, 800], [5000, 900]]);
  S.layer(Z4b, 'corner', behind(S, Z4b, Z4b, [[turfR, 1150, 1150], ...laneF], (ctx, P, env) => {
    K.roundTree(ctx, P, n.X(150), n.foot, n.L(540), { seed: 11, shape: 'cloud', color: '#2F8A4E' });
    const gp = K.ground(ctx, P, corner, 0, '#93D056', { color2: '#58AC4C', depth: 140, brush: 0.35 });
    ctx.save(); ctx.clip(gp); P.fill(ctx, K.spline(n.pts([[526, 640], [640, 640], [800, 670], [965, 700], [978, 750], ...(env.aspect === 'm' ? [[925, 810], [835, 945], [775, 1050], [735, 1200], [600, 2200]] : [[962, 830], [945, 960], [915, 1100], [890, 1200], [800, 2200]]), [13, 2200], [13, 1287], [187, 1139], [292, 1046], [366, 968], [423, 894], [467, 830], [498, 779], [521, 739], [537, 710], [523, 662]]), true, 0.8), SAND, { mottle: 0.5, grain: 1.1 }); ctx.restore();
    K.heroHouse(ctx, P, n.X(-420), n.foot, n.L(700), n.L(385), { seed: 24, side: n.L(70), door: 'plank', doorX: 0.55, doorW: 0.26, doorH: 0.58, steps: 1, t: env.t, shadow: DUST, windows: [[0.83, 0.42, 0.13, 0.3, 'rect']], line: [0.7, 0.98, 2], jug: false, pot: false });
    K.props.plantPot(ctx, P, n.X(388), n.Y(668), n.L(1.9), { seed: 4 }); K.bush(ctx, P, n.X(300), n.Y(668), n.L(120), n.L(50), { seed: 6, color: '#3E9A4E' });
  }));
  // ---------------- the far bank with the people who watch ----------------
  const Z5 = 1500, e = q(Z5), bank = e.pts([[-3000, 1300], [600, 1200], [850, 960], [985, 740], [1050, 650], [1110, 592], [1190, 552], [1320, 536], [1460, 542], [1580, 568], [1720, 584], [1900, 580], [2300, 566], [5000, 590]]);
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
    P.fill(ctx, K.spline(w.pts([[560, 668], [900, 664], [1000, 676], [900, 712], [700, 770], [566, 850], [517, 945], [415, 1050], [365, 1110], [250, 1270], [0, 1700], [-760, 1700], [-280, 1270], [-95, 1110], [-10, 1050], [150, 945], [262, 830], [420, 730]]), true, 0.9), SAND, { mottle: 0.5, mottlePx: 3, grain: 1.1, inner: (c) => { for (let i = 0; i < 12; i++) K.sponge(c, P, w.X(660 - i * 40 + 90 * K.hash(i, 2, 1)), w.Y(686 + i * 34), 56 + 26 * K.hash(i, 5, 1), 11 + i, i % 2 ? '#C9BE80' : '#F6F0C4', 0.5, { seed: i }); } });
    for (const [x, y, z] of [[566, 850, 60], [500, 960, 76], [905, 716, 44], [250, 838, 60], [140, 965, 80], [700, 778, 50]]) K.grass(ctx, P, w.X(x), w.Y(y), w.L(z), w.L(z * 0.55), { seed: x, t });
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
    const u = K.lerp(0.44, 1, K.smooth(0.9, 4.6, env.s)), x = v.X(env.aspect === 'm' ? 1446 : 1386), y = v.Y(848), h = v.h * 1.36, s = h / 200;
    for (const [dx, r, a] of [[2, 30, 0.42], [47, 32, 0.46]]) for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = a * (1 - i * 0.18); ctx.fillStyle = i < 2 ? '#5B4A7E' : '#3E86A0'; ctx.beginPath(); ctx.ellipse(x + dx * s + K.sway(env.t, 3, 2.4 * s, i * 0.23), y + (2 + i * 6) * s, (r - i * 3.4) * s, 3.4 * s, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    // The water line round the cloth is lower in the middle and closes over both corners, so the hems are never a ruled line: the men are drawn above it only.
    const hem = HEM(u), OVER = 8, arc = (p, a, b, lift, first) => { p[first ? 'moveTo' : 'lineTo'](x + a * s, y - 3.4 * s); p.quadraticCurveTo(x + ((a + b) / 2) * s, y + lift * s, x + b * s, y - 3.4 * s); };
    const dry = new Path2D(); dry.moveTo(-9000, -9000); dry.lineTo(-9000, y - 3.4 * s); for (const [a, b] of hem) arc(dry, a - OVER, b + OVER, 3); dry.lineTo(9000, y - 3.4 * s); dry.lineTo(9000, -9000); dry.closePath();
    ctx.save(); ctx.clip(dry);
    K.baptism(ctx, P, x, y, h, { a: K.cast('plum'), b: BAPTIZED, u, t: env.t, water: 'rgba(207,245,238,0)', drops: false, bMore: { pose: { pose: 'wade', depth: K.lerp(2, 30, u), lean: K.lerp(-4, -56, u), headTilt: K.lerp(8, 10, u), headTurn: 62, expr: 'pray' } } });
    ctx.restore();
    // drops fall from his hair and shoulders, clear of the faces
    ctx.save(); ctx.fillStyle = '#CFF5EE';
    for (let i = 0; i < 4; i++) { const l = K.loop(env.t, 1.5, i * 0.27), y0 = y - [34, 20, 26, 16][i] * s; ctx.globalAlpha = K.smooth(0, 0.15, l) * (1 - K.smooth(0.85, 1, l)) * 0.9 * K.smooth(0.6, 0.9, u); ctx.beginPath(); ctx.ellipse(x + [-60, -52, -66, -46][i] * s, y0 + (y - y0) * l * l, 0.8 * s, 2.1 * s, 0, 0, 6.3); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#CFF5EE';
    for (const [a, b] of hem) { const p = new Path2D(), l = K.sway(env.t, 3.1, 0.6, a * 0.01), A = a - OVER, B = b + OVER; arc(p, A, B, 3, true); p.quadraticCurveTo(x + ((A + B) / 2) * s, y + (6.4 + l) * s, x + A * s, y - 3.4 * s); ctx.globalAlpha = 0.95; ctx.fill(p); }
    // rings: thin crescents that run out to nothing at both ends
    const mx = x + ((hem[0][0] + hem[1][1]) / 2) * s, R0 = ((hem[1][1] - hem[0][0]) / 2) * s;
    for (let i = 0; i < 3; i++) { const l = K.loop(env.t, 4.6, i / 3), rx = R0 + (8 + 30 * l) * s, ry = (6 + 9 * l) * s, th = 1.7 * s; ctx.globalAlpha = 0.85 * Math.sin(Math.PI * Math.min(1, l * 0.96 + 0.04)); ctx.beginPath(); ctx.ellipse(mx, y + 2 * s, rx, ry, 0, -0.06 * Math.PI, 1.06 * Math.PI); ctx.ellipse(mx, y + 2 * s - th * 0.4, rx, ry - th, 0, 1.06 * Math.PI, -0.06 * Math.PI, true); ctx.fill(); }
    ctx.restore();
  });
  // ---------------- near bank ----------------
  const Z8 = 700, g = q(Z8), near = g.pts([[-3000, 1010], [-1500, 960], [-900, 1046], [-420, 1050], [60, 1098], [460, 1098], [860, 1130], [1160, 1206], [1430, 1256], [1660, 1222], [1860, 1130], [2060, 1080], [2330, 1112], [2620, 1168], [2960, 1080], [3400, 1010], [5000, 1060]]);
  S.layer(Z8, 'nearBank', behind(S, Z8, Z8, laneF, (ctx, P, env) => {
    const v = env.view, rd = NEAR[env.aspect];
    // our shore of the pond: foam, then a rim of sand along the crest
    const rim = (x0, up, dn, k) => { const A = [], B = []; for (let x = x0; x <= 5200; x += 90) { const u = K.smooth(x0, x0 + 240, x), y = K.ridgeY(near, x) + 6 * K.noise1(x / 130, k); A.push([x, y - up * u - 2]); B.push([x, y + dn]); } return K.spline([...A, ...B.reverse()], true, 0.8); };
    if (v.x1 > 1040) { P.fill(ctx, rim(1040, 34, 0, 3), '#C8F2EC', { alpha: 0.85, flat: true }); P.fill(ctx, rim(1050, 21, 30, 5), '#F3C99C', { mottle: 0.4 }); }
    K.foreground(ctx, P, near, { seed: 12, size: 92, depth: 330, t: env.t, color: '#86C94E', color2: '#46A44C', bush: '#3E9A4E', flowers: 0.8, rocks: 0.2, density: 0.12, rows: 2, clear: [[960 + rd[1][0] / 0.7 - 260, 960 + rd[1][0] / 0.7 + 460]] });
    K.hillMarks(ctx, P, near, { seed: 6, depth: 900, cell: 330, size: 2.1, color: '#3F9E4A', light: '#A5DA5C', scallop: 0.5, mound: 0.9, tuft: 0.35, flower: 0.2, avoid: (x, y) => x > v.x1 + 400 || y < K.ridgeY(near, x) + 50 });
    K.ribbon(ctx, P, rd.map(([X, Y, W]) => [960 + X / 0.7, 540 + Y / 0.7, W / 0.7]), SAND, { mottle: 0.5, mottlePx: 3, grain: 1.1, inner: (c) => { for (let i = 0; i < 16; i++) { const q = K.along(rd, i / 30), u = K.hash(i, 4, 2); K.sponge(c, P, 960 + (q.x + (u - 0.5) * 230 * (1 + i / 12)) / 0.7, 540 + q.y / 0.7, 80 + 50 * u + 6 * i, 13 + i, i % 2 ? '#C9BE80' : '#F6F0C4', 0.5, { seed: i }); } } });
    for (const [i, d] of [[1, 1], [2, -1], [3, 1], [4, -1], [5, 1], [6, -1]]) { const [X, Y, W] = rd[i], z = 60 + 0.12 * W; K.grass(ctx, P, 960 + (X + d * W * 0.52) / 0.7, 540 + Y / 0.7 + 6, z, z * 0.6, { seed: i, t: env.t }); }
    for (const [x, y, z] of [[470, 1084, 80], [640, 1230, 130], [880, 1540, 170]]) K.grass(ctx, P, g.X(x), g.Y(y), g.L(z), g.L(z * 0.6), { seed: x + y, t: env.t });
    // a few broad clumps, light and dark, instead of many small bushes
    for (const [x, y, w, h, k] of [[1010, 1400, 420, 120, 0], [1900, 1480, 560, 170, 1], [1420, 1660, 620, 170, 2], [2560, 1500, 520, 150, 0], [1390, 2010, 640, 220, 1], [1960, 2160, 820, 260, 2]]) { K.grass(ctx, P, g.X(x - w * 0.42), g.Y(y + 6), g.L(w * 0.4), g.L(h * 0.9), { seed: x, t: env.t }); K.fgBush(ctx, P, g.X(x), g.Y(y), g.L(w), g.L(h), { seed: x, kind: k === 2 ? 'lobes' : 'blades', color: ['#4BA552', '#2F8A4A', '#5DB04C'][k], flowers: k === 1 ? 5 : 0, t: env.t }); }
    // tall dark reeds on the near bank, against the water
    const dark = ['#1F6B42', '#2C7A3F', '#16553C'];
    K.grass(ctx, P, g.X(1860), g.Y(1140), g.L(280), g.L(190), { seed: 5, t: env.t, colors: dark }); K.reeds(ctx, P, g.X(1770), g.Y(1180), g.L(170), { seed: 3, t: env.t, colors: dark }); K.reeds(ctx, P, g.X(1940), g.Y(1110), g.L(230), { seed: 8, t: env.t, colors: dark });
    K.fgBush(ctx, P, g.X(1920), g.Y(1150), g.L(420), g.L(150), { seed: 9, flowers: 5, color: '#1F6B42', t: env.t });
  }), { near: 18 });

  // The picture stands still until u .82; then the camera goes up and forward in one quick move, so that the people below leave the frame within a quarter of a second.
  S.shot('d', 'in', { x: 0, y: -60, z: -1300, sy: -0.06 });
  S.shot('d', 'hero', { ...CAM });
  S.shot('d', 'hold', { x: 14, y: -4, z: 280, sy: -0.1 }, 0.82);
  S.shot('d', 'lift', { x: 110, y: -300, z: 760, sy: -0.07 }, 0.9);
  S.shot('d', 'out', { x: 400, y: -290, z: 1500, sy: -0.04 });
  S.shot('m', 'in', { x: 0, y: -60, z: -1300, sy: -0.12 });
  S.shot('m', 'hero', { x: 232, y: 0, z: 250, sy: -0.17 });
  S.shot('m', 'hold', { x: 246, y: -4, z: 280, sy: -0.17 }, 0.82);
  S.shot('m', 'lift', { x: 275, y: -300, z: 760, sy: -0.12 }, 0.9);
  S.shot('m', 'out', { x: 480, y: -290, z: 1500, sy: -0.08 });
}
