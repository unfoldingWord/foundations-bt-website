// 05 translate — the translation team under the big tree, afternoon. Behind them the bay, and over the water the story
// they are putting into their own language: a cut-out storm cloud and a small boat.
import { K, PAL } from '../kit/index.js';

const H = 212;                                                // standing height of an adult in the group, home px
const GX = 1150;                                              // middle of the group

// ---------------- ridges ----------------
const FAR = [[-2400, 470], [-1100, 430], [-400, 452], [100, 418], [460, 428], [760, 462], [1000, 468], [1300, 440], [1700, 404], [2300, 380], [3600, 420]];
const HEAD = [[-1500, 1250], [900, 1010], [1120, 880], [1260, 770], [1380, 688], [1520, 628], [1700, 574], [1950, 520], [2300, 470], [3400, 420]];
const MID = [[-1500, 742], [-500, 736], [100, 752], [560, 764], [860, 742], [1150, 716], [1500, 700], [2100, 690], [3400, 700]];
const RISE = [[-1500, 960], [-300, 872], [240, 820], [520, 786], [740, 758], [940, 740], [1180, 732], [1450, 730], [1800, 738], [2400, 770], [3400, 830]];
const FRONT = [[-1500, 1010], [-200, 930], [420, 884], [800, 862], [1150, 868], [1500, 852], [1900, 880], [3300, 1000]];
const NEAR = [[-1500, 1120], [-300, 1040], [300, 1012], [900, 1022], [1500, 1006], [2100, 1030], [3300, 1130]];

// ---------------- the path ----------------
// One path runs over four ground layers. Each piece is laid so that, seen by the film's camera, it always meets the top of the piece
// in front of it: [x, y, width across] from the camera path in out/film/fix1_translate/chain.mjs. Work them out again if `in`, `hero` or the ridges change.
const WAY = {
  d: {
    team: [[1124, 836, 64], [1124, 846, 69], [1130, 857, 74], [1143, 877, 83], [1160, 904, 94], [1171, 919, 98], [1199, 952, 106], [1238, 999, 116], [1400, 1198, 162]],
    front: [[1130, 867, 74], [1065, 955, 77], [1056, 970, 83], [1060, 1002, 92], [1064, 1030, 101], [1066, 1100, 118], [1060, 1300, 170], [1060, 2000, 300]],
    near: [[1060, 1019, 92], [1024, 1086, 100], [1008, 1110, 105], [994, 1140, 117], [988, 1211, 137], [983, 1308, 163], [975, 1450, 205], [960, 1900, 320], [940, 2900, 560]],
    low: [[985, 1364, 160], [1085, 1600, 245], [1157, 1834, 345], [1130, 1967, 379], [1080, 2209, 471], [1041, 2512, 590], [980, 3300, 800], [960, 4600, 1000]],
  },
  m: {
    team: [[1149, 838, 65], [1144, 847, 70], [1137, 859, 75], [1129, 873, 81], [1119, 892, 90], [1124, 900, 91], [1151, 933, 99], [1205, 1000, 114], [1290, 1114, 139], [1604, 1540, 234]],
    front: [[1155, 868, 74], [1172, 953, 77], [1168, 961, 81], [1164, 972, 85], [1159, 988, 90], [1147, 1023, 101], [1122, 1099, 125], [1100, 1174, 147], [1113, 1240, 162], [1150, 1420, 205]],
    near: [[1185, 1015, 92], [1133, 1088, 100], [1118, 1117, 110], [1097, 1161, 124], [1064, 1243, 147], [1023, 1342, 175], [919, 1589, 245], [760, 1960, 370], [368, 2909, 620]],
    low: [[1150, 1360, 160], [1180, 1600, 240], [1196, 1840, 345], [1182, 1976, 380], [1126, 2221, 474], [1055, 2526, 594], [894, 3315, 880], [894, 4600, 1000]],
  },
};
function way(ctx, P, env, name, o) {
  const q = WAY[env.aspect === 'm' ? 'm' : 'd'][name], n = q.length - 1;
  const pts = q.map(([x, y, w], i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1]; return [x, y, (w * Math.hypot(dx, dy) * dy) / (dy * dy + 0.45 * dx * dx)]; });   // width across the picture, not across the path
  K.road(ctx, P, [[pts[0][0], pts[0][1] - 30, pts[0][2]], ...pts], o);
}

// ---------------- the team ----------------
// fingers that close over something a hand holds: (x, y) = first knuckle, ang = where they point (degrees), s = px per figure unit
function fingers(ctx, P, x, y, ang, s, n = 4, len = 7, skin = '#7A4630') {
  const dk = K.dark(skin, 0.5), p = new Path2D(); ctx.save(); ctx.translate(x, y); ctx.rotate(K.rad(ang)); ctx.scale(s, s);
  for (let i = 0; i < n; i++) K.capsule(p, 0, i * 2.7, 1.55, len - (i === n - 1 ? 1.6 : i ? 0 : 0.8), i * 2.7 + 0.25 * i, 1.35);
  P.fill(ctx, p, skin, { mottle: 0.25, grain: 0.8 }); for (let i = 1; i < n; i++) P.line(ctx, [[0, i * 2.7 - 1.35], [len - 1.4, i * 2.7 - 1.3 + 0.22 * i]], dk, 0.6, 0.7);
  ctx.restore();
}
function team(ctx, P, env) {
  const t = env.t, s = env.s, mat = '#1E5F3C', X = GX;
  // a woven mat in the shade
  P.blob(ctx, X, 822, 350, 56, '#17543C', 0.55);
  P.fill(ctx, K.spline([[X - 226, 832], [X - 196, 804], [X - 110, 785], [X, 780], [X + 110, 785], [X + 196, 804], [X + 226, 832], [X + 172, 859], [X, 868], [X - 172, 859]], true, 1), '#C98AA0', { mottle: 0.5, grain: 1.3, inner: (c) => {
    P.wash(c, X - 100, 0, X + 240, 0, '#7E4262', 0, 0.55); P.blob(c, X - 90, 838, 120, 14, '#E9B9BC', 0.5);
    for (const [y, w, col] of [[846, 5, '#8E4467'], [838, 2, '#F3DDC0'], [853, 2, '#F3DDC0']]) P.line(c, [[X - 250, y - 16], [X - 120, y], [X + 120, y], [X + 250, y - 16]], col, w, 0.75);
  } });
  const cush = (x, y, w, c) => K.cushion(ctx, P, x, y + w * 0.09, w, w * 0.19, { color: c });
  const g = (a, b, r = 0.7) => K.gesture(s, a, b, r), slow = (p, a, f) => K.sway(t, p, a, f);
  // middle: the Tano translator with the draft on her tablet; she reads it out and asks
  cush(X - 4, 794, 116, '#B7A6C4');
  K.person(ctx, P, X - 4, 792, H * 1.08, K.cast('curly', { pose: 'sit+tap', prop: 'tablet', propOpts: { screen: true }, t, talking: true, shadow: mat, expr: 'talk', lean: 1, headTurn: 34 - 62 * g(3.4, 5.6, 0.9), headTilt: 4 + slow(4.1, 2),
    propAt: [-9, 38], propTurn: -8, armB: { to: [-27, 42], hand: 'hold', handAng: -18, front: true }, armF: { to: [8, 50 + slow(2.3, 2)], front: true, hand: 'hold', handAng: 200 } }));
  // the young man types and looks up; the woman shows the draft on the tablet
  cush(X - 86, 806, 116, '#8F7FA6');
  K.person(ctx, P, X - 86, 804, H * 1.04, K.cast('youth', { pose: 'sit+hold', t, shadow: mat, expr: 'focus', lean: 3, headTurn: 44 - 14 * g(3.2, 5), headTilt: 5 + slow(3.7, 2), armB: { to: [-20, 50], front: true, hand: 'hold' }, armF: { to: [27, 50], front: true, hand: 'hold' } }));
  P.fill(ctx, K.roundPoly([[X - 107, 807], [X - 53, 807], [X - 51, 814], [X - 109, 814]], 2), '#8A5278', { mottle: 0.4 });    // the edge of the keyboard, on his lap
  K.props.laptop(ctx, P, X - 80, 809, 1.06, { back: true }); fingers(ctx, P, X - 49, 786, 176, 1.1, 4, 6.4);        // one hand holds the lid
  // the Mai woman listens, and answers with one hand
  const say = g(0.7, 3.2, 0.8);
  cush(X + 86, 806, 116, '#A9A3C0');
  K.person(ctx, P, X + 86, 804, H * 1.0, K.cast('maiWoman', { pose: 'sit+explain', dir: -1, t, shadow: mat, expr: 'smile', headTurn: 46 - 10 * g(1.2, 3), headTilt: 5 + slow(3.4, 2.4), lean: 3,
    armB: { idle: true, a: [10, 6] }, armF: { a: [14 + 4 * say, 96 + 22 * say + slow(1.9, 6)], hand: 'open' } }));
  // the ends of the half circle, nearer to us and turned to the others
  cush(X - 178, 842, 112, '#A9A3C0');
  const E = H * 1.2, up = g(4.3, 6, 0.6);                      // she writes in the open notebook and lifts the pen to think
  const sc = K.cast('scarf', { pose: 'sit+teach', view: 'side', prop: 'bookOpen', propOpts: { color: '#5A2F50' }, propAt: [36, 45], propTurn: -8, propSize: 1, t, shadow: mat, expr: 'focus', headTurn: 64, headTilt: 11 - 8 * up, lean: 3,
    armB: { to: [44, 52], hand: 'hold', handAng: -20, front: true }, armF: { to: [27 + slow(0.9, 1.5) * (1 - up), 32 - 9 * up], hand: 'fist', handAng: 14 } });
  K.person(ctx, P, X - 178, 840, E, sc);
  { const b = K.personAt(X - 178, 840, E, sc), q = b.handF, u = b.scale, at = (x, y) => [q[0] + x * u, q[1] + y * u];
    const pen = new Path2D(); K.capsule(pen, ...at(-4, -12), 1.35 * u, ...at(3, 6), 1.35 * u); K.capsule(pen, ...at(3, 6), 1.35 * u, ...at(5, 11), 0.35 * u); P.fill(ctx, pen, '#F0A03C', { mottle: 0.2 }); fingers(ctx, P, ...at(-3, -3.4), 14, u, 3, 6); }
  cush(X + 172, 842, 112, '#8F7FA6');
  K.person(ctx, P, X + 172, 840, E, K.cast('plum', { pose: 'sit+phone', view: 'side', prop: 'phone', dir: -1, t, shadow: mat, headTurn: 66, headTilt: 3 + slow(4.7, 2), lean: 1,
    cuffs: false, armF: { a: [46, 201], reach: [0.7, 1.2], hand: 'hold', handAng: -104, front: true }, armB: { a: [16, 58], hand: 'relaxed', handAng: 30 } }));
  // what lies between them
  K.props.paper(ctx, P, X - 74, 838, 0.95, { seed: 3 }); K.props.paper(ctx, P, X - 38, 847, 0.95, { seed: 8, ink: '#23877E' });
  K.props.book(ctx, P, X + 20, 848, 1.1, { color: '#23877E' });
  K.props.jug(ctx, P, X + 88, 844, 0.86); K.props.cup(ctx, P, X + 64, 852, 0.95); K.props.cup(ctx, P, X - 106, 851, 0.95);
}

const HOUSES = (ctx, P) => {
    for (const [x, y, w, h, i] of [[1090, 566, 74, 36, 11], [1156, 574, 92, 42, 12], [1112, 592, 110, 38, 14], [236, 560, 70, 34, 15]]) K.house(ctx, P, x, y, w, h, { seed: i, door: i % 2 ? 'arch' : null, doorX: 0.6, doorW: 12, doorH: 18, windows: [[0.2, 0.6], [0.4, 0.6]], winSize: 8, color: '#F7CC94' });
    K.bush(ctx, P, 1090, 594, 60, 22, { seed: 6, color: '#3FA075' }); K.bush(ctx, P, 1236, 594, 70, 26, { seed: 8, color: '#3FA075' });
    K.house(ctx, P, 520, 588, 120, 44, { seed: 5, door: null, windows: [[0.16, 0.6], [0.32, 0.6], [0.8, 0.6]], winSize: 9, color: '#F7CC94' });
    K.bush(ctx, P, 660, 592, 80, 26, { seed: 3, color: '#3FA075' });
};

export default function (S) {
  // ================= the place =================
  S.layer(3380, 'farHill', (ctx, P) => {
    K.ground(ctx, P, FAR, 0, '#B9E394', { color2: '#7CC77C', depth: 150, light: '#DDF3AC', shade: '#5DB283' });
    K.hillMarks(ctx, P, FAR, { seed: 31, depth: 96, cell: 120, size: 0.6, scallop: 0, color: '#5FB07C', light: '#DDF3B0', tree: 0.3, treeH: [30, 60], treeColor: '#3F9F72', tuft: 0.2, mound: 0.4 });
    K.ribbon(ctx, P, [[1210, K.ridgeY(FAR, 1210) + 2, 5], [1252, 486, 8], [1206, 514, 11], [1262, 546, 15], [1300, 580, 19], [1390, 640, 26], [1460, 720, 40]], '#DDE7A6');
    // seen close when the camera goes over this crest; pale where the story hangs in front of it at the hero, fuller lower down, behind the shore's shoulder
    for (const [x, y, w, h, i] of [[838, 488, 44, 16, 13], [866, 494, 28, 11, 14], [968, 502, 52, 19, 15], [900, 524, 40, 15, 16], [800, 530, 46, 17, 17]]) K.bush(ctx, P, x, y, w, h, { seed: i, color: '#93CF7C' });
    for (const [x, h, i] of [[786, 54, 3], [802, 40, 6], [1012, 50, 4]]) K.teardrop(ctx, P, x, K.ridgeY(FAR, x) + 9, h, { seed: i, color: '#6DBB6E' });
    K.rocks(ctx, P, 936, 514, 24, 9); for (const [x, y, w, h, i] of [[960, 596, 70, 26, 21], [1010, 588, 44, 17, 22], [740, 580, 60, 22, 23]]) K.bush(ctx, P, x, y, w, h, { seed: i, color: '#58B56C' });
    for (let i = 0; i < 9; i++) K.star(ctx, 780 + K.hash(i, 2, 7) * 230, 500 + K.hash(i, 3, 7) * 40, 2.4, { seed: i, color: '#F6F1CF' });
    for (const [x, y, w, h, i] of [[500, 506, 46, 17, 3], [536, 516, 34, 12, 4], [700, 536, 54, 20, 6], [664, 520, 40, 15, 7], [1150, 500, 56, 20, 12], [1190, 506, 34, 13, 8], [1330, 520, 50, 18, 9]]) K.bush(ctx, P, x, y, w, h, { seed: i, color: i % 2 ? '#3FA075' : '#58B56C' });
    for (const [x, y, w, i] of [[560, 512, 26, 5], [1300, 500, 26, 11]]) K.rocks(ctx, P, x, y, w, i);
  }, { haze: 0.36 });                                        // less haze: from the hills before `team` this shore must read as land, not as a strip of fog
  const SHORE = [[-2400, 548], [-900, 530], [-200, 546], [300, 522], [620, 536], [900, 556], [1180, 548], [1500, 520], [1900, 500], [2500, 486], [3600, 500]];
  S.layer(3240, 'farShore', (ctx, P, env) => {                 // a lower shoulder in front of the far hill, with the houses of the other shore
    K.treeGroup(ctx, P, 1290, K.ridgeY(SHORE, 1290) + 6, 74, { seed: 4 }); K.roundTree(ctx, P, 390, K.ridgeY(SHORE, 390) + 5, 72, { seed: 6 });
    K.ground(ctx, P, SHORE, 0, '#C3E47C', { color2: '#7CC766', depth: 90, light: '#E4F39C' });
    K.hillMarks(ctx, P, SHORE, { seed: 44, depth: 70, cell: 80, size: 0.55, color: '#55A95E', scallop: 0.4, bush: 0.3, tuft: 0.6, tree: 0.1, treeH: [22, 40], avoid: (x) => x > 800 && x < 1080 });
    HOUSES(ctx, P);
  }, { haze: 0.34 });
  S.layer(3100, 'bay', (ctx, P, env) => {
    K.ground(ctx, P, [[-1500, 584], [600, 580], [1300, 584], [2600, 580]], 0, '#A6DB74', { color2: '#6BBD5C', depth: 120, light: '#D4EE94' });
    K.bay(ctx, P, [[-2600, 604, 0.6], [-200, 602, 0.7], [500, 604, 0.8], [980, 602, 0.9], [1300, 616, 1.2], [1520, 650, 1.6], [1560, 720, 2], [1420, 800, 2], [1000, 900, 1.6], [300, 960, 1.2], [-2600, 1000, 1]], { t: env.t, beach: 34, shallow: 30, far: 0.4, seed: 6 });
    const m = env.aspect === 'm', x = m ? 1236 : 700, y = m ? 648 : 664, w = m ? 70 : 92;   // on the phone it sails where nobody's head covers it
    K.person(ctx, P, x - w * 0.17, y - w * 0.16 - K.bob(env.t, 3.2, w * 0.018, K.hash(3, 3, 1)), w * 0.8, K.extra('tano', 5, { who: 'man', view: 'side', pose: 'sit', shadow: false }));
    K.boat(ctx, P, x, y, w, { t: env.t, seed: 3, sail: '#FBF1DC', people: 0 });
if (m) {                                                 // a second boat, left of the group; it sails in as we leave and keeps the way out over the water alive
      const u = 626 + 170 * K.smooth(4, 7.4, env.s);
      K.person(ctx, P, u - 13, 694 - 12 - K.bob(env.t, 3.2, 1.4, K.hash(5, 3, 1)), 60, K.extra('tano', 9, { who: 'woman', view: 'side', pose: 'sit', shadow: false }));
      K.boat(ctx, P, u, 694, 74, { t: env.t, seed: 5, sail: '#F3C9A8', people: 0 });
    }
  });
  // the story above the water
  S.layer(2900, 'story', (ctx, P, env) => {
    // a paper cut-out: it is let down over the water, and drawn up again as the camera leaves (never a half-faded ghost)
    const m = env.aspect === 'm', show = K.smooth(0.1, 2.5, env.s), up = K.smooth(5, 6.5, env.s); if (show <= 0 || up >= 1) return;
    K.storyStorm(ctx, P, m ? 938 : 930, (m ? 566 : 606) - 640 * up, m ? 1.06 : 1.14, { t: env.t, show });
  }, { haze: 0, lit: false });
  S.layer(2400, 'headland', (ctx, P, env) => {
    K.ground(ctx, P, HEAD, 0, '#93D66C', { color2: '#4FAA58', depth: 330, light: '#CDEB8C' });
    K.hillMarks(ctx, P, HEAD, { seed: 17, depth: 330, cell: 120, color: '#3C9556', bush: 0.35, scallop: 0.35 });
    K.village(ctx, P, 1500, 760, { rows: 6, rowH: 46, stepX: 60, scale: 0.72, seed: 77, xEnd: 2700, gap: 0.42, ridge: HEAD, vis: env.vis });
  });
  S.layer(1750, 'meadow', (ctx, P, env) => {
    K.treeGroup(ctx, P, 350, K.ridgeY(MID, 350) + 12, 210, { seed: 5 });
    K.ground(ctx, P, MID, 0, '#B9E05C', { color2: '#6BB84A', depth: 200, light: '#E6F28C' });
    K.hillMarks(ctx, P, MID, { seed: 6, depth: 240, color: '#4FA246', bush: 0.3, rock: 0.15, flower: 0.2, tuft: 0.8 });
    // the shore meadow the camera crosses on its way out
    const y = (x) => K.ridgeY(MID, x);
    K.rocks(ctx, P, 640, y(640) + 60, 96, 11); K.bush(ctx, P, 742, y(742) + 40, 130, 44, { seed: 4 }); K.bush(ctx, P, 500, y(500) + 96, 170, 60, { seed: 8, color: '#2F8A4C' });
    K.fgBush(ctx, P, 1040, y(1040) + 160, 190, 72, { seed: 5, flowers: 6, t: env.t }); K.fgBush(ctx, P, 560, y(560) + 210, 230, 92, { seed: 9, flowers: 6, t: env.t }); K.grass(ctx, P, 760, y(760) + 130, 120, 60, { seed: 6, t: env.t });
    for (const [x, d, q, i] of [[812, 1, 74, 2], [872, -1, 92, 4]]) K.props.sheep(ctx, P, x, y(x) + q, 1.35, { goat: i === 4, dir: d, seed: i, t: env.t });
  });
  S.layer(1120, 'bigTree', (ctx, P, env) => {
    const m = env.aspect === 'm', D = m ? 170 : 74;          // on the phone the crown stands farther right, so that the story hangs in open sky
    const lobes = (list, col) => { for (const [x, y, w, h, i] of list) K.leaves(ctx, P, x + D, y, w, h, { seed: i, shape: ['cloud', 'dome', 'flat'][i % 3], color: col, flecks: 12, flip: i % 2 ? 1 : -1 }); };
    lobes([[1150, 430, 300, 130, 3], [1410, 462, 420, 150, 4], [1720, 452, 420, 170, 5]], '#2E7E46');
    K.shadeTree(ctx, P, 1476 + (m ? 110 : 30), 744, 800, { seed: 8, widthK: 1.26, shade: 0 });
    // clumps of leaves that break up the big crown
    lobes([[1200, 160, 330, 170, 6], [1500, 60, 420, 200, 7], [1800, 190, 340, 180, 9]], '#5FAF46'); lobes([[1330, 270, 380, 170, 10], [1680, 300, 420, 180, 12]], '#55A544');
    lobes([[1130, 320, 270, 160, 13], [1290, 388, 320, 135, 15], [1580, 400, 380, 150, 16], [1860, 360, 330, 170, 18]], '#48973F');
  });
  S.layer(1000, 'team', (ctx, P, env) => {
    K.ground(ctx, P, RISE, 0, '#9BD252', { color2: '#58AC48', depth: 200, light: '#CDE96E', mottlePx: 3, inner: (c) => {
      // the shade of the big tree: a broad soft shape with a leafy edge
      for (const [x, y, w, h, i] of [[1290, 822, 520, 80, 3], [980, 838, 250, 48, 5], [1540, 778, 440, 66, 8]]) P.blob(c, x, y, w, h, '#17603F', 0.62);
      for (const [x, y, w, i] of [[812, 822, 74, 1], [770, 850, 96, 2], [860, 796, 66, 4], [900, 878, 110, 6], [1040, 768, 80, 7], [1470, 762, 90, 9]]) K.sponge(c, P, x, y, w, 15, '#2C7E45', 0.55, { seed: i });
    } });
    K.hillMarks(ctx, P, RISE, { seed: 64, depth: 170, cell: 74, size: 0.5, scallop: 0.3, tuft: 0.9, flower: 0.4, avoid: (x, y) => y < K.ridgeY(RISE, x) + 12 || (x > 880 && x < 1420) });
    for (let i = 0; i < 26; i++) {                            // light that falls through the leaves
      const x = 800 + K.hash(i, 1, 3) * 800, y = 754 + K.hash(i, 2, 3) * 130, w = 9 + K.hash(i, 3, 3) * 30; P.fill(ctx, K.blob(x + K.sway(env.t, 6, 3, K.hash(i, 4, 3)), y, w, w * 0.2, 9, 0.16, i), '#CDEB78', { alpha: 0.5, mottle: 0.4 });
    }
    way(ctx, P, env, 'team', { grass: false });
    team(ctx, P, env);
  }, { near: 20 });
  S.layer(860, 'front', (ctx, P, env) => {
    K.foreground(ctx, P, FRONT, { seed: 4, size: 54, depth: 130, density: 0.5, t: env.t, color: '#93CE50', color2: '#4DA448', path: env.aspect === 'm' ? [1165, 6, -10] : undefined, clear: [[860, 1440]], flowers: 0.8, rocks: 0.4 });
    { const c = new Path2D(); c.moveTo(500, 3000); for (let x = 500; x <= 1700; x += 20) c.lineTo(x, K.ridgeY(FRONT, x)); c.lineTo(1700, 3000); c.closePath(); ctx.save(); ctx.clip(c); way(ctx, P, env, 'front'); ctx.restore(); }
    const m = env.aspect === 'm', dy = m ? 74 : 0;            // clear of the group in the tall picture
    K.fgBush(ctx, P, 1425, 908 + dy, m ? 120 : 156, m ? 50 : 74, { seed: 7, flowers: 7, t: env.t }); K.fgBush(ctx, P, 1545, 912 + dy, 150, 56, { seed: 9, kind: 'lobes', t: env.t });
  }, { near: 18 });
  S.layer(690, 'near', (ctx, P, env) => {
    const t = env.t;
    K.ground(ctx, P, NEAR, 0, '#86C84C', { color2: '#429C48', depth: 300, light: '#BFE264', inner: (c) => way(c, P, env, 'near') });
    K.hillMarks(ctx, P, NEAR, { seed: 12, depth: 420, cell: 170, color: '#2F8048', tuft: 0.8, bush: 0.2, flower: 0.6, rock: 0.15, avoid: (x) => x > 820 && x < 1270 });
    K.rocks(ctx, P, 640, 1096, 130, 5); K.grass(ctx, P, 690, 1100, 130, 90, { seed: 4, t });
    // bushes stand in groups with open meadow between them
    for (const [x, y, w, h, i, o] of [[250, 1068, 170, 66, 9, { kind: 'lobes' }], [90, 1110, 340, 150, 7, { flowers: 6 }], [-420, 1130, 400, 170, 21, { flowers: 5 }], [1640, 1096, 330, 140, 11, { flowers: 6 }], [1470, 1106, 180, 70, 10, { kind: 'lobes' }], [2330, 1130, 330, 150, 14, { kind: 'lobes' }],
      [420, 1400, 260, 110, 31, { kind: 'lobes' }], [180, 1450, 440, 210, 33, { flowers: 7 }], [1500, 1470, 420, 190, 34, { flowers: 6 }], [1290, 1490, 230, 96, 35, { kind: 'lobes' }]]) if (env.vis(x, y - h / 2, w)) K.fgBush(ctx, P, x, y, w, h, { seed: i, t, ...o });
    K.grass(ctx, P, 1330, 1134, 150, 90, { seed: 8, t }); K.grass(ctx, P, 520, 1240, 220, 130, { seed: 9, t });
  }, { near: 16 });

  const LOW = [[-3000, 1440], [-600, 1376], [300, 1352], [925, 1366], [1700, 1340], [2600, 1380], [5000, 1460]];
  S.layer(400, 'low', (ctx, P, env) => {
    const t = env.t;
    K.ground(ctx, P, LOW, 0, '#8FCC4E', { color2: '#48A04A', depth: 700, light: '#C6E668', inner: (c) => way(c, P, env, 'low') });
    for (const [x, y, w, h, i, o] of [[430, 1560, 340, 140, 18, { kind: 'lobes' }], [90, 1640, 720, 320, 15, { flowers: 8 }], [1860, 1660, 760, 330, 17, { flowers: 8 }], [1480, 1690, 380, 150, 16, { kind: 'lobes' }], [330, 2560, 460, 200, 21, { kind: 'lobes' }], [40, 2660, 760, 350, 25, { flowers: 8 }], [1660, 2380, 700, 310, 19, { flowers: 7 }], [1580, 2430, 340, 140, 24, { kind: 'lobes' }]]) if (env.vis(x, y - h / 2, w)) K.fgBush(ctx, P, x, y, w, h, { seed: i, t, ...o });
    K.rocks(ctx, P, 420, 2020, 330, 8); K.grass(ctx, P, 1640, 1900, 340, 240, { seed: 5, t });
  }, { near: 18 });
  S.layer(860, 'goats', (ctx, P, env) => {
    for (const [x, y, d, i] of [[1690, 896, -1, 1], [1780, 908, 1, 4], [1860, 894, -1, 6]]) K.props.sheep(ctx, P, x, y, 1.7, { goat: i !== 4, dir: d, seed: i, t: env.t });
  }, { near: 18 });
  S.layer(250, 'corners', (ctx, P, env) => {
    K.fgBush(ctx, P, 170, 1330, 760, 420, { seed: 5, flowers: 8, t: env.t }); K.fgBush(ctx, P, 1790, 1330, 700, 360, { seed: 6, flowers: 7, t: env.t }); K.grass(ctx, P, 620, 1330, 360, 250, { seed: 3, t: env.t, colors: ['#124C38', '#1F6B42', '#2C7A3F'] });
  }, { dist: 1000 });

  // ================= the way in: between trees =================
  const lane = (z) => -60 - 580 * (-700 - z) / 4600;          // x of the camera at z
  const stand = (z, name, list, ry, col) => S.layer(z, name, (ctx, P, env) => {
    const c = 960 + lane(z), R = [[c - 2400, ry - 60], [c - 900, ry - 34], [c - 300, ry], [c + 200, ry + 4], [c + 800, ry - 30], [c + 2400, ry - 70]];
    for (const [dx, h, o] of list) (o.shape === 'up' ? K.treeGroup : K.shadeTree)(ctx, P, c + dx, K.ridgeY(R, c + dx) + 14, h, { shade: 0, seed: 8, ...o });
    K.ground(ctx, P, R, 0, col, { color2: '#58AC48', depth: 260, light: '#D6EC78', inner: (g) => K.road(g, P, [[c - 2, ry - 40, 100], [c - 6, ry, 112], [c - 36, ry + 90, 140], [c + 30, ry + 230, 190], [c - 50, ry + 470, 270], [c, ry + 1200, 480]]) });
    K.hillMarks(ctx, P, R, { seed: -z, depth: 260, cell: 130, bush: 0.3, tuft: 0.8, flower: 0.4, rock: 0.15, avoid: (x) => Math.abs(x - c) < 230 });
    for (const [dx, dy, w, h, i, o] of [[-560, 130, 240, 90, 11, { kind: 'lobes' }], [-760, 180, 420, 180, 5, { flowers: 6 }], [760, 160, 420, 170, 7, { flowers: 6 }], [540, 190, 230, 90, 9, { kind: 'lobes' }]]) K.fgBush(ctx, P, c + dx, ry + dy, w, h, { seed: i - z, t: env.t, ...o });
    K.rocks(ctx, P, c - 220, ry + 250, 150, -z % 17);
  }, { dist: 1000 });
  stand(-1750, 'treesA', [[-1010, 860, { shape: 'up', n: 3, seed: 6 }], [860, 760, { shape: 'up', n: 2, seed: 4 }]], 860, '#B4DE5C');
  stand(-1050, 'treesB', [[-760, 760, { shape: 'up', n: 2, seed: 7 }], [880, 980, { widthK: 1.15, seed: 9 }]], 880, '#A6D854');
  stand(-350, 'treesC', [[-860, 1000, { widthK: 1.2, seed: 11 }], [820, 700, { shape: 'up', n: 2, seed: 12 }]], 900, '#97CF50');

  const at = { at: [GX, 750], z: 1000, h: H };
  S.shot('d', 'in', { x: -40, y: 10, z: -700, sy: -0.04 });
  S.shot('d', 'hero', { at: [GX, 750], z: 1000, mag: 2.3, screen: [0.69, 0.635], sy: -0.08 });
  S.shot('d', 'hold', { at: [GX, 750], z: 1000, mag: 2.34, screen: [0.688, 0.638], sy: -0.08 }, 0.66);
  S.shot('d', 'past', { x: -150, y: -70, z: 1060, sy: -0.06 }, 0.87);
  S.shot('d', 'out', { x: -330, y: -330, z: 1800 });
  S.shot('m', 'in', { x: -20, y: 10, z: -700, sy: -0.08 });
  S.shot('m', 'hero', { at: [GX, 750], z: 1000, mag: 2.06, screen: [0.5, 0.465], sy: -0.14 });
  S.shot('m', 'hold', { at: [GX, 750], z: 1000, mag: 2.09, screen: [0.5, 0.47], sy: -0.14 }, 0.66);
  S.shot('m', 'past', { x: -150, y: -70, z: 1060, sy: -0.06 }, 0.87);
  S.shot('m', 'out', { x: -330, y: -330, z: 1800 });
}
