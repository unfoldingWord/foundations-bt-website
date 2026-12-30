# Native review of the translations

| Locales | Where the strings came from |
|---|---|
| ar zh fr hi id pt ru es sw am as bn | Copied unchanged from the previous site. Whether they had a native review is not recorded here. New and machine-assisted: the page title and description, and the "Skip to content" and "Language" labels. |
| fa my nl ur vi | Machine-assisted, December 2026, reusing the framework wording published on openbiblestories.org. **No native speaker has reviewed them.** |

To ask for a review, write a sheet for a native reader (about 65 strings):

```
npm run review -- vi --out=vi-review.md
npm run review -- --priority            # fa, my, nl, ur, vi
```

Read the **Current** column as a speaker, not against the English. Strings marked `[markup]` must keep their `<…>` tags. Then edit `src/i18n/{locale}/*.json`, run `npm run check:locales`, and record it:

| Locale | Reviewed by | Date |
|---|---|---|
| (none yet) | | |

## AI review, December 2026

All 17 translated locales were reviewed and edited by AI against the wording on churchbased.bible, openbiblestories.org, btservant.ai and translationcore.com (Amharic and Assamese have no edition there, so they were checked against common church vocabulary instead). This does not replace a native review. [translation-review.md](translation-review.md) records, per locale, the form of address, the terms used against the reference sites, every string changed and why, and the questions that only a native reader can settle. Start a native review from that list.

The questions this file used to list were handled in that pass or carried into that document.
