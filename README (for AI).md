# RECGZ — multilingual vocabulary trainer

Visible brand: **RECGZ** (formerly ETRNL). Internal names stay `etrnl.*` / `gt.*` (storage keys, cache prefix,
export names) — never rename them, progress depends on them. Live site: `https://etrnl.world/recognize/`.

One website for learning **German, English and Russian**, from **Russian, English or German**.
Words (A2–B2 topics), Professional/IT, Chunks, Idioms, Everyday Phrases, Grammar, Roots (word families,
prefixes, suffixes, classical roots, Root Roulette), "Which form?" trainers, Compare hubs, Reading & Audio mode,
global Search, Practice Studio, FSRS-5 Review and Stats.
No server, no build step: works by double-clicking `index.html` and as a static site.

The interface is always English. Learning content (meanings, translations, explanations, hints, role-play
prompts) follows the **I know** language.

The **RECGZ logo** opens the start page (`#/start`): the **Before You Start** article (project philosophy, collapsed to three paragraphs with Read More, then a wide Start/Continue button for the first Words topic of the learned language with new cards, then the author links) on the left, language pair + notes/updates on the right. The article is always in the **I know** language. The **Русский**, **English** and **Deutsch** buttons set **I know** (and changing **I know** switches the article). A shared link such as `#/start?lang=en` shows that article language without changing the reader's settings. Under the Start button: the **daily goal** (new cards learned today vs Settings → Daily goal, default 10, 0 = off, plus what is still due).

## Language pair
Top tabs: Language · Professional · Expressions · Films · Practice · Review (Films hides itself while the learned language has no film; Review shows a small due-count badge; also in the phone bottom nav). Header (one row, right side): **Search** (`Ctrl+K` / `/`), language pair, **User**, **Settings**.
The language-pair button (`RU → DE`) opens a small popup with two dropdowns:
- **I know** — Russian (default), English, German
- **I learn** — German (default), English, Russian

All six directions work. Changing a dropdown re-renders the current screen in place: no reload, no
navigation (unless the current item doesn't exist in the new language — then the nearest section opens),
open Learn/Review/Practice sessions are kept and resumed when you switch back. The pair is saved.
Both dropdowns are also in **Settings → Languages**.

Where a translation into the known language is missing, the original (usually Russian) is shown with a small
dashed `RU` marker; the popup shows how much of the current pack is covered.

Every vocabulary entry and its main examples have glosses and translations in both supported known languages. The German and English overlays also cover grammar, topic scenarios and many reference fields. Some optional notes still use their original language and some screens render those notes without a fallback marker.

Content history (counts from the first expansions; Settings → Data shows current numbers): the German B1 expansion added 117 cards and brings 18 existing cards into the new or expanded topics with their original progress. People, Home, Food, Authorities, Travel, Leisure, Society and Everyday have 16 entries each. Work has 18. Code comments give the printed page for each headword. The examples and translations were written for ETRNL. [Goethe-Zertifikat B1 Wortliste](https://www.goethe.de/de/spr/prf/ueb/pb1.html)

The 23 December 2026 expansion (SW v246) added about 990 German and 610 English cards (`words_*_dec23.js`, `words_b1_goethe_2/3.js`, `expressions_dec23.js`, `roots_more_2.js`), 22 grammar lessons (`grammar_more_dec23.js`), affixes and classical elements with both explanations inline (`affixes_more_dec23.js`) and 80 passages (`passages_de_2.js`, `data/en/passages_en_2.js`). New topics: C1 economy / science / language / verbs, chunks advice / negotiate / present / essay.

A second batch the same day (SW v247) targets the jump from B1 to B2–C1: about 700 German and 630 English cards. Files: `words_b2_plus.js`, `words_c1_people_politics_arts.js`, `words_c1_vivid_digital.js`, `pro_c1.js`, `expressions_c1.js` (same names in `data/en/`), `roots_c1.js` (14 German families), `data/en/verbs_families_4.js` (13 verb + particle families), `grammar_c1_plus.js` (7 lessons per language), `passages_de_3.js` / `data/en/passages_en_3.js`. New word topics: b2_verbs, b2_adjectives, b2_concepts, c1_behaviour, c1_mind, c1_politics, c1_arts, c1_vivid, c1_adverbs, c1_digital; new chunk topics: debate, feedback, nuance. These files push their topics at runtime (no change in `js/topics.js`) and load last, because they reuse existing cards. English coverage was guided by the B2–C1 part of the Oxford 5000; German was curated by C1 themes. No word list was copied: all examples and glosses are original.

A third batch the same day (SW v248) fills in C1: about 970 German and 1,130 English cards. Files: `words_c1_themes.js`, `words_c1_themes_2.js`, `pro_c1_2.js`, `expressions_c1_2.js`, `literature_2.js`, `grammar_c1_plus_2.js` (10 lessons per language), all with the same names in `data/en/`; plus `roots_c1_2.js` (16 German families), `data/en/verbs_families_5.js` (16 verb + particle families), `data/en/words_c1_more.js` (more cards for existing B2–C1 topics), `passages_de_4.js` / `data/en/passages_en_4.js` (17 each: 12 for the word topics, 5 for the chunk topics, added in SW v249). New word topics: c1_psych, c1_history, c1_ethics, c1_city, c1_media, c1_climate, c1_migration, c1_money, c1_crime, c1_senses, c1_adjectives, c1_collocations; new chunk topics: storytelling, interview, trends, declining, summarising (listed in `GT.CHUNK_GROUPS`, `js/core.js`). De–en links: last block of `data/links/cross.js`. Same sources and rules as the second batch.

A fourth batch the same day (SW v250) evens out the thin sections: about 1,220 German and 1,230 English cards. Files (same names in `data/en/`): `words_c1_themes_3.js` (8 new word topics: b2_sport, b2_cooking, b2_nature, b2_fashion, b2_traffic, c1_family, c1_religion, c1_war), `words_c1_more_2.js` (more cards for thin B2–C1 topics), `pro_c1_3.js`, `expressions_c1_3.js`, `chunks_c1_3.js`, `literature_3.js` (5 more quotes per topic), `grammar_c1_plus_3.js` (9 lessons per language); plus `roots_c1_3.js` (13 German families), `data/en/verbs_families_6.js` (13 verb + particle families), `passages_de_5.js` / `data/en/passages_en_5.js` (33 each: every chunk topic now has a passage, and every new word topic). New chunk topics: apologising, persuading, doubting, keep_talking, doctor (listed in `GT.CHUNK_GROUPS`, `js/core.js`). Every chunk topic now has about 25 cards. De–en links: last block of `data/links/cross.js`. Same sources and rules as the second batch.

A fifth batch the same day (SW v251) brings every B2–C1 word topic to at least 50 cards and every Professional topic to at least 45 in both languages: 542 German and 541 English cards. Files (same names in `data/en/`): `words_c1_more_3.js` (B2 topics), `words_c1_more_4.js` (C1 topics), `pro_c1_4.js`. De–en links: last block of `data/links/cross.js`. Same sources and rules as the second batch.

**Core B2–C1 words** (SW v267): 440 German and 401 English high-frequency words that had no card, in nine new B2 topics per language (`b2_core_*`: verbs of saying, changing and acting, abstract nouns, people, adjectives, adverbs, linking words). Files: `data/words_b2_core.js` (verbs), `_2.js` (nouns), `_3.js` (adjectives, adverbs, conjunctions, prepositions), same names in `data/en/`. They were found by checking a hand-made list of about 4,000 common words against the packs. Every card has two examples and three collocations. German B1 labels follow the Goethe B1 Wortliste. In English, 64 words already had a card: those are attached to the new topics with `GT.addMember`, and 29 of them got a second example and collocations through `GT.enrich`. De–en links: last block of `data/links/cross.js`.

**Everyday B2 topics** (SW v269): `b2_pets`, `b2_music_photo`, `b2_diy`, `b2_insurance` in German (193 new cards) and English (204), plus existing cards attached with `GT.addMember`. Files: `data/words_b2_everyday_3.js` (pets, music and photography) and `_4.js` (home repairs, insurance), same names in `data/en/`. Ids `w10-*` / `en:w10:*`; every card has two examples and three collocations. The topics are inserted before `b2_core_*`. Each has one long text at the end of `texts_de_2.js` / `texts_en_2.js` (56 per language in total). De–en links: last block of `data/links/cross.js`.

**Common B1 words** (SW v270): ordinary A2–B1 words that had no card of their own. German: 193 cards in `b1_core_nouns`, `b1_core_verbs`, `b1_core_describe`; English: 282 cards in the same three topics plus `b1_core_ideas`. Files: `data/words_b1_core.js` and `_2.js`, same names in `data/en/`. Ids `w11-*` / `en:w11:*`, level B1, two examples and three collocations each; the topics come right after `society`. Each has one long text at level B1, the first long texts below B2, at the end of `texts_de_2.js` / `texts_en_2.js` (59 German and 60 English long texts in total). Very basic words are still left out on purpose. De–en links: last block of `data/links/cross.js`.

**Job: second examples and collocations** (SW v271): every card of the Professional (Job) topics in German and English has at least two examples and two collocations. Files: `data/job_extra_1.js` … `_4.js` (1,292 cards) and the same names in `data/en/` (1,354 cards), loaded after all cards and before `practice_*.js`, through `GT.enrich`. The new example names a `sense` when it shows another meaning. If any example of an enriched card names a sense, `GT.enrich` gives the card's gloss as the sense of the ones that name none, also when only collocations are added. A new Job card needs both from the start. Phrase cards (type `chunk`) show collocations too.

**Russian core words** (SW v283): 303 A2–B1 cards in `data/ru/words_core_1.js` … `_4.js` (ids `ru-w5-*`), two examples each; new Words topics `verbs`, `city`, `nature`, `clothes` in `data/ru/config.js`. Plural-only nouns have `gender: 'pl'`. The same release proofread the stress marks of all older Russian files: about 280 wrong ones corrected, about 2,500 missing ones added in examples. The 689 older Russian Words cards got their second example in SW v284 (`data/ru/words_extra_1.js` … `_5.js`, `GT.enrich`, last in the Russian file list). `data/ru/roots_extra_1.js` … `_3.js` (SW v285) do the same for 400 Roots cards. `data/ru/chunks_extra_1.js` and `expressions_extra_1.js` (SW v286) cover 178 Chunks and 172 Expressions cards. `data/ru/job_extra_1.js` … `_4.js` (SW v289) cover 578 Job cards; every Russian card now has at least two examples. `data/ru/passages_ru_2.js` and `_3.js` (SW v290) add the first 24 long Russian texts with questions (ids `ru-lt-*`, 11 B1, 11 B2, 2 C1). `data/ru/dialogues_ru_1.js` and `_2.js` (SW v291) add 54 short dialogues with three questions each (ids `ru-sd-<tab>-<topic>`, `short: true` in the entry itself), so every Words, Job and Chunks topic now has a short passage.

**Words: second examples** (SW v273): stage 1 of giving every Words, Roots and Chunks card a second example. Done: the general topics of Words (German `people` … `society`, English `people` … `catalogue`), 666 German cards in `data/words_extra_1.js`, `_2.js` and 726 English cards in `data/en/words_extra_1.js` … `_3.js`. Same mechanism and the same `sense` rule as the Job files, but no collocations. Stage 2 (SW v274): the B2 topics of Words (`b2_*`), 748 German cards in `data/words_extra_3.js` … `_5.js` and 506 English cards in `data/en/words_extra_4.js`, `_5.js`. Stage 3 (SW v275): the C1 topics of Words (`c1_*`), 1159 German cards in `data/words_extra_6.js` … `_10.js`. English part (SW v276): 1165 cards in `data/en/words_extra_6.js` … `_10.js`. Stage 4, Roots: German part (SW v277), 951 cards in `data/roots_extra_1.js` … `_4.js`. English part (SW v278): 872 cards in `data/en/roots_extra_1.js` … `_4.js`. Stage 5, Chunks: German part (SW v279), 718 cards in `data/chunks_extra_1.js` … `_3.js`; the cloze marks only the fixed part of the phrase. English part (SW v280): 713 cards in `data/en/chunks_extra_1.js` … `_3.js`. With that every German and English card in Words, Roots and Chunks has at least two examples; Expressions followed: German part (SW v281), 437 idioms and everyday phrases in `data/expressions_extra_1.js`, `_2.js`. English part (SW v282): 479 cards in `data/en/expressions_extra_1.js`, `_2.js`. Every German and English card now has at least two examples. A new example must not contain a wrong option of a collocation gap next to its headword (`testCollocations` reports this).

**Long texts** (SW v253): 30 per language in `data/texts_de.js` and `data/en/texts_en.js`, 200–280 words each, B2–C1, with 4–5 comprehension questions; reports, opinion pieces, interviews, work situations, dialogues and stories, spread over Words, Professional and Expressions. The English ones are written from scratch, not mirrored from the German ones. Written for this project; people and places are invented or generic.

A second set (SW v268) adds 22 per language in `data/texts_de_2.js` and `data/en/texts_en_2.js`: one for each `b2_core_*` topic, using its words, and 13 for Words topics that had no long text. Same format; the right answer is the longest option in only about one question out of five.

A third set (SW v272) adds 20 per language in `data/texts_de_3.js` and `data/en/texts_en_3.js`: one for each Professional (Job) topic that had none, so every Job topic in German and English now has a long text (79 German and 80 English long texts in total). Same format. A new Job topic needs its own long text.

A fourth German set (SW v301), `data/texts_de_4.js`: 11 texts at B1, one for every B1 topic of Words, and 5 at B2 (`b2_psyche`, `b2_verbs`, `b2_concepts`, Chunks `interview` and `doctor`); 95 German long texts in total. B1 texts are just over the 190 words the test asks for. A fourth English set (SW v304), `data/en/texts_en_4.js`: 12 texts at B1 (ten B1 topics of Words, Chunks `phone` and `smalltalk`) and 6 at B2 (`b2_verbs`, `b2_adjectives`, `b2_concepts`, Chunks `storytelling`, `apologising`, `interview`); 98 English long texts in total. Before adding a text run the `collocations` part of the test: a sentence must not contain an answer that an exercise counts as wrong.

**Listen first** (SW v264): a button on every text and dialogue except model texts, hidden when the browser has no speech synthesis. Three stages in js/reading.js (`rd.stage`): `listen` (audio, text and title hidden) → `ask` (questions, still without the text or quotes from it) → `text`. A text without questions goes straight from `listen` to `text`. While the text is hidden the speakers are listed and the current one is shown next to the counter, because the questions use names the audio does not say.

**Books** (SW v292): `js/books.js`, chapters in `data/books/<id>/<n>.js`. Books: Kafka, *Die Verwandlung*, all three chapters (275 + 184 + 237 sentences, `en` and `ru`); Brüder Grimm, *Hans im Glück* (1857, 89 sentences, spelling of today, `en` and `ru`); Oscar Wilde, *The Happy Prince* (205 sentences) and *The Selfish Giant* (B1, 92 sentences), both `ru` and `de`, no `en`. A chapter is loaded when opened: it is in no pack, bundle or manifest, and the service worker keeps opened chapters in its own cache (`…books`), so books do not make the app heavier.
`GT.registerChapter('<id>', <n>, { sentences: [{ t, en, ru?, de?, para?, words?: [{ w, b, en, ru? }] }] })`: `w` is the exact form in the sentence, `b` the dictionary form ("der Umfang", the **Card** button opens the card with that headword under the word, without leaving the page), the gloss is the meaning **in this sentence**. A missing `ru` / `de` falls back to English. `parts: { t: [[start, k]…], en: […] }` cuts a longer sentence and its translation into parts of the same meaning (character offsets, first one 0; `k` pairs them, a part may have several pieces): pointing at one lights up the other. A new chapter also goes into `chapters` of its `GT.BOOKS` entry.
**Films** (SW v298, a trial): `js/film.js` plays a passage full screen: moving scenes, the text read aloud, subtitles, synthesised rain / train / music (no audio or image files). First one: *Die Verwandlung* I, sentences 1–62 (about 8 minutes). The film never stops by itself; Space or a tap pauses it and shows the sentence with its translation and hard words, Space again goes on from the word where the voice stopped (`boundary` events, else a guess; another voice takes over the same way), Space twice (within 0.4 s) starts the scene, a part of the time line, over; ← → change the sentence, T turns the translation on, Esc leaves. When the mouse moves (and on a pause) the picture steps back and the controls appear: Exit top left, a time line cut into `chapters`, voice and speed (the same settings as in Settings), volume, translation, music, small window, full screen. ↑ ↓ change the volume, M mutes, F is full screen, I the small window (`.flm.mini`): the film goes on in the corner, can be dragged (`place()` keeps it on the screen), also on other pages; its buttons: pause, back to the large player, full screen (leaving it returns to the small window), close; the keyboard belongs to the page, and the book marks the sentence being read (`onSentence`, `.bk-s.spoken`). Opening the film again or `GT.film.exit()` ends it; the page's own Listen button pauses it. The voice list has two groups: `Recorded` (our mp3 files) and `From this browser`. Preferences: `etrnl.film.v1`. `hush()` repeats `speechSynthesis.cancel()`, because some engines miss it or report the end of a sentence too early (`hasty`).
The **Films** tab (`#/films`, SW v301, `renderFilms` in `js/books.js`) lists every film of the learned language: a large picture, Watch, Continue (the place is kept in `etrnl.film.v1`, `seen`), Read the text, and one picture per scene that starts the film there. The pictures are drawn from the scenes themselves (`GT.film.still`), so a film needs no image files; `poster` in the film is the number of the shot for the large picture, a third value in `chapters` the sentence whose picture stands for that scene. Because of this the SVG of a film must be well-formed XML. The second German film (SW v305), *Hans im Glück*, is the complete tale (sentences 1–89, 114 shots, 14 scenes, class prefix `hg-`), read by Oliver Lucas (LibriVox, public domain). He follows our text except for a word here and there; `skip` in the film lists the pieces (`<sentence>.<piece>`) that are therefore not offered for dictation. Its people are all made by one function, `man(o)`: clothes, hat, mood, legs (`walk`, `ride`, `kneel` …) and the place of both hands; `cam(x, y, zoom)` turns a point of the picture into a camera; the scenes `way` and `ride` roll by, and a cue says what Hans has with him and what time of day it is. English films (SW v304): *The Happy Prince*, sentences 1–92 (83 shots, 12 scenes, class prefix `hp-`), and *The Selfish Giant*, the complete tale (83 shots, 8 scenes, prefix `sg-`; a cue changes the season of a whole scene: nothing = spring, `winter`, `autumn`; the last corner has its own, `bare`). Look at a new film in the crop of a phone too (the middle 630 of 1600): two figures far apart need a low zoom or a camera between them.
A film is `data/books/<id>/<n>.film.js` (loaded with the chapter, cached like it) plus `films: { <n>: '<label>' }` in `GT.BOOKS`. `GT.registerFilm('<id>', <n>, { to, css, chapters, cuts, scenes, shots })`: `to` last sentence (from 0); `chapters` `[[first sentence, name]…]` for the time line; `cuts` first words of pieces 2, 3 … of a long sentence (one piece = one subtitle, up to 130 characters); `scenes` layers from back to front `{ d: depth, svg | weather: 'rain' | 'train' | 'dust', scroll?: seconds, soft? }`, SVG on 1600 × 900 with everything important between x 460 and 1140 (phones); `shots` `{ s, c?, scene, cam: [[x, y, zoom, roll], to], cue?, fx?: 'shut' | 'pain' | 'bolt', sound?: { rain, train, music, tick }, hit?: 'legs' | 'heart' | 'creak' | 'thunder', lead? }`; `cue` is a word the film's own `css` reacts to. Kafka did not want the insect drawn: show only a shadow or the room.
**Dictation** (`#/dictation`, SW v302, `js/dictation.js`): a sentence is played, the learner types all of it, every differing word is shown. Sources: films with a human recording (`reader` in `GT.BOOKS`; the pieces are the subtitles) and all long texts with the browser voice; pieces of 3 to 16 words without digits. Reached from Practice, Search, a film card and a long text. The Studio mode "Dictation" (one missing word) is something else.
**Recorded voices** of a film: `python tools/film-voices.py <folder with Piper models> <book> <n>` writes `<n>.<voice>.mp3` and `<n>.voices.js` (time of every word; the film follows it exactly). The film of *Die Verwandlung* uses a human reading instead: Markus Wachenheim, LibriVox, public domain, made with `node tools/film-reading.cjs <recording.mp3> <book> <n> <voice id> "<name>"` (Windows, nothing to install: finds the time of every word in the recording and cuts out the passage; the voice for the comparison follows the language of the book). The English films *The Happy Prince* and *The Selfish Giant* are read by Phil Chenevert (LibriVox, public domain, archive.org item `thehappyprinceandothertales_1411_librivox`, files 01 and 03), voice id `chenevert` (SW v308). If the tool prints "Check sentence …" for many sentences, the reading was laid over the text in the wrong place: do not use the result. The user prefers clear human voices; no whispering. The same recording is used for Listen on a sentence of the book (`GT.film.sample`). For Piper: only CC0 models, the models stay outside the project. Each tool keeps the voices of the other, and the human reading stays first. Run the tool that made a voice again whenever the text, `cuts` or `to` change (a test checks this). About 12 MB per voice for a whole chapter I; Cloudflare allows 25 MiB per file. A recording is fetched only when a film starts; browser voices stay in the list as the second group and are used if a recording does not load.
**Which books to make** (decided by the owner on 29.12.2026): German books with Russian and English translations, English books with Russian and German translations. **No books in Russian for now** (for people who learn Russian): do not make or propose them until the owner asks for them.
Only books in the public domain in both the EU (author died 70+ years ago) and the US (published 95+ years ago); never someone else's translation: translations are written for this project.

**Second examples and collocations** (SW v254, extended in v260): `data/practice_de.js` (507 cards) and `data/en/practice_en.js` (515 cards) add a second example with another structure, tense or sense and 2–5 collocations to the most useful B2–C1 verbs, nouns and adjectives, through `GT.enrich`. An example that shows another sense carries `sense`; `GT.enrich` then gives the older examples the card's gloss as their sense, so recall and recognition ask for the right meaning. Both files load last in their pack. The collocations were compared with Wiktionary and doubtful ones with Wikipedia; DWDS and Google Books do not allow AI crawlers, so do not query them.

**Productive grammar** (SW v255): `data/grammar_practice_2.js` (145 drills, 45 lessons) and `data/en/grammar_practice_2.js` (203 drills, 59 lessons) bring every B2–C1 lesson to at least 12 drills (the audit test checks this). All new ones are `gap` or `reorder`; ids `de-g2-<lesson>-<n>` / `en-g2-<lesson>-<n>`. `accepted` lists every other correct answer or word order.

**English verb patterns** (SW v256): `data/en/gov_verbs.js` adds `gov` to the verb cards that had none (251 English cards in all). Format: the headword once, alternatives separated by ` / `, `sb` / `sth` for people and things, `+ noun`, `+ -ing`, `to + inf.`, `+ inf.` (bare), `that`; short usage notes in brackets. The "Verb government & prepositions" game compares English patterns by preposition and complement type (`govPartsEn` in `js/app.js`), so a wrong option never shares one with the answer.

**Model texts for writing** (SW v257): `data/models_de.js` and `data/en/models_en.js`, 12 per language, attached to the Chunks topics (emails, complaints, applications, an apology, a refusal, essays, a summary, charts). Page order: task, chart or source text, useful phrases, then the answer and the notes behind "Show model answer". List: `#/read/models`.

**False friends** (SW v258): 100 pairs, 39 in `data/links/compare.js` and 61 in `data/links/false_friends_2.js`. New entries write stress as U+0301, give `meaning2` and `ex2` (example for w2) themselves, and list related entries in `like: [ids]`. `ffOptions` in `js/app.js` picks the wrong options for the quiz: never from a linked entry and never a meaning that shares a word with the answer. If one word has both meanings, narrow the headword (`to have an argument`, `main character`) or drop the pair (die Angina = анги́на is not a trap).

German B2 has 112 cards across eight curated topics. Changing World of Work and Media & Digital Life have 16 cards each. Wellbeing, Environment, Economy, Society and Education have 12 each, and Career Paths has 20. The new cards cover common combinations and give Russian and English translations. The seven updated role-plays practise comparing options, weighing evidence and explaining decisions. [CEFR B2 descriptors](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4) · [Goethe B2 speaking model](https://bfu.goethe.de/b2_mod_2MX6/sprechen.php)

German B1 grammar was first written as five lessons; the Wortstellung and Perfekt lessons cover verb placement, the sentence bracket, auxiliary choice and past-tense usage in conversation and written accounts. They include Russian and English explanations and link to the existing Nebensätze lesson. [Sentence bracket](https://grammis.ids-mannheim.de/systematische-grammatik/1241) · [Auxiliary choice](https://grammis.ids-mannheim.de/progr%40mm/5316) · [Past tenses in context](https://lernplattform.goethe.de/pluginfile.php/1534641/mod_folder/content/0/DTonlineA2_K10_GR-RM_Rueckschau_EN.pdf)

Grammar is grouped by CEFR level in every pack (A2 / B1 / B2 / C1 grammar). `GT.setupGrammarLevels` (js/core.js, run by the loader) sets each grammar topic's group from `topic.level`, the page's `level`, or a ` · B2` suffix in the topic name; `config.grammarFold` folds A1/A2 into B1 for German and English. New lessons: German `data/grammar_*.js` with `level` and a topic entry in js/topics.js (explanations `{ ru, en }`); English `data/en/grammar_levels_*.js` (`{ ru, de }`); Russian `data/ru/grammar_levels_*.js` with topics in data/ru/config.js (`{ en, de }`, `+` before the stressed vowel). German grammar: B1 lessons in data/grammar_*.js (the nine core B1 lessons have 16–17 drills each; `infinitiv` = zu-infinitive + lassen + Futur I, with reflexive verbs in grammar_reflexiv.js and n-declension in grammar_ndeklination.js — drills that moved between pages kept their `g-inf-*` ids), B2 lessons in data/grammar_b2_*.js (incl. participles as adjectives, adjective/noun + preposition, past infinitive, wer/was relative clauses, Futur II, word formation that links to Roots suffixes). A drill that moves to another page keeps its id and is removed from the old page. C1: German 5 lessons (data/grammar_c1_*.js), English 5 (data/en/grammar_c1.js + inversion), Russian 6 (data/ru/grammar_c1.js + word_order). The 33 original English catalogue lessons (english/data + data/en/grammar_practice.js) are enriched by data/en/grammar_expand_1–4.js via `GT.enrichGrammar(id, {...})`, which keeps existing drill ids and the source link and must load after the German overlays.

## Open it
- **Locally:** double-click `index.html`, or serve the folder (see **Checks**).
- **Hosted:** `https://etrnl.world/recognize/` (deployed with `deploy.cmd`, see below). On the phone: Add to Home Screen (PWA).

Progress lives in the browser and per address. The **User** icon (`#/user`) offers:
- **Progress Key** — a compact text key (`RECGZ2-all-…`, js/progress-key.js) with progress, notes and bookmarks of all languages; paste it on another device to merge.
- Export / import a JSON file.

Per-card **notes** ("My note") and **bookmarks** are stored with progress and travel with the Progress Key.

**Themes** (Settings), 13: dark — Orbit (default), Holo Glass, Nordlicht, Glut, Ton Nacht, Nachtzug, OLED; light — Autobahn, Swiss, Orbit light, Honig, Beton, Lavendel. Defined in `THEMES` in js/app.js + CSS variables in css/app.css.

## Architecture
```
index.html            shell (topbar, globe popup, sidebar, bottom nav) — static script tags only
css/fonts.css         self-hosted fonts (files in fonts/, OFL texts in fonts/licenses/) — never load fonts from Google
css/app.css           the ETRNL design (void black, ice blue, 1px lines, constellation)
js/core.js            pack registry, GT.register* API, membership index, localisation helpers GT.gl / GT.lx
js/i18n.js            GT.LANGS (names, speech locales, voice heuristics) + GT.HINTS (learning hints per known language)
js/topics.js          German pack config (nav, topics, root & prefix plans) — unchanged ids
js/loader.js          GT.loadPack(lang): loads a pack's files on demand via <script> (works from file://)
js/validate.js        GT.validatePack: data checks, shown in Settings → Data
js/fsrs.js            FSRS-5 scheduler (shared)
js/store.js           progress per learned language + global settings, export/import
js/app.js             all views (language-neutral), router, language switching, themes, Practice Studio, User page
js/search.js          global Search / command palette (Ctrl+K, Cmd+K, /) across all sections, optionally all 3 packs
js/books.js           books: catalogue GT.BOOKS, reader (#/read/books/<id>[/<n>]), bookmark (etrnl.books.v1)
js/dictation.js       dictation of whole sentences (#/dictation[/film:<book>/<n> | /text:<passage id>]), place kept in etrnl.dictation.v1
js/record.js          record yourself and compare with the model (books, films, texts); the recording is never stored or sent
js/film.js            films of book passages: player, sound, weather (scenes in data/books/<id>/<n>.film.js)
tools/serve.cjs       local server: node tools/serve.cjs [port]
tools/film-voices.py  records the voices of a film with Piper
tools/film-reading.cjs  a human reading (LibriVox) as the voice of a film
js/reading.js         reading passages (#/read/<tab>/<topic>[/<passage id>]), long texts with questions (index: #/read) + hands-free audio / shadowing player (#/audio[/<scope>])
js/compare.js         Compare hubs: #/compare, #/roots/compare, #/compare/prefixes, #/false-friends, #/tenses
                      (data in data/links/compare.js, data/links/false_friends_2.js, data/links/families.js)
js/roulette.js        Root Roulette (#/roots/roulette): pick the right prefix/particle for a root; sandbox, no FSRS
js/progress-key.js    Progress Key codec (V1/V2 wire formats are permanent: keep old decoders when adding versions)
js/whichform.js       shared "Which form?" engine: route #/<route> (reference page, sidebar = jump links via ?s=<id>) and
                      #/<route>/play (game: mode tabs + separate "solo" modes, hints step by step, Show answer, All forms,
                      explanations, desktop keys 1–9/H/F/Enter); Language menu item 4 + Practice → Rules redirect come from it.
                      Each language registers GT.whichForm.define(lang, def) — contract at the top of the file.
                      GT.whichForm.check() must return [] (answers are computed, never typed by hand).
js/forms/de.js        German definition: Articles (#/articles); data in data/grammar_artikel.js (GT.ARTIKEL); modes = 4 cases +
                      separate "Ending patterns" (gender by ending, never mixed into All cases). GT.artikel.check() = alias.
js/forms/en.js        English definition: Articles a / an / the / — (#/articles); data in data/en/grammar_articles.js
                      (GT.EN_ARTICLES); modes = All + 4 topic groups + separate "a or an" (by sound); a/an computed from SOUNDS.
js/forms/ru.js        Russian definition: Endings (#/endings); data in data/ru/grammar_endings.js (GT.RU_ENDINGS); modes = 6 cases +
                      separate "Ending patterns" (он / она / оно by ending). Forms of мой/наш/этот, adjectives and singular nouns are
                      computed (classes, spelling rules, stress type a/b); GT.ruForms.noun('стол','p') for console checks.
data/links/forms_cross.js  cross-language layer for the "Which form?" sections (always loaded): contrastive notes per
                      learned × known language (shown under explanations; non-"=" notes feed each pack's Interference mode),
                      German ↔ Russian gender traps (Gender traps mode in de when I know = ru, in ru when I know = de)
                      and the #/cases page "Cases across your languages" (linked from every pack's reference page).
js/packs/en.js        adapter: the English catalogue (english/) → shared engine
data/manifest.js      GT_DATA_FILES (German, as before) + GT_PACKS (every language, in load order)
data/*.js             German pack (files at the data/ root, listed in GT_DATA_FILES)
data/i18n/*.js        overlays: de.en*.js — full English for the German pack (meanings, examples, notes, WHY?,
                      affixes, classical roots, grammar, scenarios); en.de*.js — full German for the English pack
                      (meanings, examples, notes, variations, families, affixes, classical roots, grammar, scenarios)
data/links/*.js       always-loaded curated sense-level links across packs (GT.link → "In other languages")
data/about.js         shared project philosophy in Russian, English and German
data/ru/*.js          Russian pack (written natively for the engine)
english/              the English catalogue (data/*.js + js/catalog.js, reused as-is; SOURCES.md = provenance);
                      english/index.html only forwards old links to the unified site with "I learn: English"
sw.js                 offline cache of the shell and all packs (bump the number in VERSION after changes)
de/ en/ ru/ words/ roots/ grammar/ chunks/ expressions/ literature/ practice/ vocabulary/ professional/*/
                      one index.html each: crawlable landing pages with their own og:* tags that forward to ../#/<route>.
                      Generated by tools/og-cards.cjs together with icons/og/*.png — regenerate, don't hand-edit.
tools/og-cards.cjs    builds those landing pages + preview images (node, needs Chrome). Not deployed.
tools/build-bundles.cjs  run by deploy.ps1 on the website copy only: bundles/<lang>.js (every pack file, each in its own
                      try/catch via indirect eval) + `self.GT_BUNDLES = {lang: hash}` appended to the deployed data/manifest.js.
                      js/loader.js uses a bundle only when GT_BUNDLES names it, so the source folder always loads single files
                      and a bundle can never go stale. Test: node tests/bundles.test.cjs.
tests/                node tests (see Checks). Not deployed.
```
- **Shared once:** interface, views, scheduler, storage, speech, practice logic. A language is only data + a
  small config. `GT.items`, `GT.TOPICS`, `GT.roots` … are getters on the **active pack**, so views never branch
  on language; pack differences are config flags (`features.prefixDrill`, `features.rootMapVerbs`,
  `features.goetheB1`, `nounHint`, `intro`, `NAV`, `PRO_SUBS`, `ROOT_PLAN`, `PREFIX_PLAN`).
- **Packs load lazily** (German ~141 files, English ~63, Russian ~61, incl. overlays) — only the learned language is loaded; data/links/*.js always load. On the deployed site each pack is one bundle request (see tools/build-bundles.cjs).
- **Moving cards between topics** (topic splits): `GT.moveMember(id, tab, fromTopic, toTopic)` in data/memberships.js — ids and progress stay. German `health` was split this way into `health` (Doctor, Pharmacy & Emergencies) and `body` (Body, Symptoms & Wellbeing).

## Data model (any pack)
| Field | Meaning |
|---|---|
| `t` | target-language text. Legacy German files write `de`; it is aliased to `t` on load (`targetKey: 'de'`). |
| `ru` / `en` / `de` | short meaning (gloss) in that known language — `GT.gl(obj)` picks the right one |
| `note`, `sense`, `explain`, `meaningExplanation`, grammar `explanation` … | a string in the pack's base language (`baseKnown`: `ru` for German/English, `en` for Russian), or `{ en: '…', de: '…' }`; overlays add `obj.i18n[lang][field]` — `GT.lx(obj, field)` |
| `examples: [{ t, ru/en/de, sense? }]` | `[[target]]` marks the cloze answer |
| `colloc: [{ t, ru, en\|de }]` | 2–6 typical collocations, shown under the examples; always with both translations (the validator checks) |
| `GT.registerCollocGaps({ id: [[collocIndex, 'missing word', [3 wrong]]] })` | gaps for the Collocations game (`data/colloc_de.js`, `data/en/colloc_en.js`): the word stands exactly once in that collocation; the wrong options are written by hand, none may fit, be a generic verb (machen, get …) or occur with the headword anywhere in the pack (the regression test checks the last two) |
| `GT.registerSimilar([{ id, level, words, gaps }])` | groups of similar words (`data/similar_de.js`, `data/en/similar_en.js`, German and English chosen separately): per word `t`, optional card `id`, pattern `pat`, the difference and an example `ex`; 3–4 gap sentences with exactly one right option. Group ids are permanent and gaps are only appended, because My mistakes stores their number |
| `GT.enrich({ id: { examples, colloc } })` | practice material for existing cards; examples are **appended**, never inserted, because overlays match them by position |
| `GT.registerPassages([{ … }])` | reading texts, see **Reading passages** below |
| `GT.registerQuestions({ 'tab.topic/<passage id>': [{ q, options, answer, ref }] })` | questions for passages that already exist: 42 German and 44 English short dialogues (`data/questions_de.js`, `data/en/questions_en.js`). Marks the passage `short`: it stays on the topic page with its questions folded and is listed under "Short dialogues" on `#/read`. New short dialogues can carry `questions` and `short: true` directly in `registerPassages` (Russian does) |
| `alsoIn: [['it','security']]` | extra topic membership (one card, shared progress) |
| `rootId`, `prefix`, `prefixDrill`, `core`, `transparency`, `meaningType`, `why` | see **Content rules** below |
| Russian extras | `gender: 'm'|'f'|'n'|'pl'`, `aspect: 'impf'|'pf'`, stress written with `+` before the vowel (`говор+ить`) |

**Reading passages.** `GT.registerPassages([{ id?, tab, topic, level, kind, title: { <learn>, ru, en }, sentences: [{ t, ru, en|de, speaker?, para? }], questions? }])`. A topic holds a **list** of passages
(`pack.passages['tab.topic']`), in file order; the short passage opens on the topic page, the others are linked. `id` is part of the address and permanent (`de-lt-…`, `en-lt-…`, `ru-lt-…`; without one the
position is used: `#/read/words/health/1`). `kind`: dialogue · report · opinion · interview · work · story · text. `{{surface|item-id}}` links a word to its card, `para: true` starts a new paragraph.
`questions: [{ q, options: [3+], answer: <index>, ref: <sentence index> | [indexes] }]` are in the learned language; `ref` is the sentence shown as evidence after an answer. The validator checks ids, tokens,
translations, options, answers and refs. A passage with questions counts as a long text: own page, translation hidden at first, "Listen without text". Page head: one small line above the title, one meta line below it.
A passage with `task` is a **model text for writing**: `task: { <learn>, ru, en|de }`, `phrases: [card ids]`, `notes: [{ ru, en|de }]` (how it is built), optional `source: '<passage id>'` (text to summarise) and
`figures: { title, unit?, series: [..], rows: [[label, n, …]] }` in the learned language, drawn as bars. `kind`: email · letter · complaint · application · essay · summary · chart. Ids `de-mt-…` / `en-mt-…`.

Entry ids are permanent. Progress keys are `<id>#rec` / `<id>#prod` (drills: `<id>`).

## Progress & storage
- German progress keeps its key `gt.progress.v1` (untouched format). English: `etrnl.progress.en.v1`.
  Russian: `etrnl.progress.ru.v1`. Settings (incl. the language pair): `etrnl.settings.v1`.
- The "I know" language never affects progress. "Reset progress" resets every language on this device (settings and theme stay).
- **Several tabs:** every change is saved at once; `js/store.js` takes over what another tab wrote (`storage` event) and merges
  (`mergeLangData`) if this tab saves before it noticed. The language pair stays per tab.
- **Unreadable progress** is copied to `etrnl.damaged.<lang>` before anything can overwrite it; a notice offers it as a file.
- Import & merge keeps this device's settings; the file's settings are taken only by *Replace* or when no cards exist yet.
- The old standalone English app's progress (`etrnl.english.progress.v1`, simple interval scheduler) is
  converted once into FSRS cards the first time English is opened; the legacy key is left untouched.
  Grammar `grammar:x#rec` → drill `grammar:x`, `#prod` → `grammar:x~prod`; affixes `affix:x#rec` → `affix:x`.
- Export writes all languages in one file. Import accepts that file, old ETRNL/DEUTSCH exports and old
  English exports. By default (`Import & merge`), cards are merged non-destructively (Known is never lost; fresher review by `last` / `reps` / `due` wins; `later` and `log` are merged). `Replace from file` overwrites.

## Expressions structure
Expressions = Idioms · Slang · Chunks · Everyday Phrases · Literary Phrases (sidebar: one collapsible group each, "All …" first, then categories). Sections and category names live once in `GT.EXP_SECTIONS` (js/core.js); every pack says which card goes where in `expressions_cats.js` (`GT.classifyExpressions`). Slang cards (`register: 'slang'`) are registered with their category as topic. Chunk functions are grouped by `GT.CHUNK_GROUPS`. `GT.setupExpressions` runs after a pack loads; unclassified or unknown ids show in Settings → Data.

## Practice Studio (`#/practice`, js/app.js "PRACTICE / LEARNING STUDIO")
- **A sandbox:** nothing touches FSRS Review (no rating buttons). Wrong answers come back once at the end of the same
  session and are saved in **My mistakes**.
- **My mistakes** (`#/practice/mistakes`): wrong answers from every Practice game and from the drills on grammar pages. Stored per learned language in
  `data.mistakes`, apart from the FSRS cards: `'<kind>|<id>[|<detail>]' → { ts, at, n, ok }` (the key names the question, `mistakeKey` / `mistakeQuestion` in app.js).
  Two right answers without hints on two different days remove an entry; second tries in the same session don't count. A removed entry stays as `{ at, off: true }` so another
  device can't bring it back. Limits: 200 open entries, 100 removal marks, newest kept. Merge = last change wins; files, Progress Keys and older app versions carry the field along.
  Odd one out, Match pairs and Blitz save the words that went wrong as `recognition`; Family builder saves nothing. New question kinds need a branch in `mistakeKey`, `mistakeRef` and `mistakeQuestion`.
- **Today** (`#/today`, app.js "Today"): one session of about 15 minutes from existing material: due reviews (at most 20 cards, learned language only), 5–8 new words, one text, one collocation or grammar exercise (they alternate), up to 8 mistakes.
  Steps without material are left out; any step can be skipped and put back. The plan is made on the first visit of the day per learned language and kept in `localStorage` `etrnl.today.v1` on this device: not exported, not synced, cleared by Reset.
  New words come from the first Words topic with at least 3 cards that are new and not put off with Later. Steps run on the normal pages with `?today=…`; their end screens call `todayNext(step, finished)`. Ending a step early leaves it open. No streaks, no top-bar chip.
- **Setup:** 1 Level (A1–A2 / B1 / B2 / C1–C2 from `item.level` or the topic's `level`; untagged items pass every
  level) · Questions · 2 Words from (section) + Topic · 3 What to train. URL params: `kind`, `scope`
  (`words|professional|expressions|literature|roots|root:<id>|topic:<tab>.<id>`), `level`.
- **Games:** Classic (mixed, cloze, translation, recognition, derivative) · Collocations (`collocGaps`; German and English only; C1 cards are typed with first letter and length given, the others offer four options) · Sentence builder (example tokens; grammar
  `reorder` drills too) · Family duel (cloze + siblings from the same root) · Family builder (90 s, type relatives) ·
  Match pairs · Odd one out (by root, else by topic) · Dictation (TTS + cloze) · Blitz (60 s true/false) · Gender
  (`article` der/die/das, Russian `gender`; hidden when a pack has neither) · Prefixes & suffixes · Grammar.
- **Similar words** (`#/similar`, `#/similar/<id>`, js/similar.js): the list, a page per group (difference, pattern, example, gap sentences with one try each) and the Practice kind `similar` (one gap per group, level respected). Cards that belong to a group link to it ("Easy to mix up").
- **Typed answers:** `ae/oe/ue/ss` = umlauts, `ё` = `е`, stress marks ignored (typing in Review too, which allows no typos);
  1 typo (2 in words ≥ 9 letters) = "Almost" (counted), but never in grammar drills (exact match) nor in the last two
  letters of a cloze / dictation form. The dictionary form where the sentence needs another one = "form is different" (wrong).
  Wrong German article is reported separately. `reorder` drills may list other valid orders in `accepted`. Every typed task shows what is expected
  (computed: dictionary form vs. inflected cloze surface, part of speech, two-part answers), and **Hint** opens
  meaning → dictionary form → first letters one by one. Texts live in `GT.HINTS.<know>.studio` (`h.*`, `truth`).
- **Honesty note:** the 🥠 "Crack open the truth" fold (`studio.truth`) says that real speaking practice beats tapping. Shown folded on the Practice start page only, not on the results screen.

## Parallel work by several agents (no shared-code duplication)
Each language is owned by its files; agents working on different languages never touch the same file.
- **German content:** `data/*.js` + `GT_DATA_FILES` in `data/manifest.js` (workflow unchanged).
- **English content:** `english/data/*.js` (workflow unchanged); mapping lives in `js/packs/en.js`.
- **Russian content:** `data/ru/*.js` + `GT_PACKS.ru.files`.
- **Translations for another known language:** `data/i18n/<learn>.<know>.js` with `GT.localize(lang, {...})`; a new language is listed in `GT_KNOW_FILES`, see "Add a known language".
- **Cross-language links:** `data/links/*.js` with `GT.link([{ de: [id, text], en: [id, text], ru: [id, text], note? }, ...])`.
- **Engine/UI:** `js/*.js`, `css/app.css` — one agent at a time.
Always bump `VERSION` in `sw.js` after changing files (e.g. `CACHE_PREFIX + '197'` → `'198'`; commit messages end with `(SW vNNN)`), and check Settings → Data (validation warnings).

**Website deploy:** this folder is the same as the website copy (`public/recognize` of the site repo); `sw.js` and
`manifest.webmanifest` already work in that sub-folder, so do not adapt them per host. "Push the site" means: commit
and push this repo, then run `deploy.cmd` (wrapper for the git-ignored `deploy.ps1`; target path in the git-ignored
`.env`; `deploy -DryRun` to preview). Never commit `.env`, `deploy.ps1`, `deploy.cmd`.

## Add a language (e.g. French)
1. `js/i18n.js`: add `GT.LANGS.fr` (names, speech locale, voice regexes) and, if it should be a known
   language, `GT.HINTS.fr`; add it to `KNOW_ORDER` / `LEARN_ORDER`.
2. `data/fr/config.js`: `GT.definePack('fr', { baseKnown, TOPICS, NAV, PRO_SUBS, ROOT_PLAN, PREFIX_PLAN, features, intro })`
   (copy `data/ru/config.js`).
3. Content files with `GT.register / registerRoot / registerPrefix / registerSuffix / registerClassical / registerGrammar`.
4. List them in `GT_PACKS.fr` in `data/manifest.js`; bump `sw.js`.

## Add a known language (translations only, e.g. Turkish → German)
Ready since SW v300; no such language exists yet. The texts are **not** part of the pack: `js/loader.js` loads them after it, only for readers
who chose the language, and the service worker keeps them offline for these readers only. Nobody else downloads anything.
Russian, English and German stay inside the packs, because the packs are built on them.
1. `js/i18n.js`: `GT.LANGS.tr` with `fallback: 'en'` (shown wherever a text is missing; without it German and English cards would fall back to
   Russian) and `'tr'` in `KNOW_ORDER`. **Not** in `LEARN_ORDER`: that is for languages with lessons. Add `tr` to `nameIn` / `adjIn` of the others.
2. `data/i18n/de.tr.js` (any number of files, e.g. `de.tr.notes1.js`): `GT.localize('tr', { '<id>': { gloss, examples, note … } }, { 'words.health': { scenario } })`;
   grammar pages like `de.en.grammar.js`. Hints: `GT.HINTS.tr = { … }` in the same file; missing ones are shown in English.
3. `data/manifest.js`: `GT_KNOW_FILES.de.tr = ['data/i18n/de.tr.js', …]` (paths from the site root). Nothing in `GT_PACKS`, `sw.js` or `index.html`.
4. Bump `sw.js`. The deploy makes `bundles/de.tr.js` by itself and stops if any bundle is over 20 MiB (the host allows 25).

It may grow in parts: the language menu shows how many entries are translated, `GT.validatePack` does not demand completeness from a language
with a `fallback`. Books carry their translations in the chapter files (`tr` next to `ru` / `en`), otherwise English is shown.
Not prepared: right-to-left scripts (Arabic, Persian) and scripts our fonts lack (they have Latin, Cyrillic and Greek).
Tested with a made-up language: part `know` of the audit test and `tests/bundles.test.cjs`.

## Checks
- `node tests/bundles.test.cjs` — the bundles of the deployed site; run it after changes in `js/loader.js`, `data/manifest.js` or `tools/build-bundles.cjs`.
- `node tests/audit-regression.test.cjs [part …]` — without arguments all parts run; the parts (core, studio, roulette, app, collocations, fixes, know …, see `PARTS`) are independent, so they can run in parallel processes. No dependencies; Progress Key, FSRS, store, all 3 packs, WhichForm in all 6 pairs, routes, SW manifest completeness. Run it after every change.
- `node tests/progress-key.test.cjs` — browser test, needs Playwright + Chrome (`npm i -g playwright` is enough; the test finds the global install).

Serve the workspace root with `node tools/serve.cjs` (port 8765). Open `http://localhost:8765/`. Check **Settings → Data** or inspect `GT.pack.validation`, `GT.loadErrors`, and `GT.pack.duplicates` in the console. `GT.setLanguages('learn', 'ru')` switches to Russian.

## Keyboard (desktop)
Anywhere: `Ctrl+K` / `/` search
Learn: `1` Know it · `2` Learn it · `3` Later · `P` pronounce · `Esc` end
Review: `Space` show answer · `1–4` Again / Hard / Good / Easy

## Content rules (all packs)
- **Ids are permanent** (progress is keyed by id). Never rename or regenerate them.
- **Never duplicate a headword or an id.** Grep the whole pack (roots and other topics too) before adding. If the word exists, attach the existing card with `GT.addMember(id, tab, topic)` or `alsoIn`. `GT.register` silently keeps the first item on a repeated id. `GT.addMember` works only for already-loaded ids, so German calls for cards defined later go into `data/memberships.js`.
- German: correct articles, plurals, verb forms (Präsens 3rd person · Präteritum · Perfekt with haben/sein). Examples are natural B1/B2 sentences (everyday + IT/work); the target is wrapped in `[[…]]` for cloze, separable verbs mark both parts (`[[ruhen]] Sie sich [[aus]]`).
- German B1 words come only from the Goethe-Zertifikat B1 Wortliste (the user has the PDF; ask for it). Skip A1/A2 basics. Austrian/Swiss-only entries get `region`. B2, Professional/IT and Expressions are curated.
- Root `id` in `GT.registerRoot` must match `GT.ROOT_PLAN` exactly (`'führen'` with umlaut); word ids stay ASCII (`r-fuehren-*`). Show 6–8 high-frequency derivatives by default (`core: true`), the rest behind "Show all".
- Russian: `+` before the stressed vowel in `t` and examples, never before `ё`. Double-check stress.
- `ru_link` only if well established (`loan_in_russian`, `internationalism`, `shared_ancient_root`, `false_friend`), else `null`.
- **WHY?** `why: { confidence: 'high'|'medium', text, source, evidence, root? }`. Only DWDS/Pfeifer, Wiktionary, Duden, OED, Vasmer-level facts; omit if unsure. Keep morphology, etymology and modern transparency separate; label memory aids «Мнемоника (не этимология)». Split `parts` at real morpheme boundaries (`Sprech- + Stunde`), not syllables.
- **Badges:** `meaningType: 'polysemous'|'figurative'|'colloquial'` is curated, never generated, and requires `meaningExplanation` + 2–3 `meaningExamples` (else the validator warns). Polysemous ≠ figurative. `transparency: 'transparent'|'figurative'|'opaque'` on derived words; `opaque` shows «СМЫСЛ УШЁЛ»; it does not by itself add a figurative badge.
- Polysemous verbs: one example per sense with `sense: '…'`, so cloze/recall asks the intended meaning.
- Prefix meaning indices for `prefixDrill.meaning` are the order of `meanings` in `data/prefixes.js`.
- Speech: keep `pickVoice()` and its `/natural|online|google|premium|enhanced/i` heuristic so cloud voices win.

## Working environment (Windows)
- Setting up on a new computer: `CONTRIBUTING.md`. Node.js runs the site, the tests and the tools; Python is needed only for `tools/film-voices.py` (on Windows call it with `py`, plain `python` may open the Store).
- Preview server: `wortschatz` in `.claude/launch.json` (port 8765).
- Read the current `VERSION` in `sw.js` before bumping (a parallel session may have bumped it); tell the user to press Ctrl+F5.
- Git-ignored local files: `!WORTS/` (source word-list PDFs: Goethe B1 etc.), `HANDOFF_REACT_MIGRATION (postponed).md` (planned React + Vite migration — postponed, don't start it unless asked).
- Future plan (committed): `HANDOFF_SPANISH (future).md` — Spanish paired with English only, in two branches: English → Spanish (new pack from A1, es-ES base) and Spanish → English (Spanish overlay for the English pack). Don't start it unless asked.
- Browser checks: unregister the SW and clear caches, `fetch(file, {cache: 'reload'})` changed data files, reload, then run `GT.validatePack(GT.packs[l])` for every pack and `await GT.validateLinks()` — both should be empty.
