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

## Questions for reviewers

An AI review in December 2026 raised these about strings that came from the previous site. They were **not** changed.

- **ru** `activities.title` says "six stages" rather than "six activities"; `deeper.items[1].title` reads as "ecclesiastical" rather than "church-based".
- **ar** `deeper.items[1].title`: the same "ecclesiastical" nuance.
- **zh** `hero.desc` loses "for understanding"; `learn.cards[2].desc` says Genesis, not Creation, to Revelation.
- **id, hi** `chat.bubble`, last line, asks what the user wants to do rather than what they want the assistant to do.
- **sw** `learn.cards[0].title`: "Hadithi za Tano" can read as "stories of five".
- **as** `church.*` uses words that suggest the church building; `deeper.items[0].desc` says "standard" where the English says "quality".
- **bn** the Check phase has one name in `why.phases` and another in `coach`, `chat` and `church`.
- **am** mixes informal and polite address.

For the new locales: **my** first (is "သစ္စာရှိသော" right for a faithful translation?), **ur** "برادری" for community, **nl** "Controleren" for the Check phase, and in all five, the UTC initials do not match the translated phase names.
