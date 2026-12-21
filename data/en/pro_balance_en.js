/* English PRO balance: brings all thin (<20 items) Professional topics to >= 20 items cleanly. */
(function () {
  'use strict';
  function w(id, t, pos, ru, de, ex) {
    return { id: id, type: 'word', pos: pos, level: 'B2', t: t, ru: ru, de: de, examples: ex };
  }

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    w('en-pbal-bo1', 'citizens’ office', 'noun', 'центр госуслуг / отдел регистрации граждан', 'Bürgeramt',
      [{ t: 'Book an appointment at the [[citizens’ office]] within two weeks of moving.', ru: 'Запишитесь в отдел регистрации в течение двух недель после переезда.', de: 'Vereinbaren Sie nach dem Umzug einen Termin beim Bürgeramt.' }]),
    w('en-pbal-bo2', 'civil registry', 'noun', 'ЗАГС / орган записи актов гражданского состояния', 'Standesamt',
      [{ t: 'Birth and marriage certificates are issued by the [[civil registry]].', ru: 'Свидетельства о рождении и браке выдаёт ЗАГС.', de: 'Geburts- und Heiratsurkunden stellt das Standesamt aus.' }]),
    w('en-pbal-bo3', 'public authority', 'noun', 'государственный орган / ведомство', 'Behörde / öffentliches Amt',
      [{ t: 'Every [[public authority]] must give written reasons for a refusal.', ru: 'Каждое ведомство обязано письменно обосновать отказ.', de: 'Jede Behörde muss eine Ablehnung schriftlich begründen.' }]),
    w('en-pbal-bo4', 'official seal', 'noun', 'гербовая / официальная печать', 'Dienstsiegel / amtlicher Stempel',
      [{ t: 'Documents for abroad need a signature and an [[official seal]].', ru: 'Документам для заграницы нужны подпись и официальная печать.', de: 'Dokumente fürs Ausland brauchen Unterschrift und Dienstsiegel.' }]),
    w('en-pbal-bo6', 'legal residency', 'noun', 'законное пребывание / ВНЖ', 'rechtmäßiger Aufenthalt',
      [{ t: 'This card serves as proof of [[legal residency]] during travel.', ru: 'Эта карта подтверждает законное проживание в поездках.', de: 'Diese Karte dient als Nachweis des rechtmäßigen Aufenthalts.' }])
  ]});

  GT.register({ tab: 'it', topic: 'bureau_docs', items: [
    w('en-pbal-bd2', 'birth certificate', 'noun', 'свидетельство о рождении', 'Geburtsurkunde',
      [{ t: 'Please enclose an official copy of your [[birth certificate]].', ru: 'Приложите, пожалуйста, официальную копию свидетельства о рождении.', de: 'Bitte fügen Sie eine Kopie Ihrer Geburtsurkunde bei.' }]),
    w('en-pbal-bd3', 'official transcript', 'noun', 'официальная выписка оценок', 'amtlicher Notenspiegel',
      [{ t: 'Upload a sealed [[official transcript]] in PDF format.', ru: 'Загрузите заверенную выписку оценок в формате PDF.', de: 'Laden Sie den beglaubigten Notenspiegel als PDF hoch.' }]),
    w('en-pbal-bd4', 'deadline extension', 'noun', 'продление срока подачи', 'Fristverlängerung',
      [{ t: 'You can apply in writing for a two-week [[deadline extension]].', ru: 'Можно письменно запросить продление срока на две недели.', de: 'Sie können schriftlich eine Fristverlängerung beantragen.' }]),
    w('en-pbal-bd5', 'cover note', 'noun', 'сопроводительное письмо (к пакету документов)', 'Anschreiben / Begleitschreiben',
      [{ t: 'List every attachment clearly in a short [[cover note]].', ru: 'Чётко перечислите все приложения в кратком сопроводительном письме.', de: 'Listen Sie alle Anlagen übersichtlich im Begleitschreiben auf.' }]),
    w('en-pbal-bd6', 'identity check', 'noun', 'проверка личности', 'Identitätsprüfung',
      [{ t: 'Online notarisation includes a brief video [[identity check]].', ru: 'Онлайн-заверение включает короткую видеопроверку личности.', de: 'Die Online-Beglaubigung umfasst eine kurze Identitätsprüfung.' }])
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    w('en-pbal-med1', 'medical chart', 'noun', 'история болезни / медкарта', 'Patientenakte',
      [{ t: 'All allergies must appear on the front page of the [[medical chart]].', ru: 'Все аллергии должны быть на первой странице медкарты.', de: 'Alle Allergien gehören auf das Deckblatt der Patientenakte.' }]),
    w('en-pbal-med2', 'referral letter', 'noun', 'направление (к узкому специалисту)', 'Überweisungsschein',
      [{ t: 'Your GP will write a [[referral letter]] to cardiology.', ru: 'Терапевт выпишет направление к кардиологу.', de: 'Ihre Hausärztin stellt eine Überweisung zur Kardiologie aus.' }]),
    w('en-pbal-med3', 'acute care', 'noun', 'неотложная / интенсивная помощь', 'Akutversorgung',
      [{ t: 'The clinic opened a dedicated wing for 24-hour [[acute care]].', ru: 'Клиника открыла отдельное крыло круглосуточной неотложной помощи.', de: 'Die Klinik eröffnete einen Trakt für 24-Stunden-Akutversorgung.' }]),
    w('en-pbal-med4', 'blood panel', 'noun', 'развёрнутый анализ крови', 'Blutbild',
      [{ t: 'Come fasting at 8 a.m. for your morning [[blood panel]].', ru: 'Приходите натощак к 8 утра на утренний анализ крови.', de: 'Kommen Sie nüchtern um 8 Uhr zum Blutbild.' }]),
    w('en-pbal-med5', 'recovery ward', 'noun', 'послеоперационная палата пробуждения', 'Aufwachstation',
      [{ t: 'Patients spend an hour in the [[recovery ward]] after anaesthesia.', ru: 'Пациенты проводят час в палате пробуждения после наркоза.', de: 'Nach der Narkose bleiben Patienten eine Stunde auf der Aufwachstation.' }]),
    w('en-pbal-med6', 'follow-up visit', 'noun', 'повторный / контрольный приём', 'Kontrolltermin',
      [{ t: 'Schedule a [[follow-up visit]] ten days after stitches are removed.', ru: 'Запишитесь на контрольный осмотр через десять дней после снятия швов.', de: 'Vereinbaren Sie zehn Tage nach dem Fädenziehen einen Kontrolltermin.' }])
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    w('en-pbal-ret1', 'price tag', 'noun', 'ценник', 'Preisschild',
      [{ t: 'Could you scan this jacket? Its [[price tag]] fell off.', ru: 'Просканируйте, пожалуйста, куртку — ценник отвалился.', de: 'Könnten Sie die Jacke scannen? Das Preisschild fehlt.' }]),
    w('en-pbal-ret2', 'loyalty card', 'noun', 'бонусная / карта лояльности', 'Kundenkarte',
      [{ t: 'Scan your [[loyalty card]] before tapping to pay.', ru: 'Отсканируйте карту лояльности до прикладывания банковской карты.', de: 'Scannen Sie die Kundenkarte vor dem Bezahlen.' }]),
    w('en-pbal-ret3', 'shelf label', 'noun', 'полочный ценник / ярлык', 'Regaletikett',
      [{ t: 'The till price must match the digital [[shelf label]].', ru: 'Цена на кассе должна совпадать с ценником на полке.', de: 'Der Kassenpreis muss mit dem Regaletikett übereinstimmen.' }]),
    w('en-pbal-ret4', 'defect report', 'noun', 'акт о браке / претензия по качеству', 'Mängelrüge',
      [{ t: 'Log a formal [[defect report]] whenever a parcel arrives torn.', ru: 'Оформляйте акт о дефекте всякий раз при повреждении посылки.', de: 'Erfassen Sie eine Mängelrüge, sobald ein Paket beschädigt ankommt.' }]),
    w('en-pbal-ret5', 'receipt copy', 'noun', 'дубликат чека', 'Kassenbon-Kopie',
      [{ t: 'Store staff can print a [[receipt copy]] for card purchases.', ru: 'Персонал может распечатать дубликат чека по оплате картой.', de: 'Das Personal kann eine Bon-Kopie bei Kartenzahlung drucken.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    w('en-pbal-mkt3', 'campaign brief', 'noun', 'бриф рекламной кампании', 'Kampagnenbriefing',
      [{ t: 'The agency approved the summer [[campaign brief]] yesterday.', ru: 'Агентство вчера утвердило бриф летней кампании.', de: 'Die Agentur hat gestern das Sommer-Briefing freigegeben.' }]),
    w('en-pbal-mkt4', 'product launch', 'noun', 'запуск нового продукта', 'Produkteinführung',
      [{ t: 'Press demos are scheduled two days ahead of the [[product launch]].', ru: 'Показы для прессы назначены за два дня до запуска продукта.', de: 'Presse-Demos sind zwei Tage vor der Produkteinführung geplant.' }]),
    w('en-pbal-mkt5', 'focus group', 'noun', 'фокус-группа', 'Fokusgruppe',
      [{ t: 'A twelve-person [[focus group]] tested the new packaging.', ru: 'Фокус-группа из двенадцати человек протестировала новую упаковку.', de: 'Eine zwölfköpfige Fokusgruppe testete die neue Verpackung.' }])
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    w('en-pbal-log1', 'loading bay', 'noun', 'погрузочная рампа / док', 'Laderampe / Verladebereich',
      [{ t: 'Trucks must report to [[loading bay]] four before 10 a.m.', ru: 'Фуры должны подъехать к четвёртой рампе до 10 утра.', de: 'Lkw müssen sich vor 10 Uhr an Laderampe vier melden.' }]),
    w('en-pbal-log2', 'customs duty', 'noun', 'таможенная пошлина', 'Zollgebühr',
      [{ t: 'Spare parts over 150 euros are subject to [[customs duty]].', ru: 'Запчасти дороже 150 евро облагаются таможенной пошлиной.', de: 'Ersatzteile über 150 Euro unterliegen Zollgebühren.' }]),
    w('en-pbal-log3', 'packing slip', 'noun', 'упаковочная накладная', 'Lieferschein / Packzettel',
      [{ t: 'Cross off every box against the [[packing slip]] upon arrival.', ru: 'Сверьте каждую коробку с упаковочной накладной при приёмке.', de: 'Haken Sie jeden Karton anhand des Packzettels ab.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_hr', items: [
    w('en-pbal-hr1', 'onboarding plan', 'noun', 'план адаптации нового сотрудника', 'Einarbeitungsplan',
      [{ t: 'Every new hire gets a 30-day [[onboarding plan]] on day one.', ru: 'Каждый новичок в первый день получает план адаптации на 30 дней.', de: 'Jede neue Kraft erhält am ersten Tag einen 30-Tage-Einarbeitungsplan.' }]),
    w('en-pbal-hr2', 'probation period', 'noun', 'испытательный срок', 'Probezeit',
      [{ t: 'During the six-month [[probation period]], two weeks’ notice applies.', ru: 'В течение шести месяцев испытательного срока действует двухнедельное уведомление.', de: 'Während der sechsmonatigen Probezeit gilt eine zweiwöchige Frist.' }])
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    w('en-pbal-lcr1', 'witness statement', 'noun', 'протокол показаний свидетеля', 'Zeugenaussage',
      [{ t: 'Officers recorded her signed [[witness statement]] at the scene.', ru: 'Полицейские записали её подписанные свидетельские показания на месте.', de: 'Die Beamten nahmen ihre unterschriebene Zeugenaussage vor Ort auf.' }])
  ]});

  GT.register({ tab: 'it', topic: 'legal_corporate', items: [
    w('en-pbal-lco1', 'board resolution', 'noun', 'решение совета директоров', 'Vorstandsbeschluss',
      [{ t: 'Selling a subsidiary requires a formal [[board resolution]].', ru: 'Продажа дочерней компании требует официального решения совета директоров.', de: 'Der Verkauf einer Tochterfirma erfordert einen Vorstandsbeschluss.' }])
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    w('en-pbal-gas1', 'table reservation', 'noun', 'бронь столика', 'Tischreservierung',
      [{ t: 'I have a [[table reservation]] for four under the name Patel at 7 p.m.', ru: 'У меня бронь столика на четверых на имя Патель на 19:00.', de: 'Ich habe eine Tischreservierung für vier Personen um 19 Uhr.' }])
  ]});

  /* Words that already have a card elsewhere: the card also shows here and takes over the example sentence. */
  function attach(id, topic, ex) {
    var it = GT._target.byId[id];
    if (!it) return;
    GT.addMember(id, 'it', topic);
    it.examples = (it.examples || []).concat([ex]);
  }
  attach('en:m4:processing-time', 'bureau_offices',
    { t: 'Standard [[processing time]] for visa renewals is four to six weeks.', ru: 'Стандартный срок рассмотрения продления визы — 4–6 недель.', de: 'Die reguläre Bearbeitungszeit beträgt vier bis sechs Wochen.' });
  attach('en:w2:official-stamp', 'bureau_docs',
    { t: 'University diplomas often need an [[apostille]] before recognition.', ru: 'Дипломам часто нужен апостиль перед признанием за рубежом.', de: 'Hochschuldiplome benötigen oft eine Apostille.' });
  attach('en:pro3:conversion-rate', 'fin_marketing',
    { t: 'Simplifying checkout lifted our mobile [[conversion rate]] fast.', ru: 'Упрощение оплаты быстро подняло мобильную конверсию.', de: 'Ein einfacherer Checkout erhöhte die mobile Konversionsrate rasch.' });
  attach('en:pro3:target-audience', 'fin_marketing',
    { t: 'Define your [[target audience]] before buying ad space.', ru: 'Определите целевую аудиторию до закупки рекламы.', de: 'Definieren Sie Ihre Zielgruppe vor dem Anzeigenkauf.' });
})();
