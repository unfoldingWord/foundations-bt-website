# Translation review, December 2026

An AI review of all 17 translated locales, done on pull request 1. **No native speaker has reviewed any of this.** For each locale, two independent reviewers read the text (one against the organisation's published vocabulary, one as a reader), an editor applied the agreed changes, and a separate verifier checked every change and reverted or amended the ones that did not hold.

Reference vocabulary: unfoldingword.org is English only, so it set the meaning and tone of the English terms. The per-language comparison is with churchbased.bible, openbiblestories.org, btservant.ai and translationcore.com, which exist in every locale here except Amharic and Assamese. Those sites are partly machine-translated too, so agreement with them shows consistency, not correctness.

English: one change, the serial comma in `church.heading` ("understand, translate, and check"), to match the rest of the page.

| Locale | Strings changed | Form of address after the edit |
|---|---|---|
| es (Spanish (Latin America, es-MX)) | 27 | Form of address: informal singular "tú" in every string of both files (Conoce, Comunica, Confirma, Descubre, Aprende, Prueba, Únete, "te ayuda", "tu idioma", "Solo tienes que preguntar", "Si deseas", "Descubrirás"). There is no "usted" or "vosotros" form anywh… |
| fr (French) | 11 | Form of address: formal "vous" in every string of both files. Reader-facing imperatives are in the vous form (Commencez, Découvrez, Apprenez, Essayez, Rejoignez, Choisissez) and buttons use the infinitive (Commencer à apprendre, Voir la série, Suivre le cours,… |
| hi (Hindi) | 22 | Form of address: polite second person (आप, आपका, आपकी) with the neutral-polite imperative in -एँ/-ें (समझें, जानें, आज़माएँ, देखें, जुड़ें) in every string of both files. I found no तुम/तू forms and no mixing after reading the whole final text. BT Servant spea… |
| ru (Russian) | 23 | Form of address: polite plural «вы» in lower case with plural imperatives (Узнайте, Передайте, Подтвердите, Откройте, Учитесь, Начните, Изучайте, Попробуйте, Присоединяйтесь), and infinitives for the six activity titles and descriptions and for buttons (Начать… |
| ar (Arabic (Modern Standard)) | 14 | Form of address: second person masculine singular, used generically (imperatives افهم، تَرجِم، تحقّق، ابدأ، جرّب، شاهد، اكتشف; possessive ـك). Arabic has no tu/vous split; this singular is the normal form for web copy and is what the sibling sites use in body … |
| zh (Chinese (Simplified)) | 13 | Form of address: informal 你 in every string of home.json and ui.json; 您 occurs 0 times in both (programmatic count), so address is consistent. Sibling sites, fetched 2026-12-30, are split: |
| sw (Swahili) | 22 | Swahili has no formal/informal pronoun; the choice is singular versus plural address. After the edits every string addresses one reader in the singular (Jifunze, Anza, Gundua, Hakikisha, Tazama, Jaribu, hukusaidia, lugha yako); the single plural imperative (Gu… |
| pt (Portuguese (Brazil)) | 8 | Form of address: Brazilian "você" with third-person imperatives (Aprenda, Comece, Descubra, Experimente, Conheça, veja) in every string of home.json and ui.json. There is no "tu", no "o senhor", and no "-lo/-la" object pronoun for the reader left anywhere. The… |
| id (Indonesian) | 14 | Form of address: formal second person "Anda" in every string of both files, with polite bare or -lah imperatives (Pelajari, Mulailah, Belajarlah, Coba, Tanyakan saja). In the chat mockup the assistant says "Saya" and inclusive "kita". A search of both files fi… |
| vi (Vietnamese) | 5 | Form of address: "bạn" (neutral, friendly second person) in every string of both files, with the chat assistant speaking as "tôi". I read all strings cold and found no "quý vị", "anh chị em", "các bạn" or any other second-person form, so address is consistent.… |
| bn (Bengali) | 22 | Form of address: formal second person আপনি with polite -উন / -ন imperatives (শুরু করুন, দেখুন, জানুন, শিখুন, বেছে নিন, যান) in every string of both files; no তুমি/তুই anywhere, including the chat mockup, where the user also addresses the bot politely (সাহায্য … |
| ur (Urdu) | 17 | Form of address: polite آپ with the polite imperative in -یں throughout both files (سمجھیں، جانیں، دیکھیں، آزمائیں، شامل ہو جائیں، پوچھیں). I found no تم/تو forms and no mixing on a cold read of every string. BT Servant speaks of itself in the masculine (کر سک… |
| fa (Persian (Farsi)) | 12 | Form of address: polite second person plural (شما, imperatives in ـید) in every string of both files. After the editor's change to chat.userMessage there is no informal singular left. I read both files in full and found no mixed forms. |
| my (Burmese) | 10 | Form of address: Burmese has no tu/vous split, so register shows in the pronoun and the sentence endings. The locale uses the neutral-polite သင် / သင့် / သင်၏ throughout, polite imperatives in -ပါ, and literary body copy in -ပါသည် / -သည်. BT Servant calls itse… |
| nl (Dutch) | 6 | Form of address: informal singular je/jij/jouw with singular imperatives (Begin, Bekijk, Probeer, Leer, Zorg, Kies) in every string of both files. I read both files in full after the edits: no "u/uw" and no "jullie", so address is consistent. All four Dutch si… |
| am (Amharic) | 28 | Form of address: the polite second person (እርስዎ) throughout. I re-read every string and found no remaining informal singular or plural forms; activity titles and descriptions use the neutral verbal noun. The formality and the Protestant vocabulary (ቅዱሳት መጻሕፍት,… |
| as (Assamese) | 21 | Form of address: polite second person throughout (আপুনি / আপোনাক / আপোনাৰ, imperatives in -ক: কৰক, চাওক, জানক, শিকক, যোগ দিয়ক, বাছক). I read every string in both files after the edits and found no তুমি or তই forms, so address is consistent. Activity titles an… |

## es: Spanish (Latin America, es-MX)

**Register.** Form of address: informal singular "tú" in every string of both files (Conoce, Comunica, Confirma, Descubre, Aprende, Prueba, Únete, "te ayuda", "tu idioma", "Solo tienes que preguntar", "Si deseas", "Descubrirás"). There is no "usted" or "vosotros" form anywhere, so address is consistent. Buttons and the six activity descriptions use the infinitive (Comenzar a aprender, Hacer que..., Asegurar...), which is normal Spanish interface style and does not conflict.

Sibling sites, fetched 2026-12-30: churchbased.bible/es/ (home, about, training, research), openbiblestories.org/es/ (home, translate) and btservant.ai/es/ use "tú"; translationcore.com/es/ uses "usted" ("Traduzca las Escrituras a su idioma"). "Tú" matches the main reference site and is warm and respectful enough for Latin American pastors and believers in evangelical settings. A human should confirm that for older or more formal church leaders.

Religious vocabulary is the ordinary evangelical set (las Escrituras, la Palabra de Dios, discipulado, evangelización, iglesias locales, "la iglesia" as people). Nothing reads as corporate or academic. Typography is correct: opening ¿ ¡ present, accents correct, no mojibake.

Casing is the remaining unevenness. Headings and buttons are sentence case, as on the siblings. The six activity titles, "La Serie Tano", "Curso en Video de Foundations BT" and "Traducción Bíblica Basada en la Iglesia" keep capitals as names; the activity titles and the last one are published that way on openbiblestories.org/es/translate/ and churchbased.bible/es/.

I did not render the page and did not fetch unfoldingword.org (English only; no decision here depended on it).

**Verifier's summary.** The editor's Spanish edits largely hold up: of 27 changed strings I kept 25, amended 2, and made no additional fixes. The real diff matches the report. Structural checks pass: the tag/newline script prints OK for both files, every string is markup-identical to HEAD, and `scripts/check-locales.mjs` reports all checks passed.

**Amended**
- **`deeper.items[1].desc`**: the ending is back to "lideran este trabajo". The editor said churchbased.bible/es/ has the church "toma la iniciativa"; that phrase is not on the four pages I fetched, which say "la iglesia dirige la traducción". "Tomar la iniciativa" is also weaker than "leading the way". The restored "más" and "bíblica" stay.
- **`chat.bubble`**: the last line is back to "¿Cuál de estas opciones te gustaría que hiciera?". "Cosas" lowered the register and the original was not an error. The other two fixes in that string stay.

**Kept, but a human must decide**
- **"idioma" → "lenguaje"** in the Approve Language Use title, its description and the Check phase description. I think "lenguaje" is the better Spanish, but openbiblestories.org/es/translate/ still publishes "idioma", so the two sites now disagree on a framework term. The three strings must change or revert together.
- **"Tu guía de traducción"** for "Your Translation Coach". No sibling site has a word for "coach", and "guía" can read as a guidebook.

**Register**: informal "tú" throughout, with no mixing; this matches churchbased.bible/es/, openbiblestories.org/es/ and btservant.ai/es/ (translationcore.com/es/ uses "usted"). Phase names Comprender / Traducir / Verificar are identical everywhere they appear, and the UTC line now carries "(por sus siglas en inglés)".

Confidence is medium: I am an AI, not a native es-MX reader, and I did not render the page. A native check is essential for the "lenguaje" decision, the coach label and whether "tú" suits older or more formal leaders.

Files: /home/user/foundations-bt-website/src/i18n/es/home.json (edited), /home/user/foundations-bt-website/src/i18n/es/ui.json (unchanged by me).

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | traducción bíblica | traducción bíblica / Traducción Bíblica (churchbased.bible/es/); "traducción de la Biblia" also appears on its research page | yes | One rendering throughout. |
| Church-Based Bible Translation | Traducción Bíblica Basada en la Iglesia (title); "modelo de traducción bíblica basado en la iglesia" (description) | Traducción Bíblica Basada en la Iglesia (churchbased.bible/es/, every page) | yes | "Basado" agrees with "modelo" in the description, which is correct. |
| Understand / Translate / Check | Comprender / Traducir / Verificar | Comprender, traducir, verificar (openbiblestories.org/es/translate/); "comprender, traducir y revisar" (translationcore.com/es/) | yes | Identical in the wheel, coach.desc, chat.botResponse, church.heading and meta.description. 10, 8 and 9 characters, unchanged from HEAD. translationcore.com/es/ differs with "Revisar". |
| UTC | UTC (por sus siglas en inglés) | Not used on any of the eight sibling pages fetched | yes | The Spanish names spell C-T-V; the gloss tells the reader why the letters do not match. |
| Share Scripture | Compartir las Escrituras | Compartir las Escrituras (openbiblestories.org/es/translate/) | yes |  |
| Learn Meaning | Comprender el Significado | Comprender el Significado (openbiblestories.org/es/translate/) | yes | Reuses the phase word "Comprender" for an activity; published that way, so left. |
| Approve Language Use | Aprobar el Uso del Lenguaje | Aprobar el Uso del Idioma (openbiblestories.org/es/translate/) | **no** | Deliberate departure: "lenguaje" is the wording, "idioma" is a tongue. The sibling term is ambiguous rather than plainly wrong, so a human must choose and make both sites agree. |
| Confirm Faithfulness | Confirmar la Fidelidad | Confirmar la Fidelidad (openbiblestories.org/es/translate/) | yes |  |
| Communicate Meaning | Comunicar el Significado | Comunicar el Significado (openbiblestories.org/es/translate/) | yes |  |
| Record Translation | Registrar la Traducción | Registrar la Traducción (openbiblestories.org/es/translate/) | yes |  |
| faithful / faithfully / faithfulness | fiel / fielmente / fidelidad | "traducir fielmente las Escrituras" (churchbased.bible/es/); "con fidelidad y claridad" (translationcore.com/es/) | yes |  |
| clear, natural | clara, natural / natural y claro | "natural y claro" (openbiblestories.org/es/translate/) | yes |  |
| Scripture | las Escrituras | las Escrituras (all four sibling sites) | yes |  |
| God's Word | la Palabra de Dios | la Palabra de Dios (churchbased.bible/es/, btservant.ai/es/) | yes |  |
| the church / the Global Church | las iglesias, iglesias locales, la iglesia global | la iglesia, iglesias locales, "la iglesia global" (churchbased.bible/es/research/) | yes | Always people, never a building; lower case as on the reference site. |
| local churches are leading the way | las iglesias locales lideran este trabajo | "la iglesia dirige la traducción", "dirigido por la iglesia" (churchbased.bible/es/) | yes | Same sense, different verb. "Dirigen" would match the reference site word for word; "lideran" is the original wording and natural in Latin America. |
| community | la comunidad | la comunidad (churchbased.bible/es/) | yes |  |
| heart language | lengua materna | "lengua materna" (openbiblestories.org/es/translate/); "lenguas maternas" and "el idioma de su corazón" (churchbased.bible/es/) | yes | The reference site uses both; "lengua materna" is the plainer one. |
| framework | marco | "El marco de Foundations BT" (openbiblestories.org/es/translate/) | yes |  |
| principles | principios | No distinct sibling term found | yes |  |
| discipleship and evangelism | el discipulado y la evangelización | "recursos de discipulado" (churchbased.bible/es/about/); no sibling term found for evangelism | yes | "Evangelismo" is also common in Latin American evangelical churches; either is acceptable. |
| Start Learning | Comenzar a aprender | No direct equivalent on the siblings | yes | Identical in hero, church section and nav. |
| Your Translation Coach | Tu guía de traducción | "asistente", "orientación confiable", mode "Capacitador" (btservant.ai/es/) | **no** | No sibling uses a word for "coach". "Guía" fits "conversación guiada" but can read as a guidebook. |
| Open Bible Stories | Open Bible Stories | Open Bible Stories, left in English (openbiblestories.org/es/) | yes |  |
| freely available | disponibles gratuitamente | "gratuitos", "libres para usar, compartir y adaptar", "compartirlas libremente" (siblings use both) | yes | Says "at no cost"; it does not carry the open-licence sense. |

**Changes (27)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.title` | Foundations BT — La Traducción Bíblica Comienza con la Comprensión | Foundations BT — La traducción bíblica comienza con la comprensión | English Title Case; Spanish capitalises only the first word and proper nouns, and the sibling sites use sentence case. Both reviewers. |
| `home:meta.description` | Un marco sencillo para entender la traducción bíblica: comprender, traducir y verificar. Comienza con videos narrativos gratuitos, conversación guiada y un curso en video. | Un marco sencillo para entender la traducción bíblica: comprender, traducir y verificar. Comienza con videos gratuitos en forma de historia, una conversación guiada y un curso en video. | New machine-assisted string. "conversación guiada" without an article broke the list; "videos narrativos" is technical wording for "story videos". |
| `home:hero.before` | La Traducción Bíblica Comienza con la | La traducción bíblica comienza con la | Title Case in the main heading. Trailing space kept. |
| `home:hero.highlight` | Comprensión | comprensión | Last word of the hero sentence; a common noun is lower case in Spanish. |
| `home:hero.ctaStart` | Comenzar a Aprender | Comenzar a aprender | Title Case on a button. Kept identical to church.cta and ui.json nav.start. |
| `home:hero.ctaExplore` | Explorar el Marco | Explorar el marco | Title Case; capitalised "Marco" also reads as the man's name. openbiblestories.org/es/translate/ writes "El marco de Foundations BT". |
| `home:why.phases[0].desc` | Conoce el significado de las Escrituras — lo que el texto significaba para su audiencia original. | Conoce el significado de las Escrituras: lo que el texto significaba para su audiencia original. | A single spaced em dash as a pause is English punctuation; Spanish introduces the explanation with a colon. |
| `home:why.phases[2].desc` | Confirma la fidelidad y aprueba el uso del idioma para que la comunidad confíe en la traducción. | Confirma la fidelidad y aprueba el uso del lenguaje para que la comunidad confíe en la traducción. | "Idioma" is a tongue (Spanish, Zeme); "aprobar el uso del idioma" reads as authorising a language. The sense is the wording, "lenguaje". Follows the activity title. |
| `home:activities.title` | Las Seis Actividades del Marco | Las seis actividades del marco | Title Case heading; "del Marco" reads as "of Marco". |
| `home:activities.items[2].title` | Aprobar el Uso del Idioma | Aprobar el Uso del Lenguaje | Same point: "lenguaje" is how language is used; "idioma" is a tongue. This departs from the wording published on openbiblestories.org/es/translate/, which should be changed to match or this reverted. |
| `home:activities.items[2].desc` | Asegurar que el idioma sea natural y claro. | Asegurar que el lenguaje sea natural y claro. | A tongue is not "natural and clear"; the wording of a translation is. |
| `home:learn.heading` | Cuatro Formas de Empezar | Cuatro formas de empezar | Title Case heading. |
| `home:learn.cards[0].desc` | Descubre los fundamentos de la traducción bíblica en The Tano Story Series: When the Church Translates — siete videos narrativos y cautivadores de unos cinco minutos cada uno, disponibles en 12 idiomas. | Descubre los fundamentos de la traducción bíblica en The Tano Story Series: When the Church Translates , siete videos cautivadores en forma de historia, de unos cinco minutos cada uno y disponibles en 12 idiomas. | "videos narrativos y cautivadores" joins a technical adjective with an emotive one; "en forma de historia" is plain. The English spaced dash is replaced by a comma (a colon would follow the colon already inside the title). |
| `home:learn.cards[0].cta` | Ver la Serie | Ver la serie | Title Case on a button. |
| `home:learn.cards[2].cta` | Explorar las Historias | Explorar las historias | Title Case on a button. |
| `home:learn.cards[3].cta` | Ver el Curso | Ver el curso | Title Case on a button. |
| `home:coach.label` | Tu Entrenador de Traducción | Tu guía de traducción | "Entrenador" is first a sports coach or gym trainer. No sibling site uses it; btservant.ai/es/ says "asistente" and "orientación confiable". "Guía" fits the "conversación guiada" that follows. Displayed in capitals by CSS, so casing is invisible. |
| `home:coach.desc` | Aprende traducción bíblica mediante una conversación guiada. BT Servant te ayuda a comprender, traducir y verificar con orientación confiable, justo cuando la necesitas. Solo pregunta. Prueba BT Servant en WhatsApp, Tele… | Aprende sobre la traducción bíblica mediante una conversación guiada. BT Servant te ayuda a comprender, traducir y verificar con orientación confiable, justo cuando la necesitas. Solo tienes que preguntar. Prueba BT Serv… | "Solo pregunta" can be read as "only a question"; "Solo tienes que preguntar" is how a speaker says "Just ask". "Aprende traducción bíblica" sounds like a school subject. |
| `home:chat.bubble` | Estoy aquí para ayudarte con tareas generales de traducción bíblica. Esto es lo que puedo hacer: Resumir un pasaje: Libros, capítulos o versículos. Orientación del proceso FIA: Explicar o aplicar los pasos. Ayudas de tra… | Estoy aquí para ayudarte con tareas generales de traducción bíblica. Esto es lo que puedo hacer: Resumir un pasaje: Libros, capítulos o versículos. Orientación sobre el proceso FIA: Explicar o aplicar los pasos. Ayudas d… | Three small fixes, markup untouched: wrong preposition ("del" says the process's own guidance); missing article in menu-style Spanish; one does not "do" an option, so "cosas". Verifier amended: Kept "Orientación sobre el proceso FIA" and "Establecer el idioma de respuesta". Restored "opciones" in the last line: "cosas" is vaguer and more childlike than the original, which was not an error, so that… |
| `home:chat.botResponse` | ¡Bienvenido! Soy BT Servant , tu asistente de traducción bíblica. 🙂 ¡Me encantaría ayudarte a traducir Juan 3:16 ! Antes de comenzar la traducción, necesito guiarte primero por la etapa de Comprender . Esta es una parte… | ¡Bienvenido! Soy BT Servant , tu asistente de traducción bíblica. 🙂 ¡Me encantaría ayudarte a traducir Juan 3:16 ! Antes de comenzar la traducción, necesito guiarte primero por la etapa de Comprender . Esta es una parte… | The list that follows is Comprender / Traducir / Verificar, which does not spell UTC, and UTC in Spanish is the time standard. No sibling page uses Spanish initials, so a short gloss is the least confusing handling. Also: colon instead of the English spaced dash, and "a fondo" for the calque "profundamente". Markup, emoji and "Juan 3:16" unchanged. |
| `home:church.label` | Únete a la Iglesia Global | Únete a la iglesia global | churchbased.bible/es/research/ writes "la iglesia global" in lower case, and "la iglesia" is lower case across that site. |
| `home:church.heading` | En todo el mundo, las iglesias trabajan juntas para comprender, traducir y verificar, con el fin de compartir la Palabra de Dios. | En todo el mundo, las iglesias trabajan juntas para comprender, traducir y verificar, y así compartir la Palabra de Dios. | "Con el fin de" is administrative language and stacks a second purpose clause on "para"; "y así" is warmer. |
| `home:church.cta` | Comenzar a Aprender | Comenzar a aprender | Title Case on a button; identical to hero.ctaStart and nav.start. |
| `home:deeper.desc` | Foundations BT es solo el comienzo. Si deseas profundizar más, estos dos recursos exploran a fondo los principios y la práctica de la traducción bíblica. | Foundations BT es solo el comienzo. Si deseas seguir aprendiendo, estos dos recursos exploran a fondo los principios y la práctica de la traducción bíblica. | The label directly above already says "¿Quieres profundizar más?"; the same phrase was repeated, then "a fondo" said it a third time. |
| `home:deeper.items[1].desc` | Conoce el modelo de traducción basado en la iglesia y cómo las iglesias locales lideran este trabajo. | Conoce más sobre el modelo de traducción bíblica basado en la iglesia y cómo las iglesias locales lideran este trabajo. | The Spanish dropped "Bible" and "more". "Conoce más" is the call to action on churchbased.bible/es/, and that site says the church "toma la iniciativa" for leading. Verifier amended: Kept the restored "más" and "bíblica" ("Conoce más" is verified on churchbased.bible/es/). Reverted the ending. The editor's claim that churchbased.bible says the church "toma la iniciativa" is not supported: on the f… |
| `ui:nav.framework` | El Marco | El marco | Title Case; "El Marco" alone in a menu reads as a person's name. |
| `ui:nav.start` | Comenzar a Aprender | Comenzar a aprender | Title Case on a button; identical to hero.ctaStart and church.cta. |

**Questions for a native reviewer**

- "Aprobar el Uso del Lenguaje" / "que el lenguaje sea natural y claro" / "aprueba el uso del lenguaje": does "lenguaje" read better than "idioma" to an es-MX pastor? openbiblestories.org/es/translate/ still says "idioma" in all three places. Either update that page or revert these three strings together so the two sites agree.
- coach.label: is "Tu guía de traducción" right for "Your Translation Coach"? It can read as a guidebook. Alternatives: "Tu asistente de traducción" (matches the chat mockup and btservant.ai/es/), "Tu capacitador", "Tu acompañante".
- deeper.items[1].desc: "lideran este trabajo" (restored original) or "dirigen este trabajo", to match churchbased.bible/es/ ("la iglesia dirige la traducción")?
- UTC in the chat mockup: keep "UTC (por sus siglas en inglés)" or drop the initials ("El proceso que utilizo tiene tres pasos:")? What does the real BT Servant say in Spanish?
- "¡Bienvenido!" in the chat mockup is masculine. Keep it as the standard greeting, or use the neutral "¡Te doy la bienvenida!"?
- footer.license: "disponibles gratuitamente" (at no cost) or "disponibles libremente" (free to use, adapt and share, as the siblings say of open licences)?
- Is "tú" right for the whole audience, including older or more formal church leaders? translationcore.com/es/ uses "usted"; the other three siblings use "tú".
- Casing: the six activity titles and "Curso en Video de Foundations BT" keep capitals as names while headings and buttons are now sentence case. Is that mix acceptable, or should the activity titles go to sentence case on both sites?
- Third phase: "Verificar" here and on openbiblestories.org, but "revisar" on translationcore.com/es/. Which should the organisation standardise on?
- activities.items[1].title "Comprender el Significado" reuses the phase name for the activity "Learn Meaning". Acceptable, or "Conocer el Significado" on both sites?
- Does the Tano series have an official Spanish title? The description keeps the English title in italics and the card says "La Serie Tano".
- "evangelización" or "evangelismo" for the Open Bible Stories card?
- Rendering was not checked: confirm the longer UTC line fits the chat bubble, that lower-case "Únete a la iglesia global" looks right as a section label, and that the meta description (about 186 characters) is acceptable.

## fr: French

**Register.** Form of address: formal "vous" in every string of both files. Reader-facing imperatives are in the vous form (Commencez, Découvrez, Apprenez, Essayez, Rejoignez, Choisissez) and buttons use the infinitive (Commencer à apprendre, Voir la série, Suivre le cours, Essayer BT Servant), which is normal French interface practice. The single "tu" at HEAD (the mock user message) is now "Aidez-moi", so the chat mockup is consistent with itself.

Sibling sites: the five pages I fetched (churchbased.bible/fr/, openbiblestories.org/fr/, openbiblestories.org/fr/translate/, btservant.ai/fr/, translationcore.com/fr/) all use vous; a search for tu/toi/ton/tes found none. I read only these five pages, not the deeper sub-pages.

Suitability: the religious vocabulary is ordinary Francophone Protestant and evangelical usage (les Écritures, la Parole de Dieu, Église with a capital for the people and for congregations as on churchbased.bible/fr/, Jean, Apocalypse, formation de disciples, évangélisation). The tone is plain and respectful, not academic or corporate, and suits pastors and church leaders. Typography is consistent: U+00A0 before : ! ?, as on churchbased.bible/fr/.

Limits: I am an AI, not a native speaker. Judgements of naturalness, especially for African Francophone churches, need a human reader.

**Verifier's summary.** All nine reported French edits are sound and I kept every one; I made no further changes to `/home/user/foundations-bt-website/src/i18n/fr/home.json` or `ui.json`.

- **Diff versus report:** the real `git diff` matches the editor's report exactly — 11 string values in `home.json` and one in `ui.json`.
- **Reference checks:** I re-fetched churchbased.bible/fr/, openbiblestories.org/fr/, openbiblestories.org/fr/translate/, btservant.ai/fr/ and translationcore.com/fr/. Every citation the editor relied on is there: the model name "Traduction de la Bible par l'Église locale", "formation de disciples", "Toute traduction fidèle repose sur…", the libre/librement licence wording, vous address, and U+00A0 before ! and ?.
- **Structure:** the structural script prints OK for both files. The tag sequence and emoji are identical to HEAD, and `check-locales` reports "All locale checks passed". There are 13 no-break spaces before : ! ? and no ordinary ones.
- **Cold read:** I found no mixed address, no term used two ways, and no spelling or punctuation error, so there are no additional fixes.

Confidence is medium. I am an AI, not a native speaker, and I read five sibling pages, not their sub-pages. A Francophone reader, ideally from the African church context, should settle these before sign-off:

- **UTC:** whether the chat mockup keeps the initials with the English gloss or drops them.
- **Licence line:** whether the footer should also say "gratuitement".
- **Verse reference:** "Jean 3:16" or "Jean 3.16".
- **Heart language:** "langue maternelle" or "langue du cœur".

The gloss adds about 40 characters to the narrow chat bubble and I did not render it (the build was out of scope).

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | traduction biblique (running text); traduction de la Bible (in the church-based model name and its card) | churchbased.bible/fr: traduction de la Bible; translationcore.com/fr: traduction biblique; btservant.ai/fr: implied by "assistant de traduction biblique" style wording | yes | Both forms are natural and both appear on the sibling sites. The split is deliberate: the adjective form in general text, the full form only where it echoes the churchbased.bible name. |
| Church-Based Bible Translation | Traduction de la Bible par l'Église locale | churchbased.bible/fr title and header: Traduction de la Bible par l'Église locale (the site also uses the English initials CBBT) | yes | translationcore.com/fr varies it ("traduction centrée sur l'Église", "portée par l'Église locale"); the linked site's own name is the right one for this card. |
| Understand / Translate / Check | Comprendre / Traduire / Vérifier | openbiblestories.org/fr/translate/: Comprendre, Traduire, Vérifier | yes | Same three words on the wheel, in meta.description, coach.desc, the chat list and church.heading. Each is 8 to 10 characters, within the wheel limit. |
| Six activity titles | Partager les Écritures; Comprendre le sens; Valider l'usage de la langue; Confirmer la fidélité; Communiquer le sens; Enregistrer la traduction | openbiblestories.org/fr/translate/: the same six titles | yes | The four I matched in the fetched text are word for word; the descriptions I compared also match. |
| faithful / faithfulness | fidèle / fidèlement / fidélité | openbiblestories.org/fr/translate/: "Toute traduction fidèle"; churchbased.bible/fr: "traduire fidèlement les Écritures" | yes |  |
| clear, natural | claire, naturelle | openbiblestories.org/fr/translate/: "de façon claire, naturelle et fidèle" | yes |  |
| Scripture | les Écritures | churchbased.bible/fr and openbiblestories.org/fr/translate/: les Écritures | yes |  |
| God's Word | la Parole de Dieu | churchbased.bible/fr: "sa Parole", "la Parole" | yes |  |
| the church / the Global Church | l'Église mondiale; des Églises; les Églises locales | churchbased.bible/fr: l'Église, l'Église locale, les Églises (capital É); openbiblestories.org/fr: "les églises" (lower case) | yes | Follows churchbased.bible/fr capitalisation. Always the people, never a building. The sibling sites are not consistent with each other on the capital. |
| community | la communauté | openbiblestories.org/fr/translate/: "votre communauté" | yes |  |
| heart language | langue maternelle | openbiblestories.org/fr/translate/: "langue maternelle"; churchbased.bible/fr footer: "la langue de leur cœur" | yes | Matches the framework text it is copied from; the sibling sites differ, so this is a question for the reviewer. |
| framework | cadre | openbiblestories.org/fr/translate/: "Le cadre Foundations BT" | yes |  |
| principles | principes (trois principes fondamentaux) | openbiblestories.org/fr/translate/ says "trois étapes" in the equivalent sentence | yes | The French follows this site's English ("three foundational principles"); the chat mockup says "étape" for "phase", again mirroring the English. |
| discipleship and evangelism | la formation de disciples et l'évangélisation | openbiblestories.org/fr: "l'évangélisation et la formation de disciples"; churchbased.bible/fr: "formation de disciples" | yes |  |
| Start Learning | Commencer à apprendre | openbiblestories.org/fr: "Commencer à traduire", "Commencer à créer"; churchbased.bible/fr: "Commencer" | yes | Identical in hero, nav and church section. |
| Open Bible Stories | Open Bible Stories (not translated) | openbiblestories.org/fr: title kept in English | yes |  |
| UTC (chat mockup) | UTC (de l'anglais Understand, Translate, Check) | No sibling page fetched uses UTC or any French initials | **no** | Nothing to align with. The gloss is the least confusing handling short of dropping the initials, which is an owner decision. |
| John 3:16 | Jean 3:16 | No reference found on the pages fetched | yes | The book name is standard. I did not check the verse separator against a printed French Bible. |

**Changes (11)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | Un cadre simple pour comprendre la traduction biblique : comprendre, traduire et vérifier. Commencez avec des vidéos narratives gratuites, une conversation guidée et un cours vidéo. | Un cadre simple pour comprendre la traduction biblique : comprendre, traduire et vérifier. Commencez avec des vidéos narratives gratuites, une conversation guidée et un cours vidéo. |  |
| `home:why.heading` | Tout processus fidèle de traduction biblique repose sur trois principes fondamentaux. | Tout processus de traduction biblique fidèle repose sur trois principes fondamentaux. | In French it is the translation that is "fidèle", not the process. The rest of the page says "une traduction biblique fidèle" and openbiblestories.org/fr/translate/ says "Toute traduction fidèle repose sur…". Both reviewers agreed. |
| `home:learn.cards[2].desc` | Commencez avec 50 récits bibliques, de la Création à l'Apocalypse. Une ressource simple et puissante pour le discipulat et l'évangélisation. | Commencez avec 50 récits bibliques, de la Création à l'Apocalypse. Une ressource simple mais puissante pour la formation de disciples et l'évangélisation. | "Discipulat" is a recent anglicism. openbiblestories.org/fr describes this same resource as "pour l'évangélisation et la formation de disciples" and churchbased.bible/fr says "ressources de formation de disciples" (both confirmed this session). "Mais" restores the contrast of "simple yet powerful". |
| `home:chat.bubble` | Je suis ici pour vous aider dans les tâches générales de traduction biblique. Voici ce que je peux faire : Résumer un passage : Livres, chapitres ou versets. Conseils sur le processus FIA : Expliquer ou appliquer les éta… | Je suis là pour vous aider dans les tâches générales de traduction biblique. Voici ce que je peux faire : Résumer un passage : Livres, chapitres ou versets. Conseils sur le processus FIA : Expliquer ou appliquer les étap… | "Je suis là pour" is the idiomatic French for "I'm here to"; "je suis ici pour" is a word-for-word rendering. The list and markup are unchanged apart from no-break spaces before the six colons and the question mark. |
| `home:chat.userMessage` | Aide-moi à traduire Jean 3:16 | Aidez-moi à traduire Jean 3:16 | The only "tu" on the page; the bot answers in "vous" in the same mockup. One form of address for the locale. |
| `home:chat.botResponse` | Bienvenue ! Je suis BT Servant , votre assistant de traduction biblique. 🙂 J'aimerais vous aider à traduire Jean 3:16 ! Avant de nous lancer dans la traduction, je dois d'abord vous guider à travers l'étape Comprendre .… | Bienvenue ! Je suis BT Servant , votre assistant de traduction biblique. 🙂 Je serai heureux de vous aider à traduire Jean 3:16 ! Avant de nous lancer dans la traduction, je dois d'abord parcourir avec vous l'étape Compr… | Three edits, markup untouched. (1) UTC: the French phases are Comprendre / Traduire / Vérifier (C-T-V), so the reader was told the process "is called UTC" and shown three words that do not fit the letters; in French UTC also means universal time. No French sibling page uses any initials, so I did not invent "CTV"; the name stays and is glossed once with the English words. (2) "J'aimerais vous aide… |
| `home:chat.browserPlaceholder` | Comment puis-je vous aider aujourd'hui ? | Comment puis-je vous aider aujourd'hui ? |  |
| `home:deeper.label` | Envie d'aller plus loin ? | Envie d'aller plus loin ? |  |
| `home:deeper.items[1].title` | Traduction biblique fondée sur l'Église | Traduction de la Bible par l'Église locale | This card links to churchbased.bible, whose French edition calls itself exactly this in its page title, header and body (re-fetched and confirmed this session). "Fondée sur l'Église" is a calque that no sibling site uses. Both reviewers agreed. |
| `home:deeper.items[1].desc` | Découvrez le modèle de traduction fondé sur l'Église et comment les Églises locales en sont les moteurs. | Découvrez ce modèle de traduction de la Bible et comment les Églises locales ouvrent la voie. | Merged A and B. Removes the calque "fondé sur l'Église"; "ce modèle" points back to the title just above and avoids saying "Église locale" three times. Restores "Bible", which the French had dropped. "Ouvrent la voie" is the plain idiom for "leading the way"; "en sont les moteurs" read as literal engines and sounded corporate. |
| `ui:footer.license` | Toutes les ressources sont mises à disposition gratuitement sous licence CC BY-SA. | Toutes les ressources sont mises librement à disposition sous licence CC BY-SA. | "Freely available under CC BY-SA" is about freedom to use, share and adapt, not only zero price. The siblings word the licence with "libre/librement" (openbiblestories.org/fr/translate/: "Libre d'utilisation, d'adaptation et de partage sous licence CC BY-SA 4.0"; translationcore.com/fr: "sous licence ouverte, libres d'utilisation…"; both confirmed this session). |

**Questions for a native reviewer**

- UTC: the chat now reads "Le processus que j'utilise s'appelle UTC (de l'anglais Understand, Translate, Check) :" followed by Comprendre / Traduire / Vérifier. Is the English gloss acceptable for your readers, or should the initials go ("Le processus que j'utilise comporte trois étapes :")? What does BT Servant actually say in French?
- Does "Traduction de la Bible par l'Église locale" (the name used by churchbased.bible/fr) read naturally as the name of the model? It adds "locale", which the English does not say.
- Footer: "mises librement à disposition sous licence CC BY-SA" no longer says "gratuitement". Should it say both, for example "mises gratuitement et librement à disposition"?
- Scripture reference: "Jean 3:16" (colon) or "Jean 3.16" (full stop)? Which do the churches you serve write? I did not check this against a printed Bible.
- Heart language is "langue maternelle" (as on openbiblestories.org/fr/translate/), while churchbased.bible/fr says "la langue de leur cœur". Which suits this audience?
- "à travers une conversation guidée" (two places): natural, or would "par" or "au fil d'une conversation guidée" be better?
- "ce que le texte signifiait pour son public d'origine": would "pour ses premiers destinataires" sound more like Bible teaching? The same sentence is published on openbiblestories.org/fr/translate/, so both sites would need to change together.
- Meta description: "Un cadre simple pour comprendre la traduction biblique : comprendre, traduire et vérifier" repeats "comprendre", as the English repeats "understand". Acceptable, or prefer "pour découvrir la traduction biblique"?
- "sept sessions courtes": is "sessions" fine, or is "séances" more natural where you are?
- "Je serai heureux de vous aider" and "votre assistant" make the bot grammatically masculine. Acceptable?
- "Votre accompagnateur de traduction" for "Your Translation Coach": natural, or would "Votre guide" or "Votre coach" be better?
- Is there an official French title for "The Tano Story Series: When the Church Translates"? It is left in English in italics.

## hi: Hindi

**Register.** Form of address: polite second person (आप, आपका, आपकी) with the neutral-polite imperative in -एँ/-ें (समझें, जानें, आज़माएँ, देखें, जुड़ें) in every string of both files. I found no तुम/तू forms and no mixing after reading the whole final text. BT Servant speaks in the masculine first person (कर सकता हूँ, करता हूँ) consistently. Sibling sites: openbiblestories.org/hi, translationcore.com/hi and btservant.ai/hi use the same आप + -एँ imperative; churchbased.bible/hi also uses आप, sometimes with the more deferential -इए form (देखिए). The difference is small and both are respectful, so no change is needed. Religious vocabulary is standard Protestant Hindi (कलीसिया, पवित्रशास्त्र written as one word as on all sibling sites, परमेश्वर का वचन, सुसमाचार, शिष्य बनाना, यूहन्ना) and suits pastors and ordinary believers. After the edits the vocabulary level is plainer than at HEAD: the heavy words संप्रेषित, अभिलेखित, दस्तावेज़ित, शिष्यत्व and नेतृत्व are gone. मार्गदर्शित remains the most bookish word on the page. Limits: I am an AI, not a native speaker; the page was not rendered, so label fit is unchecked; unfoldingword.org was not re-fetched in this pass (English meanings taken from en/home.json).

**Verifier's summary.** All 22 reported changes are present in the real diff (/home/user/foundations-bt-website/src/i18n/hi/home.json and ui.json), and I kept every one; I made no further edits. The structural check prints OK for both files, tags, \n and the emoji are identical to HEAD, and scripts/check-locales.mjs reports "All locale checks passed" with no hi errors.

What I verified against the fetched Hindi reference pages (churchbased.bible/hi home, about, training, research, stories; openbiblestories.org/hi and /hi/translate; btservant.ai/hi; translationcore.com/hi):
- **faithful:** churchbased.bible uses विश्वासयोग्य अनुवाद and reserves विश्वसनीय for "trustworthy", which supports the change. openbiblestories.org/hi/translate still publishes the older विश्वसनीय wheel wording, so the two sites now differ.
- **Other cited terms:** मार्गदर्शित, अगुवाई, पद, व्यवहार, the Latin "Open Bible Stories" and "शिष्य बनाने / सुसमाचार सुनाने" all appear on the sites the editor cited.
- **Not attested:** मनन and दर्ज appear on none of the reference pages; those two rest on judgement.

Cold read of the final text: address is consistently आप with -एँ/-ें imperatives, the phase names are the same everywhere, numbers match the English, and a code point scan found no wrong-script characters or missing nuktas.

Left unchanged and not aligned with one reference each: मातृभाषा (churchbased.bible prefers हृदय की भाषा) and रूपरेखा (openbiblestories.org has ढाँचा). Both are natural Hindi and the references are split.

Confidence is medium. I am an AI, not a native speaker; the faithful term and "अनुवाद दर्ज करें" in particular need a human Hindi reviewer, and the page was not rendered, so label fit is unchecked.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | बाइबल अनुवाद | बाइबल अनुवाद (all sibling sites) | yes |  |
| church-based Bible translation | कलीसिया-आधारित बाइबल अनुवाद | कलीसिया-आधारित बाइबल अनुवाद (churchbased.bible/hi, every page) | yes | Now written in full in both the title and the description of the last card. |
| Understand / Translate / Check | समझें / अनुवाद करें / जाँचें | समझें, अनुवाद करें, जाँचें (openbiblestories.org/hi/translate; translationcore.com/hi) | yes | Unchanged in length. Same words in the wheel, meta description and chat list; coach.desc and church.heading use the matching infinitives समझने, अनुवाद करने, जाँचने. |
| Six activity titles | पवित्रशास्त्र साझा करें; अर्थ समझें; भाषा प्रयोग स्वीकृत करें; विश्वासयोग्यता की पुष्टि करें; अर्थ व्यक्त करें; अनुवाद दर्ज करें | openbiblestories.org/hi/translate: पवित्रशास्त्र साझा करें; अर्थ समझें; भाषा प्रयोग स्वीकृत करें; विश्वसनीयता की पुष्टि करें; अर्थ संप्रेषित करें; अनुवाद अभिलेखित करें | **no** | Three of six differ on purpose: the faithful term, and two plainer verbs. The openbiblestories.org wheel appears to be the same older text this locale was copied from; the two sites should be brought into line once a native reviewer confirms. |
| faithful / faithfulness | विश्वासयोग्य / विश्वासयोग्यता | विश्वासयोग्य अनुवाद (churchbased.bible/hi home and research); विश्वसनीय (openbiblestories.org/hi/translate) | yes | Aligned with churchbased.bible, not with openbiblestories.org. churchbased.bible uses विश्वसनीय for 'trustworthy', which is why it should not also stand for 'faithful'. |
| clear, natural | स्पष्ट, स्वाभाविक | स्पष्ट, स्वाभाविक (openbiblestories.org/hi/translate, translationcore.com/hi) | yes |  |
| Scripture | पवित्रशास्त्र | पवित्रशास्त्र (one word, all sibling sites) | yes |  |
| God's Word | परमेश्वर का वचन | परमेश्वर के वचन (churchbased.bible/hi/about) | yes | वचन is now used only for God's Word; 'verse' is पद. |
| the church / the Global Church | कलीसिया, कलीसियाएँ / वैश्विक कलीसिया | कलीसिया; वैश्विक (churchbased.bible/hi) | yes | People, not a building. |
| community | समुदाय | समुदाय (all sibling sites) | yes |  |
| heart language | मातृभाषा | हृदय की भाषा (churchbased.bible/hi, five pages); मातृभाषा (openbiblestories.org/hi/translate, churchbased.bible/hi/about) | **no** | Left as is. मातृभाषा is plain and clear to ordinary believers and is the published wording of this exact sentence; हृदय की भाषा is the organisation's more frequent term but is a calque. For a native reviewer to settle. |
| framework | रूपरेखा | ढाँचा (openbiblestories.org/hi/translate: 'Foundations BT ढाँचा') | **no** | Left as is: only one reference occurrence, and रूपरेखा is natural and used consistently in nav, hero, meta and the activities heading. For a native reviewer to settle. |
| principles | सिद्धांत | no direct equivalent found on the pages fetched | yes | Standard word; used consistently. |
| discipleship and evangelism | शिष्य बनाने और सुसमाचार सुनाने | सुसमाचार सुनाने और शिष्य बनाने (openbiblestories.org/hi) | yes |  |
| guided | मार्गदर्शित | मार्गदर्शित (translationcore.com/hi) | yes |  |
| passage | अनुच्छेद | अनुच्छेद (translationcore.com/hi, once); खंड (btservant.ai/hi, twice) | yes | References are split; left unchanged. |
| verse | पद | पद (translationcore.com/hi) | yes |  |
| Open Bible Stories | Open Bible Stories (Latin script) | Open Bible Stories (openbiblestories.org/hi, 20 occurrences across two pages) | yes |  |
| lead the way | अगुवाई कर रही हैं | अगुवाई (churchbased.bible/hi/about and /research) | yes |  |
| Start Learning | सीखना शुरू करें | no equivalent found | yes | Identical in hero, nav and the church section. |

**Changes (22)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | बाइबल अनुवाद को समझने के लिए एक सरल रूपरेखा: समझें, अनुवाद करें और जाँचें। निःशुल्क कहानी वीडियो, निर्देशित बातचीत और वीडियो पाठ्यक्रम से शुरुआत करें। | बाइबल अनुवाद को समझने के लिए एक सरल रूपरेखा: समझें, अनुवाद करें और जाँचें। निःशुल्क कहानी वीडियो, मार्गदर्शित बातचीत और वीडियो पाठ्यक्रम से शुरुआत करें। | निर्देशित means directed/instructed; मार्गदर्शित is 'guided' and is the word translationcore.com/hi uses. One rendering across all four strings. |
| `home:why.heading` | हर विश्वसनीय बाइबल अनुवाद प्रक्रिया तीन मूल सिद्धांतों पर आधारित होती है। | विश्वासयोग्य बाइबल अनुवाद की हर प्रक्रिया तीन मूल सिद्धांतों पर आधारित होती है। | faithful = विश्वासयोग्य (churchbased.bible/hi 'विश्वासयोग्य अनुवाद', re-fetched and confirmed; also the Hindi Bible's word). विश्वसनीय means reliable/credible. Reordered so 'faithful' clearly modifies the translation. |
| `home:why.phases[1].desc` | अर्थ को दूसरी भाषा में स्पष्ट, स्वाभाविक और विश्वसनीय ढंग से व्यक्त करें। | अर्थ को दूसरी भाषा में स्पष्ट, स्वाभाविक और विश्वासयोग्य ढंग से व्यक्त करें। | faithful = विश्वासयोग्य, applied consistently. |
| `home:why.phases[2].desc` | विश्वसनीयता की पुष्टि करें और भाषा प्रयोग को स्वीकृत करें, ताकि समुदाय अनुवाद पर भरोसा करे। | विश्वासयोग्यता की पुष्टि करें और भाषा प्रयोग को स्वीकृत करें, ताकि समुदाय अनुवाद पर भरोसा करे। | With विश्वसनीयता the sentence was circular (confirm trustworthiness so the community trusts). Matches the activity title. |
| `home:activities.items[2].desc` | सुनिश्चित करें कि भाषा स्वाभाविक और स्पष्ट है। | सुनिश्चित करें कि भाषा स्वाभाविक और स्पष्ट हो। | Subjunctive is standard after सुनिश्चित करें कि. |
| `home:activities.items[3].title` | विश्वसनीयता की पुष्टि करें | विश्वासयोग्यता की पुष्टि करें | faithful term; must echo the Check phase description. Slightly longer than before; fit not checked by rendering. |
| `home:activities.items[3].desc` | जाँचें कि अनुवाद मूल अर्थ को विश्वसनीय रूप से दर्शाता है। | जाँचें कि अनुवाद मूल अर्थ को विश्वासयोग्यता से दर्शाता है। | 'विश्वसनीय रूप से' means reliably; English is 'faithfully'. Chose A's adverbial form विश्वासयोग्यता से over B's विश्वासयोग्य रूप से as the more idiomatic. |
| `home:activities.items[4].title` | अर्थ संप्रेषित करें | अर्थ व्यक्त करें | संप्रेषित is a heavy academic word. Chose A's व्यक्त करें over B's पहुँचाएँ because the English uses the same verb (Communicate meaning) here and in the Translate phase description, which already says व्यक्त करें. |
| `home:activities.items[5].title` | अनुवाद अभिलेखित करें | अनुवाद दर्ज करें | अभिलेखित is government-archive Hindi; दर्ज करें is the everyday word (both reviewers). |
| `home:activities.items[5].desc` | अनुवाद को दस्तावेज़ित करें और सुरक्षित रखें। | अनुवाद को दर्ज करें और सुरक्षित रखें। | दस्तावेज़ित is a coined calque of 'documented'. Kept सुरक्षित रखें (B) since it was already fine. |
| `home:learn.cards[0].desc` | The Tano Story Series: When the Church Translates के माध्यम से बाइबल अनुवाद की नींव जानें — सात आकर्षक कहानी-आधारित वीडियो, प्रत्येक लगभग पाँच मिनट का, 12 भाषाओं में उपलब्ध। | The Tano Story Series: When the Church Translates के माध्यम से बाइबल अनुवाद की बुनियादी बातें जानें — कहानियों पर आधारित सात रोचक वीडियो, प्रत्येक लगभग पाँच मिनट का, 12 भाषाओं में उपलब्ध। | आकर्षक means attractive-looking, रोचक is 'engaging'; 'नींव जानें' is not idiomatic (a foundation is laid, not known). title and the numbers are unchanged. |
| `home:learn.cards[1].desc` | निर्देशित बातचीत के ज़रिए BT Servant के साथ सीखें। BT Servant विश्वसनीय बाइबल अनुवाद के सिद्धांतों को समझने और लागू करने में मदद करता है। | मार्गदर्शित बातचीत के ज़रिए BT Servant के साथ सीखें। BT Servant विश्वासयोग्य बाइबल अनुवाद के सिद्धांतों को समझने और लागू करने में आपकी मदद करता है। | guided and faithful terms; restores the English 'helps you'. |
| `home:learn.cards[2].title` | ओपन बाइबल स्टोरीज़ | Open Bible Stories | openbiblestories.org/hi keeps the title in Latin script throughout (12 occurrences on its home page, none in Devanagari); translationcore.com/hi does the same. |
| `home:learn.cards[2].desc` | सृष्टि से लेकर प्रकाशितवाक्य तक की 50 बाइबल कहानियों से शुरुआत करें। शिष्यत्व और सुसमाचार प्रचार के लिए एक सरल पर सशक्त संसाधन। | सृष्टि से लेकर प्रकाशितवाक्य तक की 50 बाइबल कहानियों से शुरुआत करें। शिष्य बनाने और सुसमाचार सुनाने के लिए एक सरल पर सशक्त संसाधन। | शिष्यत्व is abstract and bookish; openbiblestories.org/hi describes this resource with 'सुसमाचार सुनाने और शिष्य बनाने के लिए'. |
| `home:learn.cards[3].desc` | संक्षिप्त सत्रों, चिंतन प्रश्नों और टानो कहानी शृंखला के साथ सात सत्रों की निर्देशित सीखने की यात्रा। आप उन सिद्धांतों को जानेंगे जो विश्वसनीय बाइबल अनुवाद का मार्गदर्शन करते हैं। | संक्षिप्त सत्रों, मनन के प्रश्नों और टानो कहानी शृंखला के साथ सात सत्रों में सीखने की मार्गदर्शित यात्रा। आप उन सिद्धांतों को जानेंगे जो विश्वासयोग्य बाइबल अनुवाद का मार्गदर्शन करते हैं। | Double की could be parsed as 'journey of directed learning'; reordered so 'guided' modifies the journey. मनन के प्रश्न replaces the bare compound चिंतन प्रश्न. Guided and faithful terms applied. Seven sessions unchanged. |
| `home:coach.desc` | निर्देशित बातचीत के ज़रिए बाइबल अनुवाद सीखें। BT Servant आपको ज़रूरत के समय भरोसेमंद मार्गदर्शन के साथ समझने, अनुवाद करने और जाँचने में मदद करता है। बस पूछें। BT Servant को WhatsApp, Telegram, Signal या वेब पर आज़माएँ। | मार्गदर्शित बातचीत के ज़रिए बाइबल अनुवाद सीखें। BT Servant ठीक ज़रूरत के समय भरोसेमंद मार्गदर्शन के साथ समझने, अनुवाद करने और जाँचने में आपकी मदद करता है। बस पूछें। BT Servant को WhatsApp, Telegram, Signal या वेब पर आज़म… | मदद करना takes the possessive (आपकी मदद), not आपको; ठीक restores 'right when you need it'; guided term. Phase verbs and the second paragraph unchanged. |
| `home:chat.bubble` | मैं सामान्य बाइबल अनुवाद कार्यों में सहायता के लिए यहाँ हूँ। मैं यह कर सकता हूँ: अनुच्छेद सारांश: पुस्तकें, अध्याय, या वचन। FIA प्रक्रिया मार्गदर्शन: चरणों को समझाना या लागू करना। अनुवाद सहायता: सामान्य चुनौतियाँ। मुख्य … | मैं सामान्य बाइबल अनुवाद कार्यों में सहायता के लिए यहाँ हूँ। मैं यह कर सकता हूँ: अनुच्छेद सारांश: पुस्तकें, अध्याय, या पद। FIA प्रक्रिया मार्गदर्शन: चरणों को समझाना या लागू करना। अनुवाद सहायता: सामान्य चुनौतियाँ। मुख्य श… | Closes the open question in docs/native-review.md: the old line asked what the user wants to do, not what the assistant should do. वचन for 'verse' collides with 'God's Word' on the same page; पद is the standard term (translationcore.com/hi). Markup and \n untouched. |
| `home:chat.botResponse` | स्वागत है! मैं BT Servant हूँ, आपका बाइबल अनुवाद सहायक। 🙂 मुझे यूहन्ना 3:16 का अनुवाद करने में आपकी मदद करके खुशी होगी! अनुवाद शुरू करने से पहले, मुझे आपको पहले समझें चरण से गुज़ारना होगा। यह अनुवाद प्रक्रिया का एक महत्… | स्वागत है! मैं BT Servant हूँ, आपका बाइबल अनुवाद सहायक। 🙂 मुझे यूहन्ना 3:16 का अनुवाद करने में आपकी मदद करके खुशी होगी! अनुवाद शुरू करने से पहले, मुझे आपको समझें चरण से होकर ले चलना होगा। यह अनुवाद प्रक्रिया का एक महत्व… | Doubled पहले and the abrupt गुज़ारना ('put you through') replaced with the natural 'walk you through'; mixed construction आपको...ज़रूरी है corrected; faithful term. UTC: a Hindi reader saw Latin initials matching none of the Hindi words below, and no sibling site uses Hindi initials, so the initials are kept and glossed once in English outside the . Third bullet now uses the phase name जाँचें itse… |
| `home:church.heading` | दुनिया भर में कलीसियाएँ मिलकर परमेश्वर के वचन को साझा करने के लिए समझने, अनुवाद करने और जाँचने का काम कर रही हैं। | दुनिया भर में कलीसियाएँ मिलकर समझने, अनुवाद करने और जाँचने का काम कर रही हैं, ताकि परमेश्वर के वचन को साझा कर सकें। | Two purpose infinitives collided ('साझा करने के लिए समझने...') and forced a re-read. Phase verbs put first and unchanged; kept साझा (the site's own word for 'share') in active voice rather than B's passive बाँटा जा सके. Lower-confidence change; kept. |
| `home:deeper.desc` | Foundations BT तो बस शुरुआत है। यदि आप और गहराई में जाना चाहें, तो ये दो संसाधन बाइबल अनुवाद के सिद्धांतों और अभ्यास में और गहराई तक ले जाते हैं। | Foundations BT तो बस शुरुआत है। यदि आप और आगे जानना चाहें, तो ये दो संसाधन बाइबल अनुवाद के सिद्धांतों और व्यवहार की और गहराई में ले जाते हैं। | 'और गहराई' appeared three times in three lines with the label above; English varies it. अभ्यास means exercise/drill; सिद्धांत और व्यवहार is the set phrase for principles and practice (churchbased.bible/hi/training uses व्यवहार per reviewer A). |
| `home:deeper.items[1].desc` | जानें कि कलीसिया-आधारित अनुवाद मॉडल कैसे काम करता है और स्थानीय कलीसियाएँ इसका नेतृत्व कैसे करती हैं। | कलीसिया-आधारित बाइबल अनुवाद के मॉडल के बारे में और जानें, और देखें कि स्थानीय कलीसियाएँ कैसे अगुवाई कर रही हैं। | The old text added 'how the model works', dropped 'Bible' from the key term, and said churches 'lead it'. अगुवाई is the church word used on churchbased.bible/hi/about (confirmed present); नेतृत्व is the corporate one. |
| `ui:footer.license` | सभी संसाधन CC BY-SA लाइसेंस के अंतर्गत नि:शुल्क उपलब्ध हैं। | सभी संसाधन CC BY-SA लाइसेंस के अंतर्गत निःशुल्क उपलब्ध हैं। | ASCII colon (U+003A) was used in place of the Devanagari visarga (U+0903); home.json already spells it correctly. |

**Questions for a native reviewer**

- Essential: 'faithful' is now विश्वासयोग्य / विश्वासयोग्यता (as on churchbased.bible/hi), replacing विश्वसनीय. Does 'विश्वासयोग्य अनुवाद' read naturally to ordinary believers, and is 'विश्वासयोग्यता की पुष्टि करें' acceptable as an activity title? openbiblestories.org/hi/translate still shows the older wording and should be aligned whichever way this is settled.
- Essential: 'Record Translation' is now 'अनुवाद दर्ज करें'. Does दर्ज करना cover both written and audio preservation, or would 'रिकॉर्ड करें' or another verb be clearer?
- 'Communicate Meaning' is now 'अर्थ व्यक्त करें'. Given the description 'share the translated message with others', would 'अर्थ पहुँचाएँ' be better?
- 'Learn Meaning' is 'अर्थ समझें', reusing the Understand phase word. Should it be 'अर्थ जानें' so the phase name stays unique?
- heart language: keep मातृभाषा, or use churchbased.bible's 'हृदय की भाषा'?
- framework: keep रूपरेखा, or use ढाँचा as openbiblestories.org/hi does for 'Foundations BT ढाँचा'?
- Is 'मार्गदर्शित बातचीत' natural for 'guided conversation', or would 'मार्गदर्शन के साथ बातचीत' be warmer?
- Is 'मनन के प्रश्न' the usual phrase for reflection questions in Hindi church study material?
- Chat mockup: 'UTC कहा जाता है (अंग्रेज़ी में Understand, Translate, Check)'. Is the English gloss helpful to Hindi readers, or should the initials be dropped?
- Chat list: 'अनुवाद को जाँचें' (keeps the phase word) versus the more idiomatic 'अनुवाद की जाँच करें'. Which is preferred?
- passage: अनुच्छेद (here and translationcore.com/hi) or खंड (btservant.ai/hi)? Which do Hindi Bible translators say?
- Tano: is टानो the pronunciation used in the Hindi narration, or should it be तानो?
- 'Open Bible Stories' is shown in Latin script to match openbiblestories.org/hi. Is that readable for the intended audience?
- 'सिद्धांतों और व्यवहार' for 'principles and practice': is व्यवहार understood as 'practice' here, or is अभ्यास preferred?
- Layout: please view the rendered Hindi page to confirm the longer activity title and the reordered church heading fit.

## ru: Russian

**Register.** Form of address: polite plural «вы» in lower case with plural imperatives (Узнайте, Передайте, Подтвердите, Откройте, Учитесь, Начните, Изучайте, Попробуйте, Присоединяйтесь), and infinitives for the six activity titles and descriptions and for buttons (Начать обучение, Изучить модель, Смотреть серию). I re-read every string after the edits: this is consistent throughout. The only «ты» form is chat.userMessage («Помоги мне…»), which is the mock user typing to the bot; the bot replies with «вы». That is natural in a chat and I left it, but a human should confirm.

Comparison with the sibling sites (fetched by me on 2026-12-30: churchbased.bible/ru home, about, training, research; openbiblestories.org/ru and /ru/translate/; btservant.ai/ru; translationcore.com/ru): all four use the same lower-case «вы» with plural imperatives and the same plain evangelical vocabulary (поместная церковь, община, ученичество, Писание, Слово Божье / Божье Слово). The level of formality suits pastors and church leaders: respectful but not official. The office and seminar words that were in the old text (добросовестный процесс, утвердить использование языка, задокументировать, зафиксировать, изначальная аудитория, направляемый диалог) are gone.

One real divergence remains: for "faithful" this page uses «точный / точность» (as openbiblestories.org/ru and translationcore.com/ru do), while churchbased.bible/ru uses «верно переводить / верный перевод» and «достоверными» for its quality criteria. The page is internally consistent, but the organisation's Russian sites are not consistent with each other on this word.

Limits: I am an AI, not a native speaker. Grammar, spelling and typography («», —, ё) I am confident about; naturalness judgements such as «Одобрить язык перевода» and the choice of «точный» versus «верный» need a human Russian-speaking reviewer from the church community.

**Verifier's summary.** The real diff matches the editor's report: 21 strings changed in /home/user/foundations-bt-website/src/i18n/ru/home.json and 1 in /home/user/foundations-bt-website/src/i18n/ru/ui.json. I kept 20, amended 2, reverted none, and made 1 additional fix.

I re-fetched the eight sibling pages myself and the editor's citations hold: «Перевод Библии силами церкви», «поместные церкви», «община», «два его действия», «Любой точный перевод строится на трёх шагах», «в формате диалога», «надёжные ответы», «перевод, который ведут церкви». No Russian sibling page uses UTC or Cyrillic initials.

Amended:
- **coach.desc**: the editor's sentence said «помогает … и даёт надёжную помощь» (helps and gives help). Recast as «С BT Servant вы сможете понять отрывок, перевести его и проверить перевод, получая надёжную помощь именно тогда, когда она нужна».
- **church.heading**: the English makes sharing God's Word the purpose, but «… — и делиться» made it a fourth parallel action. Now «церкви трудятся вместе:<br>понимают, переводят и проверяют, чтобы делиться Словом Божьим».

Additional fix:
- **learn.cards[2].desc**: «от Сотворения до Откровения» became «от сотворения мира до Откровения», the wording on openbiblestories.org/ru.

Checks: the structural script prints OK for home and ui; tags, inline styles, `<br>`, `\n` and the emoji are identical to HEAD for every string; phase names are unchanged at 6, 9 and 9 characters; `scripts/check-locales.mjs` reports all locale checks passed. Numbers match the English (seven videos, about five minutes, 12 languages, 50 stories, seven sessions, four ways, six activities, three principles).

Main open issue: "faithful" is «точный» here and on two sibling sites but «верный» on churchbased.bible/ru. The page is internally consistent, so I left it for a human to settle across the Russian sites.

Confidence is medium. I am an AI, not a native speaker: grammar, spelling and typography are sound as far as I can judge, but the naturalness calls («Одобрить язык перевода», the objectless verb triad, «точный» versus «верный») need a Russian-speaking reviewer from the church community.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | перевод Библии | перевод Библии (all sibling sites) | yes |  |
| church-based Bible translation | перевод Библии силами церкви | Перевод Библии силами церкви (churchbased.bible/ru site name and running term; also «силами церкви и общины») | yes |  |
| Understand / Translate / Check (phase names) | Понять / Перевести / Проверить | Понять / Перевести / Проверить (openbiblestories.org/ru/translate/, translationcore.com/ru) | yes | 6, 9 and 9 characters, unchanged. Same verbs in the wheel, meta.description, coach.desc and the chat list (perfective infinitive); church.heading uses the same verbs in the present tense (понимают, переводят и проверяют). |
| UTC initials | UTC (от англ. Understand, Translate, Check) | none: no Russian sibling page uses UTC or Cyrillic initials | yes | Latin initials kept and glossed once; no new initials invented. Same handling as fr, pt, nl, sw in this branch. |
| phase | этап (chat only) | OBS /ru/translate/ calls the three «шаги» («строится на трёх шагах», «шаг колеса») | **no** | Here the three are «принципы» in why.heading (following the English "principles") and «этап» in the chat ("phase"); «шаги» is reserved for FIA steps. Internally consistent, but differs from the OBS page. |
| six activities | шесть действий | «два его действия» (openbiblestories.org/ru/translate/) | yes |  |
| activity titles | Поделиться Писанием; Понять смысл; Одобрить язык перевода; Подтвердить точность; Донести смысл; Записать перевод | OBS /ru/translate/: Поделиться Писанием; Понять смысл; Утвердить использование языка; Подтвердить точность; Донести смысл; Зафиксировать перевод | **no** | Four of six identical. The two changed titles replace calque/office wording; the OBS page still carries the old wording, which was copied from this file's earlier text. |
| faithful / faithfulness | точный / точно / точность | «точный перевод», «Подтвердить точность» (OBS); «точно и ясно» (translationCore); but «верно переводить», «верного перевода» (churchbased.bible/ru) | **no** | Aligned with two sibling sites, not with churchbased.bible/ru. «Точный» is closer to accurate than faithful. Needs a human decision for all Russian sites. |
| clear, natural | ясно, естественно; «естественно и понятно» | «ясно, естественно и точно» (OBS); «точно и ясно» (translationCore) | yes |  |
| Scripture | Писание | Писание | yes |  |
| God's Word | Слово Божье | Слово Божье (btservant.ai/ru, churchbased.bible/ru home); Божье Слово (churchbased.bible/ru in places) | yes |  |
| the church / local churches | церкви; поместные церкви | поместная церковь / поместные церкви (churchbased.bible/ru) | yes | People, not a building; no «церковный» in the ecclesiastical sense remains. |
| the Global Church | всемирная Церковь | всемирная церковь (churchbased.bible/ru, lower-case ц) | yes | Same words; capital Ц here marks the universal Church. Capitalisation is a house-style choice. |
| community | община | община (churchbased.bible/ru, OBS, translationCore) | yes |  |
| heart language | родной язык | «на своем языке», «на вашем языке» on sibling sites | yes | «Родной язык» is the natural Russian equivalent. |
| framework | модель | «Модель Foundations BT» (openbiblestories.org/ru/translate/) | yes |  |
| principles | принципы | принципы | yes |  |
| discipleship and evangelism | ученичество и евангелизация | ученичество (churchbased.bible/ru); «для евангелизации и наставления в вере» (OBS) | yes |  |
| Start Learning | Начать обучение | no direct equivalent; siblings use infinitive buttons (Начать перевод, Начать работу, Узнать больше) | yes |  |
| Open Bible Stories | Открытые библейские истории | «Открытые библейские истории» (churchbased.bible/ru/training); Open Bible Stories left in English (openbiblestories.org/ru, translationcore.com/ru) | **no** | The sibling sites disagree with each other. The product's own Russian site keeps the English name. Left unchanged pending an owner decision. |
| guided conversation | в формате диалога; диалог с помощником | «в формате диалога», «ИИ-помощник» (btservant.ai/ru) | yes |  |

**Changes (23)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | Простая модель для понимания перевода Библии: понять, перевести и проверить. Начните с бесплатных видеоисторий, направляемого диалога и видеокурса. | Простая модель для понимания перевода Библии: понять, перевести и проверить. Начните с бесплатных видеоисторий, диалога с помощником и видеокурса. | «Направляемый диалог» is a machine calque of "guided conversation". btservant.ai/ru calls the product «помощник» and the format «диалог». The first sentence is kept so it still matches hero.desc. |
| `home:why.heading` | Каждый добросовестный процесс перевода Библии основан на трёх фундаментальных принципах. | Любой точный перевод Библии строится на трёх основных принципах. | «Добросовестный» means conscientious (a worker's diligence), not faithful to the source, and «добросовестный процесс» is not natural Russian. The rest of the page uses точно/точность, and openbiblestories.org/ru/translate/ words this sentence «Любой точный перевод строится на трёх шагах». «Фундаментальных» is academic; «основных» is plain. Three principles kept. |
| `home:why.phases[0].desc` | Изучите значение Писания — что этот текст означал для своей изначальной аудитории. | Узнайте смысл Писания — что этот текст означал для тех, кому он был написан. | «Значение Писания» most readily reads as "the importance of Scripture"; every other string uses «смысл». «Изначальной аудитории» is seminar vocabulary for readers who are not translation professionals. |
| `home:why.phases[2].desc` | Подтвердите точность перевода и утвердите использование языка, чтобы сообщество доверяло переводу. | Подтвердите точность перевода и одобрите его язык, чтобы община доверяла переводу. | «Утвердите использование языка» is a bureaucratic word-for-word calque and unclear. «Сообщество» is sociological; churchbased.bible/ru and translationcore.com/ru say «община» («Перевод, которому доверяет ваша община»). Mirrors the renamed activity title. |
| `home:activities.title` | Шесть этапов модели | Шесть действий модели | The English says activities, not stages (open question in docs/native-review.md). «Этап» is also the word for a phase in chat.botResponse, so one word named two things. openbiblestories.org/ru/translate/ calls them «действия». |
| `home:activities.items[2].title` | Утвердить использование языка | Одобрить язык перевода | Same calque as in why.phases[2].desc; the two must stay in step. The new title is shorter. Its description is unchanged. |
| `home:activities.items[4].desc` | Поделиться переведённым посланием с другими. | Поделиться переведённым текстом с другими. | In church Russian «послание» is first of all an Epistle (Послание к Римлянам), so this read as "the translated epistle". «Текст» is the word the other activity descriptions already use. |
| `home:activities.items[5].title` | Зафиксировать перевод | Записать перевод | «Зафиксировать» is office jargon and vague. «Записать» is the everyday word and covers both writing and audio recording (translationcore.com/ru: «Записывайте на телефон»). |
| `home:activities.items[5].desc` | Задокументировать и сохранить перевод. | Записать и сохранить перевод. | «Задокументировать» is office jargon for this audience. It repeats the title verb, but the English pair (Record / Document) is equally close. |
| `home:learn.cards[0].desc` | Откройте для себя основы перевода Библии через серию « The Tano Story Series: When the Church Translates » — семь увлекательных коротких видео-историй, каждая около пяти минут, доступных на 12 языках. | Откройте для себя основы перевода Библии с помощью серии « The Tano Story Series: When the Church Translates » — это семь увлекательных видеоисторий, каждая длится около пяти минут и доступна на 12 языках. | «Видео-историй» is misspelt (solid, as meta.description has it). The agreement «историй, каждая…, доступных» was broken. «Через серию» is a calque of "through". «Коротких» is not in the English and duplicated "about five minutes". Seven, about five minutes and 12 kept; the title is untouched. |
| `home:learn.cards[1].desc` | Учитесь вместе с BT Servant через направляемый диалог. BT Servant помогает понять и применить принципы добросовестного перевода Библии. | Учитесь вместе с BT Servant в формате диалога. BT Servant шаг за шагом помогает понять и применить принципы точного перевода Библии. | «Через направляемый диалог» is a calque; btservant.ai/ru says «в формате диалога». "Guided" is carried by «шаг за шагом». «Добросовестного» replaced with «точного» as in why.heading. |
| `home:learn.cards[2].desc` | Начните с 50 библейских историй от Сотворения до Откровения. Простой, но действенный ресурс для ученичества и евангелизации. | Начните с 50 библейских историй от сотворения мира до Откровения. Простой, но действенный ресурс для ученичества и евангелизации. | A bare capitalised «Сотворение» is truncated in Russian; the set phrase is «сотворение мира». openbiblestories.org/ru itself says «50 ключевых историй Библии, от сотворения мира до Откровения». 50 kept. |
| `home:learn.cards[3].desc` | Направляемое обучение из семи коротких занятий с вопросами для размышления и серией историй Тано. Вы откроете для себя принципы, которые направляют добросовестный перевод Библии. | Курс из семи коротких занятий с вопросами для размышления и серией историй Тано. Шаг за шагом вы откроете для себя принципы, на которых строится точный перевод Библии. | «Направляемое обучение… направляют» repeats a machine calque twice; «добросовестный» is the wrong word for faithful. Seven sessions kept. |
| `home:coach.desc` | Изучайте перевод Библии через направляемый диалог. BT Servant помогает понимать, переводить и проверять перевод с надёжным руководством именно тогда, когда это нужно. Просто спросите. Попробуйте BT Servant в WhatsApp, Te… | Изучайте перевод Библии в формате диалога. С BT Servant вы сможете понять отрывок, перевести его и проверить перевод, получая надёжную помощь именно тогда, когда она нужна. Просто спросите. Попробуйте BT Servant в WhatsA… | «Через направляемый диалог» is a calque. «Проверять перевод с надёжным руководством» read as checking the translation against a manual. The three phase words now appear in the wheel forms and mirror the chat list (Понять отрывок / Перевести отрывок / Проверить перевод). btservant.ai/ru speaks of «надёжные ответы». Both kept. Verifier amended: The editor's version said «помогает … — и даёт надёжную… |
| `home:chat.bubble` | Я здесь, чтобы помочь с общими задачами по переводу Библии. Вот что я умею: Резюмировать отрывок: Книги, главы или стихи. Руководство по процессу FIA: Объяснить или применить этапы. Помощь в переводе: Типичные трудности.… | Я здесь, чтобы помочь с общими задачами по переводу Библии. Вот что я умею: Кратко изложить отрывок: Книги, главы или стихи. Руководство по процессу FIA: Объяснить или применить шаги. Помощь в переводе: Типичные трудност… | Three text edits; all tags, inline styles and both \n are unchanged. «Резюмировать» is bookish. FIA "steps" become «шаги» so that «этап» is kept for the Understand/Translate/Check phase only. The closing question was a heavy double-clause calque that also forced a masculine verb on the bot; the new one still asks what the assistant should do. |
| `home:chat.userMessage` | Помоги мне перевести От Иоанна 3:16 | Помоги мне перевести Иоанна 3:16 | «От Иоанна» is the Synodal heading of the Gospel; a capitalised preposition in the middle of a sentence looks like an error. In running text the reference is written «Иоанна 3:16». The Synodal book name itself is unchanged. |
| `home:chat.botResponse` | Добро пожаловать! Я BT Servant , ваш помощник по переводу Библии. 🙂 Я с радостью помогу вам перевести От Иоанна 3:16 ! Прежде чем приступить к переводу, мне нужно сначала провести вас через этап « Понять ». Это важная ч… | Добро пожаловать! Я BT Servant , ваш помощник по переводу Библии. 🙂 Я с радостью помогу вам перевести Иоанна 3:16 ! Прежде чем приступить к переводу, мне нужно провести вас через этап « Понять ». Это важная часть процес… | Four text edits; all tags, inline styles, the emoji and the three list items are unchanged. (1) Reference form «Иоанна 3:16», matching chat.userMessage. (2) «Прежде чем… сначала» doubled the marker. (3) «прежде чем сможете» had no subject; the clause is recast. (4) UTC: a Russian reader saw Latin U-T-C followed by three words beginning П-П-П, and UTC is otherwise known as the time standard. No Rus… |
| `home:church.label` | Присоединяйтесь к всемирной Церкви | Присоединяйтесь ко всемирной Церкви | Russian requires «ко» before «всемирной» (ко всем, ко всемирной). The capital Ц for the universal Church is kept. |
| `home:church.heading` | По всему миру церкви вместе трудятся, чтобы понимать, переводить и проверять перевод, делясь Словом Божьим. | По всему миру церкви трудятся вместе: понимают, переводят и проверяют, чтобы делиться Словом Божьим. | The gerund «делясь» made sharing a side circumstance; in the English it is the purpose. The added «перевод» after the third verb made the triad read "understand the translation". The imperfective is kept (ongoing work) so the aspect is uniform across the sentence; same three verbs as the wheel. kept in place. Verifier amended: The editor's own reason says sharing is the purpose in the English ("un… |
| `home:deeper.desc` | Foundations BT — это только начало. Если вы хотите изучить тему глубже, эти два ресурса помогут глубже понять принципы и практику перевода Библии. | Foundations BT — это только начало. Если вы хотите пойти дальше, эти два ресурса помогут глубже понять принципы и практику перевода Библии. | «Глубже» appeared twice in one sentence. The English has "explore further" and "go deeper". |
| `home:deeper.items[1].title` | Церковный перевод Библии | Перевод Библии силами церкви | «Церковный перевод» reads as an ecclesiastical/official church version (open question in docs/native-review.md). The card links to churchbased.bible, whose Russian site name and running term is «Перевод Библии силами церкви» (re-fetched and confirmed). |
| `home:deeper.items[1].desc` | Узнайте больше о модели перевода на основе церкви и о том, как местные церкви возглавляют эту работу. | Узнайте больше о модели перевода Библии силами церкви и о том, как поместные церкви сами ведут эту работу. | «На основе церкви» is a literal calque and a second, different rendering of "church-based" in the same card. churchbased.bible/ru says «поместные церкви»; «местные церкви возглавляют» sounds administrative. «Ведут» matches translationcore.com/ru («перевод, который ведут церкви»). |
| `ui:footer.license` | Все ресурсы бесплатно доступны по лицензии CC BY-SA. | Все ресурсы находятся в свободном доступе по лицензии CC BY-SA. | "Freely available" under an open licence means free to use and share, not only free of charge; «бесплатно доступны» narrowed it to price and was awkward. openbiblestories.org/ru says «Можно свободно использовать, адаптировать и распространять». |

**Questions for a native reviewer**

- Faithful: the page uses «точный / точность» (accurate), as openbiblestories.org/ru and translationcore.com/ru do; churchbased.bible/ru uses «верный перевод / верно переводить». Which should the organisation's Russian sites use? If «верный», then why.heading, «ясно, естественно и точно», «Подтвердить точность» and three card texts change together.
- «Одобрить язык перевода» (activity title) and «одобрите его язык» (Check description): is it clear this means the community approving how the translation reads? Would another wording be more natural?
- activities.items[5]: title «Записать перевод» and description «Записать и сохранить перевод» repeat the verb. Is there a plain second verb for "document"?
- activities.items[4].desc: «Поделиться переведённым текстом» for "share the translated message". Is «текст» acceptable for oral translation work, or would «весть» / «слово» be better?
- UTC in the chat mock-up: is «UTC (от англ. Understand, Translate, Check)» helpful to Russian readers, or should the initials be dropped? This should be decided once for all locales.
- chat.userMessage: the mock user writes «Помоги» (ты) and the bot answers with «вы». Natural, or should it be «Помогите»?
- Scripture reference: is «Иоанна 3:16» right for your tradition in a chat message, or «Ин. 3:16» / «Евангелие от Иоанна 3:16»?
- «Открытые библейские истории» (as on churchbased.bible/ru) or the English "Open Bible Stories" (as on openbiblestories.org/ru and translationcore.com/ru)? The sibling sites disagree.
- «Поместные церкви» is standard evangelical usage. Is it understood by Orthodox or second-language readers, or is «местные церкви» safer?
- church.heading, as I amended it: «церкви трудятся вместе: понимают, переводят и проверяют, чтобы делиться Словом Божьим». Do the three verbs read naturally without an object?
- «Серия историй Тано» transliterates the name Tano, while the full series title stays in English in italics. Is there a published Russian title, and is «Тано» the accepted spelling?
- «Всемирная Церковь» with a capital Ц, versus lower-case «всемирной церкви» on churchbased.bible/ru: which is the house style?
- openbiblestories.org/ru/translate/ still shows the old wording of this framework («Утвердить использование языка», «сообщество», «Зафиксировать перевод», «Изучите значение Писания», «переведённым посланием»). Should that page be updated to match? It is outside this pull request.

## ar: Arabic (Modern Standard)

**Register.** Form of address: second person masculine singular, used generically (imperatives افهم، تَرجِم، تحقّق، ابدأ، جرّب، شاهد، اكتشف; possessive ـك). Arabic has no tu/vous split; this singular is the normal form for web copy and is what the sibling sites use in body copy (churchbased.bible/ar «هل أنت مستعد»، «يمكنك»; openbiblestories.org/ar «ابحث عن لغتك»; btservant.ai/ar «اسأل»; translationcore.com/ar «ترجم الكتاب المقدس إلى لغتك»). After the edits every string in home.json and ui.json uses it; I found no remaining plural or feminine address. Two sibling exceptions exist and were not copied: the churchbased.bible/ar footer uses plural («ابقوا على تواصل»، «راسلونا»), and OBS/ar publishes the plural «اكتشفوا معًا» for one activity.

Level: plain, warm Modern Standard Arabic with ordinary church vocabulary (الكتاب المقدس، كلمة الله، النص المقدس، الكنيسة العالمية، التلمذة، الكرازة، أسفار، أصحاحات، آيات، يوحنا 3: 16). It is neither academic nor corporate and suits pastors and lay leaders. Punctuation is Arabic (، ؟), digits are Western as on the siblings, and no Persian/Urdu letters or mojibake are present (checked by script).

Limits: I am an AI, not a native speaker. Judgements of warmth and naturalness need a native Arabic-speaking Christian reader, ideally from more than one church tradition. I did not render the page, so wheel-label fit, the hero highlight and bidi of Latin names inside RTL lines are unverified.

**Verifier's summary.** Of the 14 changed strings in /home/user/foundations-bt-website/src/i18n/ar/home.json, I kept 13 and amended one; ui.json is unchanged and needed nothing. The real git diff matches the editor's report.

- **Amended:** `deeper.desc`. The editor had turned "just the beginning" into "just a beginning" («مجرد بداية»); I restored «مجرد البداية» and kept the rest of the rewrite.
- **Kept with reservation:** `activities.items[1].desc`. The singular removes the only plural imperative, but it departs from the wording published on openbiblestories.org/ar and repeats «مع الآخرين» from `activities.items[4].desc`. A native reader should decide.
- **Kept as a judgement call:** `learn.cards[2].title` in Latin "Open Bible Stories". The product's own Arabic site uses Latin; churchbased.bible/ar/training/ uses the Arabic form once.
- **Sibling citations checked:** I fetched churchbased.bible/ar (home and training), openbiblestories.org/ar (home and translate), btservant.ai/ar and translationcore.com/ar on 2026-12-30. Each term the editor cited is there as claimed.
- **Cold read:** no further clear errors, so no additional fixes. Address is second person masculine singular throughout, and the phase names use one root set everywhere.
- **Checks:** the structural script prints OK for both files, the tag, newline and emoji sequence is identical to HEAD, and `scripts/check-locales.mjs` passes with no error for ar.

One thing the organisation should settle: its Arabic sites use three different words for the Check phase (تحقّق، راجع، فحص). This locale follows openbiblestories.org/ar.

Confidence is medium. I am an AI, not a native speaker, and I did not render the page, so naturalness and the right-to-left display of mixed Latin and Arabic lines still need a human check.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | ترجمة الكتاب المقدس | ترجمة الكتاب المقدس (all four siblings) | yes |  |
| Church-Based Bible Translation | ترجمة الكتاب المقدس على أساس الكنيسة | ترجمة الكتاب المقدس على أساس الكنيسة (churchbased.bible/ar); translationcore.com/ar says «بقيادة الكنيسة» | yes | One form only in this locale now; follows the site the card links to. «على أساس الكنيسة» is somewhat literal; a native reader may find «بقيادة الكنيسة» more natural, but that is the organisation's call. |
| Understand / Translate / Check (phase names) | افهم / تَرجِم / تحقّق | افهم / تَرجِم / تحقّق (openbiblestories.org/ar/translate/); translationcore.com/ar has افهم / ترجم / راجع; churchbased.bible/ar uses «فحص» for checking | yes | Same roots everywhere in the locale: wheel imperatives, coach.desc الفهم والترجمة والتحقّق, church.heading لتفهم وتترجم وتتحقّق, chat list افهم / تَرجِم / تحقّق. Siblings disagree on Check. Labels are 4 to 5 letters, within the wheel limit. |
| UTC | UTC kept in Latin; each list item followed by (Understand) / (Translate) / (Check) | No Arabic initials on any sibling | yes | Same handling as the fa and ur locales in this branch. |
| Six activity titles | شارك النص المقدس / افهم المعنى / اعتمد استخدام اللغة / تأكّد من الأمانة / أوصِل المعنى / وثِّق الترجمة | Identical on openbiblestories.org/ar/translate/ except «تحقّق من الأمانة» | **no** | One deliberate departure: 'Confirm Faithfulness' is now «تأكّد» so it no longer repeats the Check phase name. «افهم المعنى» (English 'Learn Meaning') still repeats the Understand phase name; left because it is natural and published. |
| faithful / faithfulness / faithfully | أمينة / الأمانة / بأمانة | بأمانة، ترجمة أمينة (churchbased.bible/ar, OBS/ar) | yes |  |
| clear, natural | واضحة، طبيعية / بوضوح وبطريقة طبيعية | طبيعي، الوضوح (translationcore.com/ar, btservant.ai/ar) | yes |  |
| Scripture | النص المقدس | النص المقدس (OBS/ar/translate) | yes |  |
| God's Word | كلمة الله | كلمة الله (churchbased.bible/ar, btservant.ai/ar) | yes |  |
| the church / the Global Church / local churches | الكنائس / الكنيسة العالمية / الكنائس المحلية | الكنيسة المحلية، الكنائس (churchbased.bible/ar) | yes | Reads as the people of God, not a building; «الكنسية» (ecclesiastical) is gone. |
| community | المجتمع | المجتمع، مجتمعك (churchbased.bible/ar, OBS/ar) | yes |  |
| heart language | اللغة الأم | اللغة الأم (OBS/ar/translate); churchbased.bible/ar paraphrases «اللغة التي تنبض بها قلوبها» | yes | 'Mother tongue' rather than a literal 'heart language'; plain and understood. |
| framework | إطار / إطار عمل | إطار Foundations BT (OBS/ar/translate) | yes |  |
| principles | مبادئ | no direct sibling parallel found | yes | Standard word. OBS/ar says «ثلاث خطوات» (three steps) where this page says «ثلاثة مبادئ», matching the English 'principles' here. |
| discipleship and evangelism | التلمذة والكرازة | للكرازة والتلمذة (openbiblestories.org/ar) | yes | Word order follows this page's English. |
| resource | مورد / موارد | موارد (all siblings) | yes |  |
| Translation helps | أدوات المساعدة في الترجمة | أدوات المساعدة في الترجمة (openbiblestories.org/ar/translate/) | yes |  |
| Open Bible Stories | Open Bible Stories (Latin) | Open Bible Stories in Latin on openbiblestories.org/ar and translationcore.com/ar; «قصص الكتاب المقدس المفتوحة» once on churchbased.bible/ar/training/ | yes | Siblings are split; the product's own site wins per the brief. |
| Start Learning | ابدأ التعلّم | ابدأ الآن / ابدأ الترجمة / تعلّم المزيد (siblings; no exact match) | yes | Identical in hero, nav and church CTA. |
| John 3:16 | يوحنا 3: 16 | Van Dyck book name يوحنا | yes |  |

**Changes (14)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:hero.before` | ترجمة الكتاب المقدس تبدأ بـ | ترجمة الكتاب المقدس تبدأ | The preposition بـ was separated from its noun across two s (HomePage.astro line 24) and glued with a tatweel; letter joining then depends on shaping across element and colour boundaries. Paired with hero.highlight. Not verified in a browser. |
| `home:hero.highlight` | الفهم | بالفهم | Pair of the hero.before change: the whole word «بالفهم» sits in one span, matching meta.title («تبدأ بالفهم»). The highlighted word now includes the preposition. |
| `home:activities.items[1].desc` | اكتشفوا معًا معنى النص. | اكتشف معنى النص مع الآخرين. | The only plural imperative on the page; all other strings address one reader in the singular. 'Together' is kept as 'with others'. The same plural string is published on openbiblestories.org/ar/translate/. |
| `home:activities.items[3].title` | تحقّق من الأمانة | تأكّد من الأمانة | why.phases[2].desc already renders this activity as «تأكّد من أمانة الترجمة», and «تحقّق» is the name of the whole Check phase, so the wheel read 'Check: Check faithfulness'. Both reviewers proposed it. This departs from the wording on openbiblestories.org/ar/translate/. |
| `home:learn.cards[0].desc` | اكتشف أسس ترجمة الكتاب المقدس من خلال The Tano Story Series: When the Church Translates — سبعة فيديوهات جذابة قائمة على القصص، مدة كل منها نحو خمس دقائق، متوفرة بـ12 لغة. | اكتشف أسس ترجمة الكتاب المقدس من خلال The Tano Story Series: When the Church Translates — سبعة فيديوهات قصصية مشوّقة، مدة كل منها نحو خمس دقائق، ومتوفرة بـ12 لغة. | «جذابة قائمة على القصص» is a stiff literal 'story-based'; meta.description on the same page already says «فيديوهات قصصية». Facts (seven, about five minutes, 12) and the title unchanged. |
| `home:learn.cards[2].title` | قصص الكتاب المقدس المفتوحة | Open Bible Stories | The product's own Arabic site (openbiblestories.org/ar) keeps the name in Latin in its title, headings and body; the task rule is to use the title that site uses. The Arabic form was also ambiguous ('stories of the open Bible'). The card description explains in Arabic what it is. Owner may revert: churchbased.bible/ar/training/ is reported by both reviewers to use the Arabic form (I did not re-fet… |
| `home:learn.cards[2].desc` | ابدأ مع 50 قصة من الكتاب المقدس من الخليقة إلى الرؤيا. مصدر بسيط وفعّال للتلمذة والتبشير. | ابدأ مع 50 قصة من الكتاب المقدس من الخليقة إلى الرؤيا. مورد بسيط وفعّال للتلمذة والكرازة. | openbiblestories.org/ar describes this resource as «للكرازة والتلمذة»; «التبشير» carries a proselytising overtone in much of the Arab world. 'Resource' is «مورد» elsewhere on this page and on the siblings; «مصدر» means 'source'. |
| `home:coach.desc` | تعلّم ترجمة الكتاب المقدس من خلال محادثة موجَّهة. يساعدك BT Servant على الفهم والترجمة والتحقّق بإرشاد موثوق، في الوقت الذي تحتاجه. فقط اسأل. جرّب BT Servant على واتساب أو تيليجرام أو سيجنال أو عبر الويب. | تعلّم ترجمة الكتاب المقدس من خلال محادثة موجَّهة. يساعدك BT Servant على الفهم والترجمة والتحقّق بإرشاد موثوق، في الوقت الذي تحتاج إليه. ما عليك إلا أن تسأل. جرّب BT Servant على WhatsApp أو Telegram أو Signal أو على الويب… | Product names must stay as they are; btservant.ai/ar and openbiblestories.org/ar/translate/ keep them in Latin («على WhatsApp وTelegram وSignal وعلى الويب»). Grammar: احتاج takes إلى (btservant.ai/ar: «تحتاج إليه»). «فقط اسأل» is a word-for-word calque of 'Just ask'. First sentence and untouched. |
| `home:chat.bubble` | أنا هنا لمساعدتك في مهام ترجمة الكتاب المقدس العامة. إليك ما يمكنني فعله: تلخيص مقطع: كتب، أصحاحات، أو آيات. إرشادات عملية FIA: شرح الخطوات أو تطبيقها. مساعدات الترجمة: التحديات الشائعة. الكلمات المفتاحية: المصطلحات الأس… | أنا هنا لمساعدتك في مهام ترجمة الكتاب المقدس العامة. إليك ما يمكنني فعله: تلخيص مقطع: أسفار أو أصحاحات أو آيات. إرشادات حول عملية FIA: شرح الخطوات أو تطبيقها. أدوات المساعدة في الترجمة: التحديات الشائعة. الكلمات المفتاحي… | Three text-only edits inside the list; markup unchanged. Books of the Bible are «أسفار» in church usage and on the siblings. «إرشادات عملية FIA» is read first as 'practical FIA guidance'; «حول» removes the ambiguity. «مساعدات» suggests aid/relief; openbiblestories.org/ar/translate/ says «أدوات المساعدة في الترجمة». |
| `home:chat.botResponse` | مرحبًا! أنا BT Servant ، مساعدك في ترجمة الكتاب المقدس. 🙂 يسعدني مساعدتك في ترجمة يوحنا 3: 16 ! قبل أن نبدأ الترجمة، أحتاج أن أرشدك أولًا خلال مرحلة الفهم . هذا جزء مهم من عملية الترجمة — يجب أن تفهم المقطع بعمق قبل أن … | مرحبًا! أنا BT Servant ، مساعدك في ترجمة الكتاب المقدس. 🙂 يسعدني مساعدتك في ترجمة يوحنا 3: 16 ! قبل أن نبدأ الترجمة، عليّ أن أرافقك أولًا في مرحلة الفهم . هذا جزء مهم من عملية الترجمة — يجب أن تفهم المقطع بعمق قبل أن تت… | UTC: the Arabic phase names start with ا/ت/ت, so the Latin initials explained nothing (and UTC is better known as a time standard). No sibling uses Arabic initials, so none were invented; the three English words in parentheses show where U, T, C come from, Arabic first. «تَرجِم» is vowelled to match the wheel label (bare «ترجم» can read as past tense). «أرشدك خلال» was a calque of 'walk you throug… |
| `home:church.heading` | في جميع أنحاء العالم، تعمل الكنائس معًا لتفهم وتترجم وتتحقّق لتشارك كلمة الله. | في جميع أنحاء العالم، تعمل الكنائس معًا لتفهم وتترجم وتتحقّق، كي تشارك كلمة الله. | Two back-to-back لـ purpose clauses read as a run-on list of four verbs and hid the purpose. Phase verbs and unchanged. |
| `home:deeper.desc` | Foundations BT هي مجرد البداية. إذا أردت التعمّق أكثر، فإن هذين الموردين يأخذانك إلى عمق أكبر في مبادئ ترجمة الكتاب المقدس وممارستها. | Foundations BT مجرد البداية. إذا أردت أن تستكشف المزيد، فهذان الموردان يتعمّقان أكثر في مبادئ ترجمة الكتاب المقدس وممارستها. | «يأخذانك إلى عمق أكبر» is a calque of 'take you deeper', and 'deep' appeared three times in two lines (the label above also says «التعمّق أكثر»). Dropping «هي» avoids assigning a gender to the product name (OBS treats it as masculine). Verifier amended: The editor's rewrite is kept except one word: it had turned 'just the beginning' into «مجرد بداية» ('just a beginning'), an unmotivated shift from… |
| `home:deeper.items[1].title` | الترجمة الكنسية للكتاب المقدس | ترجمة الكتاب المقدس على أساس الكنيسة | «الكنسية» reads as 'ecclesiastical' or as a church's official Bible version (the open question in docs/native-review.md). The card links to churchbased.bible, whose Arabic edition is titled exactly this (verified on https://churchbased.bible/ar/). |
| `home:deeper.items[1].desc` | تعرّف على نموذج الترجمة القائم على الكنيسة وكيف تقود الكنائس المحلية هذا العمل. | تعرّف أكثر على نموذج ترجمة الكتاب المقدس على أساس الكنيسة، وكيف تقود الكنائس المحلية هذا العمل. | A third wording for 'church-based' on one card; now the published term. Restores 'more' and 'Bible' from the English. |

**Questions for a native reviewer**

- activities.items[1].desc: «اكتشف معنى النص مع الآخرين» replaces the published plural «اكتشفوا معًا معنى النص». Is the singular better, or does the plural read naturally here because the activity is done together? Note that «مع الآخرين» also ends activities.items[4].desc with a different meaning; would «مع فريقك» be clearer?
- learn.cards[2].title: the name is now Latin «Open Bible Stories», following openbiblestories.org/ar. churchbased.bible/ar/training/ writes «قصص الكتاب المقدس المفتوحة». Which serves readers who do not read Latin script, and is the Arabic form ambiguous ('stories of the open Bible')?
- The Check phase is «تحقّق» here and on openbiblestories.org/ar, «راجع» on translationcore.com/ar, and «فحص» on churchbased.bible/ar. Which do Arabic-speaking translation teams actually say? The organisation should settle one word across its sites.
- activities.items[2].title «اعتمد استخدام اللغة» (Approve Language Use): does «اعتمد» read as 'approve' or as 'rely on / adopt'?
- activities.items[1].title «افهم المعنى» (English 'Learn Meaning') sits inside the phase «افهم». Is the repetition fine, or would «تعرّف على المعنى» be better, mirroring the phase description?
- learn.cards[2].desc: is «الكرازة» right across your churches (Orthodox, Catholic, Evangelical), or is «البشارة» (used on churchbased.bible/ar) more widely natural?
- chat.botResponse: are the English words in brackets after each list item a help in explaining «UTC», or a distraction? Does «عليّ أن أرافقك أولًا في مرحلة الفهم» sound warm?
- «ترجمة الكتاب المقدس على أساس الكنيسة»: this is the published title, but does «على أساس الكنيسة» sound natural, compared with «بقيادة الكنيسة» on translationcore.com/ar?
- Rendering check by someone who reads Arabic: the hero highlight «بالفهم», the three wheel labels, and the lines mixing Latin names (BT Servant, WhatsApp, Open Bible Stories, the bracketed English words) inside right-to-left text.
- learn.cards[0].title «سلسلة قصص تانو»: is «تانو» the spelling used in the Arabic videos themselves?

## zh: Chinese (Simplified)

**Register.** Form of address: informal 你 in every string of home.json and ui.json; 您 occurs 0 times in both (programmatic count), so address is consistent. Sibling sites, fetched 2026-12-30, are split:
- churchbased.bible/zh uses 您 only (home 4, about 1, training 7, research 1, stories 7; no 你).
- openbiblestories.org/zh uses mostly 您 (home 6, /translate/ 16), with 2 你 in the home FAQ.
- btservant.ai/zh uses 你 only (11).
- translationcore.com/zh uses 你 only (2).

So 你 matches the two tool sites and the BT Servant chat this page shows, but not churchbased.bible, which is more deferential. 你 is normal and warm for church teaching material and is not disrespectful to pastors, so I left it. Whether to move to 您 is a decision for the whole family of sites that a native reviewer should make.

Religious vocabulary is ordinary Protestant (Union Version) usage: 圣经, 经文, 神的话语, 教会 (people, not a building), 事工, 门徒训练, 传福音, 约翰福音. It is plain, not academic or corporate. The stiffest items are the activity titles 核准语言用法 and 确认忠实性, which I left alone because they are published verbatim on openbiblestories.org/zh/translate/.

Typography: full-width punctuation throughout. A programmatic scan found no half-width punctuation after a Han character, no stray space between Han characters, and no space after full-width punctuation. A space is kept between Han and Latin product names (我是 BT Servant). Digits are unspaced (12种, 50个, 约翰福音3:16), where sibling sites write "50 个"; this is consistent inside the file.

Limits: I am an AI model, not a native human reviewer. These are careful judgements against fetched reference pages, not a substitute for a native church reader.

**Verifier's summary.** The real diff matches the editor's report: 12 strings changed in /home/user/foundations-bt-website/src/i18n/zh/home.json, and ui.json is unchanged. I kept 11, amended 1, reverted none, and made 1 additional fix.

- **Amended, learn.cards[3].desc:** the editor's 认识指导人忠实翻译… misreads as "get to know the supervisor", and 思考问题 reads as a verb phrase in a list. It now reads 由七节短课、思考题和塔诺故事系列组成的引导式学习之旅。你将认识忠实翻译圣经的各项指导原则。
- **Additional fix, meta.description:** 简单易懂的框架 changed to 简单的框架, so the sentence shared with hero.desc has one rendering.

I checked the editor's reference claims against fresh fetches of nine pages: churchbased.bible/zh (home, about, training, research, stories), openbiblestories.org/zh (home, /translate/), btservant.ai/zh and translationcore.com/zh. The claims hold:
- 以教会为本的圣经翻译 is churchbased.bible's own name.
- 上帝 appears on none of the nine pages.
- openbiblestories.org/zh keeps "Open Bible Stories" in English and has 从创世到启示录 and 翻译辅助资料.
- The framework block on OBS /translate/ matches this locale verbatim.
- UTC appears on no sibling page.

Two things the editor did not mention: translationcore.com/zh uses 教会主导 and 以教会为中心 rather than 以教会为本, and it addresses readers as 你.

The structural check prints OK for home and ui, and check-locales reports "All locale checks passed". 您 and 上帝 each occur 0 times in the final files, and the phase names 理解 / 翻译 / 核查 are identical everywhere they appear.

Confidence is medium. I am an AI, not a native reader. A human check is essential for the 你/您 and 神/上帝 choices, the English "Open Bible Stories" title, the length of the UTC gloss on a phone, and the inherited framework wording shared with the OBS site.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | 圣经翻译 | 圣经翻译 (churchbased.bible/zh, translationcore.com/zh) | yes |  |
| Church-based Bible translation | 以教会为本的圣经翻译 | 以教会为本的圣经翻译 (churchbased.bible/zh, 35 occurrences over 5 pages) | yes | translationcore.com/zh uses 教会主导 and 以教会为中心 instead, so the family is not uniform. The card links to churchbased.bible, so that site's own name is used. |
| Understand / Translate / Check | 理解 / 翻译 / 核查 | 理解、翻译、核查 (openbiblestories.org/zh/translate/ framework block) | yes | Identical in why.phases, meta.description, coach.desc, chat.botResponse and church.heading. translationcore.com/zh uses 检查 for Check. All three are 2 characters, so the wheel labels are fine. |
| Six activity titles | 分享经文 / 理解意思 / 核准语言用法 / 确认忠实性 / 传达意思 / 记录译文 | The same six on openbiblestories.org/zh/translate/ | yes | Unchanged, verbatim match. 理解意思 reuses the phase word for "Learn Meaning", and 核准 / 忠实性 sound official; flagged for the native reviewer. |
| faithful / faithfulness | 忠实 (忠实翻译圣经, 忠实原意, 确认忠实性) | 忠实 (OBS zh framework block); churchbased.bible/zh uses 忠心地翻译 for people | yes | 忠实 for a translation and 忠心 for people is the normal distinction. |
| clear, natural | 清晰、自然 | 清晰、自然 (OBS zh); 清楚 / 自然 (translationcore.com/zh) | yes |  |
| Scripture / passage | 经文 | 经文 (OBS zh, translationcore.com/zh) | yes |  |
| God's Word | 神的话语 | 神的话语 / 神话语 (churchbased.bible/zh, btservant.ai/zh); 上帝 appears 0 times | yes | Changed from 上帝的话语 by the editor. Both are valid; the native reviewer should confirm. |
| the church / the Global Church | 教会 / 全球教会 / 世界各地的教会 / 本地教会 | 教会, 本地教会, 各地教会 (churchbased.bible/zh); 全球教会 once on its research page | yes | Refers to people, not a building. |
| community | 群体 | 群体 (OBS zh, translationcore.com/zh); 社区 (churchbased.bible/zh) | yes | Siblings are split. 群体 is the better word for a language community; 社区 suggests a neighbourhood. |
| heart language | 母语 | 母语 (OBS zh framework block); 心灵的语言 (churchbased.bible/zh) | yes | Matches the published framework wording. 母语 is plainer; 心灵的语言 is a calque. |
| framework | 框架 | Foundations BT 框架 (OBS zh) | yes |  |
| principles | 原则 (三项基本原则, 指导原则) | OBS zh says 三个步骤 (three steps) in its heading | **no** | This page follows its own English source ("three foundational principles"), which is correct here. The difference lies in the OBS page. |
| discipleship and evangelism | 门徒训练和传福音 | 门徒训练 (churchbased.bible/zh, OBS zh); 福音传播 (OBS zh); 传扬福音 (churchbased.bible/zh) | yes | 传福音 is the everyday church term. 福音传播 on OBS is more bookish and I did not copy it. |
| Start Learning | 开始学习 | No direct equivalent on the sibling sites | yes | Identical in hero.ctaStart, church.cta and ui nav.start. |
| Open Bible Stories | Open Bible Stories (English) | Open Bible Stories (openbiblestories.org/zh, translationcore.com/zh); 《开放式圣经故事》（Open Bible Stories） (churchbased.bible/zh/training/) | yes | Follows the destination site. The Chinese title is not uniform across the family. |
| The Tano Story Series | 塔诺故事系列 | None; neither 塔诺 nor Tano appears on any fetched sibling page | yes | Cannot be verified against a reference. Inherited from the previous site; the English title is in the description. |
| UTC | UTC（英文 Understand、Translate、Check 的首字母） | None; UTC appears 0 times on the sibling pages | yes | No localised initials exist, so none were invented. The gloss ties the letters to the three Chinese phase names. |
| John 3:16 | 约翰福音3:16 | Chinese Union Version book name 约翰福音 | yes |  |
| An initiative of unfoldingWord | unfoldingWord 的一项事工 | unfoldingWord 发起的一项事工 (translationcore.com/zh) | yes | Close enough; unchanged. |

**Changes (13)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | 一个简单易懂的框架，帮助你理解圣经翻译：理解、翻译和核查。你可以从免费的故事视频、引导式对话和视频课程开始学习。 | 一个简单的框架，帮助你理解圣经翻译：理解、翻译和核查。你可以从免费的故事视频、引导式对话和视频课程开始学习。 | After the hero edit, the same English sentence ("A simple framework for understanding Bible translation") had two Chinese renderings: 简单易懂的框架 in meta and 简单的框架 in hero. The English says only "simple", and 易懂 beside 理解 is redundant. Aligned to the hero wording; the rest is unchanged. |
| `home:hero.desc` | 一个简单易懂的圣经翻译框架。 | 一个简单的框架，帮助你理解圣经翻译。 | The old line meant 'a simple, easy-to-understand Bible translation framework' and lost 'for understanding Bible translation' (open question in docs/native-review.md, confirmed by both reviewers). Now parallels meta.description. |
| `home:learn.cards[1].desc` | 通过引导式对话与 BT Servant 一起学习。BT Servant 帮助你理解并应用忠实圣经翻译的原则。 | 通过引导式对话与 BT Servant 一起学习。BT Servant 帮助你理解并应用忠实翻译圣经的原则。 | 忠实圣经翻译 stacks a modifier on a compound noun without 的 and reads as a calque; 忠实翻译圣经 is the natural order and matches 忠实翻译一段经文 in the chat mockup. |
| `home:learn.cards[2].title` | 开放圣经故事 | Open Bible Stories | openbiblestories.org/zh/, the card's destination, keeps the name in English throughout (12 occurrences on its home page) and publishes no Chinese title; the brief says to use what that site uses. Flagged as a question because readers without English lose the gloss. |
| `home:learn.cards[2].desc` | 从创世记到启示录，共50个圣经故事。是门徒训练和传福音的简单而有力的资源。 | 先从50个圣经故事入手，内容从创世到启示录。这是一份简单而有力的资源，可用于门徒训练和传福音。 | 创世记 is the book of Genesis where the English says Creation; openbiblestories.org/zh/translate/ has 从创世到启示录 (verified). 'Get started with' was missing. The second sentence had no subject. Number 50 kept in the file's unspaced digit style. |
| `home:learn.cards[3].desc` | 由七节短课、反思问题和塔诺故事系列组成的引导式学习之旅。你将发现指导忠实圣经翻译的各项原则。 | 由七节短课、思考题和塔诺故事系列组成的引导式学习之旅。你将认识忠实翻译圣经的各项指导原则。 | 反思 suggests examining one's own faults; church study material says 思考问题. 发现…原则 and 忠实圣经翻译 were word-for-word English. Seven sessions preserved; 塔诺 unchanged. Verifier amended: Two defects in the editor's version. (1) 认识指导人忠实翻译… misreads: 指导人 is also a noun ("supervisor"), so the clause first reads as "you will get to know the supervisor". I recast it with the standard collocation 指导原则. (2) 思考问题 in… |
| `home:coach.desc` | 通过引导式对话学习圣经翻译。BT Servant 在你需要的时候，以可信赖的指导帮助你理解、翻译和核查。尽管开口询问。 可在 WhatsApp、Telegram、Signal 或网页上试用 BT Servant。 | 通过引导式对话学习圣经翻译。BT Servant 在你需要的时候，以可信赖的指导帮助你理解、翻译和核查。尽管问吧。 可在 WhatsApp、Telegram、Signal 或网页上试用 BT Servant。 | 尽管开口询问 mixes colloquial 尽管开口 with formal 询问 and is heavy for the two-word tagline 'Just Ask.' Phase words untouched. |
| `home:chat.bubble` | 我在这里协助处理一般的圣经翻译任务。以下是我能做的： 总结经文： 书卷、章节或经文。 FIA 流程指导： 讲解或应用相关步骤。 翻译帮助： 常见的翻译难题。 关键词： 经文中的关键术语。 设置回复语言： 选择你的语言。 你想让我做哪一项？ | 我可以协助你完成一般的圣经翻译工作。以下是我能做的： 总结经文： 书卷、章或节。 FIA 流程指导： 讲解或应用相关步骤。 翻译辅助： 常见的翻译难题。 关键词： 经文中的关键术语。 设置回复语言： 选择你的语言。 你想让我做哪一项？ | (1) Removed the half-width space after each of the five full-width colons. (2) 书卷、章节或经文 was muddled: 章节 already means chapters and verses and 经文 repeated the label; now 书卷、章或节. (3) 我在这里协助处理…任务 was a literal 'I'm here to assist with tasks' and sounded like software. (4) 翻译帮助 is a calque; openbiblestories.org/zh/translate/ calls these 翻译辅助资料 (verified), so the label is 翻译辅助. Markup unchanged. |
| `home:chat.botResponse` | 欢迎！我是 BT Servant ，你的圣经翻译助手。🙂 我很乐意帮你翻译 约翰福音3:16 ！ 在开始翻译之前，我需要先带你了解 理解 这个阶段。这是翻译过程中重要的一环——在能够忠实翻译一段经文之前，你需要先深入理解它。 我使用的流程叫做 UTC ： 理解经文 翻译经文 核查译文 | 欢迎！我是 BT Servant ，你的圣经翻译助手。🙂 我很乐意帮你翻译 约翰福音3:16 ！ 在开始翻译之前，我需要先带你走过 理解 这个阶段。这是翻译过程中重要的一环——在能够忠实翻译一段经文之前，你需要先深入理解它。 我使用的流程叫做 UTC （英文 Understand、Translate、Check 的首字母）： 理解经文 翻译经文 核查译文 | (1) UTC: the bullets read 理解 / 翻译 / 核查, so the initials matched nothing visible and UTC is otherwise known in Chinese as the time standard. No sibling page uses Chinese initials (0 occurrences of UTC on the four pages fetched), so UTC is kept with a one-line gloss; the bullets stay identical to the wheel labels. (2) 带你了解理解 put 了解 and 理解 back to back; 带你走过 renders 'walk you through'. (3) Removed th… |
| `home:chat.browserPlaceholder` | 今天我能帮你什么？ | 今天有什么可以帮你的？ | The old wording was a word-for-word rendering of 'How can I help you'; the new one is the usual Chinese assistant phrasing. |
| `home:church.heading` | 世界各地的教会正携手合作， 通过理解、翻译和核查来分享上帝的话语。 | 世界各地的教会正携手合作， 通过理解、翻译和核查来分享神的话语。 | Consistency with the organisation's sites: churchbased.bible/zh and btservant.ai/zh write 神的话语, and no fetched sibling page uses 上帝. Both are legitimate Protestant usage, so this is alignment, not correction; flagged for native confirmation. |
| `home:deeper.items[1].title` | 教会主导的圣经翻译 | 以教会为本的圣经翻译 | The card links to churchbased.bible, whose Chinese edition names itself 以教会为本的圣经翻译 (7 occurrences on its home page; 0 of 教会主导). 教会主导 means 'church-led'. |
| `home:deeper.items[1].desc` | 了解以教会为中心的翻译模式，以及本地教会如何引领这项事工。 | 进一步了解以教会为本的圣经翻译模式，以及本地教会如何引领这项事工。 | 以教会为中心 ('church-centric') was a second rendering of the same term inside one card and not the one churchbased.bible/zh uses. Also restores 'more' and 'Bible' from the English. 引领 kept (see rejected). |

**Questions for a native reviewer**

- 你 or 您? This page uses 你 throughout, as btservant.ai/zh and translationcore.com/zh do. churchbased.bible/zh uses 您 only, and openbiblestories.org/zh mostly 您. Which suits pastors and church leaders, and should the Chinese sites be aligned?
- 神 or 上帝? church.heading now reads 神的话语 to match the sibling sites, which never use 上帝. Is 神 right for the intended readers?
- learn.cards[2].title is the English "Open Bible Stories", as on openbiblestories.org/zh. Would readers without English be better served by "Open Bible Stories（开放式圣经故事）", the form on churchbased.bible/zh/training/? One form should be chosen for all sites.
- The UTC gloss in the chat mockup, （英文 Understand、Translate、Check 的首字母）: is it clear, and is it too long for the chat bubble on a phone? Please check it visually on a narrow screen.
- learn.cards[3].desc: is 思考题 the natural word for "reflection questions" in your church context (or 反思问题 / 讨论题)? Does 你将认识忠实翻译圣经的各项指导原则 read naturally?
- why.phases[2].desc 确认译文忠实原意 is shared verbatim with openbiblestories.org/zh/translate/. Should it be 忠于原意, and is bare 群体 clear as "community" or should it be 语言群体? If changed, change both sites together.
- why.phases[0].desc 原始读者: could 原始 be heard as "primitive"? Would 最初的读者 be better? This is also shared with the OBS site.
- The activity titles 理解意思 (reuses the phase name for "Learn Meaning"), 核准语言用法 and 确认忠实性 sound somewhat official. Are they acceptable for lay readers?
- 塔诺故事系列: is 塔诺 the form used in the Chinese videos themselves, or should the title keep "Tano"?
- coach.desc 尽管问吧 for "Just Ask.": warm enough without being too casual?
- learn.cards[2].desc 从创世到启示录 pairs an event (Creation) with a book (Revelation), as the English and the OBS site do. Is that natural, or would 从创世记到启示录 (Genesis to Revelation) be what readers expect?
- Digit spacing: this page writes 12种 / 50个 / 约翰福音3:16 without spaces, while sibling sites write "50 个". Should a house style be set?
- The family uses three renderings of "church-based": 以教会为本 (churchbased.bible), and 教会主导 and 以教会为中心 (translationcore.com). Should one be standardised?

## sw: Swahili

**Register.** Swahili has no formal/informal pronoun; the choice is singular versus plural address. After the edits every string addresses one reader in the singular (Jifunze, Anza, Gundua, Hakikisha, Tazama, Jaribu, hukusaidia, lugha yako); the single plural imperative (Gundueni) is gone, and I found no remaining mixed form. This matches churchbased.bible/sw (Jifunze Zaidi, Anza Sasa, Tazama), openbiblestories.org/sw, btservant.ai/sw and translationcore.com/sw, all singular. Second joined commands are in the subjunctive, as on the sibling sites. Religious vocabulary is everyday church Swahili (Maandiko, Neno la Mungu, kanisa/makanisa, uanafunzi, uinjilisti, Yohana 3:16) and is plain enough for pastors and lay leaders; the only slightly learned words are 'Istilahi' and 'hadhira', both also used on the sibling sites. Tone is warm and direct, not corporate. Two vocabulary differences from churchbased.bible/sw remain by design: this page says 'jamii' for community (as OBS and translationCore do) where churchbased.bible says 'jumuiya', and 'lugha ya mama' for heart language where churchbased.bible says 'lugha ya mioyo yao' / 'lugha mama'. Both are correct Swahili; a native reviewer should decide whether to unify. I am an AI, not a native speaker: grammar and reference-site alignment are verified, naturalness judgments are inferences.

**Verifier's summary.** The real diff matches the editor's report: 21 strings changed in /home/user/foundations-bt-website/src/i18n/sw/home.json, none in ui.json. I kept 20, amended one (activities.items[5].desc, word order), and reverted none.

I fetched churchbased.bible/sw (home and /about/), openbiblestories.org/sw (home and /translate/), btservant.ai/sw and translationcore.com/sw, and checked each reason that cited them. All the citations hold: Kagua, yenye mwongozo, Uumbaji, bila malipo, Istilahi, makanisa ya mtaa and "Tafsiri ya Biblia inayotegemea Kanisa" are all published on those sites. The churchbased.bible sitemap URL returned a 404 page, so I read only its home and About pages.

One editor reason was overstated: "mchakato mwaminifu" in why.heading was grammatical. I kept the new wording because it matches the phrase used elsewhere on the page.

The structural check prints OK for home and ui, markup is identical to HEAD for every changed string, and check-locales passes. Address is singular throughout, the three phase names are the same words everywhere, and the numbers match the English.

Confidence is medium. Grammar and alignment with the sibling sites are checked; naturalness is my inference as an AI, not a native speaker's judgment. A human check is essential on "kawaida" for natural and "shiriki" for share. The rendered width of the lengthened UTC line in the chat mockup was not checked, since building was not allowed in this step.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | tafsiri ya Biblia | tafsiri ya Biblia (all four sibling sites) | yes |  |
| Church-Based Bible Translation | Tafsiri ya Biblia Inayotegemea Kanisa | Tafsiri ya Biblia inayotegemea Kanisa (churchbased.bible/sw); 'inayoongozwa na kanisa' (translationcore.com/sw) | yes | Aligned with the linked site. The organisation uses two renderings across its sites. |
| Understand / Translate / Check | Elewa / Tafsiri / Kagua (kuelewa, kutafsiri, kukagua in running text) | Elewa / Tafsiri / Kagua (translationcore.com/sw) | yes | Same stems in wheel, meta, coach, chat and church heading. The Foundations BT block on openbiblestories.org/sw/translate/ still says Angalia and needs updating outside this repository. |
| Six activity titles | Shiriki Maandiko; Elewa Maana; Idhinisha Matumizi ya Lugha; Thibitisha Uaminifu; Wasilisha Maana; Rekodi Tafsiri | Identical on openbiblestories.org/sw/translate/ | yes | Unchanged. 'Elewa Maana' reuses the phase word where English distinguishes Learn from Understand. |
| faithful / faithfulness | yenye uaminifu / kwa uaminifu / uaminifu | kwa uaminifu (churchbased.bible/sw); 'tafsiri aminifu' (OBS block) | yes |  |
| clear | kwa uwazi / inaeleweka wazi | kwa uwazi (translationcore, btservant) | yes |  |
| natural | kwa namna ya kawaida / ya kawaida | lugha ya kawaida (translationcore.com/sw); Wa kawaida (btservant.ai/sw) | yes | Aligned with siblings, but 'kawaida' can mean ordinary. Needs a native decision. |
| Scripture | Maandiko | Maandiko | yes |  |
| God's Word | Neno la Mungu | Neno la Mungu | yes |  |
| the church / Global Church | kanisa, makanisa; Kanisa Ulimwenguni Kote | kanisa, Kanisa; 'duniani kote' (churchbased.bible/sw); no fixed sibling term for Global Church | yes |  |
| local churches | makanisa ya mtaa | kanisa la mtaa / makanisa ya mtaa (churchbased.bible/sw) | yes | 'mtaa' is a specific parish unit in some denominations. |
| community | jamii | jumuiya (churchbased.bible/sw); jamii (OBS, translationCore) | **no** | Matches two siblings, differs from churchbased.bible. Both words are correct; left unchanged. |
| heart language | lugha ya mama | lugha ya mioyo yao; lugha mama (churchbased.bible/sw) | **no** | Understandable and common; not the same phrase as churchbased.bible. Left unchanged, flagged. |
| framework | mfumo | Mfumo wa Foundations BT (OBS) | yes |  |
| principles | kanuni | no direct sibling equivalent found | yes |  |
| discipleship and evangelism | uanafunzi na uinjilisti | uinjilisti na uanafunzi (OBS); nyenzo za uanafunzi (churchbased.bible) | yes |  |
| Start Learning | Anza Kujifunza | Anza Sasa, Anza Mafunzo, Jifunze Zaidi (churchbased.bible) | yes |  |
| guided | yenye mwongozo | Mwanzo wenye mwongozo (translationcore.com/sw) | yes |  |
| free | bila malipo (meta); bure (footer) | both used on sibling sites | yes |  |
| Open Bible Stories | Open Bible Stories | Open Bible Stories (openbiblestories.org/sw keeps the English title) | yes |  |
| Skip to content | Ruka hadi maudhui | Ruka hadi maudhui (OBS, btservant, translationCore); Nenda kwa maudhui (churchbased.bible) | yes |  |

**Changes (22)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | Mfumo rahisi wa kuelewa tafsiri ya Biblia: elewa, tafsiri na angalia. Anza na video za hadithi za bure, mazungumzo yaliyoongozwa na kozi ya video. | Mfumo rahisi wa kuelewa tafsiri ya Biblia: elewa, tafsiri na kagua. Anza na video za hadithi bila malipo, mazungumzo yenye mwongozo, na kozi ya video. | "mazungumzo yaliyoongozwa na kozi ya video" reads as "conversation led BY a video course" (na after a passive marks the agent). "hadithi za bure" can read as "worthless stories"; "bila malipo" is the wording on openbiblestories.org/sw. Phase word follows Kagua. |
| `home:why.heading` | Kila mchakato mwaminifu wa tafsiri ya Biblia hujengwa juu ya kanuni tatu za msingi. | Kila mchakato wa tafsiri ya Biblia yenye uaminifu hujengwa juu ya kanuni tatu za msingi. | "mchakato mwaminifu" calls the process itself faithful/loyal; the rest of the page says "tafsiri ya Biblia yenye uaminifu" (learn.cards[1], [3]). One rendering of the term now. |
| `home:why.phases[1].desc` | Wasilisha maana katika lugha nyingine — kwa uwazi, kwa asili, na kwa uaminifu. | Wasilisha maana katika lugha nyingine — kwa uwazi, kwa namna ya kawaida, na kwa uaminifu. | "kwa asili" means by origin / originally, and next to "maana ya awali" is read as "according to the original". translationcore.com/sw renders the idea as "lugha ya kawaida". Used "kwa namna ya kawaida" rather than reviewer B's "kwa lugha ya kawaida" to avoid repeating "lugha" in one clause. |
| `home:why.phases[2].name` | Angalia | Kagua | Angalia means look at / watch. Verified: translationcore.com/sw labels the same three phases Elewa / Tafsiri / Kagua, and the step list on openbiblestories.org/sw/translate/ uses Kagua; the only sibling use of Angalia is the Foundations BT block on that OBS page, which was copied from this site. 5 letters, shorter than before, so the wheel label is unaffected. |
| `home:why.phases[2].desc` | Thibitisha uaminifu na idhinisha matumizi ya lugha ili jamii iamini tafsiri hiyo. | Thibitisha uaminifu na uidhinishe matumizi ya lugha ili jamii iamini tafsiri hiyo. | Second of two joined commands takes the subjunctive in standard Swahili; the sibling sites do this ("na uchapishe", "na uisome"). |
| `home:activities.items[1].desc` | Gundueni pamoja maana ya maandishi. | Gundua maana ya maandishi pamoja na wengine. | Only plural imperative on the page; every other string addresses one reader. Keeps "together". |
| `home:activities.items[2].desc` | Hakikisha lugha ni ya asili na wazi. | Hakikisha lugha ni ya kawaida na inaeleweka wazi. | "lugha ya asili" is the usual phrase for original/native language. Aligned with why.phases[1].desc. |
| `home:activities.items[4].desc` | Shiriki ujumbe uliotafsiriwa na wengine. | Shiriki na wengine ujumbe uliotafsiriwa. | As written it reads "Share the message that was translated by others". Moving "na wengine" removes the ambiguity and keeps the page's verb "shiriki" (chosen over the reviewers' "Washirikishe" for term consistency with "Shiriki Maandiko" and sibling usage). |
| `home:activities.items[5].desc` | Andika na hifadhi tafsiri hiyo. | Andika tafsiri hiyo na uihifadhi. | Subjunctive with object marker for the second command, as above. Verifier amended: Editor's 'Andika na uihifadhi tafsiri hiyo' was grammatical but lopsided (bare first verb, object-marked second verb, object postponed). Putting the object after the first verb is the normal order and is the pattern OBS uses ('tafuta lugha yako, na ufungue ukurasa wake'). |
| `home:learn.cards[0].title` | Mfululizo wa Hadithi za Tano | Mfululizo wa Hadithi za “Tano” | Open item in docs/native-review.md: tano is the numeral five, so the title reads "series of five / fifth stories" and the same card then says seven videos of about five minutes. Tano is a name (the live foundationsbt.com Arabic title transliterates it, and the YouTube playlists are titled "The Tano Story Series"); quotation marks mark it as one. |
| `home:learn.cards[1].desc` | Jifunze na BT Servant kupitia mazungumzo yaliyoongozwa. BT Servant hukusaidia kuelewa na kutumia kanuni za tafsiri ya Biblia yenye uaminifu. | Jifunze na BT Servant kupitia mazungumzo yenye mwongozo. BT Servant hukusaidia kuelewa na kutumia kanuni za tafsiri ya Biblia yenye uaminifu. | "yaliyoongozwa" is a completed past passive ("that was led"), a calque of guided. "yenye mwongozo" is the form translationcore.com/sw uses ("Mwanzo wenye mwongozo"); used for all occurrences of guided instead of the reviewers' "yanayokuongoza" so the term is one rendering. |
| `home:learn.cards[2].desc` | Anza na hadithi 50 za Biblia kuanzia Mwanzo hadi Ufunuo. Rasilimali rahisi lakini yenye nguvu kwa uanafunzi na uinjilisti. | Anza na hadithi 50 za Biblia, kuanzia Uumbaji hadi Ufunuo. Rasilimali rahisi lakini yenye nguvu kwa uanafunzi na uinjilisti. | English says Creation; Mwanzo is the book of Genesis. Verified: openbiblestories.org/sw/translate/ has "kuanzia Uumbaji hadi Ufunuo". |
| `home:learn.cards[3].desc` | Safari ya kujifunza iliyoongozwa ya vipindi saba vifupi, maswali ya kutafakari, na Mfululizo wa Tano. Utagundua kanuni zinazoongoza tafsiri ya Biblia yenye uaminifu. | Safari ya kujifunza yenye mwongozo, katika vipindi saba vifupi, pamoja na maswali ya kutafakari na Mfululizo wa Hadithi za “Tano”. Utagundua kanuni zinazoongoza tafsiri ya Biblia yenye uaminifu. | "Mfululizo wa Tano" is exactly how Swahili says "the fifth series", and it differed from the card title. "iliyoongozwa ya" stacked two modifiers after a past passive. Seven sessions preserved. |
| `home:coach.desc` | Jifunze tafsiri ya Biblia kupitia mazungumzo yaliyoongozwa. BT Servant hukusaidia kuelewa, kutafsiri, na kuangalia kwa mwongozo wa kuaminika, wakati wowote unapouhitaji. Uliza tu. Jaribu BT Servant kwenye WhatsApp, Teleg… | Jifunze tafsiri ya Biblia kupitia mazungumzo yenye mwongozo. BT Servant hukusaidia kuelewa, kutafsiri, na kukagua kwa mwongozo wa kuaminika, wakati wowote unapouhitaji. Uliza tu. Jaribu BT Servant kwenye WhatsApp, Telegr… | Check phase word must match the wheel label (kukagua); "guided" as in learn.cards[1].desc. |
| `home:chat.bubble` | Niko hapa kukusaidia na kazi za jumla za tafsiri ya Biblia. Haya ndiyo ninayoweza kufanya: Kufupisha kifungu: Vitabu, sura, au mistari. Mwongozo wa mchakato wa FIA: Kueleza au kutumia hatua. Misaada ya tafsiri: Changamot… | Niko hapa kukusaidia na kazi za jumla za tafsiri ya Biblia. Haya ndiyo ninayoweza kufanya: Kufupisha kifungu: Vitabu, sura, au mistari. Mwongozo wa mchakato wa FIA: Kueleza au kutumia hatua. Misaada ya tafsiri: Changamot… | The label was explained with itself (English: Keywords / Key terms); btservant.ai/sw uses "istilahi" for terms. "Weka" was an imperative in a list whose other labels are infinitives/nouns (Kufupisha…). Rest of the string and all markup unchanged. |
| `home:chat.botResponse` | Karibu! Mimi ni BT Servant , msaidizi wako wa tafsiri ya Biblia. 🙂 Ningependa kukusaidia kutafsiri Yohana 3:16 ! Kabla hatujaanza kutafsiri, ninahitaji kwanza kukuongoza kupitia hatua ya Kuelewa . Hii ni sehemu muhimu y… | Karibu! Mimi ni BT Servant , msaidizi wako wa tafsiri ya Biblia. 🙂 Ningependa kukusaidia kutafsiri Yohana 3:16 ! Kabla hatujaanza kutafsiri, ninahitaji kwanza kukuongoza kupitia hatua ya Kuelewa . Hii ni sehemu muhimu y… | UTC matched nothing on screen (three items starting with K). No sibling site uses Swahili initials, so UTC is kept and glossed once, as the fr and ru locales in this checkout now do. Check item follows Kagua. List kept as infinitives (reviewer B) rather than imperatives (reviewer A): natural for step names and matches "hatua ya Kuelewa" above. Adds seven words to one line of the chat mockup; layou… |
| `home:church.label` | Jiunge na Kanisa la Ulimwenguni | Jiunge na Kanisa Ulimwenguni Kote | "la Ulimwenguni" attaches a possessive to a locative. Chosen over A's "Kanisa la Ulimwengu Mzima", which can suggest a worldly church, and over "Duniani Kote", which would repeat the heading's first words. |
| `home:church.heading` | Duniani kote, makanisa yanafanya kazi pamoja kuelewa, kutafsiri, na kuangalia ili kushiriki Neno la Mungu. | Duniani kote, makanisa yanafanya kazi pamoja kuelewa, kutafsiri, na kukagua ili kushiriki Neno la Mungu. | Phase word only. |
| `home:deeper.label` | Unataka kwenda kina zaidi? | Unataka kujifunza kwa kina zaidi? | Word-for-word calque of "go deeper"; kina needs "kwa" (the page already says "kwa kina" in chat.botResponse). |
| `home:deeper.desc` | Foundations BT ni mwanzo tu. Ikiwa unataka kuchunguza zaidi, rasilimali hizi mbili huingia kina zaidi katika kanuni na utendaji wa tafsiri ya Biblia. | Foundations BT ni mwanzo tu. Ikiwa unataka kuchunguza zaidi, rasilimali hizi mbili zinaeleza kwa kina zaidi kanuni na utendaji wa tafsiri ya Biblia. | Same calque ("enter depth"). |
| `home:deeper.items[1].title` | Tafsiri ya Biblia Inayoongozwa na Kanisa | Tafsiri ya Biblia Inayotegemea Kanisa | The card links to churchbased.bible, whose Swahili edition names itself "Tafsiri ya Biblia inayotegemea Kanisa" (verified on /sw/about/, many occurrences). The link label should match its destination. |
| `home:deeper.items[1].desc` | Jifunze zaidi kuhusu mfumo wa tafsiri unaoongozwa na kanisa na jinsi makanisa ya mahali hapo yanavyoongoza kazi hii. | Jifunze zaidi kuhusu tafsiri ya Biblia inayotegemea kanisa na jinsi makanisa ya mtaa yanavyoongoza kazi hii. | "makanisa ya mahali hapo" means "the churches of that place" with no place named; churchbased.bible/sw uses "kanisa la mtaa / makanisa ya mtaa". "mfumo" is this page's word for the Foundations framework, and "Bible" had been dropped; now matches the card title. |

**Questions for a native reviewer**

- Natural: does 'kwa namna ya kawaida' / 'lugha ni ya kawaida' say natural-sounding, or does it suggest plain or unremarkable? It follows translationcore.com/sw and btservant.ai/sw, but I could not confirm the term Swahili-speaking translators actually use. This is the least certain term on the page.
- Check phase: confirm 'Kagua' (was 'Angalia'). If accepted, the Foundations BT block on openbiblestories.org/sw/translate/ needs the same change.
- Share: is 'Shiriki na wengine ujumbe uliotafsiriwa' and 'kushiriki Neno la Mungu' heard as giving to others, or as partaking? Stricter Swahili would use 'Washirikishe wengine' / 'kuwashirikisha wengine Neno la Mungu'. The sibling sites use 'shiriki'.
- Tano: are the quotation marks in 'Mfululizo wa Hadithi za “Tano”' enough to stop it being read as the number five? Who or what Tano is was not established.
- Church-based: 'inayotegemea Kanisa' (churchbased.bible) versus 'inayoongozwa na kanisa' (translationcore.com). Which should the organisation use everywhere? 'inayotegemea' can be heard as 'dependent on the church'.
- Local churches: is 'makanisa ya mtaa' understood across Tanzania and Kenya and across denominations, or is 'makanisa ya mahali' safer?
- Community and heart language: keep 'jamii' and 'lugha ya mama', or switch to churchbased.bible's 'jumuiya' and 'lugha ya moyo'?
- Should the activity title 'Elewa Maana' become 'Jifunze Maana' so it differs from the phase name 'Elewa', as the English does?
- 'Istilahi kuu' in the chat mockup: plain enough for church leaders?
- Someone should view the chat mockup at mobile width: the UTC gloss adds '(kwa Kiingereza: Understand, Translate, Check)' to one line. I did not build or render the page.

## pt: Portuguese (Brazil)

**Register.** Form of address: Brazilian "você" with third-person imperatives (Aprenda, Comece, Descubra, Experimente, Conheça, veja) in every string of home.json and ui.json. There is no "tu", no "o senhor", and no "-lo/-la" object pronoun for the reader left anywhere. The chat mockup, previously the only formal and masculine-only part, now matches the rest of the page.

Sibling sites, fetched 2026-12-30: churchbased.bible/pt ("pode ajudar você a traduzir a Bíblia para o seu idioma", "Você está pronto"), openbiblestories.org/pt ("dá a você liberdade"), btservant.ai/pt ("nos apps que você já usa") and translationcore.com/pt all use the same "você" address. The level suits Brazilian pastors and church leaders: respectful and warm, not stiff.

Religious vocabulary is plain evangelical Brazilian Portuguese (as Escrituras, a Palavra de Deus, discipulado e evangelismo, igrejas locais, fidelidade, Igreja Global). "Igreja" always means people.

Two style differences from the sibling sites remain, both internally consistent and left alone:
- Buttons are infinitives (Começar a Aprender, Assistir à Série); the siblings use imperatives (Comece agora, Experimente o BT Servant).
- Headings use English-style capitals (Quatro Formas de Começar); the siblings use sentence case.

Also noted, not changed: "língua" and "idioma" are both used for "language" (língua in the framework text, idioma in the interface and chat labels). The siblings mix them as well.

Confidence: terminology claims were checked against the live pages. Naturalness judgements are an AI's, not a native reader's, and no native speaker has reviewed this locale.

**Verifier's summary.** The real diff matches the editor's report: 8 strings changed in /home/user/foundations-bt-website/src/i18n/pt/home.json, none in ui.json. I kept 6, amended 2, and reverted none. No additional fixes were needed after the cold read.

**Amended**
- `chat.userMessage`: "Me ajude a traduzir João 3:16" became "Preciso de ajuda para traduzir João 3:16". Starting a sentence with "Me" is colloquial Brazilian usage that normative grammar counts as an error, and it would look careless to many pastors and to readers outside Brazil. The new wording is a statement rather than an imperative, a small shift from the English.
- `deeper.items[1].desc`: added one word, "veja" ("...baseada na igreja e veja como as igrejas locais..."), because "Conheça X e como..." reads awkwardly.

**Kept**
- `coach.desc`: "compreender" now matches the phase name used everywhere else.
- `chat.botResponse`: "você" forms replace the formal masculine "-lo", and UTC is glossed once as English initials.
- `chat.browserPlaceholder`, `chat.bubble` and `deeper.desc`: the editor's reasons hold.
- `deeper.items[1].title`: "Tradução da Bíblia Baseada na Igreja" is exactly what churchbased.bible/pt calls itself.

I confirmed the editor's citations on the live pages of churchbased.bible/pt, openbiblestories.org/pt (home and /translate/), btservant.ai/pt and translationcore.com/pt. I also settled the point the editor left unchecked: "Compreender" (11 characters) sits in the top wheel segment, where the sizing code in Wheel.astro still gives the full 24px.

The structural check prints OK for both files and `scripts/check-locales.mjs` reports "All locale checks passed". The build was not run and nothing was rendered, so the slightly longer chat message is untested in the bubble.

The address is "você" throughout, matching all four sibling sites. Three terminology differences from the siblings remain as owner decisions: "tradução bíblica" versus "tradução da Bíblia", "modelo" versus "estrutura", and infinitive versus imperative buttons.

Confidence is medium. The terminology is evidence-backed, but naturalness calls such as "Boas-vindas!", "Treinador" and the amended chat message are an AI's judgement, and a native Brazilian reader should confirm them.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation (generic) | tradução bíblica | tradução da Bíblia (churchbased.bible/pt, translationcore.com/pt, openbiblestories.org/pt) | **no** | Both are standard Brazilian usage and this site is consistent (about 12 strings). The siblings prefer "tradução da Bíblia". Switching is a house-style decision for the owner; not changed. |
| Church-Based Bible Translation (name of sibling site / movement) | Tradução da Bíblia Baseada na Igreja | Tradução da Bíblia Baseada na Igreja (churchbased.bible/pt) | yes | Verified on the live page. translationcore.com/pt says "tradução da Bíblia centrada na igreja" for "church-centric", a different English term. |
| Understand / Translate / Check | Compreender / Traduzir / Verificar | Compreender / Traduzir / Verificar (openbiblestories.org/pt/translate/); Entender / Traduzir / Revisar (translationcore.com/pt) | yes | Identical in why.phases, meta.description, coach.desc, chat.botResponse and church.heading. Follows OBS, which publishes this same framework; translationCore differs and that is a matter for that site. "Compreender" is 11 characters but sits in the top wheel segment, where the sizing code in Wheel.a… |
| UTC (initials in chat mockup) | UTC (do inglês Understand, Translate, Check) | No Portuguese initials on any sibling site | yes | English initials kept and explained once, then the three Portuguese phase names. |
| Six activity titles | Compartilhar as Escrituras; Compreender o Significado; Aprovar o Uso da Língua; Confirmar a Fidelidade; Comunicar o Significado; Registrar a Tradução | Same six titles and descriptions on openbiblestories.org/pt/translate/ | yes | Word for word, descriptions included. |
| faithful / faithfulness | fiel / fielmente / fidelidade | fiel, fidelidade (OBS, translationCore, churchbased) | yes |  |
| clear, natural | clara, natural (de forma clara, natural e fiel) | clara, natural e fiel (OBS) | yes |  |
| Scripture | as Escrituras | as Escrituras (all sibling sites) | yes |  |
| God's Word | a Palavra de Deus | a Palavra de Deus (churchbased, btservant) | yes |  |
| the church / Global Church | igrejas, igrejas locais, Igreja Global | a igreja, a igreja local (churchbased) | yes | Always people, never a building or "eclesiástico". |
| community | a comunidade | a comunidade (OBS, churchbased) | yes |  |
| heart language | língua materna | língua materna (OBS, same sentence); "na língua do seu coração" (churchbased) | yes | Follows the OBS wording of the framework. "Língua materna" (mother tongue) is the plainer term; churchbased's phrase is warmer. Either is acceptable. |
| framework | modelo (O Modelo, Explorar o Modelo, As Seis Atividades do Modelo) | estrutura (OBS: "A estrutura Foundations BT") | **no** | Deliberate. "Modelo" is the more natural word for lay readers; "estrutura" reads as a literal rendering. After the edit "modelo" is no longer also used for the church-based model. |
| principles | princípios (três princípios fundamentais) | OBS says "três passos" for the same three items | yes | Matches the English of this page ("three foundational principles"). The chat mockup calls Understand an "etapa" (phase), also following the English. |
| discipleship and evangelism | discipulado e evangelismo | evangelismo e discipulado (OBS) | yes |  |
| Start Learning | Começar a Aprender (hero, nav, church CTA) | Comece agora / Comece a traduzir (siblings, imperative) | **no** | Same wording in all three places. Infinitive buttons are an accepted pt-BR interface convention; a style choice, not an error. |
| Open Bible Stories | Open Bible Stories | Open Bible Stories (kept in English on openbiblestories.org/pt) | yes |  |
| John 3:16 | João 3:16 | Book name João is standard | yes | Printed Brazilian Bibles (ARA, NAA, NVI) separate chapter and verse with a full stop (João 3.16); the colon is also widespread. Left for a native reader. |
| Skip to content / Language | Pular para o conteúdo / Idioma | Pular para o conteúdo / Idioma (OBS, btservant, translationCore) | yes |  |
| An initiative of unfoldingWord | Uma iniciativa da [unfoldingWord] | Uma iniciativa da (translationcore.com/pt) | yes |  |

**Changes (8)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:coach.desc` | Aprenda tradução bíblica por meio de uma conversa guiada. O BT Servant ajuda você a entender, traduzir e verificar com orientação confiável, exatamente quando precisar. É só perguntar. Experimente o BT Servant no WhatsAp… | Aprenda tradução bíblica por meio de uma conversa guiada. O BT Servant ajuda você a compreender, traduzir e verificar com orientação confiável, exatamente quando precisar. É só perguntar. Experimente o BT Servant no What… | The first phase is "Compreender" on the wheel, in the chat mockup, church.heading and on openbiblestories.org/pt/translate/; only this string said "entender". One word changed. |
| `home:chat.bubble` | Estou aqui para ajudar com tarefas gerais de tradução bíblica. Veja o que posso fazer: Resumir uma passagem: Livros, capítulos ou versículos. Orientação do processo FIA: Explicar ou aplicar as etapas. Ajudas de tradução:… | Estou aqui para ajudar com tarefas gerais de tradução bíblica. Veja o que posso fazer: Resumir uma passagem: Livros, capítulos ou versículos. Orientação sobre o processo FIA: Explicar ou aplicar as etapas. Ajudas de trad… | "Orientação do processo" reads as guidance belonging to the process; "sobre" gives the intended meaning. "Fazer uma opção" is not idiomatic; "tarefas" repeats the word already used in the bubble's first sentence. Markup untouched. |
| `home:chat.userMessage` | Ajude-me a traduzir João 3:16 | Preciso de ajuda para traduzir João 3:16 | This is a message a user types in a WhatsApp-style chat; the enclitic form is bookish and made the mockup sound translated. Both reviewers proposed it. Book name and reference unchanged. Verifier amended: The editor's "Me ajude a traduzir" starts a sentence with an unstressed pronoun. That is everyday spoken Brazilian usage, but normative grammar counts it as an error, many pastors and teachers wi… |
| `home:chat.botResponse` | Bem-vindo! Eu sou o BT Servant , seu assistente de tradução bíblica. 🙂 Terei prazer em ajudá-lo a traduzir João 3:16 ! Antes de começarmos a tradução, preciso guiá-lo primeiro pela etapa de Compreender . Essa é uma part… | Boas-vindas! Eu sou o BT Servant , seu assistente de tradução bíblica. 🙂 Vai ser um prazer ajudar você a traduzir João 3:16 ! Antes de começarmos a tradução, preciso primeiro guiar você pela etapa de Compreender . Essa … | (1) Address: "-lo" and "Bem-vindo" are formal and masculine-only while the rest of the page and the sibling sites say "você"; "Terei prazer em" is stiff for a chat. (2) UTC: the reader was told the process is called UTC and then shown items starting C-T-V; no sibling site uses Portuguese initials, so UTC is kept and glossed once as English. All tags, styles and the emoji are unchanged (check-local… |
| `home:chat.browserPlaceholder` | Como posso ajudá-lo hoje? | Como posso ajudar você hoje? | Same formal, masculine-only "-lo"; aligned to "você". |
| `home:deeper.desc` | Foundations BT é apenas o começo. Se você quiser explorar mais, estes dois recursos aprofundam os princípios e a prática da tradução bíblica. | O Foundations BT é apenas o começo. Se você quiser explorar mais, estes dois recursos aprofundam os princípios e a prática da tradução bíblica. | Product names take the article elsewhere on the page ("O BT Servant") and on openbiblestories.org/pt/translate/ ("no site do Foundations BT"). |
| `home:deeper.items[1].title` | Tradução Bíblica Baseada na Igreja | Tradução da Bíblia Baseada na Igreja | The card links to churchbased.bible, whose Portuguese edition names itself "Tradução da Bíblia Baseada na Igreja" in its header and body (verified on the live page). |
| `home:deeper.items[1].desc` | Conheça o modelo de tradução baseado na igreja e como as igrejas locais estão à frente desse trabalho. | Conheça a tradução da Bíblia baseada na igreja e veja como as igrejas locais estão à frente desse trabalho. | The old string dropped "Bible" and used "modelo", which on this page already means the Foundations BT framework ("O Modelo"). Now uses the sibling site's term. I kept the existing verb "Conheça" rather than "Saiba mais sobre" to limit the change. Verifier amended: The editor's reason holds: the old string omitted "Bíblia" and used "modelo", which this page reserves for the Foundations BT framework… |

**Questions for a native reviewer**

- chat.botResponse: is "Boas-vindas!" a natural standalone greeting from a chat assistant for your readers, or would "Bem-vindo!" or simply "Olá!" be better?
- chat.userMessage: I replaced the editor's "Me ajude a traduzir João 3:16" with "Preciso de ajuda para traduzir João 3:16" to avoid starting a sentence with "Me". Do you prefer this, the original "Ajude-me a traduzir", or the colloquial "Me ajude"?
- coach.label: does "Seu Treinador de Tradução" sound like a sports coach? Would "Mentor", "Orientador" or "Instrutor" be warmer? Note that "mentor" may already name a human role in church-based translation.
- chat.botResponse: is "UTC (do inglês Understand, Translate, Check)" clear, or would you drop the initials and just say "O processo que uso tem três etapas:"?
- activities.items[2].desc: "Garantir que a língua seja natural e clara" - should it be "a linguagem"? If so, openbiblestories.org/pt should change too, since it publishes the same sentence.
- "tradução bíblica" (this site) versus "tradução da Bíblia" (all sibling sites): should this site switch so the organisation's sites agree?
- "modelo" (this site) versus "estrutura" (openbiblestories.org/pt) for "framework": which should both sites use?
- Scripture reference: "João 3:16" or "João 3.16", as printed in ARA, NAA and NVI?
- learn.cards[0].desc shows the English title "The Tano Story Series: When the Church Translates". Is there an official Portuguese title for the videos? Many readers will not understand the English.
- Buttons are infinitives ("Começar a Aprender") and headings use English-style capitals ("Quatro Formas de Começar"); sibling sites use imperatives and sentence case. Which should this site follow?
- Is this locale meant only for Brazil, or also for readers in Mozambique, Angola and Portugal? "Você" and "ajudar você" are Brazilian; if the wider audience matters, a reader from one of those countries should look at it too.
- deeper.label "Quer ir mais fundo?" - natural enough, or would "Quer se aprofundar?" read better?

## id: Indonesian

**Register.** Form of address: formal second person "Anda" in every string of both files, with polite bare or -lah imperatives (Pelajari, Mulailah, Belajarlah, Coba, Tanyakan saja). In the chat mockup the assistant says "Saya" and inclusive "kita". A search of both files finds no kamu / kalian / engkau, and my cold read found no -mu forms, so address is consistent.

This matches all four sibling sites, which I fetched myself: churchbased.bible/id ("Apakah Anda siap memulai perjalanan CBBT Anda?"), btservant.ai/id ("Bimbingan yang dapat Anda percayai"), translationcore.com/id ("ke dalam bahasa Anda"), openbiblestories.org/id ("Temukan bahasa Anda"). The level suits pastors and church leaders: respectful, plain, not bureaucratic.

Religious vocabulary is mainstream Indonesian Protestant usage and agrees with churchbased.bible/id: Alkitab, Kitab Suci, Firman Allah, gereja lokal, pemuridan, penginjilan, Yohanes 3:16 (LAI Terjemahan Baru book name). "Gereja" always means people or congregations. The one word slightly more official than the rest is "mengesahkan / sahkan"; it is the wording published on openbiblestories.org/id/translate/, so I left it.

Limits: I am an AI, not a native speaker. Only the home page and /id/translate/ of the sibling sites were read; the churchbased.bible sitemap returned no /id/ sub-page links, so no sub-pages of that site were checked. The sibling sites are partly machine-translated, so agreement with them shows organisational consistency, not native validation.

**Verifier's summary.** The diff is real and matches the editor's report: 13 strings changed in /home/user/foundations-bt-website/src/i18n/id/home.json and 1 in /home/user/foundations-bt-website/src/i18n/id/ui.json. I kept 12, amended 2, and reverted none.

**Amendments**
- **`deeper.items[1].desc`**: added "tentang" ("Pelajari lebih lanjut tentang model …"). Without it the adverb sat awkwardly between verb and object.
- **`chat.botResponse`**: the UTC gloss now reads "(dari bahasa Inggris: Understand, Translate, Check)". This labels the three foreign words as English, as most other locales in this repo already do.

**Checks**
- Every sibling-site citation in the editor's reasons held up when I fetched the pages myself (churchbased.bible/id, openbiblestories.org/id and /id/translate/, btservant.ai/id, translationcore.com/id).
- The structural check prints OK for both files, and `scripts/check-locales.mjs` reports "All locale checks passed".
- The cold read found no further clear errors: address is "Anda" throughout, phase names are identical in all five places, and numbers match the English.

**Still open**
- openbiblestories.org/id/translate/ still prints "mempercayai" in the sentence this site shares with it; that site should be corrected to "memercayai".
- Only the home pages (plus OBS /id/translate/) were read; the churchbased.bible sitemap returned no /id/ sub-page links.
- The words most in need of a human native check are the published framework terms shared with the OBS site ("Memahami Makna", "Mengesahkan", "Mencatat"), the UTC gloss, and "bagian Alkitab" versus "perikop". I am an AI, not a native speaker, so naturalness judgments are mine alone.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | penerjemahan Alkitab (process) / terjemahan (product) | penerjemahan Alkitab; terjemahan (churchbased.bible/id, translationcore.com/id) | yes | Used the same way in every string. |
| Church-Based Bible Translation | Penerjemahan Alkitab Berbasis Gereja | Penerjemahan Alkitab Berbasis Gereja (CBBT) on churchbased.bible/id | yes | translationcore.com/id varies ("berpusat pada gereja", "dipimpin gereja"); the churchbased.bible form is the title of that site and the right one here. |
| Understand / Translate / Check | Memahami / Menerjemahkan / Memeriksa | Memahami / Menerjemahkan / Memeriksa (openbiblestories.org/id/translate/ wheel); translationcore.com/id uses imperatives Pahami / Terjemahkan / Periksa | yes | Identical in why.phases, meta.description, coach.desc, chat.botResponse and church.heading. "Menerjemahkan" is 13 characters and will shrink on the wheel; no shorter correct form keeps the match with the OBS wheel. |
| UTC | UTC (dari bahasa Inggris: Understand, Translate, Check) | Not used on any Indonesian sibling page read | yes | Initials kept, glossed once as English, followed by the Indonesian phase names. Adds words that are not in the English source. |
| Six activity titles | Membagikan Kitab Suci; Memahami Makna; Mengesahkan Penggunaan Bahasa; Memastikan Kesetiaan; Menyampaikan Makna; Mencatat Terjemahan | Identical on openbiblestories.org/id/translate/ | yes | "Memahami Makna" repeats the phase name where English has Learn vs Understand; "Mencatat" implies writing. Both left because they are the published wording; see questions. |
| faithful / faithfulness | setia / kesetiaan | "dengan setia" (churchbased.bible/id); "yang setia" (openbiblestories.org/id) | yes |  |
| clear, natural | jelas, wajar | jelas, wajar (openbiblestories.org/id, translationcore.com/id); churchbased.bible/id has "dapat dimengerti … enak dibaca" | yes | btservant.ai/id uses "Alami" for a different sense (natural interaction). |
| Scripture | Kitab Suci | Kitab Suci | yes |  |
| God's Word | Firman Allah | Firman Allah (churchbased.bible/id); Firman Tuhan (btservant.ai/id, translationcore.com/id) | yes | Both are standard; the siblings are split between them. |
| the church / the Global Church | gereja, gereja-gereja lokal, Gereja Global | gereja lokal, Gereja; "gerakan global" (churchbased.bible/id) | yes | "Gereja Global" as a phrase is not on the sibling pages I read; understandable, slightly calqued. |
| community | komunitas | komunitas | yes |  |
| heart language | bahasa ibu | bahasa ibu (openbiblestories.org/id wheel); bahasa hati (churchbased.bible/id home page) | yes | Plainer term kept; the organisation's own sites are split. |
| framework | Kerangka Kerja | "Kerangka Foundations BT" (openbiblestories.org/id/translate/) | yes | Same root; the sibling drops "Kerja". |
| principles | prinsip / prinsip-prinsip | The OBS page says "tiga langkah" in the parallel sentence | yes | This site follows its own English ("principles"). |
| discipleship and evangelism | pemuridan dan penginjilan | penginjilan dan pemuridan (openbiblestories.org/id) | yes |  |
| Start Learning | Mulai Belajar | No exact match; churchbased.bible/id has "Mulai Sekarang" | yes | Identical in hero, church and nav. |
| Open Bible Stories | Open Bible Stories | Open Bible Stories (untranslated on openbiblestories.org/id) | yes |  |
| trusted guidance | bimbingan tepercaya | bimbingan tepercaya (btservant.ai/id) | yes |  |
| passage | bagian Alkitab / bagian | perikop (btservant.ai/id, translationcore.com/id); bagian (openbiblestories.org/id) | **no** | Deliberate: "perikop" is semi-technical and fits a single verse poorly. A native reader should confirm. |

**Changes (14)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:why.heading` | Setiap proses penerjemahan Alkitab yang setia dibangun atas tiga prinsip dasar. | Setiap proses penerjemahan Alkitab yang setia dibangun di atas tiga prinsip dasar. | The standard construction is "dibangun di atas"; bare "dibangun atas" is clipped. openbiblestories.org/id/translate/ words the parallel sentence "dibangun di atas tiga langkah" (verified by re-fetch). |
| `home:why.phases[2].desc` | Pastikan kesetiaan terjemahan dan sahkan penggunaan bahasanya, sehingga komunitas mempercayai terjemahan tersebut. | Pastikan kesetiaan terjemahan dan sahkan penggunaan bahasanya, sehingga komunitas memercayai terjemahan tersebut. | Spelling only: "memercayai" is the KBBI standard form, in line with the standard "tepercaya" the sibling sites use. The wording, including "sahkan", is deliberately unchanged (see rejected). |
| `home:learn.cards[0].desc` | Temukan dasar-dasar penerjemahan Alkitab melalui The Tano Story Series: When the Church Translates — tujuh video berbasis cerita yang menarik, masing-masing sekitar lima menit, tersedia dalam 12 bahasa. | Temukan dasar-dasar penerjemahan Alkitab melalui The Tano Story Series: When the Church Translates — tujuh video cerita yang menarik, masing-masing sekitar lima menit, tersedia dalam 12 bahasa. | "video berbasis cerita" is a calque of "story-based videos"; meta.description on the same page already says "video cerita". Numbers unchanged. The English series title inside is untouched. |
| `home:learn.cards[2].cta` | Jelajahi Kisah-kisahnya | Jelajahi Kisah-Kisahnya | The other buttons are in title case; in Indonesian title case both halves of a reduplicated word are capitalised. churchbased.bible/id writes its button "Baca Kisah-Kisahnya" (verified). |
| `home:learn.cards[3].desc` | Perjalanan belajar terpandu tujuh sesi dengan sesi singkat, pertanyaan renungan, dan Seri Cerita Tano. Anda akan menemukan prinsip-prinsip yang memandu penerjemahan Alkitab yang setia. | Perjalanan belajar terpandu dalam tujuh sesi singkat, dengan pertanyaan renungan dan Seri Cerita Tano. Anda akan menemukan prinsip-prinsip yang memandu penerjemahan Alkitab yang setia. | Both reviewers flagged it: "terpandu tujuh sesi dengan sesi singkat" stacks modifiers and repeats "sesi", and has to be read twice. Every fact is kept (seven sessions, short, reflection questions, Tano series). |
| `home:learn.cards[3].cta` | Tonton Kursusnya | Ikuti Kursusnya | In Indonesian one "mengikuti kursus" (takes a course); "menonton kursus" is a calque of "watch the course". "Tonton" stays on the series button, so the two buttons are now also distinguishable. |
| `home:coach.desc` | Pelajari penerjemahan Alkitab melalui percakapan terpandu. BT Servant membantu Anda memahami, menerjemahkan, dan memeriksa dengan bimbingan yang dapat dipercaya, kapan pun Anda membutuhkannya. Tinggal tanya. Coba BT Serv… | Pelajari penerjemahan Alkitab melalui percakapan terpandu. BT Servant membantu Anda memahami, menerjemahkan, dan memeriksa dengan bimbingan tepercaya, tepat saat Anda membutuhkannya. Tanyakan saja. Coba BT Servant di Wha… | (1) "bimbingan tepercaya" is the phrase BT Servant's own Indonesian site uses (btservant.ai/id: "Dapatkan bimbingan tepercaya", "Terimalah bimbingan tepercaya", verified). (2) "kapan pun" means "whenever" and loses "right when"; "tepat saat" restores it. (3) "Tinggal tanya." is street-colloquial and the only break in the polite Anda register. Phase verbs and unchanged. |
| `home:chat.bubble` | Saya di sini untuk membantu tugas-tugas umum penerjemahan Alkitab. Berikut yang bisa saya lakukan: Meringkas suatu bagian: Kitab, pasal, atau ayat. Panduan proses FIA: Menjelaskan atau menerapkan langkah-langkah. Bantuan… | Saya di sini untuk membantu tugas-tugas umum penerjemahan Alkitab. Berikut yang bisa saya lakukan: Meringkas suatu bagian Alkitab: Kitab, pasal, atau ayat. Panduan proses FIA: Menjelaskan atau menerapkan langkah-langkahn… | Main fix, the open question in docs/native-review.md: the last line asked "which of these do YOU want to do?"; the English is "which would you like ME to do?". Smaller fixes: "suatu bagian" at first mention is vague (a part of what?), so "bagian Alkitab" once; "langkah-langkahnya" ties the steps to FIA; "Atur" was an imperative inside a list of things the assistant does that opens with "Meringkas"… |
| `home:chat.botResponse` | Selamat datang! Saya BT Servant , asisten penerjemahan Alkitab Anda. 🙂 Saya ingin membantu Anda menerjemahkan Yohanes 3:16 ! Sebelum kita mulai menerjemahkan, saya perlu memandu Anda melalui tahap Memahami terlebih dahu… | Selamat datang! Saya BT Servant , asisten penerjemahan Alkitab Anda. 🙂 Dengan senang hati saya akan membantu Anda menerjemahkan Yohanes 3:16 ! Sebelum kita mulai menerjemahkan, saya perlu memandu Anda melalui tahap Mema… | (a) UTC: the reader was told the process is called "UTC" and then saw three words all beginning with M (Memahami, Menerjemahkan, Memeriksa); to many Indonesians UTC only means the time standard. None of the four Indonesian sibling pages uses UTC or localised initials (verified), so none are invented: the English words are glossed once in brackets after the unchanged UTC , and the list gives the In… |
| `home:chat.browserPlaceholder` | Bagaimana saya bisa membantu Anda hari ini? | Apa yang bisa saya bantu hari ini? | Both reviewers: the old string is a word-for-word calque of "How can I help you today?"; "Apa yang bisa saya bantu?" is the idiomatic service greeting and shorter for a placeholder. |
| `home:deeper.desc` | Foundations BT baru permulaan. Jika Anda ingin menjelajah lebih jauh, dua sumber daya ini akan membawa Anda lebih dalam ke prinsip dan praktik penerjemahan Alkitab. | Foundations BT barulah permulaan. Jika Anda ingin menjelajah lebih jauh, dua sumber daya ini akan menolong Anda mendalami prinsip dan praktik penerjemahan Alkitab. | "baru" also means "new", so "Foundations BT baru permulaan" is momentarily ambiguous; "barulah" removes that. "membawa Anda lebih dalam ke prinsip" is a calque of "take you deeper into"; "menolong Anda mendalami" is natural and echoes the label "Ingin lebih mendalami?". |
| `home:deeper.items[0].desc` | Alat dan sumber daya untuk mendukung dan memperkuat kualitas penerjemahan Alkitab. | Alat dan sumber daya untuk mendukung dan meningkatkan kualitas penerjemahan Alkitab. | "memperkuat kualitas" (strengthen quality) is not an Indonesian collocation; quality is "ditingkatkan". I kept "kualitas" rather than the reviewer's "mutu": only the verb was wrong. |
| `home:deeper.items[1].desc` | Pelajari model penerjemahan berbasis gereja dan bagaimana gereja lokal memimpin pekerjaan ini. | Pelajari lebih lanjut tentang model penerjemahan Alkitab berbasis gereja dan bagaimana gereja-gereja lokal memimpin pekerjaan ini. | The old string dropped "Alkitab", breaking the key term used in the title above it and across churchbased.bible/id; it also dropped "more" and made "local churches" singular. Verifier amended: Restoring "Alkitab", "more" and the plural was right. I added "tentang": "Pelajari lebih lanjut model …" puts the adverb between verb and object and reads awkwardly; "Pelajari lebih lanjut tentang …" is the … |
| `ui:footer.initiativePrefix` | Sebuah inisiatif | Sebuah inisiatif dari | Footer.astro renders this directly before the linked name unfoldingWord. translationcore.com/id uses "Sebuah inisiatif dari" in the same slot and "inisiatif dari unfoldingWord" in its footer (verified); "dari" also makes the relation clearer before a foreign camelCase name. Trailing space kept. |

**Questions for a native reviewer**

- chat.botResponse: "disebut UTC (dari bahasa Inggris: Understand, Translate, Check):" above the list Memahami / Menerjemahkan / Memeriksa. Is the English gloss helpful, or should the initials line be dropped from the Indonesian mockup?
- Activity title "Memahami Makna" repeats the phase name "Memahami" (English: Understand vs Learn Meaning). Would "Mempelajari Makna" be better? It would have to change on openbiblestories.org/id/translate/ too.
- "Mengesahkan Penggunaan Bahasa" / "sahkan penggunaan bahasanya": does "mengesahkan" sound too legal for a community agreeing the language sounds right? Would "Menyetujui" be better (on both sites)?
- "Mencatat Terjemahan" (Record Translation): "mencatat" implies writing down. Does it cover audio recording by oral teams, or is "merekam" / "mendokumentasikan" needed?
- learn.cards[3].cta "Ikuti Kursusnya" (take the course) replaces "Tonton Kursusnya" (watch the course). Right for a video course?
- coach.desc "Tanyakan saja." for "Just Ask.": right tone, or was the more casual "Tinggal tanya." warmer and acceptable?
- chat.bubble last line "Mana di antara pilihan ini yang Anda ingin saya lakukan?": natural, or better something like "Mana yang ingin Anda minta saya kerjakan?"
- "bagian Alkitab" vs "perikop" for passage: btservant.ai/id and translationcore.com/id use "perikop". Which is clearer for ordinary church members?
- "bahasa ibu" vs "bahasa hati" for heart language: churchbased.bible/id uses "bahasa hati", the OBS wheel uses "bahasa ibu".
- Is there an official Indonesian title for "The Tano Story Series: When the Church Translates"? It stays in English inside italics in all 18 locales.
- learn.cards[2].desc "sederhana namun kuat": is "kuat" natural for a "powerful" resource, or would "ampuh" / "berdampak besar" be better?
- church.label "Gereja Global": natural, or warmer as "Gereja di seluruh dunia"?
- why.phases[0].desc "pembaca aslinya" for "original audience": clear, or better "para pembaca pertamanya"?
- deeper.desc "barulah permulaan" vs "hanyalah permulaan" for "just the beginning".

## vi: Vietnamese

**Register.** Form of address: "bạn" (neutral, friendly second person) in every string of both files, with the chat assistant speaking as "tôi". I read all strings cold and found no "quý vị", "anh chị em", "các bạn" or any other second-person form, so address is consistent. Imperatives are bare on buttons ("Bắt đầu học", "Xem khóa học") and softened with "Hãy" in running text.

Comparison with sibling sites, from pages I fetched and read myself: churchbased.bible/vi (home, about), openbiblestories.org/vi (home, translate), btservant.ai/vi and translationcore.com/vi all address the reader as "bạn" and use "Hãy ..." imperatives. The locale matches them.

Religious vocabulary is Vietnamese Protestant throughout: Giăng, Hội Thánh, Lời Chúa, Phúc Âm, môn đồ hóa, truyền giảng, "cách trung thành". No Catholic forms (Gioan, Giáo Hội, Tin Mừng). The tone is plain and warm, not bureaucratic; the one officialese word is "phê duyệt", kept because it is the wording published for this framework on openbiblestories.org/vi/translate/.

Suitability for church leaders: my judgement, as an AI and not a native speaker, is that "bạn" is acceptable and matches every sibling site, while "quý vị" would be more deferential to pastors but stiffer. A native reviewer should make that call.

Differences from churchbased.bible/vi that remain: it writes "Hội thánh / hội thánh" (this page: "Hội Thánh", as translationcore.com/vi does); it prefers "phiên dịch" as the verb (this page: "dịch", as OBS and translationCore do, with "Phiên dịch" only in the model's name); it says "trung tín" once for faithfully and "ngôn ngữ của tấm lòng" for heart language (this page: "trung thành" and "tiếng mẹ đẻ", both as published on openbiblestories.org/vi/translate/).

**Verifier's summary.** The real diff matched the editor's report: five strings changed in /home/user/foundations-bt-website/src/i18n/vi/home.json, none in ui.json. I kept four and amended one (chat.botResponse); there were no additional fixes from the cold read.

- **Kept (4):** the church-based card title and description, the translationCore description, and "từ Sáng Thế đến Khải Huyền". I re-fetched churchbased.bible/vi (home, about), openbiblestories.org/vi (home, translate), btservant.ai/vi and translationcore.com/vi; each cited reference wording is there as the editor said.
- **Amended (chat.botResponse):**
  - Restored "trước đã". The editor's bare "đã" straight after the bold "Hiểu" can be misread as a dangling past-tense marker.
  - Labelled the bracket as "(tiếng Anh: Understand – Translate – Check)", so readers with no English know what the foreign words are. Several other locales label theirs the same way.
  - Kept the editor's "Tiến trình" unification.
- **Cold read:** address is "bạn" throughout, the phase names are identical everywhere they appear, numbers match the English, "Giăng 3:16" is correct, and product names are intact.
- **Checks:** the structural script prints OK for home and ui, and `node scripts/check-locales.mjs` reports "All locale checks passed" (vi: 1 of 63 strings identical to English).

Not verified: how the longer UTC line wraps in the chat mockup at mobile width, since I was told not to build or serve.

This is an AI review, not a native speaker's sign-off, and docs/native-review.md still records no human review for vi. A human check matters most for "phê duyệt", "ý nghĩa ban đầu", "sự thấu hiểu", the "Hội Thánh" capitalisation, and "bạn" versus "quý vị".

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation (generic) | dịch Kinh Thánh / việc dịch Kinh Thánh | churchbased.bible/vi: "phiên dịch Kinh Thánh" and "dịch Kinh Thánh" both; translationcore.com/vi and OBS: "dịch Kinh Thánh" | yes | Shorter everyday form, used consistently; "phiên dịch" reserved for the model's name. |
| Church-Based Bible Translation (name of model/site) | Phiên dịch Kinh Thánh dựa trên Hội Thánh | churchbased.bible/vi: "Phiên dịch Kinh Thánh dựa trên Hội thánh" | yes | Same words; differs only in capital T of "Thánh". |
| Understand / Translate / Check | Hiểu / Dịch / Kiểm tra | openbiblestories.org/vi/translate/: "Hiểu, dịch, kiểm tra"; translationcore.com/vi: Hiểu / Dịch / Kiểm tra | yes | Identical on the wheel, in meta.description, coach.desc, chat list and church.heading. Lengths 4, 4, 8; unchanged from HEAD. |
| UTC (initials) | UTC (tiếng Anh: Understand – Translate – Check) | No sibling page uses Vietnamese initials | yes | English initials kept and explained once; no invented initials. |
| Six activity titles | Chia sẻ Kinh Thánh; Tìm hiểu ý nghĩa; Phê duyệt cách dùng ngôn ngữ; Xác nhận tính trung thành; Truyền đạt ý nghĩa; Ghi lại bản dịch | openbiblestories.org/vi/translate/ shows "Tìm hiểu ý nghĩa", "Phê duyệt cách dùng ngôn ngữ", "Xác nhận tính trung thành" (the others were not in the text I extracted) | yes | The three I could see match word for word. |
| faithful / faithfulness | trung thành / tính trung thành / cách trung thành | OBS vi: "trung thành", "tính trung thành"; churchbased.bible/vi home: "cách trung tín" | yes | Follows the framework wording on OBS. "trung tín" is the more biblical word for a person's faithfulness; "trung thành" is the normal word for fidelity to a text. |
| clear, natural | rõ ràng, tự nhiên | OBS vi: "rõ ràng, tự nhiên và trung thành"; translationcore.com/vi: "chính xác, rõ ràng", "tự nhiên" | yes |  |
| Scripture / the text | Kinh Thánh / bản văn | OBS vi: "Kinh Thánh", "bản văn" | yes |  |
| God's Word | Lời Chúa | churchbased.bible/vi: "Lời Chúa" and "Lời Đức Chúa Trời"; translationcore.com/vi: "Lời Chúa" | yes |  |
| the church / the Global Church | Hội Thánh / Hội Thánh toàn cầu / các Hội Thánh địa phương | churchbased.bible/vi: "Hội thánh", "hội thánh địa phương"; translationcore.com/vi: "Hội Thánh" | **no** | Right word (people of God, Protestant usage; not "nhà thờ" or "giáo hội"). Capitalisation differs from churchbased.bible and the sibling sites disagree with each other; needs an organisation-wide decision. |
| community | cộng đồng | churchbased.bible/vi and OBS vi: "cộng đồng" | yes |  |
| heart language | tiếng mẹ đẻ | OBS vi/translate: "tiếng mẹ đẻ"; churchbased.bible/vi: "ngôn ngữ của tấm lòng" | yes | Follows OBS. "tiếng mẹ đẻ" (mother tongue) is the natural Vietnamese; "ngôn ngữ của tấm lòng" is a calque. I would not copy the churchbased.bible form. |
| framework | mô hình | openbiblestories.org/vi/translate/: "Mô hình Foundations BT" | yes | Also used for the church-based "model" in the last section; see question. |
| principles | nguyên tắc | OBS vi/translate says "ba bước" (three steps) for the same sentence | yes | "nguyên tắc" is the accurate rendering of the English here. |
| process | tiến trình (quy trình only in "quy trình FIA") | churchbased.bible/vi: "tiến trình phiên dịch" | yes |  |
| discipleship and evangelism | môn đồ hóa và truyền giảng Phúc Âm | OBS vi: "truyền giảng và môn đồ hoá"; churchbased.bible/vi: "môn đồ hóa", "rao truyền Phúc Âm" | yes | Spelling "hóa" matches churchbased.bible; OBS writes "hoá". Both are accepted spellings. |
| Start Learning | Bắt đầu học | Siblings: "Bắt đầu", "Bắt đầu dịch", "Bắt đầu huấn luyện" | yes | Identical in hero, church.cta and nav.start. |
| Open Bible Stories | Open Bible Stories | openbiblestories.org/vi/ keeps the English title | yes |  |
| John 3:16 | Giăng 3:16 | Book name of the standard Vietnamese Protestant Bible (1925 version and its revisions) | yes |  |

**Changes (5)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:learn.cards[2].desc` | Bắt đầu với 50 câu chuyện Kinh Thánh, từ Sự Sáng Tạo đến Khải Huyền. Một tài liệu đơn giản mà hữu hiệu cho việc môn đồ hóa và truyền giảng Phúc Âm. | Bắt đầu với 50 câu chuyện Kinh Thánh, từ Sáng Thế đến Khải Huyền. Một tài liệu đơn giản mà hữu hiệu cho việc môn đồ hóa và truyền giảng Phúc Âm. | Open Bible Stories' own Vietnamese pages describe the collection as "từ Sáng Thế đến Khải Huyền" (/vi/translate/) and "từ Sáng thế đến Khải huyền" (/vi/), both re-fetched. "Sáng Thế" still means the creation of the world, so the English sense is kept. The number 50 is unchanged. |
| `home:chat.botResponse` | Chào mừng bạn! Tôi là BT Servant , trợ lý dịch Kinh Thánh của bạn. 🙂 Tôi rất vui được giúp bạn dịch Giăng 3:16 ! Trước khi bắt đầu dịch, tôi cần cùng bạn đi qua giai đoạn Hiểu trước đã. Đây là một phần quan trọng của ti… | Chào mừng bạn! Tôi là BT Servant , trợ lý dịch Kinh Thánh của bạn. 🙂 Tôi rất vui được giúp bạn dịch Giăng 3:16 ! Trước khi bắt đầu dịch, tôi cần cùng bạn đi qua giai đoạn Hiểu trước đã. Đây là một phần quan trọng của ti… | Three edits in one string; all tags, inline styles, the emoji and the three list items are untouched. (1) UTC: the Vietnamese phase names start with H, D and K, so the reader could not tell what the letters stand for. No sibling page uses Vietnamese initials, so I added the three English words in brackets after the closing rather than invent initials; the list items stay identical to the wheel lab… |
| `home:deeper.items[0].desc` | Công cụ và tài liệu giúp hỗ trợ và nâng cao chất lượng bản dịch Kinh Thánh. | Công cụ và tài liệu để hỗ trợ và nâng cao chất lượng bản dịch Kinh Thánh. | "giúp hỗ trợ" stacks two verbs with the same meaning (help support), a machine-translation redundancy. Both reviewers flagged it. |
| `home:deeper.items[1].title` | Dịch Kinh Thánh dựa trên Hội Thánh | Phiên dịch Kinh Thánh dựa trên Hội Thánh | The card names and links to churchbased.bible, whose Vietnamese edition calls itself "Phiên dịch Kinh Thánh dựa trên Hội thánh" (re-fetched: page title and body of /vi/ and /vi/about/). The name should match what the reader sees after clicking. I kept this site's capitalisation "Hội Thánh" for consistency within the page; the sibling writes "Hội thánh". |
| `home:deeper.items[1].desc` | Tìm hiểu thêm về mô hình dịch Kinh Thánh dựa trên Hội Thánh và cách các Hội Thánh địa phương đang dẫn đầu công tác này. | Tìm hiểu thêm về mô hình Phiên dịch Kinh Thánh dựa trên Hội Thánh và cách các Hội Thánh địa phương đang dẫn dắt công việc này. | "dẫn đầu" means to be in first place; the English means the churches lead the work. Re-fetched evidence: churchbased.bible/vi/about/ has "Khi hội thánh dẫn dắt công việc phiên dịch" and translationcore.com/vi/ has "do Hội Thánh dẫn dắt". "công tác" is administrative vocabulary; the siblings say "công việc". Model name aligned with the card title. |

**Questions for a native reviewer**

- Is "bạn" the right address for pastors and church leaders, or would your churches expect "quý vị"? Every sibling site uses "bạn".
- Chat mockup: "Trước khi bắt đầu dịch, tôi cần cùng bạn đi qua giai đoạn Hiểu trước đã." I restored "trước đã" after another editor cut it to a bare "đã". Does the repeated "trước" bother you, and would "... giai đoạn Hiểu trước." or another wording be better?
- Chat mockup: "Tiến trình tôi sử dụng được gọi là UTC (tiếng Anh: Understand – Translate – Check):" followed by Hiểu / Dịch / Kiểm tra. Is the English bracket clear and enough for readers with no English?
- Capitalisation of church: this page writes "Hội Thánh" everywhere, including "các Hội Thánh địa phương"; churchbased.bible/vi writes "Hội thánh / hội thánh"; translationcore.com/vi writes "Hội Thánh". Which form should the organisation use, and should the link card copy the linked site's "Hội thánh" exactly?
- "Phê duyệt cách dùng ngôn ngữ" (Approve language use): does "phê duyệt" sound like government paperwork for a community agreeing the wording is natural? Would "chấp thuận" or "công nhận" be warmer? If changed, openbiblestories.org/vi/translate/ should change with it.
- "ý nghĩa ban đầu" for "the original meaning" and "những người đọc ban đầu" for "the original audience": do these read as the meaning of the original text and its first hearers, or as "the meaning at first"? Would "ý nghĩa nguyên thủy" / "ý nghĩa của nguyên bản" and "những người nghe đầu tiên" be clearer?
- Hero: "Dịch Kinh Thánh bắt đầu từ sự thấu hiểu". Does "sự thấu hiểu" read as understanding the text, or as empathy? Would "sự hiểu biết" or "việc hiểu" link better to the phase name "Hiểu"?
- "Loạt truyện Tano" for a series of seven short story videos: natural, or does "truyện" suggest a book or comic, making "Loạt câu chuyện Tano" better?
- "mô hình" is used both for the Foundations BT framework and for the church-based translation model in the last section. Clear enough?
- "trung thành" versus "trung tín" for a faithful translation: OBS uses "trung thành", churchbased.bible/vi uses "cách trung tín" once. Which do your churches say of a Bible translation?
- Footer: "được cung cấp miễn phí theo giấy phép CC BY-SA" says free of charge. "Freely available" also means free to use and share. Is "được tự do sử dụng" closer?
- "Một tài liệu đơn giản mà hữu hiệu" for "a simple yet powerful resource": is "hữu hiệu" strong enough, or would "đầy sức mạnh" / "mạnh mẽ" be better?
- "bản văn" for "the text" and "Người huấn luyện dịch thuật của bạn" for "Your translation coach": natural for ordinary believers, or too scholarly / too literal?

## bn: Bengali

**Register.** Form of address: formal second person আপনি with polite -উন / -ন imperatives (শুরু করুন, দেখুন, জানুন, শিখুন, বেছে নিন, যান) in every string of both files; no তুমি/তুই anywhere, including the chat mockup, where the user also addresses the bot politely (সাহায্য করুন). Phase names and activity titles and descriptions are verbal nouns (বোঝা, অনুবাদ করা, যাচাই করা), while the three phase descriptions are polite imperatives; that mirrors the English and is consistent within each group. The sibling sites (churchbased.bible/bn, openbiblestories.org/bn, btservant.ai/bn, translationcore.com/bn, fetched in this pass) use the same আপনি register. Style is standard colloquial (চলিত) Bengali with Protestant church vocabulary: মণ্ডলী for the church as people, শাস্ত্র, ঈশ্বরের বাক্য, সুসমাচার প্রচার, শিষ্যত্ব, যোহন. That level suits pastors and ordinary believers; it is neither bureaucratic nor slangy. Remaining differences from churchbased.bible/bn are stylistic, not errors: this locale uses -গুলো and সাথে where churchbased uses -গুলি and সঙ্গে (btservant.ai/bn and translationcore.com/bn also use -গুলো), and মাতৃভাষা where the churchbased tagline says হৃদয়ের ভাষা. Typography: danda, Bengali digits, no Assamese ৰ/ৱ, no zero-width characters, NFC. I am an AI, not a native speaker: the register judgement is an inference from the text and the sibling sites, and nothing was rendered in a browser.

**Verifier's summary.** All 20 reported edits are present in the real diff and I kept every one; none needed reverting or amending. I made two small spelling fixes of my own (কিনা → কি না in activities.items[2].desc and [3].desc).

- **Reference check:** I re-fetched seven pages across churchbased.bible/bn, openbiblestories.org/bn, btservant.ai/bn and translationcore.com/bn. The editor's citations hold: যাচাই, ভাগ করে নেওয়া, সহজলভ্য, শাস্ত্রাংশ, নির্ভরযোগ্য দিকনির্দেশনা, অনুবাদ সহায়িকা, টুল, Latin "Open Bible Stories" and hyphenated মণ্ডলী-ভিত্তিক are all there. No sibling page has any form of "Tano" or "UTC".
- **Meaning and numbers:** every new string matches the English, including seven videos, about five minutes, 12 languages, 50 stories and seven sessions. The phase words are the same on the wheel, meta description, coach text, chat mockup and church heading.
- **Checks:** the structural tag/newline comparison prints OK for both files, and `scripts/check-locales.mjs` passes (bn: 1.6%, 1/63). Text is NFC, with no Assamese letters or zero-width characters.
- **Register:** formal আপনি throughout, consistent with the sibling sites.

Weaker points, all kept and listed as reviewer questions:
- সমাজ for "community" is an alignment choice, not a clear improvement; both it and সম্প্রদায় appear on the reference sites.
- ধাপে ধাপে ("step by step") is only an approximation of "guided".
- church.heading is slightly freer than the English: it names God's Word as the object of the three verbs and adds "with everyone".
- Tano stays in Latin script.

I am an AI, not a native speaker, so a human Bengali reader still needs to settle those points. Nothing was rendered, so the layout fit of the longer first activity title, the church heading and the chat mockup is unverified.

Files: /home/user/foundations-bt-website/src/i18n/bn/home.json and /home/user/foundations-bt-website/src/i18n/bn/ui.json (ui.json unchanged by me).

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | বাইবেল অনুবাদ | বাইবেল অনুবাদ (all sibling sites) | yes |  |
| church-based Bible translation | মণ্ডলী-ভিত্তিক বাইবেল অনুবাদ | মণ্ডলী-ভিত্তিক বাইবেল অনুবাদ (churchbased.bible/bn) | yes | Hyphenated form on every churchbased page fetched. |
| Understand (phase) | বোঝা (inflected বুঝতে in running text) | বোঝা (openbiblestories.org/bn/translate) | yes |  |
| Translate (phase) | অনুবাদ করা | অনুবাদ করা | yes |  |
| Check (phase) | যাচাই করা | যাচাই (translationcore, btservant, churchbased, OBS steps); পরীক্ষা করা only in the OBS block copied from the old version of this site | yes | The copied block on openbiblestories.org/bn/translate still has the old wording. |
| Six activity titles | শাস্ত্র ভাগ করে নেওয়া; অর্থ বোঝা; ভাষার ব্যবহার অনুমোদন করা; বিশ্বস্ততা নিশ্চিত করা; অর্থ পৌঁছে দেওয়া; অনুবাদ লিপিবদ্ধ করা | Same on openbiblestories.org/bn/translate except title 1 (শাস্ত্র শেয়ার করা there) | **no** | Deliberate: শেয়ার replaced by the sibling sites' own ভাগ করে নেওয়া; OBS should be updated in step. |
| faithful / faithfulness | বিশ্বস্ত / বিশ্বস্ততা / বিশ্বস্তভাবে | বিশ্বস্ত (sibling sites) | yes | Now used only for 'faithful'; 'trusted guidance' is নির্ভরযোগ্য দিকনির্দেশনা as on btservant.ai/bn. |
| clear, natural | স্পষ্ট, স্বাভাবিক | স্পষ্ট, স্বাভাবিক (translationcore.com/bn) | yes |  |
| Scripture | শাস্ত্র; passage = শাস্ত্রাংশ | শাস্ত্র; শাস্ত্রাংশ (btservant.ai/bn) | yes |  |
| God's Word | ঈশ্বরের বাক্য | ঈশ্বরের বাক্য / তাঁর বাক্য (churchbased.bible/bn) | yes |  |
| the church / Global Church | মণ্ডলী / বৈশ্বিক মণ্ডলী | মণ্ডলী / বৈশ্বিক (churchbased.bible/bn) | yes | বৈশ্বিক is slightly bookish; native preference to confirm. |
| community | সমাজ | সমাজ (churchbased, translationcore); সম্প্রদায় also occurs on churchbased/about and OBS | yes | Low confidence; both words occur in the references. |
| heart language | মাতৃভাষা | হৃদয়ের ভাষা (churchbased tagline); মাতৃভাষা (churchbased/about, OBS translate) | **no** | Unchanged from HEAD. মাতৃভাষা is the natural Bengali; owner/native decision. |
| framework | কাঠামো | কাঠামো (OBS translate) | yes |  |
| principles | নীতি / নীতিগুলো | নীতি | yes |  |
| discipleship and evangelism | শিষ্যত্ব ও সুসমাচার প্রচার | শিষ্যত্ব, সুসমাচার (sibling sites) | yes |  |
| Start Learning | শেখা শুরু করুন | no direct equivalent found | yes | Identical in hero, nav and church CTA. |
| resource(s) | সম্পদ | সম্পদ (churchbased.bible/bn) | yes |  |
| Open Bible Stories | Open Bible Stories | Open Bible Stories (openbiblestories.org/bn); ওপেন বাইবেল স্টোরিজ once on churchbased/training | yes |  |
| UTC | UTC, with (Understand) (Translate) (Check) after the Bengali list items | none (0 hits on sibling pages) | yes | No initials invented. |

**Changes (22)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | বাইবেল অনুবাদ বোঝার জন্য একটি সহজ কাঠামো: বোঝা, অনুবাদ করা এবং পরীক্ষা করা। বিনামূল্যের গল্পের ভিডিও, নির্দেশিত কথোপকথন ও ভিডিও কোর্স দিয়ে শুরু করুন। | বাইবেল অনুবাদ বোঝার জন্য একটি সহজ কাঠামো: বোঝা, অনুবাদ করা এবং যাচাই করা। বিনামূল্যের গল্পের ভিডিও, কথোপকথনের মাধ্যমে নির্দেশনা ও ভিডিও কোর্স দিয়ে শুরু করুন। | Check-phase name must match the wheel. Also removes the calque নির্দেশিত কথোপকথন (reads as 'instructed/indicated conversation'), which no sibling site uses. |
| `home:why.phases[2].name` | পরীক্ষা করা | যাচাই করা | The wheel said পরীক্ষা করা while coach.desc, chat.botResponse and church.heading said যাচাই করা (the open question in docs/native-review.md). Re-fetched references: যাচাই appears on translationcore.com/bn (6 times), btservant.ai/bn, churchbased.bible/bn and in the steps of openbiblestories.org/bn/translate; পরীক্ষা appears only in the Foundations BT block that OBS copied from this site. পরীক্ষা al… |
| `home:why.phases[2].desc` | বিশ্বস্ততা নিশ্চিত করুন এবং ভাষার ব্যবহার অনুমোদন করুন, যাতে সম্প্রদায় অনুবাদে আস্থা রাখতে পারে। | বিশ্বস্ততা নিশ্চিত করুন এবং ভাষার ব্যবহার অনুমোদন করুন, যাতে সমাজ অনুবাদে আস্থা রাখতে পারে। | সম্প্রদায় readily means a denomination or communal group. churchbased.bible/bn (মণ্ডলী ও সমাজ) and translationcore.com/bn (the same sentence idea: আপনার সমাজ ভরসা রাখতে পারে) use সমাজ. Lower confidence; listed for native confirmation. |
| `home:activities.items[0].title` | শাস্ত্র শেয়ার করা | শাস্ত্র ভাগ করে নেওয়া | শেয়ার is a social-media loanword; all four sibling sites use ভাগ করে নেওয়া / ভাগ করুন. The only শেয়ার on those sites is the block OBS copied from this site. Title is four characters longer: card fit not verified. |
| `home:activities.items[0].desc` | লেখাটি মাতৃভাষায় উপলব্ধ করা। | লেখাটি মাতৃভাষায় সহজলভ্য করা। | উপলব্ধ করা is a Hindi-style calque of 'make available'. openbiblestories.org/bn, btservant.ai/bn and churchbased.bible/bn/about use সহজলভ্য. |
| `home:activities.items[2].desc` | ভাষাটি স্বাভাবিক ও স্পষ্ট কিনা তা নিশ্চিত করা। | ভাষাটি স্বাভাবিক ও স্পষ্ট কি না তা নিশ্চিত করা। | Spelling: in the sense 'whether (or not)' the standard written form is two words, কি না; the sibling sites write it that way (translationcore.com/bn 'স্পষ্ট কি না যাচাই করুন', openbiblestories.org/bn). The editor had left this as a question. |
| `home:activities.items[3].desc` | অনুবাদটি মূল অর্থকে বিশ্বস্তভাবে প্রতিফলিত করে কিনা তা যাচাই করা। | অনুবাদটি মূল অর্থকে বিশ্বস্তভাবে প্রতিফলিত করে কি না তা যাচাই করা। | Same spelling correction, so both descriptions agree with each other and with the sibling sites. |
| `home:activities.items[4].desc` | অনূদিত বার্তাটি অন্যদের সাথে শেয়ার করা। | অনূদিত বার্তাটি অন্যদের সাথে ভাগ করে নেওয়া। | One rendering of 'share' across the page, matching the sibling sites. |
| `home:learn.cards[0].title` | টানো গল্প সিরিজ | Tano গল্প সিরিজ | টানো is the everyday Bengali imperative 'pull!', so the title read as 'Pull story series'. No sibling page has a Bengali form of Tano (0 hits for Tano or টানো on the seven pages fetched), so the proper name is kept in Latin script, as in the English series title quoted in the card description. |
| `home:learn.cards[0].desc` | The Tano Story Series: When the Church Translates -এর মাধ্যমে বাইবেল অনুবাদের ভিত্তি জানুন — প্রায় পাঁচ মিনিট করে সাতটি আকর্ষণীয় গল্প-ভিত্তিক ভিডিও, ১২টি ভাষায় উপলব্ধ। | The Tano Story Series: When the Church Translates -এর মাধ্যমে বাইবেল অনুবাদের ভিত্তি জানুন — সাতটি আকর্ষণীয় গল্প-ভিত্তিক ভিডিও, প্রতিটি প্রায় পাঁচ মিনিটের, ১২টি ভাষায় পাওয়া যায়। | 'প্রায় পাঁচ মিনিট করে সাতটি … ভিডিও' was hard to parse; উপলব্ধ replaced by the everyday পাওয়া যায় (used on openbiblestories.org/bn). Numbers unchanged (seven, about five, 12). I kept ভিত্তি and গল্প-ভিত্তিক as they were (B's pluralising and re-hyphenating was not needed). |
| `home:learn.cards[1].desc` | নির্দেশিত কথোপকথনের মাধ্যমে BT Servant-এর সাথে শিখুন। BT Servant আপনাকে বিশ্বস্ত বাইবেল অনুবাদের নীতিগুলো বুঝতে ও প্রয়োগ করতে সাহায্য করে। | BT Servant-এর সাথে কথোপকথনের মাধ্যমে ধাপে ধাপে শিখুন। BT Servant আপনাকে বিশ্বস্ত বাইবেল অনুবাদের নীতিগুলো বুঝতে ও প্রয়োগ করতে সাহায্য করে। | Removes the calque নির্দেশিত কথোপকথন; ধাপে ধাপে (step by step) carries 'guided'. btservant.ai/bn itself says কথোপকথনের মাধ্যমে. Second sentence untouched. |
| `home:learn.cards[2].title` | ওপেন বাইবেল স্টোরিজ | Open Bible Stories | openbiblestories.org/bn keeps the title in Latin script (12 occurrences on its home page, 8 on /translate/), as does translationcore.com/bn. The Bengali-script form appears once, on churchbased.bible/bn/training/. The product's own published form is used. |
| `home:learn.cards[2].desc` | সৃষ্টি থেকে প্রকাশিত বাক্য পর্যন্ত ৫০টি বাইবেলের গল্প দিয়ে শুরু করুন। শিষ্যত্ব ও সুসমাচার প্রচারের জন্য একটি সহজ কিন্তু শক্তিশালী সম্পদ। | সৃষ্টি থেকে প্রকাশিত বাক্য পর্যন্ত বাইবেলের ৫০টি গল্প দিয়ে শুরু করুন। শিষ্যত্ব ও সুসমাচার প্রচারের জন্য সহজ অথচ খুবই কার্যকর একটি সম্পদ। | 'বাইবেলের ৫০টি গল্প' is the natural order and the one openbiblestories.org/bn prints; 'শক্তিশালী সম্পদ' reads literally as 'strong wealth'. 50 stories kept. The second half is a judgement call (see questions). |
| `home:learn.cards[3].desc` | সংক্ষিপ্ত সেশন, চিন্তাভাবনার প্রশ্ন এবং টানো গল্প সিরিজ নিয়ে সাত-সেশনের একটি নির্দেশিত শিক্ষণ যাত্রা। আপনি বিশ্বস্ত বাইবেল অনুবাদকে পরিচালিত করে এমন নীতিগুলো জানতে পারবেন। | ছোট ছোট সেশন, ভেবে দেখার প্রশ্ন এবং Tano গল্প সিরিজ নিয়ে সাত সেশনের একটি ধাপে ধাপে শেখার যাত্রা। যে নীতিগুলো বিশ্বস্ত বাইবেল অনুবাদের পথ দেখায়, সেগুলো আপনি জানতে পারবেন। | 'নির্দেশিত শিক্ষণ যাত্রা' and 'অনুবাদকে পরিচালিত করে এমন নীতিগুলো' were word-for-word and read as machine output; শিক্ষণ is teacher-training jargon. Carries the Tano fix so the series name matches the card title. Seven sessions kept. |
| `home:coach.desc` | নির্দেশিত কথোপকথনের মাধ্যমে বাইবেল অনুবাদ শিখুন। প্রয়োজনের মুহূর্তে BT Servant বিশ্বস্ত পরামর্শ দিয়ে আপনাকে বুঝতে, অনুবাদ করতে ও যাচাই করতে সাহায্য করে। শুধু জিজ্ঞাসা করুন। WhatsApp, Telegram, Signal অথবা ওয়েবে BT Ser… | কথোপকথনের মাধ্যমে ধাপে ধাপে বাইবেল অনুবাদ শিখুন। ঠিক প্রয়োজনের মুহূর্তে BT Servant নির্ভরযোগ্য দিকনির্দেশনা দিয়ে আপনাকে বুঝতে, অনুবাদ করতে ও যাচাই করতে সাহায্য করে। শুধু জিজ্ঞাসা করুন। WhatsApp, Telegram, Signal অথবা ও… | বিশ্বস্ত is this page's key term for 'faithful'; using it for 'trusted guidance' blurred it. btservant.ai/bn uses নির্ভরযোগ্য দিকনির্দেশনা (5 occurrences of দিকনির্দেশনা). Also drops the নির্দেশিত কথোপকথন calque. Phase verbs unchanged. |
| `home:chat.bubble` | সাধারণ বাইবেল অনুবাদ কাজে সাহায্য করতে আমি এখানে আছি। আমি যা করতে পারি: অনুচ্ছেদ সংক্ষেপ: বই, অধ্যায়, বা পদ। FIA প্রক্রিয়া নির্দেশনা: ধাপগুলো ব্যাখ্যা বা প্রয়োগ করা। অনুবাদ সহায়তা: সাধারণ চ্যালেঞ্জ। মূল শব্দ: অনুচ্ছে… | বাইবেল অনুবাদের সাধারণ কাজে সাহায্য করতে আমি এখানে আছি। আমি যা করতে পারি: শাস্ত্রাংশের সারসংক্ষেপ: বই, অধ্যায় বা পদ। FIA প্রক্রিয়ায় নির্দেশনা: ধাপগুলো ব্যাখ্যা বা প্রয়োগ করা। অনুবাদ সহায়িকা: সাধারণ চ্যালেঞ্জ। মূল শব… | অনুচ্ছেদ means a paragraph; btservant.ai/bn (the product this mockup imitates) says শাস্ত্রাংশ. 'Translation helps' is অনুবাদ সহায়িকা on translationcore.com/bn and openbiblestories.org/bn/translate. The opening stacked bare nouns; the closing question copied English syntax; the comma before বা was an English serial comma; 'মূল শব্দ: … মূল শব্দ' defined the term with itself. All tags, inline style… |
| `home:chat.botResponse` | স্বাগতম! আমি BT Servant , আপনার বাইবেল অনুবাদ সহায়ক। 🙂 আমি যোহন ৩:১৬ অনুবাদ করতে আপনাকে সাহায্য করতে পেরে খুশি হব! অনুবাদ শুরু করার আগে, আমাকে প্রথমে আপনাকে বোঝা ধাপের মধ্য দিয়ে নিয়ে যেতে হবে। এটি অনুবাদ প্রক্রিয়ার … | স্বাগতম! আমি BT Servant , আপনার বাইবেল অনুবাদ সহায়ক। 🙂 আমি যোহন ৩:১৬ অনুবাদ করতে আপনাকে সাহায্য করতে পেরে খুশি হব! অনুবাদ শুরু করার আগে, প্রথমে আপনাকে বোঝা ধাপের মধ্য দিয়ে নিয়ে যাওয়া দরকার। এটি অনুবাদ প্রক্রিয়ার এক… | UTC: the Bengali phase names begin with ব, অ, য, so a reader is told the process is 'UTC' with nothing showing why. No sibling site uses Bengali initials (0 hits for UTC on all seven pages), so none were invented; the English word in brackets after each item explains the initials. UTC itself is kept (the locale check protects it). Also অনুচ্ছেদ → শাস্ত্রাংশ (John 3:16 is a verse, not a paragraph),… |
| `home:church.heading` | সারা বিশ্বে, মণ্ডলীগুলো একসাথে ঈশ্বরের বাক্য শেয়ার করার জন্য বোঝা, অনুবাদ করা ও যাচাই করার কাজ করছে। | সারা বিশ্বে মণ্ডলীগুলো একসাথে কাজ করছে ঈশ্বরের বাক্য বুঝতে, অনুবাদ করতে ও যাচাই করতে, যাতে তা সবার সাথে ভাগ করে নেওয়া যায়। | 'বোঝা, অনুবাদ করা ও যাচাই করার কাজ করছে' was heavy and put the purpose before the verbs. The new line uses the same inflected phase verbs as coach.desc, drops the English-style comma and the loanword শেয়ার. kept; the second line is longer, so the heading wrap needs a visual check. Note: it makes God's Word the object of the three verbs, where the English leaves them without an object. |
| `home:deeper.desc` | Foundations BT কেবল শুরু। আপনি যদি আরও জানতে চান, তাহলে এই দুটি সম্পদ বাইবেল অনুবাদের নীতি ও অনুশীলনে আরও গভীরে নিয়ে যায়। | Foundations BT কেবল শুরু। আপনি যদি আরও জানতে চান, তাহলে এই দুটি সম্পদ আপনাকে বাইবেল অনুবাদের নীতি ও প্রয়োগের আরও গভীরে নিয়ে যাবে। | 'নিয়ে যায়' had no object (takes whom?); অনুশীলন means drilling an exercise, whereas practice as opposed to principle is প্রয়োগ. |
| `home:deeper.items[0].desc` | বাইবেল অনুবাদের মান সমর্থন ও শক্তিশালী করার জন্য টুলস ও সম্পদ। | বাইবেল অনুবাদের মান বজায় রাখতে ও আরও উন্নত করতে সহায়ক টুল ও সম্পদ। | 'মান সমর্থন করা' is a calque (সমর্থন = to endorse a person or view); টুলস carries the English plural -s where translationcore.com/bn writes টুল. |
| `home:deeper.items[1].desc` | মণ্ডলী-ভিত্তিক অনুবাদ মডেল এবং স্থানীয় মণ্ডলীগুলো কীভাবে এই কাজে নেতৃত্ব দিচ্ছে তা জানুন। | মণ্ডলী-ভিত্তিক বাইবেল অনুবাদের মডেল সম্পর্কে এবং স্থানীয় মণ্ডলীগুলো কীভাবে এই কাজে নেতৃত্ব দিচ্ছে, সে সম্পর্কে আরও জানুন। | The string dropped 'Bible' from the key term and dropped 'more'. The full term মণ্ডলী-ভিত্তিক বাইবেল অনুবাদ now appears intact, exactly as on churchbased.bible/bn and in this card's title; 'model' is kept (B's পদ্ধতি = method would have changed the word). |
| `ui:footer.license` | সমস্ত সম্পদ CC BY-SA লাইসেন্সের অধীনে বিনামূল্যে উপলব্ধ। | সমস্ত সম্পদ CC BY-SA লাইসেন্সের অধীনে বিনামূল্যে পাওয়া যায়। | Last remaining উপলব্ধ; openbiblestories.org/bn uses 'উন্মুক্ত লাইসেন্সের অধীনে পাওয়া যায়'. Keeps one rendering of 'available' across the locale. 'সমস্ত' left as is. |

**Questions for a native reviewer**

- Check phase: is 'যাচাই করা' the right everyday word for church readers in both West Bengal and Bangladesh?
- Community: 'সমাজ' (now used, as on churchbased.bible) or 'সম্প্রদায়' for the people who speak the language? Does সম্প্রদায় sound denominational or communal to your readers?
- Share: is 'শাস্ত্র ভাগ করে নেওয়া' natural for sharing Scripture, or would believers say 'পৌঁছে দেওয়া' / 'জানানো'?
- Passage: is 'শাস্ত্রাংশ' the word your church uses, and is it acceptable for a single verse such as যোহন ৩:১৬?
- UTC: the chat mockup keeps the Latin initials and adds (Understand), (Translate), (Check) after the Bengali items. Clear, or distracting for readers with little English?
- Tano: Latin 'Tano গল্প সিরিজ' or a Bengali form such as 'তানো'? ('টানো' reads as 'pull!'.)
- 'ধাপে ধাপে' (step by step) stands for 'guided' in three strings. Does it convey being accompanied by a guide, or is another phrase warmer?
- Heart language: 'মাতৃভাষা' (this site) or 'হৃদয়ের ভাষা' (churchbased.bible tagline)?
- 'সহজ অথচ খুবই কার্যকর একটি সম্পদ' for 'a simple yet powerful resource': is কার্যকর right?
- Record Translation: 'লিপিবদ্ধ করা' / 'নথিভুক্ত করে সংরক্ষণ করা' imply writing. Should the wording also cover oral/audio translation?
- Global Church: 'বৈশ্বিক মণ্ডলী' (matches churchbased.bible) or 'বিশ্বব্যাপী মণ্ডলী' / 'সারা বিশ্বের মণ্ডলী'?
- church.heading now names God's Word as the object of understand/translate/check and adds 'with everyone'. Acceptable, or too free?
- Plural and postposition style: -গুলো and সাথে here versus -গুলি and সঙ্গে on churchbased.bible. Should the two sites match?
- Spelling 'কি না' (now used in two activity descriptions): confirm it is your community's standard.
- For the site owner: openbiblestories.org/bn/translate still quotes the old framework wording (পরীক্ষা করা, শেয়ার, উপলব্ধ) and should be updated in step. The wheel label, the longer first activity title, the two-line church heading and the chat mockup were not rendered and need a visual check.

## ur: Urdu

**Register.** Form of address: polite آپ with the polite imperative in -یں throughout both files (سمجھیں، جانیں، دیکھیں، آزمائیں، شامل ہو جائیں، پوچھیں). I found no تم/تو forms and no mixing on a cold read of every string. BT Servant speaks of itself in the masculine (کر سکتا ہوں، چلتا ہوں), as btservant.ai/ur/ does.

Comparison with the sibling sites, which I fetched myself: openbiblestories.org/ur/ (home and /translate/), btservant.ai/ur/ and translationcore.com/ur/ use the same آپ + -یں. churchbased.bible/ur/ (home, about, training, research) mixes -یں (شروع کریں، کہانیاں پڑھیں) with the more deferential -یے (دیکھیے، کیجیے). The uniform -یں here is respectful without being stiff and suits pastors and church leaders.

Religious vocabulary is the ordinary Protestant Urdu set: کلیسیا / کلیسیائیں (people, not a building), کلامِ مُقدّس, خدا کا کلام, بشارت, یوحنا. Punctuation is Urdu (، ۔ ؟) with no ASCII comma or question mark in visible text. I found no Arabic kaf/yeh or stray invisible characters. Digits are Western (3:16, 12, 50), as translationcore.com/ur/ also uses.

Limits: I am an AI, not a native speaker. Terminology alignment is evidenced by the fetched pages; naturalness judgements are inference. Nothing was rendered, so label fit, headline wrapping and the bidi display of the bracketed English words are unobserved.

**Verifier's summary.** All 17 reported edits are present in the real diff (16 in /home/user/foundations-bt-website/src/i18n/ur/home.json, 1 in /home/user/foundations-bt-website/src/i18n/ur/ui.json) and I kept every one; I made no further edits to either file.

- **Diff versus report:** the diff matches the report exactly, with no unreported changes.
- **Editor's citations:** I fetched the sibling pages myself, including the churchbased.bible/ur/ about, training and research pages the editor had not read. Every cited term checked out: the site name 'کلیسیا پر مبنی بائبل ترجمہ', 'unfoldingWord کا ایک اقدام', 'AI رہنما', the 'یا نہیں' pattern, the بھروسا spelling, and the OBS phase and activity wording.
- **Could not refute any change:** each one fixes a real ambiguity, calque, grammar slip or terminology mismatch.
- **Cold read:** no mixed address forms, no term used two ways, no wrong-script characters, and no ASCII punctuation in visible text. I recorded no additional fixes.
- **Checks:** the structural tag/newline comparison printed OK for both files, and `scripts/check-locales.mjs` passed with no errors for ur.

Three things remain uncertain:
- **رہنما for 'Coach':** it can also mean 'leader', which may sit badly for a tool called Servant. A native speaker must confirm.
- **Divergence from openbiblestories.org/ur/translate/:** three strings now differ slightly from that page (بھروسا, فراہم کریں, and the two grammar fixes). The Foundations BT wording is the better one, so that page should be updated to match rather than this one reverted.
- **UTC gloss:** handling is not uniform across locales (fa and ar match Urdu; hi and es gloss differently). That is an owner decision.

Confidence is medium: I am an AI, not a native speaker, and nothing was rendered. A native Urdu reader is essential for the hero headline, رہنما, برادری and the discipleship term before this locale is treated as reviewed.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | بائبل کا ترجمہ / بائبل کے ترجمے | بائبل کا ترجمہ (churchbased.bible/ur/, openbiblestories.org/ur/) | yes |  |
| Church-Based Bible Translation | کلیسیا پر مبنی بائبل ترجمہ | کلیسیا پر مبنی بائبل ترجمہ (CBBT) — churchbased.bible/ur/ title and body | yes | Exact match, verified on four pages of that site. |
| Understand / Translate / Check (phase names) | سمجھیں / ترجمہ کریں / جانچیں | سمجھیں / ترجمہ کریں / جانچیں (openbiblestories.org/ur/translate/ wheel) | yes | The same roots are used everywhere: imperatives on the wheel, in meta.description and in the chat list; verbal nouns (سمجھنے، ترجمہ کرنے، جانچنے) in coach.desc and church.heading where the grammar requires it. The longest label is 10 characters; unchanged. |
| UTC | UTC (Latin), with (Understand) / (Translate) / (Check) after the three list items | No sibling site has Urdu initials; churchbased.bible/ur/ keeps Latin CBBT with an Urdu gloss | yes | Same handling as the fa and ar files in this working tree; hi and es gloss in the preceding sentence instead. |
| Six activity titles | کلامِ مُقدّس بانٹیں / مطلب جانیں / زبان کا استعمال منظور کریں / وفاداری کی تصدیق کریں / مطلب پہنچائیں / ترجمہ قلم بند کریں | OBS /ur/translate/: identical except 'مطلب سیکھیں' for Learn Meaning | **no** | Five of six are identical. 'مطلب جانیں' is the more natural phrase and matches the Understand description on both sites; the OBS page is the one that should change. |
| faithful / faithfulness | وفادار / وفاداری / وفاداری سے | وفادار ترجمہ (OBS); وفاداری سے ترجمہ (churchbased.bible/ur/) | yes |  |
| clear, natural | واضح، فطری | واضح، فطری (OBS /ur/translate/) | yes |  |
| Scripture | کلامِ مُقدّس | کلامِ مُقدّس (OBS); کلامِ مقدس (churchbased.bible/ur/, btservant.ai/ur/) | yes | Same word; the siblings differ only in whether the vowel marks are written. |
| God's Word | خدا کا کلام | خدا کا کلام / کلامِ خدا (churchbased.bible/ur/) | yes |  |
| the church / local churches | کلیسیا / مقامی کلیسیائیں | کلیسیا / مقامی کلیسیا / کلیسیاؤں (churchbased.bible/ur/) | yes |  |
| the Global Church | عالمگیر کلیسیا | عالمی کلیسیا (churchbased.bible/ur/research/) | **no** | Both are correct. عالمگیر is the traditional word for the universal Church; عالمی is the everyday 'global'. Left as is; a native reviewer should choose one for the organisation. |
| community | برادری | برادری (all four sibling sites) | yes | Still the open question in docs/native-review.md (clan/caste connotation). |
| heart language | مادری زبان | مادری زبان (OBS, churchbased about page); دل کی زبان (churchbased.bible/ur/ footer) | yes | The siblings use both; مادری زبان is the plainer choice. |
| framework | ڈھانچہ | Foundations BT کا ڈھانچہ (OBS /ur/translate/) | yes |  |
| principles | اصول / بنیادی اصول | OBS says 'تین مراحل' (three stages) for the same sentence | yes | The English here says principles, so اصول is correct. |
| discipleship and evangelism | شاگردیت اور بشارت | بشارت اور شاگردسازی (OBS /ur/); شاگردی (churchbased.bible/ur/) | **no** | بشارت is aligned. Discipleship has three different renderings across the sites and no established term; not changed. |
| Start Learning | سیکھنا شروع کریں | شروع کریں / تربیت شروع کریں (churchbased.bible/ur/) | yes | Identical in hero.ctaStart, church.cta and nav.start. |
| Open Bible Stories | Open Bible Stories (Latin) | Open Bible Stories kept in Latin on openbiblestories.org/ur/; churchbased training page has 'اوپن بائبل اسٹوریز (کھلی بائبل کہانیاں)' | yes | Follows the product's own Urdu site. |
| an initiative of unfoldingWord | unfoldingWord کا ایک اقدام | unfoldingWord کا ایک اقدام ہے (translationcore.com/ur/) | yes |  |
| Coach / assistant (BT Servant) | رہنما (label) / معاون (chat) | AI رہنما (translationcore.com/ur/); AI معاون (btservant.ai/ur/) | yes | The two words mirror the English Coach / assistant split. |
| John 3:16 | یوحنا 3:16 | یوحنا (standard Urdu Bible book name) | yes |  |

**Changes (17)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.title` | Foundations BT — بائبل کا ترجمہ سمجھنے سے شروع ہوتا ہے | Foundations BT — بائبل کے ترجمے کا آغاز سمجھنے سے ہوتا ہے | The old line can be parsed as '(it) starts from understanding Bible translation' with no subject. The recast removes that reading. Kept identical to the hero line. |
| `home:meta.description` | بائبل کے ترجمے کو سمجھنے کے لیے ایک سادہ ڈھانچہ: سمجھیں، ترجمہ کریں اور جانچیں۔ مفت کہانی ویڈیوز، رہنمائی کے ساتھ گفتگو اور ایک ویڈیو کورس سے آغاز کریں۔ | بائبل کے ترجمے کو سمجھنے کے لیے ایک سادہ ڈھانچہ: سمجھیں، ترجمہ کریں اور جانچیں۔ کہانی پر مبنی مفت ویڈیوز، رہنمائی کے ساتھ گفتگو اور ایک ویڈیو کورس سے آغاز کریں۔ | 'مفت کہانی ویڈیوز' is an English-style noun stack. Replaced with the wording the page already uses in learn.cards[0].desc (کہانی پر مبنی ... ویڈیوز). The rest of the string is unchanged. |
| `home:hero.before` | بائبل کا ترجمہ | بائبل کے ترجمے کا آغاز | First half of the hero recast (same ambiguity as meta.title). The highlighted word سمجھنے is unchanged. |
| `home:hero.after` | سے شروع ہوتا ہے | سے ہوتا ہے | Second half of the hero recast. Full line: بائبل کے ترجمے کا آغاز سمجھنے سے ہوتا ہے. |
| `home:why.phases[2].desc` | وفاداری کی تصدیق کریں اور زبان کے استعمال کو منظور کریں، تاکہ برادری ترجمے پر بھروسہ کرے۔ | وفاداری کی تصدیق کریں اور زبان کے استعمال کو منظور کریں، تاکہ برادری ترجمے پر بھروسا کرے۔ | Spelling only: بھروسا (alif ending) is the standard spelling and is what translationcore.com/ur/ and btservant.ai/ur/ use. openbiblestories.org/ur/translate/ has بھروسہ in this same sentence. |
| `home:activities.items[0].desc` | متن کو مادری زبان میں دستیاب کریں۔ | متن کو مادری زبان میں فراہم کریں۔ | 'دستیاب کرنا' is a calque of 'make available'; فراہم کرنا is the idiomatic verb. مادری زبان for 'heart language' is kept (published OBS wording). |
| `home:activities.items[2].desc` | یقینی بنائیں کہ زبان فطری اور واضح ہے۔ | یقینی بنائیں کہ زبان فطری اور واضح ہو۔ | After یقینی بنائیں کہ Urdu takes the subjunctive ہو; the indicative ہے is a translation artefact. |
| `home:activities.items[3].desc` | جانچیں کہ ترجمہ اصل مطلب کو وفاداری سے ظاہر کرتا ہے۔ | جانچیں کہ ترجمہ اصل مطلب کو وفاداری سے ظاہر کرتا ہے یا نہیں۔ | An indirect yes/no question after جانچیں needs یا نہیں. translationcore.com/ur/ has the same pattern: 'جانچیں کہ ترجمہ واضح ہے یا نہیں'. Both reviewers flagged it. |
| `home:learn.cards[0].desc` | The Tano Story Series: When the Church Translates کے ذریعے بائبل کے ترجمے کی بنیادیں جانیں — کہانی پر مبنی سات دلچسپ ویڈیوز، ہر ایک تقریباً پانچ منٹ کی، 12 زبانوں میں دستیاب۔ | The Tano Story Series: When the Church Translates کے ذریعے بائبل کے ترجمے کی بنیادی باتیں جانیں — کہانی پر مبنی سات دلچسپ ویڈیوز، ہر ایک تقریباً پانچ منٹ کی، 12 زبانوں میں دستیاب۔ | 'بنیادیں جانیں' (know the foundations, as of a building) is literal; 'بنیادی باتیں' is how the basics of a subject are named. Markup, title in , and numbers untouched. |
| `home:learn.cards[1].desc` | رہنمائی کے ساتھ گفتگو کے ذریعے BT Servant کے ساتھ سیکھیں۔ BT Servant بائبل کے وفادار ترجمے کے اصولوں کو سمجھنے اور ان پر عمل کرنے میں آپ کی مدد کرتا ہے۔ | BT Servant سے گفتگو کریں اور اس کی رہنمائی میں سیکھیں۔ BT Servant بائبل کے وفادار ترجمے کے اصولوں کو سمجھنے اور ان پر عمل کرنے میں آپ کی مدد کرتا ہے۔ | The first sentence stacked three postpositions (کے ساتھ ... کے ذریعے ... کے ساتھ) and was the most machine-sounding line on the page. Same meaning in ordinary Urdu; second sentence unchanged. |
| `home:coach.label` | ترجمے میں آپ کا کوچ | ترجمے میں آپ کا رہنما | کوچ is a sports/exam loanword and a homograph of کُوچ (departure). translationcore.com/ur/ calls BT Servant 'AI رہنما', and رہنما echoes رہنمائی in the paragraph below. Both reviewers proposed it. |
| `home:chat.botResponse` | خوش آمدید! میں BT Servant ہوں، بائبل کے ترجمے میں آپ کا معاون۔ 🙂 مجھے یوحنا 3:16 کا ترجمہ کرنے میں آپ کی مدد کر کے خوشی ہو گی! ترجمہ شروع کرنے سے پہلے ہم سمجھیں کے مرحلے سے گزریں گے۔ یہ ترجمے کے عمل کا ایک اہم حصہ ہے — … | خوش آمدید! میں BT Servant ہوں، بائبل کے ترجمے میں آپ کا معاون۔ 🙂 مجھے یوحنا 3:16 کا ترجمہ کرنے میں آپ کی مدد کر کے خوشی ہو گی! ترجمہ شروع کرنے سے پہلے ہم سمجھیں کے مرحلے سے گزریں گے۔ یہ ترجمے کے عمل کا ایک اہم حصہ ہے — … | UTC handling (constraint 4; open question in docs/native-review.md). The reader was told the method is 'called UTC' and then shown three Urdu lines with no visible link to U, T, C. No sibling site coins Urdu initials; churchbased.bible/ur/ keeps Latin initials with a gloss ('کلیسیا پر مبنی بائبل ترجمہ (CBBT)'). I kept UTC and added the English word in brackets at the end of each list item. Only th… |
| `home:church.label` | عالمگیر کلیسیا میں شامل ہوں | عالمگیر کلیسیا کے ساتھ شامل ہو جائیں | 'شامل ہوں' is also the first-person form, so the label could read 'I am part of the global Church'; and 'کلیسیا میں شامل ہونا' is the phrase for becoming a church member. 'کے ساتھ شامل ہو جائیں' can only be an invitation to join in. عالمگیر کلیسیا itself is kept. |
| `home:deeper.items[0].desc` | بائبل کے ترجمے کے معیار کو سہارا دینے اور مضبوط کرنے کے لیے ٹولز اور وسائل۔ | بائبل کے ترجمے کے معیار کو بہتر اور مضبوط بنانے میں مدد دینے والے ٹولز اور وسائل۔ | 'معیار کو سہارا دینا' (prop up the quality) is a calque of 'support quality' and suggests the quality is failing. I took reviewer A's wording because it keeps both 'support' and 'strengthen'; B's 'maintain and improve' shifts the meaning. |
| `home:deeper.items[1].title` | بائبل کا کلیسیا پر مبنی ترجمہ | کلیسیا پر مبنی بائبل ترجمہ | The card links to churchbased.bible, whose Urdu edition names itself 'کلیسیا پر مبنی بائبل ترجمہ' (page title and body; re-fetched and confirmed). Same words in the same order so the reader recognises the site. |
| `home:deeper.items[1].desc` | بائبل کے ترجمے کے کلیسیا پر مبنی نمونے کے بارے میں مزید جانیں، اور یہ کہ مقامی کلیسیائیں کس طرح اس کام میں پیش پیش ہیں۔ | کلیسیا پر مبنی بائبل ترجمے کے طریقے کے بارے میں مزید جانیں، اور یہ بھی کہ مقامی کلیسیائیں کس طرح اس کام میں پیش پیش ہیں۔ | Keeps the organisation's fixed term intact (churchbased.bible/ur/: 'کلیسیا پر مبنی بائبل ترجمے کا رخ کیا') instead of a triple genitive chain. طریقہ replaces نمونہ (which first suggests 'sample/specimen') and is the word churchbased.bible/ur/ uses ('وہ طریقہ جس سے کلیسیا خدمت انجام دیتی ہے'). 'یہ بھی کہ' repairs the dangling 'اور یہ کہ'. |
| `ui:footer.initiativeSuffix` | کی ایک کاوش | کا ایک اقدام | کاوش means 'effort'. The sibling footer for the same phrase is 'unfoldingWord کا ایک اقدام ہے' (translationcore.com/ur/, confirmed). Leading space kept; gender particle changed کی to کا for masculine اقدام; initiativePrefix stays empty. Footer.astro renders prefix + linked 'unfoldingWord' + suffix, so the line reads 'unfoldingWord کا ایک اقدام'. |

**Questions for a native reviewer**

- coach.label 'ترجمے میں آپ کا رہنما': does رہنما read as 'guide' here, or as 'leader' (as in کلیسیائی رہنما)? If the latter, would مددگار or معاون be better for a tool that serves the translator?
- 'برادری' for community (open question in docs/native-review.md): all sibling sites use it, but does it suggest clan/caste (biradari) to Pakistani readers in 'تاکہ برادری ترجمے پر بھروسا کرے'? Would کمیونٹی or لوگ be safer?
- Global Church: عالمگیر کلیسیا (here) or عالمی کلیسیا (churchbased.bible/ur/research/)? Which should the organisation standardise on?
- Discipleship: شاگردیت (here), شاگردسازی (openbiblestories.org/ur/) or شاگردی (churchbased.bible/ur/)?
- Activity title 'ترجمہ قلم بند کریں' (Record Translation): does قلم بند exclude audio or oral recording? If so, is 'ترجمہ محفوظ کریں' or 'ترجمہ ریکارڈ کریں' better? Any change should also be made on openbiblestories.org/ur/translate/.
- UTC: is the bracketed English (Understand / Translate / Check) after each Urdu list item helpful or distracting for readers with little English? Does it display correctly right-to-left in the chat bubble? The owner should also decide on one handling for all locales (fa and ar match this one; hi and es gloss in the sentence before the list).
- New hero line 'بائبل کے ترجمے کا آغاز سمجھنے سے ہوتا ہے': natural and strong enough as a headline, compared with the shorter 'بائبل کا ترجمہ سمجھنے سے شروع ہوتا ہے'?
- 'رہنمائی کے ساتھ گفتگو' for 'guided conversation' (meta.description, coach.desc): natural, or is there a better phrase?
- 'اصل سامعین' for 'original audience': clear to ordinary believers, or would 'پہلے سننے والوں' be better?
- 'وفاداری کی تصدیق کریں' as a stand-alone title: could it be read as 'verify loyalty' rather than faithfulness of the translation?
- 'ڈھانچہ' for framework (also 'skeleton'): acceptable, or is 'خاکہ' warmer? It is the published OBS wording.
- 'ٹانو' for Tano: correct pronunciation (ٹانو or تانو)?
- 'مادری زبان' or 'دل کی زبان' for 'heart language'? The sibling sites use both.

## fa: Persian (Farsi)

**Register.** Form of address: polite second person plural (شما, imperatives in ـید) in every string of both files. After the editor's change to chat.userMessage there is no informal singular left. I read both files in full and found no mixed forms.

Sibling sites: churchbased.bible/fa (شروع کنید، بیشتر بدانید), openbiblestories.org/fa (ترجمه کنید، کشف کنید), btservant.ai/fa and translationcore.com/fa all use the same polite plural. The locale is aligned with them.

Level: plain written standard Persian with ordinary Iranian Protestant vocabulary (کتاب‌مقدس، کلام خدا، کلیسا as people, امین / با امانت / امانت‌داری، شاگردسازی، بشارت، باب، آیه، یوحنا). I found nothing bureaucratic or academic. The most learned items are «مبتنی بر کلیسا» (taken from the destination site's own name) and «مبانی»; both are normal for pastors.

Typography: an automated scan found no Arabic kaf or yeh, no Arabic-Indic or stray Latin digits in the Persian text, and no ASCII comma or question mark after Persian letters. Ezafe ـهٔ and the ZWNJ are used consistently. «کتاب‌مقدس» is written with the ZWNJ, as on OBS, BT Servant and translationCore; churchbased.bible writes it with a space.

Limits: I am an AI reviewer, not a native speaker. Reference-site claims were checked by fetching the home pages of churchbased.bible/fa, openbiblestories.org/fa (plus its /translate/ page), btservant.ai/fa and translationcore.com/fa, and counting terms. I did not fetch churchbased.bible sub-pages (the sitemap returned no fa URLs), so the editor's counts for its about and training pages are unverified. Naturalness judgements are inference and need a Persian-speaking believer.

**Verifier's summary.** The real diff matched the editor's report (12 lines in home.json, 1 in ui.json). Of the 13 changed keys I kept 11, amended 1 and reverted 1, and made no additional fixes.

- **Reverted `church.heading`** to the HEAD value. The edit produced «بازبینی کلام خدا», which can read as "revising the Word of God"; the object of checking is the translation, not God's Word.
- **Amended `activities.items[5].desc`** to «ترجمه را مستند و از آن نگهداری کنید.» to remove the doubled «کنید»; the editor's switch to «مستند» stays.
- **Kept the rest.** The reference claims hold: «مبتنی بر کلیسا» appears seven times on the churchbased.bible/fa home page with no «کلیسامحور», «تماس با ما» is in the openbiblestories.org/fa navigation, and درک / ترجمه / بازبینی match the OBS wheel.

The structural check prints OK for both files, `check-locales` reports "All locale checks passed" with no fa error, and a character scan found no wrong-script letters, digits or punctuation. The whole text uses the polite plural consistently, as the Persian sibling sites do.

Still open for a human:
- The two Check activity titles differ from the OBS Persian page; I left them and flagged the mismatch.
- The sibling sites disagree among themselves on heart language, Understand and church-based.
- I did not fetch the churchbased.bible about and training pages, so the editor's counts for those are unverified.
- The page was not rendered, so the mixed Persian and Latin list items need a visual check.

I am an AI, not a native speaker. A Persian-speaking believer must confirm naturalness, above all for `church.heading`, `hero.desc` and the Check titles.

Files edited: /home/user/foundations-bt-website/src/i18n/fa/home.json (ui.json unchanged by me).

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | ترجمهٔ کتاب‌مقدس | ترجمهٔ کتاب مقدس (churchbased.bible/fa); ترجمهٔ کتاب‌مقدس (OBS, BT Servant, translationCore) | yes | Only the spelling differs: ZWNJ here and on three siblings, a space on churchbased.bible. |
| Church-based Bible translation | ترجمهٔ کتاب‌مقدس مبتنی بر کلیسا | ترجمهٔ کتاب مقدس مبتنی بر کلیسا (churchbased.bible/fa, 7 times on its home page); translationcore.com/fa says «به رهبری کلیسا» | yes | Matches the site the card links to. The siblings disagree among themselves. |
| Understand / Translate / Check (phase names) | درک / ترجمه / بازبینی | درک / ترجمه / بازبینی (OBS /fa/translate/ wheel); فهم / ترجمه / بازبینی (translationcore.com/fa); فهمیدن (btservant.ai/fa) | yes | Identical in the wheel, meta.description, coach.desc, the chat reply and church.heading. They are 3, 5 and 7 characters and unchanged in length. The siblings split between درک and فهم for Understand. |
| Six activity titles | در میان گذاشتن کتاب‌مقدس / آموختن معنا / تأیید کاربرد زبان / اطمینان از امانت‌داری / انتقال معنا / ثبت ترجمه | OBS: در میان گذاشتن کتاب‌مقدس / آموختن معنا / تصویب کاربرد زبان / تأیید امانت‌داری / انتقال معنا / ثبت ترجمه | **no** | Four of six match. The two Check activities differ, and «تأیید» names a different activity on each site. This site's pair reads more plainly («تصویب» sounds parliamentary), so I left it. The owner must pick one pair for both sites. |
| faithful / faithfulness | امین / با امانت / امانت‌داری | امین، امانت‌داری، با امانت (OBS); با امانت (churchbased.bible/fa) | yes |  |
| clear, natural | روشن، طبیعی | روشن، طبیعی (OBS, translationCore) | yes |  |
| Scripture | کتاب‌مقدس | کتاب‌مقدس (OBS: در میان گذاشتن کتاب‌مقدس) | yes | Scripture and Bible share one word, which is normal in Persian. |
| God's Word | کلام خدا | کلام خدا (churchbased.bible/fa, BT Servant, translationCore) | yes |  |
| the church / the Global Church | کلیسا، کلیساها، کلیساهای محلی / کلیسای جهانی | کلیسا، کلیسای محلی (churchbased.bible/fa). «کلیسای جهانی» is on none of the pages fetched. | yes | Used for people, not a building. «کلیسای جهانی» has no sibling precedent; a native reader should confirm it does not suggest a denomination or institution. |
| community | جامعه | جامعه، جامعهٔ زبانی (OBS); جامعهٔ شما (translationCore) | yes |  |
| heart language | زبان مادری | زبان مادری (OBS framework); زبان دل (churchbased.bible/fa) | yes | Aligned with the OBS wording of this framework; churchbased.bible differs. The organisation should standardise. |
| framework | چارچوب | چارچوب Foundations BT (OBS) | yes |  |
| principles | اصل / اصول | OBS calls the three «گام» (steps) in its heading | yes | The English here says principles, so «اصل» is correct. |
| discipleship and evangelism | شاگردسازی و بشارت | بشارت و شاگردسازی (OBS) | yes |  |
| Start Learning | شروع یادگیری | شروع کنید (churchbased.bible/fa); شروع گفتگو (BT Servant) | yes | The same string is used in the hero, the navigation and the church call to action. |
| Open Bible Stories | Open Bible Stories (Latin) | Open Bible Stories, in Latin throughout openbiblestories.org/fa | yes |  |
| John 3:16 | یوحنا ۳:۱۶ | Standard Persian Bible book name | yes |  |
| UTC | UTC, with each list item glossed: (Understand), (Translate), (Check) | Not on any Persian sibling page fetched | yes | No Persian initials were invented. |
| The Tano Story Series | مجموعه داستان‌های تانو (title); English series title kept inside &lt;em> | Neither «تانو» nor "Tano" is on any Persian sibling page fetched | **no** | The transliteration has no precedent to compare with. It was already in the file at HEAD and I left it. A native reviewer or the owner should decide. |
| Contact | تماس با ما | تماس با ما (OBS navigation and footer) | yes |  |

**Changes (12)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | چارچوبی ساده برای آشنایی با ترجمهٔ کتاب‌مقدس: درک، ترجمه و بازبینی. با ویدیوهای داستانی رایگان، گفتگوی هدایت‌شده و یک دورهٔ ویدیویی شروع کنید. | چارچوبی ساده برای درک ترجمهٔ کتاب‌مقدس: درک، ترجمه و بازبینی. با ویدیوهای داستانی رایگان، گفتگوی هدایت‌شده و یک دورهٔ ویدیویی شروع کنید. | English says "for understanding", echoing the headline and the first phase name. «آشنایی با» (getting acquainted with) is weaker and loses the echo. Kept in step with hero.desc. |
| `home:hero.desc` | چارچوبی ساده برای آشنایی با ترجمهٔ کتاب‌مقدس. | چارچوبی ساده برای درک ترجمهٔ کتاب‌مقدس. | Same as meta.description: restores "understanding" and its echo of the headline word «درک». |
| `home:activities.items[5].desc` | ترجمه را ثبت و از آن نگهداری کنید. | ترجمه را مستند و از آن نگهداری کنید. | The description repeated the title's verb «ثبت» (Record), where English has "Document and preserve". «مستند» is the verb OBS publishes; I kept the grammatical «از آن نگهداری کنید» rather than OBS's clipped «مستند و نگهداری کنید». Verifier amended: The switch from «ثبت» to «مستند» is right: the description no longer repeats the title's verb, and it matches the wording on openbiblestories.org/fa/tra… |
| `home:learn.cards[0].desc` | با The Tano Story Series: When the Church Translates با پایه‌های ترجمهٔ کتاب‌مقدس آشنا شوید — هفت ویدیوی داستانی و گیرا، هر کدام حدود پنج دقیقه و در دسترس به ۱۲ زبان. | از راه The Tano Story Series: When the Church Translates با مبانی ترجمهٔ کتاب‌مقدس آشنا شوید — هفت ویدیوی داستانی گیرا، هر کدام حدود پنج دقیقه، به ۱۲ زبان. | Merged from both reviewers. «با … با …» used one preposition twice in two senses; «از راه» is this page's own word for "through". «پایه‌های» is a literal "bases"; «مبانی» is the natural word for the foundations of a subject. «در دسترس به ۱۲ زبان» copied English word order. Facts unchanged (seven videos, about five minutes, 12 languages); the title is untouched. |
| `home:coach.desc` | ترجمهٔ کتاب‌مقدس را از راه گفتگوی هدایت‌شده بیاموزید. BT Servant درست همان وقتی که نیاز دارید، با راهنمایی قابل اعتماد در درک، ترجمه و بازبینی به شما کمک می‌کند. فقط بپرسید. BT Servant را در WhatsApp، Telegram، Signal یا… | ترجمهٔ کتاب‌مقدس را از راه گفتگوی هدایت‌شده بیاموزید. BT Servant درست همان وقتی که نیاز دارید، با راهنمایی قابل اعتماد در درک، ترجمه و بازبینی به شما کمک می‌کند. کافی است بپرسید. BT Servant را در WhatsApp، Telegram، Sign… | «فقط بپرسید» is a word-for-word "only ask" and can read as a restriction. «کافی است بپرسید» is the idiomatic invitation. Both reviewers agreed. Rest of the string and the are unchanged. |
| `home:chat.bubble` | من اینجا هستم تا در کارهای عمومی ترجمهٔ کتاب‌مقدس کمک کنم. این کارها از من برمی‌آید: خلاصه کردن یک بخش: کتاب‌ها، باب‌ها یا آیه‌ها. راهنمایی در فرایند FIA: توضیح یا به‌کارگیری گام‌ها. کمک‌های ترجمه: دشواری‌های رایج. واژه‌… | من اینجا هستم تا در کارهای گوناگون ترجمهٔ کتاب‌مقدس به شما کمک کنم. این کارها از من برمی‌آید: خلاصه کردن یک بخش: کتاب‌ها، باب‌ها یا آیه‌ها. راهنمایی در فرایند FIA: توضیح یا به‌کارگیری گام‌ها. کمک‌های ترجمه: دشواری‌های را… | «کارهای عمومی» most readily reads as "public works", and «کمک کنم» had no object. First sentence only; the list markup, \n and closing question are untouched. |
| `home:chat.userMessage` | کمکم کن یوحنا ۳:۱۶ را ترجمه کنم | کمکم کنید یوحنا ۳:۱۶ را ترجمه کنم | The only informal singular form on the page; the bot's reply directly below and every other string use شما. Both reviewers agreed. |
| `home:chat.botResponse` | خوش آمدید! من BT Servant هستم، دستیار شما در ترجمهٔ کتاب‌مقدس. 🙂 با کمال میل در ترجمهٔ یوحنا ۳:۱۶ به شما کمک می‌کنم! پیش از آنکه سراغ ترجمه برویم، باید نخست مرحلهٔ درک را با هم طی کنیم. این بخش مهمی از فرایند ترجمه است … | خوش آمدید! من BT Servant هستم، دستیار شما در ترجمهٔ کتاب‌مقدس. 🙂 با کمال میل در ترجمهٔ یوحنا ۳:۱۶ به شما کمک می‌کنم! پیش از آنکه سراغ ترجمه برویم، باید نخست مرحلهٔ درک را با هم طی کنیم. این بخش مهمی از فرایند ترجمه است … | A Persian reader saw the Latin initials UTC followed by items starting with د / ت / ب, with nothing linking them (and UTC is better known as the time standard). No sibling page uses Persian initials, so none were invented. Only the text inside the three elements changed; markup, emoji and phase words are intact. Both reviewers proposed this. |
| `home:deeper.label` | می‌خواهید عمیق‌تر شوید؟ | می‌خواهید عمیق‌تر بیاموزید؟ | Calque of "go deeper": it literally asked "do you want to become deeper?". Reviewer B's wording keeps the idea of depth and avoids repeating «بیشتر بدانید» from the next sentence. |
| `home:deeper.items[1].title` | ترجمهٔ کلیسامحور کتاب‌مقدس | ترجمهٔ کتاب‌مقدس مبتنی بر کلیسا | The card links to churchbased.bible, whose Persian edition names itself «ترجمهٔ کتاب مقدس مبتنی بر کلیسا». Re-fetched: 7, 8 and 9 occurrences on its home, about and training pages, and no «کلیسامحور». The card should carry the name the reader sees on arrival. ZWNJ spelling of کتاب‌مقدس kept for consistency within this site. |
| `home:deeper.items[1].desc` | دربارهٔ الگوی کلیسامحور ترجمهٔ کتاب‌مقدس و اینکه کلیساهای محلی چگونه در این راه پیشگام‌اند بیشتر بدانید. | دربارهٔ الگوی ترجمهٔ کتاب‌مقدس مبتنی بر کلیسا و اینکه کلیساهای محلی چگونه در این راه پیشگام‌اند بیشتر بدانید. | Uses the same term as the card title and the destination site. |
| `ui:footer.contact` | تماس | تماس با ما | The link goes to unfoldingword.org/contact/. «تماس با ما» is the conventional Persian label and the one openbiblestories.org/fa uses in its navigation and footer; bare «تماس» (as on btservant.ai/fa) reads as "call/touch". |

**Questions for a native reviewer**

- church.heading: I reverted the editor's «…درک، ترجمه و بازبینی کلام خدا…» because «بازبینی کلام خدا» can read as "revising God's Word". Does the restored sentence («برای درک، ترجمه و بازبینی با هم همکاری می‌کنند تا کلام خدا را با دیگران در میان بگذارند») read as complete Persian, or does it need an object in some other form?
- The two Check activities differ between this site («تأیید کاربرد زبان» / «اطمینان از امانت‌داری») and openbiblestories.org/fa/translate/ («تصویب کاربرد زبان» / «تأیید امانت‌داری»). Which pair is right for church readers? The other site should then be changed to match.
- Is «کاربرد زبان» (language use) clear to a pastor, or does it sound like a linguistics term?
- hero.desc and meta.description: does «چارچوبی ساده برای درک ترجمهٔ کتاب‌مقدس» read naturally, or is the earlier «برای آشنایی با ترجمهٔ کتاب‌مقدس» better? Could «درک ترجمهٔ کتاب‌مقدس» be misread as understanding a translated Bible?
- Church-based: is «ترجمهٔ کتاب‌مقدس مبتنی بر کلیسا» (the name churchbased.bible/fa uses) natural, or would «کلیسامحور» or translationCore's «به رهبری کلیسا» be better? Any change belongs on all the sites.
- Heart language: «زبان مادری» (here and on OBS) or «زبان دل» (churchbased.bible/fa)?
- Understand: «درک» (here and on OBS) or «فهم» (translationCore, BT Servant) as the one-word wheel label?
- UTC: is glossing each list item, e.g. «درک متن (Understand)», clear, or would one gloss after the name be better? Please also check on the rendered right-to-left page that the parentheses and bullets display correctly.
- Is «کلیسای جهانی» understood as all believers worldwide, with no denominational or institutional overtone?
- Is «تانو» the right spelling for Tano, or should the name stay in Latin letters?
- chat.bubble: is «کارهای گوناگون ترجمهٔ کتاب‌مقدس» acceptable for "general Bible translation tasks"?
- activities.items[5].desc: is «ترجمه را مستند و از آن نگهداری کنید» natural, or is «ترجمه را مستند و حفظ کنید» simpler?
- Footer: «ابتکاری از unfoldingWord», versus «طرحی از» on translationcore.com/fa. Which is most natural?

## my: Burmese

**Register.** Form of address: Burmese has no tu/vous split, so register shows in the pronoun and the sentence endings. The locale uses the neutral-polite သင် / သင့် / သင်၏ throughout, polite imperatives in -ပါ, and literary body copy in -ပါသည် / -သည်. BT Servant calls itself ကျွန်ုပ် (formal, gender-neutral). I re-read every string in both files after the edits and found no switch of pronoun or address.

Spoken-style endings appear in three places, all in the chat or tagline context: chat.userMessage (a user typing, '…ဘာသာပြန်ဖို့ ကူညီပေးပါ'), chat.browserPlaceholder ('ဒီနေ့ ဘာကူညီပေးရမလဲ။'), and the 'Just Ask' tagline 'မေးလိုက်ရုံပါပဲ။' at the end of the otherwise literary coach.desc. The first two are appropriate. The third is a judgement call: btservant.ai/my does use the same pattern ('ကျန်တာကတော့ စကားပြောဆိုရုံပါပဲ။'), so I left it, but a native reviewer should decide.

Comparison with sister sites (fetched 2026-12-30): churchbased.bible/my (home, /about/, /training/), openbiblestories.org/my (home, /translate/), btservant.ai/my and translationcore.com/my all address the reader as သင်/သင့် with -ပါ imperatives. churchbased.bible, OBS and translationCore mostly end body sentences in plain -သည်; this site and btservant.ai use the slightly warmer -ပါသည်. That is a small, acceptable difference, and it is consistent within this site.

Suitability: the level is respectful without being distant and fits pastors and church leaders. Religious vocabulary is standard Protestant Burmese: အသင်းတော် (the church as people), ဘုရားသခင်၏ နှုတ်ကပတ်တော်, ကျမ်းစာ / သမ္မာကျမ်းစာ, တပည့်တော်, ယောဟန် ၃:၁၆ (the Judson Bible's book name). Burmese digits are used throughout (၁၂, ၅၀, ၃:၁၆), and the sister sites also write ၅၀. Typography: ။ and ၊ are used correctly; a script scan found no characters outside the Myanmar block apart from the em dash and the emoji that come from the source, and both files are NFC-normalised.

This is an AI review, not a native one. The native review listed in /home/user/foundations-bt-website/docs/native-review.md is still needed, above all for သစ္စာရှိ as 'faithful'.

**Verifier's summary.** The real diff matches the editor's report: ten strings changed (eight in home.json, two in ui.json). I kept nine and amended one.

- **Amended:** `deeper.desc`. The editor's "အစသာ ရှိပါသေးသည်" can read as "Foundations BT has only just started"; it is now "Foundations BT သည် အစမျှသာ ဖြစ်ပါသည်။" ("is merely the beginning"). This is a medium-confidence call and is listed for the native reviewer.
- **Kept:** the other nine. I fetched churchbased.bible/my (home, about, training), openbiblestories.org/my (home, translate), btservant.ai/my and translationcore.com/my, and the editor's citations hold:
  - ကမ္ဘာတစ်ဝှမ်း is the only form on churchbased.bible.
  - The model name always carries သမ္မာ there.
  - "unfoldingWord ၏ စီမံချက်တစ်ခု" is on translationcore.com.
  - လိုင်စင်ဖြင့် is the majority form, though the OBS footer does have one "အောက်တွင်".
  - The churchbased.bible training page shows only the word နည်းပြ, not the compound in `coach.label`.
- **Cold read:** no further fixes. Address is သင် with -ပါ imperatives in every string; phase names are the same roots everywhere; numbers match the English (seven videos, about five minutes, 12 languages, 50 stories, seven sessions, four ways, six activities, three principles).
- **Checks:** the structural script prints OK for both files, tag and emoji sequences are identical to HEAD, and `scripts/check-locales.mjs` reports "All locale checks passed". The build was not run, so how the longer chat bullets wrap in the phone mockup is unverified.

Confidence is medium: I am an AI, not a native speaker. A human check is essential for သစ္စာရှိ as "faithful", and worthwhile for the 'Just Ask' tagline, "guided conversation", and the three reworded strings (`coach.label`, `deeper.desc`, footer "initiative").

One thing for the sister sites rather than this one: openbiblestories.org/my renders "Approve Language Use" with ခွင့်ပြု ("grant permission"), which is the wrong sense; this site's wording is better and was left alone.

Files: /home/user/foundations-bt-website/src/i18n/my/home.json and /home/user/foundations-bt-website/src/i18n/my/ui.json. Nothing was committed.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation (generic) | ကျမ်းစာဘာသာပြန်ခြင်း | translationcore.com/my: ကျမ်းစာဘာသာပြန်…; churchbased.bible/my: သမ္မာကျမ်းစာဘာသာပြန်ခြင်း | **no** | The sister sites are split. This site follows translationCore and the OBS framework text for the generic term; only the card naming churchbased.bible carries သမ္မာ. Both are correct Burmese. Owner or native reviewer should pick one for all sites. |
| Church-Based Bible Translation (model / site name) | အသင်းတော်အခြေပြု သမ္မာကျမ်းစာဘာသာပြန်ခြင်း | churchbased.bible/my: အသင်းတော်အခြေပြု သမ္မာကျမ်းစာဘာသာပြန်ခြင်း | yes | Exact match with the site's own running term (24 occurrences across three fetched pages). |
| Understand / Translate / Check (phase names) | နားလည် / ဘာသာပြန် / စစ်ဆေး | openbiblestories.org/my/translate/: နားလည် / ဘာသာပြန် / စစ်ဆေး | yes | Wheel labels are bare roots of 4, 6 and 4 base letters, unchanged in length. The same roots appear as -ခြင်း nouns in meta.description, church.heading and the chat bullets, as -ရန် in coach.desc, and as the bold bare root in chat.botResponse. |
| UTC (initials in the chat mockup) | UTC, with each bullet glossed '(Understand)', '(Translate)', '(Check)' | No Burmese sister page uses UTC or local initials | yes | Without the gloss, a reader sees Latin initials followed by three Burmese words with no visible link. Same handling as fa and ur in this checkout; nl and vi do not have it. |
| Six activity titles | ကျမ်းစာကို မျှဝေခြင်း / အဓိပ္ပာယ်ကို လေ့လာခြင်း / ဘာသာစကားအသုံးအနှုန်းကို သဘောတူလက်ခံခြင်း / သစ္စာရှိမှုကို အတည်ပြုခြင်း / အဓိပ္ပာယ်ကို ဆက်သွယ်ဖော်ပြခြင်း / ဘာသာပြန်ချက်ကို မှတ်တမ်းတင်ခြင်း | openbiblestories.org/my/translate/: identical for five; the third is ဘာသာစကားအသုံးပြုပုံကို ခွင့်ပြုခြင်း | **no** | Five of six are word-for-word the same as OBS. 'Approve Language Use' differs on purpose: OBS's ခွင့်ပြု means 'grant permission', the wrong sense; this site's သဘောတူလက်ခံ ('agree and accept') is closer. OBS should be corrected, not this site. docs/native-review.md says the framework wording was reu… |
| faithful / faithfully / faithfulness | သစ္စာရှိသော / သစ္စာရှိစွာ / သစ္စာရှိမှု | churchbased.bible/my: သစ္စာရှိစွာ ဘာသာပြန်ရန်; openbiblestories.org/my/translate/: သစ္စာရှိသော, သစ္စာရှိမှု | yes | Aligned with both sites, but the word's first sense is personal loyalty. Whether it works for a translation faithful to its source is the top open question in docs/native-review.md and needs a human. |
| clear, natural | ရှင်းလင်းစွာ၊ သဘာဝကျစွာ / သဘာဝကျပြီး ရှင်းလင်း | openbiblestories.org/my/translate/: same wording | yes |  |
| Scripture | ကျမ်းစာ | openbiblestories.org/my/translate/: ကျမ်းစာ; churchbased.bible/my: ကျမ်းစာ and သမ္မာကျမ်းစာ | yes | သမ္မာကျမ်းစာ is used once on this site for 'Bible stories' (သမ္မာကျမ်းစာ ဇာတ်လမ်း ၅၀), as on OBS. |
| God's Word | ဘုရားသခင်၏ နှုတ်ကပတ်တော် | churchbased.bible/my: ဘုရားသခင်၏နှုတ်ကပတ်တော် (also ဘုရားသခင့်နှုတ်ကပတ်တော်); btservant.ai/my: ဘုရားသခင်၏ နှုတ်ကပတ်တော် | yes |  |
| the church / the Global Church | အသင်းတော် / ကမ္ဘာတစ်ဝှမ်းရှိ အသင်းတော်(များ) | churchbased.bible/my: အသင်းတော်; ကမ္ဘာတစ်ဝှမ်း… | yes | အသင်းတော် is the congregation, not the building (ဘုရားကျောင်း). No fixed Burmese phrase for 'the Global Church' was found on the fetched pages; the descriptive form is safe. |
| community | အသိုင်းအဝိုင်း | OBS: အသိုင်းအဝိုင်း; churchbased.bible/my: ရပ်ရွာအသိုက်အဝန်း | **no** | Sister sites are split. This site matches the OBS framework text, which is the direct source for these strings. Both are natural words. |
| heart language | မိခင်ဘာသာစကား (mother tongue) | OBS framework and churchbased.bible/my/about: မိခင်ဘာသာစကား; churchbased.bible/my tagline: နှလုံးသားဘာသာစကား | yes | နှလုံးသားဘာသာစကား is a literal calque of 'heart language'; မိခင်ဘာသာစကား is the natural Burmese term. I would not copy the calque. |
| framework | မူဘောင် | openbiblestories.org/my/translate/: 'Foundations BT မူဘောင်' | yes |  |
| principles | အခြေခံမူ(များ) | Not found on the fetched pages (OBS says အဆင့်သုံးဆင့်, 'three steps', where this site's English says 'three foundational principles') | yes | No reference term to compare; the word is standard and is used the same way in all four strings that have it. |
| discipleship and evangelism | တပည့်တော်ဖြစ်စေခြင်းနှင့် သတင်းကောင်းကြေညာခြင်း | openbiblestories.org/my: သတင်းကောင်းကြေညာခြင်းနှင့် တပည့်တော်ဖြစ်ပေးခြင်း…; churchbased.bible/my: ဧဝံဂေလိတရား, တပည့်တော်ဖြစ်ရေး | **no** | Evangelism matches OBS. For discipleship this site's ဖြစ်စေခြင်း ('causing to become disciples') is grammatically sounder than OBS's ဖြစ်ပေးခြင်း, so I kept it. A native reviewer should confirm. |
| Start Learning | စတင် လေ့လာပါ | No equivalent on the fetched pages | yes | Identical in hero.ctaStart, church.cta and nav.start. |
| Open Bible Stories | Open Bible Stories (Latin) | openbiblestories.org/my: Open Bible Stories (Latin, 12 occurrences on the home page) | yes | OBS calls the stories ပုံပြင် ('tale', which can suggest fiction); this site and translationCore use ဇာတ်လမ်း, which is safer. |
| initiative (footer) | စီမံချက် | translationcore.com/my: စီမံချက်တစ်ခု; btservant.ai/my: စီမံကိန်းတစ်ခု | yes | Aligned with translationCore; the sister sites disagree with each other. |
| John 3:16 | ယောဟန် ၃:၁၆ | Judson Bible book name: ယောဟန် | yes | The book name is not attested on any fetched sister page; it is the standard Judson form from my own knowledge. |
| Tano | တာနို (in the card title and the course description); the English series title stays in Latin inside &lt;em> | None found | yes | No sister-site precedent for the Burmese spelling. |

**Changes (10)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:coach.label` | သင်၏ ဘာသာပြန်ခြင်း နည်းပြ | သင်၏ ဘာသာပြန်နည်းပြ | ဘာသာပြန်ခြင်း နည်းပြ ('the-act-of-translating coach') is a noun-by-noun rendering; Burmese forms this as a compound on the pattern of ဘောလုံးနည်းပြ (football coach). နည်းပြ is the word churchbased.bible/my/training uses. Medium confidence. |
| `home:chat.botResponse` | ကြိုဆိုပါသည်။ ကျွန်ုပ်သည် သင်၏ ကျမ်းစာဘာသာပြန်ခြင်း လက်ထောက် BT Servant ဖြစ်ပါသည်။ 🙂 ယောဟန် ၃:၁၆ ကို ဘာသာပြန်ရာတွင် ဝမ်းမြောက်စွာ ကူညီပေးပါမည်။ ဘာသာမပြန်မီ နားလည် အဆင့်ကို ဦးစွာ အတူတကွ လုပ်ဆောင်ရန် လိုအပ်ပါသည်။ ဤအဆင့်သည… | ကြိုဆိုပါသည်။ ကျွန်ုပ်သည် သင်၏ ကျမ်းစာဘာသာပြန်ခြင်း လက်ထောက် BT Servant ဖြစ်ပါသည်။ 🙂 ယောဟန် ၃:၁၆ ကို ဘာသာပြန်ရာတွင် ဝမ်းမြောက်စွာ ကူညီပေးပါမည်။ ဘာသာမပြန်မီ နားလည် အဆင့်ကို ဦးစွာ အတူတကွ လုပ်ဆောင်ရန် လိုအပ်ပါသည်။ ဤအဆင့်သည… | Two edits; all markup, the bold နားလည် and the bold UTC are untouched. (1) The Latin initials UTC have no visible link to နားလည် / ဘာသာပြန် / စစ်ဆေး, and no Burmese sibling page uses UTC or local initials, so the English word is added in brackets after each bullet. The fa and ur files in this checkout already do the same; nl and vi do not yet. (2) ၎င်းကို ('the aforesaid') is officialese for a war… |
| `home:chat.browserPlaceholder` | ယနေ့ ဘာကူညီပေးရမလဲ။ | ဒီနေ့ ဘာကူညီပေးရမလဲ။ | The sentence is spoken style (ဘာ…ရမလဲ) but opened with the literary ယနေ့; the mix inside one short line is noticeable. chat.today 'ယနေ့' as a date label is unchanged. |
| `home:church.label` | ကမ္ဘာတစ်ဝန်းရှိ အသင်းတော်နှင့် ပူးပေါင်းပါ | ကမ္ဘာတစ်ဝှမ်းရှိ အသင်းတော်နှင့် ပူးပေါင်းပါ | churchbased.bible/my writes ကမ္ဘာတစ်ဝှမ်း for 'across the world' (four occurrences on the home and about pages; တစ်ဝန်း does not occur). Label and heading sit together and now agree. |
| `home:church.heading` | ကမ္ဘာတစ်ဝန်းရှိ အသင်းတော်များသည် ဘုရားသခင်၏ နှုတ်ကပတ်တော်ကို ဝေမျှရန် နားလည်ခြင်း၊ ဘာသာပြန်ခြင်းနှင့် စစ်ဆေးခြင်းတို့ကို အတူတကွ လုပ်ဆောင်နေကြပါသည်။ | ကမ္ဘာတစ်ဝှမ်းရှိ အသင်းတော်များသည် ဘုရားသခင်၏ နှုတ်ကပတ်တော်ကို မျှဝေရန် နားလည်ခြင်း၊ ဘာသာပြန်ခြင်းနှင့် စစ်ဆေးခြင်းတို့ကို အတူတကွ လုပ်ဆောင်နေကြပါသည်။ | (1) 'Share' is မျှဝေ in activities.items[0].title and items[4].desc on this page but was ဝေမျှ here; one form now. Both words are correct and the siblings use both, so this is in-page consistency only. (2) တစ်ဝှမ်း as in church.label. Phase words and unchanged. |
| `home:deeper.desc` | Foundations BT သည် အစပြုခြင်းသာ ဖြစ်ပါသည်။ ဆက်လက်လေ့လာလိုပါက ဤအရင်းအမြစ်နှစ်ခုသည် ကျမ်းစာဘာသာပြန်ခြင်းဆိုင်ရာ အခြေခံမူများနှင့် လက်တွေ့လုပ်ဆောင်ပုံကို ပိုမိုနက်ရှိုင်းစွာ ဖော်ပြထားပါသည်။ | Foundations BT သည် အစမျှသာ ဖြစ်ပါသည်။ ဆက်လက်လေ့လာလိုပါက ဤအရင်းအမြစ်နှစ်ခုသည် ကျမ်းစာဘာသာပြန်ခြင်းဆိုင်ရာ အခြေခံမူများနှင့် လက်တွေ့လုပ်ဆောင်ပုံကို ပိုမိုနက်ရှိုင်းစွာ ဖော်ပြထားပါသည်။ | အစပြုခြင်းသာ ဖြစ်ပါသည် ('is merely the act of commencing') is stiff; အစသာ ရှိပါသေးသည် is the usual way to say 'just the beginning'. Only the first sentence changed. Medium confidence. Verifier amended: The editor's 'အစသာ ရှိပါသေးသည်' is idiomatic for 'it is only the beginning', but with 'Foundations BT သည်' as subject it can also be read as 'Foundations BT has only just got started', as if the sit… |
| `home:deeper.items[1].title` | အသင်းတော်အခြေပြု ကျမ်းစာဘာသာပြန်ခြင်း | အသင်းတော်အခြေပြု သမ္မာကျမ်းစာဘာသာပြန်ခြင်း | The card names and links to churchbased.bible, whose own Burmese title and running term is အသင်းတော်အခြေပြု သမ္မာကျမ်းစာဘာသာပြန်ခြင်း. Checked on the fetched /my/ and /my/about/ pages: the form without သမ္မာ does not occur there. Both reviewers flagged it. |
| `home:deeper.items[1].desc` | အသင်းတော်အခြေပြု ကျမ်းစာဘာသာပြန်ခြင်း ပုံစံအကြောင်းနှင့် ဒေသခံအသင်းတော်များက ဤလုပ်ငန်းကို မည်သို့ ဦးဆောင်နေကြသည်ကို ပိုမိုလေ့လာပါ။ | အသင်းတော်အခြေပြု သမ္မာကျမ်းစာဘာသာပြန်ခြင်း ပုံစံအကြောင်းနှင့် ဒေသခံအသင်းတော်များက ဤလုပ်ငန်းကို မည်သို့ ဦးဆောင်နေကြသည်ကို ပိုမိုလေ့လာပါ။ | Keeps the model's name identical in the card title and the sentence under it, matching churchbased.bible/my. Nothing else changed. |
| `ui:footer.initiativeSuffix` | ၏ လုပ်ငန်းစီမံချက်တစ်ခု | ၏ စီမံချက်တစ်ခု | translationcore.com/my has 'unfoldingWord ၏ စီမံချက်တစ်ခု' (confirmed in the fetched page); btservant.ai/my has စီမံကိန်းတစ်ခု. လုပ်ငန်းစီမံချက် was a third variant and reads like a business work plan. Chose the translationCore wording over Reviewer B's အစီအစဉ် because it is a published sibling phrase. Leading space kept so it renders after the unfoldingWord link. |
| `ui:footer.license` | အရင်းအမြစ်အားလုံးကို CC BY-SA လိုင်စင်အောက်တွင် အခမဲ့ ရရှိနိုင်ပါသည်။ | အရင်းအမြစ်အားလုံးကို CC BY-SA လိုင်စင်ဖြင့် အခမဲ့ ရရှိနိုင်ပါသည်။ | လိုင်စင်အောက်တွင် copies English 'under'. The siblings use ဖြင့်: 'ပွင့်လင်းသောလိုင်စင်ဖြင့် ရရှိနိုင်ပြီး' (openbiblestories.org/my), 'ပွင့်လင်းလိုင်စင်ဖြင့် အခမဲ့' (translationcore.com/my), and churchbased.bible/my/about. Both reviewers flagged it. |

**Questions for a native reviewer**

- Essential: is သစ္စာရှိသော / သစ္စာရှိစွာ / သစ္စာရှိမှု right for a translation that is faithful to the original, or does it read as personal loyalty? churchbased.bible/my and openbiblestories.org/my both use it. In particular, does the bare activity title 'သစ္စာရှိမှုကို အတည်ပြုခြင်း' make sense on its own?
- deeper.desc: I changed the editor's 'Foundations BT သည် အစသာ ရှိပါသေးသည်။' to 'Foundations BT သည် အစမျှသာ ဖြစ်ပါသည်။' because the first can read as 'Foundations BT has only just started'. Which reads more naturally for 'Foundations BT is just the beginning'?
- coach.label 'သင်၏ ဘာသာပြန်နည်းပြ': does this read as 'your translation coach', or could it be taken as 'a coach who translates'?
- coach.desc ends with the spoken-style tagline 'မေးလိုက်ရုံပါပဲ။' inside a literary paragraph. Keep it (btservant.ai/my uses the same pattern) or change to a polite imperative such as 'မေးကြည့်လိုက်ပါ။'?
- Does 'လမ်းညွှန်ပေးသော စကားပြောဆိုမှု' (guided conversation; in meta.description, learn.cards[1].desc and coach.desc) sound natural, or is a phrase built on ဆွေးနွေး better? OBS says 'BT Servant နှင့် ဆွေးနွေးကြည့်ပါ'; btservant.ai/my uses စကားပြောဆိုမှု.
- Is 'ဆက်သွယ်ဖော်ပြ' (communicate the meaning) a natural compound, or should it be plain 'ဖော်ပြ'? The same wording is on openbiblestories.org/my/translate/, so any change should be made on both sites.
- 'Approve Language Use' is 'ဘာသာစကားအသုံးအနှုန်းကို သဘောတူလက်ခံခြင်း' here and 'ဘာသာစကားအသုံးပြုပုံကို ခွင့်ပြုခြင်း' on openbiblestories.org/my. I believe this site's version is the better one. Please confirm, so that OBS can be corrected to match.
- 'Discipleship' is 'တပည့်တော်ဖြစ်စေခြင်း' here, 'တပည့်တော်ဖြစ်ပေးခြင်း' on OBS and 'တပည့်တော်ဖြစ်ရေး' on churchbased.bible. Which is the usual church word?
- deeper.items[0].desc: is 'အရည်အသွေးကို ပံ့ပိုးပြီး ခိုင်မာစေရန်' acceptable for 'support and strengthen quality', or does ပံ့ပိုး sound wrong with အရည်အသွေး as its object?
- Footer: should 'initiative' be စီမံချက် (translationCore), စီမံကိန်း (BT Servant) or အစီအစဉ်? The sister sites disagree.
- Should generic 'Bible translation' be ကျမ်းစာဘာသာပြန်ခြင်း (this site, OBS, translationCore) or သမ္မာကျမ်းစာဘာသာပြန်ခြင်း (churchbased.bible) across all the organisation's sites?
- Chat mockup: each bullet now ends with the English word in brackets, for example 'ကျမ်းပိုဒ်ကို နားလည်ခြင်း (Understand)'. Is that clear to a reader with little English, and does it explain 'UTC' well enough?
- Is 'တာနို' the right Burmese spelling for Tano? No sister site gives a precedent.
- For the owner: the UTC gloss is in my, fa and ur but not in nl or vi. Should all five new locales be handled the same way? Also, the line in docs/native-review.md saying the framework wording was reused from openbiblestories.org is not accurate for the 'Approve Language Use' title.

## nl: Dutch

**Register.** Form of address: informal singular je/jij/jouw with singular imperatives (Begin, Bekijk, Probeer, Leer, Zorg, Kies) in every string of both files. I read both files in full after the edits: no "u/uw" and no "jullie", so address is consistent. All four Dutch sibling pages I fetched (churchbased.bible/nl, openbiblestories.org/nl and /nl/translate/, translationcore.com/nl, btservant.ai/nl) also use je/jouw; openbiblestories uses "jullie" only when addressing a team. Informal je is the normal register of present-day Dutch church and mission communication and suits pastors and church leaders; "u" would make this site the odd one out.

Religious vocabulary is standard Protestant Dutch and plain: de Schrift, Gods Woord, de wereldwijde kerk (people), gemeenschap, moedertaal, getrouw, discipelschap en evangelisatie. Nothing reads as corporate or academic. The stiffest items are the activity titles "Taalgebruik goedkeuren" and "Getrouwheid bevestigen", which are verbatim what openbiblestories.org/nl/translate/ publishes for the same wheel. Typography is correct for Dutch (video’s, Johannes 3:16, CC BY-SA-licentie, capital B in Bijbelvertaling). The spaced em dash matches the sibling sites.

I could only reach the churchbased.bible/nl home page; the sitemap returned no nl sub-page URLs, so the comparison with that site rests on one page. This is an AI review, not a native-speaker sign-off.

**Verifier's summary.** All six Dutch edits stand; I reverted none, amended none, and made no further changes to /home/user/foundations-bt-website/src/i18n/nl/home.json or ui.json.

- **Diff versus report:** the real git diff matches the editor's report exactly: six strings in home.json, none in ui.json.
- **Markup:** each changed string has the same tags, styles, `<br>`, newlines and emoji as the English. The structural check prints OK for both files and `check-locales.mjs` reports "All locale checks passed".
- **References:** I fetched the Dutch home pages of churchbased.bible, openbiblestories.org (plus its /translate/ page), translationcore.com and btservant.ai. They confirm the informal je address, the phrase "Elke getrouwe vertaling rust op…", the six activity titles verbatim, and the terms raamwerk, de Schrift, Gods Woord, gemeenschap, moedertaal, tekstgedeelte and "Vraag het gewoon".
- **Not checked:** the churchbased.bible sitemap gave me no Dutch sub-page URLs, so that site is represented by its home page only. I did not render the wheel.
- **Cold read:** no mixed address forms, no key term used two ways within this site, no typos or punctuation errors. Numbers match the English (seven videos, about five minutes, 12 languages, 50 stories, seven sessions, four ways, six activities, three principles).

Two points need a human decision:
- **Check phase name:** this site and translationcore.com/nl say "Controleren"; openbiblestories.org/nl/translate/ says "Toetsen" for the same wheel. The sites should agree; I left "Controleren".
- **translationCore card:** "bewaken en verbeteren" is idiomatic but slightly stronger than the English "support and strengthen". It is the least certain of the six edits.

Confidence is medium: this is an AI review, and a native Dutch church reader should settle the listed questions before the locale is marked as reviewed.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | Bijbelvertaling (noun) / Bijbelvertalen (activity) | Bijbelvertaling (churchbased.bible/nl, translationcore.com/nl) | yes | Capital B throughout, as on the sibling sites. |
| Church-Based Bible Translation | Kerkgebaseerde Bijbelvertaling / het kerkgebaseerde model | Kerkgebaseerde Bijbelvertaling (churchbased.bible/nl title); "Bijbelvertaling door de kerk" (translationcore.com/nl) | yes | Matches the site the card links to. "Kerkgebaseerd" is an anglicism and the organisation's own sites differ; this is an organisation-level decision. |
| Understand | Begrijpen | Begrijpen (openbiblestories.org/nl/translate/, translationcore.com/nl, btservant.ai/nl) | yes | Same word in why.phases, coach.desc, chat.botResponse, church.heading, meta.description. |
| Translate | Vertalen | Vertalen (all sibling sites) | yes | Same word everywhere. |
| Check | Controleren | Toetsen (openbiblestories.org/nl/translate/, same wheel); Controleren (translationcore.com/nl, churchbased.bible/nl "controleerde") | **no** | The sibling sites disagree. Controleren is plainer for second-language readers and matches the activity text "Controleer of de vertaling…"; it is used consistently here. It is 11 characters, so the wheel label shrinks slightly (not rendered by me). Toetsen is 7 characters. The owner should pick one … |
| Six activity titles | De Schrift delen / Betekenis ontdekken / Taalgebruik goedkeuren / Getrouwheid bevestigen / Betekenis overbrengen / Vertaling vastleggen | Identical on openbiblestories.org/nl/translate/ | yes | Titles and descriptions are verbatim the published wording. |
| faithful / faithfulness | getrouw / getrouwheid | getrouw (openbiblestories.org/nl/translate/; churchbased.bible/nl "getrouw te vertalen") | yes |  |
| clear, natural | helder, natuurlijk | helder, natuurlijk (openbiblestories.org/nl/translate/, translationcore.com/nl) | yes |  |
| Scripture | de Schrift | de Schrift (all four sibling pages) | yes |  |
| God's Word | Gods Woord | Gods Woord (churchbased.bible/nl, btservant.ai/nl) | yes |  |
| the Global Church / churches | de wereldwijde kerk / kerken / lokale kerken | de kerk, de lokale kerk (churchbased.bible/nl) | yes | Refers to people, lower-case k, as on the sibling site. |
| community | gemeenschap | gemeenschap (churchbased.bible/nl, openbiblestories.org/nl, translationcore.com/nl) | yes |  |
| heart language | moedertaal | moedertaal (openbiblestories.org/nl/translate/); "de taal van hun hart" (churchbased.bible/nl) | yes | Follows the published wheel wording; moedertaal is the natural Dutch term. |
| framework | raamwerk | "Het Foundations BT-raamwerk" (openbiblestories.org/nl/translate/) | yes |  |
| principles | basisprincipes / principes | OBS says "drie stappen" for the three phases | yes | Follows the English source ("foundational principles"); OBS paraphrases as steps. |
| discipleship and evangelism | discipelschap en evangelisatie | "voor evangelisatie en discipelschap" (openbiblestories.org/nl) | yes | Same terms; the order follows this site's English source. |
| Start Learning | Begin met leren | "Begin met vertalen", "Begin met begrijpen", also "Aan de slag" (sibling sites) | yes | Same "Begin met …" pattern; identical in hero, nav and church call to action. |
| Open Bible Stories | Open Bible Stories | Open Bible Stories (openbiblestories.org/nl keeps the English title) | yes | "50 Bijbelverhalen, van de schepping tot Openbaring" also matches. |
| UTC | UTC (Engels: Understand, Translate, Check), followed by the Dutch list | No Dutch initials on any sibling page fetched | yes | Initials kept and explained once; none invented. |
| passage | tekstgedeelte | tekstgedeelte (btservant.ai/nl) | yes | OBS uses "fragment" for story frames, a different thing. |
| John 3:16 | Johannes 3:16 | Standard Dutch Bible book name (NBV21, HSV) | yes |  |

**Changes (6)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.description` | Een eenvoudig raamwerk om Bijbelvertaling te begrijpen: begrijpen, vertalen en controleren. Begin met gratis verhalende video’s, een begeleid gesprek en een videocursus. | Een eenvoudig raamwerk dat laat zien hoe Bijbelvertaling werkt: begrijpen, vertalen en controleren. Begin met gratis verhalende video’s, een begeleid gesprek en een videocursus. | "te begrijpen: begrijpen" put the same word on both sides of the colon, which reads as a slip in a search-result snippet. The hero keeps the deliberate echo, so nothing is lost. The second sentence of the description is unchanged. |
| `home:why.heading` | Elk getrouw proces van Bijbelvertaling rust op drie basisprincipes. | Elke getrouwe Bijbelvertaling rust op drie basisprincipes. | Both reviewers flagged this. In Dutch a translation is "getrouw", a process is not, and "proces van Bijbelvertaling" is a word-for-word calque. I chose reviewer B's wording over A's ("Elk proces van getrouwe Bijbelvertaling"), which keeps the awkward "proces van". It follows the pattern openbiblestories.org/nl/translate/ is reported to use ("Elke getrouwe vertaling rust op drie stappen"). The word… |
| `home:coach.desc` | Leer Bijbelvertalen in een begeleid gesprek. BT Servant helpt je te begrijpen, te vertalen en te controleren, met betrouwbare begeleiding, precies wanneer je die nodig hebt. Vraag het gewoon. Probeer BT Servant op WhatsA… | Leer Bijbelvertalen in een begeleid gesprek. BT Servant helpt je bij het begrijpen, vertalen en controleren, met betrouwbare begeleiding, precies wanneer je die nodig hebt. Vraag het gewoon. Probeer BT Servant op WhatsAp… | Three transitive verbs without an object left the sentence feeling unfinished ("helps you to understand ... what?"). The nominalised form needs no object and keeps the three phase words identical to the wheel labels. The rest of the string, including , is unchanged. |
| `home:chat.bubble` | Ik help je graag met algemene taken bij het Bijbelvertalen. Dit kan ik voor je doen: Een tekstgedeelte samenvatten: Boeken, hoofdstukken of verzen. Hulp bij het FIA-proces: Stappen uitleggen of toepassen. Vertaalhulp: Ve… | Ik help je graag met algemene taken bij het Bijbelvertalen. Dit kan ik voor je doen: Een tekstgedeelte samenvatten: Boeken, hoofdstukken of verzen. Hulp bij het FIA-proces: Stappen uitleggen of toepassen. Vertaalhulp: Ve… | English closes with "Which of these would you like me to do?", pointing back at the list. The Dutch read as an open offer ("What shall I do for you?"). I used the shorter "Wat hiervan" instead of reviewer A's "Welke van deze dingen", which is wordier. Only the closing sentence changed; the list and markup are untouched. |
| `home:chat.botResponse` | Welkom! Ik ben BT Servant , je assistent voor Bijbelvertaling. 🙂 Ik help je graag om Johannes 3:16 te vertalen! Voordat we gaan vertalen, wil ik eerst de fase Begrijpen met je doorlopen. Dit is een belangrijk deel van h… | Welkom! Ik ben BT Servant , je assistent voor Bijbelvertaling. 🙂 Ik help je graag om Johannes 3:16 te vertalen! Voordat we gaan vertalen, wil ik eerst de fase Begrijpen met je doorlopen. Dit is een belangrijk deel van h… | Both reviewers flagged this. The initials U-T-C were followed by begrijpen / vertalen / controleren, so a Dutch reader could not tell what UTC stands for. No Dutch initials are reported on the sibling sites, so none were invented. The English words are now given once in brackets and the Dutch list beneath reads as their translation. Only this fragment of the string changed; all tags, styles and th… |
| `home:deeper.items[0].desc` | Hulpmiddelen en bronnen om de kwaliteit van Bijbelvertalingen te ondersteunen en te versterken. | Hulpmiddelen en bronnen om de kwaliteit van Bijbelvertalingen te bewaken en te verbeteren. | "Kwaliteit ondersteunen en versterken" is a calque of "support and strengthen quality"; Dutch guards (bewaken) and improves (verbeteren) quality. This is a small shift from the English verbs with the same intent, and it is the least certain of the six edits. |

**Questions for a native reviewer**

- Check phase: "Controleren" (used here and on translationcore.com/nl; 11 characters, so the wheel label shrinks slightly) or "Toetsen" (used on openbiblestories.org/nl/translate/ for this same wheel; 7 characters)? The two sites should end up with the same word. Changing it means editing why.phases[2].name, coach.desc, chat.botResponse, church.heading and meta.description together.
- chat.botResponse: is "UTC (Engels: Understand, Translate, Check)" clear for readers with little English, or should the initials be dropped ("Het proces dat ik gebruik heeft drie stappen:")?
- why.heading: "Elke getrouwe Bijbelvertaling rust op drie basisprincipes." no longer contains "proces". Acceptable, or should it be "Elk proces voor getrouwe Bijbelvertaling …"?
- deeper.items[0].desc: does "de kwaliteit … te bewaken en te verbeteren" sound like gatekeeping? English is "support and strengthen". Would "te waarborgen en te verbeteren" or another pair read better?
- chat.bubble closing line: is "Wat hiervan zal ik voor je doen?" natural, or would you prefer "Welke hiervan zal ik voor je doen?" or "Waarmee zal ik beginnen?"
- "Kerkgebaseerde Bijbelvertaling" (title on churchbased.bible/nl) versus "Bijbelvertaling door de kerk" (translationcore.com/nl): which should the organisation standardise on? "Kerkgebaseerd" sounds like an anglicism.
- "Begin met leren" (hero, navigation, call to action): natural enough, or is "Aan de slag" (used on churchbased.bible/nl and translationcore.com/nl) warmer?
- "Taalgebruik goedkeuren" and "Getrouwheid bevestigen": clear to ordinary believers, or too stiff? They match openbiblestories.org/nl, so any change should be made on both sites.
- "De Tano-serie" drops "Story" from "The Tano Story Series". Fine, or "De Tano-verhalenserie" (which would also change learn.cards[3].desc)?
- chat.bubble: "Vertaalhulp: Veelvoorkomende moeilijkheden." for "Translation helps: Typical challenges". openbiblestories.org/nl uses "vertaalhulpen" for the resource type; should this be "Vertaalhulpen"?
- Dashes: a spaced em dash (—) is used, as on the sibling sites. Dutch more often uses a spaced en dash (–). Keep or change across all the sites?

## am: Amharic

**Register.** Form of address: the polite second person (እርስዎ) throughout. I re-read every string and found no remaining informal singular or plural forms; activity titles and descriptions use the neutral verbal noun. The formality and the Protestant vocabulary (ቅዱሳት መጻሕፍት, የእግዚአብሔር ቃል, አብያተ ክርስቲያናት, ደቀ መዝሙርነት, ወንጌል ስርጭት) suit pastors and church leaders. A few words lean administrative (ማዕቀፍ, ግብዓት, ተነሳሽነት) and are left for a native reader.

Comparison with sibling sites: there is no Amharic edition to compare with. I fetched churchbased.bible/am/ and openbiblestories.org/am/ and both return 404. The only organisation-published Amharic text I could verify is the Door43 Amharic Open Bible Stories: its title page keeps "Open Bible Stories" in English and story 43 is titled "ቤተ ክርስቲያን ተጀመረች" (feminine agreement for the church). Meaning and tone were therefore checked against the English source only.

I am an AI, not a native speaker. A native Amharic church reader must confirm the text before it is treated as reviewed.

**Verifier's summary.** The editor's Amharic edits hold up: I kept 25 of the 26 changed strings (the "Start Learning" button counts as three), amended one, and made two small additional fixes. The diff is real and matches the report. Both structural checks pass: the tag/newline comparison prints OK for home and ui, and `scripts/check-locales.mjs` reports "All locale checks passed". Every changed string has the same tags, styles, `<br>`, `\n` and emoji as at HEAD.

- **Amended:** `learn.cards[1].desc`. The editor's "የታማኝ የመጽሐፍ ቅዱስ ትርጉም" can read as "the Bible translation of a faithful person"; it is now "ታማኝ የሆነ የመጽሐፍ ቅዱስ ትርጉም".
- **Additional fixes:** both "Try BT Servant" buttons (`learn.cards[1].cta`, `coach.cta`) now read "BT Servantን ይሞክሩ", matching the object marker in `coach.desc` directly above.
- **Editor's claims checked:** churchbased.bible/am/ and openbiblestories.org/am/ both return 404. The Door43 Amharic Open Bible Stories title page keeps the English title, and its story 43 uses feminine agreement for the church. The 16 other locales here that have this card keep "Open Bible Stories" in English.
- **Final state:** polite address (እርስዎ) throughout with no mixed forms; phase names are the same words everywhere; ትርጉም now means only "translation"; numbers match the English.

Confidence is medium. I am an AI, not a native speaker, and there is no Amharic sibling site to compare against. A native church reader must settle the choice of መልእክት for "meaning", the form of "the global Church", and the connotation of ኃይለኛ and ግብዓት before this locale is treated as reviewed.

Files: /home/user/foundations-bt-website/src/i18n/am/home.json and /home/user/foundations-bt-website/src/i18n/am/ui.json.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | የመጽሐፍ ቅዱስ ትርጉም | No Amharic sibling site; standard church usage | yes | ትርጉም now means only 'translation' on the page. |
| Church-based Bible translation | በቤተ ክርስቲያን ላይ የተመሠረተ የመጽሐፍ ቅዱስ ትርጉም | churchbased.bible has no am edition (404) | yes | Literal 'Bible translation founded on the church'; unchanged from HEAD. |
| Understand / Translate / Check | መረዳት / መተርጎም / ማረጋገጥ | none | yes | Same roots in the wheel, meta.description, coach.desc, chat.botResponse and church.heading. Each is 4-5 characters. |
| UTC | UTC, with (Understand) (Translate) (Check) after each Amharic list item | none | yes | No Amharic initials invented. |
| Six activity titles | ቅዱሳት መጻሕፍትን ማካፈል / መልእክቱን መረዳት / የቋንቋ አጠቃቀምን ማጽደቅ / ታማኝነትን ማረጋገጥ / መልእክቱን ማስተላለፍ / ትርጉምን መመዝገብ | none | yes | All six are now distinguishable. ማረጋገጥ is both the Check phase and the verb in 'Confirm Faithfulness'. |
| meaning (of the text) | መልእክት | none | **no** | Chosen to avoid the ትርジュ ambiguity. It literally means 'message' and also 'epistle'. Needs native confirmation. |
| faithful / faithfulness | ታማኝ / ታማኝነት / በታማኝነት | standard | yes |  |
| clear, natural | ግልጽ / ተፈጥሮአዊ | none | yes | ተፈጥሮአዊ is a learned word but understood. |
| Scripture | ቅዱሳት መጻሕፍት | standard Amharic Bible usage | yes |  |
| God's Word | የእግዚአብሔር ቃል | standard | yes |  |
| the Global Church / churches | ዓለም አቀፏ ቤተ ክርስቲያን / አብያተ ክርስቲያናት | Door43 am OBS uses feminine agreement for ቤተ ክርስቲያን | yes | The creedal alternative is ዓለም አቀፋዊት. |
| community | ማህበረሰብ | none | yes |  |
| heart language | አፍ መፍቻ ቋንቋ | standard for 'mother tongue' | yes |  |
| framework | ማዕቀፍ / ማዕቀፉ | none | yes | Slightly administrative. |
| principles | መርሆች | standard | yes |  |
| discipleship and evangelism | ደቀ መዝሙርነት / ወንጌል ስርጭት | standard Protestant usage | yes |  |
| Start Learning | መማር ይጀምሩ | none | yes | Identical in all three places. |
| resource | ግብዓት | none | yes | Consistent in four strings. It literally means 'input'; መርጃ may be plainer. |
| Open Bible Stories | Open Bible Stories | Door43 am_obs title page: 'Open Bible Stories' | yes |  |

**Changes (28)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:hero.ctaStart` | መማር ጀምር | መማር ይጀምሩ | Informal masculine singular on the main button; the page standard is the polite form, which also includes women. |
| `home:why.phases[0].desc` | የቅዱሳት መጻሕፍትን ትርጉም ተማር — ጽሑፉ ለመጀመሪያ አንባቢዎቹ ምን ማለት እንደነበር። | የቅዱሳት መጻሕፍትን መልእክት ይማሩ — ጽሑፉ ለመጀመሪያ አንባቢዎቹ ምን ማለት እንደነበር። | ትርጉም means both 'meaning' and 'translation', so the old text read 'learn the translation of the Scriptures'. Also changed the informal imperative to polite. |
| `home:why.phases[1].desc` | ትርጉሙን በሌላ ቋንቋ በግልጽ፣ በተፈጥሮአዊ እና በታማኝነት አስተላልፍ። | መልእክቱን በሌላ ቋንቋ በግልጽ፣ ተፈጥሮአዊ በሆነ መንገድ እና በታማኝነት ያስተላልፉ። | Same meaning/translation ambiguity; 'በተፈጥሮአዊ' was a preposition on a bare adjective (ungrammatical); informal imperative changed to polite. |
| `home:why.phases[2].desc` | ታማኝነትን አረጋግጥ እና የቋንቋ አጠቃቀምን አጽድቅ፣ ማህበረሰቡ በትርጉሙ እንዲተማመን። | ማህበረሰቡ በትርጉሙ እንዲተማመን ታማኝነትን ያረጋግጡ፣ የቋንቋ አጠቃቀምንም ያጽድቁ። | Informal imperatives changed to polite; the purpose clause moved before the verb, as Amharic word order requires. Key terms still match the activity titles. |
| `home:activities.items[1].title` | ትርጉምን መረዳት | መልእክቱን መረዳት | 'Learn Meaning' read as 'understanding the translation'; three of six titles began with ትርጉምን and could not be told apart. |
| `home:activities.items[3].desc` | ትርጉሙ ዋናውን ትርጉም በታማኝነት እንደሚያንጸባርቅ ማረጋገጥ። | ትርጉሙ የመጀመሪያውን ጽሑፍ መልእክት በታማኝነት እንደሚያንጸባርቅ ማረጋገጥ። | The old text said 'the translation reflects the main translation': one word used in two senses, and ዋናው reads 'main' rather than 'original'. |
| `home:activities.items[4].title` | ትርጉምን ማስተላለፍ | መልእክቱን ማስተላለፍ | 'Communicate Meaning' read as 'passing on the translation'. Its own description already uses መልእክት. |
| `home:learn.cards[0].title` | የታኖ ታሪኮች ተከታታይ | የታኖ ተከታታይ ታሪኮች | English word order; in Amharic ተከታታይ precedes the noun. The same phrase in learn.cards[3].desc was changed to match. |
| `home:learn.cards[0].desc` | በ The Tano Story Series: When the Church Translates አማካኝነት የመጽሐፍ ቅዱስ ትርጉም መሠረቶችን ያግኙ — እያንዳንዳቸው አምስት ደቂቃ ገደማ የሚፈጁ ሰባት አስደሳች በታሪክ ላይ የተመሠረቱ ቪዲዮዎች፣ በ12 ቋንቋዎች ይገኛሉ። | በ The Tano Story Series: When the Church Translates አማካኝነት የመጽሐፍ ቅዱስ ትርጉም መሠረቶችን ይወቁ — እያንዳንዳቸው አምስት ደቂቃ ገደማ የሚፈጁ ሰባት አስደሳች በታሪክ ላይ የተመሠረቱ ቪዲዮዎች፣ በ12 ቋንቋዎች ይገኛሉ። | ያግኙ means 'obtain/find'; ይወቁ ('come to know') is the natural verb for 'discover' and is already used in deeper.items[1].desc. One word changed. |
| `home:learn.cards[1].desc` | በተመራ ውይይት አማካኝነት ከ BT Servant ጋር ይማሩ። BT Servant ታማኝ የመጽሐፍ ቅዱስ ትርጉም መርሆችን እንዲረዱ እና እንዲተገብሩ ይረዳዎታል። | በተመራ ውይይት አማካኝነት ከBT Servant ጋር ይማሩ። BT Servant ታማኝ የሆነ የመጽሐፍ ቅዱስ ትርጉም መርሆችን ለመረዳት እና ለመተግበር ይረዳዎታል። | እንዲረዱ is spelled the same for 'that you understand' and 'that you help', next to 'helps you'; the infinitive ለመረዳት is unambiguous. የ added so 'faithful' attaches to the translation, not the principles. Prefix attached to the Latin name as elsewhere on the page. Verifier amended: Kept the infinitives (ለመረዳት / ለመተግበር) and the attached prefix. Replaced the editor's 'የታማኝ የመጽሐፍ ቅዱስ ትርጉም', which can re… |
| `home:learn.cards[1].cta` | BT Servant ይሞክሩ | BT Servantን ይሞክሩ | A named direct object takes the marker -ን. coach.desc now reads 'BT Servantን ... ይሞክሩ' directly above the button, so the bare form was a visible inconsistency. |
| `home:learn.cards[2].title` | ክፍት የመጽሐፍ ቅዱስ ታሪኮች | Open Bible Stories | Verified: the published Amharic edition (Door43 am_obs manifest and title page) keeps the English title, and openbiblestories.org/am/ does not exist. ክፍት suggests 'vacant/unlocked'. Every other locale in this repository keeps the English name. |
| `home:learn.cards[2].desc` | ከፍጥረት እስከ ራእይ ያሉትን 50 የመጽሐፍ ቅዱስ ታሪኮች ይጀምሩ። ለደቀ መዝሙርነትና ወንጌል ስርጭት ቀላል ግን ኃይለኛ ግብዓት። | ከፍጥረት እስከ ራእይ ባሉት 50 የመጽሐፍ ቅዱስ ታሪኮች ይጀምሩ። ለደቀ መዝሙርነትና ለወንጌል ስርጭት የሚሆን ቀላል ግን ኃይለኛ ግብዓት። | The old text said 'begin the stories' rather than 'get started with'; the preposition ለ must be repeated on the second noun. |
| `home:learn.cards[3].desc` | ከአጭር ክፍለ ጊዜዎች፣ የማሰላሰያ ጥያቄዎች እና የታኖ ታሪኮች ተከታታይ ጋር የተመራ የሰባት ክፍለ ጊዜ የመማሪያ ጉዞ። ታማኝ የመጽሐፍ ቅዱስ ትርጉምን የሚመሩ መርሆችን ያገኛሉ። | አጫጭር ክፍለ ጊዜዎችን፣ የማሰላሰያ ጥያቄዎችንና የታኖ ተከታታይ ታሪኮችን የያዘ፣ የሚመራዎት የሰባት ክፍለ ጊዜ የመማሪያ ጉዞ። ታማኝ የመጽሐፍ ቅዱስ ትርጉምን የሚመሩ መርሆችን ይማራሉ። | 'ከ…ጋር የተመራ' said 'guided together with short sessions'; plural noun needs the plural adjective አጫጭር; ያገኛሉ ('you will obtain') replaced by ይማራሉ; series name aligned with the card title. Reviewer B's added 'step by step' was left out because the English does not say it. |
| `home:coach.desc` | በተመራ ውይይት አማካኝነት የመጽሐፍ ቅዱስ ትርጉምን ይማሩ። BT Servant በሚያስፈልግዎት ጊዜ በታመነ መመሪያ እንዲረዱ፣ እንዲተረጉሙ እና እንዲያረጋግጡ ይረዳዎታል። ብቻ ይጠይቁ። BT Servant በWhatsApp፣ Telegram፣ Signal ወይም በድር ላይ ይሞክሩ። | በተመራ ውይይት አማካኝነት የመጽሐፍ ቅዱስ ትርጉምን ይማሩ። BT Servant በሚያስፈልግዎት ጊዜ በታመነ መመሪያ ለመረዳት፣ ለመተርጎም እና ለማረጋገጥ ይረዳዎታል። መጠየቅ ብቻ ይበቃል። BT Servantን በWhatsApp፣ በTelegram፣ በSignal ወይም በድረ ገጽ ላይ ይሞክሩ። | እንዲረዱ could read 'helps you to help'; the infinitives are unambiguous and repeat the wheel labels exactly. 'ብቻ ይጠይቁ' read as 'ask only'. 'በድር ላይ' (bare 'on the web/net') replaced by the everyday ድረ ገጽ; object marker and prefixes added. The is unchanged. |
| `home:coach.cta` | BT Servant ይሞክሩ | BT Servantን ይሞክሩ | Same button, same fix; the two buttons stay identical. |
| `home:chat.bubble` | በአጠቃላይ የመጽሐፍ ቅዱስ ትርጉም ሥራዎች ላይ ልረዳዎት እዚህ ነኝ። ማድረግ የምችለው ይህ ነው፦ ምንባብ ማጠቃለል፦ መጻሕፍት፣ ምዕራፎች፣ ወይም ቁጥሮች። የFIA ሂደት መመሪያ፦ ደረጃዎችን ማብራራት ወይም መተግበር። የትርጉም እገዛዎች፦ የተለመዱ ፈተናዎች። ቁልፍ ቃላት፦ በምንባቡ ውስጥ ያሉ ቁልፍ ቃላት። የምላሽ ቋንቋ ማዘጋጀት፦ ቋንቋዎን ይምረጡ… | በአጠቃላይ የመጽሐፍ ቅዱስ ትርጉም ሥራዎች ላይ ልረዳዎት እዚህ ነኝ። ማድረግ የምችለው ይህ ነው፦ ምንባብ ማጠቃለል፦ መጻሕፍት፣ ምዕራፎች፣ ወይም ቁጥሮች። የFIA ሂደት መመሪያ፦ ደረጃዎችን ማብራራት ወይም መተግበር። የትርጉም እገዛዎች፦ የተለመዱ ችግሮች። ቁልፍ ቃላት፦ በምንባቡ ውስጥ ያሉ ቁልፍ ቃላት። የምላሽ ቋንቋ መምረጥ፦ ቋንቋዎን ይምረጡ። … | ፈተናዎች means 'temptations/trials/exams' to a church reader; ማዘጋጀት means 'prepare', not 'set'. Two words changed, markup untouched. |
| `home:chat.userMessage` | ዮሐንስ 3:16ን እንድተረጉም እርዱኝ | ዮሐንስ 3:16ን እንድተረጉም ይርዱኝ | Plural imperative changed to the polite singular the bot itself uses. |
| `home:chat.botResponse` | እንኳን ደህና መጡ! እኔ BT Servant ፣ የመጽሐፍ ቅዱስ ትርጉም ረዳትዎ ነኝ። 🙂 ዮሐንስ 3:16 ን እንዲተረጉሙ በደስታ እረዳዎታለሁ! ወደ ትርጉም ከመግባታችን በፊት፣ መጀመሪያ በ መረዳት ደረጃ ውስጥ ላሳልፍዎት ያስፈልጋል። ይህ የትርጉም ሂደት አስፈላጊ ክፍል ነው — በታማኝነት ከመተርጎምዎ በፊት ምንባቡን በጥልቀት መረዳት ያስፈልግዎታል።… | እንኳን ደህና መጡ! እኔ BT Servant ፣ የመጽሐፍ ቅዱስ ትርጉም ረዳትዎ ነኝ። 🙂 ዮሐንስ 3:16 ን እንዲተረጉሙ በደስታ እረዳዎታለሁ! ወደ ትርጉም ከመግባታችን በፊት፣ መጀመሪያ በ መረዳት ደረጃ ውስጥ ላሳልፍዎት ያስፈልጋል። ይህ ደረጃ የትርጉም ሂደቱ አስፈላጊ ክፍል ነው — በታማኝነት ከመተርጎምዎ በፊት ምንባቡን በጥልቀት መረዳት ያስፈልግ… | The old sentence parsed as 'this translation process is an important part'. The UTC initials had no visible link to the Amharic words (which begin with መ, መ, ማ); the English word in brackets explains them without inventing initials. All tags, styles and the emoji are unchanged. |
| `home:church.label` | ከዓለም አቀፉ ቤተ ክርስቲያን ጋር ይቀላቀሉ | ዓለም አቀፏን ቤተ ክርስቲያን ይቀላቀሉ | The church takes feminine agreement in Amharic church usage (verified: 'ቤተ ክርስቲያን ተጀመረች' in the organisation's Amharic Open Bible Stories). 'ከ…ጋር ይቀላቀሉ' means 'mix with'; 'join' takes a direct object. |
| `home:church.cta` | መማር ጀምር | መማር ይጀምሩ | Same button, same fix; identical wording in all three places. |
| `home:deeper.label` | የበለጠ ጠልቀው መግባት ይፈልጋሉ? | የበለጠ በጥልቀት መማር ይፈልጋሉ? | 'Dive in and enter' is a word-for-word copy of the English idiom. |
| `home:deeper.desc` | Foundations BT መጀመሪያው ብቻ ነው። የበለጠ ማሰስ ከፈለጉ፣ እነዚህ ሁለት ግብዓቶች ወደ መጽሐፍ ቅዱስ ትርጉም መርሆችና ተግባር የበለጠ ጠልቀው ይገባሉ። | Foundations BT መጀመሪያው ብቻ ነው። የበለጠ ማወቅ ከፈለጉ፣ እነዚህ ሁለት ግብዓቶች የመጽሐፍ ቅዱስ ትርጉምን መርሆችና አሠራር በጥልቀት ያብራራሉ። | 'Resources dive in deeper' is a calque; ተግባር for 'practice' collided with ተግባራት, the word for the framework's six 'activities'. |
| `ui:skipToContent` | ወደ ይዘቱ ይዝለሉ | ወደ ዋናው ይዘት ይሂዱ | Machine-assisted string; ይዝለሉ is literally 'leap'. |
| `ui:nav.framework` | ማዕቀፍ | ማዕቀፉ | English is 'The Framework'; the hero button and activities title already use the definite form. |
| `ui:nav.start` | መማር ጀምር | መማር ይጀምሩ | Same button in the navigation. |
| `ui:footer.license` | ሁሉም ግብዓቶች በ CC BY-SA ፈቃድ ስር በነጻ ይገኛሉ። | ሁሉም ግብዓቶች በCC BY-SA ፈቃድ መሠረት በነጻ ይገኛሉ። | 'ፈቃድ ስር' copies English 'under a licence' (ስር = physically underneath); prefix attached to the Latin name as elsewhere. |
| `ui:footer.contact` | አግኙን | ያግኙን | Plural imperative changed to the polite form used on the rest of the page. |

**Questions for a native reviewer**

- Is መልእክት right for the 'meaning' of the text in 'መልእክቱን መረዳት' and 'መልእክቱን ማስተላለፍ', or would translators say ፍቺ or keep ትርጉም? Could 'የቅዱሳት መጻሕፍትን መልእክት' be misread as 'the epistle'?
- Is 'ዓለም አቀፏን ቤተ ክርስቲያን ይቀላቀሉ' natural, or is 'ዓለም አቀፋዊቷን ቤተ ክርስቲያን ይቀላቀሉ' the form churches would recognise?
- Does 'ታማኝ የሆነ የመጽሐፍ ቅዱስ ትርጉም መርሆችን' (learn.cards[1].desc) read smoothly as 'the principles of faithful Bible translation'?
- Does ኃይለኛ in 'ቀላል ግን ኃይለኛ ግብዓት' sound positive, or should it be ጠቃሚ or ብርቱ?
- Is ግብዓት the word churches use for a 'resource', or is መርጃ plainer?
- Is ችግሮች acceptable for 'typical challenges' in the chat bubble, or is ተግዳሮቶች better?
- Does 'በተመራ ውይይት' (guided conversation, three strings) read naturally?
- Is 'የunfoldingWord ተነሳሽነት' a natural way to say 'an initiative of unfoldingWord'?
- Should the verse reference be ዮሐንስ 3:16 (current) or ዮሐንስ 3፥16 as in printed Amharic Bibles?
- Is 'Open Bible Stories' in Latin script acceptable as a card title for readers who do not read English?
- Is the UTC handling clear, with the English word in brackets after each Amharic phase?
- ማረጋገጥ serves as the Check phase and as Confirm / Ensure / Verify. Is that acceptable?
- Is the polite እርስዎ form right for the whole page, including the user's own message to the bot ('ይርዱኝ')?
- Are ማዕቀፍ and 'የሚመራዎት የሰባት ክፍለ ጊዜ የመማሪያ ጉዞ' plain enough for ordinary believers?

## as: Assamese

**Register.** Form of address: polite second person throughout (আপুনি / আপোনাক / আপোনাৰ, imperatives in -ক: কৰক, চাওক, জানক, শিকক, যোগ দিয়ক, বাছক). I read every string in both files after the edits and found no তুমি or তই forms, so address is consistent. Activity titles and phase names are verbal nouns (বুজা, অনুবাদ কৰা, পৰীক্ষা কৰা); phase descriptions are polite imperatives, mirroring English.

Comparison with sibling sites: churchbased.bible/as/ and openbiblestories.org/as/ both return 404 (I fetched them), so there is no Assamese sibling to match. I compared instead against the Assamese IRV Bible, translationAcademy and Open Bible Stories on Door43. Those use the polite form and the same core vocabulary now on the page (মণ্ডলী, শাস্ত্ৰ, শাস্ত্ৰাংশ, বিশ্বাসযোগ্য অনুবাদ, স্পষ্ট, স্বাভাৱিক, শুভবাৰ্তা, পুস্তক).

Suitability: the polite form and the Bible vocabulary suit pastors and church leaders. The remaining slightly formal or office-like words are পৰিচালিত কথোপকথন, অধিবেশন, লিপিবদ্ধ and নথিভুক্ত; they are correct but a native reader may want plainer ones.

Typography: Assamese ৰ and ৱ are used throughout (no Bengali র), danda at sentence ends, curved ’ in ভিডিঅ’, Assamese digits, no zero-width characters.

Limit: I am an AI, not a native speaker. The corpus counts are checked facts; every naturalness judgement is an inference and needs an Assamese church reader before the locale is recorded as reviewed.

**Verifier's summary.** The real diff matches the editor's report: 21 changed strings in /home/user/foundations-bt-website/src/i18n/as/home.json and one in /home/user/foundations-bt-website/src/i18n/as/ui.json. I kept all of them and amended one (chat.botResponse). Both structural checks pass.

- **Markup:** every changed string has the same tags, attributes, inline styles, `<br>`, `\n` and emoji as at HEAD. The structural script prints OK for both files, and `check-locales.mjs` reports "All locale checks passed" with no error mentioning `as`.
- **The one amendment:** the UTC line now reads "UTC (ইংৰাজীত Understand, Translate, Check)", adding "in English". This tells the reader why the initials do not match the Assamese list, and matches how most other locales on this branch handle it.
- **Evidence I checked myself:** churchbased.bible/as/ and openbiblestories.org/as/ both return 404, so I compared against the Assamese IRV Bible, translationAcademy and Open Bible Stories on Door43.
  - মণ্ডলী occurs 231 times in the full IRV and গীৰ্জা never, so the church-as-people fix is sound.
  - শাস্ত্ৰাংশ, বিশ্বাসযোগ্য অনুবাদ, আৰ্হি, মূল শব্দ and পুস্তক are all attested there.
  - The curved apostrophe is the IRV norm (15,592 against 7 straight).
- **Where the editor's report was wrong:**
  - বিশ্বস্ত does occur in the full IRV (66 times). The decision to keep বিশ্বাসযোগ্য still stands, because translationAcademy uses it for a faithful translation.
  - The translationAcademy itself uses গীৰ্জা 13 times, so the organisation's Assamese material is not uniform on "church".
  - সমাজ is commoner than সম্প্ৰদায় for "community" in translationAcademy (117 against 37); both are attested.
- **Open terminology points:** the suffix in মণ্ডলী-আধাৰিত (translationAcademy favours -ভিত্তিক) and the Open Bible Stories title (three different Assamese forms exist) are left unchanged for a native reader or the owner.

No other errors turned up on a cold read: address is polite throughout, phase names are the same words everywhere, numbers match the English, and there are no Bengali র or stray characters.

Confidence is medium. The corpus counts are verified, but I am an AI and not a native speaker. The headline, ভাগ-বতৰা, the -আধাৰিত suffix and the formal words (পৰিচালিত, অধিবেশন, লিপিবদ্ধ) need an Assamese church reader before this locale is recorded as reviewed in docs/native-review.md.

**Terms now used, against the reference sites**

| English | Term on this site | Reference term | Aligned | Note |
|---|---|---|---|---|
| Bible translation | বাইবেল অনুবাদ | বাইবেল অনুবাদ (Assamese translationAcademy) | yes |  |
| Church-based Bible translation | মণ্ডলী-আধাৰিত বাইবেল অনুবাদ | No Assamese sibling title. translationAcademy has -ভিত্তিক 21 times and -আধাৰিত once | **no** | মণ্ডলী is right; the suffix is unsettled. -ভিত্তিক may be more usual. Native decision needed. |
| Understand (phase) | বুজা | none published in Assamese | yes | Same word in the wheel, meta.description, headline, chat and church.heading; inflected as বুজিবলৈ in coach.desc. 3 characters. |
| Translate (phase) | অনুবাদ কৰা | none published in Assamese | yes | Unchanged from HEAD; same everywhere. |
| Check (phase) | পৰীক্ষা কৰা | পৰীক্ষা কৰা (translationAcademy, 58 times) | yes | Unchanged from HEAD; same everywhere. |
| UTC | UTC (ইংৰাজীত Understand, Translate, Check) | No Assamese initials exist | yes | Latin initials kept and explained once as English; matches most other locales on this branch. |
| Six activity titles | শাস্ত্ৰ ভাগ-বতৰা কৰা; অৰ্থ বুজা; ভাষাৰ ব্যৱহাৰ অনুমোদন কৰা; বিশ্বাসযোগ্যতা নিশ্চিত কৰা; অৰ্থ প্ৰকাশ কৰা; অনুবাদ লিপিবদ্ধ কৰা | none published in Assamese | yes | Count is six. Titles 3 and 4 reuse the wording of the Check phase description, as in English. |
| faithful / faithfulness | বিশ্বাসযোগ্য / বিশ্বাসযোগ্যতা | বিশ্বাসযোগ্য অনুবাদ (translationAcademy); IRV has বিশ্বাসযোগ্য 76 and বিশ্বস্ত 66 | yes | The editor's claim that বিশ্বস্ত is absent from the IRV is wrong for the full Bible, but translationAcademy uses বিশ্বাসযোগ্য for a faithful translation and বিশ্বস্ততা for God's faithfulness, so the current choice stands. |
| clear, natural | স্পষ্ট, স্বাভাৱিক | স্পষ্ট (305), স্বাভাৱিক (103) in translationAcademy | yes |  |
| Scripture | শাস্ত্ৰ; passage = শাস্ত্ৰাংশ | শাস্ত্ৰ 142 and শাস্ত্ৰাংশ 130 in translationAcademy; IRV has ধৰ্মশাস্ত্ৰ 30 of 83 | yes | Bare শাস্ত্ৰ is the organisation's usage; ধৰ্মশাস্ত্ৰ is a valid alternative. |
| God's Word | ঈশ্বৰৰ বাক্য | ঈশ্বৰৰ বাক্য (IRV) | yes |  |
| the church / the Global Church | মণ্ডলী / বিশ্বব্যাপী মণ্ডলী | মণ্ডলী 231 in IRV, গীৰ্জা 0; translationAcademy মণ্ডলী 152, গীৰ্জা 13 (including বিশ্বব্যাপী গীৰ্জা) | yes | Follows the Bible term for the people rather than the minority গীৰ্জা usage in translationAcademy. |
| community | সম্প্ৰদায় | translationAcademy: সমাজ 117, সম্প্ৰদায় 37 (ভাষা সম্প্ৰদায় 11) | yes | Both are attested; সমাজ is the commoner one. Native choice. |
| heart language | মাতৃভাষা | translationAcademy gives both “মাতৃ ভাষা” and “হৃদয়ৰ ভাষা” | yes | Unchanged from HEAD. 'Mother tongue' is the plainer term. |
| framework | কাঠামো | none | yes | Same in hero, nav, activities and meta. |
| principles | নীতি / নীতিসমূহ | none | yes |  |
| discipleship and evangelism | শিষ্যত্ব আৰু শুভবাৰ্তা প্ৰচাৰ | শিষ্য and শুভবাৰ্তা are the IRV words | yes |  |
| Start Learning | শিকা আৰম্ভ কৰক | none | yes | Identical in hero, church.cta and nav. |
| Open Bible Stories | ওপেন বাইবেল ষ্টৰিজ | Door43 Assamese OBS title page: অপেন বাইবেল ষ্টৰিচ; translationAcademy: মুক্ত বাইবেল কাহিনী / গল্প | **no** | No single established Assamese title; three different forms exist. Left as it was; owner or native decision. |
| John 3:16 | যোহন ৩:১৬ | যোহন (IRV) | yes |  |

**Changes (21)**

| Key | Before | After | Why |
|---|---|---|---|
| `home:meta.title` | Foundations BT — বাইবেল অনুবাদ বুজাবুজিৰ পৰাই আৰম্ভ হয় | Foundations BT — বাইবেল অনুবাদ বুজাৰ পৰাই আৰম্ভ হয় | বুজাবুজি means a mutual understanding or accord between people, not understanding a text. বুজা is also the Understand phase name, so headline and wheel now share the word, as in English. Both reviewers flagged it (medium confidence; native check wanted). |
| `home:meta.description` | বাইবেল অনুবাদ বুজিবলৈ এটা সহজ কাঠামো: বুজা, অনুবাদ কৰা আৰু পৰীক্ষা কৰা। বিনামূলীয়া কাহিনী ভিডিঅ', পৰিচালিত কথোপকথন আৰু ভিডিঅ' পাঠ্যক্ৰমেৰে আৰম্ভ কৰক। | বাইবেল অনুবাদ বুজিবলৈ এটা সহজ কাঠামো: বুজা, অনুবাদ কৰা আৰু পৰীক্ষা কৰা। বিনামূলীয়া কাহিনী ভিডিঅ’, পৰিচালিত কথোপকথন আৰু ভিডিঅ’ পাঠ্যক্ৰমেৰে আৰম্ভ কৰক। | Straight ASCII apostrophe replaced by the curved mark ’ (U+2019). The Assamese IRV uses ’ only (1,677 occurrences in four books I checked, zero straight). Applied in all four places so the file is uniform. |
| `home:hero.highlight` | বুজাবুজিৰ | বুজাৰ | Same as meta.title. hero.before and hero.after unchanged. |
| `home:why.phases[1].desc` | অৰ্থটো আন এটা ভাষালৈ স্পষ্ট, স্বাভাৱিক আৰু বিশ্বাসযোগ্যভাৱে সম্প্ৰেষণ কৰক। | অৰ্থটো আন এটা ভাষাত স্পষ্ট, স্বাভাৱিক আৰু বিশ্বাসযোগ্যভাৱে প্ৰকাশ কৰক। | সম্প্ৰেষণ is a textbook communication-studies word ordinary believers do not use; প্ৰকাশ কৰা is plain. Both reviewers agreed. |
| `home:why.phases[2].desc` | বিশ্বাসযোগ্যতা নিশ্চিত কৰক আৰু ভাষাৰ ব্যৱহাৰ অনুমোদন কৰক, যাতে সম্প্ৰদায়ে অনুবাদটোত বিশ্বাস কৰে। | বিশ্বাসযোগ্যতা নিশ্চিত কৰক আৰু ভাষাৰ ব্যৱহাৰ অনুমোদন কৰক, যাতে সম্প্ৰদায়ে অনুবাদটোৰ ওপৰত ভৰসা কৰিব পাৰে। | 'অনুবাদটোত বিশ্বাস কৰে' is the phrasing for believing in God and repeats the root of বিশ্বাসযোগ্যতা, so the sentence went in a circle. ভৰসা কৰা is 'to rely on'; the page already uses ভৰসাযোগ্য in coach.desc. সম্প্ৰদায় kept (see rejected). |
| `home:activities.items[0].title` | শাস্ত্ৰ শ্বেয়াৰ কৰা | শাস্ত্ৰ ভাগ-বতৰা কৰা | শ্বেয়াৰ is English 'share' in Assamese letters (social-media sense), out of place beside Scripture. ভাগ-বতৰা কৰা is the Assamese word. Changed in all three places together. |
| `home:activities.items[4].title` | অৰ্থ সম্প্ৰেষণ কৰা | অৰ্থ প্ৰকাশ কৰা | Same verb as why.phases[1].desc so the activity and the phase description stay in step. |
| `home:activities.items[4].desc` | অনুবাদিত বাৰ্তাটো আনৰ সৈতে শ্বেয়াৰ কৰা। | অনুবাদ কৰা বাৰ্তাটো আনৰ সৈতে ভাগ-বতৰা কৰা। | Loan শ্বেয়াৰ replaced (consistency with the title and church.heading). অনুবাদিত is a non-standard formation (the standard is অনূদিত); 'অনুবাদ কৰা বাৰ্তাটো' is the everyday form. |
| `home:learn.cards[0].desc` | The Tano Story Series: When the Church Translates ৰ জৰিয়তে বাইবেল অনুবাদৰ ভেঁটি জানক — প্ৰায় পাঁচ মিনিটৰ সাতটা আকৰ্ষণীয় কাহিনী-আধাৰিত ভিডিঅ', ১২টা ভাষাত উপলব্ধ। | The Tano Story Series: When the Church Translates -ৰ জৰিয়তে বাইবেল অনুবাদৰ ভেঁটি জানক — প্ৰতিটো প্ৰায় পাঁচ মিনিটৰ সাতটা আকৰ্ষণীয় কাহিনী-আধাৰিত ভিডিঅ’, ১২টা ভাষাত উপলব্ধ। | (1) 'each' was missing: the old text could be read as seven videos totalling five minutes. (2) Case ending on a Latin title now takes a hyphen, as everywhere else in the file (BT Servant-ৰ). (3) Curved apostrophe. Numbers unchanged. |
| `home:learn.cards[3].title` | Foundations BT ভিডিঅ' পাঠ্যক্ৰম | Foundations BT ভিডিঅ’ পাঠ্যক্ৰম | Curved apostrophe, uniform with the other three places. |
| `home:learn.cards[3].desc` | চমু অধিবেশন, চিন্তাৰ প্ৰশ্ন আৰু টানো কাহিনী শৃংখলাৰে সাতটা অধিবেশনৰ এক পৰিচালিত শিক্ষণ যাত্ৰা। আপুনি বিশ্বাসযোগ্য বাইবেল অনুবাদক পৰিচালিত কৰা নীতিসমূহ জানিব। | চমু অধিবেশন, চিন্তাৰ প্ৰশ্ন আৰু টানো কাহিনী শৃংখলাৰে সাতটা অধিবেশনৰ এক পৰিচালিত শিক্ষণ যাত্ৰা। আপুনি বিশ্বাসযোগ্য বাইবেল অনুবাদৰ কামত পথ দেখুওৱা নীতিসমূহ জানিব। | অনুবাদক (অনুবাদ + object ending) is spelled exactly like the noun 'translator', so it read as 'principles that direct a faithful Bible translator'. Reworded to remove the ambiguity. First sentence (seven sessions) unchanged. |
| `home:coach.desc` | পৰিচালিত কথোপকথনৰ জৰিয়তে বাইবেল অনুবাদ শিকক। প্ৰয়োজন হোৱা মুহূৰ্ততে BT Servant-এ ভৰসাযোগ্য পৰামৰ্শৰে আপোনাক বুজিবলৈ, অনুবাদ কৰিবলৈ আৰু পৰীক্ষা কৰিবলৈ সহায় কৰে। মাত্ৰ সোধক। WhatsApp, Telegram, Signal অথবা ৱেবত BT Serva… | পৰিচালিত কথোপকথনৰ জৰিয়তে বাইবেল অনুবাদ শিকক। প্ৰয়োজন হোৱা মুহূৰ্ততে BT Servant-এ ভৰসাযোগ্য পৰামৰ্শৰে আপোনাক বুজিবলৈ, অনুবাদ কৰিবলৈ আৰু পৰীক্ষা কৰিবলৈ সহায় কৰে। মাথোঁ সুধি চাওক। WhatsApp, Telegram, Signal অথবা ৱেবত BT … | 'মাত্ৰ সোধক' is a word-for-word 'only ask' and reads curt. Both reviewers proposed the same inviting form. Phase verbs, product names and unchanged. |
| `home:chat.bubble` | সাধাৰণ বাইবেল অনুবাদ কামত সহায় কৰিবলৈ মই ইয়াত আছোঁ। মই এইবোৰ কৰিব পাৰোঁ: অনুচ্ছেদ সাৰাংশ: পুথি, অধ্যায়, বা পদ। FIA প্ৰক্ৰিয়া নিৰ্দেশনা: পদক্ষেপ ব্যাখ্যা বা প্ৰয়োগ কৰা। অনুবাদ সহায়: সাধাৰণ প্ৰত্যাহ্বান। মূল শব্দ: অন… | বাইবেল অনুবাদৰ সাধাৰণ কামবোৰত সহায় কৰিবলৈ মই ইয়াত আছোঁ। মই এইবোৰ কৰিব পাৰোঁ: শাস্ত্ৰাংশৰ সাৰাংশ: পুস্তক, অধ্যায় বা পদ। FIA প্ৰক্ৰিয়াৰ নিৰ্দেশনা: পদক্ষেপবোৰ ব্যাখ্যা বা প্ৰয়োগ কৰা। অনুবাদ সহায়: সাধাৰণ প্ৰত্যাহ্বান। … | (1) অনুচ্ছেদ is a prose paragraph; a Bible passage is শাস্ত্ৰাংশ in the organisation's Assamese translationAcademy (I confirmed the word in its checking intro). (2) পুথি is a manuscript or old devotional book; Bible books are পুস্তক (আদি পুস্তক). (3) 'সাধাৰণ বাইবেল' read first as 'ordinary Bible'; 'general' now attaches to the tasks. (4) ছেট is English 'set'; ঠিক কৰক is plain. (5) Missing genitive… |
| `home:chat.botResponse` | স্বাগতম! মই BT Servant , আপোনাৰ বাইবেল অনুবাদ সহায়ক। 🙂 মই যোহন ৩:১৬ অনুবাদ কৰাত আপোনাক সহায় কৰিবলৈ ভাল পাম! অনুবাদত সোমোৱাৰ আগতে, মই প্ৰথমে আপোনাক বুজা পৰ্যায়ৰ মাজেৰে লৈ যাব লাগিব। এইটো অনুবাদ প্ৰক্ৰিয়াৰ এক গুৰুত্বপ… | স্বাগতম! মই BT Servant , আপোনাৰ বাইবেল অনুবাদ সহায়ক। 🙂 মই যোহন ৩:১৬ অনুবাদ কৰাত আপোনাক সহায় কৰিবলৈ ভাল পাম! অনুবাদ আৰম্ভ কৰাৰ আগতে, মই প্ৰথমে আপোনাক বুজা পৰ্যায়ৰ মাজেৰে লৈ যাব লাগিব। এইটো অনুবাদ প্ৰক্ৰিয়াৰ এক গুৰুত্… | UTC: the Assamese list lines begin with শ, শ, অ, so the three Latin letters matched nothing the reader could see. No Assamese initials exist on any sibling site, so none were invented; the English words are spelled out once in brackets after UTC, and the list keeps the same phase words as the wheel. Also অনুচ্ছেদ to শাস্ত্ৰাংশ (as in chat.bubble) and the literal 'before entering into translation' … |
| `home:church.label` | গ্লোবাল চাৰ্চৰ সৈতে যোগদান কৰক | বিশ্বব্যাপী মণ্ডলীৰ সৈতে যোগ দিয়ক | 'গ্লোবাল চাৰ্চ' was English in Assamese letters. The Assamese Bible's word for the church as people is মণ্ডলী (IRV: 36 occurrences in the four books I checked, গীৰ্জা none). 'যোগ দিয়ক' is the plain verb. Open question from docs/native-review.md. |
| `home:church.heading` | বিশ্বজুৰি, গীৰ্জাসমূহে একেলগে ঈশ্বৰৰ বাক্য শ্বেয়াৰ কৰিবলৈ বুজা, অনুবাদ কৰা আৰু পৰীক্ষা কৰাৰ কাম কৰি আছে। | বিশ্বজুৰি, মণ্ডলীসমূহে একেলগে ঈশ্বৰৰ বাক্য ভাগ-বতৰা কৰিবলৈ বুজা, অনুবাদ কৰা আৰু পৰীক্ষা কৰাৰ কাম কৰি আছে। | গীৰ্জা is the building ('the buildings are working'); the people are মণ্ডলী. Loan শ্বেয়াৰ replaced as in the activities. Phase names and unchanged. |
| `home:deeper.desc` | Foundations BT কেৱল আৰম্ভণিহে। যদি আপুনি অধিক অন্বেষণ কৰিব বিচাৰে, তেন্তে এই দুটা সম্পদে বাইবেল অনুবাদৰ নীতি আৰু অনুশীলনৰ বিষয়ে অধিক গভীৰভাৱে লৈ যায়। | Foundations BT কেৱল আৰম্ভণিহে। যদি আপুনি আৰু অধিক জানিব বিচাৰে, তেন্তে এই দুটা সম্পদে বাইবেল অনুবাদৰ নীতি আৰু অনুশীলনৰ বিষয়ে আপোনাক আৰু গভীৰভাৱে জানিবলৈ সহায় কৰিব। | The old sentence ended 'takes more deeply about' with no object, a calque of 'go deeper into'. অন্বেষণ (formal 'research') replaced by plain জানিব. Merged from both reviewers. |
| `home:deeper.items[0].desc` | বাইবেল অনুবাদৰ মানদণ্ড সমৰ্থন আৰু শক্তিশালী কৰিবলৈ সঁজুলি আৰু সম্পদ। | বাইবেল অনুবাদৰ গুণগত মান বজাই ৰখা আৰু উন্নত কৰাত সহায় কৰা সঁজুলি আৰু সম্পদ। | মানদণ্ড means a standard or yardstick, not quality; সমৰ্থন কৰা means to endorse. গুণগত মান is the ordinary phrase for quality. Open question from docs/native-review.md. |
| `home:deeper.items[1].title` | গীৰ্জা-আধাৰিত বাইবেল অনুবাদ | মণ্ডলী-আধাৰিত বাইবেল অনুবাদ | The name of the model said 'church-building-based'. Only the wrong word was changed; -আধাৰিত is kept because the same page uses কাহিনী-আধাৰিত (see rejected for -ভিত্তিক). |
| `home:deeper.items[1].desc` | গীৰ্জা-আধাৰিত অনুবাদ মডেল আৰু স্থানীয় গীৰ্জাসমূহে এই কামটো কেনেকৈ চলাই লৈ যায় সেই বিষয়ে অধিক জানক। | মণ্ডলী-আধাৰিত বাইবেল অনুবাদৰ আৰ্হি আৰু স্থানীয় মণ্ডলীসমূহে এই কামত কেনেকৈ আগভাগ লৈছে, সেই বিষয়ে অধিক জানক। | গীৰ্জা twice where congregations are meant; 'Bible' had been dropped from 'model for Bible translation'; 'চলাই লৈ যায়' (keep it running) lost 'leading the way', which আগভাগ লোৱা restores; আৰ্হি is the Assamese word for the loan মডেল. Matches the title. |
| `ui:footer.initiativeSuffix` | -ৰ এক পদক্ষেপ | -ৰ এক উদ্যোগ | পদক্ষেপ is a step or measure (the same word this page uses for FIA 'steps'); the footer read 'a step of unfoldingWord'. উদ্যোগ is an initiative. Both reviewers agreed. |

**Questions for a native reviewer**

- Headline 'বাইবেল অনুবাদ বুজাৰ পৰাই আৰম্ভ হয়': does it read as 'Bible translation begins with understanding', or can it be misread as 'begins from understanding Bible translation'? This matters most in the browser title, where nothing is highlighted.
- Church-based: মণ্ডলী-আধাৰিত (current) or মণ্ডলী-ভিত্তিক? The organisation's Assamese translationAcademy uses -ভিত্তিক far more often. If -ভিত্তিক is preferred, should কাহিনী-আধাৰিত change too?
- Is ভাগ-বতৰা কৰা the verb churches use for sharing Scripture and God's Word (three places), or is another verb usual?
- Faithful: বিশ্বাসযোগ্য is used everywhere, following translationAcademy. Would বিশ্বস্ত say 'faithful to the original' better?
- Community: সম্প্ৰদায় (current) or সমাজ? Both appear in the organisation's Assamese material; সমাজ is commoner.
- Scripture: bare শাস্ত্ৰ (current) or ধৰ্মশাস্ত্ৰ? Does শাস্ত্ৰ alone suggest Hindu shastras to your readers?
- Open Bible Stories: keep ওপেন বাইবেল ষ্টৰিজ, use the Door43 spelling অপেন বাইবেল ষ্টৰিচ, use মুক্ত বাইবেল কাহিনী, or show the English title?
- UTC line now reads 'UTC (ইংৰাজীত Understand, Translate, Check)'. Is the English in brackets helpful, or would you drop it?
- পৰিচালিত কথোপকথন for 'guided conversation' (four places): does it sound like 'conducted conversation'? Is there a warmer phrase?
- অধিবেশন for a course session: would পাঠ be plainer? Can চিন্তাৰ প্ৰশ্ন ('reflection questions') be misread as 'questions of worry'?
- activities.items[5]: লিপিবদ্ধ and নথিভুক্ত assume a written record. What word also covers oral or audio translations?
- 'উত্তৰৰ ভাষা ঠিক কৰক' and 'আপোনাৰ ভাষা বাছক': are these clear for 'Set response language' and 'Choose your language', or is বাছি লওক more natural?
- Is আৰ্হি clear for 'model' in deeper.items[1].desc?
- Footer 'unfoldingWord-ৰ এক উদ্যোগ': is উদ্যোগ the right word for an organisation's initiative?
