// Locale integrity check (the same checks as btservant.ai and
// openbiblestories.org, adapted):
//  - every locale has every page file, and the JSON parses
//  - structure (keys, array lengths) matches English
//  - embedded markup is untouched: every tag in an English string — with its
//    attributes, so hrefs and inline styles too — appears in the translation
//  - {placeholders} survive
//  - protected names (products, initiatives, the organization) survive
//  - the scroll world's story (home.json "world") keeps its ten sections, their
//    ids and episode numbers, its people's names, and no empty string
//  - an untranslated-ratio report per locale
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
// src/i18n/config.ts (kept in sync by hand, as on the sister sites).
const LOCALES = ['en', 'es', 'fr', 'hi', 'ru', 'ar', 'zh', 'sw', 'pt', 'id', 'vi', 'bn', 'ur', 'fa', 'my', 'nl', 'am', 'as'];
const PAGES = ['ui', 'home'];
// Keys whose values must be byte-identical to English: the ids of the scroll
// world's sections, which are its #story-<id> anchors and name its film clips.
const ASSET_KEYS = new Set(['id']);
// The ten sections of the scroll world, in story order (src/data/world.ts),
// and the seven that are episodes of the video series.
const STORY_IDS = ['overture', 'church', 'mai', 'table', 'team', 'translate', 'check', 'tea', 'celebrate', 'onward'];
const STORY_EPISODES = 7;
// Names that are never translated: wherever English has one, the locale must
// carry it verbatim. ("Tano", "Open Bible Stories", WhatsApp, Telegram and
// Signal are not here: the site's existing translations write some of them in
// the reader's script.)
export const PROTECTED = ['Foundations BT', 'BT Servant', 'unfoldingWord', 'translationCore', 'CC BY-SA', 'UTC', 'FIA'];
// The people and peoples of the Tano story. They follow the rule the existing
// translations already keep for "Tano": a locale written in the Latin script
// spells the name as English does (inflected or hyphenated forms such as
// "Tano-serie" pass); a locale in another script writes it in its own
// letters, so nothing is required of it.
export const STORY_NAMES = ['Tano', 'Mai', 'Jima', 'Talu'];
const LATIN_SCRIPT = new Set(['es', 'fr', 'sw', 'pt', 'id', 'vi', 'nl']);
const hasName = (s, name) => new RegExp(`(^|[^A-Za-z])${name}([^a-z]|$)`).test(s);

let errors = 0;
const err = (m) => {
  console.error('ERROR', m);
  errors++;
};

/** Every opening tag (with attributes) and closing tag, sorted. */
const tagsOf = (s) => (String(s).match(/<\/?[a-zA-Z][^>]*>/g) || []).sort().join(' ');
const placeholdersOf = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(' ');

/** Compare one English value with the locale's value at the same path. A
 *  string is checked wherever it sits, as an object field or an array entry
 *  (why.phases, learn.cards …). */
function compare(locale, page, base, loc, path, key = '') {
  const where = `${locale}/${page} ${path || '(root)'}`;
  // Numbers and booleans are data (an episode number), never translated.
  if (typeof base === 'number' || typeof base === 'boolean') {
    if (loc !== base) err(`${where}: must stay ${JSON.stringify(base)}, found ${JSON.stringify(loc)}`);
    return;
  }
  if (typeof base === 'string') {
    if (typeof loc !== 'string') {
      err(`${where}: not a string`);
      return;
    }
    if (ASSET_KEYS.has(key) && loc !== base) {
      err(`${where}: routing value changed ("${loc}" != "${base}")`);
      return;
    }
    // Elsewhere an empty string is a word-order choice (hero.after …). The
    // story has none: an empty one would leave a heading or a card blank.
    if (path.startsWith('.world.') && base.trim() && !loc.trim()) {
      err(`${where}: empty`);
      return;
    }
    if (tagsOf(base) !== tagsOf(loc)) err(`${where}: markup changed\n    en: ${tagsOf(base)}\n    ${locale}: ${tagsOf(loc)}`);
    if (placeholdersOf(base) !== placeholdersOf(loc)) err(`${where}: {placeholders} changed`);
    for (const name of PROTECTED) {
      if (base.includes(name) && !loc.includes(name)) err(`${where}: protected name "${name}" translated or missing`);
    }
    if (LATIN_SCRIPT.has(locale)) {
      for (const name of STORY_NAMES) {
        if (hasName(base, name) && !loc.includes(name)) err(`${where}: the name "${name}" is respelled or missing`);
      }
    }
    return;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(loc) || loc.length !== base.length) {
      err(`${where}: array length ${loc?.length} != ${base.length}`);
      return;
    }
    base.forEach((v, i) => compare(locale, page, v, loc[i], `${path}[${i}]`, key));
    return;
  }
  if (base && typeof base === 'object') {
    if (!loc || typeof loc !== 'object' || Array.isArray(loc)) {
      err(`${where}: not an object`);
      return;
    }
    for (const k of Object.keys(base)) {
      if (!(k in loc)) {
        err(`${locale}/${page} ${path}.${k}: missing key`);
        continue;
      }
      compare(locale, page, base[k], loc[k], `${path}.${k}`, k);
    }
    for (const k of Object.keys(loc)) if (!(k in base)) err(`${locale}/${page} ${path}.${k}: key not in English`);
  }
}

for (const locale of LOCALES) {
  for (const page of PAGES) {
    const f = join(ROOT, 'src/i18n', locale, `${page}.json`);
    if (!existsSync(f)) {
      err(`${locale}/${page}.json missing`);
      continue;
    }
    let data;
    try {
      data = JSON.parse(readFileSync(f, 'utf8'));
    } catch (e) {
      err(`${locale}/${page}.json invalid JSON: ${e.message}`);
      continue;
    }
    if (locale === 'en') {
      // English is the source: the story must match the storyboard.
      if (page === 'home') {
        const sections = data.world?.sections;
        if (!Array.isArray(sections)) err('en/home .world.sections: missing');
        else {
          if (sections.map((s) => s.id).join() !== STORY_IDS.join()) err(`en/home .world.sections: ids are [${sections.map((s) => s.id)}], expected [${STORY_IDS}]`);
          const episodes = sections.map((s) => s.episode).filter((n) => n !== undefined);
          if (episodes.join() !== Array.from({ length: STORY_EPISODES }, (_, i) => i + 1).join()) err(`en/home .world.sections: episodes are [${episodes}], expected 1 to ${STORY_EPISODES} in order`);
          sections.forEach((s, i) => {
            for (const k of ['label', 'eyebrow', 'body']) if (typeof s[k] !== 'string' || !s[k].trim()) err(`en/home .world.sections[${i}].${k}: empty`);
            if (i > 0 && (typeof s.title !== 'string' || !s.title.trim())) err(`en/home .world.sections[${i}].title: empty`);
            if (!Array.isArray(s.tags)) err(`en/home .world.sections[${i}].tags: not a list`);
          });
        }
      }
      continue;
    }
    const base = JSON.parse(readFileSync(join(ROOT, 'src/i18n/en', `${page}.json`), 'utf8'));
    compare(locale, page, base, data, '');
    if (/unfolding\s[Ww]ord|Unfoldingword|UnfoldingWord/.test(JSON.stringify(data))) err(`${locale}/${page}: unfoldingWord split or miscased`);
    if ((locale === 'bn' || locale === 'as') && /[ऀ-ॣ०-ॿ]/.test(JSON.stringify(data))) err(`${locale}/${page}: Devanagari characters in a Bengali-script file`);
  }
}

console.log('\nUntranslated ratio (identical to English):');
for (const locale of LOCALES.filter((l) => l !== 'en')) {
  let same = 0;
  let total = 0;
  for (const page of PAGES) {
    const f = join(ROOT, 'src/i18n', locale, `${page}.json`);
    if (!existsSync(f)) continue;
    const base = JSON.parse(readFileSync(join(ROOT, 'src/i18n/en', `${page}.json`), 'utf8'));
    const loc = JSON.parse(readFileSync(f, 'utf8'));
    (function walk(b, l, key) {
      if (typeof b === 'string') {
        // Skip routing values and strings that are only names.
        const stripped = PROTECTED.reduce((s, n) => s.split(n).join(''), b.replace(/<[^>]*>|&\w+;|\{\w+\}/g, ''));
        if (ASSET_KEYS.has(key) || !/[a-zA-Z]{3,}/.test(stripped)) return;
        total++;
        // A string the locale does not have is shown in English (the fallback
        // in src/i18n/content.ts), so it counts as untranslated.
        if (b === l || l === undefined) same++;
        return;
      }
      if (Array.isArray(b)) b.forEach((v, i) => walk(v, l?.[i], key));
      else if (b && typeof b === 'object') for (const k of Object.keys(b)) walk(b[k], l?.[k], k);
    })(base, loc, '');
  }
  console.log(`  ${locale}: ${total ? ((same / total) * 100).toFixed(1) : '0.0'}% (${same}/${total})`);
}

console.log(errors ? `\n${errors} error(s)` : '\nAll locale checks passed.');
process.exit(errors ? 1 : 0);
