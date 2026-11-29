# План: испанский — две ветки EN → ES и ES → EN (с A1)

Статус: **план на будущее, работа не начата.** Перед каждой сессией читать этот файл и `README (for AI).md`.
В конце каждой сессии дописывать раздел **Журнал** внизу.

## Решения (зафиксировано 2026-11-29)

1. **Испанский работает только в паре с английским — две ветки:**
   - **EN → ES** (I know English · I learn Spanish) — новый испанский пак.
   - **ES → EN** (I know Spanish · I learn English) — существующий английский пак + испанский оверлей.
   Пары `es ↔ ru` и `es ↔ de` не делаем. Причина: основные связи (латинская лексика, когнаты, ложные друзья) идут через английский; с русским и немецким их мало, а лишние пары умножают контент.
2. **Правило пар.** Испанский в «I learn» → «I know» только English. Испанский в «I know» → «I learn» только English. Немецкий и русский паки на испанский не переводятся.
   - Формат испанского пака оставляем открытым: глосс `en` обязателен, `ru` / `de` — необязательные поля на будущее. Если когда-то захотим RU → ES, это будет «дописать глоссы», а не переделка.
3. **Уровни с A1** (в отличие от немецкого, где A1/A2 пропущены): A1 · A2 · B1 · B2, C1 позже — по одной стартовой странице, как в других паках.
4. **Вариант языка:** базовый — испанский Испании (`es-ES`, голос es-ES, `vosotros` в спряжениях). Латиноамериканские варианты — только через поле `region: 'latam'` и заметки (`ordenador / computadora`, `vosotros / ustedes`, `coger`). Решено владельцем 2026-11-29.

## Что уже готово в движке

Язык = данные + небольшой конфиг (`GT.definePack`), паки грузятся лениво, SW кэширует всё из `GT_PACKS` автоматически, ссылки между языками в `data/links/*.js` позволяют пропускать языки в строке (новые столбцы `es` можно добавлять постепенно).

## Этап 0 — движок (≈1 сессия)

Места, где сейчас зашиты три языка или нужна поддержка `es`:

| Файл | Что сделать |
|---|---|
| `js/i18n.js` | `GT.LANGS.es` (name `Spanish`, native `Español`, short `ES`, brand `ESPAÑOL`, speech `es-ES`, voice regex, `testPhrase`, `nameIn { en, ru, de }`, `adjIn { en, ru, de, es }`). Добавить и в `LEARN_ORDER`, и в `KNOW_ORDER`. Во всех `nameIn` / `adjIn` других языков добавить `es` (`English` → `inglés`). Новая таблица допустимых пар, например `GT.PAIRS_ONLY = { es: ['en'] }` — испанский сочетается только с английским в обе стороны. |
| `js/app.js` `setLanguages` / `langOptions` / `start()` | Правило пар: при learn = es «I know» принудительно = en; при know = es «I learn» принудительно = en. В выпадающих списках недопустимые варианты не показывать (или показывать disabled с пометкой «Spanish pairs with English only»). Если человек на паре с es выбирает недопустимый второй язык — переключить второй язык автоматически и показать toast, без пустых глоссов. Старт с сохранёнными настройками тоже проверяет правило. |
| `js/i18n.js` `GT.HINTS.es` | Все подсказки и тексты Practice Studio на испанском (по образцу `GT.HINTS.de`, ~90 строк): `pickMeaning`, `restoreWord`, `register.*`, `studio.*`, `h.*`, `truth`. Интерфейс (кнопки, вкладки) остаётся английским — правило проекта. |
| `data/about.js` | `GT.ABOUT.es` — статья Before You Start на испанском; кнопка `Español` на стартовой странице (показывать только при learn = en или всегда — решить; переключает know). |
| `js/app.js:2112` `langSummaryHTML` | `['de','en','ru']` → `GT.LEARN_ORDER`. Пройтись grep'ом по `'de', 'en', 'ru'` во всех `js/*.js`. |
| `js/compare.js:87, :188` | Брать языки из `GT.LEARN_ORDER`; в хабах при learn = es показывать пару EN ↔ ES, строки без `es` скрывать или показывать приглушённо. |
| `js/store.js` `KEYS` | `es: 'etrnl.progress.es.v1'`. Экспорт/импорт, Progress Key (V2 = все языки) и Google Drive должны подхватить `es` — проверить, что нигде нет фиксированного списка. |
| Проверка ответов (Practice Studio, Review с вводом) | Нормализация испанского: пропущенный акцент (`a` вместо `á`) и `n` вместо `ñ` → «Almost, mind the accent» (засчитывается, как опечатка); `¿ ¡` и пунктуация игнорируются. Перевёрнутые знаки не требовать при вводе. |
| `GT.setupGrammarLevels` / config | Для es без `grammarFold`: группы A1 / A2 / B1 / B2 (C1 позже). |
| `data/manifest.js` | `GT_PACKS.es = { dir: 'data/es/', files: ['config.js', …] }`. |
| `data/es/config.js` | `GT.definePack('es', { baseKnown: 'en', knowOnly: ['en'], levelName: 'A1–B2', nounHint: 'noun · note the gender', features: { rootMapVerbs: true, prefixDrill: true, rootRoulette: true, goetheB1: false, ruLink: false }, TOPICS, NAV, PRO_SUBS, ROOT_PLAN, PREFIX_PLAN, intro })` — копия `data/ru/config.js` как образец. |
| `tests/audit-regression.test.cjs` | Пак `es` в проверках паков и SW-манифеста; WhichForm и False Friends — 6 старых пар + en → es и es → en (тесты сейчас перебирают «6 пар» из трёх языков). Тест правила пар: learn = es никогда не даёт know ≠ en, know = es никогда не даёт learn ≠ en. |
| `tools/og-cards.cjs` | Секция `es/` (лендинг + `icons/og/es.png`), прогнать скрипт. |
| `sw.js` | Поднять `VERSION`. |

Готово, когда: пустой пак `es` с одной темой открывается; пара ES → EN открывает английский пак с испанскими подсказками (глоссы пока с пометкой фолбэка); обе пары переключаются туда-обратно без потери сессий; недопустимые пары выбрать нельзя; тесты зелёные.

## Ветка ES → EN — испанский оверлей для английского пака

Английский пак уже существует и уже переведён на немецкий через оверлеи `data/i18n/en.de*.js` (~380 КБ: глоссы, примеры, заметки, грамматика, сценарии). Испанская ветка — то же самое в файлах `data/i18n/en.es*.js` через `GT.localize('es', { '<id>': { gloss, note?, examples? } })`, плюс поля `{ ru, de }` внутри `data/en/*.js`, где они заданы инлайном (их тоже дополнить `es` или вынести в оверлей — решить по месту). Объём сопоставим с немецким оверлеем: **≈3–5 сессий**, делается слоями, и каждый слой уже полезен:

1. **Глоссы всех карточек** (Words, Professional, Chunks, Expressions, Roots) — цель 100% покрытия в попапе пары. Без этого ветку не показывать пользователям (или показывать с пометкой beta).
2. **Переводы примеров** (`examples[i].es`) — нужны для cloze, Review и Practice.
3. **Грамматика** (explanations, drills, `grammar_expand_*`), сценарии role-play, заметки Which form? (`forms_cross.js`: контраст ES → EN — например, *the* без рода, артикль с профессиями, `a/an`).
4. **Заметки, WHY?, корни, аффиксы, Reading passages** — последними.

Отдельный бонус ветки: ложные друзья и модели когнатов из Этапа 2 работают в обе стороны — один набор данных служит обеим веткам.

Порядок веток: сначала Этап 0 (оба направления в движке), затем EN → ES Этап 1 и ES → EN слой 1 можно чередовать по сессиям — они в разных файлах и не мешают друг другу.

## Модель данных испанского пака

- `t` — испанский текст (с ударениями по орфографии, без доп. разметки — в испанском ударение пишется само).
- `en` — короткий глосс (обязателен). `ru`, `de` — не заполняем на этапах 1–3.
- `note`, `sense`, `explain`, `meaningExplanation`, грамматические `explanation` — строки на английском (`baseKnown: 'en'`).
- `gender: 'm' | 'f'` у существительных (+ `'mf'` для `el/la estudiante`, `pl` для pluralia tantum). Артикль не храним — вычисляется (`el agua` — исключение, отметить `articleEl: true`).
- `forms` у глаголов: `{ pres1, pret1, part }` (yo-форма настоящего, yo-форма претерита, причастие) — неправильные формы видны сразу.
- `level: 'A1' | 'A2' | 'B1' | 'B2'`.
- `region: 'latam' | 'es'` — только для вариантных слов.
- Примеры: `examples: [{ t, en, sense? }]`, `[[…]]` для cloze.
- Id постоянные: `es-w-*` (слова), `es-pro-*`, `es-ch-*` (chunks), `es-ex-*` (выражения), `es-r-*` (корни), `es-g-*` (грамматика).
- Перед добавлением — grep по всему паку на дубли заголовков/id; существующую карточку подключать через `alsoIn` / `GT.addMember`.

## Этап 1 — A1–A2 ядро (≈2–3 сессии)

**Слова A1–A2** по темам (≈16 карточек на тему, как в других паках): Basics (числа, время, дни, цвета — то, что в немецком пропущено), People & Family, Home, Food & Shopping, Daily Routine, Travel & Transport, Health, Work, Leisure, Town & Directions. Каждая тема со сценарием role-play на английском.

**Грамматика A1** (по 12–16 упражнений на страницу): артикли и род · множественное число · ser / estar (базово) · hay / estar · настоящее время правильных глаголов (-ar/-er/-ir) · частые неправильные (ser, ir, tener, hacer, poder, querer) · gustar-конструкция · местоимения-дополнения (базово) · вопросы.
**Грамматика A2:** pretérito perfecto · pretérito indefinido (правильные + частые неправильные) · imperfecto · ir a + инфинитив · возвратные глаголы · por / para (базово) · сравнение.

**«Which form?» — `js/forms/es.js`, маршрут `#/articles`:** el / la / los / las / un / una / unos / unas + режим «Gender by ending» (-o/-a, -ción/-dad/-tud → f, -ma греческие → m, исключения `la mano`, `el día`, `el agua`). Ответы вычисляются, `GT.whichForm.check()` → `[]`. Контрастные заметки EN → ES в `data/links/forms_cross.js` (в английском нет рода → главная ловушка).

**Источник слов A1–B2** (аналог Goethe Wortliste): Instituto Cervantes, *Plan Curricular* — инвентари «Nociones específicas» и «Gramática» по уровням A1–B2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/ — перед стартом проверить, что ссылка жива, и отмечать в комментариях файла, из какого раздела взят список.

## Этап 2 — связи EN ↔ ES (≈1–2 сессии) — главная фишка

- **Корни (Roots)** по модели проекта: базовый глагол в центре, приставочные глаголы вокруг, существительные — чипы; без заголовков-морфем и без повторов заголовков. Первые семьи: `tener` (contener, mantener, obtener, retener, sostener), `poner` (componer, disponer, exponer, proponer, suponer), `venir` (convenir, intervenir, prevenir), `hacer` (deshacer, rehacer, satisfacer), `-ducir` под глаголом `conducir` (producir, reducir, traducir, introducir), `traer` (atraer, contraer, distraer), `volver` (devolver, envolver, resolver), `ver` (prever, revisar), `mover` (conmover, promover, remover), `cubrir` (descubrir, recubrir). Каждый раз показывать английского «родственника»: *contain, maintain, obtain, retain, sustain*.
- **Приставки** (`PREFIX_PLAN`, `data/es/prefixes.js`): des-, re-, pre-, sub-, con-/com-, ex-, in-/im-, inter-, sobre-, ante- — с параллелями в английском (`PREFIX_MATRIX` в `data/links/compare.js`, столбец `es`).
- **Когнатные модели** (новый маленький раздел в Compare или Roots): -tion → -ción, -ty → -dad, -ly → -mente, -ous → -oso, -ble → -ble, -ist → -ista, -ize → -izar, s+согласный → es- (*state → estado, special → especial*). Это сразу даёт ученику сотни слов.
- **Ложные друзья EN ↔ ES** (`GT.FALSE_FRIENDS`, столбец `es`): embarazada, actual, éxito, librería, carpeta, constipado, sensible, realizar, asistir, molestar, recordar, soportar … Тренажёр False Friends — только пара en/es.
- **Ссылки на уровне смыслов** (`data/links/cross.js`): `GT.link` с `en` + `es` для общих слов; `de`/`ru` добавлять только когда связь реально интересна (например, общий латинский корень с немецким *Konstruktion*).
- **Root Roulette** для es (фича уже есть, `features.rootRoulette`).

## Этап 3 — B1 (≈2–3 сессии)

Слова B1 по тем же темам + новые (Media, Environment, Society, Work deeper). Грамматика B1: presente de subjuntivo (желание, сомнение, эмоции, после `para que`, `cuando` + будущее) · imperativo (tú/usted, отрицательный) · contraste indefinido / imperfecto · pluscuamperfecto · futuro / condicional · относительные (que, quien, donde, lo que) · se impersonal / pasiva refleja. Chunks и Expressions (Idioms · Slang · Everyday · Chunks · Literary, ≥4 категорий в каждой, сворачиваемые группы, как во всех паках). Reading passages по темам (`passages_es.js`) — их подхватит Audio/shadowing.

## Этап 4 — B2 и Professional (позже)

B2-лексика, imperfecto de subjuntivo, si-предложения всех типов, пассив, рассказ/перевод речи. Professional/IT — только самое ходовое; полный паритет с немецким не цель. C1 — одна стартовая страница.

## Что НЕ делаем

- Пары испанского с русским или немецким (в обе стороны); переводы немецкого и русского паков на испанский.
- Глоссы ru/de в испанском паке (на этапах 1–3).
- Перевод интерфейса на испанский (интерфейс всегда английский).
- Переименование внутренних ключей `etrnl.*` / `gt.*`.
- Миграцию на React (отложена, см. `HANDOFF_REACT_MIGRATION (postponed).md`).

## Проверки после каждой сессии

1. `node tests/audit-regression.test.cjs` — зелёный.
2. Settings → Data: нет предупреждений для `es`; `GT.validatePack(GT.packs.es)` и `await GT.validateLinks()` пустые.
3. Пара EN → ES: Learn, Review, Practice Studio (включая ввод с/без акцентов), Which form?, Roots, Compare.
4. Пара ES → EN: покрытие глоссов в попапе пары, подсказки Practice на испанском, Before You Start на испанском.
5. Переключение между всеми парами не ломает «I know» и сессии; недопустимые пары с es выбрать нельзя.
6. `VERSION` в `sw.js` поднят, в коммите `(SW vNNN)`.

## Журнал

_(пусто — первая сессия начинает с Этапа 0)_
