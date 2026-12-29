# Foundations BT — website

Site for [foundationsbt.com](https://foundationsbt.com): a simple framework for understanding Bible translation (understand, translate, check), an initiative of unfoldingWord. Built with [Astro](https://astro.build) and deployed to Cloudflare Pages. The output is plain HTML/CSS/JS with no client framework.

The engineering follows [btservant.ai](https://github.com/unfoldingWord/bt-servant-site), [openbiblestories.org](https://github.com/unfoldingWord/obs-website) and [churchbased.bible](https://github.com/unfoldingWord/churchbased.bible): same Astro setup, URL scheme, locale files, language switcher, checks and search/AI files. The design and copy are the hand-written static page's, carried over verbatim (see "Migration").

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
npm run check:routes   # after a build: links, assets, canonicals, hreflang, JSON-LD, sitemaps, llms files, redirects
```

To try the Pages Function locally: `npx wrangler pages dev dist`.

## Layout

| Path | What it is |
|---|---|
| `src/components/pages/HomePage.astro` | The page, rendered once per locale. |
| `src/components/Wheel.astro` | The understand/translate/check wheel, drawn at build time. |
| `src/components/` | `Header`, `Footer`, `LanguageSwitcher`. |
| `src/layouts/Base.astro` | `<head>` (canonical, hreflang, Open Graph, JSON-LD, fonts), header, footer, scripts. |
| `src/i18n/` | `config.ts` (locales, URLs), `content.ts` (loader with English fallback), `{lang}/home.json` and `{lang}/ui.json`. |
| `src/data/site.ts`, `src/lib/` | Facts and builders for JSON-LD, sitemaps, `/llms.txt`, `/index.md`, `/ai/summary.json`. |
| `src/pages/` | Routes: `/`, `/{lang}/`, 404, sitemaps, markdown and JSON files. |
| `functions/index.js` | `Accept: text/markdown` on `/` gets `/index.md`. |
| `public/` | CSS, JS, images, `_headers`, `_redirects`, `robots.txt`. |

The anchors `#explore-the-framework` and `#learn` are linked from other sites. Keep them.

## Localization

18 languages: the 16 the sister sites share (en, es, fr, hi, ru, ar, zh, sw, pt, id, vi, bn, ur, fa, my, nl) plus Amharic and Assamese, which this site already had. English is at `/`, every other language at `/{lang}/`.

- English source strings are in `src/i18n/en/`. A missing key falls back to English; an empty string is deliberate (word order). Strings may carry inline HTML, which translations must keep.
- To add a string: add it to the English file, render it, then add it to each locale. To add a language: an entry in `src/i18n/config.ts`, a folder of strings, the code in `scripts/check-locales.mjs`, the count in `scripts/check-routes.mjs`, and a font pack in `scripts/build-font-css.mjs` if its script is new.
- **Language preference.** On a first visit to `/`, `public/assets/js/locale.js` sends the visitor to the copy in their browser's language. A pick from the switcher overrides that and is remembered in `localStorage` (`fbt.locale`). A prefixed URL such as `/fr/` is never redirected.
- **Fonts.** Nunito Sans and Noto Sans come from Google Fonts, as before. Other scripts get a self-hosted Noto pack, generated before each build and linked only where needed.
- ar, fa and ur are right-to-left. The framework diagram and chat mockups keep a left-to-right layout; the text inside them follows the language.
- Review status and how to run a review: `docs/native-review.md`.

## Search and AI files

Same plumbing as btservant.ai: one JSON-LD graph per page (Organization, WebSite, WebPage), reciprocal hreflang plus `x-default`, `sitemap-index.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`, `/ai/summary.json`, and an allow-all `robots.txt`. Everything is generated from the English strings. When the copy changes, update `PAGE_UPDATED` in `src/data/site.ts`.

There is no analytics: the static page had none.

## Deployment

Cloudflare Pages project `foundations-bt-website`, production branch `main`, via the Git integration. Build command `npm run build`, output `dist`. Other branches get a preview. Setup and the cut-over from Netlify are in `docs/deployment.md`.

## Migration from the static page

The repository used to hold one `index.html` whose script swapped in translations. Its markup, CSS and strings were extracted mechanically.

Verified with full-page Chromium screenshots against the live page: English, French, Spanish, Portuguese, Russian and Swahili have 0 differing pixels at 1280 and 768 px. Intended differences:

- The language `<select>` is now a menu of real links that looks the same when closed. At 480 px and below it shows the language code, because the old one was wider than the screen and made the page scroll sideways.
- Wheel labels in non-Latin scripts use the page's font, and labels too long for their segment (Indonesian) shrink to fit.
- Arabic text inside the framework diagram and chat mockups runs right to left, so punctuation sits on the correct side.
- Each language has its own URL, title and description.
