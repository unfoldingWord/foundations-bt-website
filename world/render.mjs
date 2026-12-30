#!/usr/bin/env node
// render.mjs — the film's command line. `node world/render.mjs help` lists every command.
import { createRequire } from 'module';
import { spawn, spawnSync } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, 'out');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const HELP = `node world/render.mjs <command> [options]      (run from anywhere; default output goes to world/out/)

  still   --set ID --shot in|hero|hold|out   one picture of a set          still --set church --shot hero
          --t TIME                           one picture of the film       still --t church:0.4   still --t 12.5   still --t c03:0.5
          --cam x,y,z[,f]                    any camera, local to --set
  sheet   --set ID                           the whole pass through one set, both aspects, in one picture
  gallery [--page NAME] [--tod night]        cast and props sheet (world/gallery/NAME.js, default cast)
  film    --draft [--from TIME --to TIME]    fast low-resolution animatic + contact sheet
  film    --publish --aspect d|m             final clips, first frames, stills, the film's last frame and manifest.json
  check   [--set ID]                         fly the camera without painting; report ghosts, missed doors, jerks
  info                                       sets, origins, clips and camera keys
  bench                                      ms per frame, read-back options
  grain                                      measured texture noise on flat colours

common:   --aspect d|m      d = 16:9 (default), m = 9:16
          --res K           scale: 1 = 1920x1080 / 1080x1920 (default 1 for still, 0.25 for draft)
          --film NAME       timeline file world/film/NAME.js (default timeline; the demo is --film demo)
          --out FILE|DIR    .jpg, .png or .webp for pictures
          --tod NAME|0..6   override the time of day (${'morning midday afternoon golden dusk night deepNight'})
          --sets DIR        trial set files in a folder inside world/ (world/out/NAME) replace those of the same id in sets/
          --only a,b        draw only these layers (names; "backdrop" is one)     --solo  hide the neighbouring sets
          --guides          caption safe zone, subject target zone, horizon       --label write the time in the corner
          --crop x,y,w,h    in output pixels       --zoom K   magnify the crop
          --flat            no textures (fast)
draft:    --fps 12  --workers N  --cols 6 --cells 24   (contact sheet)   --out NAME or NAME.mp4
publish:  --out DIR  --crf N (23 d, 25 m)  --preset slow  --clips s00,c01  --from TIME --to TIME (test range)  --workers N (default 4)
          --allow-placeholder   publish although some sets have no file yet
`;

function parseArgs(argv) {
  const o = { _: [] }, flags = new Set(['draft', 'publish', 'guides', 'label', 'solo', 'flat', 'textured', 'allow-placeholder']);
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { o._.push(argv[i]); continue; }
    const k = argv[i].slice(2);
    if (flags.has(k)) o[k] = true;
    else { if (argv[i + 1] == null) die(`--${k} needs a value`); o[k] = argv[++i]; }
  }
  return o;
}
function die(m) { console.error('error: ' + m); process.exit(1); }
const a = parseArgs(process.argv.slice(2)), cmd = a._[0];
const aspect = { d: 'd', m: 'm', '16:9': 'd', '9:16': 'm' }[a.aspect || 'd'] || die('--aspect is d or m');
const num = (k, d) => (a[k] == null ? d : Number.isFinite(+a[k]) ? +a[k] : die(`--${k} must be a number`));

// ---------- server: serves world/ to the render page and receives raw frames ----------
const waiting = new Map();                                 // frame name → callback(buffer)
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
let base = '';
const server = http.createServer((q, r) => {
  if (q.method === 'POST') {
    const c = []; q.on('data', (d) => c.push(d)); q.on('end', () => { const f = waiting.get(q.url); waiting.delete(q.url); r.end('ok'); if (f) f(Buffer.concat(c)); });
    return;
  }
  const p = path.join(HERE, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!p.startsWith(HERE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.statusCode = 404; r.end('not found'); return; }
  r.setHeader('content-type', TYPES[path.extname(p)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); r.end(fs.readFileSync(p));
});
const receive = (name) => new Promise((res) => waiting.set('/frame/' + name, res));

const clean = (s) => String(s).split(base).join('world').replace(/^page\.evaluate: /, '').split('\n').filter((l) => !/UtilityScript|playwright|<anonymous>/.test(l)).join('\n');
// a layer whose draw function throws is left out of the picture and reported once, with file and line; exit code 1
const reported = new Set();
const report = (errs) => { for (const k in errs || {}) if (!reported.has(k)) { reported.add(k); process.exitCode = 1; const l = clean(errs[k]).split('\n'), own = l.findIndex((q, i) => i > 3 && /world\/(sets|out)\//.test(q)); console.error(`\nlayer ${k} failed and is left out:\n  ${l.slice(0, 4).concat(own > 0 && !l.slice(0, 4).some((q) => /world\/(sets|out)\//.test(q)) ? [l[own]] : []).join('\n  ')}\n`); } };
const nice = (e) => clean(e && e.message ? e.message : e);

// set files are found by name: sets/NN_id.js (or sets/<folder>/NN_id.js) is the set `id`
function setFiles() {
  const out = {};
  const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
    if (f.isDirectory()) walk(path.join(d, f.name));
    else { const m = /^(?:\d+_)?(\w+)\.js$/.exec(f.name); if (m) { if (out[m[1]]) die(`two files for set "${m[1]}"`); out[m[1]] = '/' + path.relative(HERE, path.join(d, f.name)); } }
  } };
  if (fs.existsSync(path.join(HERE, 'sets'))) walk(path.join(HERE, 'sets'));
  if (a.sets) {                                             // --sets DIR: trial files that stand in for the ones in sets/
    const d = path.resolve(a.sets), mine = { ...out }; if (!d.startsWith(HERE + path.sep) || !fs.existsSync(d)) die('--sets needs a folder inside world/');
    for (const k in out) delete out[k]; walk(d); Object.assign(out, { ...mine, ...out });
  }
  return out;
}
let failedSets = [];
async function openPage(opts = {}, quiet = false) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
  page.setDefaultTimeout(0);
  page.on('console', (m) => { if (!/Failed to load resource|willReadFrequently/.test(m.text())) console.log('[page]', clean(m.text())); });
  page.on('pageerror', (e) => { console.error('[page error]', clean(e.stack || e.message)); process.exitCode = 1; });
  await page.goto(base + '/kit/page.html');
  try { await page.waitForFunction(() => window.WORLD && window.WORLD.ready, null, { timeout: 15000 }); } catch { syntax(); await browser.close(); die('the kit did not load (see above)'); }
  const film = a.film || 'timeline';
  if (!fs.existsSync(path.join(HERE, 'film', film + '.js'))) die(`no timeline file world/film/${film}.js`);
  let info;
  try { info = await page.evaluate((o) => window.WORLD.init(o), { filmUrl: `/film/${film}.js`, files: setFiles(), textured: opts.textured !== false }); } catch (e) { syntax(); await browser.close(); die(nice(e)); }
  if (!quiet) {
    failedSets = info.failed;
    for (const f of info.failed) { console.error(`\nset "${f.id}" did not load, a placeholder is used:\n${clean(f.message)}`); nodeCheck(path.join(HERE, f.url)); process.exitCode = 1; }
  }
  return { browser, page, info };
}
// a module with a syntax error gives the page no line number; node does
function nodeCheck(file) { const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' }); if (r.status) console.error(r.stderr.split('\n').slice(0, 5).join('\n')); return r.status; }
function syntax() { for (const d of ['kit', 'film', '.', 'gallery']) { const p = path.join(HERE, d); if (fs.existsSync(p)) for (const f of fs.readdirSync(p)) if (f.endsWith('.js')) nodeCheck(path.join(p, f)); } }

// ---------- pictures ----------
const FULL2TV = 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+bicubic,format=yuv420p';
function writeImage(buf, W, H, file, q) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const ext = path.extname(file).toLowerCase();
  const enc = ext === '.png' ? [] : ext === '.webp' ? ['-c:v', 'libwebp', '-quality', String(q || 88), '-compression_level', '6'] : ext === '.jpg' || ext === '.jpeg' ? ['-q:v', '2', '-pix_fmt', 'yuvj444p'] : die(`unknown picture type "${ext}"`);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '-', '-frames:v', '1', '-map_metadata', '-1', '-fflags', '+bitexact', ...enc, file], { input: buf, stdio: ['pipe', 'inherit', 'inherit'], maxBuffer: 1 << 30 });
  if (r.status) die('ffmpeg failed writing ' + file);
}
async function save(page, file, make) {
  const name = 'pic' + Math.floor(performance.now()), got = receive(name);
  const r = await make(name); report(await page.evaluate(() => window.WORLD.world && window.WORLD.world.errors)); const buf = await got, s = Array.isArray(r) ? r : r.size;
  writeImage(buf, s[0], s[1], file); return r;
}
const common = () => ({ aspect, tod: a.tod == null ? undefined : /^[\d.]+$/.test(a.tod) ? +a.tod : a.tod, only: a.only ? a.only.split(',') : undefined, guides: !!a.guides });
const showFor = (info, id) => {                             // a set and its neighbours, or the set alone
  const ids = info.sets.map((s) => s.id), i = ids.indexOf(id);
  if (i < 0) die(`set "${id}" is not in the timeline (${ids.join(', ')})`);
  return a.solo ? [id] : ids.slice(Math.max(0, i - 1), i + 3);
};
const outFile = (def) => path.resolve(a.out || path.join(OUT, def));

// ---------- frame farm: N browsers draw frames [f0, f1) in any order, sink gets them in order ----------
async function farm({ frames, workers, req, textured, onFrame }) {
  const got = new Map(); let next = 0, write = 0, fail = null; const stat = { ms: 0, read: 0, n: 0 };
  let wake = []; const notify = () => { wake.forEach((f) => f()); wake = []; }; const sleep = () => new Promise((r) => wake.push(r));
  const hold = workers * 3;
  const work = async () => {
    const { browser, page } = await openPage({ textured }, true);
    try {
      while (next < frames.length && !fail) {
        const i = next++;
        while (i - write > hold && !fail) await sleep();
        const f = frames[i], buf = receive(f), r = await page.evaluate(([f, q]) => window.WORLD.frame(f, q), [f, req]); report(r.errors);
        got.set(i, await buf); stat.ms += r.ms; stat.read += r.read; stat.n++; notify();
      }
    } catch (e) { fail = fail || e; notify(); } finally { await browser.close(); }
  };
  const t0 = Date.now(), jobs = Array.from({ length: Math.min(workers, frames.length) }, work);
  while (write < frames.length && !fail) {
    if (!got.has(write)) { await sleep(); continue; }
    const b = got.get(write); got.delete(write); await onFrame(b, frames[write], write); write++; notify();
    if (write % 48 === 0) console.log(`  ${write}/${frames.length} frames, ${((Date.now() - t0) / write).toFixed(0)} ms per frame`);
  }
  await Promise.all(jobs);
  if (fail) die('while drawing: ' + nice(fail));
  return { wall: (Date.now() - t0) / frames.length, draw: stat.ms / stat.n, read: stat.read / stat.n, total: (Date.now() - t0) / 1000 };
}
function encoder(file, W, H, fps, extra) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-framerate', String(fps), '-i', '-', '-an', '-vf', FULL2TV,
    '-c:v', 'libx264', ...extra, '-threads', '4', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:v', '+bitexact', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise((r) => p.on('close', r)); let ending = false;
  p.stdin.on('error', () => {}); p.on('error', (e) => die('ffmpeg did not start: ' + e.message)); closed.then(() => { if (!ending) die('ffmpeg stopped while writing ' + file); });   // without this the frames would wait for ever for a reader that is gone
  return { write: (b) => (p.stdin.write(b) ? null : new Promise((r) => p.stdin.once('drain', r))), end: async () => { ending = true; p.stdin.end(); if (await closed) die('ffmpeg failed on ' + file); } };
}
const timeOf = (info, w, d) => {
  if (w == null) return d; if (/^[\d.]+$/.test(w)) return Math.round(+w * info.fps);
  const [n, u] = w.split(':'), c = info.clips.find((q) => q.id === n || q.name === n); if (!c) die(`"${w}" is not a time (clips: ${info.clips.map((q) => (q.id ? `${q.name}=${q.id}` : q.name)).join(' ')})`);
  return c.f0 + Math.round(c.n * (u || 0));
};
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' kB';

// ---------- commands ----------
const COMMANDS = {
  async still() {
    const { browser, page, info } = await openPage({ textured: !a.flat });
    const q = { ...common(), res: num('res', 1), set: a.set, label: a.label ? `${a.set || ''} ${a.shot || a.t || ''}` : undefined };
    if (a.t != null) q.time = a.t; if (a.set && a.t == null && !a.cam) q.shot = a.shot || 'hero'; else if (a.shot) q.shot = a.shot;
    if (a.cam) { const [x, y, z, f] = a.cam.split(',').map(Number); q.cam = { x, y, z, f: f || 1000 }; }
    if (!a.set && a.t == null) die('still needs --set ID or --t TIME');
    if (a.set) { const s = showFor(info, a.set); if (a.solo || a.t == null) q.show = s; }
    const r = await page.evaluate((q) => window.WORLD.draw(q), q); report(r.errors);
    const file = outFile(`${a.set || 'film'}_${(a.shot || (a.t != null ? 't' + a.t : a.cam ? 'cam' : 'hero')).replace(/[^\w.]/g, '-')}_${aspect}.jpg`);
    const crop = a.crop ? a.crop.split(',').map(Number) : null;
    const s = await save(page, file, (n) => page.evaluate(([n, c, z]) => window.WORLD.grab(n, c, z), [n, crop, num('zoom', 1)]));
    console.log(`${file}  ${s.join('x')}  ${r.ms.toFixed(0)} ms, ${r.layers} layers, ${r.fills} fills (${r.culled} culled), ${r.relit} relit; camera ${['x', 'y', 'z', 'f'].map((k) => k + ' ' + r.cam[k].toFixed(0)).join(' ')}`);
    await browser.close();
  },
  async sheet() {
    if (!a.set) die('sheet needs --set ID');
    const { browser, page, info } = await openPage({ textured: !a.flat }), show = showFor(info, a.set), c = info.clips.find((q) => q.id === a.set);
    if (!c) die(`set "${a.set}" has no section`);
    const i = info.clips.indexOf(c), A = info.clips[i - 1], B = info.clips[i + 1], cells = [];
    if (A) cells.push(['approach', A.t0 + A.dur * 0.25], ['approach', A.t0 + A.dur * 0.6], ['approach', A.t0 + A.dur * 0.85]);
    cells.push(['arrival', c.t0], ['arriving', c.t0 + c.dur * 0.18], ['hero', c.still / info.fps], ['leaving', c.t0 + c.dur * 0.88], ['out', c.t1]);
    if (B) cells.push(['gone', B.t0 + B.dur * 0.25], ['gone', B.t0 + B.dur * 0.5]);
    const mk = (asp, w) => cells.map(([n, t]) => ({ aspect: asp, time: t, w, show, guides: n === 'hero' && !!a.guides, tod: common().tod, label: `${n} ${t.toFixed(1)}s` }));
    const d = mk('d', 640), m = mk('m', 256), rows = []; for (let k = 0; k < d.length; k += 4) rows.push(d.slice(k, k + 4)); rows.push(m);
    const file = outFile(`sheet_${a.set}.jpg`), r = await save(page, file, (n) => page.evaluate(([n, r]) => window.WORLD.sheet(n, r), [n, rows]));
    console.log(`${file}  ${r.size.join('x')}  rows 1-${rows.length - 1}: 16:9, last row: 9:16`); await browser.close();
  },
  async gallery() {
    const page0 = a.page || 'cast', f = path.join(HERE, 'gallery', page0 + '.js'); if (!fs.existsSync(f)) die(`no gallery page world/gallery/${page0}.js`);
    const { browser, page } = await openPage({ textured: !a.flat }), file = outFile(`gallery_${page0}.jpg`);
    let r; try { r = await save(page, file, (n) => page.evaluate(([n, u, o]) => window.WORLD.gallery(n, u, o), [n, `/gallery/${page0}.js`, { t: num('t', 0), tod: common().tod || 0 }])); } catch (e) { nodeCheck(f); throw e; }
    console.log(`${file}  ${r.size.join('x')}  ${r.ms.toFixed(0)} ms`); await browser.close();
  },
  async film() {
    if (!a.draft && !a.publish) die('film needs --draft or --publish');
    if (a.draft) return draft(); return publish();
  },
  async check() {
    const { browser, page, info } = await openPage(); let r = await page.evaluate(() => window.WORLD.check()); report(await page.evaluate(() => window.WORLD.world.errors));
    if (a.set) r = r.filter((l) => l.includes(a.set)); console.log(r.length ? r.join('\n') : 'check: nothing found'); console.log(`(${info.frames} frames, ${info.duration.toFixed(1)} s)`); await browser.close();
  },
  async info() {
    const { browser, info } = await openPage(); console.log(`${info.frames} frames, ${info.duration.toFixed(2)} s at ${info.fps} fps`);
    for (const s of info.sets) console.log(`  set ${s.id.padEnd(14)} origin ${s.origin.join(', ').padEnd(22)} space ${s.space}  ${s.placeholder ? 'PLACEHOLDER' : s.layers + ' layers'}`);
    for (const c of info.clips) console.log(`  ${c.name} ${(c.id || '').padEnd(14)} ${c.t0.toFixed(2)}–${c.t1.toFixed(2)} s, frames ${c.f0}–${c.f0 + c.n - 1}`);
    for (const k of info.keys[aspect]) console.log(`  key ${aspect} ${k.t.toFixed(2).padStart(6)} s  x ${k.x.toFixed(0).padStart(6)} y ${k.y.toFixed(0).padStart(6)} z ${k.z.toFixed(0).padStart(6)} f ${k.f.toFixed(0)}  ${k.tag}`);
    await browser.close();
  },
  async grain() { const { browser, page } = await openPage(); console.log('grain rms (levels of 255):', JSON.stringify(await page.evaluate(() => window.WORLD.grain()))); await browser.close(); },
  async bench() {
    const { browser, page, info } = await openPage(), res = num('res', aspect === 'd' ? 1 : 2 / 3), n = num('n', 12), q = { aspect, res }; let ms = 0, rd = 0;
    for (let i = 0; i < n; i++) { const f = Math.round(((i + 0.5) / n) * info.frames), w = receive(f), r = await page.evaluate(([f, q]) => window.WORLD.frame(f, q), [f, q]); await w; ms += r.ms; rd += r.read; console.log(`  frame ${f}: ${r.ms.toFixed(0)} ms`); }
    console.log(`${n} frames spread over the film at res ${res.toFixed(2)}: draw ${(ms / n).toFixed(0)} ms, raw read-back ${(rd / n).toFixed(0)} ms`);
    console.log('read-back of one frame, ms:', JSON.stringify(await page.evaluate(async () => {
      const c = document.getElementById('c'), out = {}, T = async (k, f) => { const t = performance.now(); for (let i = 0; i < 3; i++) await fetch('/frame/x', { method: 'POST', body: await f() }); out[k] = Math.round((performance.now() - t) / 3); }, x = c.getContext('2d');
      await T('rgba-blob', async () => new Blob([x.getImageData(0, 0, c.width, c.height).data])); await T('rgba-array', async () => x.getImageData(0, 0, c.width, c.height).data);
      await T('png', () => new Promise((r) => c.toBlob(r, 'image/png'))); await T('jpeg-q100', () => new Promise((r) => c.toBlob(r, 'image/jpeg', 1))); return out; }))); await browser.close();
  },
};

async function draft() {
  if (a.out && !/\.mp4$/i.test(a.out)) { if (/\.(mov|webm|mkv|avi|gif|jpe?g|png|webp)$/i.test(a.out)) die('a draft is an .mp4 (its contact sheet gets the same name with .jpg)'); a.out += '.mp4'; }   // NAME alone means NAME.mp4
  const { browser, page, info } = await openPage({ textured: !!a.textured });
  const res = num('res', 0.25), fps = num('fps', 12), step = info.fps / fps, f0 = timeOf(info, a.from, 0), f1 = timeOf(info, a.to, info.frames);
  if (step !== Math.round(step)) die(`--fps must divide ${info.fps}`);
  const frames = []; for (let f = f0; f < f1; f += step) frames.push(f); if (!frames.length) die('empty time range');
  const [w, h] = aspect === 'd' ? [1920, 1080] : [1080, 1920], W = Math.round((w * res) / 2) * 2, H = Math.round((h * res) / 2) * 2, file = outFile(`draft_${a.film || 'timeline'}_${aspect}.mp4`);
  const enc = encoder(file, W, H, fps, ['-preset', 'veryfast', '-crf', '20', '-g', '12']);
  const cells = Math.min(num('cells', 24), frames.length), cols = num('cols', aspect === 'd' ? 6 : 12), list = Array.from({ length: cells }, (_, i) => frames[Math.round((i * (frames.length - 1)) / Math.max(1, cells - 1))]), rows = [];
  for (let k = 0; k < cells; k += cols) rows.push(list.slice(k, k + cols).map((f) => { const c = info.clips.find((q) => f >= q.f0 && f < q.f0 + q.n); return { aspect, time: f / info.fps, w: aspect === 'd' ? 400 : 200, label: `${c.id || c.name} ${(f / info.fps).toFixed(1)}s`, guides: !!a.guides }; }));
  const st = await farm({ frames, workers: num('workers', 4), textured: !!a.textured, req: { ...common(), w: W, h: H }, onFrame: (b) => enc.write(b) }); await enc.end();
  const sf = file.replace(/\.mp4$/i, '.jpg'); await save(page, sf, (n) => page.evaluate(([n, r]) => window.WORLD.sheet(n, r), [n, rows])); await browser.close();
  console.log(`${file}  ${W}x${H}, ${frames.length} frames at ${fps} fps, ${kb(file)}\n${sf}  contact sheet, ${cells} frames\n${st.draw.toFixed(0)} ms draw, ${st.wall.toFixed(0)} ms per frame overall, ${st.total.toFixed(0)} s`);
}

async function publish() {
  if (!a.out) die('film --publish needs --out DIR (test into world/out/publish; the real one is public/assets/world)');
  const { browser, info } = await openPage(); await browser.close();
  if (failedSets.length) die('not publishing while a set file fails to load');
  const fake = info.sets.filter((s) => s.placeholder).map((s) => s.id);
  if (fake.length && !a['allow-placeholder']) die(`these sets are still placeholders: ${fake.join(', ')} (--allow-placeholder publishes anyway and says so in the manifest)`);
  const dir = path.resolve(a.out), W = aspect === 'd' ? 1920 : 720, H = aspect === 'd' ? 1080 : 1280, crf = num('crf', aspect === 'd' ? 23 : 25), g = aspect === 'd' ? 8 : 4;
  let f0 = timeOf(info, a.from, 0), f1 = timeOf(info, a.to, info.frames);
  const pick = a.clips ? a.clips.split(',') : null, test = a.from != null || a.to != null;
  if (pick) for (const c of pick) if (!info.clips.some((q) => q.name === c)) die(`no clip "${c}"`);
  const clips = info.clips.filter((c) => (!pick || pick.includes(c.name)) && c.f0 < f1 && c.f0 + c.n > f0);
  const frames = []; for (const c of clips) for (let f = Math.max(f0, c.f0); f < Math.min(f1, c.f0 + c.n); f++) frames.push(f);
  const finale = info.clips.filter((c) => c.kind === 'section').pop();       // the film ends on it: its last frame is published too
  const P = (k, n, x) => path.join(dir, k, `${n}.${x}`), sizes = []; let cur = null, enc = null, tmp;
  // a clip is written under a temporary name and renamed when complete, so a stopped render never leaves half a file
  const close = async () => { if (!enc) return; await enc.end(); const f = P(aspect, cur.name, 'mp4'); fs.renameSync(tmp, f); sizes.push([cur.name, f, cur.part]); console.log(`  ${cur.name} ${cur.id || ''}  ${cur.part} frames  ${kb(f)}`); enc = null; };
  const webp = (b, f) => writeImage(b, W, H, f, 84);
  const st = await farm({ frames, workers: num('workers', 4), textured: true, req: { ...common(), w: W, h: H }, onFrame: async (b, f) => {
    const c = clips.find((q) => f >= q.f0 && f < q.f0 + q.n);
    if (cur !== c) { await close(); cur = c; c.part = 0; tmp = P(aspect, c.name + '.part', 'mp4'); enc = encoder(tmp, W, H, info.fps, ['-preset', a.preset || 'slow', '-profile:v', 'high', '-crf', String(crf), '-g', String(g), '-keyint_min', String(g), '-sc_threshold', '0', '-bf', '0']); webp(b, P(path.join('first', aspect), c.name, 'webp')); }
    c.part++; await enc.write(b);
    if (c.kind === 'section' && (f === c.still || (test && c.part === 1))) webp(b, P(path.join('still', aspect), c.name, 'webp'));
    if (c === finale && f === Math.min(f1, c.f0 + c.n) - 1) webp(b, P(path.join('last', aspect), c.name, 'webp'));
  } });
  await close();
  if (reported.size) die('some layers failed (see above): clips were written, the manifest was not');
  // manifest: real durations; both aspects list the same files, whichever was rendered first
  const J = (k, n, x) => ({ d: `${k}d/${n}.${x}`, m: `${k}m/${n}.${x}` });
  const entry = (c) => ({ ...(c.id ? { id: c.id } : {}), duration: +(test && c.part ? c.part / info.fps : c.dur).toFixed(4), clip: J('', c.name, 'mp4'), first: J('first/', c.name, 'webp'), ...(c.kind === 'section' ? { still: J('still/', c.name, 'webp') } : {}), ...(c === finale ? { last: J('last/', c.name, 'webp') } : {}) });
  const list = test ? clips : info.clips, man = { version: 1, fps: info.fps, placeholder: fake.length > 0, sections: list.filter((c) => c.kind === 'section').map(entry), connectors: list.filter((c) => c.kind === 'connector').map(entry) };
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
  const tot = sizes.reduce((s, q) => s + fs.statSync(q[1]).size, 0), n = sizes.reduce((s, q) => s + q[2], 0);
  console.log(`${dir}: ${sizes.length} ${aspect} clips, ${n} frames, ${(tot / 1048576).toFixed(2)} MB (${((tot * 8 * info.fps) / n / 1e6).toFixed(1)} Mbit/s), crf ${crf}, g ${g}\n${st.draw.toFixed(0)} ms draw + ${st.read.toFixed(0)} ms read-back per frame in each worker; ${st.wall.toFixed(0)} ms per frame overall, ${st.total.toFixed(0)} s`);
}

if (!COMMANDS[cmd]) { console.log(HELP); process.exit(cmd && cmd !== 'help' ? 1 : 0); }
await new Promise((r) => server.listen(0, '127.0.0.1', r)); base = `http://127.0.0.1:${server.address().port}`;
try { await COMMANDS[cmd](); } catch (e) { console.error('error: ' + nice(e)); process.exitCode = 1; }
process.exit(process.exitCode || 0);
