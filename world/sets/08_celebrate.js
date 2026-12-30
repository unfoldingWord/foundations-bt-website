// 08 celebrate: the night the Tano, Mai, Jima and Talu celebrate the finished Gospel round one fire.
import { K } from '../kit/index.js';

const G = 300, H = 150, FX = 150, FZ = 950;                               // set units: ground level, height of an adult, the fire
const at = (z, wx, wy = G) => [960 + (wx * 1000) / z, 540 + (wy * 1000) / z];   // set units at depth z → home px
const ridgeAt = (z, pts) => pts.map(([x, y]) => at(z, x, y));
const EARTH = '#4B8A44';
// The two films share the people but not their places: the tall frame needs a tighter ring.
const ring = (env, d, m) => FX + (env.aspect === 'm' ? m : d);
// firelight on one side of a person, by hand: the light's own edge cuts a second outline into faces when they are this large
const lit = (side, power = 0.8) => ({ glow: { side, power, color: '#FF9A44' } });
const one = (ctx, P, z, wx, who, o = {}, dy = 0, h = H) => { const [x, y] = at(z, wx, G + dy); K.person(ctx, P, x, y, (h * 1000) / z, typeof who === 'string' ? K.cast(who, { shadow: '#1F5A3C', ...o }) : { ...who, shadow: '#1F5A3C', ...o }); };

export default function (S) {
  // groves on the lower slopes: seen when the camera has risen over the crowd and flies on
  const groves = (ctx, P, env, ridge, seed, k, rows = 5, big = 1) => {
    const rnd = K.rng(seed);
    for (let row = 0; row < rows; row++) for (let i = 0; i < 9; i++) {
      const X = 960 + (i - 4 + rnd.range(-0.4, 0.4)) * 330 * k * (1 + row * 0.12), dy = (50 + row * 72 + rnd.range(-18, 18)) * k, h = (62 + row * 20) * k * big * rnd.range(0.8, 1.25), kind = rnd.int(0, 3), sd = rnd.int(1, 99);
      if (row > 2 && sd % 3 === 0) continue;                               // glades, so that the slope under the camera is no dark carpet
      const Y = K.ridgeY(ridge, X) + dy; if (!env.vis(X, Y - h / 2, h * 1.6)) continue;
      if (kind === 0) K.roundTree(ctx, P, X, Y, h * 1.25, { seed: sd, color: '#2B7550' }); else if (kind === 1) K.treeGroup(ctx, P, X, Y, h * 1.3, { seed: sd, color: '#2B7550' }); else if (row < 3) K.bush(ctx, P, X, Y, h * 2.1, h * 0.7, { seed: sd, color: '#2B7550' }); else K.fgBush(ctx, P, X, Y, h * 1.5, h * 0.42, { seed: sd, flowers: 5, t: env.t, color: '#2A7350' });
    }
  };
  // ---------------- the valley: a far hill with a few lights ----------------
  const far = ridgeAt(4300, [[-9000, -400], [-5200, -480], [-3300, -390], [-1900, -400], [-400, -140], [900, -70], [2300, -340], [3900, -500], [5600, -560], [9000, -580]]);
  S.layer(4300, 'farHill', (ctx, P, env) => {
    K.ground(ctx, P, far, 0, '#8CC46A', { color2: '#5AA35A', depth: 150 });
    K.hillMarks(ctx, P, far, { seed: 3, depth: 130, cell: 130, size: 0.7, tree: 0.25, treeH: [26, 54], treeColor: '#3E8F55', bush: 0.25 });
    K.hillLights(ctx, P, far, { t: env.t, seed: 9, spacing: 380, size: 2.2, chance: 0.6, depth: [20, 60] }); groves(ctx, P, env, far, 5, 0.75, 7, 1.35);
  });
  const mid = ridgeAt(2700, [[-8000, 120], [-3600, -40], [-1900, 40], [-700, 130], [500, 160], [1500, 90], [2700, -60], [4200, 40], [8000, 100]]);
  S.layer(2700, 'midHill', (ctx, P, env) => {
    const tr = (x, h, seed, f = K.roundTree, o = {}) => { const X = 960 + x / 2.7; f(ctx, P, X, K.ridgeY(mid, X) + 8, h, { seed, color: '#2F7A50', ...o }); };
    tr(-1700, 170, 3); tr(-1350, 120, 5, K.treeGroup); tr(-820, 100, 8); tr(1080, 110, 9); tr(1420, 150, 12, K.treeGroup); tr(1980, 190, 15); tr(2700, 170, 18); tr(-2700, 190, 21, K.treeGroup);
    K.ground(ctx, P, mid, 0, '#5FA856', { color2: '#2F7A4C', depth: 170 }); K.hillMarks(ctx, P, mid, { seed: 8, depth: 150, bush: 0.35, size: 0.9, tree: 0.12, treeH: [40, 80] });
    K.village(ctx, P, 960 + 1500 / 2.7, 690, { rows: 3, rowH: 32, stepX: 24, scale: 0.46, xEnd: 960 + 2700 / 2.7, gap: 0.45, seed: 21, vis: env.vis }); K.hillLights(ctx, P, mid, { t: env.t, seed: 4, spacing: 420, size: 3, chance: 0.7, depth: [30, 90] }); groves(ctx, P, env, mid, 8, 1);
  });
  // ---------------- big dark trees on both sides of the clearing ----------------
  const bank = ridgeAt(2000, [[-7000, 180], [-1600, 200], [-700, 240], [200, 262], [1000, 240], [1900, 190], [7000, 170]]);
  S.layer(2000, 'trees', (ctx, P, env) => {
    const X = (x) => 960 + x / 2, y = (x) => K.ridgeY(bank, X(x)) + 10;
    K.teardrop(ctx, P, X(-790), y(-790), 330, { seed: 6, shape: 'drop', color: '#236B4E', widthK: 1.2 }); K.teardrop(ctx, P, X(-560), y(-560), 200, { seed: 9, shape: 'fat', color: '#1F6148', widthK: 1.1 }); K.teardrop(ctx, P, X(-1010), y(-1010), 225, { seed: 7, shape: 'drop', color: '#1F6148' });
    K.shadeTree(ctx, P, X(-1880), y(-1880), 370, { seed: 5, color: '#1F6148' });
    K.shadeTree(ctx, P, X(env.aspect === 'm' ? 1420 : 1390), y(1330), 390, { seed: 7, color: '#236B4E', widthK: 1.3 }); K.teardrop(ctx, P, X(1700), y(1700), 330, { seed: 12, color: '#1F6148' }); K.shadeTree(ctx, P, X(2300), y(2300), 400, { seed: 14, color: '#1F6148' });
    K.ground(ctx, P, bank, 0, '#3F8A4C', { color2: '#226245', depth: 160 });
  });
  // ---------------- the crowd ----------------
  const crowdY = ridgeAt(1620, [[-7000, 330], [-2200, 318], [-1100, 286], [-300, 262], [300, 256], [1100, 274], [2200, 310], [7000, 330]]);
  S.layer(1620, 'crowd', (ctx, P, env) => {
    K.ground(ctx, P, crowdY.map(([x, y]) => [x, y - 14]), 0, '#357F4A', { color2: '#1F5A40', depth: 160 });
K.crowd(ctx, P, { x0: -500, x1: 2500, y: (x) => K.ridgeY(crowdY, x) - 22, h: 108, rows: 1, gap: 0.36, color: '#5A8A8C', raise: 0.3, kids: 0, t: env.t, seed: 6, keep: 0.4 });
    // the two front rows are full figures in one colour: they are still good silhouettes when the camera passes just over them
    const acts = [(ph) => K.act.cheer(env.t, { period: 1.5, phase: ph }), (ph) => K.act.clap(env.t, { period: 0.75, phase: ph }), () => 'rest', (ph) => K.act.wave(env.t, { period: 1.5, phase: ph }), () => 'clasp', () => 'pointUp', () => 'worship', () => 'listen'];
    K.keep(0.4, () => { for (const [row, dy, gap, col] of [[0, -4, 40, '#4A7D80'], [1, 16, 47, '#2E5560']]) for (let i = 0; i < 3000 / gap; i++) {
      const q = (j) => K.hash(i, row * 31 + 7, j); if (q(1) < 0.1) continue;
      const x = -500 + (i + 0.5 + (q(2) - 0.5) * 0.7) * gap, y = K.ridgeY(crowdY, x) + dy + (q(3) - 0.5) * 8; if (!env.vis(x, y - 60, 110)) continue;
      const g = ['tano', 'mai', 'jima', 'talu'][Math.floor(q(4) * 4)], tint = { tano: '#8E6A78', jima: '#8F8258' }[g];
      K.person(ctx, P, x, y, 114 * (0.93 + 0.14 * q(5)), { ...K.extra(g, i * 7 + row * 401, { who: ['man', 'woman', 'youth', 'man', 'woman', 'oldMan', 'youth', 'woman', 'man', 'girl'][Math.floor(q(6) * 10)] }), pose: acts[Math.floor(q(7) * acts.length)](q(8)), dir: x > 1000 ? -1 : 1, view: q(9) < 0.25 ? 'side' : 'q', flat: tint && q(10) < 0.4 ? K.mix(tint, col, 0.6) : col, shadow: false });
    } });
    for (const [x, w, h, k] of [[-540, 300, 84, 1], [-690, 260, 120, 2], [2530, 300, 90, 3], [2700, 280, 126, 4]]) K.bush(ctx, P, x, K.ridgeY(crowdY, x) + 24, w, h, { seed: k, color: '#24624A' });   // the crowd ends in the bushes
  });
  // ---------------- the clearing: drummers and dancers behind the circle ----------------
  const yard = ridgeAt(1260, [[-7000, 250], [-1300, 278], [-600, 268], [0, 272], [700, 266], [1500, 276], [7000, 250]]);
  S.layer(1260, 'clearing', (ctx, P, env) => {
    K.ground(ctx, P, yard, 0, EARTH, { color2: '#1E5B40', depth: 260 });
    const b = (x, w, h, seed, f = 6) => { const q = at(1260, x, 276); K.fgBush(ctx, P, q[0], q[1] + 8, w, h, { seed, flowers: f, t: env.t, color: '#1E6547' }); };
    b(-560, 330, 104, 3); b(-330, 210, 66, 5, 4); b(700, 260, 76, 8); b(-900, 340, 120, 9); b(1000, 360, 120, 13);
    // the pool of firelight on the trodden ground: soft rings, as in the videos
    const [x, y] = at(1260, FX * 1.06, 330), f = K.flicker(env.t, 5) * env.lamp;
    K.emissive(() => { P.blob(ctx, x, y + 20, 460, 150, '#C98A3C', 0.26 * f); P.blob(ctx, x, y + 30, 300, 100, '#E8A24A', 0.26 * f); });
  }, { lit: false });
  S.layer(1200, 'dancers', (ctx, P, env) => {
    K.emissive(() => { const c = at(1200, FX, 215), f = env.lamp * (0.8 + 0.2 * K.flicker(env.t, 5)) * (1 - K.smooth(4.9, 6, env.s)); for (const [q, a] of [[215, 0.045], [165, 0.055], [118, 0.07]]) { ctx.fillStyle = `rgba(236,186,110,${(a * f).toFixed(4)})`; ctx.fill(K.blob(c[0], c[1], q, q * 0.92, 12, 0.02, 3)); } });   // the soft rings of light in the air
    const t = env.t, go = (d, m, who, o, dy) => one(ctx, P, 1200, ring(env, d, m), who, { t, ...lit(d < 0 ? 1 : -1, 0.6), ...o }, dy);
    go(-168, -196, 'jimaWoman', { pose: K.act.clap(t, { period: 0.75, phase: 0.1 }), dir: 1, expr: 'smile' }, -4);
    go(-106, -142, 'curly', { pose: K.act.clap(t, { period: 0.75 }), dir: 1, expr: 'happy' }, 3);
    go(204, 124, 'jimaDrummer', { pose: K.act.drum(t, { period: 0.75 }), prop: 'drum', dir: -1, expr: 'happy' }, 0);
    go(258, 176, 'baldPlum', { pose: K.act.drum(t, { period: 0.75, phase: 0.5 }), prop: 'drum', dir: -1, expr: 'smile' }, 4);
    go(326, 226, 'scarf', { pose: K.act.clap(t, { period: 0.75, phase: 0.2 }), dir: -1, expr: 'happy' }, -2);
    go(400, 284, 'youth', { pose: K.act.dance(t, { period: 1.5 }), dir: -1, expr: 'laugh' }, 2);
  });
  // ---------------- the one who speaks, and the finished Gospel ----------------
  S.layer(1080, 'speaker', (ctx, P, env) => {
    const s = env.s, open = K.gesture(s, 0.9, 6.4, 1.1);
    one(ctx, P, 1080, ring(env, 172, 101), 'maiWoman', { t: env.t, ...lit(-1, 0.75), pose: 'sit', dir: -1, headTurn: 46, expr: 'happy', poseOverride: { headTilt: K.sway(env.t, 3.4, 2, 0.8) } }, -4);
    one(ctx, P, 1080, ring(env, 24, -2), 'maiDark', { t: env.t, ...lit(1, 0.7), pose: K.blend('explain', 'welcome', open), poseOverride: { headTilt: K.sway(env.t, 2.6, 2) }, headTurn: 30 - 50 * K.gesture(s, 4.6, 6.6, 0.8), expr: 'talk', talking: true });
    const [x, y] = at(1080, ring(env, 118, 63)); K.emissive(() => P.blob(ctx, x, y - 66, 60, 54, '#FFC879', 0.3 * env.lamp)); K.keep(0.95, () => K.props.bookStand(ctx, P, x, y, 1.02, { t: env.t }));
  });
  // ---------------- the circle ----------------
  S.layer(1010, 'circle', (ctx, P, env) => {
    const t = env.t, nod = (k) => ({ headTilt: K.sway(t, 3.4, 2, k) }), go = (d, m, who, o, dy) => one(ctx, P, 1010, ring(env, d, m), who, { t, ...lit(d < 0 ? 1 : -1, 0.9), ...o }, dy);
    go(-62, -72, 'elder', { pose: 'sitRest', dir: 1, headTurn: 48, expr: 'smile', poseOverride: nod(0.1) }, -8);
    go(166, 126, 'maiElder', { pose: 'sitRest', dir: -1, headTurn: 44, expr: 'smile', poseOverride: nod(0.3) }, -6);
  });
  S.layer(FZ, 'fire', (ctx, P, env) => {
    const [x, y] = at(FZ, FX); K.keep(0.9, () => K.props.campfire(ctx, P, x, y, 0.88, { t: env.t, glow: false, smoke: true }));
  }, { lit: false });
  S.light('fire', { at: at(FZ, FX, G - 46), z: FZ, r: 330, relight: true, power: 1, glow: 1, edge: 0 });
  S.layer(925, 'front', (ctx, P, env) => {
    const t = env.t, go = (d, m, who, o, dy) => one(ctx, P, 925, ring(env, d, m), who, { t, ...lit(d < 0 ? 1 : -1, 0.9), ...o }, dy);
    go(-106, -108, 'talu', { view: 'side', pose: 'kneel+clasp', dir: 1, expr: 'smile' });
    go(142, 135, 'jima', { view: 'side', pose: 'kneel+clasp', dir: -1, expr: 'smile' });
  });
  // sparks that go up with the camera when it leaves
  S.layer(1450, 'sparks', (ctx, P, env) => { const a = K.smooth(4.4, 6, env.s); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; for (const [x, y, k] of [[0, 170, 1], [-120, 90, 3], [130, 60, 5]]) { const q = at(1450, FX + x, y); K.sparks(ctx, q[0], q[1], env.t + k, { n: 20, h: 420, w: 260, size: 1.9, period: 4.5 }); } ctx.restore(); }, { lit: false });
  // ---------------- dark backs and grass close to us ----------------
  S.layer(830, 'backs', (ctx, P, env) => {
    const t = env.t, m = env.aspect === 'm', pose = m ? 'sit' : 'kneelUp', o = { t, view: 'back', pose, keep: 0.12 };
    const bush = (x, w, h, seed) => { const q = at(830, FX + x, 304); K.fgBush(ctx, P, q[0], q[1] + 16, w, h, { seed, flowers: 5, t, color: '#1A5A42' }); };
    bush(-430, 260, 84, 3); bush(330, 240, 74, 6);
    if (m) {                                                               // low plants under the circle: only the tall frame looks this far down
      const near = (x, dy, w, h, seed, f) => { const q = at(830, FX + x, G + dy); f ? K.fgBush(ctx, P, q[0], q[1], w, h, { seed, flowers: f, t, color: '#1E6347' }) : K.grass(ctx, P, q[0], q[1], w, h, { seed, t, colors: ['#1F6B4A', '#2C7F4E', '#175540'] }); };
      near(-20, 44, 84, 30, 21); near(52, 62, 60, 24, 22); K.rock(ctx, P, ...at(830, FX + 30, G + 52), 34, 16, 4); near(-120, 84, 170, 52, 23, 4); near(128, 96, 190, 60, 24, 5); near(6, 112, 100, 34, 25); near(-60, 150, 210, 62, 26, 5); near(80, 172, 120, 40, 27);
    }
    one(ctx, P, 830, ring(env, 101, 124), 'taluMan', { ...o, dir: -1, headTurn: 150, glow: { side: -1, power: 0.7 } }, 6);
    one(ctx, P, 830, ring(env, -250, -112), 'plum', { ...o, dir: 1, headTurn: 150, glow: { side: 1, power: 0.7 } }, 8);
  }, { near: 24, lit: false });
  const lawn = ridgeAt(750, [[-5000, 300], [-700, 308], [-260, 326], [150, 318], [420, 330], [1000, 306], [5000, 300]]);
  S.layer(750, 'lawn', (ctx, P, env) => {                                  // drawn by hand: K.foreground makes too many small plants for a layer that is seen from far away as well
    const t = env.t, u = 1 / 0.75, X = (x) => 960 + x * u, Y = (x) => K.ridgeY(lawn, X(x));
    K.ground(ctx, P, lawn, 0, '#2F7A48', { color2: '#164B3A', depth: 300 });
    K.ribbon(ctx, P, [[X(150), Y(150) + 2, 40], [X(118), Y(150) + 60, 62], [X(150), Y(150) + 150, 100], [X(60), Y(150) + 420, 190], [X(190), Y(150) + 900, 300], [X(60), Y(150) + 1600, 420]], '#8FA078'); P.blob(ctx, X(150), Y(150) + 6, 90, 34, '#2F7A48', 1);
    const bush = (x, dy, w, h, seed, f, kind) => K.fgBush(ctx, P, X(x), Y(x) + dy, w, h, { seed, flowers: f, kind, t, color: '#1E6347' }), grass = (x, dy, w, h, seed) => K.grass(ctx, P, X(x), Y(x) + dy, w, h, { seed, t, colors: ['#1F6B4A', '#2C7F4E', '#175540'] });
    for (const [x, w, h, k] of [[-900, 330, 96, 1], [-560, 260, 74, 2], [-330, 240, 80, 3], [760, 300, 92, 5], [1080, 330, 104, 6]]) bush(x, 22, w, h, k, 4);
    grass(-150, 16, 120, 40, 2); bush(-90, 26, 130, 40, 7, 2, 'lobes'); grass(28, 14, 80, 30, 3); grass(236, 14, 90, 34, 4); bush(320, 28, 170, 52, 8, 3); grass(450, 18, 130, 44, 5); K.rocks(ctx, P, X(262), Y(262) + 46, 64, 5); K.rock(ctx, P, X(-10), Y(0) + 60, 40, 20, 9);
    bush(-140, 150, 230, 74, 9, 5); grass(-10, 128, 110, 40, 6); bush(330, 170, 260, 86, 10, 5); grass(196, 150, 110, 42, 7); grass(30, 250, 150, 54, 8); bush(-160, 330, 280, 100, 11, 4); bush(300, 360, 260, 96, 12, 4);
    for (const [x, dy, w, h, k] of [[-300, 230, 230, 76, 13], [500, 260, 260, 84, 14], [-250, 560, 330, 120, 15], [370, 620, 340, 124, 16], [-180, 860, 340, 126, 17], [420, 960, 360, 130, 18]]) if (env.vis(X(x), Y(x) + dy, w)) bush(x, dy, w, h, k, 4, k % 2 ? 'blades' : 'lobes');
    K.rocks(ctx, P, X(-20), Y(0) + 480, 80, 8); grass(250, 470, 190, 64, 9); grass(-60, 680, 200, 70, 10);
  }, { near: 20, lit: false });

  // ---------------- the way down into the valley: a path from slope to slope, guests with lanterns on it ----------------
  const gone = (z, env) => K.clamp(1.02 - 0.09 * (env.s + (z < -2000 ? 2.6 : z < -1000 ? 1.8 : 0.5)), 0.8, 1.2);   // the guests walk away from us, up to the crest: a little smaller and higher all the time
  const slope = (z, y, px, seed, o = {}) => {                             // y = height of the ground there, px = where the path crosses the crest (set units)
    const rg = [[-5000, y - 160], [-2300, y - 130], [-1000, y - 50], [px - 260, y - 6], [px, y + 6], [px + 300, y - 8], [px + 1100, y - 70], [2600, y - 170], [5200, y - 150]].map(([a, b]) => [960 + a, 540 + b]), X = 960 + px, Y = 546 + y;
    S.layer(z, 'slope' + seed, (ctx, P, env) => {
      if (o.behind) o.behind(ctx, P, env, rg);
      K.ground(ctx, P, rg, 0, o.color || '#5FA04E', { color2: '#23694A', depth: 260, inner: (c) => K.road(c, P, [[X + 16, Y - 40, 40], [X, Y + 30, 62], [X - 46, Y + 120, 100], [X + 20, Y + 300, 190], [X - 60, Y + 700, 380], [X + 40, Y + 1500, 640], [X - 80, Y + 2600, 900]], { color: '#C9BE8C', seed }) });
      K.hillMarks(ctx, P, rg, { seed, depth: 420, cell: 150, bush: 0.4, tuft: 0.7, rock: 0.12, flower: 0.15, scallop: 0.4, avoid: (a, b) => Math.abs(a - X) < 120 + (b - Y) * 0.5 });
      const way = [[-40, 16, 40], [30, 0, 62], [120, -46, 100], [300, 20, 190], [700, -60, 380], [1500, 40, 640], [2600, -80, 900]];
      const beside = (bx, by, w) => { const i = K.clamp(way.findIndex((q) => q[0] > by), 1, 6), a = way[i - 1], b = way[i], k = (by - a[0]) / (b[0] - a[0]), c = K.lerp(a[1], b[1], k), half = K.lerp(a[2], b[2], k) * 0.5 + w * 0.56; return bx < 0 ? Math.min(bx, c - half) : Math.max(bx, c + half); };   // never on the path
      // bushes beside the path, down to the foot of the tall frame
      for (const [bx, by, w, h, k, near] of [[-330, 190, 250, 84, 1, 0], [420, 250, 300, 96, 2, 0], [-560, 420, 380, 130, 3, 1], [520, 560, 420, 150, 4, 1], [-420, 760, 460, 170, 5, 1], [560, 900, 440, 150, 6, 1], [-620, 1080, 460, 160, 7, 1], [420, 1300, 480, 170, 8, 1], [330, 390, 300, 90, 9, 0], [-300, 560, 280, 90, 10, 0], [-780, 640, 420, 140, 11, 1], [760, 720, 420, 140, 12, 0], [330, 1090, 340, 110, 13, 0], [-330, 1300, 380, 130, 14, 0], [-240, 320, 240, 78, 15, 0], [620, 190, 300, 92, 16, 0], [-230, 880, 300, 100, 17, 0], [340, 780, 300, 100, 18, 0], [270, 540, 280, 92, 19, 0], [-210, 700, 280, 92, 20, 0], [-230, 1080, 300, 100, 21, 0]]) if (env.vis(X + beside(bx, by, w), Y + by, w)) K.fgBush(ctx, P, X + beside(bx, by, w), Y + by, w, h, { seed: seed * 7 + k, flowers: near ? 5 : 3, kind: k % 2 ? 'blades' : 'lobes', t: env.t, color: '#1F6B49' });
      if (o.front) o.front(ctx, P, env, rg);
    }, { dist: 1000, near: 18 });
    for (const [i, w] of (o.walkers || []).entries()) if (w.lamp) S.light(`lantern${seed}_${i}`, { at: (env) => { const g = gone(z, env); return [960 + px + w.x + 52 * g * (w.dir || 1), 540 + y + w.y * g - 62 * g]; }, z, dist: 1000, r: 150, power: 0.9, glow: 1, color: '#FFB65C' });
  };
  const guests = (z, y, px, seed, walkers, o = {}) => slope(z, y, px, seed, { ...o, walkers, front: (ctx, P, env, rg) => {
    const g = gone(z, env); for (const w of walkers) { const left = env.view.y1 - (540 + y + w.y * g - 160 * g); if (left < 12) continue; ctx.save(); ctx.globalAlpha *= K.smooth(12, 62, left);   // no lone hair at the edge once the rest has passed below us
      const a = K.act.walk(env.t * 75 + w.x, 160, { view: 'back', phase: w.ph || 0 }); K.person(ctx, P, 960 + px + w.x, 540 + y + w.y * g, 160 * g, { ...K.extra(w.g, w.seed, { who: w.who, ...w.wear, ...(w.headwear ? { headwear: w.headwear, headwearColor: w.headwearColor, hair: w.hair } : {}) }), pose: w.lamp ? { ...a, arms: 'lantern' } : a, view: 'back', dir: w.dir || 1, headTurn: 180 - (w.turn || 0), prop: w.lamp ? 'lantern' : undefined, t: env.t, shadow: '#7E7A58' }); ctx.restore(); }
    if (o.more) o.more(ctx, P, env, rg);
  } });
  const tree = (f, x, h, seed) => (ctx, P, env, rg) => f(ctx, P, 960 + x, K.ridgeY(rg, 960 + x) + 14, h, { seed, color: '#2E7A50' });
  const all = (...fs) => (...a) => fs.forEach((f) => f(...a));
  slope(-4400, -210, -520, 31, { color: '#8DB85A', behind: all(tree(K.roundTree, -1250, 330, 3), tree(K.teardrop, 330, 300, 5)) });
  guests(-3000, -70, -300, 32, [{ g: 'talu', seed: 3, who: 'man', x: -38, y: 58, lamp: true, turn: 20 }, { g: 'talu', seed: 8, who: 'woman', x: 44, y: 44, ph: 0.4 }], { color: '#7DB054', behind: all(tree(K.treeGroup, -1100, 330, 7), tree(K.roundTree, 560, 300, 9)) });
  guests(-1700, 90, -60, 33, [{ g: 'jima', seed: 5, who: 'woman', x: -44, y: 40, ph: 0.3 }, { g: 'jima', seed: 2, who: 'man', x: 40, y: 58, lamp: true, turn: -20, wear: { color: '#C9772E', color2: '#7A4E36' } }], { behind: all(tree(K.roundTree, -900, 380, 12), tree(K.teardrop, 760, 340, 14)) });
  guests(-150, 268, 62, 34, [{ g: 'talu', seed: 6, who: 'oldMan', hair: 'curly', headwear: 'cap', headwearColor: '#6F93C6', x: -64, y: 40, lamp: true, dir: -1, turn: 25, wear: { color: '#3E68A6', color2: '#33456E' } }, { g: 'jima', seed: 9, who: 'youth', x: 68, y: 50, ph: 0.5, turn: 25, dir: -1, wear: { color2: '#8A5A36' } }], { color: '#4F9650', behind: all(tree(K.teardrop, -760, 420, 17), tree(K.roundTree, 1050, 420, 19)) });

  const hero = { at: at(FZ, FX, G - 75), z: FZ, h: (H * 1000) / FZ };
  S.shot('d', 'in', { x: 40, y: 60, z: -700, sy: -0.04 });
  S.shot('d', 'hero', { ...hero, size: 0.445, screen: [0.635, 0.69], sy: 0 });
  S.shot('d', 'hold', { ...hero, size: 0.46, screen: [0.635, 0.692], sy: 0 }, 0.74);
  S.shot('d', 'out', { x: 120, y: -130, z: 1010, sy: -0.15 });
  S.shot('m', 'in', { x: 40, y: 60, z: -700, sy: -0.08 });
  S.shot('m', 'hero', { ...hero, size: 0.192, screen: [0.5, 0.475], sy: -0.12 });
  S.shot('m', 'out', { x: 150, y: -130, z: 1010, sy: -0.03 });
}
