# Native review of the translations

| Locales | Where the strings came from |
|---|---|
| ar zh fr hi id pt ru es sw am as bn | Copied unchanged from the previous site. Whether they had a native review is not recorded here. New and machine-assisted: the page title and description, and the "Skip to content" and "Language" labels. |
| fa my nl ur vi | Machine-assisted, December 2026, reusing the framework wording published on openbiblestories.org. **No native speaker has reviewed them.** |
| All 17 non-English locales | The Tano story at the top of the home page (`home.json`, `world`, about 50 strings per locale). Machine-assisted, December 2026, checked by a second AI reviewer. **No native speaker has reviewed them.** |

To ask for a review, write a sheet for a native reader (about 125 strings, the Tano story included):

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

### The Tano story (`home.json`, `world`)

The Tano story strings below were added after that pass and translated by AI. They were not part of the review recorded in translation-review.md.

For every locale: do the spellings of Mai, Jima and Talu work, and does the text read well aloud? Seven-episode dubs exist for **ar bn es fa fr hi id pt ru sw**; nobody has compared the names and episode titles here with the audio.

- **am** Does "ማይ" (Mai) read as a place, and "ጂማ" as something other than the city of Jimma? Is "መልእክት" (message) right for "meaning" in `sections[3]`, where "ትርጉም" would also mean "translation"?
- **ar** Does "البشارة" (Good News) suggest the Annunciation? Is "إرسالية الله" right for God's mission, or "مهمة الله"?
- **as** Should "church" be "মণ্ডলী" rather than "গীৰ্জা", which can suggest the building? This affects the whole site. Does "মাই" read as a place?
- **bn** Is "মাঈ" safe for Mai (it sounds like a colloquial word for "breast")? "জল" or "পানি" for water?
- **es** Is "los hermanos de Mai" inclusive enough? Is it clear that "un idioma usado para el comercio" is a shared second language?
- **fa** "خبر خوش", "مژده" or "بشارت" for Good News? Should "مردم تانو" (the people) be "ایمانداران تانو" (the believers), so that the church is the one who acts?
- **fr** Do "à Mai", "les Mai" and "les Tano" read well? Is "langue véhiculaire" (trade language) widely understood?
- **hi** Does "माई" (also "mother" or "old woman") read as a place? Is "मिशन" the church's word for God's mission?
- **id** Does "membagikan terjemahan Alkitab" in `sections[8]` also cover passing on the work, not only the finished text? Is "Saudara" right in the two quotations?
- **my** Is "မာအီ" right for Mai? Does "သာသနာတော်" work for God's mission, given its Buddhist use? Does "လူထု" (your people) sound political?
- **nl** Does "Bijbelvertaling doorgeven" sound natural for passing on the work? "kerk" or "gemeente" for the local church?
- **pt** "os Tano" and "os Mai", or "a igreja de Mai"? The wording is Brazilian: is it acceptable for Portugal, Angola and Mozambique?
- **ru** Is "служители" right for church leaders, or does it suggest clergy? Does "наставлять" (guide) sound like teaching from above?
- **sw** "tano" also means "five": do "kanisa lililoko Tano" and "Hadithi za Tano" stay clear? Is "Tunashirikishaje?" clear for "How do we share?"
- **ur** Does "مائی" (also "old woman" or "maidservant") read as a place? Does "بانٹنا" (share) sound like "divide"?
- **vi** Does "Tin Lành" in `sections[1]` read as "Protestantism" rather than "Good News"? Is "anh em" right in the quotations, or "anh chị em"? Is "Chúa" clear for God in the short label `sections[9].label`?
- **zh** Could "通用语" (trade language) be taken to mean Mandarin? Does "带领" (guide) suggest authority over the other churches?
