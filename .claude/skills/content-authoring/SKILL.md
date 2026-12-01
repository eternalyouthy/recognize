---
name: content-authoring
description: Rules and file map for adding or editing RECGZ learning content (words, roots, grammar lessons, drills, expressions, chunks, overlays, cross-language links) in the German, English or Russian packs. Use before writing any data/*.js, english/data/*.js, data/ru/*.js, data/i18n/*.js or data/links/*.js content.
user-invocable: false
---

# Authoring RECGZ content

Source of truth: `README (for AI).md` → "Data model", "Content rules", "Parallel work". This is the working checklist.

## Where things go
| What | German | English | Russian |
|---|---|---|---|
| Content | `data/*.js` + list in `GT_DATA_FILES` (`data/manifest.js`) | `english/data/*.js` (mapped by `js/packs/en.js`), newer files `data/en/*.js` | `data/ru/*.js` + `GT_PACKS.ru.files` |
| Pack config / nav | `js/topics.js` | `js/packs/en.js` | `data/ru/config.js` |
| Grammar lessons | `data/grammar_*.js` (B1), `grammar_b2_*`, `grammar_c1_*` + topic in `js/topics.js`; explanations `{ ru, en }` | `data/en/grammar_levels_*.js`, `grammar_c1.js`; `{ ru, de }`; old lessons enriched by `GT.enrichGrammar` in `grammar_expand_*.js` | `data/ru/grammar_levels_*.js`, `grammar_c1.js`; `{ en, de }` |
| Expressions categories | `expressions_cats.js` per pack (`GT.classifyExpressions`) | same | same |
| Translations for another known language | `data/i18n/<learn>.<know>*.js` via `GT.localize(lang, {...})` |||
| Cross-language links | `data/links/*.js` via `GT.link([...])`; new file → `GT_LINK_FILES` **and** `<script>` in `index.html` |||

## Entry shape
`{ id, t, ru, en|de, pos, level, examples: [{ t, ru, en, sense? }], ... }` — `[[…]]` marks the cloze target
(separable verbs mark both parts: `[[ruhen]] Sie sich [[aus]]`). Legacy German files use `de` for the target (aliased).
Notes/explanations: string in the pack's `baseKnown` (`ru` for de/en, `en` for ru) or `{ en, de }`.

## Must-haves
- **Before adding:** grep the whole pack (roots, other topics) for the headword and the id. Existing word →
  `GT.addMember(id, tab, topic)` / `alsoIn` (German, cards defined later → `data/memberships.js`).
- **Ids:** permanent, ASCII (`r-fuehren-*`); root `id` in `GT.registerRoot` matches `GT.ROOT_PLAN` exactly (umlauts allowed there).
- **Every vocabulary entry and main example** has glosses/translations in both known languages of that pack.
- **German:** article for nouns, plural, verb `forms` (Präsens 3sg · Präteritum · Perfekt with haben/sein).
  B1 words only from the Goethe B1 Wortliste (ask the user for the PDF in `!WORTS/`); A1/A2 basics skipped.
- **Russian:** `gender` for nouns, `aspect` for verbs, stress `+` before the stressed vowel in `t` **and** examples
  (never before `ё`) — check word by word.
- **Levels:** grammar topics carry `level` (B1/B2/C1; ru A2–C1). Practice uses `item.level` or the topic's.
- **Roots model:** families = base verb + prefixed/particle verbs (en: verb + particle `pv-*`; ru: titled by verbs,
  morpheme as `sub`, aspect `pair`). No bare-morpheme titles, no repeated headwords. 6–8 `core: true` derivatives.
- **Expressions order:** Idioms · Slang · Everyday Phrases · Chunks · Literary; every card goes into a category, ≥4 per section.
- **WHY?/etymology:** only DWDS/Pfeifer, Wiktionary, Duden, OED, Vasmer-level facts; omit if unsure;
  mnemonics labelled «Мнемоника (не этимология)». `meaningType` badges are curated and need
  `meaningExplanation` + 2–3 `meaningExamples`. Polysemous verbs: one example per sense with `sense`.
- A drill moved to another page keeps its id and is removed from the old page.

## After writing
1. `node tests/audit-regression.test.cjs`.
2. Browser (`wortschatz`, port 8765): `GT.validatePack(GT.packs[l])` per pack and `await GT.validateLinks()` → empty;
   check Settings → Data, `GT.pack.duplicates`, `GT.loadErrors`.
3. For larger batches, run the `content-reviewer` agent on the changed files.
4. Bump `VERSION` in `sw.js`.
