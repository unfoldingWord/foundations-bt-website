// Placeholder film for the Tano scroll world (src/components/World.astro).
//
//   node scripts/world-placeholders.mjs
//
// Writes public/assets/world/ exactly as the real render pipeline does (the
// contract is in README → "The Tano scroll world"): ten section clips and nine
// connector clips, each in 16:9 (d/, 1920x1080, -g 8) and 9:16 (m/, 720x1280,
// -g 4), H.264 yuv420p +faststart without audio, the first frame of every clip
// and a hero frame of every section as WebP, and manifest.json. The manifest
// is marked "placeholder": true, and check:routes refuses to pass with it
// unless ALLOW_WORLD_PLACEHOLDER=1 is set, so these can never ship by accident.
//
// The pictures are not art. They exist to test the page: scrolling hills so
// scrubbing is visible, a sky that goes from morning to deep night so the
// words are tested over light and dark pictures, and a burned-in label such as
// "s03 table / 16:9 f=0123" so a screenshot proves which clip and frame is
// showing. The frame number counts through the whole chain (s00, c01, s01, …),
// so the last frame of a clip and the first frame of the next are consecutive.
//
// Needs ffmpeg (libx264, libwebp, drawtext) on PATH.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public/assets/world');
const FPS = 24;

// Story order. Durations in seconds; a real section is longer.
const SECTIONS = [
  ['overture', 5], ['church', 4], ['mai', 4], ['table', 4], ['team', 4],
  ['translate', 4], ['check', 4], ['tea', 4], ['celebrate', 4], ['onward', 5],
];
const CONNECTOR_SECONDS = 2.5;

// One palette per section: sky top, sky bottom, far hills, near hills. The
// day runs from morning (0-2) through midday (3-5), afternoon (6) and golden
// hour (7) to night (8) and deep night (9), as in the storyboard. A section
// holds its palette; a connector blends from one to the next.
const PALETTES = [
  ['#8ecbf0', '#fdebd0', '#9ccfa8', '#62a87a'],
  ['#86c5ee', '#fbe7c6', '#98cba0', '#5ea374'],
  ['#6fb8ea', '#f4ecd2', '#8fc79a', '#57a06e'],
  ['#e9d2a6', '#f6e7c8', '#d9b98a', '#b98f5e'],
  ['#58aee8', '#dff1f4', '#86c58d', '#4f9d63'],
  ['#5aa9df', '#e6f0dc', '#7dbb86', '#3f8f66'],
  ['#6aa7d6', '#f3e3c0', '#8fb98a', '#4d8d6a'],
  ['#f2b36a', '#fbe2a8', '#c79a52', '#7f8a3e'],
  ['#1b2a4e', '#3a2f55', '#1f3550', '#12233a'],
  ['#0a1430', '#14284a', '#0f2740', '#081a2c'],
].map((p) => p.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))));

const VARIANTS = {
  d: { w: 1920, h: 1080, lw: 320, lh: 180, gop: 8, ratio: '16:9', far: 0.6, near: 0.78, x: 0.64, y1: 0.33, y2: 0.45, f1: 92, f2: 118 },
  m: { w: 720, h: 1280, lw: 180, lh: 320, gop: 4, ratio: '9:16', far: 0.4, near: 0.52, x: 0.5, y1: 0.17, y2: 0.24, f1: 62, f2: 76 },
};

function need(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.error || r.status !== 0) {
    console.error(`${cmd} is required on PATH (${r.error?.message || r.stderr?.slice(0, 200)})`);
    process.exit(1);
  }
  return r.stdout;
}
need('ffmpeg', ['-version']);

// A bold sans for the label: any will do. drawtext falls back to fontconfig's
// default when fc-match is not there.
const fc = spawnSync('fc-match', ['-f', '%{file}', 'DejaVu Sans:bold'], { encoding: 'utf8' });
const FONT = process.env.WORLD_FONT || (fc.status === 0 && existsSync(fc.stdout.trim()) ? fc.stdout.trim() : '');
const fontOpt = FONT ? `fontfile=${FONT.replace(/([:\\'])/g, '\\$1')}` : 'font=Sans';

// The chain: s00, c01, s01, c02, … c09, s09, with each clip's first frame
// number in the whole flight.
const chain = [];
let frame = 0;
SECTIONS.forEach(([id, seconds], i) => {
  if (i > 0) {
    const frames = Math.round(CONNECTOR_SECONDS * FPS);
    chain.push({ kind: 'connector', name: `c${String(i).padStart(2, '0')}`, label: `c${String(i).padStart(2, '0')} to ${id}`, frames, start: frame, from: PALETTES[i - 1], to: PALETTES[i] });
    frame += frames;
  }
  const frames = Math.round(seconds * FPS);
  // The hero frame: where the words are fully shown. The overture greets on
  // landing (its first frame); every other section peaks at its middle.
  chain.push({ kind: 'section', id, name: `s${String(i).padStart(2, '0')}`, label: `s${String(i).padStart(2, '0')} ${id}`, frames, start: frame, from: PALETTES[i], to: PALETTES[i], hero: i === 0 ? 0 : Math.floor(frames / 2) });
  frame += frames;
});
const TOTAL = frame;

/** One colour channel as a geq expression: sky gradient, then far hills and
 *  near hills (with posts) that scroll with the global frame number, so the
 *  picture is continuous from clip to clip. */
function channel(clip, v, c) {
  const G = `(N+${clip.start})`;
  const k = `(N/${Math.max(clip.frames - 1, 1)})`;
  const col = (slot) => {
    const a = clip.from[slot][c], b = clip.to[slot][c];
    return a === b ? `${a}` : `(${a}+(${b - a})*${k})`;
  };
  const sky = `(${col(0)}+(${col(1)}-${col(0)})*Y/H)`;
  const farY = `H*(${v.far}+0.07*sin(2*PI*(X/W*1.3+${G}/600))+0.03*sin(2*PI*(X/W*3.1+${G}/270)))`;
  const nearY = `H*(${v.near}+0.06*sin(2*PI*(X/W*2.1+${G}/220)))`;
  const post = `lt(mod(X+${G}*${(v.lw / 320).toFixed(3)},${Math.round(v.lw / 8)}),${Math.max(2, Math.round(v.lw / 110))})`;
  return `if(gt(Y,${nearY}),${col(3)}*(1-0.25*${post}),if(gt(Y,${farY}),${col(2)},${sky}))`;
}

const tmp = mkdtempSync(join(tmpdir(), 'world-ph-'));
function run(args) {
  return new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'ignore', 'pipe'] });
    let errText = '';
    p.stderr.on('data', (d) => (errText += d));
    p.on('error', reject);
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg ${args.join(' ').slice(0, 160)}…\n${errText}`))));
  });
}
const out = (rel) => {
  const p = join(OUT, rel);
  mkdirSync(dirname(p), { recursive: true });
  return p;
};
const esc = (p) => p.replace(/([:\\'])/g, '\\$1');

async function render(clip, key) {
  const v = VARIANTS[key];
  // drawtext reads its text from files: no filtergraph escaping to get wrong.
  const t1 = join(tmp, `${key}-${clip.name}-1.txt`);
  const t2 = join(tmp, `${key}-${clip.name}-2.txt`);
  writeFileSync(t1, clip.label);
  writeFileSync(t2, `${v.ratio} f=%{eif:n+${clip.start}:d:4}`);
  const text = (file, y, size) =>
    `drawtext=${fontOpt}:textfile=${esc(file)}:fontsize=${size}:fontcolor=white:borderw=${Math.round(size / 14)}:bordercolor=black@0.85:x=w*${v.x}-text_w/2:y=h*${y}-text_h/2`;
  const graph = [
    `color=c=black:s=${v.lw}x${v.lh}:r=${FPS}:d=${clip.frames / FPS}`,
    'format=gbrp',
    `geq=r='${channel(clip, v, 0)}':g='${channel(clip, v, 1)}':b='${channel(clip, v, 2)}'`,
    `scale=${v.w}:${v.h}:flags=bicubic`,
    text(t1, v.y1, v.f1),
    text(t2, v.y2, v.f2),
    'format=yuv420p',
  ].join(',');
  const mp4 = out(`${key}/${clip.name}.mp4`);
  await run([
    '-f', 'lavfi', '-i', graph, '-frames:v', String(clip.frames), '-an',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-pix_fmt', 'yuv420p',
    '-g', String(v.gop), '-keyint_min', String(v.gop), '-sc_threshold', '0',
    '-movflags', '+faststart', mp4,
  ]);
  const webp = (n, rel) => run(['-i', mp4, '-vf', `select=eq(n\\,${n})`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', out(rel)]);
  await webp(0, `first/${key}/${clip.name}.webp`);
  if (clip.kind === 'section') await webp(clip.hero, `still/${key}/${clip.name}.webp`);
}

rmSync(OUT, { recursive: true, force: true });
const jobs = chain.flatMap((clip) => Object.keys(VARIANTS).map((key) => () => render(clip, key)));
let next = 0;
let done = 0;
async function worker() {
  while (next < jobs.length) {
    await jobs[next++]();
    process.stdout.write(`\r  rendered ${++done}/${jobs.length} clips`);
  }
}
try {
  await Promise.all(Array.from({ length: 4 }, worker));
} catch (e) {
  console.error(`\n${e.message}`);
  process.exit(1);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

const both = (dir, name, ext) => ({ d: `${dir}d/${name}.${ext}`, m: `${dir}m/${name}.${ext}` });
const entry = (clip) => ({
  ...(clip.kind === 'section' ? { id: clip.id } : {}),
  duration: clip.frames / FPS,
  clip: both('', clip.name, 'mp4'),
  first: both('first/', clip.name, 'webp'),
  ...(clip.kind === 'section' ? { still: both('still/', clip.name, 'webp') } : {}),
});
const manifest = {
  version: 1,
  fps: FPS,
  placeholder: true,
  sections: chain.filter((c) => c.kind === 'section').map(entry),
  connectors: chain.filter((c) => c.kind === 'connector').map(entry),
};
writeFileSync(out('manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`\nPlaceholder film written to public/assets/world/ (${chain.length} clips x 2 formats, ${TOTAL} frames each way).`);
