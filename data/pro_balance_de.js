/* German PRO balance: brings all thin (<20 items) Professional topics to >= 20 items cleanly. */
(function () {
  'use strict';
  function item(id, t, art, pl, pos, ru, en, ex) {
    return {
      id: id, type: 'word', pos: pos, article: art || undefined, plural: pl || undefined,
      level: 'B2', exam: ['beruf-b2'], t: t, ru: ru, en: en, examples: ex
    };
  }

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    item('de-probal-med-1', 'Befund', 'der', 'die Befunde', 'noun', 'результат обследования / заключение', 'clinical finding / test result',
      [{ t: 'Der [[Befund]] aus dem Labor liegt seit heute Morgen vor.', ru: 'Заключение из лаборатории готово с сегодняшнего утра.', en: 'The lab result has been available since this morning.' }]),
    item('de-probal-med-2', 'Blutbild', 'das', 'die Blutbilder', 'noun', 'общий анализ крови', 'complete blood count (CBC)',
      [{ t: 'Wir kontrollieren zuerst ein großes [[Blutbild]].', ru: 'Сначала проверим развёрнутый анализ крови.', en: 'We will check a full blood count first.' }]),
    item('de-probal-med-3', 'Wundversorgung', 'die', null, 'noun', 'обработка и уход за раной', 'wound care / dressing',
      [{ t: 'Eine sterile [[Wundversorgung]] senkt das Infektionsrisiko.', ru: 'Стерильная обработка раны снижает риск инфекции.', en: 'Sterile wound care lowers the risk of infection.' }]),
    item('de-probal-med-4', 'Krankenakte', 'die', 'die Krankenakten', 'noun', 'медицинская карта пациента', 'medical record / patient chart',
      [{ t: 'Bitte tragen Sie die aktuellen Werte in die [[Krankenakte]] ein.', ru: 'Пожалуйста, внесите текущие показатели в медкарту.', en: 'Please enter the latest values into the patient chart.' }]),
    item('de-probal-med-5', 'Vitalzeichen', 'die', null, 'noun', 'жизненные показатели (пульс, давление)', 'vital signs',
      [{ t: 'Auf der Station werden alle vier Stunden die [[Vitalzeichen]] gemessen.', ru: 'В отделении каждые четыре часа измеряют жизненные показатели.', en: 'Vital signs are measured every four hours on the ward.' }])
  ]});

  GT.register({ tab: 'it', topic: 'legal_ip', items: [
    item('de-probal-lip-2', 'Schutzrecht', 'das', 'die Schutzrechte', 'noun', 'исключительное / охранное право', 'intellectual property right',
      [{ t: 'Wir prüfen weltweit bestehende gewerbliche [[Schutzrechte]].', ru: 'Мы проверяем действующие промышленные охранные права по миру.', en: 'We review existing industrial IP rights worldwide.' }]),
    item('de-probal-lip-3', 'Erstveröffentlichung', 'die', 'die Erstveröffentlichungen', 'noun', 'первая публикация', 'first publication',
      [{ t: 'Die Frist beginnt ab dem Jahr der [[Erstveröffentlichung]].', ru: 'Срок исчисляется с года первой публикации.', en: 'The term runs from the year of first publication.' }])
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    item('de-probal-gas-1', 'Menüfolge', 'die', 'die Menüfolgen', 'noun', 'последовательность блюд', 'course sequence / menu order',
      [{ t: 'Stimmen Sie die [[Menüfolge]] frühzeitig mit der Küche ab.', ru: 'Согласуйте подачу блюд с кухней заранее.', en: 'Coordinate the course sequence with the kitchen early.' }]),
    item('de-probal-gas-2', 'Tischordnung', 'die', 'die Tischordnungen', 'noun', 'рассадка гостей за столами', 'seating plan / table arrangement',
      [{ t: 'Für das Bankett liegt eine genaue [[Tischordnung]] vor.', ru: 'Для банкета подготовлен точный план рассадки.', en: 'There is a detailed seating plan for the banquet.' }]),
    item('de-probal-gas-3', 'Gästeempfang', 'der', null, 'noun', 'приём и встреча гостей', 'guest reception / welcoming',
      [{ t: 'Ein freundlicher [[Gästeempfang]] prägt den ersten Eindruck.', ru: 'Дружелюбная встреча гостей задаёт первое впечатление.', en: 'A warm welcome shapes the first impression.' }]),
    item('de-probal-gas-4', 'Vorspeisenplatte', 'die', 'die Vorspeisenplatten', 'noun', 'тарелка закусок (в стол)', 'starter platter',
      [{ t: 'Für Tisch fünf bringen wir zuerst zwei [[Vorspeisenplatten]].', ru: 'На пятый столик сначала несём две тарелки закусок.', en: 'For table five we are bringing two starter platters first.' }])
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    item('de-probal-log-1', 'Zolltarif', 'der', 'die Zolltarife', 'noun', 'таможенный тариф / код ТН ВЭД', 'customs tariff / HS code',
      [{ t: 'Ohne den richtigen [[Zolltarif]] bleibt die Sendung hängen.', ru: 'Без верного таможенного кода груз задержится.', en: 'Without the right customs code, the shipment stalls.' }]),
    item('de-probal-log-2', 'Lagerbestand', 'der', 'die Lagerbestände', 'noun', 'складской остаток', 'warehouse stock / inventory level',
      [{ t: 'Der aktuelle [[Lagerbestand]] reicht noch für zehn Werktage.', ru: 'Текущего складского остатка хватит ещё на десять рабочих дней.', en: 'Current stock covers another ten working days.' }]),
    item('de-probal-log-3', 'Umschlagplatz', 'der', 'die Umschlagplätze', 'noun', 'перевалочный пункт / логистический хаб', 'transshipment hub',
      [{ t: 'Hamburg dient als zentraler [[Umschlagplatz]] für Seefracht.', ru: 'Гамбург служит главным перевалочным хабом для морских грузов.', en: 'Hamburg serves as a central sea-freight hub.' }]),
    item('de-probal-log-4', 'Packliste', 'die', 'die Packlisten', 'noun', 'упаковочный лист', 'packing list',
      [{ t: 'Legen Sie die [[Packliste]] gut sichtbar außen an die Palette.', ru: 'Закрепите упаковочный лист на видном месте снаружи палеты.', en: 'Attach the packing list visibly to the outside of the pallet.' }])
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    item('de-probal-lcr-1', 'Aussageverweigerung', 'die', null, 'noun', 'отказ от дачи показаний', 'refusal to testify',
      [{ t: 'Die [[Aussageverweigerung]] darf nicht gegen ihn gewertet werden.', ru: 'Отказ от показаний не может трактоваться против него.', en: 'Refusal to testify may not be held against him.' }]),
    item('de-probal-lcr-2', 'Freiheitsstrafe', 'die', 'die Freiheitsstrafen', 'noun', 'лишение свободы', 'custodial sentence / prison term',
      [{ t: 'Eine [[Freiheitsstrafe]] unter zwei Jahren wird oft zur Bewährung ausgesetzt.', ru: 'Срок менее двух лет часто назначают условно.', en: 'A sentence under two years is often suspended on probation.' }]),
    item('de-probal-lcr-3', 'Ermittlungsakte', 'die', 'die Ermittlungsakten', 'noun', 'материалы следствия / уголовное дело', 'investigation file / case docket',
      [{ t: 'Die Verteidigerin beantragt Einsicht in die [[Ermittlungsakte]].', ru: 'Адвокат подаёт ходатайство об ознакомлении с делом.', en: 'Defence counsel requests access to the investigation file.' }])
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    item('de-probal-ret-1', 'Reklamationsabwicklung', 'die', null, 'noun', 'обработка рекламаций / претензий', 'complaint & return handling',
      [{ t: 'Eine zügige [[Reklamationsabwicklung]] sichert Stammkunden.', ru: 'Быстрая отработка претензий удерживает постоянных клиентов.', en: 'Swift complaint handling keeps regular customers.' }]),
    item('de-probal-ret-2', 'Ladenpreis', 'der', 'die Ladenpreise', 'noun', 'розничная цена в магазине', 'retail / shop price',
      [{ t: 'Der gebundene [[Ladenpreis]] gilt bei Büchern im ganzen Land.', ru: 'Единая розничная цена действует на книги по всей стране.', en: 'Fixed retail pricing applies to books nationwide.' }]),
    item('de-probal-ret-3', 'Warenauslage', 'die', 'die Warenauslagen', 'noun', 'выкладка товара на витрине', 'merchandise display',
      [{ t: 'Am Morgen wird die frische [[Warenauslage]] im Schaufenster aufgebaut.', ru: 'Утром на витрине оформляют свежую выкладку товара.', en: 'Fresh window displays are arranged in the morning.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    item('de-probal-mkt-2', 'Kundenakquise', 'die', null, 'noun', 'привлечение клиентов', 'customer acquisition',
      [{ t: 'Empfehlungen senken die Kosten für neue [[Kundenakquise]].', ru: 'Рекомендации снижают затраты на привлечение новых клиентов.', en: 'Referrals lower the cost of new customer acquisition.' }])
  ]});

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    item('de-probal-bur-1', 'Antragsformular', 'das', 'die Antragsformulare', 'noun', 'бланк заявления', 'application form',
      [{ t: 'Laden Sie das [[Antragsformular]] vor dem Termin beim Amt herunter.', ru: 'Скачайте бланк заявления до визита в ведомство.', en: 'Download the application form before your office appointment.' }])
  ]});

  /* Words that already have a card elsewhere: the card also shows here and takes over the example sentence. */
  function attach(id, topic, ex) {
    var it = GT._target.byId[id];
    if (!it) return;
    GT.addMember(id, 'it', topic);
    it.examples = (it.examples || []).concat([ex]);
  }
  attach('b2-m3-quellenangabe', 'legal_ip',
    { t: 'Ohne korrekte [[Quellenangabe]] darf das Foto nicht erscheinen.', ru: 'Без точного указания источника публиковать фото нельзя.', en: 'Without proper attribution, the photo may not be published.' });
  attach('pro-m4-nutzungsrecht', 'legal_ip',
    { t: 'Der Vertrag überträgt ein einfaches [[Nutzungsrecht]] für Europa.', ru: 'Договор передаёт простую лицензию для Европы.', en: 'The contract grants a non-exclusive usage right for Europe.' });
  attach('pro-m4-konversionsrate', 'fin_marketing',
    { t: 'Nach dem Redesign stieg unsere [[Konversionsrate]] um drei Prozent.', ru: 'После редизайна наша конверсия выросла на три процента.', en: 'After the redesign, our conversion rate rose by three percent.' });
})();
