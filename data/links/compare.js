/* Cross-language Compare data (always loaded; see js/compare.js):
 *   GT.ROOT_COMPARE   — parallel verb families across DE / EN / RU
 *   GT.PREFIX_MATRIX  — directional prefix/particle correspondences (aus- / out / вы-, …)
 *   GT.FALSE_FRIENDS  — curated DE <-> EN <-> RU false friends (reference + Trainer pool)
 *   GT.TENSE_COMPARE  — contrastive tense & aspect guide across DE / EN / RU
 *   GT.GRAMMAR_LINKS  — cross-language equivalents between grammar lessons */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});

  GT.ROOT_COMPARE = [
    {
      id: 'take',
      title: { ru: 'Взять / брать · nehmen ↔ take ↔ брать', en: 'To take · nehmen ↔ take ↔ брать', de: 'Nehmen · nehmen ↔ take ↔ брать' },
      roots: { de: 'nehmen', en: 'vf-take', ru: 'бр' },
      note: {
        ru: 'Базовый образ «взять» во всех трёх языках даёт похожие переносные смыслы: взять на себя (übernehmen / take over), убрать (abnehmen / take off), забрать (mitnehmen / забирать).',
        en: 'The core idea “to take” produces striking parallel extensions across all three languages: take over / übernehmen, take in / aufnehmen, take with / забирать.',
        de: 'Die Grundidee „nehmen“ erzeugt in allen drei Sprachen parallele Übertragungen: übernehmen / take over, aufnehmen / take in, mitnehmen / забирать.'
      },
      rows: [
        { de: ['r-nehmen-nehmen', 'nehmen'], en: ['en:vf:take', 'take'], ru: ['ru-r-br-brat', 'бр+ать'], gloss: { ru: 'брать', en: 'to take', de: 'nehmen' } },
        { de: ['r-nehmen-aufnehmen', 'aufnehmen'], en: ['en:vf:take-in', 'take in'], gloss: { ru: 'принимать, впускать', en: 'to take in, admit', de: 'aufnehmen, annehmen' } },
        { de: ['r-nehmen-uebernehmen', 'übernehmen'], en: ['en:vf:take-over', 'take over'], ru: ['ru-r-br-vybirat', 'выбир+ать'], gloss: { ru: 'перенимать / выбирать', en: 'to take over / pick out', de: 'übernehmen / auswählen' } },
        { de: ['r-nehmen-mitnehmen', 'mitnehmen'], ru: ['ru-r-br-zabirat', 'забир+ать'], gloss: { ru: 'брать с собой, забирать', en: 'to take along, pick up', de: 'mitnehmen' } }
      ]
    },
    {
      id: 'give',
      title: { ru: 'Давать · geben ↔ give ↔ давать', en: 'To give · geben ↔ give ↔ давать', de: 'Geben · geben ↔ give ↔ давать' },
      roots: { de: 'geben', en: 'vf-give', ru: 'да' },
      note: {
        ru: 'Славянский корень да- родствен латинскому dare. Обратите внимание на полную кальку: aufgeben = give up («сдаться / бросить»).',
        en: 'Russian да- shares an ancient Indo-European root with Latin dare. Notice the exact parallel aufgeben = give up (“to quit”).',
        de: 'Die Wurzel да- ist urverwandt mit lat. dare. Beachte die genaue Parallele aufgeben = give up.'
      },
      rows: [
        { de: ['r-geben-geben', 'geben'], en: ['en:vf:give', 'give'], ru: ['ru-r-da-davat', 'дав+ать'], gloss: { ru: 'давать', en: 'to give', de: 'geben' } },
        { de: ['r-geben-aufgeben', 'aufgeben'], en: ['en:vf:give-up', 'give up'], ru: ['ru-r-da-sdavat', 'сдав+ать'], gloss: { ru: 'сдаваться, бросать', en: 'to give up', de: 'aufgeben' } },
        { de: ['r-geben-weitergeben', 'weitergeben'], ru: ['ru-r-da-peredavat', 'передав+ать'], gloss: { ru: 'передавать дальше', en: 'to pass on', de: 'weitergeben' } },
        { en: ['en:vf:give-back', 'give back'], ru: ['ru-r-da-otdavat', 'отдав+ать'], gloss: { ru: 'отдавать назад', en: 'to give back', de: 'zurückgeben' } }
      ]
    },
    {
      id: 'put',
      title: { ru: 'Положение в пространстве · legen / stellen ↔ put ↔ класть / ставить', en: 'Placement · legen / stellen ↔ put ↔ класть / ставить', de: 'Legen & stellen ↔ put ↔ класть / ставить' },
      roots: { de: 'stellen', en: 'vf-put', ru: 'став' },
      note: {
        ru: 'Немецкий и русский строго различают горизонталь (legen / класть) и вертикаль (stellen / ставить). Английский объединяет оба в put.',
        en: 'German and Russian strictly distinguish flat placement (legen / класть) from upright placement (stellen / ставить), whereas English uses put for both.',
        de: 'Deutsch und Russisch trennen waagerecht (legen / класть) und senkrecht (stellen / ставить); Englisch nutzt put für beides.'
      },
      rows: [
        { de: ['r-legen-legen', 'legen'], en: ['en:vf:put', 'put'], ru: ['ru-r-lozh-klast', 'кл+асть'], gloss: { ru: 'класть (лёжа)', en: 'to lay flat', de: 'legen' } },
        { de: ['r-stellen-stellen', 'stellen'], en: ['en:vf:put', 'put'], ru: ['ru-r-stav-stavit', 'ст+авить'], gloss: { ru: 'ставить (стоя)', en: 'to place upright', de: 'stellen' } },
        { de: ['r-stellen-vorstellen', 'vorstellen'], ru: ['ru-r-stav-predstavlyat', 'представл+ять'], gloss: { ru: 'представлять (точная калька)', en: 'to introduce / imagine', de: 'vorstellen' } },
        { de: ['r-stellen-ausstellen', 'ausstellen'], ru: ['ru-r-stav-vystavlyat', 'выставл+ять'], gloss: { ru: 'выставлять (aus- = вы-)', en: 'to exhibit, issue', de: 'ausstellen' } }
      ]
    },
    {
      id: 'go',
      title: { ru: 'Движение · gehen / fahren ↔ go / come ↔ ходить / ездить', en: 'Motion · gehen / fahren ↔ go / come ↔ ходить / ездить', de: 'Bewegung · gehen / fahren ↔ go / come ↔ ходить / ездить' },
      roots: { de: 'gehen', en: 'vf-go', ru: 'ход' },
      note: {
        ru: 'Немецкий и русский различают пешком (gehen / ходить) и на транспорте (fahren / ездить). По-английски go и come описывают оба.',
        en: 'German and Russian separate going on foot (gehen / ходить) from travelling by vehicle (fahren / ездить). English go/come covers both.',
        de: 'Deutsch und Russisch unterscheiden zu Fuß (gehen / ходить) und mit Fahrzeug (fahren / ездить); Englisch nutzt go/come für beides.'
      },
      rows: [
        { de: ['r-gehen-gehen', 'gehen'], en: ['en:vf:go', 'go'], ru: ['ru-r-hod-hodit', 'ход+ить'], gloss: { ru: 'идти/ходить пешком', en: 'to go on foot', de: 'zu Fuß gehen' } },
        { de: ['r3-fahren-base', 'fahren'], en: ['en:vf:go', 'go'], ru: ['ru-r-ezd-ezdit', '+ездить'], gloss: { ru: 'ехать на транспорте', en: 'to go by vehicle', de: 'mit Fahrzeug fahren' } },
        { de: ['r-kommen-reinkommen', 'reinkommen'], en: ['en:vf:come-in', 'come in'], ru: ['ru-r-hod-vhodit', 'вход+ить'], gloss: { ru: 'входить внутрь', en: 'to come in', de: 'hineinkommen' } },
        { de: ['r-ziehen-umziehen', 'umziehen'], en: ['en:vf3:move', 'move'], ru: ['ru-r-ezd-pereezzhat', 'переезж+ать'], gloss: { ru: 'переезжать', en: 'to move house', de: 'umziehen' } }
      ]
    },
    {
      id: 'break',
      title: { ru: 'Ломать · brechen ↔ break ↔ бить', en: 'To break · brechen ↔ break ↔ бить', de: 'Brechen · brechen ↔ break ↔ бить' },
      roots: { de: 'brechen', en: 'vf-break', ru: 'би' },
      note: {
        ru: 'Brechen и break — прямые германские родственники, и их приставки почти зеркально совпадают: ab-/off, ein-/into, aus-/out, durch-/through.',
        en: 'German brechen and English break are direct cognates, and their particle compounds mirror each other closely.',
        de: 'Brechen und break sind direkt verwandt, und ihre Partikelverben spiegeln sich erstaunlich genau.'
      },
      rows: [
        { de: ['r-brechen-brechen', 'brechen'], en: ['en:vf:break', 'break'], ru: ['ru-r-bit-bit', 'бить'], gloss: { ru: 'ломать / разбивать', en: 'to break', de: 'brechen' } },
        { de: ['r-brechen-abbrechen', 'abbrechen'], en: ['en:vf:break-off', 'break off'], gloss: { ru: 'прерывать, обламывать', en: 'to break off, abort', de: 'abbrechen' } },
        { de: ['r-brechen-einbrechen', 'einbrechen'], en: ['en:vf:break-into', 'break into'], gloss: { ru: 'вламываться', en: 'to break into', de: 'einbrechen' } },
        { de: ['r-brechen-ausbrechen', 'ausbrechen'], en: ['en:vf:break-out', 'break out'], gloss: { ru: 'вырываться, вспыхивать', en: 'to break out', de: 'ausbrechen' } }
      ]
    },
    {
      id: 'hold',
      title: { ru: 'Держать · halten ↔ hold ↔ держать', en: 'To hold · halten ↔ hold ↔ держать', de: 'Halten · halten ↔ hold ↔ держать' },
      roots: { de: 'halten', en: 'vf-hold', ru: 'держ' },
      note: {
        ru: 'Halten и hold — древние родственники; в русском «содержать» и «удерживать» также строятся вокруг корня держ-.',
        en: 'Halten and hold are cognates; Russian держ- forms matching compounds like содержать (enthalten) and удерживать.',
        de: 'Halten und hold sind urverwandt; russ. держ- bildet parallele Zusammensetzungen wie содержать (enthalten).'
      },
      rows: [
        { de: ['r-halten-halten', 'halten'], en: ['en:vf:hold', 'hold'], ru: ['ru-r27-derzh-derzhat', 'держ+ать'], gloss: { ru: 'держать', en: 'to hold', de: 'halten' } },
        { de: ['r-halten-aufhalten', 'aufhalten'], en: ['en:vf:hold-up', 'hold up'], gloss: { ru: 'задерживать', en: 'to hold up, delay', de: 'aufhalten' } },
        { de: ['r-halten-festhalten', 'festhalten'], en: ['en:vf:hold-on', 'hold on'], gloss: { ru: 'крепко держаться', en: 'to hold on tight', de: 'festhalten' } },
        { de: ['r-halten-enthalten', 'enthalten'], ru: ['ru-r27-derzh-soderzhat', 'содерж+ать'], gloss: { ru: 'содержать в себе', en: 'to contain', de: 'enthalten' } }
      ]
    },
    {
      id: 'write',
      title: { ru: 'Писать · schreiben ↔ писать (структурные кальки)', en: 'To write · schreiben ↔ писать (calques)', de: 'Schreiben · schreiben ↔ писать' },
      roots: { de: 'schreiben', ru: 'пис' },
      note: {
        ru: 'Приставки у schreiben и писать совпадают почти буквально: unter + schreiben = под + писать, be + schreiben = о + писать, um + schreiben = пере + писать.',
        en: 'German schreiben and Russian писать mirror each other morpheme for morpheme: unter+schreiben = под+писать (“sign”).',
        de: 'Die Präfixe bei schreiben und писать entsprechen sich oft wörtlich: unter+schreiben = под+писать.'
      },
      rows: [
        { de: ['r-schreiben-schreiben', 'schreiben'], ru: ['ru-r-pis-pisat', 'пис+ать'], gloss: { ru: 'писать', en: 'to write', de: 'schreiben' } },
        { de: ['r-schreiben-unterschreiben', 'unterschreiben'], ru: ['ru-r-pis-podpisyvat', 'подп+исывать'], gloss: { ru: 'подписывать (под + писать)', en: 'to sign', de: 'unterschreiben' } },
        { de: ['r-schreiben-beschreiben', 'beschreiben'], ru: ['ru-r-pis-opisyvat', 'оп+исывать'], gloss: { ru: 'описывать', en: 'to describe', de: 'beschreiben' } },
        { de: ['r-schreiben-umschreiben', 'umschreiben'], ru: ['ru-r-pis-perepisyvat', 'переп+исывать'], gloss: { ru: 'переписывать', en: 'to rewrite / paraphrase', de: 'umschreiben' } }
      ]
    },
    {
      id: 'lead',
      title: { ru: 'Вести · führen ↔ lead / bring ↔ вести', en: 'To lead · führen ↔ bring/lead ↔ вести', de: 'Führen · führen ↔ вести' },
      roots: { de: 'führen', en: 'vf-bring', ru: 'вод' },
      note: {
        ru: 'Обратите внимание на пару einführen / bring in / вводить и übersetzen / переводить — приставки движения задают одинаковый вектор.',
        en: 'Directional prefixes align tightly: einführen = bring in = вводить (“introduce”).',
        de: 'Richtungspräfixe decken sich oft: einführen = bring in = вводить.'
      },
      rows: [
        { de: ['r-fuehren-fuehren', 'führen'], ru: ['ru-r-vod-vesti', 'вест+и'], gloss: { ru: 'вести, руководить', en: 'to lead, guide', de: 'führen' } },
        { de: ['r-fuehren-einfuehren', 'einführen'], en: ['en:vf:bring-in', 'bring in'], ru: ['ru-r-vod-vvodit', 'ввод+ить'], gloss: { ru: 'вводить (правила, курс)', en: 'to introduce, bring in', de: 'einführen' } },
        { de: ['r-setzen-uebersetzen', 'übersetzen'], ru: ['ru-r-vod-perevodit', 'перевод+ить'], gloss: { ru: 'переводить (язык / деньги)', en: 'to translate / transfer', de: 'übersetzen' } }
      ]
    },
    {
      id: 'carry',
      title: { ru: 'Нести / носить · tragen ↔ carry / wear ↔ нести / носить', en: 'To carry · tragen ↔ carry ↔ нести / носить', de: 'Tragen · tragen ↔ carry ↔ нести / носить' },
      roots: { de: 'tragen', en: 'vf-carry', ru: 'нос' },
      note: {
        ru: 'И tragen, и нести/носить покрывают оба значения: «нести груз» (carry) и «носить одежду» (wear).',
        en: 'Both German tragen and Russian носить cover carrying a load (carry) and wearing clothes (wear).',
        de: 'Sowohl tragen als auch носить decken „eine Last tragen“ (carry) und „Kleidung tragen“ (wear) ab.'
      },
      rows: [
        { de: ['r-tragen-tragen', 'tragen'], en: ['en:vf:carry', 'carry'], ru: ['ru-r-nos-nesti', 'нест+и'], gloss: { ru: 'нести / носить', en: 'to carry / wear', de: 'tragen' } },
        { de: ['r-tragen-tragen', 'tragen'], ru: ['ru-r-nos-nosit', 'нос+ить'], gloss: { ru: 'носить регулярно (одежду)', en: 'to wear (regularly)', de: 'regelmäßig tragen' } },
        { de: ['r-legen-verlegen', 'verlegen'], ru: ['ru-r-nos-perenosit', 'перенос+ить'], gloss: { ru: 'переносить (встречу, срок)', en: 'to reschedule / postpone', de: 'verlegen' } }
      ]
    },
    {
      id: 'speak',
      title: { ru: 'Говорить · sprechen ↔ speak ↔ говорить', en: 'To speak · sprechen ↔ speak ↔ говорить', de: 'Sprechen · sprechen ↔ говорить' },
      roots: { de: 'sprechen', ru: 'говор' },
      note: {
        ru: 'Сравните возвратные конструкции договорённости: sich absprechen = договориться; aussprechen = выговорить (высказать вслух).',
        en: 'Compare agreement formations: sich absprechen = договариваться (“agree on”); aussprechen = выговорить (“pronounce / speak out”).',
        de: 'Vergleiche die Bildungen: sich absprechen = договариваться; aussprechen = выговорить.'
      },
      rows: [
        { de: ['r-sprechen-sprechen', 'sprechen'], ru: ['ru-r-govor-govorit', 'говор+ить'], gloss: { ru: 'говорить', en: 'to speak', de: 'sprechen' } },
        { de: ['r-sprechen-absprechen', 'absprechen'], ru: ['ru-r-govor-dogovarivatsya', 'догов+ариваться'], gloss: { ru: 'договариваться', en: 'to arrange, agree', de: 'absprechen' } },
        { de: ['r-sprechen-aussprechen', 'aussprechen'], ru: ['ru-r-govor-vygovarivat', 'выгов+аривать'], gloss: { ru: 'произносить, выговаривать', en: 'to pronounce', de: 'aussprechen' } },
        { de: ['r-sprechen-durchsprechen', 'durchsprechen'], en: ['en:vf:go-over', 'go over'], gloss: { ru: 'проговорить подробно', en: 'to go over in detail', de: 'durchsprechen' } }
      ]
    },
    {
      id: 'see',
      title: { ru: 'Смотреть / видеть · sehen ↔ look / check ↔ смотреть / видеть', en: 'To look / see · sehen ↔ look ↔ смотреть', de: 'Sehen · sehen ↔ look ↔ смотреть' },
      roots: { de: 'sehen', en: 'vf-look', ru: 'смотр' },
      note: {
        ru: 'Взгляд сквозь текст: durchsehen / look through / просмотреть — все три строятся с идеей «сквозь».',
        en: 'Looking all the way through: look through = просмотреть (“skim/check through”).',
        de: 'Durchsehen / look through / просмотреть — alle nutzen das Bild „hindurch“.'
      },
      rows: [
        { de: ['r-sehen-sehen', 'sehen'], ru: ['ru-r27-vid-videt', 'в+идеть'], gloss: { ru: 'видеть', en: 'to see', de: 'sehen' } },
        { de: ['r-sehen-ansehen', 'ansehen'], en: ['en:vf:look', 'look'], ru: ['ru-r-smotr-smotret', 'смотр+еть'], gloss: { ru: 'смотреть (на)', en: 'to look at', de: 'ansehen' } },
        { en: ['en:vf:look-through', 'look through'], ru: ['ru-r-smotr-prosmatrivat', 'просм+атривать'], gloss: { ru: 'просматривать', en: 'to look through', de: 'durchsehen' } },
        { de: ['r-schlagen-nachschlagen', 'nachschlagen'], en: ['en:vf:look-up', 'look up'], gloss: { ru: 'смотреть в словаре/справочнике', en: 'to look up', de: 'nachschlagen' } }
      ]
    },
    {
      id: 'call',
      title: { ru: 'Звать / звонить · rufen ↔ call ↔ звонить', en: 'To call · rufen ↔ call ↔ звонить', de: 'Rufen · rufen ↔ call ↔ звонить' },
      roots: { de: 'rufen', en: 'vf-call', ru: 'звон' },
      note: {
        ru: 'Обратный звонок строится одинаково во всех трёх языках: zurück + rufen = call + back = пере + звонить.',
        en: 'Returning a call matches across all three: zurückrufen = call back = перезвонить.',
        de: 'Der Rückruf funktioniert in allen drei Sprachen parallel: zurückrufen = call back = перезвонить.'
      },
      rows: [
        { de: ['r3-rufen-anrufen', 'anrufen'], en: ['en:vf:call', 'call'], ru: ['ru-r29-zvon-zvonit', 'звон+ить'], gloss: { ru: 'звонить кому-то', en: 'to call someone', de: 'anrufen' } },
        { de: ['r3-rufen-zurueckrufen', 'zurückrufen'], en: ['en:vf:call-back', 'call back'], ru: ['ru-r29-zvon-perezvonit', 'перезвон+ить'], gloss: { ru: 'перезвонить', en: 'to call back', de: 'zurückrufen' } }
      ]
    }
  ];

  GT.PREFIX_MATRIX = [
    { id: 'out', de: 'aus-', en: 'out', ru: 'вы-', vector: { ru: 'изнутри наружу', en: 'outwards, out of', de: 'von innen nach außen' },
      ex: { de: ['r-ziehen-ausziehen', 'ausziehen'], en: ['en:vf:break-out', 'break out'], ru: ['ru-r-hod-vyhod', 'в+ыход'] } },
    { id: 'in', de: 'ein- / rein-', en: 'in / into', ru: 'в-', vector: { ru: 'снаружи внутрь', en: 'inwards, into', de: 'von außen nach innen' },
      ex: { de: ['r-fuehren-einfuehren', 'einführen'], en: ['en:vf:come-in', 'come in'], ru: ['ru-r-hod-vhodit', 'вход+ить'] } },
    { id: 'over', de: 'über-', en: 'over', ru: 'пере-', vector: { ru: 'через край / заново / перенос', en: 'across, over, again', de: 'darüber hinweg, hinüber' },
      ex: { de: ['r-setzen-uebersetzen', 'übersetzen'], en: ['en:vf:take-over', 'take over'], ru: ['ru-r-vod-perevodit', 'перевод+ить'] } },
    { id: 'off', de: 'ab-', en: 'off / away', ru: 'от- / с-', vector: { ru: 'отделение, удаление, отмена', en: 'away from, detachment', de: 'weg von, Trennung' },
      ex: { de: ['r-brechen-abbrechen', 'abbrechen'], en: ['en:vf:break-off', 'break off'], ru: ['ru-r-da-otdavat', 'отдав+ать'] } },
    { id: 'on', de: 'an-', en: 'on / at', ru: 'при- / на-', vector: { ru: 'контакт, приближение, начало', en: 'attachment, approach, start', de: 'Annäherung, Kontakt, Beginn' },
      ex: { de: ['r-kommen-ankommen', 'ankommen'], en: ['en:vf:put-on', 'put on'], ru: ['ru-r-hod-prihodit', 'приход+ить'] } },
    { id: 'up', de: 'auf-', en: 'up', ru: 'вз- / рас- / от-', vector: { ru: 'вверх, открытие, завершение', en: 'upwards, opening, completion', de: 'nach oben, Öffnung, Abschluss' },
      ex: { de: ['r-stehen-aufstehen', 'aufstehen'], en: ['en:vf:give-up', 'give up'], ru: ['ru-r-da-razdavat', 'раздав+ать'] } },
    { id: 'through', de: 'durch-', en: 'through', ru: 'про-', vector: { ru: 'насквозь, от начала до конца', en: 'all the way through', de: 'hindurch, komplett' },
      ex: { de: ['r-brechen-durchbrechen', 'durchbrechen'], en: ['en:vf:look-through', 'look through'], ru: ['ru-r-smotr-prosmatrivat', 'просм+атривать'] } },
    { id: 'under', de: 'unter-', en: 'under', ru: 'под-', vector: { ru: 'снизу, внизу, поддержка', en: 'underneath, beneath', de: 'darunter, von unten' },
      ex: { de: ['r-schreiben-unterschreiben', 'unterschreiben'], en: ['en:vf:put-up-with', 'put up with'], ru: ['ru-r-pis-podpisyvat', 'подп+исывать'] } },
    { id: 'forward', de: 'vor-', en: 'forward / ahead', ru: 'пред-', vector: { ru: 'впереди, заранее', en: 'in front, beforehand', de: 'voran, im Voraus' },
      ex: { de: ['r-stellen-vorstellen', 'vorstellen'], en: ['en:vf:put', 'put forward'], ru: ['ru-r-stav-predstavlyat', 'представл+ять'] } },
    { id: 'around', de: 'um-', en: 'around / over', ru: 'об- / пере-', vector: { ru: 'вокруг, смена, перестройка', en: 'around, change, re-doing', de: 'herum, Veränderung' },
      ex: { de: ['r-ziehen-umziehen', 'umziehen'], en: ['en:vf3:move', 'move around'], ru: ['ru-r-ezd-pereezzhat', 'переезж+ать'] } },
    { id: 'mis', de: 'ver-', en: 'mis- / away', ru: 'про- / за- / ошибочно', vector: { ru: 'утрата, ошибка, доведение до конца', en: 'away, wrong, completely', de: 'weg, falsch, vollständig' },
      ex: { de: ['r-legen-verlegen', 'verlegen'], en: ['en:misuse:v:main', 'misuse'], ru: ['ru-r28-pusk-propuskat', 'пропуск+ать'] } },
    { id: 'apart', de: 'zer-', en: 'apart', ru: 'раз-', vector: { ru: 'на части, распад', en: 'into pieces, apart', de: 'auseinander, in Stücke' },
      ex: { de: ['r-fallen-zerfallen', 'zerfallen'], en: ['en:vf:fall-apart', 'fall apart'], ru: ['ru-r27-vyaz-razvyazat', 'развяз+ать'] } }
  ];

  GT.FALSE_FRIENDS = [
    { id: 'ff-bekommen', pair: ['de', 'en'], w1: 'bekommen', id1: 'r-kommen-bekommen', w2: 'become',
      meaning1: { ru: 'получать', en: 'to get, receive', de: 'erhalten, kriegen' },
      trap: { ru: 'становиться (= werden)', en: 'to turn into (= werden)', de: 'werden (nicht erhalten!)' },
      ex1: { t: 'Ich habe gestern deine E-Mail bekommen.', ru: 'Я вчера получил твоё письмо.', en: 'I received your email yesterday.', de: 'Ich habe gestern deine E-Mail bekommen.' },
      note: { ru: 'Классический ложный друг DE↔EN: bekommen = get/receive, а become = werden.', en: 'Classic DE↔EN trap: bekommen = get/receive; “become” is werden.', de: 'Klassiker DE↔EN: bekommen = get/receive; „become“ heißt werden.' } },
    { id: 'ff-aktuell', pair: ['de', 'en'], w1: 'aktuell', w2: 'actual',
      meaning1: { ru: 'актуальный, текущий сейчас', en: 'current, up-to-date', de: 'gegenwärtig, momentan' },
      trap: { ru: 'настоящий, фактический (= tatsächlich)', en: 'real, factual (= tatsächlich)', de: 'tatsächlich, wirklich' },
      ex1: { t: 'Das ist unser aktueller Zeitplan für diese Woche.', ru: 'Это наш текущий график на эту неделю.', en: 'This is our current schedule for this week.', de: 'Das ist unser aktueller Zeitplan für diese Woche.' },
      note: { ru: 'Немецкое aktuell (и русское «актуальный») = current; английское actual = «фактический».', en: 'German aktuell means “current”, whereas English actual means “real / factual”.', de: 'Deutsch aktuell = „momentan“; englisch actual = „tatsächlich“.' } },
    { id: 'ff-gift', pair: ['de', 'en'], w1: 'das Gift', w2: 'gift',
      meaning1: { ru: 'яд, отрава', en: 'poison, toxin', de: 'Giftstoff' },
      trap: { ru: 'подарок (= das Geschenk)', en: 'present (= das Geschenk)', de: 'Geschenk' },
      ex1: { t: 'Achtung, diese Pflanze enthält ein starkes Gift.', ru: 'Осторожно, это растение содержит сильный яд.', en: 'Careful, this plant contains a strong poison.', de: 'Achtung, diese Pflanze enthält ein starkes Gift.' },
      note: { ru: 'Оба от древнего «давать» (geben/give): сначала «данное (снадобье)», в немецком сузилось до «яд».', en: 'Both come from “give”, but German Gift narrowed to “poison”; a present is das Geschenk.', de: 'Beide von „geben“: im Deutschen verengt zu „Gift“, ein Präsent heißt das Geschenk.' } },
    { id: 'ff-gymnasium', pair: ['de', 'en'], w1: 'das Gymnasium', w2: 'gym',
      meaning1: { ru: 'гимназия (старшая школа перед вузом)', en: 'academic secondary school', de: 'höhere Schule bis zum Abitur' },
      trap: { ru: 'спортзал (= das Fitnessstudio / die Turnhalle)', en: 'sports hall / fitness centre', de: 'Turnhalle / Fitnessstudio' },
      ex1: { t: 'Nach der Grundschule wechselt sie aufs Gymnasium.', ru: 'После начальной школы она переходит в гимназию.', en: 'After primary school she moves to grammar school.', de: 'Nach der Grundschule wechselt sie aufs Gymnasium.' },
      note: { ru: 'Спортзал по-немецки — Turnhalle или Fitnessstudio.', en: 'A gym in German is Turnhalle or Fitnessstudio.', de: 'Ein „gym“ ist im Deutschen eine Turnhalle oder ein Fitnessstudio.' } },
    { id: 'ff-chef', pair: ['de', 'en'], w1: 'der Chef', w2: 'chef',
      meaning1: { ru: 'начальник, руководитель', en: 'boss, manager', de: 'Vorgesetzter, Leiter' },
      trap: { ru: 'шеф-повар (= der Koch / Küchenchef)', en: 'head cook (= Küchenchef)', de: 'Koch / Küchenchef' },
      ex1: { t: 'Mein Chef hat den Urlaubsantrag heute unterschrieben.', ru: 'Мой начальник сегодня подписал заявление на отпуск.', en: 'My boss signed my holiday request today.', de: 'Mein Chef hat den Urlaubsantrag heute unterschrieben.' },
      note: { ru: 'Chef в немецком и русском — любой руководитель; повар — Koch / Küchenchef.', en: 'German Chef means any boss; a cook is Koch or Küchenchef.', de: 'Chef meint jeden Vorgesetzten; der Koch heißt Koch oder Küchenchef.' } },
    { id: 'ff-eventuell', pair: ['de', 'en'], w1: 'eventuell', w2: 'eventually',
      meaning1: { ru: 'возможно, при случае', en: 'possibly, perhaps', de: 'möglicherweise, vielleicht' },
      trap: { ru: 'в конце концов (= schließlich)', en: 'in the end, finally (= schließlich)', de: 'schließlich, am Ende' },
      ex1: { t: 'Eventuell verschieben wir den Termin auf Freitag.', ru: 'Возможно, мы перенесём встречу на пятницу.', en: 'We might possibly move the appointment to Friday.', de: 'Eventuell verschieben wir den Termin auf Freitag.' },
      note: { ru: 'Eventuell = «может быть»; «в итоге» по-немецки — schließlich / letztendlich.', en: 'German eventuell means “possibly”; English eventually means “schließlich”.', de: 'Deutsch eventuell = „vielleicht“; englisch eventually = „schließlich“.' } },
    { id: 'ff-sympathie', pair: ['de', 'en'], w1: 'die Sympathie', w2: 'sympathy',
      meaning1: { ru: 'симпатия, расположение к человеку', en: 'liking, warmth, affinity', de: 'Zuneigung, Wohlwollen' },
      trap: { ru: 'сочувствие, соболезнование (= das Mitgefühl)', en: 'compassion, condolences (= Mitgefühl)', de: 'Mitgefühl, Beileid' },
      ex1: { t: 'Zwischen den beiden entstand sofort Sympathie.', ru: 'Между ними сразу возникла симпатия.', en: 'An immediate liking developed between the two of them.', de: 'Zwischen den beiden entstand sofort Sympathie.' },
      note: { ru: 'Выразить сочувствие по-немецки — Mitgefühl / Beileid (не Sympathie!).', en: 'In German, condolences are Mitgefühl / Beileid, not Sympathie.', de: 'Beileid heißt im Englischen sympathy, während dt. Sympathie „liking“ ist.' } },
    { id: 'ff-fabrik', pair: ['de', 'en'], w1: 'die Fabrik', w2: 'fabric',
      meaning1: { ru: 'фабрика, завод', en: 'factory, plant', de: 'Produktionswerk' },
      trap: { ru: 'ткань, материал (= der Stoff)', en: 'cloth, textile (= der Stoff)', de: 'Stoff, Gewebe' },
      ex1: { t: 'Die alte Fabrik wurde in Büros umgebaut.', ru: 'Старую фабрику перестроили под офисы.', en: 'The old factory was converted into offices.', de: 'Die alte Fabrik wurde in Büros umgebaut.' },
      note: { ru: 'Ткань по-немецки — der Stoff; Fabrik — завод.', en: 'Fabric in German is der Stoff; die Fabrik is a factory.', de: 'Englisch fabric = der Stoff; die Fabrik = factory.' } },
    { id: 'ff-rat', pair: ['de', 'en'], w1: 'der Rat', w2: 'rat',
      meaning1: { ru: 'совет; городской совет', en: 'advice; council', de: 'Ratschlag; Gremium' },
      trap: { ru: 'крыса (= die Ratte)', en: 'rodent (= die Ratte)', de: 'Ratte (Tier)' },
      ex1: { t: 'Danke für deinen guten Rat in dieser Sache.', ru: 'Спасибо за твой хороший совет в этом деле.', en: 'Thanks for your good advice on this matter.', de: 'Danke für deinen guten Rat in dieser Sache.' },
      note: { ru: 'Крыса пишется die Ratte (с -tte).', en: 'The animal is die Ratte; der Rat is advice or a council.', de: 'Das Tier heißt die Ratte; der Rat = advice / council.' } },
    { id: 'ff-fast', pair: ['de', 'en'], w1: 'fast', w2: 'fast',
      meaning1: { ru: 'почти', en: 'almost, nearly', de: 'beinahe' },
      trap: { ru: 'быстрый (= schnell)', en: 'quick (= schnell)', de: 'schnell' },
      ex1: { t: 'Wir sind fast fertig mit dem Bericht.', ru: 'Мы почти закончили отчёт.', en: 'We are almost finished with the report.', de: 'Wir sind fast fertig mit dem Bericht.' },
      note: { ru: 'Немецкое fast = almost; «быстро» — schnell.', en: 'German fast means “almost”; “quick” is schnell.', de: 'Deutsch fast = „almost“; englisch fast = „schnell“.' } },
    { id: 'ff-familie-ru', pair: ['de', 'ru'], w1: 'die Familie', id1: 'b1-people-familie', w2: 'фам+илия',
      meaning1: { ru: 'семья', en: 'family', de: 'Eltern und Kinder, Familie' },
      trap: { ru: 'фамилия (= der Nachname / Familienname)', en: 'surname (= der Nachname)', de: 'Nachname (фамилия!)' },
      ex1: { t: 'Meine ganze Familie lebt in Berlin.', ru: 'Вся моя семья живёт в Берлине.', en: 'My whole family lives in Berlin.', de: 'Meine ganze Familie lebt in Berlin.' },
      note: { ru: 'die Familie = семья; ваша фамилия — der Nachname / Familienname.', en: 'Russian фам+илия means “surname”, while German Familie means “family”.', de: 'Russ. фам+илия heißt „Nachname“, nicht Familie (= семь+я).' } },
    { id: 'ff-magazin-ru', pair: ['de', 'ru'], w1: 'das Magazin', w2: 'магаз+ин',
      meaning1: { ru: 'журнал (иллюстрированный); склад', en: 'magazine; storehouse', de: 'Zeitschrift; Lager' },
      trap: { ru: 'обычный магазин (= das Geschäft / der Laden)', en: 'shop (= der Laden)', de: 'Geschäft, Laden' },
      ex1: { t: 'Ich lese sonntags gern ein Wirtschaftsmagazin.', ru: 'По воскресеньям я люблю читать деловой журнал.', en: 'On Sundays I like reading a business magazine.', de: 'Ich lese sonntags gern ein Wirtschaftsmagazin.' },
      note: { ru: 'Продуктовый или обувной магазин — der Laden / das Geschäft, а Magazin — журнал.', en: 'In German Magazin is a periodical, whereas a shop is der Laden / das Geschäft.', de: 'Russ. магаз+ин = Laden/Geschäft, nicht das Magazin (= журн+ал).' } },
    { id: 'ff-akademiker-ru', pair: ['de', 'ru'], w1: 'der Akademiker', w2: 'акад+емик',
      meaning1: { ru: 'человек с высшим образованием', en: 'university graduate', de: 'Hochschulabsolvent' },
      trap: { ru: 'действительный член Академии наук', en: 'member of the Academy of Sciences', de: 'Akademiemitglied' },
      ex1: { t: 'In diesem Viertel wohnen viele junge Akademiker.', ru: 'В этом районе живёт много молодых выпускников вузов.', en: 'Many young university graduates live in this district.', de: 'In diesem Viertel wohnen viele junge Akademiker.' },
      note: { ru: 'В Германии любой выпускник университета — Akademiker.', en: 'In Germany, any university graduate is an Akademiker.', de: 'Russ. акад+емик meint nur Mitglieder der Akademie der Wissenschaften.' } },
    { id: 'ff-butterbrot-ru', pair: ['de', 'ru'], w1: 'das Butterbrot', w2: 'бутербр+од',
      meaning1: { ru: 'именно хлеб со сливочным маслом', en: 'bread and butter (plain)', de: 'Brot nur mit Butter' },
      trap: { ru: 'бутерброд с колбасой или сыром (= belegtes Brötchen)', en: 'open sandwich with toppings', de: 'belegtes Brot' },
      ex1: { t: 'Zum Frühstück esse ich manchmal nur ein Butterbrot.', ru: 'На завтрак я иногда ем просто хлеб с маслом.', en: 'For breakfast I sometimes eat just bread and butter.', de: 'Zum Frühstück esse ich manchmal nur ein Butterbrot.' },
      note: { ru: 'С сыром или ветчиной в Германии скажут Käsebrot или belegtes Brötchen.', en: 'With cheese or ham in German it is belegtes Brot / Brötchen.', de: 'Ein russ. бутербр+од mit Belag heißt auf Deutsch belegtes Brot.' } },
    { id: 'ff-termin-en', pair: ['de', 'en'], w1: 'der Termin', id1: 'b1-authorities-termin', w2: 'term',
      meaning1: { ru: 'назначенная встреча, приём, срок', en: 'appointment, scheduled date', de: 'vereinbarter Zeitpunkt' },
      trap: { ru: 'термин (= der Fachbegriff) или семестр', en: 'technical word / school term', de: 'Fachbegriff / Trimester' },
      ex1: { t: 'Ich habe morgen um zehn einen Termin beim Arzt.', ru: 'Завтра в десять у меня приём у врача.', en: 'I have an appointment at the doctor’s tomorrow at ten.', de: 'Ich habe morgen um zehn einen Termin beim Arzt.' },
      note: { ru: 'Научный термин по-немецки — der Fachbegriff.', en: 'Termin is an appointment; “term” (word) is der Fachbegriff.', de: 'Termin = appointment; engl. term (Wort) = der Fachbegriff.' } },
    { id: 'ff-sensibel-en', pair: ['de', 'en'], w1: 'sensibel', w2: 'sensible',
      meaning1: { ru: 'чувствительный, ранимый', en: 'sensitive', de: 'feinfühlig, empfindlich' },
      trap: { ru: 'разумный, здравомыслящий (= vernünftig)', en: 'reasonable, practical (= vernünftig)', de: 'vernünftig, klug' },
      ex1: { t: 'Er reagiert bei Kritik sehr sensibel.', ru: 'Он очень чувствительно реагирует на критику.', en: 'He reacts very sensitively to criticism.', de: 'Er reagiert bei Kritik sehr sensibel.' },
      note: { ru: 'Немецкое sensibel = английское sensitive; а английское sensible = немецкое vernünftig.', en: 'German sensibel = English sensitive; English sensible = German vernünftig.', de: 'Deutsch sensibel = engl. sensitive; engl. sensible = dt. vernünftig.' } },
    { id: 'ff-konsequent-en', pair: ['de', 'en'], w1: 'konsequent', w2: 'consequent',
      meaning1: { ru: 'последовательный, твёрдый в решениях', en: 'consistent, resolute', de: 'folgerichtig, beharrlich' },
      trap: { ru: 'вытекающий как следствие (= folgend)', en: 'resulting as an effect', de: 'als Folge entstehend' },
      ex1: { t: 'Wir müssen diese Regel konsequent umsetzen.', ru: 'Мы должны последовательно применять это правило.', en: 'We have to apply this rule consistently.', de: 'Wir müssen diese Regel konsequent umsetzen.' },
      note: { ru: 'В русском «консеквентный» почти не в ходу; по-английски это consistent.', en: 'German konsequent translates as “consistent”, not “consequent”.', de: 'Deutsch konsequent = engl. consistent.' } },
    { id: 'ff-genial-en', pair: ['de', 'en'], w1: 'genial', w2: 'genial',
      meaning1: { ru: 'гениальный, блестящий', en: 'brilliant, ingenious', de: 'überragend, erfinderisch' },
      trap: { ru: 'приветливый, добродушный (= herzlich)', en: 'friendly and cheerful (= herzlich)', de: 'herzlich, freundlich' },
      ex1: { t: 'Die Idee für das neue Layout ist wirklich genial!', ru: 'Идея нового макета просто гениальна!', en: 'The idea for the new layout is truly brilliant!', de: 'Die Idee für das neue Layout ist wirklich genial!' },
      note: { ru: 'Немецкое genial = «гениальный», английское genial = «радушный».', en: 'German genial means “brilliant”; English genial means “warm and friendly”.', de: 'Deutsch genial = „brilliant“; engl. genial = „herzlich“.' } },
    { id: 'ff-artist-en-ru', pair: ['ru', 'en'], w1: 'арт+ист', w2: 'artist',
      meaning1: { ru: 'актёр, певец, цирковой артист', en: 'performer, actor, stage artist', de: 'Schauspieler, Bühnenkünstler' },
      trap: { ru: 'художник (= худ+ожник)', en: 'painter, visual artist', de: 'Maler, bildender Künstler' },
      ex1: { t: 'После спектакля зрители долго аплодировали артистам.', ru: 'После спектакля зрители долго аплодировали артистам.', en: 'After the play the audience applauded the performers for a long time.', de: 'Nach der Vorstellung applaudierten die Zuschauer den Künstlern lange.' },
      note: { ru: 'В английском artist чаще «художник»; «артист сцены» — performer / actor.', en: 'Russian арт+ист means stage performer/actor; a visual artist is худ+ожник.', de: 'Russ. арт+ист meint Bühnenkünstler/Schauspieler; ein Maler heißt худ+ожник.' } },
    { id: 'ff-accurate-en-ru', pair: ['ru', 'en'], w1: 'аккур+атный', w2: 'accurate',
      meaning1: { ru: 'опрятный, бережный, педантичный', en: 'tidy, neat, careful', de: 'ordentlich, sorgfältig' },
      trap: { ru: 'точный (= т+очный)', en: 'exact, precise (= т+очный)', de: 'genau, exakt' },
      ex1: { t: 'У него всегда аккуратный почерк и чистый стол.', ru: 'У него всегда аккуратный почерк и чистый стол.', en: 'He always has neat handwriting and a tidy desk.', de: 'Er hat immer eine ordentliche Handschrift und einen sauberen Tisch.' },
      note: { ru: 'Английское accurate = «точный» (т+очный); русское аккуратный = neat / tidy.', en: 'English accurate = т+очный (“exact”), while рус. аккуратный means “neat/tidy”.', de: 'Engl. accurate = т+очный („genau“); russ. аккуратный = „ordentlich“.' } },
    { id: 'ff-intelligent-en-ru', pair: ['ru', 'en'], w1: 'интеллиг+ентный', w2: 'intelligent',
      meaning1: { ru: 'воспитанный, тактичный, образованный', en: 'refined, well-mannered, cultured', de: 'gebildet, taktvoll, kultiviert' },
      trap: { ru: 'умный, с высоким интеллектом (= +умный)', en: 'smart, clever (= +умный)', de: 'klug, intelligent' },
      ex1: { t: 'Это очень вежливый и интеллигентный собеседник.', ru: 'Это очень вежливый и интеллигентный собеседник.', en: 'He is a very polite and cultured person to talk to.', de: 'Er ist ein sehr höflicher und kultivierter Gesprächspartner.' },
      note: { ru: 'По-английски intelligent = «умный» (+умный), а «интеллигентный» — cultured / well-mannered.', en: 'English intelligent = +умный (“smart”); рус. интеллиг+ентный means cultured and tactful.', de: 'Engl. intelligent = +умный; russ. интеллиг+ентный = kultiviert, taktvoll.' } },
    { id: 'ff-prospect-en-ru', pair: ['ru', 'en'], w1: 'просп+ект', w2: 'prospect',
      meaning1: { ru: 'широкая улица; рекламный буклет', en: 'avenue; brochure', de: 'Prachtstraße; Prospekt' },
      trap: { ru: 'перспектива, вероятность (= перспект+ива)', en: 'outlook, likelihood', de: 'Aussicht, Perspektive' },
      ex1: { t: 'На Невском проспекте всегда оживлённо.', ru: 'На Невском проспекте всегда оживлённо.', en: 'It is always lively on Nevsky Avenue.', de: 'Auf dem Newski-Prospekt ist immer viel los.' },
      note: { ru: 'Перспективы работы = job prospects, а городской проспект = avenue.', en: 'A city просп+ект is an avenue; English “prospect” means outlook.', de: 'Russ. просп+ект = Prachtstraße; engl. prospect = Aussicht.' } },
    { id: 'ff-pretend-en-ru', pair: ['ru', 'en'], w1: 'претендов+ать', w2: 'pretend',
      meaning1: { ru: 'претендовать, заявлять права (на + Вин.)', en: 'to lay claim to, aspire to', de: 'Anspruch erheben auf, anstreben' },
      trap: { ru: 'притворяться (= притвор+яться)', en: 'to make believe (= притвор+яться)', de: 'vortäuschen, so tun als ob' },
      ex1: { t: 'На эту должность претендуют сразу пять кандидатов.', ru: 'На эту должность претендуют сразу пять кандидатов.', en: 'Five candidates are vying for this role at once.', de: 'Auf diese Stelle bewerben sich gleich fünf Kandidaten.' },
      note: { ru: '«Притворяться» = pretend; претендовать = apply for / lay claim to.', en: 'Russian претендов+ать = “lay claim to”; “pretend” is притвор+яться.', de: 'Russ. претендов+ать = beanspruchen; engl. pretend = vortäuschen.' } },
    { id: 'ff-data-en-ru', pair: ['ru', 'en'], w1: 'д+ата', w2: 'data',
      meaning1: { ru: 'календарное число (date)', en: 'calendar date', de: 'Kalenderdatum' },
      trap: { ru: 'данные (= д+анные)', en: 'information, facts (= д+анные)', de: 'Daten (= д+анные)' },
      ex1: { t: 'Укажите точную дату подписания договора.', ru: 'Укажите точную дату подписания договора.', en: 'State the exact date the contract was signed.', de: 'Geben Sie das genaue Datum der Vertragsunterzeichnung an.' },
      note: { ru: 'Дата = date (число); data = д+анные.', en: 'Russian д+ата = calendar “date”; English “data” is д+анные.', de: 'Russ. д+ата = Datum; engl. data = д+анные (Daten).' } },
    { id: 'ff-kompott-de-ru', pair: ['de', 'ru'], w1: 'das Kompott', w2: 'комп+от',
      meaning1: { ru: 'густое фруктовое пюре/десерт из варёных фруктов', en: 'thick stewed fruit dessert', de: 'eingekochtes Obst zum Löffeln' },
      trap: { ru: 'напиток из ягод и фруктов (= Fruchtgetränk)', en: 'sweet fruit drink', de: 'süßes Fruchtgetränk' },
      ex1: { t: 'Zum Kaiserschmarrn gibt es oft warmes Apfelkompott.', ru: 'К кайзершмаррну часто подают тёплое яблочное повидло-компот.', en: 'Kaiserschmarrn is often served with warm stewed apple compote.', de: 'Zum Kaiserschmarrn gibt es oft warmes Apfelkompott.' },
      note: { ru: 'В Германии Kompott едят ложкой (пюре из фруктов), а не пьют из стакана.', en: 'German Kompott is eaten with a spoon; Russian комп+от is a drink.', de: 'Dt. Kompott löffelt man als Dessert; russ. комп+от trinkt man.' } },
    { id: 'ff-kurort-de-ru', pair: ['de', 'ru'], w1: 'der Kurort', w2: 'кур+орт',
      meaning1: { ru: 'здравница, город с лечебными источниками (Kur)', en: 'spa town, health resort', de: 'Heilbad mit Kuranwendungen' },
      trap: { ru: 'любое место пляжного отдыха (= der Urlaubsort)', en: 'any holiday / beach resort', de: 'Ferien- oder Badeort' },
      ex1: { t: 'Baden-Baden ist ein traditionsreicher deutscher Kurort.', ru: 'Баден-Баден — знаменитый немецкий бальнеологический курорт.', en: 'Baden-Baden is a traditional German spa town.', de: 'Baden-Baden ist ein traditionsreicher deutscher Kurort.' },
      note: { ru: 'Пляжный отель в Турции — Urlaubsort / Ferienort, а не Kurort.', en: 'A beach holiday town in German is Urlaubsort; Kurort implies medical/spa treatment.', de: 'Ein Badeort am Meer ist ein Urlaubsort, kein medizinischer Kurort.' } },
    { id: 'ff-angina-de-ru', pair: ['de', 'ru'], w1: 'die Angina', w2: 'анг+ина',
      meaning1: { ru: 'в медицине чаще Angina pectoris (стенокардия); больное горло — Mandelentzündung', en: 'often angina pectoris (heart pain); tonsillitis is Mandelentzündung', de: 'oft Angina pectoris; Halsentzündung = Mandelentzündung' },
      trap: { ru: 'гнойная ангина (тонзиллит)', en: 'tonsillitis', de: 'Mandelentzündung' },
      ex1: { t: 'Bei starken Halsschmerzen vermutet der Arzt eine Mandelentzündung.', ru: 'При сильной боли в горле врач подозревает ангину (тонзиллит).', en: 'With severe sore throat the doctor suspects tonsillitis.', de: 'Bei starken Halsschmerzen vermutet der Arzt eine Mandelentzündung.' },
      note: { ru: 'На приёме у врача в Германии говорите Mandelentzündung или Halsschmerzen.', en: 'Tell a German doctor Mandelentzündung for tonsillitis; “Angina” alone can sound like heart trouble.', de: 'Beim Arzt in Deutschland sagt man Mandelentzündung.' } },
    { id: 'ff-saal-de-ru', pair: ['de', 'ru'], w1: 'der Saal', w2: 'зал',
      meaning1: { ru: 'большой зал (концертный, актовый, банкетный)', en: 'large hall (concert, assembly, banquet)', de: 'großer Veranstaltungsraum' },
      trap: { ru: 'гостиная в квартире (= das Wohnzimmer) или зал ожидания', en: 'living room in a flat (= Wohnzimmer)', de: 'Wohnzimmer' },
      ex1: { t: 'Der Konzertsaal war bis auf den letzten Platz besetzt.', ru: 'Концертный зал был заполнен до последнего места.', en: 'The concert hall was packed to capacity.', de: 'Der Konzertsaal war bis auf den letzten Platz besetzt.' },
      note: { ru: '«Зал» в квартире (гостиная) — das Wohnzimmer, спортзал — die Turnhalle.', en: 'A living room is das Wohnzimmer; der Saal is only a large hall.', de: 'Das Zimmer in der Wohnung heißt Wohnzimmer, nicht Saal.' } },
    { id: 'ff-tablett-de-ru', pair: ['de', 'ru'], w1: 'das Tablett', w2: 'табл+етка',
      meaning1: { ru: 'поднос (для еды и напитков)', en: 'serving tray', de: 'Serviertablett' },
      trap: { ru: 'лекарственная таблетка (= die Tablette)', en: 'medical pill / tablet (= die Tablette)', de: 'Medikamentenpille (= die Tablette)' },
      ex1: { t: 'Bitte stellen Sie das Tablett mit dem Geschirr dort ab.', ru: 'Пожалуйста, поставьте поднос с посудой вон туда.', en: 'Please put the tray with the dishes down over there.', de: 'Bitte stellen Sie das Tablett mit dem Geschirr dort ab.' },
      note: { ru: 'Поднос = das Tablett (ср. р.), а лекарство = die Tablette (ж. р. с -e на конце)!', en: 'German das Tablett means a serving tray; a medical pill is die Tablette (feminine).', de: 'Das Tablett dient zum Servieren; eine Pille heißt die Tablette.' } },
    { id: 'ff-student-de-en', pair: ['de', 'en'], w1: 'der Student', w2: 'student',
      meaning1: { ru: 'только студент университета/вуза', en: 'university/college student only', de: 'nur an der Hochschule' },
      trap: { ru: 'школьник (= der Schüler / die Schülerin)', en: 'school pupil (= der Schüler)', de: 'Schüler (Schule ≠ Uni)' },
      ex1: { t: 'Als Student hat sie freien Eintritt ins Museum.', ru: 'Как студентка вуза она имеет бесплатный вход в музей.', en: 'As a university student she gets free entry to the museum.', de: 'Als Studentin hat sie freien Eintritt ins Museum.' },
      note: { ru: 'Школьников в Германии называют Schüler, а не Studenten.', en: 'School pupils in German are Schüler; Student is strictly university.', de: 'Schulkinder heißen Schüler, nur an der Uni sagt man Student.' } },
    { id: 'ff-mappe-de-en', pair: ['de', 'en'], w1: 'die Mappe', w2: 'map',
      meaning1: { ru: 'папка для бумаг, портфолио', en: 'folder, portfolio', de: 'Aktendeckel, Ordner' },
      trap: { ru: 'географическая карта (= die Karte / Landkarte)', en: 'geographical map (= Landkarte)', de: 'Landkarte' },
      ex1: { t: 'Bitte legen Sie alle Unterlagen in diese Mappe.', ru: 'Пожалуйста, положите все документы в эту папку.', en: 'Please put all documents into this folder.', de: 'Bitte legen Sie alle Unterlagen in diese Mappe.' },
      note: { ru: 'Карта города — der Stadtplan, карта страны — die Landkarte.', en: 'Map in German is Karte/Landkarte; Mappe is a folder.', de: 'Engl. map = Landkarte; dt. Mappe = folder.' } },
    { id: 'ff-also-de-en', pair: ['de', 'en'], w1: 'also', w2: 'also',
      meaning1: { ru: 'итак, значит, следовательно', en: 'so, therefore, well then', de: 'folglich, nun gut' },
      trap: { ru: 'также, тоже (= auch)', en: 'too, in addition (= auch)', de: 'auch' },
      ex1: { t: 'Also, fangen wir pünktlich um neun an!', ru: 'Итак, начнём ровно в девять!', en: 'So, let us start right at nine!', de: 'Also, fangen wir pünktlich um neun an!' },
      note: { ru: 'Немецкое also = «значит / итак»; «тоже» по-немецки — auch.', en: 'German also means “so / therefore”; “also” (too) is auch.', de: 'Dt. also = „so“; engl. also = „auch“.' } },
    { id: 'ff-brave-de-en', pair: ['de', 'en'], w1: 'brav', w2: 'brave',
      meaning1: { ru: 'послушный, тихий, примерный', en: 'well-behaved, obedient', de: 'artig, folgsam' },
      trap: { ru: 'храбрый, смелый (= mutig / tapfer)', en: 'courageous (= mutig)', de: 'mutig, tapfer' },
      ex1: { t: 'Der Hund war beim Tierarzt sehr brav.', ru: 'Собака у ветеринара вела себя очень послушно.', en: 'The dog was very well-behaved at the vet.', de: 'Der Hund war beim Tierarzt sehr brav.' },
      note: { ru: '«Смелый» по-немецки — mutig.', en: '“Brave” (courageous) in German is mutig; brav means “good/obedient”.', de: 'Engl. brave = mutig; dt. brav = artig.' } },
    { id: 'ff-billion-de-en', pair: ['de', 'en'], w1: 'die Billion', w2: 'billion',
      meaning1: { ru: 'триллион (10¹²)', en: 'trillion (1,000,000,000,000)', de: 'tausend Milliarden (10¹²)' },
      trap: { ru: 'миллиард (= die Milliarde)', en: 'milliard (10⁹ = die Milliarde)', de: 'Milliarde (10⁹)' },
      ex1: { t: 'Der Staatshaushalt liegt bei über einer Billion Euro.', ru: 'Госбюджет превышает один триллион евро.', en: 'The national budget is over one trillion euros.', de: 'Der Staatshaushalt liegt bei über einer Billion Euro.' },
      note: { ru: 'В DE (и в RU) 10⁹ — миллиард (die Milliarde), а Billion = 10¹²!', en: 'English billion (10⁹) is German die Milliarde; die Billion is 10¹².', de: 'Engl. billion = die Milliarde (10⁹); dt. Billion = trillion (10¹²).' } },
    { id: 'ff-ordinar-de-en', pair: ['de', 'en'], w1: 'ordinär', w2: 'ordinary',
      meaning1: { ru: 'вульгарный, грубый, пошлый', en: 'vulgar, coarse', de: 'vulgär, derb' },
      trap: { ru: 'обычный (= gewöhnlich / normal)', en: 'normal, usual (= gewöhnlich)', de: 'gewöhnlich, normal' },
      ex1: { t: 'Sein Witz klang ziemlich ordinär.', ru: 'Его шутка прозвучала довольно пошло.', en: 'His joke sounded quite vulgar.', de: 'Sein Witz klang ziemlich ordinär.' },
      note: { ru: 'Никогда не говорите о людях/вещах ordinär в значении «обычный» — используйте normal или gewöhnlich.', en: 'Never use German ordinär to mean “ordinary”; say normal or gewöhnlich.', de: 'Dt. ordinär heißt „vulgär“; „ordinary“ = gewöhnlich.' } },
    { id: 'ff-magazine-en-ru', pair: ['ru', 'en'], w1: 'магаз+ин', w2: 'magazine',
      meaning1: { ru: 'торговая точка, лавка', en: 'shop, store', de: 'Geschäft, Laden' },
      trap: { ru: 'иллюстрированный журнал (= журн+ал)', en: 'periodical (= журн+ал)', de: 'Zeitschrift' },
      ex1: { t: 'Продуктовый магазин за углом открыт до десяти.', ru: 'Продуктовый магазин за углом открыт до десяти.', en: 'The grocery shop around the corner is open until ten.', de: 'Der Lebensmittelladen um die Ecke hat bis zehn auf.' },
      note: { ru: 'Русское магаз+ин — это shop/store, а magazine — журн+ал.', en: 'Russian магаз+ин is a shop/store; an English magazine is журн+ал.', de: 'Russ. магаз+ин = shop; engl. magazine = журн+ал.' } },
    { id: 'ff-aspirant-en-ru', pair: ['ru', 'en'], w1: 'аспир+ант', w2: 'aspirant',
      meaning1: { ru: 'соискатель учёной степени (PhD student)', en: 'doctoral / PhD candidate', de: 'Doktorand' },
      trap: { ru: 'любой претендент, стремящийся к цели', en: 'anyone aspiring to a post', de: 'Anwärter allgemein' },
      ex1: { t: 'Мой брат работает на кафедре и учится в аспирантуре.', ru: 'Мой брат работает на кафедре и учится в аспирантуре.', en: 'My brother works in the department and is doing a PhD.', de: 'Mein Bruder arbeitet am Lehrstuhl und promoviert.' },
      note: { ru: 'По-английски «аспирант» — PhD student / doctoral candidate.', en: 'Russian аспир+ант specifically means a PhD student.', de: 'Russ. аспир+ант bedeutet Doktorand.' } },
    { id: 'ff-conductor-en-ru', pair: ['ru', 'en'], w1: 'конд+уктор', w2: 'conductor',
      meaning1: { ru: 'билетёр в трамвае/автобусе', en: 'ticket collector on a bus/tram', de: 'Schaffner im Bus/Tram' },
      trap: { ru: 'дирижёр оркестра (= дирижёр) или проводник тока', en: 'orchestra conductor (= дирижёр)', de: 'Dirigent; elektrischer Leiter' },
      ex1: { t: 'Кондуктор проверил проездные билеты у пассажиров.', ru: 'Кондуктор проверил проездные билеты у пассажиров.', en: 'The ticket collector checked the passengers’ travel passes.', de: 'Der Schaffner kontrollierte die Fahrkarten der Fahrgäste.' },
      note: { ru: 'Дирижёр по-русски — дирижёр, а кондуктор работает в транспорте.', en: 'An orchestra conductor is дирижёр; конд+уктор collects fares on transit.', de: 'Ein Orchesterleiter heißt дирижёр; конд+уктор = Schaffner.' } },
    { id: 'ff-cabinet-en-ru', pair: ['ru', 'en'], w1: 'кабин+ет', w2: 'cabinet',
      meaning1: { ru: 'личный рабочий кабинет, офис врача/руководителя', en: 'office, study, consulting room', de: 'Arbeitszimmer, Büro, Sprechzimmer' },
      trap: { ru: 'шкафчик с полками (= шкаф / тумба)', en: 'cupboard / storage unit (= шкаф)', de: 'Schrank' },
      ex1: { t: 'Кабинет директора находится на третьем этаже.', ru: 'Кабинет директора находится на третьем этаже.', en: 'The director’s office is on the third floor.', de: 'Das Büro des Direktors liegt im dritten Stock.' },
      note: { ru: 'В русском кабин+ет — комната (office/study), а кухонный шкаф — шкаф.', en: 'Russian кабин+ет is a room/office; a cupboard is шкаф.', de: 'Russ. кабин+ет ist ein Zimmer/Büro; ein Schrank heißt шкаф.' } },
    { id: 'ff-decade-en-ru', pair: ['ru', 'en'], w1: 'дек+ада', w2: 'decade',
      meaning1: { ru: 'десять дней (треть месяца)', en: 'a period of ten days', de: 'Zeitraum von zehn Tagen' },
      trap: { ru: 'десятилетие (= десятилетие)', en: 'ten years (= десятил+етие)', de: 'Jahrzehnt' },
      ex1: { t: 'Отчёт сдают в первую декаду каждого месяца.', ru: 'Отчёт сдают в первую декаду каждого месяца.', en: 'The report is submitted in the first ten days of each month.', de: 'Der Bericht wird in den ersten zehn Tagen des Monats abgegeben.' },
      note: { ru: 'По-английски decade — 10 лет, а в русском чаще 10 дней (хотя иногда тоже 10 лет).', en: 'Russian дек+ада usually means 10 days (one third of a month); 10 years is десятил+етие.', de: 'Russ. дек+ада meint meist zehn Tage; zehn Jahre = десятил+етие.' } }
  ];

  GT.TENSE_COMPARE = [
    {
      id: 'present',
      title: { ru: 'Настоящее и «с какого времени»', en: 'Present & ongoing duration', de: 'Gegenwart & Dauer bis jetzt' },
      de: 'Präsens: Ich wohne seit zwei Jahren hier. (Одной формой и факт, и процесс, и «уже два года»)',
      en: 'Present Simple (факт: I live) vs Present Continuous (сейчас: I am working) vs Present Perfect (уже: I have lived here for 2 years)',
      ru: 'Настоящее (одна форма: Я живу здесь уже два года — без глагола «быть» в настоящем)',
      trap: {
        ru: 'Типичная ошибка: ставить английский Present Perfect в немецком (*Ich habe hier seit zwei Jahren gewohnt*) — в немецком с seit нужен Präsens!',
        en: 'Common interference: using English Present Perfect in German (*seit… gewohnt*) — German keeps the present tense with seit.',
        de: 'Typischer Fehler: englisches Present Perfect ins Deutsche übertragen (*seit zwei Jahren gewohnt*) — Deutsch nimmt Präsens.'
      }
    },
    {
      id: 'past',
      title: { ru: 'Прошедшее: событие vs процесс', en: 'Past: single event vs process / result', de: 'Vergangenheit: Ereignis vs. Verlauf' },
      de: 'Perfekt (разговор: Ich habe gemacht) vs Präteritum (письмо, sein/haben/modal: Ich war, musste)',
      en: 'Past Simple (закрытый момент: I did it yesterday) vs Present Perfect (связь с настоящим: I have already done it)',
      ru: 'Несовершенный вид НСВ (делал — процесс/повтор) vs Совершенный СВ (сделал — результат)',
      trap: {
        ru: 'Русский НСВ/СВ не зависит от времени, а в английском строго отделены Past Simple («вчера») и Present Perfect («уже, только что»). В немецком Perfekt заменяет оба в речи!',
        en: 'Russian aspect (НСВ/СВ) marks completion regardless of time anchor; English separates finished past (yesterday) from present relevance (already). German spoken Perfekt covers both.',
        de: 'Der russische Aspekt trennt Verlauf (НСВ) und Ergebnis (СВ); Englisch trennt Past Simple und Present Perfect; im gesprochenen Deutsch deckt Perfekt fast alles ab.'
      }
    },
    {
      id: 'future',
      title: { ru: 'Будущее время', en: 'Future', de: 'Zukunft' },
      de: 'Präsens с указателем (Morgen fahre ich) или werden + Infinitiv (план, прогноз)',
      en: 'will (спонтанно/прогноз), going to (намерение), Present Continuous (договорённость)',
      ru: 'СВ простое будущее (сделаю — результат) vs НСВ составное (буду делать — процесс)',
      trap: {
        ru: 'По-русски «буду + инфинитив» НЕЛЬЗЯ ставить с глаголом совершенного вида (*буду сделать* — ошибка!).',
        en: 'In Russian, буду + infinitive works ONLY with imperfective verbs (*буду сделать is ungrammatical).',
        de: 'Im Russischen steht буду + Infinitiv NUR mit unvollendeten Verben (*буду сделать ist falsch).'
      }
    }
  ];

  GT.GRAMMAR_LINKS = [
    { de: 'passiv', en: 'passive', ru: 'passive_ru', label: { ru: 'Страдательный залог (Пассив)', en: 'Passive voice', de: 'Passiv' } },
    { de: 'relativsaetze', en: 'relative', ru: 'kotoryj', label: { ru: 'Придаточные определительные (der / which / который)', en: 'Relative clauses', de: 'Relativsätze' } },
    { de: 'konjunktiv2', en: 'third-conditional', ru: 'uslovie-by', label: { ru: 'Сослагательное наклонение и условие', en: 'Conditionals & unreal mood', de: 'Konjunktiv II & Bedingungssätze' } },
    { de: 'perfekt', en: 'perfect', ru: 'aspect', label: { ru: 'Прошедшее время и вид / результат', en: 'Past / Perfect / Aspect', de: 'Perfekt / Aspekt' } },
    { de: 'modalverben', en: 'modals', label: { ru: 'Модальные глаголы', en: 'Modal verbs', de: 'Modalverben' } },
    { de: 'konnektoren', en: 'linking-b2', ru: 'complex_connectors_ru', label: { ru: 'Союзы и связки', en: 'Connectors & linking words', de: 'Konnektoren' } },
    { de: 'konjunktiv1', en: 'reported-statements', label: { ru: 'Косвенная речь', en: 'Reported speech', de: 'Indirekte Rede' } },
    { de: 'wortstellung', en: 'fronting-emphasis', ru: 'word_order', label: { ru: 'Порядок слов и акцент (тема/рема)', en: 'Word order & emphasis', de: 'Wortstellung & Hervorhebung' } },
    { de: 'kasus', ru: 'cases', label: { ru: 'Падежи и предлоги места/направления', en: 'Cases & location vs direction', de: 'Kasus (wo? vs wohin?)' } },
    { de: 'verben_praep', en: 'patterns', ru: 'government', label: { ru: 'Управление глаголов', en: 'Verb patterns & government', de: 'Verbrektion' } },
    { de: 'reflexiv', ru: 'reflexive', label: { ru: 'Возвратные глаголы (sich / -ся)', en: 'Reflexive verbs', de: 'Reflexive Verben' } },
    { de: 'partizip_adj', en: 'participle-clauses', ru: 'participles', label: { ru: 'Причастия', en: 'Participles', de: 'Partizipien' } },
    { de: 'komparation', en: 'modified-comparatives', label: { ru: 'Степени сравнения', en: 'Comparatives', de: 'Komparation' } },
    { de: 'zeit-seit-vor', en: 'duration-for-since', label: { ru: 'Длительность (seit/for vs vor/ago)', en: 'Duration (seit / for / since)', de: 'Zeitdauer (seit / for / since)' } }
  ];

  // Normalize Russian stress marks (+vowel -> vowel + U+0301) and populate symmetric `meaning2` on FALSE_FRIENDS.
  function stressDeep(v) {
    if (typeof v === 'string') return v.replace(/\+([аеиоуыэюяАЕИОУЫЭЮЯ])/g, '$1\u0301');
    if (Array.isArray(v)) {
      for (var i = 0; i < v.length; i++) v[i] = stressDeep(v[i]);
      return v;
    }
    if (v && typeof v === 'object') {
      Object.keys(v).forEach(function (k) { v[k] = stressDeep(v[k]); });
    }
    return v;
  }
  stressDeep(GT.ROOT_COMPARE);
  stressDeep(GT.PREFIX_MATRIX);
  stressDeep(GT.FALSE_FRIENDS);
  stressDeep(GT.TENSE_COMPARE);
  (GT.FALSE_FRIENDS || []).forEach(function (ff) {
    if (!ff.meaning2 && ff.trap) {
      ff.meaning2 = {};
      ['ru', 'en', 'de'].forEach(function (l) {
        if (ff.trap[l]) ff.meaning2[l] = String(ff.trap[l]).replace(/\s*\((?:=\s*|nicht\s)[^)]*\)/g, '').trim();
      });
    }
  });
})();
