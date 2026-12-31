# Foundations BT — website

Site for [foundationsbt.com](https://foundationsbt.com): a simple framework for understanding Bible translation (understand, translate, check), an initiative of unfoldingWord. Built with [Astro](https://astro.build) and deployed to Cloudflare Pages. The output is plain HTML/CSS/JS with no client framework.

The engineering follows [btservant.ai](https://github.com/unfoldingWord/bt-servant-site), [openbiblestories.org](https://github.com/unfoldingWord/obs-website) and [churchbased.bible](https://github.com/unfoldingWord/churchbased.bible): same Astro setup, URL scheme, locale files, language switcher, checks and search/AI files. The design and copy below the scroll world at the top of the page are the hand-written static page's, carried over verbatim apart from the small changes listed under "Migration".

## Local development

```
npm install
npm run dev      # http://localhost:4321/
npm run build    # builds into dist/
npm run preview  # serves dist/
```

Requires Node 18.20+; `.nvmrc` pins 22. Checks (CI runs all four on every pull request):

```
npm test               # markdown content negotiation
npm run check:locales  # every locale has every string, markup and protected names intact
npm run build
npm run check:routes   # after a build: links, assets, canonicals, hreflang, JSON-LD, sitemaps, llms files, redirects, the scroll world's film
```

`check:routes` fails while the scroll world still has its placeholder film (see "The scroll world"), and so does a production build on the host. `ALLOW_WORLD_PLACEHOLDER=1 npm run check:routes` checks everything else.

To try the Pages Function locally: `npx wrangler pages dev dist`.

## Layout

| Path | What it is |
|---|---|
| `src/components/pages/HomePage.astro` | The page, rendered once per locale. |
| `src/components/World.astro` | The Tano scroll world at the top of the page: ten story sections over a film. |
| `src/data/world.ts`, `src/lib/world.ts`, `src/lib/story.ts` | Its pacing, tag colours and episode links per language; the film manifest reader; the story as plain text for the search and AI files. |
| `public/assets/js/world.js`, `public/assets/css/world.css` | The scroll engine (adapted from scroll-world, MIT, see `world.LICENSE.txt`) and its styles. |
| `public/assets/world/` | The film: clips, stills and `manifest.json`. |
| `scripts/world-placeholders.mjs`, `scripts/world-qa.mjs` | Test pictures for the film, and a browser check of the world. |
| `src/components/Wheel.astro` | The understand/translate/check wheel, drawn at build time. |
| `src/components/` | `Header`, `Footer`, `LanguageSwitcher`. |
| `src/layouts/Base.astro` | `<head>` (canonical, hreflang, Open Graph, JSON-LD, fonts), header, footer, scripts. |
| `src/i18n/` | `config.ts` (locales, URLs), `content.ts` (loader with English fallback), `{lang}/home.json` and `{lang}/ui.json`. |
| `src/data/site.ts`, `src/lib/` | Facts and builders for JSON-LD, sitemaps, `/llms.txt`, `/index.md`, `/ai/summary.json`. |
| `src/pages/` | Routes: `/`, `/{lang}/`, 404, sitemaps, markdown and JSON files. |
| `functions/index.js` | `Accept: text/markdown` on `/` gets `/index.md`. |
| `public/` | CSS, JS, images, `_headers`, `_redirects`, `robots.txt`. |

The anchors `#explore-the-framework` and `#learn` are linked from other sites. Keep them.

## The scroll world

The top of the home page tells the Tano story as one camera flight through an illustrated world. The film is rendered ahead of time; scrolling moves through it, and the story's words are ordinary HTML on a card over the picture. The rest of the page follows underneath.

**How it works.** `World.astro` renders ten sections (a picture, a heading, a paragraph, tags, and a link to the episode on YouTube) as a plain stack. That stack is what a browser without JavaScript shows. `world.js` then turns it into a pinned stage inside a tall container: it fetches each clip as it comes near, holds it in memory and sets the video's time from the scroll position. Each section has a clip, and a short connector clip flies the camera to the next one. Clips far from the viewport are released. Portrait screens get the 9:16 film, everything else the 16:9 one, and turning a phone switches between them. On right-to-left pages the picture is mirrored and the words sit on the right; the words themselves are never mirrored.

The words never scroll inside their card, so a swipe that starts on the card moves the story. A card that is taller than the stage (a small phone on its side, a page zoomed to 400%) is carried past by the page's own scroll, and its section gets a little longer. Turning a phone or resizing a window keeps the reader at the same point of the story.

The rail of dots jumps to a section, `#story-<id>` links to one (`#story-table`), and "Skip the story" goes to the first block after the world. Pacing is in `src/data/world.ts`: how many screen-heights of scroll each section and connector takes, and where in a section the words rest.

**The film.** `public/assets/world/manifest.json` names every file, and the page takes all file names from it. (`duration` is the render's own record, used by the checks; `world.js` takes each clip's length from the clip.)

```
{ "version": 1, "fps": 24,
  "sections":   [ { "id": "overture", "duration": 5,
                    "clip":  { "d": "d/s00.mp4", "m": "m/s00.mp4" },
                    "first": { "d": "first/d/s00.webp", "m": "first/m/s00.webp" },
                    "still": { "d": "still/d/s00.webp", "m": "still/m/s00.webp" } }, … ],
  "connectors": [ { "duration": 2.5, "clip": { … }, "first": { … } }, … ] }
```

Ten sections with the ids in `src/data/world.ts`, in that order, and nine connectors. `d` is 1920×1080 and `m` is 720×1280. Clips are H.264 (yuv420p, no audio, `+faststart`) with a keyframe every 8 frames for `d` and every 4 for `m`, so that seeking is quick. `first` is a clip's first frame, shown until the clip has loaded; `still` is the section's best single frame. The last frame of each clip should match the first frame of the next. No file may be over 25 MiB, and the directory may hold nothing the manifest does not name.

To put a new film in: replace the contents of `public/assets/world/` (files and manifest) and build. Every URL carries a hash of the file's bytes (`?v=…`), so the files are cached for a year and a changed file gets a new URL. The directory `world/` at the top of the repository is reserved for the film's source.

`node scripts/world-placeholders.mjs` (needs ffmpeg) writes a placeholder film to the same contract: moving shapes, with each frame labelled with its clip, shape and frame number, for example `s03 table / 16:9 f=0540`. Its manifest says `"placeholder": true`, which `check:routes` and a production build refuse.

**Fallbacks.**

- No JavaScript, or `world.js` fails to load or start: the stack of ten sections with their stills.
- Reduced motion, Save-Data, or a 2G connection: the same stage and words, but stills that cross-fade. No video is requested.
- A clip is still loading, or fails to load: a still stands in for it, its first frame near the start of a section and the section's `still` further in. The stage is never blank.

**Checking it.** `scripts/world-qa.mjs` drives a real Chromium through all of the above and writes screenshots. It is a local tool, not part of CI, and needs [Playwright](https://playwright.dev) with its Chromium:

```
npm run build && npm run preview
node scripts/world-qa.mjs http://localhost:4321 --out=world-qa
```

It cannot stand in for a real iPhone or Android phone. Check a new film on both.

## Localization

18 languages: the 16 the sister sites share (en, es, fr, hi, ru, ar, zh, sw, pt, id, vi, bn, ur, fa, my, nl) plus Amharic and Assamese, which this site already had. English is at `/`, every other language at `/{lang}/`.

- The scroll world's words are under `world` in `home.json`, one object per section. Its `id` and `episode` are not translated, and the episode links per language are in `src/data/world.ts` (a language without its own videos links to the English ones).
- English source strings are in `src/i18n/en/`. A missing key falls back to English; an empty string is deliberate (word order). Strings may carry inline HTML, which translations must keep.
- To add a string: add it to the English file, render it, then add it to each locale. To add a language: an entry in `src/i18n/config.ts`, a folder of strings, the code in `scripts/check-locales.mjs`, the count in `scripts/check-routes.mjs`, and a font pack in `scripts/build-font-css.mjs` if its script is new.
- **Language preference.** On a first visit to `/`, `public/assets/js/locale.js` sends the visitor to the copy in their browser's language. A pick from the switcher overrides that and is remembered in `localStorage` (`fbt.locale`). A prefixed URL such as `/fr/` is never redirected.
- **Fonts.** Nunito Sans and Noto Sans come from Google Fonts, as before. Other scripts get a self-hosted Noto pack, generated before each build and linked only where needed.
- ar, fa and ur are right-to-left. The framework diagram and chat mockups keep a left-to-right layout; the text inside them follows the language.
- Review status and how to run a review: `docs/native-review.md`.

## Search and AI files

Same plumbing as btservant.ai: one JSON-LD graph per page (Organization, WebSite, WebPage), reciprocal hreflang plus `x-default`, `sitemap-index.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`, `/ai/summary.json`, and an allow-all `robots.txt`. Everything is generated from the English strings, the story sections of the scroll world included. When the copy changes, update `PAGE_UPDATED` in `src/data/site.ts`.

There is no analytics: the static page had none.

## Deployment

Cloudflare Pages project `foundations-bt-website`, production branch `main`, via the Git integration. Build command `npm run build`, output `dist`. Other branches get a preview. Setup and the cut-over from Netlify are in `docs/deployment.md`.

## Migration from the static page

The repository used to hold one `index.html` whose script swapped in translations. Its markup, CSS and strings were extracted mechanically.

Verified with full-page Chromium screenshots against the live page: English, French, Spanish, Portuguese, Russian and Swahili have 0 differing pixels at 1280 and 768 px. (That comparison was made before the scroll world replaced the hero and the large wheel moved to the top of the section after it.) Intended differences:

- The amber button of the old hero (now on the story's first and last cards, and on the 404 page) has Ocean text instead of white, which was too faint to read easily (2.3:1).
- The framework diagram stacks below 960 px instead of 768 px, the header hides its two text links below 600 px instead of 480 px, and it is tighter at 360 px and below. The page used to scroll sideways at those widths.
- `#learn`, `#explore-the-framework` and other anchors land just below the sticky header instead of under it.
- The language `<select>` is now a menu of real links that looks the same when closed. At 480 px and below it shows the language code, because the old one was wider than the screen and made the page scroll sideways.
- Wheel labels in non-Latin scripts use the page's font, and labels too long for their segment (Indonesian) shrink to fit.
- Arabic text inside the framework diagram and chat mockups runs right to left, so punctuation sits on the correct side.
- Each language has its own URL, title and description.
