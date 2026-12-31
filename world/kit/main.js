// main.js — runs in the render page. render.mjs talks to window.WORLD.
import { K, Painter, World, WorldSet, Film, VIEW, TUNE } from './index.js';

const S = (window.WORLD = {});
Error.stackTraceLimit = 40;                                  // so that the line in the set file is always in the message
const cv = document.getElementById('c');

// While art code runs, the clock and Math.random throw: a frame must depend on its film time only (several browsers draw one film).
const REAL = [[Math, 'random', Math.random], [Date, 'now', Date.now], [performance, 'now', performance.now.bind(performance)]];
const seal = (on) => { for (const [o, k, f] of REAL) o[k] = on ? () => { throw new Error(`${o === Math ? 'Math' : o === Date ? 'Date' : 'performance'}.${k} is not allowed in art code; use K.rng(seed) or env.t`); } : f; };
const sealed = (fn) => { seal(true); try { return fn(); } finally { seal(false); } };

// files: { id: url }, filmUrl. Returns info plus the set files that failed to load.
S.init = async ({ filmUrl, files, textured = true, tune }) => {
  Object.assign(TUNE, tune || {});
  const def = (await import(filmUrl)).default, built = {}, failed = [];
  for (const e of def.sets) {
    if (!files[e.id]) continue;
    try {
      seal(true); let fn; try { fn = (await import(files[e.id])).default; } finally { seal(false); }
      if (typeof fn !== 'function') throw new Error('the file must have: export default function (S) { ... }');
      const set = new WorldSet(e.id); sealed(() => fn(set)); built[e.id] = set;
    } catch (err) { failed.push({ id: e.id, url: files[e.id], message: String(err && err.stack || err) }); }
  }
  S.P = new Painter(7); S.P.textured = textured;
  S.film = new Film(def, built); S.world = new World(S.film, S.P);
  return { ...S.film.info(), failed };
};
const size = (W, H) => { if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } };

// resolve a request: { set, shot } or { time: 'church:0.4' | seconds } → { t, cam }
const resolve = (q) => {
  const F = S.film, a = q.aspect || 'd';
  let t = q.time != null ? F.time(q.time) : null, cam;
  if (q.set && q.shot) {
    const set = F.set(q.set), sh = F.shotsOf(set, a), c = sh[q.shot];
    if (!c) throw new Error(`set "${q.set}" has no ${a} shot "${q.shot}" (it has ${Object.keys(sh).join(', ')})`);
    const sec = F.section[q.set]; if (t == null) t = sec ? sec.t0 + sec.dur * c.u : 0;
    cam = { ...c, x: c.x + set.origin[0], y: c.y + set.origin[1], z: c.z + set.origin[2] };
  }
  if (q.cam) { const set = q.set ? F.set(q.set) : null, o = set ? set.origin : [0, 0, 0]; cam = { f: 1000, sx: 0, sy: 0, ...q.cam, x: q.cam.x + o[0], y: q.cam.y + o[1], z: q.cam.z + o[2] }; }
  return { t: t || 0, cam };
};
S.draw = (q) => {
  const V = VIEW[q.aspect || 'd'], W = q.w || Math.round(V.W * (q.res || 1)), H = q.h || Math.round((V.H * W) / V.W);
  size(W, H);
  const t0 = performance.now(), st = sealed(() => S.world.render(cv, { ...q, ...resolve(q) }));
  cv.getContext('2d').getImageData(0, 0, 1, 1);               // wait for the raster, so timing is honest
  return { ms: performance.now() - t0, W, H, ...st, errors: S.world.errors };
};
// draw frame i of the film and post its raw RGBA pixels to the server (fastest lossless read-back measured)
S.frame = async (i, q) => {
  const r = S.draw({ ...q, time: i / S.film.fps }), t0 = performance.now();
  await post(i, cv);
  return { ms: r.ms, read: performance.now() - t0, errors: r.errors };
};
const post = async (name, canvas) => {
  const d = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
  const r = await fetch('/frame/' + name, { method: 'POST', body: new Blob([d]) });
  if (!r.ok) throw new Error('frame post failed: ' + r.status);
};
// post the current canvas (or a crop of it, magnified) → server; returns the size
S.grab = async (name, crop, zoom = 1) => {
  let c = cv;
  if (crop) { c = document.createElement('canvas'); c.width = crop[2] * zoom; c.height = crop[3] * zoom; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cv, crop[0], crop[1], crop[2], crop[3], 0, 0, c.width, c.height); }
  await post(name, c); return [c.width, c.height];
};
// contact sheet: rows of cells, each cell a draw request; every row has its own cell height
S.sheet = async (name, rows, gap = 6) => {
  const dim = rows.map((r) => r.map((q) => { const V = VIEW[q.aspect || 'd']; return [q.w, Math.round((V.H * q.w) / V.W)]; }));
  const W = Math.max(...dim.map((r) => r.reduce((a, c) => a + c[0] + gap, gap))), H = dim.reduce((a, r) => a + Math.max(...r.map((c) => c[1])) + gap, gap);
  const o = document.createElement('canvas'); o.width = W; o.height = H; const x = o.getContext('2d'); x.fillStyle = '#231F20'; x.fillRect(0, 0, W, H);
  let y = gap; const ms = [];
  rows.forEach((r, i) => {
    let px = gap;
    r.forEach((q, j) => { const d = S.draw({ ...q, w: dim[i][j][0], h: dim[i][j][1] }); ms.push(d.ms); x.drawImage(cv, px, y); px += dim[i][j][0] + gap; });
    y += Math.max(...dim[i].map((c) => c[1])) + gap;
  });
  await post(name, o); return { size: [W, H], ms: ms.reduce((a, b) => a + b, 0) / ms.length };
};
// free drawing on a plain ground: gallery pages. mod exports default (ctx, P, {W, H, t, tod})
S.gallery = async (name, url, { w, h, t = 0, tod = 0 }) => {
  const m = await import(url), { setTime } = await import('./grade.js');
  const W = w || m.size?.[0] || 2400, H = h || m.size?.[1] || 1500; size(W, H);
  const ctx = cv.getContext('2d'), T = K.timeOfDay(tod);
  S.P.bind(ctx, W, H, 1); setTime(T); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const t0 = performance.now(); sealed(() => m.default(ctx, S.P, { W, H, t, T })); ctx.getImageData(0, 0, 1, 1);
  const ms = performance.now() - t0; ctx.setTransform(1, 0, 0, 1, 0, 0); await post(name, cv); return { size: [W, H], ms };
};
S.check = () => S.film.check(S.world);
// pure texture noise on flat colours: rms difference between a textured and an untextured fill
S.grain = () => {
  size(1000, 400); const ctx = cv.getContext('2d'); const P = S.P, out = {};
  for (const [n, c] of [['green', '#8FD24E'], ['sand', '#F6C873'], ['deep', '#15553D'], ['plum', '#7E3C5E']]) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); P.bind(ctx, 1000, 400); const p = new Path2D(); p.rect(0, 0, 1000, 400);
    P.fill(ctx, p, c, { mottle: 0, streak: 0 });
    const d = ctx.getImageData(0, 0, 1000, 400).data; let s = 0, s2 = 0, N = 4e5; for (let i = 0; i < N * 4; i += 4) { const y = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; s += y; s2 += y * y; }
    out[n] = +Math.sqrt(s2 / N - (s / N) ** 2).toFixed(2);
  }
  return out;
};
S.ready = true;
