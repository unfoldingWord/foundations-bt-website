// QA for the Tano scroll world, in a real (headless) Chromium. A local tool,
// not part of CI. It builds nothing: give it the URL of a running preview.
//
//   npm run build && npm run preview          # in one terminal
//   node scripts/world-qa.mjs http://localhost:4321 [--out=world-qa]
//
// It checks behaviour and writes screenshots to --out (default ./world-qa,
// which is gitignored). With the placeholder film (scripts/world-placeholders.mjs)
// every picture carries a label such as "s03 table / 16:9 f=0540", and this
// script prints the label each screenshot should show, so a look at the
// screenshots proves which clip and frame the page is on.
//
// Needs Playwright with its Chromium (`npm i -D playwright` or a global
// install on NODE_PATH; the script does not install a browser).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright is not installed (npm i -D playwright, or put a global install on NODE_PATH).');
  process.exit(2);
}

const args = process.argv.slice(2);
const BASE = (args.find((a) => /^https?:/.test(a)) || 'http://localhost:4321').replace(/\/$/, '');
const OUT = resolve(args.find((a) => a.startsWith('--out='))?.slice(6) || 'world-qa');
mkdirSync(OUT, { recursive: true });

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: !!ok });
  console.log(`${ok ? '  ok  ' : '  FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
}
const note = (msg) => console.log(`        ${msg}`);
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const HEADER = 64; // the sticky site header: anchors land just below it

// ---- the film, from the manifest the page was built with ----
const manifest = await (await fetch(`${BASE}/assets/world/manifest.json`)).json();
const FPS = manifest.fps;
const chain = [];
let frames = 0;
manifest.sections.forEach((s, i) => {
  if (i > 0) {
    const c = manifest.connectors[i - 1];
    const n = Math.round(c.duration * FPS);
    chain.push({ kind: 'connector', index: i - 1, name: `c${String(i).padStart(2, '0')}`, id: `to ${s.id}`, frames: n, start: frames });
    frames += n;
  }
  const n = Math.round(s.duration * FPS);
  chain.push({ kind: 'section', index: i, name: `s${String(i).padStart(2, '0')}`, id: s.id, frames: n, start: frames });
  frames += n;
});
const clipOf = (seg) => chain.find((c) => c.kind === seg.kind && c.index === seg.index);
/** The label the placeholder film burns in for a segment's current frame. */
function label(seg, ratio) {
  const c = clipOf(seg);
  const f = c.start + Math.min(c.frames - 1, Math.floor(seg.video.currentTime * FPS + 1e-4));
  return `${c.name} ${c.id} / ${ratio} f=${String(f).padStart(4, '0')}`;
}
const globalFrame = (seg) => clipOf(seg).start + Math.min(clipOf(seg).frames - 1, Math.floor(seg.video.currentTime * FPS + 1e-4));

// ---- page helpers ----
const state = (page) => page.evaluate(() => document.querySelector('[data-world]').worldState());
const hydrated = (page) => page.waitForFunction(() => document.querySelector('[data-world].is-live'), null, { timeout: 15000 });
/** Scroll so the world is `y` pixels into its flight. */
const flyTo = (page, y) =>
  page.evaluate((yy) => {
    const root = document.querySelector('[data-world]');
    const st = root.worldState();
    window.scrollTo(0, Math.round(window.scrollY + root.getBoundingClientRect().top - st.stageTop + yy));
  }, y);
/** Wait until every clip that is on screen has caught up with the scroll. */
async function settle(page) {
  // let the engine read the new scroll position first
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30)))));
  await page
    .waitForFunction(
      () => {
        const st = document.querySelector('[data-world]').worldState();
        if (st.mode !== 'film') return st.segments.filter((s) => s.shown).every((s) => s.posterReady);
        return st.segments
          .filter((s) => s.shown)
          .every((s) => {
            if (s.state === 'failed') return s.posterReady;
            if (s.state !== 'ready' || !s.video || s.video.seeking || s.video.readyState < 2 || !s.painted) return false;
            const want = Math.min(s.target * s.video.duration, s.video.duration - 0.5 / st.fps);
            return Math.abs(s.video.currentTime - want) < 0.03;
          });
      },
      null,
      { timeout: 15000, polling: 100 }
    )
    .catch(() => {});
  await page.waitForTimeout(250);
  return state(page);
}
const shot = (page, name, opts = {}) => page.screenshot({ path: join(OUT, `${name}.png`), ...opts });
const sectionSeg = (st, id) => st.segments.find((s) => s.kind === 'section' && s.id === id);
const linger = (st, id) => {
  const s = sectionSeg(st, id);
  return s.index === 0 ? 0 : s.start + (s.end - s.start) * 0.5;
};
const shownSegs = (st) => st.segments.filter((s) => s.shown);

/** Console errors, page errors and failed requests of a page. A fetch the
 *  engine aborted itself (a clip that scrolled out of range) is not a failure. */
function watch(page) {
  const log = { errors: [], requests: [] };
  page.on('console', (m) => { if (m.type() === 'error') log.errors.push(m.text().slice(0, 300)); });
  page.on('pageerror', (e) => log.errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => { if (!/ERR_ABORTED/.test(r.failure()?.errorText || '')) log.errors.push(`request failed: ${r.url()} ${r.failure()?.errorText}`); });
  page.on('response', (r) => { if (r.status() >= 400) log.errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  page.on('request', (r) => log.requests.push(new URL(r.url()).pathname));
  return log;
}
const clips = (log) => log.requests.filter((p) => p.endsWith('.mp4'));

const browser = await chromium.launch();
const allErrors = [];
const done = (name, log) => allErrors.push(...log.errors.map((e) => `[${name}] ${e}`));

// =====================================================================
console.log(`\nDesktop 1280x720 — ${BASE}/`);
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  check('hydrated as the 16:9 film', st.mode === 'film' && st.variant === 'd', `mode=${st.mode} variant=${st.variant}`);
  check('scroll track = sum of the pacing weights', near(st.track / st.unit, 19.4, 0.01) && near(st.unit, 720, 1), `${(st.track / st.unit).toFixed(2)} viewport-heights of ${st.unit}px`);
  const landing = await page.evaluate(() => {
    const r = (sel) => document.querySelector(sel).getBoundingClientRect();
    const h1 = r('h1'), card = r('.world-section.is-active .world-card'), stage = r('.world-stage'), header = r('body > nav');
    return { h1Top: h1.top, cardTop: card.top, cardBottom: card.bottom, stageTop: stage.top, stageBottom: stage.bottom, headerBottom: header.bottom, vw: innerWidth, vh: innerHeight, overflowX: document.documentElement.scrollWidth - innerWidth, h1s: document.querySelectorAll('h1').length };
  });
  check('stage starts under the site header and fills the rest of the viewport', near(landing.stageTop, landing.headerBottom, 1) && near(landing.stageBottom, landing.vh, 1), `stage ${landing.stageTop}..${landing.stageBottom}, header ends ${landing.headerBottom}`);
  check('the h1 card is inside the stage on landing', landing.cardTop >= landing.stageTop && landing.cardBottom <= landing.stageBottom && landing.h1s === 1, `card ${Math.round(landing.cardTop)}..${Math.round(landing.cardBottom)}`);
  check('no sideways scroll', landing.overflowX <= 0, `overflow ${landing.overflowX}px`);
  const first = sectionSeg(st, 'overture');
  check('first clip is a seekable Blob', first.video && first.video.blob && near(first.video.seekableEnd, first.video.duration, 0.05), first.video ? `seekable.end=${first.video.seekableEnd} duration=${first.video.duration}` : 'no video');
  check('only the first clips were fetched on landing', clips(log).length <= 3 && clips(log).every((p) => p.includes('/d/')), clips(log).join(', '));
  check('no hero stills fetched while the film plays', !log.requests.some((p) => p.includes('/still/')));
  note(`landing should show: ${label(first, '16:9')}`);
  await shot(page, 'desktop-00-landing');

  // currentTime follows scroll through one section
  const table = sectionSeg(st, 'table');
  const times = [];
  for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
    await flyTo(page, table.start + (table.end - table.start) * f);
    st = await settle(page);
    times.push(sectionSeg(st, 'table').video?.currentTime ?? -1);
  }
  check('currentTime follows scroll (5 points through "table")', times.every((t, i) => t >= 0 && (i === 0 || t > times[i - 1])), times.map((t) => t.toFixed(2)).join(' < '));

  // every section at its linger point, and two connectors
  for (const s of manifest.sections) {
    await flyTo(page, linger(st, s.id));
    st = await settle(page);
    const seg = sectionSeg(st, s.id);
    const ok = seg.shown && seg.video && near(seg.video.seekableEnd, seg.video.duration, 0.05) && seg.words >= 0.99 && st.active === s.id;
    check(`section "${s.id}" at its linger point`, ok, seg.video ? `${label(seg, '16:9')}, words ${seg.words}` : `state ${seg.state}`);
    await shot(page, `desktop-${String(seg.index).padStart(2, '0')}-${s.id}`);
  }
  for (const k of [0, 7]) {
    const c = st.segments.filter((s) => s.kind === 'connector')[k];
    await flyTo(page, (c.start + c.end) / 2);
    st = await settle(page);
    const seg = st.segments.filter((s) => s.kind === 'connector')[k];
    check(`connector ${k + 1} mid-way: film only, no words`, seg.shown && seg.video && st.segments.every((s) => !(s.words > 0.01)), seg.video ? label(seg, '16:9') : seg.state);
    await shot(page, `desktop-connector-${k + 1}`);
  }

  // the seam between two clips: consecutive frames
  {
    const a = sectionSeg(st, 'mai');
    const crossfade = await page.evaluate(() => document.querySelector('[data-world]').getAttribute('data-crossfade'));
    await page.evaluate(() => { document.querySelector('[data-world]').setAttribute('data-crossfade', '0'); window.dispatchEvent(new Event('resize')); });
    await flyTo(page, a.end - 2);
    st = await settle(page);
    const before = shownSegs(st);
    const fa = before.length === 1 && before[0].video ? globalFrame(before[0]) : -1;
    note(`just before the seam should show: ${before[0]?.video ? label(before[0], '16:9') : '?'}`);
    await shot(page, 'desktop-seam-a-before');
    await flyTo(page, a.end + 2);
    st = await settle(page);
    const after = shownSegs(st);
    const fb = after.length === 1 && after[0].video ? globalFrame(after[0]) : -1;
    note(`just after the seam should show:  ${after[0]?.video ? label(after[0], '16:9') : '?'}`);
    await shot(page, 'desktop-seam-b-after');
    check('seam mai → connector: last frame, then the next frame', before[0]?.id === 'mai' && after[0]?.kind === 'connector' && fb === fa + 1, `f=${fa} then f=${fb}`);
    // As published: a cut, or as good as one. A dissolve shows everything
    // twice, because the clip under it is still moving.
    await page.evaluate((c) => { document.querySelector('[data-world]').setAttribute('data-crossfade', c); window.dispatchEvent(new Event('resize')); }, crossfade);
    await flyTo(page, a.end - st.unit * 0.02);
    st = await settle(page);
    const last = shownSegs(st);
    check('seam: no double exposure, one clip on stage until the cut', last.length === 1 && last[0].id === 'mai' && st.fade <= 0.005 * st.unit, `${last.map((s) => `${s.kind}${s.index}@${s.opacity}`).join(' + ')}; dissolve ${st.fade.toFixed(1)}px`);
  }

  // rail
  await flyTo(page, 0);
  await settle(page);
  await page.locator('.world-rail a[href="#story-church"]').click();
  await page.waitForTimeout(1200);
  st = await settle(page);
  check('rail: a near section scrolls to its linger point', near(st.y, linger(st, 'church'), 3) && st.active === 'church' && (await page.evaluate(() => location.hash)) === '#story-church', `y=${Math.round(st.y)} want ${Math.round(linger(st, 'church'))}`);
  await page.locator('.world-rail a[href="#story-tea"]').click();
  await page.waitForTimeout(400);
  st = await settle(page);
  const current = await page.evaluate(() => [...document.querySelectorAll('.world-rail a[aria-current]')].map((a) => a.getAttribute('href')));
  check('rail: a far section jumps to its linger point', near(st.y, linger(st, 'tea'), 3) && st.active === 'tea' && current.join() === '#story-tea', `y=${Math.round(st.y)} want ${Math.round(linger(st, 'tea'))}, aria-current=${current}`);
  const rail = await page.evaluate(() => {
    const nav = document.querySelector('.world-rail');
    return { label: nav.getAttribute('aria-label'), links: nav.querySelectorAll('a').length, names: [...nav.querySelectorAll('a')].map((a) => a.textContent.trim()) };
  });
  check('rail is a named <nav> with one link per section', rail.label === 'The Tano Story' && rail.links === 10 && rail.names.every(Boolean), `"${rail.label}", ${rail.links} links`);
  await shot(page, 'desktop-rail-tea');

  // no label stands on the picture unless it is asked for
  await page.mouse.move(400, 300);
  await page.waitForTimeout(400);
  const labels = () => page.evaluate(() => [...document.querySelectorAll('.world-rail__label')].filter((l) => +getComputedStyle(l).opacity > 0.01).length);
  const idle = await labels();
  await page.locator('.world-rail a[href="#story-tea"]').hover();
  await page.waitForTimeout(400);
  check('rail: labels show on hover only', idle === 0 && (await labels()) === 1, `${idle} standing, ${await labels()} on hover`);
  await page.mouse.move(400, 300);

  // far clips are released
  await flyTo(page, st.track);
  st = await settle(page);
  const loaded = st.segments.filter((s) => s.video).length;
  check('far clips are released', sectionSeg(st, 'overture').state === 'idle' && loaded <= 12, `${loaded} of ${st.segments.length} clips held at the end`);

  if (manifest.sections.at(-1).last) {
    // the last clip not there yet: the film's last frame stands in for it
    const p2 = await ctx.newPage();
    await p2.route('**/assets/world/d/s09.mp4*', (r) => r.abort());
    await p2.goto(`${BASE}/`, { waitUntil: 'load' });
    await hydrated(p2);
    await flyTo(p2, st.track);
    await p2.waitForTimeout(1500);
    const e = sectionSeg(await state(p2), 'onward');
    check('the end of the film shows its last frame while the clip is not there', /\/last\/d\/s09\.webp/.test(e.poster) && e.posterReady && e.shown, e.poster.replace(/^.*\/assets/, '/assets'));
    await shot(p2, 'desktop-end-without-clip');
    await p2.close();
  }

  // hand-off into the page
  await shot(page, 'desktop-handoff-0-end');
  const stageH = st.stageHeight;
  await page.evaluate((d) => window.scrollBy(0, d), Math.round(stageH * 0.5));
  await page.waitForTimeout(400);
  const hand = await page.evaluate(() => {
    const world = document.querySelector('[data-world]').getBoundingClientRect();
    const stage = document.querySelector('.world-stage').getBoundingClientRect();
    const next = document.querySelector('#the-framework').getBoundingClientRect();
    const wheel = document.querySelector('#hero-wheel').getBoundingClientRect();
    return { worldBottom: world.bottom, stageBottom: stage.bottom, stageTop: stage.top, nextTop: next.top, wheelTop: wheel.top, vh: innerHeight };
  });
  check('hand-off: the stage scrolls away and the next section follows it with no gap', near(hand.stageBottom, hand.nextTop, 1) && near(hand.worldBottom, hand.nextTop, 1) && hand.stageTop < 64 - stageH * 0.4 && hand.wheelTop < hand.vh, `stage bottom ${Math.round(hand.stageBottom)}, next top ${Math.round(hand.nextTop)}, wheel top ${Math.round(hand.wheelTop)}`);
  await shot(page, 'desktop-handoff-1-half');
  await page.evaluate((d) => window.scrollBy(0, d), Math.round(stageH * 0.6));
  await page.waitForTimeout(400);
  await shot(page, 'desktop-handoff-2-after');

  // the skip link and the hero buttons
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  await page.locator('.world-skip').click();
  await page.waitForTimeout(400);
  const skipTop = await page.evaluate(() => document.querySelector('#the-framework').getBoundingClientRect().top);
  check('"Skip the story" lands on the first block after the world', near(skipTop, HEADER, 2) && (await page.evaluate(() => location.hash)) === '#the-framework', `top=${Math.round(skipTop)}`);
  await shot(page, 'desktop-after-skip');
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  await page.locator('.world-section.is-active .world-cta a[href="#learn"]').click();
  await page.waitForTimeout(400);
  const learnTop = await page.evaluate(() => document.querySelector('#learn').getBoundingClientRect().top);
  check('"Start Learning" in the overture goes to #learn', near(learnTop, HEADER, 2), `top=${Math.round(learnTop)}`);

  // anchors and deep links arriving with the URL
  for (const id of ['learn', 'explore-the-framework']) {
    await page.goto(`${BASE}/#${id}`, { waitUntil: 'load' });
    await hydrated(page);
    await page.waitForTimeout(500);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    check(`anchor #${id} still works, and lands below the header`, near(top, HEADER, 2), `top=${Math.round(top)}`);
    await shot(page, `desktop-anchor-${id}`);
  }
  await page.goto(`${BASE}/#story-table`, { waitUntil: 'load' });
  await hydrated(page);
  st = await settle(page);
  const deep = sectionSeg(st, 'table');
  check('deep link #story-table lands on that section', near(st.y, linger(st, 'table'), 3) && deep.words >= 0.99 && deep.shown, `y=${Math.round(st.y)} want ${Math.round(linger(st, 'table'))}; ${deep.video ? label(deep, '16:9') : deep.state}`);
  await shot(page, 'desktop-deeplink-table');

  // keyboard
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  await settle(page);
  const order = [];
  let focusOk = true;
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(250);
    const f = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const article = el.closest('.world-section');
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        where: el.closest('.world-rail') ? 'rail' : article ? `story:${article.getAttribute('data-section')}` : el.closest('[data-world]') ? 'world' : el.closest('body > nav') ? 'header' : el.closest('main') ? 'page' : 'other',
        text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28),
        visible: article ? +getComputedStyle(article).opacity >= 0.99 : true,
        ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2,
        inView: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth,
      };
    });
    if (!f) break;
    order.push(f);
    f.ok = !/^(story|rail|world)/.test(f.where) || (f.visible && f.ring && f.inView);
    if (!f.ok) focusOk = false;
    if (f.where === 'story:translate') await shot(page, 'desktop-keyboard-focus');
    if (f.where === 'page') break;
  }
  const seq = order.map((f) => f.where).join(' ');
  const want = [
    'other', 'header', 'header', 'header', 'header', 'world',
    'story:overture', 'story:overture', 'story:mai', 'story:table', 'story:team', 'story:translate', 'story:check', 'story:tea', 'story:celebrate', 'story:onward', 'story:onward',
    ...Array(10).fill('rail'), 'page',
  ].join(' ');
  check('keyboard: Tab order is header, skip link, the story in order, the rail, then the page', seq === want, seq === want ? `${order.length} stops` : `got: ${seq}`);
  check('keyboard: every focused control in the world is showing, in view and has a focus ring', focusOk, order.filter((f) => !f.ok).map((f) => `${f.where} "${f.text}" visible=${f.visible} ring=${f.ring} inView=${f.inView}`).join('; '));

  // and backwards, from the page below into the world: nothing may be under
  // the sticky header
  await page.goto(`${BASE}/#learn`, { waitUntil: 'load' });
  await hydrated(page);
  await page.locator('#learn a').first().focus();
  const covered = [];
  let stops = 0;
  for (; stops < 12; stops++) {
    await page.keyboard.press('Shift+Tab');
    await page.waitForTimeout(250);
    const f = await page.evaluate(() => {
      const el = document.activeElement, r = el.getBoundingClientRect();
      const hit = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
      return { text: (el.textContent || '').trim().slice(0, 28), seen: !!hit && (el === hit || el.contains(hit)) };
    });
    if (!f.seen) covered.push(f.text);
  }
  check('keyboard: Shift+Tab back into the world never lands on something covered', covered.length === 0, covered.join(', ') || `${stops} stops`);

  // headings and landmarks
  const outline = await page.evaluate(() => ({
    headings: [...document.querySelectorAll('main h1, main h2')].slice(0, 11).map((h) => h.tagName),
    filmHidden: document.querySelector('.world-film').getAttribute('aria-hidden') === 'true',
    alts: [...document.querySelectorAll('[data-world] img')].every((i) => i.getAttribute('alt') === ''),
    videos: [...document.querySelectorAll('[data-world] video')].every((v) => v.getAttribute('aria-hidden') === 'true' && v.muted && v.tabIndex === -1),
    watch: [...document.querySelectorAll('.world-watch')].map((a) => `${a.target}|${a.rel}|${/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(a.href)}`),
  }));
  check('headings in document order: the h1, then an h2 per section', outline.headings.join() === ['H1', ...Array(10).fill('H2')].join(), outline.headings.join(' '));
  check('decorative media is hidden from assistive technology', outline.filmHidden && outline.alts && outline.videos);
  check('seven "Watch this episode" links open YouTube in a new tab with rel=noopener', outline.watch.length === 7 && outline.watch.every((w) => w === '_blank|noopener|true'), `${outline.watch.length} links`);
  done('desktop', log);
  await ctx.close();
}

// =====================================================================
console.log('\nPhone 390x844 portrait (touch)');
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  check('hydrated as the 9:16 film on a touch device', st.mode === 'film' && st.variant === 'm' && st.coarse, `mode=${st.mode} variant=${st.variant} coarse=${st.coarse}`);
  const v0 = sectionSeg(st, 'overture').video;
  check('phone clips are natively portrait', v0 && v0.width < v0.height, v0 ? `${v0.width}x${v0.height}` : 'no video');
  check('only m clips and m posters were requested', clips(log).length > 0 && clips(log).every((p) => p.includes('/m/')) && log.requests.filter((p) => p.includes('/first/')).every((p) => p.includes('/first/m/')), clips(log).join(', '));
  note(`landing should show: ${label(sectionSeg(st, 'overture'), '9:16')}`);
  await shot(page, 'phone-00-landing');
  const geometry = () =>
    page.evaluate(() => {
      const r = (el) => el.getBoundingClientRect();
      const card = r(document.querySelector('.world-section.is-active .world-card'));
      const stage = r(document.querySelector('.world-stage'));
      const rail = r(document.querySelector('.world-rail'));
      const skip = r(document.querySelector('.world-skip'));
      const cardEl = document.querySelector('.world-section.is-active .world-card');
      return { cardTop: card.top, cardBottom: card.bottom, cardLeft: card.left, cardRight: card.right, stageTop: stage.top, stageBottom: stage.bottom, stageH: stage.height, railBottom: rail.bottom, railLeft: rail.left, skipBottom: skip.bottom, clipped: cardEl.scrollHeight - cardEl.clientHeight, overflowX: document.documentElement.scrollWidth - innerWidth, vw: innerWidth,
        // how far the picture still reaches down the stage, and the foot of the people in it
        filmBottom: r(document.querySelector('.world-film')).bottom, filmTop: r(document.querySelector('.world-film')).top, filmH: r(document.querySelector('.world-film')).height,
        people: (cardEl.closest('.world-section').getAttribute('data-people-m') || '').split(' ').map(Number) };
    });
  for (const id of ['overture', 'table', 'check', 'tea', 'celebrate', 'onward']) {
    await flyTo(page, linger(st, id));
    st = await settle(page);
    const g = await geometry();
    const seg = sectionSeg(st, id);
    const ok = near(g.cardBottom, g.stageBottom, 1) && g.cardTop >= g.stageTop + g.stageH * 0.44 && near(g.cardLeft, 0, 1) && near(g.cardRight, g.vw, 1) && g.clipped <= 1 && g.overflowX <= 0 && g.cardTop >= g.skipBottom && seg.video && seg.video.width < seg.video.height;
    check(`phone "${id}": a sheet at the foot of the stage, nothing cut off`, ok, `card ${Math.round(g.cardTop)}..${Math.round(g.cardBottom)} of stage ${Math.round(g.stageTop)}..${Math.round(g.stageBottom)} (${Math.round(((g.cardBottom - g.cardTop) / g.stageH) * 100)}% tall), rail ends ${Math.round(g.railBottom)}; ${seg.video ? label(seg, '9:16') : seg.state}`);
    const foot = g.filmTop + g.people[1] * g.filmH, head = g.filmTop + g.people[0] * g.filmH;
    check(`phone "${id}": the people stand clear of the sheet, and no bare strip shows`, foot <= g.cardTop && head >= g.skipBottom - 6 && g.filmBottom >= g.cardTop + 18, `people ${Math.round(head)}..${Math.round(foot)}, sheet from ${Math.round(g.cardTop)}, film down to ${Math.round(g.filmBottom)}`);
    await shot(page, `phone-${String(seg.index).padStart(2, '0')}-${id}`);
  }
  // a height-only resize (the URL bar) must not move anything
  await flyTo(page, linger(st, 'team'));
  st = await settle(page);
  const before = { y: st.y, track: st.track, scroll: await page.evaluate(() => scrollY) };
  await page.setViewportSize({ width: 390, height: 760 });
  await page.waitForTimeout(400);
  st = await state(page);
  const scrollAfter = await page.evaluate(() => scrollY);
  check('a height-only resize (URL bar) does not move the track or the scroll position', st.track === before.track && near(st.y, before.y, 1) && scrollAfter === before.scroll, `track ${before.track} → ${st.track}, y ${Math.round(before.y)} → ${Math.round(st.y)}`);
  const stageFits = await page.evaluate(() => Math.round(document.querySelector('.world-stage').getBoundingClientRect().bottom) === innerHeight);
  check('the stage still ends at the bottom of the visible viewport', stageFits);
  await page.setViewportSize({ width: 390, height: 844 });
  // the first touch primes the videos
  await page.touchscreen.tap(195, 300);
  await page.waitForTimeout(500);
  st = await settle(page);
  check('after the first touch the clip is still on the right frame', sectionSeg(st, 'team').shown && near(sectionSeg(st, 'team').video.currentTime, sectionSeg(st, 'team').target * sectionSeg(st, 'team').video.duration, 0.06), label(sectionSeg(st, 'team'), '9:16'));
  // hand-off
  await flyTo(page, st.track + st.stageHeight * 0.55);
  await page.waitForTimeout(500);
  await shot(page, 'phone-handoff');
  // rotate: the other film
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(600);
  st = await state(page);
  await flyTo(page, linger(st, 'translate'));
  st = await settle(page);
  const land = sectionSeg(st, 'translate');
  const g = await geometry();
  check('rotated to landscape: switches to the 16:9 film', st.variant === 'd' && land.video && land.video.width > land.video.height && land.video.src.includes('/d/'), land.video ? `${land.video.width}x${land.video.height} ${label(land, '16:9')}` : land.state);
  done('phone', log);
  await ctx.close();
}

console.log('\nPhone on its side, 844x390 (touch)');
{
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  await shot(page, 'phone-landscape-00-landing');
  // On a phone the layout viewport grows to fit anything wider than the
  // screen, and the stage then no longer matches the screen. Nothing in the
  // world may cause that; this also catches the rest of the page doing it.
  const wide = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > visualViewport.width + 1) out.push(`.${String(el.className.baseVal ?? el.className).split(' ')[0]} (to ${Math.round(r.right)}px)`);
    }
    return { layout: innerWidth, screen: Math.round(visualViewport.width), out: [...new Set(out)], inWorld: [...document.querySelectorAll('[data-world] *')].some((el) => el.getBoundingClientRect().right > visualViewport.width + 1) };
  });
  check('landscape phone: nothing in the world is wider than the screen', !wide.inWorld);
  check('landscape phone: nothing on the page is wider than the screen', wide.layout === wide.screen && wide.out.length === 0, wide.out.length ? `layout viewport ${wide.layout}px on a ${wide.screen}px screen; too wide: ${wide.out.slice(0, 4).join(', ')}` : '');
  for (const id of ['overture', 'translate', 'tea']) {
    await flyTo(page, linger(st, id));
    st = await settle(page);
    const g = await page.evaluate(() => {
      const cardEl = document.querySelector('.world-section.is-active .world-card');
      const card = cardEl.getBoundingClientRect(), stage = document.querySelector('.world-stage').getBoundingClientRect(), rail = document.querySelector('.world-rail').getBoundingClientRect();
      return { cardTop: card.top, cardBottom: card.bottom, cardRight: card.right, stageTop: stage.top, stageBottom: stage.bottom, railTop: rail.top, railBottom: rail.bottom, railLeft: rail.left, clipped: cardEl.scrollHeight - cardEl.clientHeight };
    });
    check(`landscape phone "${id}": the 16:9 film; the card and the rail fit the short stage`, st.variant === 'd' && g.cardTop >= g.stageTop && g.cardBottom <= g.stageBottom && g.clipped <= 1 && g.railTop >= g.stageTop && g.railBottom <= g.stageBottom && g.cardRight < g.railLeft, `card ${Math.round(g.cardTop)}..${Math.round(g.cardBottom)}, rail ${Math.round(g.railTop)}..${Math.round(g.railBottom)} of stage ${Math.round(g.stageTop)}..${Math.round(g.stageBottom)}, clipped ${g.clipped}px`);
    if (id !== 'overture') await shot(page, `phone-landscape-${id}`);
  }
  done('phone landscape', log);
  await ctx.close();
}

// =====================================================================
console.log('\nSmall phones and zoomed pages: every word can be reached, and a swipe on the card moves the story');
for (const [w, h] of [[375, 553], [320, 504], [390, 664], [640, 360], [568, 320], [320, 256]]) {
  for (const path of ['/', '/my/', '/ur/']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    const log = watch(page);
    await page.goto(`${BASE}${path}`, { waitUntil: 'load' });
    await hydrated(page);
    await page.waitForTimeout(400);
    let st = await state(page);
    const bad = [];
    const tall = [];
    for (const s of st.segments.filter((x) => x.kind === 'section')) {
      if (s.tall) tall.push(s.id);
      // the plateau of the words: their top in the card at one end, their foot at the other
      const at = s.index === 0 ? [0.02, 0.38] : s.index === 9 ? [0.4, 0.92] : [0.3, 0.7];
      const seen = [];
      for (const f of s.tall ? at : [s.index === 0 ? 0 : 0.5]) {
        await flyTo(page, s.start + (s.end - s.start) * f);
        await page.waitForTimeout(80);
        seen.push(await page.evaluate((id) => {
          const r = (el) => el.getBoundingClientRect();
          const a = document.querySelector(`[data-section="${id}"]`), cardEl = a.querySelector('.world-card');
          const c = r(cardEl), body = r(a.querySelector('.world-card__in')), stage = r(document.querySelector('.world-stage'));
          const skip = r(document.querySelector('.world-skip')), rail = r(document.querySelector('.world-rail'));
          const apart = (p, q) => !p.width || !q.width || p.right <= q.left || p.left >= q.right || p.bottom <= q.top || p.top >= q.bottom;
          return {
            top: c.top - stage.top, bottom: Math.round(stage.bottom - c.bottom), first: Math.round(body.top - c.top), foot: Math.round(c.bottom - body.bottom), words: +getComputedStyle(a).opacity,
            scroller: /auto|scroll/.test(getComputedStyle(cardEl).overflowY), clear: apart(c, skip) && apart(c, rail) && apart(skip, rail),
          };
        }, s.id));
      }
      const a = seen[0], b = seen[seen.length - 1];
      if (a.top < 0 || b.bottom < 0 || a.first < 0 || b.foot < 0 || a.words < 0.98 || b.words < 0.98 || a.scroller || !a.clear) bad.push(`${s.id} ${JSON.stringify(seen)}`);
    }
    // a swipe that starts on the opening card
    await flyTo(page, 0);
    await page.waitForTimeout(300);
    const from = await page.evaluate(() => { const c = document.querySelector('.world-section .world-card').getBoundingClientRect(); return { x: (c.left + c.right) / 2, y: Math.min(c.bottom, innerHeight) - 12, y0: scrollY }; });
    const cdp = await ctx.newCDPSession(page);
    const touch = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: from.x, y }] });
    await touch('touchStart', from.y);
    for (let i = 1; i <= 8; i++) { await touch('touchMove', from.y - i * 14); await page.waitForTimeout(16); }
    await touch('touchEnd');
    await page.waitForTimeout(400);
    const moved = (await page.evaluate(() => scrollY)) - from.y0;
    check(`${w}x${h} ${path}: all ten cards readable top to foot, clear of the rail and the skip link; the first swipe on the card scrolls the page`, bad.length === 0 && moved > 50, `${bad.join('; ')} swipe moved ${Math.round(moved)}px${tall.length ? `; carried by the scroll: ${tall.join(', ')}` : ''}`);
    if (path === '/') { await flyTo(page, 0); await page.waitForTimeout(300); await shot(page, `small-${w}x${h}`); }
    done(`small ${w}x${h} ${path}`, log);
    await ctx.close();
  }
}

// =====================================================================
console.log('\nTurning a phone and resizing a window keep the reader in place');
for (const [name, opts, sizes] of [
  ['phone 390x664', { viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true }, [[664, 390], [390, 664]]],
  ['phone 412x839', { viewport: { width: 412, height: 839 }, isMobile: true, hasTouch: true }, [[839, 412], [412, 839]]],
  ['small phone 375x553', { viewport: { width: 375, height: 553 }, isMobile: true, hasTouch: true }, [[568, 320], [375, 553]]],
  ['window 1280x720', { viewport: { width: 1280, height: 720 } }, [[1280, 900], [1280, 600], [900, 1200], [1280, 720]]],
]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  await flyTo(page, linger(st, 'translate'));
  await settle(page);
  const seen = [];
  let ok = true;
  for (const [w, h] of sizes) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(500);
    st = await settle(page);
    const s = sectionSeg(st, 'translate');
    const dom = await page.evaluate(() => document.querySelectorAll('.world-scene video').length);
    const held = st.segments.filter((x) => x.video).length;
    const at = (st.y - s.start) / (s.end - s.start);
    if (st.active !== 'translate' || !near(at, 0.5, 0.02) || !s.shown || dom !== held) ok = false;
    seen.push(`${w}x${h} ${st.active}@${at.toFixed(2)} (${dom} videos in the page, ${held} known)`);
  }
  check(`${name}: still in the middle of "translate"`, ok, seen.join(', '));
  done(name, log);
  await ctx.close();
}

// =====================================================================
console.log('\nNo page scrolls sideways, 320 to 1440 px');
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const bad = [];
  for (const path of ['/', '/ru/', '/fr/', '/id/', '/ar/', '/404.html']) {
    await page.goto(`${BASE}${path}`, { waitUntil: 'load' });
    for (const w of [320, 340, 360, 390, 480, 481, 540, 600, 601, 700, 768, 769, 820, 844, 890, 901, 937, 960, 961, 1024, 1180, 1280, 1440]) {
      await page.setViewportSize({ width: w, height: 720 });
      await page.waitForTimeout(50);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) bad.push(`${path} at ${w}: +${over}px`);
    }
  }
  check('no sideways scroll at 23 widths on six pages', bad.length === 0, bad.join('; '));
  await ctx.close();
}

// =====================================================================
console.log('\nTablet 768x1024 and 1024x768');
for (const [w, h, want] of [[768, 1024, 'm'], [1024, 768, 'd']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  await shot(page, `tablet-${w}-00-landing`);
  await flyTo(page, linger(st, 'check'));
  st = await settle(page);
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`${w}x${h}: the ${want === 'm' ? '9:16' : '16:9'} film, no sideways scroll`, st.variant === want && overflowX <= 0 && sectionSeg(st, 'check').shown, label(sectionSeg(st, 'check'), want === 'm' ? '9:16' : '16:9'));
  await shot(page, `tablet-${w}-06-check`);
  await page.evaluate(() => document.querySelector('#the-framework').scrollIntoView());
  await page.waitForTimeout(400);
  await shot(page, `tablet-${w}-framework`);
  done(`tablet ${w}`, log);
  await ctx.close();
}

// =====================================================================
console.log('\nReduced motion, Save-Data, 2G: stills only');
for (const [name, opts, init] of [
  ['reduced motion', { reducedMotion: 'reduce' }, null],
  ['Save-Data', {}, () => Object.defineProperty(Navigator.prototype, 'connection', { configurable: true, get: () => ({ saveData: true, effectiveType: '4g' }) })],
  ['2G connection', {}, () => Object.defineProperty(Navigator.prototype, 'connection', { configurable: true, get: () => ({ saveData: false, effectiveType: '2g' }) })],
]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, ...opts });
  const page = await ctx.newPage();
  if (init) await page.addInitScript(init);
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  await shot(page, `${slug}-00-landing`);
  for (const id of ['table', 'celebrate']) {
    await flyTo(page, linger(st, id));
    st = await settle(page);
    await shot(page, `${slug}-${id}`);
  }
  const t = sectionSeg(st, 'celebrate');
  const tableStill = sectionSeg(st, 'table').poster;
  // half-way along a connector the two stills are mid-dissolve
  const c = st.segments.filter((s) => s.kind === 'connector')[3];
  await flyTo(page, (c.start + c.end) / 2);
  st = await settle(page);
  const mid = shownSegs(st);
  await shot(page, `${slug}-dissolve`);
  await flyTo(page, st.track);
  await settle(page);
  const videos = await page.evaluate(() => document.querySelectorAll('video').length);
  check(`${name}: no video requested, no <video> created`, st.mode === 'stills' && clips(log).length === 0 && videos === 0, `mode=${st.mode}, ${clips(log).length} mp4 requests, ${videos} <video>`);
  check(`${name}: sections show their hero stills`, t.shown && t.words >= 0.99 && /\/still\/d\/s08\.webp/.test(t.poster) && /\/still\/d\/s03\.webp/.test(tableStill), t.poster.replace(/^.*\/assets/, '/assets'));
  check(`${name}: stills cross-fade between sections`, mid.length === 2 && mid.every((s) => s.kind === 'section') && mid[1].opacity > 0.2 && mid[1].opacity < 0.8, mid.map((s) => `${s.id}@${s.opacity}`).join(' + '));
  done(name, log);
  await ctx.close();
}

// =====================================================================
console.log('\nA clip that fails to load');
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  await page.route('**/assets/world/d/s00.mp4*', (r) => r.abort());
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await hydrated(page);
  await page.waitForTimeout(1500);
  const st = await state(page);
  const seg = sectionSeg(st, 'overture');
  check('a failed clip leaves its poster on the stage', seg.state === 'failed' && seg.shown && seg.posterReady && !seg.video, `state=${seg.state} poster=${seg.posterReady}`);
  await flyTo(page, seg.end * 0.3);
  await page.waitForTimeout(500);
  await shot(page, 'failed-clip-poster');
  await ctx.close();
}

// =====================================================================
console.log('\nworld.js does not arrive');
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  await page.route('**/assets/js/world.js*', (r) => r.abort());
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForTimeout(300);
  const fallback = await page.evaluate(() => ({
    js: document.documentElement.classList.contains('world-js'),
    stage: getComputedStyle(document.querySelector('.world-stage')).position,
    sections: [...document.querySelectorAll('.world-section')].map((a) => getComputedStyle(a).position + getComputedStyle(a).opacity).join(),
    rail: getComputedStyle(document.querySelector('.world-rail')).display,
    height: Math.round(document.querySelector('[data-world]').getBoundingClientRect().height),
  }));
  check('without world.js the page falls back to the stacked story', !fallback.js && fallback.stage === 'static' && fallback.sections === Array(10).fill('relative1').join() && fallback.rail === 'none' && fallback.height > 3000, JSON.stringify({ ...fallback, sections: fallback.sections.slice(0, 30) }));
  await shot(page, 'no-world-js');
  await ctx.close();
}

// =====================================================================
console.log('\nJavaScript disabled: the stacked story');
for (const [w, h] of [[1280, 720], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  // scroll through so the lazy stills load
  const height = await page.locator('[data-world]').evaluate((el) => el.getBoundingClientRect().height);
  for (let y = 0; y < height + h; y += Math.round(h * 0.8)) { await page.mouse.wheel(0, Math.round(h * 0.8)); await page.waitForTimeout(120); }
  await page.waitForTimeout(600);
  const stack = await page.locator('[data-world]').evaluate((root) => {
    const arts = [...root.querySelectorAll('.world-section')];
    let prevBottom = -Infinity, ordered = true, readable = true, pictures = true;
    for (const a of arts) {
      const r = a.getBoundingClientRect(), cs = getComputedStyle(a);
      if (r.top < prevBottom - 1) ordered = false;
      prevBottom = r.bottom;
      const card = a.querySelector('.world-card').getBoundingClientRect();
      if (!(cs.opacity === '1' && cs.position === 'relative' && card.height > 60 && card.top >= r.top - 1 && card.bottom <= r.bottom + 1)) readable = false;
      const img = a.querySelector('img');
      if (!(img.complete && img.naturalWidth > 0 && img.getBoundingClientRect().height > 100)) pictures = false;
    }
    return {
      js: document.documentElement.classList.contains('world-js'), count: arts.length, ordered, readable, pictures,
      stage: getComputedStyle(root.querySelector('.world-stage')).position,
      hidden: ['.world-rail', '.world-track', '.world-film', '.world-progress', '.world-hint'].every((s) => getComputedStyle(root.querySelector(s)).display === 'none'),
      h1: document.querySelectorAll('h1').length, ids: arts.every((a) => a.id === `story-${a.dataset.section}`),
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  check(`no JavaScript at ${w}px: ten sections stacked in order, each readable with its still`, !stack.js && stack.count === 10 && stack.ordered && stack.readable && stack.pictures && stack.stage === 'static' && stack.hidden && stack.h1 === 1 && stack.ids && stack.overflowX <= 0, JSON.stringify(stack));
  check(`no JavaScript at ${w}px: no video requested`, clips(log).length === 0);
  await page.mouse.wheel(0, -1e6);
  await page.waitForTimeout(300);
  await shot(page, `nojs-${w}-full`, { fullPage: true });
  await page.goto(`${BASE}/#story-table`, { waitUntil: 'load' });
  const top = await page.locator('#story-table').evaluate((el) => el.getBoundingClientRect().top);
  check(`no JavaScript at ${w}px: #story-table is the section itself`, near(top, HEADER, 2), `top=${Math.round(top)}`);
  await shot(page, `nojs-${w}-story-table`);
  done(`nojs ${w}`, log);
  await ctx.close();
}

// =====================================================================
console.log('\nRight to left: /ar/');
for (const [w, h, tag] of [[1280, 720, 'desktop'], [390, 844, 'phone']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'ar' });
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(`${BASE}/ar/`, { waitUntil: 'load' });
  await hydrated(page);
  let st = await settle(page);
  await shot(page, `rtl-${tag}-00-landing`);
  await flyTo(page, linger(st, 'table'));
  st = await settle(page);
  const rtl = await page.evaluate(() => {
    const m = (el) => new DOMMatrixReadOnly(getComputedStyle(el).transform);
    const card = document.querySelector('.world-section.is-active .world-card');
    // the product of every transform from the card up to the page
    let flip = 1;
    for (let el = card; el && el !== document.documentElement; el = el.parentElement) flip *= Math.sign(m(el).a) || 1;
    const c = card.getBoundingClientRect(), rail = document.querySelector('.world-rail').getBoundingClientRect(), skip = document.querySelector('.world-skip').getBoundingClientRect();
    return {
      dir: document.documentElement.dir, film: m(document.querySelector('.world-film')).a, cardFlip: flip,
      cardCentre: (c.left + c.right) / 2, railCentre: (rail.left + rail.right) / 2, skipCentre: (skip.left + skip.right) / 2, vw: innerWidth,
      h1: document.querySelector('h1').textContent.trim(), watch: card.querySelector('.world-watch')?.href || '',
      overflowX: document.documentElement.scrollWidth - innerWidth,
    };
  });
  check(`/ar/ ${tag}: the film is mirrored, the words are not`, rtl.dir === 'rtl' && rtl.film === -1 && rtl.cardFlip === 1, `film scaleX=${rtl.film}, words scaleX=${rtl.cardFlip}`);
  const railLabel = await page.evaluate(() => { const r = document.querySelector('.world-rail a[aria-current] .world-rail__label').getBoundingClientRect(); return { left: r.left, right: r.right }; });
  if (tag === 'desktop') check('/ar/ desktop: words on the right, rail and skip link on the left, rail label on screen', rtl.cardCentre > rtl.vw * 0.6 && rtl.railCentre < rtl.vw * 0.1 && rtl.skipCentre < rtl.vw * 0.2 && railLabel.left > rtl.railCentre && railLabel.right < rtl.vw / 2, `card centre ${Math.round(rtl.cardCentre)}, rail ${Math.round(rtl.railCentre)}, skip ${Math.round(rtl.skipCentre)} of ${rtl.vw}`);
  check(`/ar/ ${tag}: Arabic h1, Arabic episode link, no sideways scroll`, /[\u0600-\u06FF]/.test(rtl.h1) && rtl.watch.endsWith('v=-TraDfDMsgA') && rtl.overflowX <= 0, `${rtl.watch}`);
  note(`should show, mirrored: ${label(sectionSeg(st, 'table'), tag === 'phone' ? '9:16' : '16:9')}`);
  await shot(page, `rtl-${tag}-03-table`);
  done(`rtl ${tag}`, log);
  await ctx.close();
}

// =====================================================================
console.log('\nEvery locale hydrates without errors');
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const log = watch(page);
  const sitemap = await (await fetch(`${BASE}/sitemap-pages.xml`)).text();
  const paths = [...new Set([...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]))];
  const bad = [];
  for (const path of paths) {
    await page.goto(`${BASE}${path}`, { waitUntil: 'load' });
    await hydrated(page).catch(() => bad.push(`${path}: not hydrated`));
    const info = await page.evaluate(() => ({ sections: document.querySelectorAll('.world-section').length, watch: document.querySelectorAll('.world-watch').length, h1: document.querySelectorAll('h1').length, overflowX: document.documentElement.scrollWidth - innerWidth }));
    if (info.sections !== 10 || info.watch !== 7 || info.h1 !== 1 || info.overflowX > 0) bad.push(`${path}: ${JSON.stringify(info)}`);
  }
  check(`${paths.length} locale pages hydrate with 10 sections and 7 episode links`, paths.length >= 18 && bad.length === 0, bad.join('; '));
  done('locales', log);
  await ctx.close();
}

await browser.close();

check('zero console errors, page errors and failed requests', allErrors.length === 0, allErrors.slice(0, 8).join(' | '));
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed. Screenshots: ${OUT}`);
if (manifest.placeholder) console.log('The film is the placeholder: compare each screenshot with the label printed above.');
process.exit(failed.length ? 1 : 0);
