// grade.js — time of day. Art is written in daylight colours. Every colour that reaches a graded canvas context
// (fillStyle, strokeStyle, gradient stops) is passed through grade() while it is painted, so night has its own
// palette (deep teal land, muted people) instead of a filter over the finished frame.
import { K } from './core.js';

const NAMES = (K.TIMES = ['morning', 'midday', 'afternoon', 'golden', 'dusk', 'night', 'deepNight']);

// One column per named time. Colours are interpolated in RGB between neighbouring names.
//  sky*      backdrop sky gradient (top, middle, at the horizon)        cloud, cloudA  cloud colour and opacity
//  mtnA/B    near / far mountain range, mtnL / mtnD lit and dark facets  hill1..3, shade1..3  backdrop hill bands, near → far, and their lower slopes; path  the paths on them
//  tree      little trees on the hill bands                              haze, hazeK   distance colour and strength
//  gain, sat colour multiplier and saturation of all set art             n, ramp       night amount and its dark/mid/light colours
//  lamp      how strongly lights (K lights, lamps, lit windows) show     stars, moon, sun  0..1; sunY sun height above the horizon
const TABLE = {
  morning: { skyTop: '#76DAD6', skyMid: '#9FE8DE', skyLow: '#D6F5E6', cloud: '#E9FBF5', cloudA: 0.8, mtnA: '#76AEE0', mtnB: '#98C6EA', mtnL: '#A8D6F0', mtnD: '#5F9AD2',
    hill1: '#AEDC58', hill2: '#BFE56A', hill3: '#CDEC86', shade1: '#7FC04C', shade2: '#97CE58', shade3: '#ABD874', tree: '#4E9A4A', path: '#EDEBB4', haze: '#C6EBDB', hazeK: 0.8, gain: [1, 1, 1], sat: 1, n: 0, dark: '#0A2B2A', mid: '#1B4F48', light: '#5FA796', lamp: 0, stars: 0, moon: 0, sun: 0, sunY: 420, glow: '#FFF3CF', glowA: 0.0, lights: 0 },
  midday: { skyTop: '#62D0D4', skyMid: '#90E1DE', skyLow: '#CCF2E6', cloud: '#F2FDF9', cloudA: 0.86, mtnA: '#6CA8DE', mtnB: '#90C1E9', mtnL: '#A2D2F0', mtnD: '#5592CE',
    hill1: '#A5D84E', hill2: '#B9E260', hill3: '#C9EA7C', shade1: '#74BA46', shade2: '#8DC950', shade3: '#A2D46C', tree: '#469544', path: '#EFEDB6', haze: '#C2E9DB', hazeK: 0.8, gain: [1, 1, 1], sat: 1.04, n: 0, dark: '#0A2B2A', mid: '#1B4F48', light: '#5FA796', lamp: 0, stars: 0, moon: 0, sun: 0, sunY: 620, glow: '#FFF3CF', glowA: 0.0, lights: 0 },
  afternoon: { skyTop: '#6CC9C4', skyMid: '#A3DDCB', skyLow: '#EDF1CE', cloud: '#FBF6E0', cloudA: 0.8, mtnA: '#7C9FD6', mtnB: '#A2BBE2', mtnL: '#BACDEE', mtnD: '#668AC8',
    hill1: '#B4D652', hill2: '#C5DE66', hill3: '#D4E584', shade1: '#86B548', shade2: '#9DC454', shade3: '#B2CF70', tree: '#5C9244', path: '#F4E9B2', haze: '#DAE8C4', hazeK: 0.8, gain: [1.03, 1, 0.94], sat: 1.02, n: 0, dark: '#0A2B2A', mid: '#1B4F48', light: '#5FA796', lamp: 0, stars: 0, moon: 0, sun: 0, sunY: 330, glow: '#FFE9B0', glowA: 0.25, lights: 0 },
  golden: { skyTop: '#7DB9B4', skyMid: '#E3CE98', skyLow: '#FBD58A', cloud: '#FCE3B4', cloudA: 0.8, mtnA: '#8E93BE', mtnB: '#B9A7C2', mtnL: '#D8B4BC', mtnD: '#767CB0',
    hill1: '#C2B454', hill2: '#D0BE66', hill3: '#DFCB80', shade1: '#94913F', shade2: '#AA9F50', shade3: '#C0AF68', tree: '#76803F', path: '#F7DDA0', haze: '#F2CF90', hazeK: 0.78, gain: [1.08, 0.95, 0.76], sat: 1.02, n: 0.04, dark: '#2A2A40', mid: '#7A6A58', light: '#F0C080', lamp: 0.25, stars: 0, moon: 0, sun: 1, sunY: 96, glow: '#FFE2A0', glowA: 0.85, lights: 0.15 },
  dusk: { skyTop: '#3C7480', skyMid: '#82999A', skyLow: '#E6AF86', cloud: '#C4A3A0', cloudA: 0.55, mtnA: '#4E6A90', mtnB: '#6E7C9E', mtnL: '#7F88A8', mtnD: '#425A80',
    hill1: '#3F6656', hill2: '#50776A', hill3: '#6A8B7E', shade1: '#2C5247', shade2: '#3C6358', shade3: '#54776B', tree: '#1F4A42', path: '#A7A68E', haze: '#7E918C', hazeK: 0.78, gain: [0.82, 0.8, 0.84], sat: 0.9, n: 0.5, dark: '#0F2A32', mid: '#28504F', light: '#A08E92', lamp: 0.75, stars: 0.12, moon: 0, sun: 0.4, sunY: -40, glow: '#F7A968', glowA: 0.6, lights: 0.6 },
  night: { skyTop: '#3F7D74', skyMid: '#498A7F', skyLow: '#5E9E8F', cloud: '#69AA9A', cloudA: 0.42, mtnA: '#38726F', mtnB: '#437F7A', mtnL: '#4A8982', mtnD: '#2F6765',
    hill1: '#1F5347', hill2: '#2B6153', hill3: '#38705F', shade1: '#17443B', shade2: '#215245', shade3: '#2D6151', tree: '#0D3B31', path: '#4F7F6C', haze: '#3C776B', hazeK: 0.7, gain: [0.74, 0.8, 0.8], sat: 0.84, n: 0.88, dark: '#051F1E', mid: '#0C372E', light: '#2C6656', lamp: 1, stars: 0.3, moon: 0.7, sun: 0, sunY: -300, glow: '#F7A968', glowA: 0, lights: 0.8 },
  deepNight: { skyTop: '#0D2C40', skyMid: '#18485A', skyLow: '#357673', cloud: '#417F80', cloudA: 0.24, mtnA: '#1E4A5B', mtnB: '#2A5C68', mtnL: '#316874', mtnD: '#183E50',
    hill1: '#123A3C', hill2: '#184648', hill3: '#205355', shade1: '#0D2E33', shade2: '#12393E', shade3: '#19464A', tree: '#08272C', path: '#35605F', haze: '#1E4E54', hazeK: 0.72, gain: [0.58, 0.68, 0.76], sat: 0.8, n: 0.9, dark: '#04161E', mid: '#0A2A30', light: '#24565A', lamp: 1, stars: 1, moon: 1, sun: 0, sunY: -400, glow: '#F7A968', glowA: 0, lights: 1 },
};
K.TIME_TABLE = TABLE;

// time of day as a number: 0 morning … 6 deepNight; names are accepted anywhere a number is
K.timeIndex = (v) => {
  if (typeof v === 'number') return K.clamp(v, 0, NAMES.length - 1);
  const i = NAMES.indexOf(v);
  if (i < 0) throw new Error(`unknown time of day "${v}" (use ${NAMES.join(', ')} or a number 0..6)`);
  return i;
};
// → interpolated parameter set; colours come back as '#rrggbb'
K.timeOfDay = (v) => {
  const x = K.timeIndex(v), i = Math.min(NAMES.length - 2, Math.floor(x)), t = x - i;
  const A = TABLE[NAMES[i]], B = TABLE[NAMES[i + 1]], out = { v: x };
  for (const k in A) {
    const a = A[k], b = B[k];
    out[k] = typeof a === 'string' ? K.mix(a, b, t) : Array.isArray(a) ? a.map((q, j) => K.lerp(q, b[j], t)) : K.lerp(a, b, t);
  }
  return out;
};

// ---------- the current grade (set by the world for each layer) ----------
export const G = {
  T: K.timeOfDay(0), dark: [0, 0, 0], mid: [0, 0, 0], light: [0, 0, 0], hz: [0, 0, 0],
  haze: 0,             // 0..1 how much of the distance colour is mixed in
  keep: 0,             // 0..1 how much of its own colour an object keeps at night (people about 0.6)
  off: 0,              // >0: emissive, colours pass through untouched
  fire: null,          // the fire that people on this layer stand near (world.js, edgeLight)
  mask: null,          // { n, on, names } while the checker measures bare ground
  lit: null,           // [r,g,b] gain while the fire-lit version of a layer is painted
  speck: 1,            // strength of the light grain (lower at night)
  cache: new Map(), key: '',
};
export function setTime(T) {
  G.T = T; G.dark = K.rgb(T.dark); G.mid = K.rgb(T.mid); G.light = K.rgb(T.light); G.hz = K.rgb(T.haze);
  G.speck = 1 - 0.45 * T.n; G.cache = new Map(); G.key = '';
}
const parsed = new Map();
function parse(s) {
  let v = parsed.get(s);
  if (v) return v;
  let m;
  if (s[0] === '#') {
    if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    v = [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), s.length === 9 ? parseInt(s.slice(7, 9), 16) / 255 : 1];
  } else if ((m = /^rgba?\(([^)]+)\)$/.exec(s))) { const p = m[1].split(/[\s,\/]+/).map(Number); v = [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; }
  if (!v || v.some((q) => Number.isNaN(q))) throw new Error(`colour "${s}" is not understood; use #rgb, #rrggbb or rgba(r,g,b,a)`);
  if (parsed.size > 20000) parsed.clear();
  parsed.set(s, v);
  return v;
}
// the one function every colour goes through: css colour string → css colour string
export function grade(s) {
  if (G.mask) return typeof s === 'string' ? (G.mask.on ? `rgb(${G.mask.n},0,0)` : `rgba(0,0,0,${parse(s)[3]})`) : s;   // checker: everything black except bare ground (see world.js, bare)
  if (G.off || typeof s !== 'string') return s;
  const key = ((G.haze * 200) | 0) + '|' + ((G.keep * 50) | 0) + '|' + (G.lit ? G.lit.map((v) => v.toFixed(3)) : 0);
  if (key !== G.key) { G.key = key; let c = G.cache.get(key); if (!c) G.cache.set(key, (c = new Map())); G.cur = c; }
  let out = G.cur.get(s);
  if (out) return out;
  const c = parse(s), T = G.T;
  let r = c[0], g = c[1], b = c[2];
  const lr = r, lg = g, lb = b;
  {
    const y = 0.3 * r + 0.59 * g + 0.11 * b, own = G.keep * T.n;
    const sat = K.lerp(T.sat, 1, G.keep);
    r = (y + (r - y) * sat) * K.lerp(T.gain[0], 0.92, own * 0.6); g = (y + (g - y) * sat) * K.lerp(T.gain[1], 0.92, own * 0.6); b = (y + (b - y) * sat) * K.lerp(T.gain[2], 0.92, own * 0.6);
    // mauve trunks, flowers, roofs: warm colours hold on to some of their hue in the dark
    const warm = Math.max(K.clamp((c[0] - c[1]) / 74), c[0] > c[1] ? 0.7 * K.clamp((c[0] - c[2]) / 120) : 0), n = T.n * (1 - G.keep) * (1 - 0.62 * warm);
    if (n > 0.001) {
      const l = K.clamp(y / 255), A = l < 0.5 ? G.dark : G.mid, B = l < 0.5 ? G.mid : G.light, t = l < 0.5 ? l * 2 : l * 2 - 1;
      const dim = 1 - 0.46 * warm * T.n * (1 - G.keep); r *= dim; g *= dim; b *= dim;
      r += (A[0] + (B[0] - A[0]) * t - r) * n; g += (A[1] + (B[1] - A[1]) * t - g) * n; b += (A[2] + (B[2] - A[2]) * t - b) * n;
    }
  }
  if (G.lit) {                                                 // firelight: a multiply by amber. Leaves and grass lose their green in it and are lit less than people and walls
    const own = Math.min(1, G.keep / 0.6), y = (0.3 * lr + 0.59 * lg + 0.11 * lb) / 255, am = (1 - own) * K.clamp(0.35 + (lg - lr) / 60 + (lg - lb) / 300, 0.25, 0.92), u = K.lerp(0.5, 1, own);
    const L = [lr * G.lit[0], lg * G.lit[1], lb * G.lit[2]], A = [236 * y, 112 * y, 52 * y], v = [0, 1, 2].map((i) => L[i] + (A[i] - L[i]) * am);
    r += (v[0] - r) * u; g += (v[1] - g) * u; b += (v[2] - b) * u;
  }
  const h = G.haze * (G.lit ? 0.5 : 1);
  if (h > 0.001) { r += (G.hz[0] - r) * h; g += (G.hz[1] - g) * h; b += (G.hz[2] - b) * h; }
  const q = (v) => Math.max(0, Math.min(255, Math.round(v)));
  out = c[3] >= 1 ? `rgb(${q(r)},${q(g)},${q(b)})` : `rgba(${q(r)},${q(g)},${q(b)},${c[3]})`;
  G.cur.set(s, out);
  return out;
}
K.grade = grade;                                             // rarely needed: contexts already do it

// paint without the grade: K.emissive(() => { ctx.fillStyle = '#FFE27A'; ... })
K.emissive = (fn) => { G.off++; try { fn(); } finally { G.off--; } };
// paint something that keeps `k` (0..1) of its own colour at night: K.keep(0.6, () => K.person(...))
K.keep = (k, fn) => { const o = G.keep; G.keep = k; try { fn(); } finally { G.keep = o; } };

// make a 2D context pass every colour through grade()
const done = new WeakSet();
export function attachGrade(ctx) {
  if (done.has(ctx)) return ctx;
  done.add(ctx);
  const proto = Object.getPrototypeOf(ctx);
  for (const k of ['fillStyle', 'strokeStyle']) {
    const d = Object.getOwnPropertyDescriptor(proto, k);
    Object.defineProperty(ctx, k, { configurable: true, get() { return d.get.call(ctx); }, set(v) { if (v == null) throw new Error(`ctx.${k} got no colour (misspelt PAL name or option?)`); d.set.call(ctx, typeof v === 'string' ? grade(v) : v); } });
  }
  for (const k of ['createLinearGradient', 'createRadialGradient', 'createConicGradient']) {
    const f = proto[k];
    ctx[k] = (...a) => { const gr = f.apply(ctx, a), add = gr.addColorStop; gr.addColorStop = (o, c) => add.call(gr, K.clamp(o), grade(c)); return gr; };
  }
  for (const k of ['translate', 'scale', 'rotate']) { const f = proto[k]; ctx[k] = (...q) => { const [a, b = k === 'rotate' ? 0 : undefined] = q; if (!Number.isFinite(+a) || !Number.isFinite(+b) || a == null || b == null) throw new Error(`ctx.${k}(${a}, ${b}): a position or size is not a number`); f.apply(ctx, q); }; }   // the canvas ignores these without a word
  // count save/restore, so the world can recover when a draw function throws halfway
  ctx.depth = 0;
  ctx.save = () => { ctx.depth++; proto.save.call(ctx); };
  ctx.restore = () => { if (ctx.depth) ctx.depth--; proto.restore.call(ctx); };
  return ctx;
}
