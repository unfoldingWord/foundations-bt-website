# Deploying foundationsbt.com on Cloudflare Pages

The same setup as btservant.ai (`bt-servant-site`), openbiblestories.org and translationcore.com.

## Before the cut-over (checked 2026-12-29)

- `foundationsbt.com` is served by **Netlify**. `www` 301-redirects to the apex.
- DNS is at the registrar (`registrar-servers.com`, Namecheap), not Cloudflare.
- Netlify's published deploy is **locked** (checked 2026-12-29), so merging to `main` does not change the live site. Netlify is still connected to this repository and builds it. Keep the lock until the cut-over; `netlify.toml` makes those builds produce the Astro site instead of a 404, in case it is ever unlocked.

## 1. The Pages project (created 2026-12-29)

To recreate it: Workers & Pages → Create → Pages → Connect to Git → `unfoldingWord/foundations-bt-website`, in the **unfoldingWord** account:

- Project name `foundations-bt-website` (must match `wrangler.jsonc`)
- Production branch `main`
- Build command `npm run build`, output directory `dist`, root directory: the repository root

**The film must be committed.** The host only runs `npm run build`, so everything in `public/assets/world/` (the clips, the stills and `manifest.json`) has to be in the repository. Without it the build stops with "manifest.json is missing". With the placeholder film (`"placeholder": true` in the manifest) previews build, with a warning in the log, but the production branch does not: `src/lib/world.ts` stops the build when `CF_PAGES_BRANCH` is `main`, and on a production build at Netlify. If the production branch is ever renamed, change it there too.

The first production build failed because `main` had no `package.json`, and it stays that way until the Astro site is on `main`. Every other branch gets a preview, which Cloudflare marks `noindex`.

## 2. Go live

1. Merge to `main` and wait for the production deployment. Check `foundations-bt-website.pages.dev`.
2. Pages project → **Custom domains** → add `foundationsbt.com` and `www.foundationsbt.com`. An apex domain needs its zone on Cloudflare: add the zone to the unfoldingWord account, **copy every existing record first (MX and TXT especially)**, then change the nameservers at the registrar.
3. Zone → Rules → Redirect Rules: `https://www.foundationsbt.com/*` → `https://foundationsbt.com/${1}`, 301, preserve query string.
4. Zone settings that override this repository: managed `robots.txt` **off**, AI crawler blocking **off**, Bot Fight Mode **off**.
5. Remove the domain from Netlify, disconnect the repository there, then delete `netlify.toml`.

## 3. Verify

```
curl -sI https://www.foundationsbt.com/ | grep -iE '^HTTP|^location'     # 301 → https://foundationsbt.com/
curl -sI https://foundationsbt.com/ | grep -iE '^HTTP|cache-control|vary' # 200, max-age=300, Vary: Accept
curl -s https://foundationsbt.com/robots.txt | grep -Ei '^(Disallow|Content-Signal)'  # no output
curl -s -H 'Accept: text/markdown' https://foundationsbt.com/ | head -3   # markdown
```

Then add the domain in Google Search Console and submit `https://foundationsbt.com/sitemap-index.xml`.
