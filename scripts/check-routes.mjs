// Post-build checks (run after `npm run build`): every internal link, asset,
// sitemap URL, /llms.txt URL and redirect target resolves to a built file;
// every page has one <h1>, a correct canonical and valid JSON-LD; every in-page
// #fragment link has its target; the film of the Tano scroll world is whole
// and the page was built from it. Same idea as check:routes on
// translationcore.com, sized for this site. Exits non-zero on any failure.
//
// The placeholder film (scripts/world-placeholders.mjs) FAILS this check, which
// CI runs on every pull request. ALLOW_WORLD_PLACEHOLDER=1 lets it pass. (The
// hosts do not run this check: what keeps the placeholder off the live site is
// the build itself, src/lib/world.ts.)
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://foundationsbt.com';
const LOCALE_COUNT = 18; // src/i18n/config.ts
// The ten sections of the scroll world, in story order (src/data/world.ts).
const STORY_IDS = ['overture', 'church', 'mai', 'table', 'team', 'translate', 'check', 'tea', 'celebrate', 'onward'];
const EPISODES = 7;
const MAX_FILE_BYTES = 25 * 1024 * 1024; // Cloudflare Pages refuses a larger file
const errors = [];
const fail = (msg) => errors.push(msg);

if (!existsSync(DIST)) {
  console.error('dist/ not found: run `npm run build` first.');
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST);

/** Does a root-relative URL path resolve to a built file (the way Cloudflare
 *  Pages serves them: /x/ → x/index.html, /x → x.html or x/index.html)? */
function resolves(path) {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  if (clean === '' ) return true; // pure fragment
  const p = join(DIST, clean);
  if (clean.endsWith('/')) return existsSync(join(p, 'index.html'));
  return existsSync(p) || existsSync(`${p}.html`) || existsSync(join(p, 'index.html'));
}

function internalPath(url) {
  if (url.startsWith(SITE)) return url.slice(SITE.length) || '/';
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  return null;
}

// --- HTML pages ---------------------------------------------------------
const htmlFiles = files.filter((f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  const rel = '/' + relative(DIST, file);
  const html = readFileSync(file, 'utf8');
  const urlPath = rel.endsWith('index.html') ? rel.slice(0, -'index.html'.length) : rel;
  const isNotFound = rel === '/404.html';

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(`${rel}: expected one <h1>, found ${h1s.length}`);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (isNotFound) {
    if (canonical) fail(`${rel}: the 404 must not have a canonical`);
    if (!/<meta name="robots" content="noindex"/.test(html)) fail(`${rel}: the 404 must be noindex`);
  } else {
    if (canonical !== SITE + urlPath) fail(`${rel}: canonical is ${canonical}, expected ${SITE + urlPath}`);
    if (!/<meta name="description" content="[^"]{50,}"/.test(html)) fail(`${rel}: missing or short meta description`);
    if (!/<meta property="og:image" content="https:/.test(html)) fail(`${rel}: missing og:image`);
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    if (!ld) fail(`${rel}: no JSON-LD`);
    else {
      try {
        const graph = JSON.parse(ld)['@graph'];
        const types = graph.map((n) => n['@type']);
        for (const t of ['Organization', 'WebSite', 'WebPage'])
          if (!types.includes(t)) fail(`${rel}: JSON-LD has no ${t}`);
      } catch (e) {
        fail(`${rel}: JSON-LD does not parse (${e.message})`);
      }
    }
  }

  if (!isNotFound) {
    // hreflang: the full reciprocal set (every locale + x-default), each
    // resolving to a built page, and this page among them.
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    if (alternates.length !== LOCALE_COUNT + 1) fail(`${rel}: ${alternates.length} hreflang links, expected ${LOCALE_COUNT + 1}`);
    for (const [, lang, href] of alternates) {
      const p = internalPath(href);
      if (!p || !resolves(p)) fail(`${rel}: hreflang ${lang} → ${href} does not resolve`);
    }
    if (!alternates.some(([, , href]) => href === SITE + urlPath)) fail(`${rel}: not in its own hreflang set`);
    // Open Graph locales must be language_TERRITORY (ogp.me), unlike hreflang.
    for (const [, og] of html.matchAll(/<meta property="og:locale(?::alternate)?" content="([^"]+)"/g)) {
      if (!/^[a-z]{2,3}_[A-Z]{2}$/.test(og)) fail(`${rel}: og:locale "${og}" is not language_TERRITORY`);
    }
    const htmlLang = html.match(/<html lang="([^"]+)"/)?.[1];
    const own = alternates.find(([, , href]) => href === SITE + urlPath)?.[1];
    if (own && htmlLang !== own) fail(`${rel}: <html lang="${htmlLang}"> but hreflang says ${own}`);
  }

  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const path = internalPath(url);
    if (path === null) continue;
    if (/\.html(#|$)/.test(path)) fail(`${rel}: links to a .html URL (${url}); use the trailing-slash URL`);
    if (!resolves(path)) fail(`${rel}: ${attr}="${url}" does not resolve`);
  }
  // Every in-page link (#learn, #explore-the-framework, #story-table …) has
  // its target on the page.
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, frag] of html.matchAll(/\shref="#([^"]+)"/g)) {
    if (!ids.has(frag)) fail(`${rel}: href="#${frag}" has no element with that id`);
  }
}

// The seven episodes of each language, in order, straight from the table the
// page is built from (EPISODES in src/data/world.ts, one language per line).
// A language without its own series links to the English one.
const EPISODE_IDS = {};
{
  const source = readFileSync(new URL('../src/data/world.ts', import.meta.url), 'utf8');
  const table = source.match(/export const EPISODES\b[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? '';
  for (const [, lang, list] of table.matchAll(/^\s*(\w+): \[([^\]]*)\]/gm)) EPISODE_IDS[lang] = [...list.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  if (!EPISODE_IDS.en) fail('src/data/world.ts: could not read the EPISODES table');
  const owner = new Map();
  for (const [lang, ids] of Object.entries(EPISODE_IDS)) {
    if (ids.length !== EPISODES) fail(`src/data/world.ts: EPISODES.${lang} has ${ids.length} videos, expected ${EPISODES}`);
    for (const id of ids) {
      if (owner.has(id)) fail(`src/data/world.ts: EPISODES.${lang} repeats ${id}, already used by ${owner.get(id)}`);
      owner.set(id, lang);
    }
  }
}

// The English home page, for the checks below that compare other files with it.
const home = readFileSync(join(DIST, 'index.html'), 'utf8').replace(/&amp;/g, '&');

// --- no file too large to deploy ----------------------------------------
for (const file of files) {
  const size = statSync(file).size;
  if (size > MAX_FILE_BYTES) fail(`${relative(DIST, file)}: ${(size / 1048576).toFixed(1)} MiB, over the 25 MiB limit for one file`);
}

// --- the scroll world: the film, and the page built from it --------------
const WORLD = join(DIST, 'assets/world');
const hashOf = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
const filmFiles = new Set(); // every path the manifest names
let film = null;
let placeholderFilm = false;
if (!existsSync(join(WORLD, 'manifest.json'))) {
  fail('assets/world/manifest.json is missing: render the film, or run `node scripts/world-placeholders.mjs`');
} else {
  try {
    film = JSON.parse(readFileSync(join(WORLD, 'manifest.json'), 'utf8'));
  } catch (e) {
    fail(`assets/world/manifest.json: invalid JSON (${e.message})`);
  }
}
if (film) {
  const named = (value, where, ext) => {
    for (const v of ['d', 'm']) {
      const path = value?.[v];
      if (typeof path !== 'string' || !path || path.startsWith('/') || path.includes('..')) {
        fail(`world manifest: ${where}.${v} is not a relative file path`);
        continue;
      }
      if (!path.endsWith(ext)) fail(`world manifest: ${where}.${v} (${path}) is not a ${ext} file`);
      const file = join(WORLD, path);
      if (!existsSync(file)) fail(`world manifest: ${where}.${v} names ${path}, which is not in dist/assets/world/`);
      else if (statSync(file).size === 0) fail(`world manifest: ${path} is empty`);
      else filmFiles.add(path);
    }
  };
  if (!(Number(film.fps) > 0)) fail('world manifest: fps is not a positive number');
  const sections = Array.isArray(film.sections) ? film.sections : [];
  const connectors = Array.isArray(film.connectors) ? film.connectors : [];
  const ids = sections.map((s) => s?.id);
  if (ids.join() !== STORY_IDS.join()) fail(`world manifest: sections are [${ids}], expected the ten storyboard ids [${STORY_IDS}]`);
  if (connectors.length !== STORY_IDS.length - 1) fail(`world manifest: ${connectors.length} connectors, expected ${STORY_IDS.length - 1}`);
  sections.forEach((s, i) => {
    const where = `sections[${i}] (${s?.id})`;
    if (!(Number(s?.duration) > 0)) fail(`world manifest: ${where} has no duration`);
    named(s?.clip, `${where}.clip`, '.mp4');
    named(s?.first, `${where}.first`, '.webp');
    named(s?.still, `${where}.still`, '.webp');
    // Only the last section has the film's very last frame, and only if the
    // renderer wrote one.
    if (s?.last !== undefined) named(s.last, `${where}.last`, '.webp');
  });
  connectors.forEach((c, i) => {
    const where = `connectors[${i}]`;
    if (!(Number(c?.duration) > 0)) fail(`world manifest: ${where} has no duration`);
    named(c?.clip, `${where}.clip`, '.mp4');
    named(c?.first, `${where}.first`, '.webp');
  });
  // Everything in the directory is deployed, so a file left over from an
  // earlier render is dead weight that nobody would notice.
  for (const file of files.filter((f) => f.startsWith(WORLD + '/'))) {
    const path = relative(WORLD, file);
    if (path !== 'manifest.json' && !filmFiles.has(path)) fail(`assets/world/${path} is not named by the manifest: delete it from public/assets/world/`);
  }
  placeholderFilm = film.placeholder === true;
  if (placeholderFilm && process.env.ALLOW_WORLD_PLACEHOLDER !== '1') {
    fail('world manifest: "placeholder": true — these are the test pictures of scripts/world-placeholders.mjs, not the film. Put the rendered film in public/assets/world/ (or set ALLOW_WORLD_PLACEHOLDER=1 to check everything else).');
  }
}

// Every locale's home page carries the world, built from this film.
const homePages = htmlFiles.filter((f) => f.endsWith('index.html'));
if (homePages.length !== LOCALE_COUNT) fail(`${homePages.length} home pages, expected ${LOCALE_COUNT}`);
for (const file of homePages) {
  const rel = '/' + relative(DIST, file);
  const html = readFileSync(file, 'utf8').replace(/&amp;/g, '&');
  if (!/<main[^>]*>\s*(<script>[^<]*<\/script>\s*)?<div class="world"[^>]*\sdata-world[\s>]/.test(html)) {
    fail(`${rel}: the scroll world is not the first block in <main>`);
    continue;
  }
  const order = [...html.matchAll(/<article class="world-section[^"]*" id="story-([a-z]+)" data-section="([a-z]+)"/g)];
  if (order.map((m) => m[1]).join() !== STORY_IDS.join() || order.some((m) => m[1] !== m[2])) {
    fail(`${rel}: story sections are [${order.map((m) => m[1])}], expected [${STORY_IDS}]`);
  }
  const rail = [...html.matchAll(/class="world-rail__dot[^"]*" href="#story-([a-z]+)"/g)].map((m) => m[1]);
  if (rail.join() !== STORY_IDS.join()) fail(`${rel}: the route rail has [${rail}], expected one link per section`);
  if (!/<nav class="world-rail"[^>]*\saria-label="[^"]+"/.test(html)) fail(`${rel}: the route rail has no accessible name`);
  const skip = html.match(/<a class="world-skip" href="#([^"]+)"/)?.[1];
  if (!skip) fail(`${rel}: no "Skip the story" link`);
  for (const id of ['learn', 'explore-the-framework']) if (!html.includes(` id="${id}"`)) fail(`${rel}: #${id} is gone`);
  const watch = [...html.matchAll(/<a class="world-watch" href="([^"]+)"([^>]*)>/g)];
  if (watch.length !== EPISODES) fail(`${rel}: ${watch.length} "Watch this episode" links, expected ${EPISODES}`);
  const lang = rel === '/index.html' ? 'en' : rel.split('/')[1];
  const wanted = EPISODE_IDS[lang] ?? EPISODE_IDS.en ?? [];
  const linked = watch.map((m) => m[1].split('v=')[1]);
  if (linked.join() !== wanted.join()) fail(`${rel}: the episode links are [${linked}], expected [${wanted}] in that order (src/data/world.ts, ${EPISODE_IDS[lang] ? lang : 'en'})`);
  for (const [, href, rest] of watch) {
    if (!/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(href)) fail(`${rel}: episode link ${href} is not a YouTube watch URL`);
    if (!/target="_blank"/.test(rest) || !/rel="noopener"/.test(rest)) fail(`${rel}: episode link ${href} must open in a new tab with rel="noopener"`);
  }
  // Every film URL on the page is a file of this film, under its current hash.
  const used = new Set();
  for (const [, path, v] of html.matchAll(/\/assets\/world\/([\w./-]+)\?v=([0-9a-f]+)/g)) {
    used.add(path);
    const f = join(WORLD, path);
    if (!existsSync(f)) fail(`${rel}: /assets/world/${path} is not in dist/`);
    else if (v !== hashOf(f)) fail(`${rel}: /assets/world/${path}?v=${v} is stale (the file's hash is ${hashOf(f)}): rebuild`);
    else if (film && !filmFiles.has(path)) fail(`${rel}: /assets/world/${path} is not named by the manifest`);
  }
  if (/\/assets\/world\/[\w./-]+\.(mp4|webp)(?!\?v=)/.test(html)) fail(`${rel}: a film URL has no ?v= content hash`);
  for (const path of filmFiles) if (!used.has(path)) fail(`${rel}: the page does not use ${path}, which the manifest names`);
  // Only the first frame is preloaded, once per orientation.
  const preloads = [...html.matchAll(/<link rel="preload" as="image" href="\/assets\/world\/([\w./-]+)\?v=[0-9a-f]+" media="\(orientation: (landscape|portrait)\)"/g)];
  const first = film?.sections?.[0]?.first;
  if (preloads.length !== 2 || !first || preloads.find((m) => m[2] === 'landscape')?.[1] !== first.d || preloads.find((m) => m[2] === 'portrait')?.[1] !== first.m) {
    fail(`${rel}: expected two preloads, the first section's first frame for each orientation`);
  }
  if (/<video[\s>]/.test(html.slice(html.indexOf('data-world'), html.indexOf('class="world-data"')))) fail(`${rel}: the world must not ship a <video> in its HTML (world.js creates them)`);
  // JSON-LD: the story is part of the page.
  try {
    const page = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'WebPage');
    const parts = (page.hasPart || []).map((n) => String(n.url || '').split('#')[1]);
    if (parts.join() !== STORY_IDS.map((id) => `story-${id}`).join()) fail(`${rel}: JSON-LD WebPage.hasPart is [${parts}], expected the ten story sections`);
  } catch {
    /* reported above */
  }
}

// The machine-readable files tell the same story as the English page.
{
  const summary = JSON.parse(readFileSync(join(DIST, 'ai/summary.json'), 'utf8'));
  const told = summary.story?.sections ?? [];
  if (told.map((s) => s.id).join() !== STORY_IDS.join()) fail(`ai/summary.json: story.sections are [${told.map((s) => s.id)}], expected [${STORY_IDS}]`);
  if (told.filter((s) => s.video).length !== EPISODES) fail(`ai/summary.json: ${told.filter((s) => s.video).length} story sections have a video, expected ${EPISODES}`);
  const md = readFileSync(join(DIST, 'index.md'), 'utf8');
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  for (const s of told) {
    if (!home.includes(` id="${String(s.url).split('#')[1]}"`)) fail(`ai/summary.json: ${s.url} is not a section of the page`);
    if (s.video && !home.includes(`href="${s.video}"`)) fail(`ai/summary.json: ${s.video} is not linked from the page (src/data/world.ts EPISODES)`);
    if (s.video && !md.includes(`(${s.video})`)) fail(`index.md: ${s.video} is missing`);
    if (s.video && !llms.includes(`(${s.video})`)) fail(`llms.txt: ${s.video} is missing`);
    const image = internalPath(String(s.image || ''));
    if (!image || !resolves(image)) fail(`ai/summary.json: ${s.image} does not resolve`);
    if (!md.includes(s.description)) fail(`index.md: the text of story section "${s.id}" is missing or differs from ai/summary.json`);
  }
  const headers = readFileSync(join(DIST, '_headers'), 'utf8');
  if (!/^\/assets\/world\/\*\n(?:  .*\n)*?  Cache-Control: .*immutable/m.test(headers)) fail('_headers: no immutable Cache-Control rule for /assets/world/*');
}

// --- outbound links: site.ts (llms.txt, summary.json) matches the page ---
for (const r of JSON.parse(readFileSync(join(DIST, 'ai/summary.json'), 'utf8')).resources) {
  if (!home.includes(`href="${r.url}"`)) fail(`ai/summary.json: ${r.url} is not linked from the page (src/data/site.ts LEARN_URLS)`);
}

// --- sitemaps, llms.txt, ai files --------------------------------------
const index = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8');
for (const [, loc] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = internalPath(loc);
  if (!path || !existsSync(join(DIST, path))) fail(`sitemap-index.xml: ${loc} was not built`);
  else
    for (const [, u] of readFileSync(join(DIST, path), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const up = internalPath(u);
      if (!up || !resolves(up)) fail(`${path}: ${u} does not resolve`);
    }
}
for (const name of ['llms.txt', 'llms-full.txt', 'index.md']) {
  const text = readFileSync(join(DIST, name), 'utf8');
  for (const [, u] of text.matchAll(/\((https:\/\/foundationsbt\.com[^)\s]*)\)/g)) {
    if (!resolves(internalPath(u))) fail(`${name}: ${u} does not resolve`);
  }
  if (/<[a-z][^>]*>/i.test(text)) fail(`${name}: contains a raw HTML tag`);
  if (/&[a-z]+;/i.test(text)) fail(`${name}: contains an undecoded HTML entity`);
}
for (const name of ['ai/summary.json']) {
  try {
    JSON.parse(readFileSync(join(DIST, name), 'utf8'));
  } catch (e) {
    fail(`${name}: invalid JSON (${e.message})`);
  }
}
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) fail('robots.txt: no Sitemap line for the index');
if (/^\s*Disallow\s*:\s*\/\s*$/m.test(robots)) fail('robots.txt: has a Disallow: / rule');
if (!existsSync(join(DIST, '.well-known/ai.txt'))) fail('.well-known/ai.txt was not copied to dist/');

// --- redirects: every target is built, none chains ----------------------
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8')
  .split('\n')
  .filter((l) => l.trim() && !l.trim().startsWith('#'))
  .map((l) => l.trim().split(/\s+/));
const sources = new Set(redirects.map(([from]) => from));
for (const [from, to] of redirects) {
  // A :splat target resolves when its fixed prefix does (/pt/:splat → /pt/).
  const target = to.replace(/:splat$/, '');
  if (!resolves(target)) fail(`_redirects: ${from} → ${to}, which was not built`);
  if (sources.has(to)) fail(`_redirects: ${from} → ${to} chains into another redirect`);
}

if (errors.length) {
  console.error(`check:routes found ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
if (placeholderFilm) console.warn('check:routes: WARNING — the scroll world is the PLACEHOLDER film (allowed by ALLOW_WORLD_PLACEHOLDER=1). Do not deploy this build.');
console.log(`check:routes: OK (${htmlFiles.length} pages, sitemaps, llms files, ai files, ${redirects.length} redirects, the scroll world: ${STORY_IDS.length} sections, ${STORY_IDS.length - 1} connectors, ${filmFiles.size} film files)`);
