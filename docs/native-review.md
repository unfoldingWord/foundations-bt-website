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

The Tano story strings were added after that pass and translated by AI. A second AI pass then brought them into line with the form of address and the terms recorded in [translation-review.md](translation-review.md): one editor and one independent verifier per locale. Strings changed in that pass: **es** 3, **fr** 5, **hi** 6, **ru** 6, **ar** 5, **zh** 6, **sw** 11, **pt** 6, **id** 8, **vi** 8, **bn** 20, **ur** 4, **fa** 9, **my** 7, **nl** 9, **am** 7, **as** 17. **No native speaker has reviewed them.**

For every locale: do the spellings of Mai, Jima and Talu work, and does the text read well aloud? Seven-episode dubs exist for **ar bn es fa fr hi id pt ru sw**; nobody has compared the names and episode titles here with the audio.

Questions the verifiers left for a native reader:

**es** (Spanish (Latin America))

- In "como nosotros los guiamos a ustedes" (sections[8]), is the past sense clear, or should it say "como nosotros los hemos guiado a ustedes"?
- Does "les pidieron que ellos mismos contaran la historia" (sections[6]) clearly mean that the listeners told back what they had just heard, or would "que volvieran a contar la historia" or "que la contaran con sus propias palabras" be better?
- Is "los hermanos de Mai" (sections[3] and [7]) inclusive enough of the women among the Mai leaders, or would "los creyentes de Mai" or "la iglesia de Mai" be better?
- Is it clear that "un idioma usado para el comercio" (sections[1]) is a shared second language and not the people's own language?
- Does "Las buenas nuevas echaron raíces" (sections[1]) sound natural to new readers, or would "El evangelio echó raíces" be better?
- Should the story be called "La historia de Tano" (railLabel, sections[0]), or match the video series name "La Serie Tano" used in learn.cards?
- Do the episode titles, such as "¿Podemos traducir la Biblia?", and the names "Tano", "Mai", "Jima" and "Talu" match what is spoken or shown in the Spanish dub?
- Is "capacitarlos" (sections[2]) the best word for "equip you", or would "equiparlos" or "prepararlos" sound more natural in churches?

**fr** (French)

- Do "l'Église de Mai", "les Mai" and "les Tano" (no plural s) read well, and is that how the French dubbed videos say these names, including Jima and Talu?
- Do the episode titles, such as "Pouvons-nous traduire la Bible ?" and "Comment savoir si la traduction est de qualité ?", match what is said in the French audio?
- Is "langue véhiculaire" (trade language) understood by ordinary church leaders where you live, or would "langue commerciale" or a short explanation be clearer?
- In "vous aider à vous équiper pour faire la traduction vous-mêmes", does "équiper" suggest training as intended, or material equipment, in which case "vous former" would be better?
- Is "leur brouillon" a respectful and clear word for a draft of Scripture, or would "leur première version" be better?
- Is "Connaître sa communauté" the best rendering of "Know your people", or would "Connaître son peuple" be natural without sounding ethnic or national?
- Is it clear that "L'histoire de Tano" at the top of the page and "La série Tano" lower down are the same story, or should both use one name?
- Does "Une part de la mission de Dieu" read naturally as a short label, or would you prefer another phrase?

**hi** (Hindi)

- Are "टानो", "माई", "जीमा" and "टालू" spelled as the Hindi dub pronounces them, or should they be, for example, "तानो", "जिमा" or "तालु"?
- Does "माई" (also "mother" or "old woman") read clearly as a place name in "माई की कलीसिया" and "माई के लोग"?
- Is "बाँटना" (used in the dub titles of episodes 6 and 7) clear for sharing a translation, without suggesting "divide", when the rest of the page says "साझा करना"?
- Is "मिशन" in "परमेश्वर के मिशन का हिस्सा" the word your church uses, and does the list after the colon ("सुसमाचार सुनाना, शिष्य बनाना और कलीसिया को मज़बूत करना") read naturally as a description of that mission?
- Is "संपर्क भाषा" clear to ordinary believers for "trade language", or is there a plainer phrase?
- Is "तैयार होने में आपकी मदद" strong enough for "equip you", or would "सुसज्जित करना" be better?
- Is "बपतिस्मा लेने की इच्छा जताई" right for "asked to be baptized", or is "बपतिस्मा माँगा" more natural in church speech?
- In the Mai quotation, does "आपको इनका मार्गदर्शन करना चाहिए" sound like warm encouragement or like an order?

**ru** (Russian)

- Do «Тано», «Маи», «Джима» and «Талу» match the names spoken in the Russian dub, and is «Маи» better than «Май», which reads as the month of May?
- Do the seven episode titles here (for example «С чего нам начать?» and «Как узнать, что переводом уже можно делиться?») match how the Russian dub says them, and should «готов» (ready) appear in the sixth?
- Is «служители» right for the church's leaders, or does it suggest ordained clergy, so that «лидеры» or «руководители» would be better?
- In «Мы считаем, что вам нужно наставлять их так же, как мы наставляли вас», does «наставлять» sound like teaching from above, and would «Мы убеждены» be warmer than «Мы считаем»?
- In «отправились в Маи, чтобы попросить поместную церковь перевести для них Библию», is it clear that this is the church in Mai, or would «церковь в Маи» or «местную церковь» be plainer?
- In «присоединились многие из общины», does «община» suggest the wider community or only the congregation, and does «из общин Джима и Талу» read better than «из Джимы и Талу»?
- Is «язык межнационального общения» clear and neutral for "trade language", or too official and post-Soviet?
- Is «приобретать учеников» the usual phrase in your church for "make disciples", or would «готовить учеников» or «делать учеников» be better?

**ar** (Arabic (Modern Standard))

- Does «البشارة» (Good News) in sections[1] suggest the Annunciation to readers from some church traditions, so that «الأخبار السارة» would be safer in both the title and the body?
- Is «إرسالية الله» right for God's mission in sections[9], or does it recall foreign mission stations, so that «مهمة الله» would be better?
- Do the Arabic dubbed videos say the names as «تانو», «ماي», «جيما» and «تالو», and is «ماي» clear as a place although it is also the month of May in some countries?
- Do the Arabic dubs speak or show Arabic episode titles that should replace ours, for example «كيف نعرف أن الترجمة جيدة؟» and «كيف نشارك ترجمة الكتاب المقدس؟»?
- Does «نرى أن ترشدوهم أنتم كما أرشدناكم نحن» in sections[8] sound like warm encouragement from the Mai, or like an order?
- Is «أن ينال المعمودية» in sections[6] natural across church traditions, or would most readers expect «أن يعتمد»?
- Is «بلغة تُستخدم في التجارة لا بلغتهم الأم» in sections[1] clear as a shared second language that people know only in part?
- Is «ويُشارَك محصوله مع الآخرين» in sections[7] acceptable for a tea crop, or should it be «ويُوزَّع محصوله», and does «جاهزة لنشاركها» in the title and label sound natural?

**zh** (Chinese (Simplified))

- Could "通用语" (trade language) be taken to mean Mandarin, and would "贸易语言" or "各族通用的语言" be clearer?
- Is "神" (rather than "上帝") right for the intended readers, and does "神的使命的一部分" read well with two "的", or would "神使命的一部分" be more natural?
- Does "你们应当引导他们" (guide) sound natural and warm in the Mai's words to the Tano, without suggesting authority over the other churches?
- Is "领袖" the right word for the leaders of a small village church, or would "带领者" or "同工" fit better in your church tradition?
- Are "马伊" (Mai), "吉马" (Jima) and "塔鲁" (Talu) good spellings, are "塔诺" and "塔鲁" easy to confuse in Episode 7, and is there a Chinese dub whose names or episode titles we should follow?
- Does "分享圣经翻译" sound natural for helping other churches begin to translate, or would "与人分享圣经翻译" be better?
- Do the tags "不删减意思", "不添加意思" and "不改变意思" read as guidance, or should they be commands such as "不要删减意思"?
- Is "可信赖" the best word for a "trustworthy" translation, or would "可信", which the sister sites use, or "准确" be better?

**sw** (Swahili)

- Since "tano" also means five, do "kanisa lililoko Tano", "watu wa Tano" and the series name "Hadithi za “Tano”" stay clear when read aloud, where the quotation marks cannot be heard?
- Do the Swahili dubs say the names "Tano", "Mai", "Jima" and "Talu" as spelled here, and do they say the episode titles as we have translated them, for example "Tunaanzaje kazi hii?" and "Tunajuaje kuwa ni tafsiri bora?"?
- As short tags describing a good translation, is "Ya kawaida" heard as natural-sounding rather than merely ordinary, and is "Inayoeleweka wazi" a good tag for clear?
- Will readers understand "lugha ya biashara" as a trade language used between peoples, or as business language, in which case would "lugha ya mawasiliano" be better?
- Is "kuwaandaa" strong enough for "equip you", or would "kuwajengea uwezo" or "kuwapa ujuzi" be better?
- Does "hadithi ya Yesu na dhoruba" sound like a true account, or does "hadithi" suggest fiction, so that "simulizi" or "habari" would be safer?
- Is "utume wa Mungu" the usual phrase for God's mission in your churches, and is "kuwafanya watu kuwa wanafunzi" understood as making disciples of Jesus without adding "wa Yesu"?
- Does "si mradi wa kukamilishwa, bali ni sehemu ya utume wa Mungu" read naturally for "not a project to be completed, but part of God's mission"?

**pt** (Portuguese (Brazil))

- Should the peoples be called "os Tano" and "os Mai" (capital, no plural -s), "os tano" and "os mai" in lower case, or "a igreja de Mai"?
- Do the spellings "Mai", "Jima" and "Talu" and our episode titles, such as "Podemos traduzir a Bíblia?" and "O que é tradução?", match what is said in the Portuguese dub of the videos?
- Is the Brazilian wording ("vocês", "equipe", "compartilhar", "Pular a história", "Role para acompanhar") acceptable for readers in Portugal, Angola and Mozambique?
- Does "capacitar vocês" sound like coming alongside the church, or would "preparar vocês" or "equipar vocês" be warmer?
- Is "uma língua usada no comércio" clear for a shared second language that people know less well than their own, or would "língua franca" be better?
- Is "Boas-Novas" (capitals, hyphen, plural) the form your churches use for "Good News", or would "Boas Novas" or "Evangelho" be better?
- Is "Cristãos de Jima e Talu" the best phrase for "Believers from Jima and Talu", or would "Irmãos de Jima e Talu" be warmer and still clear?
- Is the short label "Pronta para ser compartilhada?" clear on its own in the side menu, where the word "tradução" does not appear?

**id** (Indonesian)

- sections[8].title: does "Bagaimana kita membagikan terjemahan Alkitab?" also cover passing on the work of translation to other churches, or only sharing the finished text?
- sections[2].body and sections[8].body: is "Saudara" right in the two quotations between church leaders, or should it be "Anda", "kalian" or "Saudara-saudara"?
- sections[8].body: does "Kami yakin Saudaralah yang sebaiknya membimbing mereka" sound like trust rather than an order, or is "Kami yakin Saudara sebaiknya membimbing mereka" better?
- sections[1].body: is "bahasa perantara" clear for a trade language that people use only as a second language, or is "bahasa perdagangan" or "bahasa pergaulan" clearer?
- sections[6].body: does "Dari apa yang didengarnya, tim dapat memperbaiki terjemahan itu" read smoothly aloud, and is it clear that "-nya" means the team and not the listeners?
- sections[7].body: is "Tentangan" (opposition) clear when read aloud or mistaken for "tantangan" (challenge), and does "terus dirawat" sound natural when said of a translation?
- sections[9].body: does "memuridkan orang" sound complete and natural for "make disciples", or is "menjadikan orang murid Yesus" better?
- Do the names "Mai", "Jima" and "Talu", and the phrases "orang Mai" and "orang Tano", match what is said in the Indonesian dubbed videos?

**vi** (Vietnamese)

- In sections[1], "Good News" is now "Phúc Âm" ("Phúc Âm đã bén rễ."), and the Gospel of Luke is "Phúc Âm Lu-ca": are both right for your churches, or would you say "Tin Lành" and "Tin Lành Lu-ca" even though "Tin Lành" can also mean Protestantism?
- Is "Chúa Giê-xu" the right spelling for this audience, rather than "Chúa Jêsus" or "Đức Chúa Jêsus"?
- In the two quotations where the Mai speak to the Tano (sections[2] and sections[8]), is "anh em" right, or should it be "anh chị em" so that women are clearly included?
- Does "giúp trang bị cho anh em để anh em tự dịch" read as training people to translate, or as giving them equipment?
- Does "một ngôn ngữ dùng trong buôn bán" clearly describe a trade language shared between peoples, or would "một ngôn ngữ chung của cả vùng" be clearer?
- Does "Chúng ta chia sẻ việc dịch Kinh Thánh như thế nào?" read naturally as passing on the work of translation to other churches, not only sharing the finished text?
- Is "Loạt truyện Tano" natural for a series of story videos, or does "truyện" suggest a book, so that "Loạt câu chuyện Tano" or "Câu chuyện Tano" would be better?
- Is "Chúa" clear for God in the short label "Một phần sứ mạng của Chúa", given that the body text says "Đức Chúa Trời"?

**bn** (Bengali)

- Are the Latin-letter names with Bengali endings ("Tano-র", "Mai-তে", "Jima ও Talu-র") comfortable to read aloud, or would you prefer Bengali spellings such as "তানো", "মায়ি", "জিমা" and "টালু", and which pronunciation does the Bengali dub use?
- For the water picture in episode 2, should the word be "জল" (now used, usual in West Bengal) or "পানি" (the everyday word in Bangladesh)?
- Does "আমরা কীভাবে বাইবেল অনুবাদ ভাগ করে নেব?" convey both sharing the finished text and helping other churches to translate, or does it sound like dividing up the work?
- Is "সুসমাচার শিকড় ছড়াল।" a natural and positive way to say that the Good News took root, or is "সুসমাচার হৃদয়ে স্থান পেল।" better?
- Is "দুর্গ" still understood as the tower of Luke 14:28, or does it suggest only a fort, so that "মিনার" or "উঁচু ঘর" would be clearer?
- Does "ঈশ্বরের মিশন" suggest a mission station or organisation, and would "ঈশ্বরের প্রেরণকাজ" be better?
- Is "সংশয়" (now used) the right word for the doubt that came with opposition, or is "দ্বিধা" or "সন্দেহ" more natural?
- Does "গল্প" for the account of Jesus and the storm suggest fiction, so that "ঘটনা" would be safer?

**ur** (Urdu)

- Does "مائی" (also 'old woman' or 'maidservant') read as a place name for Mai, and is "مائی کلیسیا" clear as 'the Mai church', or would "مائی کی کلیسیا" or another spelling such as "مائے" be better?
- Does "بانٹنا" for 'share' ("ہم بائبل کا ترجمہ کیسے بانٹیں؟") sound like 'divide', and would "دوسروں تک پہنچانا" be better in the titles of episodes 6 and 7?
- Are "ٹانو", "جیما" and "ٹالو" the right spellings for Tano, Jima and Talu, given that "تالو" was avoided because it means the palate?
- Is "رابطے کی زبان" understood as 'trade language', meaning a shared second language, or would another phrase be clearer?
- Is "شکل بدل سکتی ہے تاکہ مطلب وہی رہے" clear for 'the form may change so that the meaning stays the same', or does it need "الفاظ کی شکل"?
- Does "برادری" for 'community' in "برادری کے بہت سے لوگ" suggest clan or caste (the same open question as for the rest of the site)?
- Is plain "یسوع" respectful enough for church readers, or would they expect "یسوع مسیح" or "خداوند یسوع"?
- Does "ہم سمجھتے ہیں" carry 'We believe' strongly enough when the Mai church speaks to the Tano church, or would "ہمیں یقین ہے" fit better?

**fa** (Persian)

- Names and titles: do «تانو», «مای», «جیما» and «تالو» and our seven Persian episode titles match what is said or shown in the Farsi videos, especially episodes 1, 2 and 7?
- The Tano and the Mai: do «کلیسای تانو», «کلیسای مای» and «ایمانداران مای» read naturally and fit what the videos show?
- Good News: is «خبر خوش» right in sections[1], or do your churches say «مژده» or «بشارت»?
- Equip: is «می‌توانیم کمکتان کنیم تا مجهز شوید و خودتان ترجمه کنید» warm and natural in speech, or does «مجهز» suggest equipment rather than training?
- Trade language: is «زبان مشترک منطقه» clear for a second language that people share across a region, or would «زبان میانجی» be better?
- Counting the cost: does «برآورد هزینه» echo Luke 14:28 in the Persian Bible your readers know?
- Episode 6: is the title «از کجا بدانیم ترجمه آماده است تا آن را با دیگران در میان بگذاریم؟» natural and not too long, and does «به دست دیگران می‌رسد» work for both the tea and the translation?
- Trustworthy: is «قابل اعتماد» the best word for a translation people can trust, or would «امین» be better, which the page uses for "faithful"?

**my** (Burmese)

- Are "တာနို" (Tano), "မာအီ" (Mai), "ဂျီမာ" (Jima) and "တာလူ" (Talu) the right spellings, or would "မိုင်" (also the word for 'mile'), "ဂျိမာ" and "တာလု" be closer to how the names are said?
- Does "ဘုရားသခင့် သာသနာတော်" work for 'God's mission', given the Buddhist use of သာသနာ, or is "ဘုရားသခင်၏ အမှုတော်" better?
- In the Mai quotation, is "ကူညီပြင်ဆင်ပေးနိုင်ပါသည်" understood as 'help equip you', or could it be heard as 'help correct' or 'help repair'?
- Is "ဒေသတွင်း အများသုံး ဘာသာစကား" clear for a 'trade language' that is not the people's own language, or is "ကြားခံဘာသာစကား" better?
- Do the episode titles sound natural when they join the literary "မည်သို့" with the spoken ending "မလဲ" (as in "ကျွန်ုပ်တို့ မည်သို့ ဘာသာပြန်ကြမလဲ။"), and does "ကျမ်းစာဘာသာပြန်ခြင်းကို မည်သို့ မျှဝေကြမလဲ။" convey passing on the work of translation and not only the finished text?
- Do the sentence "ယေရှုက တိုက်မဆောက်မီ ကုန်ကျစရိတ်ကို တွက်ချက်ခြင်းအကြောင်း မိန့်တော်မူခဲ့သည့်အတိုင်း" and its word "တိုက်" for the 'tower' read naturally as a reference to Luke 14:28, or would "မျှော်စင်" be clearer?
- Is "ပုံသဏ္ဌာန်" understood both for the shape of water and for the form of language, and is "ကရား" the right word for the water jug in the picture?
- Is "ဗတ္တိဇံခံခွင့် တောင်းခဲ့ပါသည်" acceptable across church traditions for 'asked to be baptized', or is it specifically Baptist wording?

**nl** (Dutch)

- Is "Hoe delen we Bijbelvertaling met anderen?" natural for Episode 7, where the Tano pass on the work and skill to other churches, or would "Hoe geven we het vertaalwerk door?" be clearer?
- Should a local congregation be "kerk" (used across this site) or "gemeente", especially in "Er ontstaat een kerk", and is that phrase warm enough for "a church is born"?
- Should the third phase stay "Controleren" (with "gecontroleerd" in the tea section), or become "Toetsen" as on openbiblestories.org/nl/translate/?
- Is "toerusten" in "we kunnen jullie wel helpen en toerusten om zelf te vertalen" understood by second-language readers, or is "helpen om zelf te leren vertalen" better?
- Is "handelstaal" understood as a shared language used between peoples, or would "voertaal" or "een gemeenschappelijke handelstaal" be clearer?
- Is "Ken je gemeenschap" right for "Know your people", or would "Ken je volk" or "Ken je mensen" be better?
- Is "Gods missie" the right expression for Dutch churches or is "Gods zending" more familiar, and does "maar een onderdeel van Gods missie" read clearly as "but a part of" and not as "only a part of"?
- Is "het goede nieuws" in lower case right beside "evangelie" in the later sections, or should it be "het Goede Nieuws"?

**am** (Amharic)

- Does "ማይ" (Mai) read as a place name, or does "የማይ ሰዎች" look like the negative prefix "የማይ-" or the word for water, so that "ማኢ" or "የማይ መንደር ሰዎች" would be better?
- Does "ጂማ" (Jima) make readers think of the real Ethiopian city "ጅማ", and if so what spelling would avoid that?
- Is "መልእክት" (message) right for "meaning" in the water and cup lesson and its three tags, or is "ሐሳብ" or "ፍቺ" better?
- Do the short tags read naturally in the polite form ("ከመልእክቱ አይቀንሱ", "ቡድን ይመሥርቱ", "ሕዝብዎን ይወቁ", "ባለዎት ይጠቀሙ"), and is "ባለዎት ይጠቀሙ" clear without "ነገር"?
- Is "በደስታው ለመካፈል ... መጡ" (came to share in the joy) a natural way to say that the believers from Jima and Talu came to celebrate the finished Gospel of Luke?
- Is "በማስታጠቅ" understood as equipping in the sense of Ephesians 4:12, or does it suggest arming, so that "በማዘጋጀት" would be better?
- Does "የምሥራቹ ሥር ሰደደ" (the Good News took root) sound positive, or is "የምሥራቹ በልባቸው ሥር ሰደደ" better?
- Is "ታሪኩን ይዝለሉ" the natural wording for a "Skip the story" link, or is "ታሪኩን ይለፉ" better?

**as** (Assamese)

- Does "মাই" read as the name of a place, or is it confused with the everyday word for a girl or mother, so that "মায়" would be better (and are "জিমা" and "টালু" good spellings for Jima and Talu)?
- Is "এখন মণ্ডলীৰ জন্ম" (a church is born) natural with the classifier "এখন", or should it be "এটা মণ্ডলীৰ জন্ম"?
- Does "ভাগ-বতৰা কৰা" work both for sharing a Bible translation (Episodes 6 and 7) and for sharing harvested tea, or is "বিলোৱা" better for the tea?
- Is "ঈশ্বৰৰ মিছন" the church's phrase for God's mission, or does "মিছন" suggest a mission station, so that "ঈশ্বৰৰ কাৰ্য" or "ঈশ্বৰৰ উদ্দেশ্য" would be better?
- Does "বেপাৰ-বাণিজ্যৰ ভাষা" convey a common language used between peoples (trade language), or does it sound like business jargon, so that "যোগাযোগৰ উমৈহতীয়া ভাষা" would be better?
- Does "অৰ্থ একে ৰাখিবলৈ ৰূপ সলনি কৰিব পৰা যায়" sound like permission to change the text freely, and should the water's shape ("আকাৰ") and the translation's form ("ৰূপ") be the same word?
- Is "আপোনাৰ লোকসকলক জানক" (know your people) natural, or would "নিজৰ লোকসকলক জানক" or a phrase with "চিনি পাওক" be more idiomatic?
- Is "শুভবাৰ্তাই শিপালে" (the Good News took root) a natural picture in Assamese?
