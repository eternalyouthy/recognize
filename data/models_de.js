/* Model texts for writing (German), attached to the Chunks topics: task, useful phrases (card ids), model answer, notes on the structure.
 * People, companies and figures are invented. */
GT.registerPassages([
  {
    tab: 'chunks', topic: 'email', id: 'de-mt-anfrage', level: 'B2', kind: 'email',
    title: { de: 'Anfrage an eine Sprachschule', ru: 'Запрос в языковую школу', en: 'Enquiry to a language school' },
    task: { de: 'Sie möchten einen Abendkurs in Spanisch machen. Schreiben Sie eine E-Mail an die Sprachschule: Fragen Sie nach dem passenden Niveau, nach dem Preis und danach, was passiert, wenn Sie einmal fehlen (ca. 120 Wörter).', ru: 'Вы хотите записаться на вечерний курс испанского. Напишите письмо в языковую школу: спросите, какой уровень вам подойдёт, сколько стоит курс и что будет, если вы пропустите занятие (около 120 слов).', en: 'You would like to take an evening class in Spanish. Write an email to the language school: ask about the right level, the price and what happens if you miss a lesson (about 120 words).' },
    phrases: ['ch-email-sehr-geehrte', 'ch3-email-danke-im-voraus', 'ch-email-freue-mich-auf', 'ch-email-mfg'],
    sentences: [
      { t: 'Betreff: Fragen zum Abendkurs Spanisch', ru: 'Тема: вопросы о вечернем курсе испанского', en: 'Subject: Questions about the Spanish evening class' },
      { para: true, t: '{{Sehr geehrte Damen und Herren,|ch-email-sehr-geehrte}}', ru: 'Уважаемые дамы и господа!', en: 'Dear Sir or Madam,' },
      { para: true, t: 'auf Ihrer Internetseite habe ich gelesen, dass im März ein neuer Abendkurs in Spanisch beginnt.', ru: 'На вашем сайте я увидел, что в марте начинается новый вечерний курс испанского.', en: 'I read on your website that a new evening class in Spanish starts in March.' },
      { t: 'Ich interessiere mich sehr dafür, habe aber vorher noch drei Fragen.', ru: 'Он меня очень интересует, но сначала у меня есть три вопроса.', en: 'I am very interested in it, but I have three questions first.' },
      { para: true, t: 'Erstens bin ich nicht sicher, welches Niveau für mich passt.', ru: 'Во-первых, я не уверен, какой уровень мне подходит.', en: 'Firstly, I am not sure which level is right for me.' },
      { t: 'Ich hatte in der Schule zwei Jahre Spanisch, habe seitdem aber vieles vergessen.', ru: 'В школе я два года учил испанский, но с тех пор многое забыл.', en: 'I did Spanish at school for two years but have forgotten a lot since then.' },
      { t: 'Gibt es einen Einstufungstest, den ich vor der Anmeldung machen kann?', ru: 'Есть ли у вас тест на определение уровня, который можно пройти до записи?', en: 'Is there a placement test I can take before I register?' },
      { para: true, t: 'Zweitens wüsste ich gern, ob das Lehrbuch im Preis von 240 Euro enthalten ist.', ru: 'Во-вторых, я хотел бы узнать, входит ли учебник в стоимость 240 евро.', en: 'Secondly, I would like to know whether the textbook is included in the price of 240 euros.' },
      { para: true, t: 'Und schließlich: Da ich im Schichtdienst arbeite, werde ich nicht jeden Dienstag kommen können.', ru: 'И наконец: я работаю посменно и не смогу приходить каждый вторник.', en: 'And finally, as I work shifts, I will not be able to come every Tuesday.' },
      { t: 'Wäre es möglich, versäumte Stunden in einem Parallelkurs nachzuholen?', ru: 'Можно ли отработать пропущенные занятия в параллельной группе?', en: 'Would it be possible to make up missed lessons in a parallel class?' },
      { para: true, t: '{{Ich danke Ihnen im Voraus für Ihre|ch3-email-danke-im-voraus}} Auskunft.', ru: 'Заранее благодарю вас за ответ.', en: 'Thank you in advance for your help.' },
      { para: true, t: '{{Mit freundlichen Grüßen|ch-email-mfg}}', ru: 'С уважением,', en: 'Yours faithfully,' },
      { t: 'Jonas Reuter', ru: 'Йонас Ройтер', en: 'Jonas Reuter' }
    ],
    notes: [
      { ru: 'Тема письма сразу говорит, о чём речь: не «Вопрос», а «Fragen zum Abendkurs Spanisch».', en: 'The subject line says at once what the email is about: not just “Question”, but “Fragen zum Abendkurs Spanisch”.' },
      { ru: 'После обращения стоит запятая, и первое предложение начинается со строчной буквы: «auf Ihrer Internetseite …».', en: 'The salutation ends with a comma, so the first sentence starts with a small letter: “auf Ihrer Internetseite …”.' },
      { ru: 'Сначала повод, потом вопросы. Каждому вопросу свой абзац, порядок показывают Erstens, Zweitens, Und schließlich.', en: 'First the reason for writing, then the questions. Each question has its own paragraph, and Erstens, Zweitens, Und schließlich keep them in order.' },
      { ru: 'Вежливость создаёт Konjunktiv II: «wüsste ich gern», «Wäre es möglich …?». Прямое «Ich will wissen» звучало бы резко.', en: 'Konjunktiv II makes the questions polite: “wüsste ich gern”, “Wäre es möglich …?”. A direct “Ich will wissen” would sound blunt.' },
      { ru: 'После «Mit freundlichen Grüßen» запятая не ставится, имя пишут на новой строке.', en: 'There is no comma after “Mit freundlichen Grüßen”; the name goes on a new line.' }
    ]
  },
  {
    tab: 'chunks', topic: 'advice', id: 'de-mt-ratschlag', level: 'B2', kind: 'email',
    title: { de: 'Rat an eine Freundin', ru: 'Совет подруге', en: 'Advice to a friend' },
    task: { de: 'Ihre Freundin Lena hat ein Jobangebot in einer anderen Stadt und weiß nicht, ob sie es annehmen soll. Schreiben Sie ihr eine E-Mail: Zeigen Sie Verständnis, nennen Sie Vor- und Nachteile und geben Sie ihr einen Rat (ca. 140 Wörter).', ru: 'Ваша подруга Лена получила предложение о работе в другом городе и не знает, соглашаться ли. Напишите ей письмо: покажите, что понимаете её, назовите плюсы и минусы и дайте совет (около 140 слов).', en: 'Your friend Lena has been offered a job in another city and doesn’t know whether to accept it. Write her an email: show that you understand, mention pros and cons and give her some advice (about 140 words).' },
    phrases: ['ch-d23-an-deiner-stelle-wuerde-ich', 'ch-d23-hast-du-schon-mal-daran-gedacht', 'ch-w7-hoer-auf-dein-bauchgefuehl', 'ch-w7-ueberleg-dir-das-gut', 'ch-w7-es-schadet-nicht-zu', 'ch-w7-aus-eigener-erfahrung-kann-ich-sagen'],
    sentences: [
      { t: 'Liebe Lena,', ru: 'Дорогая Лена!', en: 'Dear Lena,' },
      { para: true, t: 'danke für deine lange Mail!', ru: 'Спасибо за твоё длинное письмо!', en: 'Thanks for your long email!' },
      { t: 'Erst einmal herzlichen Glückwunsch, so ein Angebot bekommt man nicht alle Tage.', ru: 'Прежде всего поздравляю: такие предложения получают не каждый день.', en: 'First of all, congratulations: you don’t get an offer like that every day.' },
      { t: 'Dass du trotzdem schlecht schläfst, kann ich gut verstehen.', ru: 'Но я хорошо понимаю, почему тебе при этом плохо спится.', en: 'I can well understand that you’re sleeping badly all the same.' },
      { para: true, t: 'Für Leipzig spricht einiges: Du würdest endlich ein eigenes Team leiten, und die Mieten sind niedriger als bei uns.', ru: 'В пользу Лейпцига говорит многое: ты наконец-то будешь руководить своей командой, а жильё там дешевле, чем у нас.', en: 'There’s a lot to be said for Leipzig: you’d finally be running your own team, and rents are lower than here.' },
      { t: 'Andererseits kennst du dort niemanden, und dein Chor würde dir bestimmt fehlen.', ru: 'С другой стороны, ты там никого не знаешь, и по хору ты точно будешь скучать.', en: 'On the other hand, you don’t know anyone there, and you’d be sure to miss your choir.' },
      { t: '{{Aus eigener Erfahrung kann ich sagen:|ch-w7-aus-eigener-erfahrung-kann-ich-sagen}} Die ersten drei Monate in einer neuen Stadt sind einsam, danach wird es schnell besser.', ru: 'По своему опыту могу сказать: первые три месяца в новом городе бывает одиноко, но потом быстро становится лучше.', en: 'Speaking from experience, the first three months in a new city are lonely, but after that things soon get better.' },
      { para: true, t: '{{An deiner Stelle würde ich|ch-d23-an-deiner-stelle-wuerde-ich}} nicht sofort zusagen, sondern erst einmal ein Wochenende hinfahren.', ru: 'На твоём месте я бы не соглашался сразу, а сначала съездил туда на выходные.', en: 'If I were you, I wouldn’t say yes straight away but go there for a weekend first.' },
      { t: '{{Hast du schon mal daran gedacht,|ch-d23-hast-du-schon-mal-daran-gedacht}} dein künftiges Team vorher kennenzulernen?', ru: 'Ты не думала заранее познакомиться со своей будущей командой?', en: 'Have you ever thought about meeting your future team beforehand?' },
      { t: '{{Es schadet nicht,|ch-w7-es-schadet-nicht-zu}} danach zu fragen.', ru: 'Спросить об этом не помешает.', en: 'There’s no harm in asking.' },
      { t: 'Und wenn du auf der Heimfahrt im Zug sitzt und am liebsten gleich wieder umkehren würdest, dann {{hör auf dein Bauchgefühl|ch-w7-hoer-auf-dein-bauchgefuehl}}.', ru: 'А если по дороге домой тебе захочется тут же повернуть обратно в Лейпциг, прислушайся к своей интуиции.', en: 'And if you’re on the train home and feel like turning straight back, trust your gut feeling.' },
      { para: true, t: 'Ruf mich an, wenn du reden möchtest!', ru: 'Звони, если захочешь поговорить!', en: 'Give me a ring if you feel like talking!' },
      { para: true, t: 'Liebe Grüße', ru: 'Обнимаю,', en: 'Love,' },
      { t: 'Tobias', ru: 'Тобиас', en: 'Tobias' }
    ],
    notes: [
      { ru: 'Личное письмо начинается с реакции на письмо подруги, а не сразу с совета.', en: 'A personal email starts by reacting to the friend’s message, not with the advice itself.' },
      { ru: 'Плюсы и минусы стоят в одном абзаце, поворот отмечен словом Andererseits.', en: 'Pros and cons share one paragraph, and Andererseits marks the turn.' },
      { ru: 'Совет смягчён: «An deiner Stelle würde ich …», вопрос «Hast du schon mal daran gedacht, …?». Решение остаётся за Леной.', en: 'The advice is softened: “An deiner Stelle würde ich …”, the question “Hast du schon mal daran gedacht, …?”. The decision stays with Lena.' },
      { ru: 'Стиль разговорный: du, восклицания, «erst einmal», «Ruf mich an». В официальном письме всего этого не было бы.', en: 'The style is informal: du, exclamation marks, “erst einmal”, “Ruf mich an”. None of this would fit a formal letter.' }
    ]
  },
  {
    tab: 'chunks', topic: 'complain', id: 'de-mt-reklamation', level: 'B2', kind: 'complaint',
    title: { de: 'Reklamation: der falsche Schreibtisch', ru: 'Рекламация: не тот письменный стол', en: 'Complaint: the wrong desk' },
    task: { de: 'Sie haben online einen Schreibtisch bestellt, aber die Lieferung kam zu spät, und die Tischplatte ist beschädigt. Schreiben Sie an den Kundenservice: Beschreiben Sie das Problem, sagen Sie, was Sie erwarten, und setzen Sie eine Frist (ca. 130 Wörter).', ru: 'Вы заказали в интернете письменный стол, но его доставили с опозданием, а столешница повреждена. Напишите в службу поддержки: опишите проблему, скажите, чего вы ждёте, и назовите срок (около 130 слов).', en: 'You ordered a desk online, but it was delivered late and the top is damaged. Write to customer service: describe the problem, say what you expect and set a deadline (about 130 words).' },
    phrases: ['ch-complain-beschweren', 'ch-w2-trotz-mehrfacher-nachfrage', 'ch-complain-erwarte', 'ch3-complain-rueckerstattung-betrags', 'ch-w2-entspricht-nicht-vereinbarung', 'ch-w7-so-habe-ich-mir-das-nicht-vorgestellt'],
    sentences: [
      { t: 'Betreff: Beschädigter Schreibtisch, Bestellung 48217', ru: 'Тема: повреждённый письменный стол, заказ 48217', en: 'Subject: Damaged desk, order 48217' },
      { para: true, t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа!', en: 'Dear Sir or Madam,' },
      { para: true, t: 'am 3. Februar habe ich bei Ihnen den Schreibtisch „Nordkap“ zum Preis von 289 Euro bestellt.', ru: '3 февраля я заказала у вас письменный стол «Нордкап» за 289 евро.', en: 'On 3 February I ordered the “Nordkap” desk from you at a price of 289 euros.' },
      { t: 'Zugesagt war die Lieferung innerhalb einer Woche, tatsächlich kam sie erst am 27. Februar.', ru: 'Вы обещали доставить его в течение недели, а привезли только 27 февраля.', en: 'Delivery was promised within a week, but it did not actually arrive until 27 February.' },
      { para: true, t: 'Beim Auspacken habe ich außerdem festgestellt, dass die Tischplatte einen etwa zehn Zentimeter langen Riss hat.', ru: 'Кроме того, распаковывая стол, я обнаружила на столешнице трещину длиной около десяти сантиметров.', en: 'When unpacking it, I also found that the desk top has a crack about ten centimetres long.' },
      { t: 'Der Karton war an derselben Stelle eingedrückt, der Schaden ist also vermutlich beim Transport entstanden.', ru: 'Коробка в этом же месте была вмята, так что стол, скорее всего, повредили при перевозке.', en: 'The box was dented in the same place, so the damage was presumably done in transit.' },
      { t: 'Fotos finden Sie im Anhang.', ru: 'Фотографии во вложении.', en: 'Please find photos attached.' },
      { t: '{{Trotz mehrfacher Nachfrage|ch-w2-trotz-mehrfacher-nachfrage}} bei Ihrer Hotline konnte mir bisher niemand weiterhelfen.', ru: 'Я несколько раз звонила на вашу горячую линию, но помочь мне пока никто не смог.', en: 'Although I have called your hotline several times, nobody has been able to help me so far.' },
      { para: true, t: '{{Ich erwarte, dass|ch-complain-erwarte}} Sie mir bis zum 15. März eine neue Tischplatte liefern und die beschädigte kostenlos abholen.', ru: 'Я рассчитываю, что до 15 марта вы доставите новую столешницу и бесплатно заберёте повреждённую.', en: 'I expect you to deliver a new desk top by 15 March and to collect the damaged one free of charge.' },
      { t: 'Sollte das nicht möglich sein, {{bitte ich um eine Rückerstattung|ch3-complain-rueckerstattung-betrags}} des vollen Kaufpreises.', ru: 'Если это невозможно, прошу вернуть полную стоимость.', en: 'Should this not be possible, I would ask for a refund of the full purchase price.' },
      { para: true, t: 'Mit freundlichen Grüßen', ru: 'С уважением,', en: 'Yours faithfully,' },
      { t: 'Miriam Falk', ru: 'Мириам Фальк', en: 'Miriam Falk' }
    ],
    notes: [
      { ru: 'Факты идут по порядку: что и когда заказано, что обещано, что пришло. Номер заказа стоит уже в теме письма.', en: 'The facts come in order: what was ordered and when, what was promised, what arrived. The order number is already in the subject line.' },
      { ru: 'Тон деловой, без обвинений: «festgestellt», «vermutlich beim Transport entstanden». Так письмо убеждает лучше, чем злость.', en: 'The tone is factual, with no accusations: “festgestellt”, “vermutlich beim Transport entstanden”. That convinces more than anger does.' },
      { ru: 'Требование конкретное, с датой: «bis zum 15. März». Жалобу без срока легко оставить без ответа.', en: 'The demand is specific and has a date: “bis zum 15. März”. Without a deadline a complaint is easy to ignore.' },
      { ru: 'Запасной вариант вводит «Sollte das nicht möglich sein, …»: это вежливое «если», глагол стоит на первом месте.', en: 'The fallback starts with “Sollte das nicht möglich sein, …”, a polite “if” with the verb in first position.' }
    ]
  },
  {
    tab: 'chunks', topic: 'complain', id: 'de-mt-hausverwaltung', level: 'C1', kind: 'complaint',
    title: { de: 'Beschwerde an die Hausverwaltung', ru: 'Жалоба в управляющую компанию', en: 'Complaint to the property management' },
    task: { de: 'In Ihrem Wohnhaus ist seit Wochen der Aufzug defekt, und die Hausverwaltung reagiert kaum. Schreiben Sie im Namen mehrerer Mieter einen formellen Brief: Schildern Sie den Verlauf und die Folgen, und fordern Sie eine Lösung (ca. 170 Wörter).', ru: 'В вашем доме уже несколько недель не работает лифт, а управляющая компания почти не реагирует. Напишите официальное письмо от имени нескольких жильцов: опишите, что происходило и к чему это привело, и потребуйте решить проблему (около 170 слов).', en: 'The lift in your building has been out of order for weeks and the property management hardly responds. Write a formal letter on behalf of several tenants: describe what has happened and what it has led to, and demand a solution (about 170 words).' },
    phrases: ['ch3-complain-bereits-hingewiesen', 'ch3-complain-kann-nicht-bleiben', 'ch3-complain-zeitnahe-loesung', 'ch-w7-ich-behalte-mir-weitere-schritte-vor', 'ch-w7-andernfalls-sehe-ich-mich-gezwungen-zu', 'ch-w7-bezugnehmend-auf-ihr-schreiben-vom-ich'],
    sentences: [
      { t: 'Betreff: Defekter Aufzug in der Lindenstraße 14', ru: 'Тема: неисправный лифт на Линденштрассе, 14', en: 'Subject: Lift out of order at Lindenstraße 14' },
      { para: true, t: 'Sehr geehrte Frau Brandt,', ru: 'Уважаемая госпожа Брандт!', en: 'Dear Ms Brandt,' },
      { para: true, t: 'ich schreibe Ihnen im Namen von elf Mietparteien der Lindenstraße 14.', ru: 'Я пишу вам от имени жильцов одиннадцати квартир дома 14 по Линденштрассе.', en: 'I am writing to you on behalf of eleven households at Lindenstraße 14.' },
      { t: 'Seit dem 8. Januar ist unser Aufzug außer Betrieb.', ru: 'С 8 января наш лифт не работает.', en: 'Our lift has been out of service since 8 January.' },
      { t: '{{Bereits am 10. Januar habe ich auf|ch3-complain-bereits-hingewiesen}} den Defekt {{hingewiesen|r-weisen-hinweisen}}, eine Woche später erhielt ich die Auskunft, ein Ersatzteil sei bestellt.', ru: 'Ещё 10 января я сообщил о поломке, а через неделю мне ответили, что запчасть заказана.', en: 'I reported the fault as early as 10 January; a week later I was informed that a spare part had been ordered.' },
      { t: 'Seither haben wir nichts mehr von Ihnen gehört.', ru: 'С тех пор мы ничего от вас не слышали.', en: 'Since then we have heard nothing more from you.' },
      { para: true, t: 'Für viele Bewohner ist die Lage inzwischen kaum noch zumutbar.', ru: 'Для многих жильцов положение стало почти невыносимым.', en: 'For many residents the situation has become barely tolerable.' },
      { t: 'Eine Nachbarin im obersten Stock ist auf einen Rollator angewiesen und hat ihre Wohnung seit drei Wochen nicht verlassen.', ru: 'Одна соседка с верхнего этажа ходит с ходунками и уже три недели не выходит из квартиры.', en: 'One neighbour on the top floor depends on a wheeled walker and has not left her flat for three weeks.' },
      { t: 'Eine Familie trägt täglich einen Kinderwagen vier Treppen hinauf.', ru: 'Одна семья каждый день поднимает коляску на четыре этажа.', en: 'One family carries a pram up four flights of stairs every day.' },
      { para: true, t: 'Uns ist bewusst, dass sich die Lieferung von Ersatzteilen verzögern kann.', ru: 'Мы понимаем, что с запчастями бывают задержки.', en: 'We are aware that spare parts can be delayed.' },
      { t: 'Nicht nachvollziehbar ist hingegen, dass wir darüber nicht informiert werden.', ru: 'А вот почему нам об этом не сообщают, понять невозможно.', en: 'What we cannot understand, however, is why we are not being told about it.' },
      { t: '{{Wir erwarten daher eine zeitnahe Lösung,|ch3-complain-zeitnahe-loesung}} mindestens aber bis Freitag, den 6. Februar, einen verbindlichen Termin für die Reparatur.', ru: 'Поэтому мы ждём скорого решения или хотя бы точной даты ремонта до пятницы, 6 февраля.', en: 'We therefore expect a prompt solution, or at the very least a firm date for the repair by Friday, 6 February.' },
      { t: 'Bis dahin bitten wir Sie, für die betroffene Nachbarin einen Einkaufsdienst zu organisieren.', ru: 'До этого времени просим организовать для этой соседки доставку продуктов.', en: 'In the meantime, we ask you to arrange a shopping service for the neighbour concerned.' },
      { t: 'Sollte diese Frist ergebnislos verstreichen, {{behalten wir uns weitere Schritte vor|ch-w7-ich-behalte-mir-weitere-schritte-vor}}.', ru: 'Если этот срок пройдёт безрезультатно, мы оставляем за собой право на дальнейшие шаги.', en: 'Should this deadline pass without result, we reserve the right to take further action.' },
      { para: true, t: 'Mit freundlichen Grüßen', ru: 'С уважением,', en: 'Yours sincerely,' },
      { t: 'Henrik Vogt', ru: 'Хенрик Фогт', en: 'Henrik Vogt' }
    ],
    notes: [
      { ru: 'Первый абзац отвечает на вопросы «кто, что, с какого времени». Хронология с датами показывает, что управляющая знала о проблеме.', en: 'The first paragraph answers who, what and since when. The dated timeline shows that the management knew about the problem.' },
      { ru: 'Последствия показаны на двух конкретных примерах. Это сильнее, чем «Die Situation ist schrecklich».', en: 'Two concrete examples show the consequences. That is stronger than “Die Situation ist schrecklich”.' },
      { ru: 'Автор признаёт чужую точку зрения («Uns ist bewusst, dass …») и сразу возражает словом hingegen. Письмо звучит справедливо.', en: 'The writer concedes a point (“Uns ist bewusst, dass …”) and answers it at once with hingegen. This makes the letter sound fair.' },
      { ru: '«ein Ersatzteil sei bestellt»: Konjunktiv I передаёт чужие слова и не подтверждает их.', en: '“ein Ersatzteil sei bestellt”: Konjunktiv I reports what someone said without confirming it.' },
      { ru: 'Угроза остаётся общей: «behalten wir uns weitere Schritte vor». Конкретными юридическими шагами грозят только тогда, когда они проверены.', en: 'The warning stays general: “behalten wir uns weitere Schritte vor”. Only threaten specific legal steps once you have checked them.' }
    ]
  },
  {
    tab: 'chunks', topic: 'interview', id: 'de-mt-bewerbung', level: 'B2', kind: 'application',
    title: { de: 'Bewerbung: Empfang im Hotel', ru: 'Отклик на вакансию: администратор в отеле', en: 'Application: hotel reception' },
    task: { de: 'Sie haben online eine Anzeige gelesen: Ein Hotel sucht Verstärkung für den Empfang. Schreiben Sie ein Bewerbungsschreiben: Nennen Sie Ihre Erfahrung, begründen Sie Ihr Interesse und sagen Sie, ab wann Sie anfangen können (ca. 160 Wörter).', ru: 'Вы увидели в интернете объявление: отель ищет сотрудника на стойку регистрации. Напишите сопроводительное письмо: расскажите об опыте, объясните свой интерес и скажите, когда можете начать (около 160 слов).', en: 'You have read an advert online: a hotel is looking for someone to join its reception team. Write a cover letter: mention your experience, explain why you are interested and say when you can start (about 160 words).' },
    phrases: ['ch-w6-in-meiner-letzten-position-war-ich-fuer-ve', 'ch-w6-was-mich-an-der-stelle-reizt-ist', 'ch-w7-unter-druck-behalte-ich-einen-kuehlen-kopf', 'ch-w7-meine-kuendigungsfrist-betraegt', 'ch-w7-ich-bringe-jahre-erfahrung-in-mit', 'ch-w7-ich-arbeite-mich-schnell-in-neue-themen-ei'],
    sentences: [
      { t: 'Bewerbung als Mitarbeiterin am Empfang', ru: 'Отклик на вакансию администратора отеля', en: 'Application for the position of receptionist' },
      { para: true, t: 'Sehr geehrter Herr Lindner,', ru: 'Уважаемый господин Линднер!', en: 'Dear Mr Lindner,' },
      { para: true, t: 'in Ihrer Anzeige suchen Sie jemanden, der auch um sechs Uhr morgens noch freundlich ist.', ru: 'В объявлении вы ищете человека, который приветлив даже в шесть утра.', en: 'Your advert asks for someone who is still friendly at six in the morning.' },
      { t: 'Das kann ich Ihnen versprechen, denn seit vier Jahren beginnt mein Arbeitstag meistens um halb sechs.', ru: 'Это я могу обещать: уже четыре года мой рабочий день чаще всего начинается в половине шестого.', en: 'I can promise you that, because for the last four years my working day has usually started at half past five.' },
      { para: true, t: '{{In meiner jetzigen Position bin ich für|ch-w6-in-meiner-letzten-position-war-ich-fuer-ve}} das Frühstück und die Gästebetreuung einer Pension mit dreißig Zimmern {{verantwortlich|b1-work-verantwortlich}}.', ru: 'Сейчас я отвечаю за завтраки и обслуживание гостей в пансионе на тридцать номеров.', en: 'In my current job I am responsible for breakfast and guest services at a guest house with thirty rooms.' },
      { t: 'Außerdem nehme ich Buchungen an, schreibe Rechnungen und kläre Beschwerden.', ru: 'Кроме того, я принимаю бронирования, выписываю счета и разбираю жалобы.', en: 'I also take bookings, write invoices and deal with complaints.' },
      { t: '{{Unter Druck behalte ich einen kühlen Kopf|ch-w7-unter-druck-behalte-ich-einen-kuehlen-kopf}}: Als im Sommer das Buchungssystem ausfiel, haben wir zwei Tage lang alles auf Papier erledigt, und kein Gast stand ohne Zimmer da.', ru: 'Под давлением я сохраняю хладнокровие: когда летом отказала система бронирования, мы два дня вели всё на бумаге, и ни один гость не остался без номера.', en: 'I keep a cool head under pressure: when the booking system broke down last summer, we did everything on paper for two days, and no guest was left without a room.' },
      { para: true, t: '{{Was mich an der Stelle reizt, ist|ch-w6-was-mich-an-der-stelle-reizt-ist}} der Kontakt mit Gästen aus aller Welt.', ru: 'В этой работе меня привлекает общение с гостями со всего мира.', en: 'What appeals to me about the job is meeting guests from all over the world.' },
      { t: 'Neben Deutsch spreche ich fließend Englisch und Polnisch, was ich in der Pension nur selten nutzen kann.', ru: 'Кроме немецкого, я свободно говорю по-английски и по-польски, но в пансионе это редко пригождается.', en: 'Besides German, I speak fluent English and Polish, which I rarely have a chance to use at the guest house.' },
      { para: true, t: '{{Meine Kündigungsfrist beträgt|ch-w7-meine-kuendigungsfrist-betraegt}} vier Wochen, ich könnte also ab dem 1. Mai bei Ihnen anfangen.', ru: 'Об уходе я должна предупредить за четыре недели, так что начать у вас могла бы с 1 мая.', en: 'My notice period is four weeks, so I could start working for you from 1 May.' },
      { t: 'Über eine Einladung zu einem persönlichen Gespräch freue ich mich.', ru: 'Буду рада приглашению на личную встречу.', en: 'I would be pleased to be invited to an interview.' },
      { para: true, t: 'Mit freundlichen Grüßen', ru: 'С уважением,', en: 'Yours sincerely,' },
      { t: 'Anna Sobczak', ru: 'Анна Собчак', en: 'Anna Sobczak' }
    ],
    notes: [
      { ru: 'Первое предложение отвечает на текст объявления. «Hiermit bewerbe ich mich …» правильно, но так начинают почти все.', en: 'The opening picks up something from the advert. “Hiermit bewerbe ich mich …” is correct, but almost everyone starts that way.' },
      { ru: 'Средняя часть подтверждает качества примером: сначала «behalte ich einen kühlen Kopf», потом случай с системой бронирования.', en: 'The middle part proves a quality with an example: first “behalte ich einen kühlen Kopf”, then the story of the booking system.' },
      { ru: 'Мотивация связана с пользой для отеля: языки, которые там пригодятся.', en: 'The motivation is linked to what the hotel gains: languages it can use.' },
      { ru: 'В конце практическая информация (срок увольнения, дата начала) и уверенное «freue ich mich», без «würde ich mich freuen».', en: 'It ends with practical details (notice period, start date) and a confident “freue ich mich” rather than “würde ich mich freuen”.' }
    ]
  },
  {
    tab: 'chunks', topic: 'apologising', id: 'de-mt-entschuldigung', level: 'B2', kind: 'email',
    title: { de: 'Entschuldigung bei einem Kollegen', ru: 'Извинение перед коллегой', en: 'Apology to a colleague' },
    task: { de: 'Sie haben in einer Besprechung einen Kollegen vor allen kritisiert, und zwar zu Unrecht. Schreiben Sie ihm eine E-Mail: Entschuldigen Sie sich, erklären Sie kurz, was passiert ist, und sagen Sie, wie Sie die Sache wiedergutmachen wollen (ca. 100 Wörter).', ru: 'На совещании вы при всех раскритиковали коллегу, причём несправедливо. Напишите ему: извинитесь, коротко объясните, что произошло, и скажите, как хотите всё исправить (около 100 слов).', en: 'In a meeting you criticised a colleague in front of everyone, and you were wrong. Write him an email: apologise, briefly explain what happened and say how you want to put things right (about 100 words).' },
    phrases: ['ch-w7-ich-moechte-mich-fuer-entschuldigen', 'ch-w7-da-habe-ich-mich-im-ton-vergriffen', 'ch-w7-das-haette-nicht-passieren-duerfen', 'ch-w7-das-war-mein-fehler', 'ch-w7-wie-kann-ich-das-wiedergutmachen', 'ch-w7-es-kommt-nicht-wieder-vor'],
    sentences: [
      { t: 'Betreff: Heute Vormittag', ru: 'Тема: сегодняшнее утро', en: 'Subject: This morning' },
      { para: true, t: 'Hallo Marek,', ru: 'Привет, Марек!', en: 'Hi Marek,' },
      { para: true, t: '{{ich möchte mich für|ch-w7-ich-moechte-mich-fuer-entschuldigen}} meinen Auftritt in der Besprechung heute Vormittag entschuldigen.', ru: 'Хочу извиниться за своё поведение на сегодняшнем утреннем совещании.', en: 'I’d like to apologise for the way I behaved in this morning’s meeting.' },
      { t: 'Ich habe vor allen gesagt, du hättest die Zahlen zu spät geschickt.', ru: 'Я при всех сказала, что ты слишком поздно прислал цифры.', en: 'I said in front of everyone that you had sent the figures too late.' },
      { t: 'Das stimmt nicht: Deine Mail kam schon am Montag, ich hatte sie nur übersehen.', ru: 'Это неправда: твоё письмо пришло ещё в понедельник, я его просто не заметила.', en: 'That’s not true: your email came on Monday, and I had simply overlooked it.' },
      { t: '{{Das hätte nicht passieren dürfen.|ch-w7-das-haette-nicht-passieren-duerfen}}', ru: 'Этого не должно было случиться.', en: 'That should never have happened.' },
      { para: true, t: 'Dass ich unter Zeitdruck stand, erklärt vielleicht meine schlechte Laune, aber es rechtfertigt sie nicht.', ru: 'Моё плохое настроение, может быть, и объясняется спешкой, но это меня не оправдывает.', en: 'Being short of time may explain my bad mood, but it doesn’t excuse it.' },
      { t: '{{Außerdem habe ich mich im Ton vergriffen|ch-w7-da-habe-ich-mich-im-ton-vergriffen}}, und das tut mir besonders leid.', ru: 'К тому же я выбрала неподходящий тон, и об этом особенно жалею.', en: 'I also took completely the wrong tone, and I’m especially sorry about that.' },
      { para: true, t: 'In der nächsten Besprechung werde ich das vor dem ganzen Team richtigstellen.', ru: 'На следующем совещании я при всей команде скажу, что ошиблась.', en: 'I’ll set the record straight in front of the whole team at the next meeting.' },
      { t: 'Und falls du magst, lade ich dich morgen zum Mittagessen ein.', ru: 'А если хочешь, завтра приглашаю тебя на обед.', en: 'And if you like, lunch is on me tomorrow.' },
      { para: true, t: 'Viele Grüße', ru: 'Всего доброго,', en: 'Best wishes,' },
      { t: 'Sophie', ru: 'Софи', en: 'Sophie' }
    ],
    notes: [
      { ru: 'Извинение стоит в первом предложении, без долгого вступления.', en: 'The apology comes in the very first sentence, with no long lead-in.' },
      { ru: 'Ошибка названа точно: что было сказано и почему это неверно. «Falls ich dich verletzt habe» прозвучало бы как отговорка.', en: 'The mistake is named exactly: what was said and why it was wrong. “Falls ich dich verletzt habe” would sound like an excuse.' },
      { ru: 'Объяснение короткое и не становится оправданием: «erklärt vielleicht …, aber es rechtfertigt sie nicht».', en: 'The explanation is short and does not turn into a justification: “erklärt vielleicht …, aber es rechtfertigt sie nicht”.' },
      { ru: 'Критика прозвучала при всех, поэтому и исправление обещано при всех.', en: 'The criticism was public, so the correction is promised in public too.' }
    ]
  },
  {
    tab: 'chunks', topic: 'declining', id: 'de-mt-absage', level: 'B2', kind: 'letter',
    title: { de: 'Absage nach zwei Gesprächen', ru: 'Отказ от предложения о работе', en: 'Turning down a job offer' },
    task: { de: 'Eine Firma hat Ihnen nach zwei Gesprächen eine Stelle angeboten, aber Sie haben sich für eine andere entschieden. Schreiben Sie eine höfliche Absage: Bedanken Sie sich, nennen Sie einen Grund und lassen Sie die Tür offen (ca. 100 Wörter).', ru: 'После двух собеседований фирма предложила вам место, но вы выбрали другое. Напишите вежливый отказ: поблагодарите, назовите причину и сохраните возможность вернуться к разговору (около 100 слов).', en: 'After two interviews a company has offered you a job, but you have decided on a different one. Write a polite refusal: say thank you, give a reason and keep the door open (about 100 words).' },
    phrases: ['ch-w7-nach-reiflicher-ueberlegung-habe-ich-mich', 'ch-w6-ich-weiss-ihr-angebot-zu-schaetzen-aber', 'ch-w6-vielleicht-ergibt-sich-ein-andermal-eine-g', 'ch-w6-bitte-haben-sie-verstaendnis-dafuer-dass', 'ch-w7-ich-muss-sie-leider-enttaeuschen'],
    sentences: [
      { t: 'Betreff: Ihr Angebot vom 12. Mai', ru: 'Тема: ваше предложение от 12 мая', en: 'Subject: Your offer of 12 May' },
      { para: true, t: 'Sehr geehrte Frau Dr. Seidel,', ru: 'Уважаемая госпожа Зайдель!', en: 'Dear Dr Seidel,' },
      { para: true, t: 'vielen Dank für Ihr Angebot und für die beiden offenen und angenehmen Gespräche.', ru: 'Большое спасибо за предложение и за два открытых и приятных разговора.', en: 'Thank you very much for your offer and for two open and pleasant conversations.' },
      { t: 'Besonders beeindruckt hat mich, wie viel Zeit sich Ihr Team für meine Fragen genommen hat.', ru: 'Меня особенно впечатлило, сколько времени ваша команда уделила моим вопросам.', en: 'I was particularly impressed by how much time your team took for my questions.' },
      { para: true, t: '{{Nach reiflicher Überlegung habe ich mich|ch-w7-nach-reiflicher-ueberlegung-habe-ich-mich}} dennoch für eine Stelle bei einem anderen Unternehmen {{entschieden|r5-scheiden-entscheiden}}.', ru: 'Тем не менее после долгих размышлений я решил пойти в другую компанию.', en: 'After careful consideration, I have nevertheless decided on a position with another company.' },
      { t: 'Ausschlaggebend war, dass ich dort in Teilzeit arbeiten und mich an zwei Nachmittagen pro Woche um meinen Vater kümmern kann.', ru: 'Решающим стало то, что там я смогу работать неполный день и два раза в неделю после обеда ухаживать за отцом.', en: 'The deciding factor was that I can work part-time there and look after my father two afternoons a week.' },
      { para: true, t: 'Die Entscheidung ist mir nicht leichtgefallen.', ru: 'Это решение далось мне нелегко.', en: 'It was not an easy decision.' },
      { t: '{{Vielleicht ergibt sich ein andermal eine Gelegenheit|ch-w6-vielleicht-ergibt-sich-ein-andermal-eine-g}}, zusammenzuarbeiten; ich würde mich darüber freuen.', ru: 'Возможно, когда-нибудь ещё представится случай поработать вместе, я был бы этому рад.', en: 'Perhaps there will be another opportunity to work together; I would be delighted.' },
      { para: true, t: 'Mit freundlichen Grüßen', ru: 'С уважением,', en: 'Yours sincerely,' },
      { t: 'David Okafor', ru: 'Дэвид Окафор', en: 'David Okafor' }
    ],
    notes: [
      { ru: 'Сначала благодарность, и конкретная: за что именно. Отказ стоит только во втором абзаце.', en: 'Thanks come first, and they are specific about what for. The refusal follows only in the second paragraph.' },
      { ru: 'Сам отказ сформулирован ясно, одним предложением. Читателю не нужно гадать, это «да» или «нет».', en: 'The refusal itself is clear and takes one sentence. The reader does not have to guess whether it is a yes or a no.' },
      { ru: 'Причина касается автора, а не недостатков фирмы: «Ausschlaggebend war, dass ich dort …».', en: 'The reason is about the writer, not about the company’s weaknesses: “Ausschlaggebend war, dass ich dort …”.' },
      { ru: 'Конец оставляет дверь открытой, но ничего не обещает.', en: 'The ending keeps the door open without promising anything.' }
    ]
  },
  {
    tab: 'chunks', topic: 'essay', id: 'de-mt-handy', level: 'B2', kind: 'essay',
    title: { de: 'Handyverbot an Schulen?', ru: 'Запретить телефоны в школе?', en: 'Should phones be banned at school?' },
    task: { de: 'An vielen Schulen wird über ein Handyverbot gestritten. Schreiben Sie einen kurzen Aufsatz: Nennen Sie Argumente dafür und dagegen und begründen Sie Ihre eigene Meinung (ca. 150 Wörter).', ru: 'Во многих школах спорят о запрете телефонов. Напишите короткое сочинение: приведите аргументы за и против и обоснуйте своё мнение (около 150 слов).', en: 'Many schools are arguing about a ban on mobile phones. Write a short essay: give arguments for and against and explain your own opinion (about 150 words).' },
    phrases: ['ch-d23-es-stellt-sich-die-frage-ob', 'ch-d23-ein-wichtiges-argument-fuer-ist-dass', 'ch-d23-hinzu-kommt-dass', 'ch-d23-dagegen-spricht-dass', 'ch-d23-zwar-aber', 'ch-d23-nach-abwaegung-aller-argumente'],
    sentences: [
      { t: 'Kaum ein Thema sorgt beim Elternabend für so viel Streit wie das Handy.', ru: 'Мало что вызывает на родительских собраниях столько споров, как телефон.', en: 'Hardly any topic causes as much argument at parents’ evenings as the mobile phone.' },
      { t: '{{Es stellt sich die Frage, ob|ch-d23-es-stellt-sich-die-frage-ob}} Schulen es ganz verbieten sollten.', ru: 'Возникает вопрос, должны ли школы полностью его запретить.', en: 'The question arises whether schools should ban it completely.' },
      { para: true, t: '{{Ein wichtiges Argument für ein Verbot ist, dass|ch-d23-ein-wichtiges-argument-fuer-ist-dass}} Handys ablenken.', ru: 'Важный аргумент в пользу запрета: телефоны отвлекают.', en: 'One important argument for a ban is that phones are distracting.' },
      { t: 'Wer im Unterricht auf eine Nachricht wartet, hört nur mit halbem Ohr zu.', ru: 'Кто на уроке ждёт сообщения, слушает вполуха.', en: 'Anyone waiting for a message in class is only half listening.' },
      { t: '{{Hinzu kommt, dass|ch-d23-hinzu-kommt-dass}} auf manchen Schulhöfen kaum noch gespielt oder geredet wird, weil alle auf einen Bildschirm schauen.', ru: 'К тому же во дворах некоторых школ почти не играют и не разговаривают, потому что все смотрят в экран.', en: 'What is more, in some playgrounds there is hardly any playing or talking left because everyone is looking at a screen.' },
      { para: true, t: '{{Dagegen spricht, dass|ch-d23-dagegen-spricht-dass}} Jugendliche den Umgang mit dem Handy irgendwo lernen müssen.', ru: 'Но есть и довод против: подростки где-то должны учиться обращаться с телефоном.', en: 'Against this, young people have to learn how to handle their phones somewhere.' },
      { t: 'Ein Gerät, das morgens eingeschlossen wird, verschwindet ja nicht aus ihrem Leben.', ru: 'Если телефон утром запирают в шкаф, из их жизни он не исчезает.', en: 'A device that is locked away in the morning does not disappear from their lives, after all.' },
      { t: 'Außerdem lässt es sich im Unterricht sinnvoll einsetzen, etwa zum Nachschlagen oder zum Filmen eines Experiments.', ru: 'Кроме того, на уроке от него может быть польза: например, что-то найти или снять опыт на видео.', en: 'It can also be put to good use in lessons, for example to look things up or film an experiment.' },
      { para: true, t: 'Meiner Ansicht nach braucht es deshalb eine Regel statt eines Verbots.', ru: 'Поэтому я считаю, что нужны правила, а не запрет.', en: 'In my view, therefore, we need a rule rather than a ban.' },
      { t: 'In den Pausen bleibt das Handy in der Tasche, im Unterricht kommt es nur heraus, wenn die Lehrkraft es erlaubt.', ru: 'На переменах телефон остаётся в сумке, а на уроке его достают только с разрешения учителя.', en: 'At break time the phone stays in the bag; in lessons it only comes out when the teacher allows it.' },
      { t: 'Eine solche Regel ist {{zwar|ch-d23-zwar-aber}} mühsamer zu kontrollieren, aber sie traut den Jugendlichen etwas zu.', ru: 'Проследить за этим, правда, труднее, зато такое правило показывает подросткам, что им доверяют.', en: 'Such a rule may be harder to enforce, but it shows young people that they are trusted.' }
    ],
    notes: [
      { ru: 'Схема классическая: вступление с вопросом, аргументы за, аргументы против, своё мнение. На каждый шаг один абзац.', en: 'The plan is classic: an introduction with a question, arguments for, arguments against, your own opinion. Each step gets one paragraph.' },
      { ru: 'Каждый аргумент сразу подкреплён примером из жизни: сообщение на уроке, школьный двор, опыт.', en: 'Every argument is backed at once by an example from real life: a message in class, the playground, an experiment.' },
      { ru: 'Связки ведут читателя: Hinzu kommt, dass … добавляет, Dagegen spricht, dass … поворачивает, deshalb делает вывод.', en: 'Linking phrases guide the reader: Hinzu kommt, dass … adds, Dagegen spricht, dass … turns, deshalb concludes.' },
      { ru: 'Мнение появляется только в конце и вытекает из обеих сторон. Последнее предложение с zwar … aber признаёт слабое место.', en: 'The opinion comes only at the end and grows out of both sides. The last sentence uses zwar … aber to admit a weak point.' }
    ]
  },
  {
    tab: 'chunks', topic: 'essay', id: 'de-mt-autofrei', level: 'C1', kind: 'essay',
    title: { de: 'Autofreie Innenstadt', ru: 'Центр города без машин', en: 'A car-free city centre' },
    task: { de: '„Innenstädte sollten für Autos gesperrt werden.“ Nehmen Sie in einem Aufsatz Stellung zu dieser Forderung. Gehen Sie auch auf Gegenargumente ein (ca. 180 Wörter).', ru: '«Центры городов нужно закрыть для машин». Выскажите в сочинении своё мнение об этом требовании. Разберите и контраргументы (около 180 слов).', en: '“City centres should be closed to cars.” Write an essay giving your opinion on this demand. Deal with counter-arguments as well (about 180 words).' },
    phrases: ['ch-w7-befuerworter-argumentieren-dass', 'ch-w7-kritiker-wenden-ein-dass', 'ch-w6-unbestritten-ist-dass', 'ch-w7-dabei-darf-nicht-ausser-acht-gelassen-werd', 'ch-w7-dies-wirft-die-frage-auf-inwiefern', 'ch-w7-aus-den-genannten-gruenden'],
    sentences: [
      { t: 'Wer an einem Samstag einen Parkplatz in der Innenstadt sucht, wünscht sich die Autos der anderen weg.', ru: 'Кто в субботу ищет место для парковки в центре, мечтает, чтобы исчезли машины всех остальных.', en: 'Anyone looking for a parking space in town on a Saturday wishes everyone else’s cars away.' },
      { t: 'Aus diesem Wunsch ist eine politische Forderung geworden: Die Zentren sollen autofrei werden.', ru: 'Из этого желания выросло политическое требование: в центре не должно быть машин.', en: 'That wish has turned into a political demand: city centres should become car-free.' },
      { para: true, t: '{{Unbestritten ist, dass|ch-w6-unbestritten-ist-dass}} Straßen ohne Verkehr angenehmer sind.', ru: 'Никто не спорит, что улицы без машин приятнее.', en: 'It is undisputed that streets without traffic are more pleasant.' },
      { t: 'Es ist leiser, die Luft ist besser, und wo früher Blech stand, ist Platz für Bäume und Tische.', ru: 'Там тише, воздух чище, а где раньше стояли машины, есть место для деревьев и столиков.', en: 'It is quieter, the air is better, and where there used to be metal there is room for trees and tables.' },
      { t: '{{Befürworter argumentieren zudem, dass|ch-w7-befuerworter-argumentieren-dass}} Menschen, die zu Fuß unterwegs sind, eher stehen bleiben, sich umsehen und spontan etwas kaufen.', ru: 'Сторонники говорят ещё и о том, что пешеходы чаще останавливаются, осматриваются и спонтанно что-нибудь покупают.', en: 'Supporters also argue that people on foot are more likely to stop, look around and buy something on impulse.' },
      { para: true, t: '{{Kritiker wenden ein, dass|ch-w7-kritiker-wenden-ein-dass}} viele Kunden aus dem Umland kommen, wo der Bus nur zweimal am Tag fährt.', ru: 'Критики возражают: многие покупатели приезжают из окрестностей, где автобус ходит всего два раза в день.', en: 'Critics object that many customers come from the surrounding area, where the bus runs only twice a day.' },
      { t: 'Dieser Einwand ist ernst zu nehmen.', ru: 'К этому возражению нужно отнестись серьёзно.', en: 'This objection has to be taken seriously.' },
      { t: '{{Auch darf nicht außer Acht gelassen werden, dass|ch-w7-dabei-darf-nicht-ausser-acht-gelassen-werd}} Handwerker, Lieferdienste und Menschen mit Behinderung auf ein Fahrzeug angewiesen sind.', ru: 'Нельзя упускать из виду и то, что мастерам, службам доставки и людям с инвалидностью машина необходима.', en: 'Nor should it be forgotten that tradespeople, delivery services and people with disabilities depend on a vehicle.' },
      { para: true, t: 'Allerdings sprechen diese Punkte weniger gegen das Ziel als gegen eine überstürzte Umsetzung.', ru: 'Однако всё это говорит не столько против цели, сколько против спешки.', en: 'However, these points count less against the goal than against rushing it.' },
      { t: 'Eine Stadt, die zuerst Parkplätze am Rand, einen dichteren Bustakt und klare Ausnahmen schafft, kann danach die Straßen sperren, ohne jemanden auszuschließen.', ru: 'Город, который сначала создаст парковки на окраине, пустит больше автобусов и чётко определит исключения, сможет потом закрыть улицы, никого не ущемляя.', en: 'A city that first provides car parks on the outskirts, more frequent buses and clear exemptions can then close its streets without excluding anyone.' },
      { t: 'Wer dagegen mit dem Verbotsschild beginnt, darf sich über Widerstand nicht wundern.', ru: 'А кто начинает с запрещающего знака, пусть не удивляется сопротивлению.', en: 'Those who start with the no-entry sign, by contrast, should not be surprised by resistance.' },
      { para: true, t: '{{Aus den genannten Gründen|ch-w7-aus-den-genannten-gruenden}} halte ich die Forderung für richtig, die Reihenfolge der Schritte aber für entscheidend.', ru: 'По этим причинам я считаю требование верным, но решающим мне кажется порядок шагов.', en: 'For the reasons given, I consider the demand right but the order of the steps crucial.' }
    ],
    notes: [
      { ru: 'Вступление начинается со сценки, а не с «Heutzutage». Второе предложение чётко называет тему.', en: 'The introduction opens with a small scene rather than “Heutzutage”. The second sentence states the topic clearly.' },
      { ru: 'Чужие мнения отделены от своего: «Befürworter argumentieren …», «Kritiker wenden ein …».', en: 'Other people’s views are kept apart from the writer’s own: “Befürworter argumentieren …”, “Kritiker wenden ein …”.' },
      { ru: 'Контраргумент сначала признан («ist ernst zu nehmen»), а потом поставлен на место: «weniger gegen das Ziel als gegen …».', en: 'The counter-argument is first accepted (“ist ernst zu nehmen”) and then put into perspective: “weniger gegen das Ziel als gegen …”.' },
      { ru: 'Вывод не повторяет аргументы, а уточняет позицию: да, но в правильном порядке.', en: 'The conclusion does not repeat the arguments; it sharpens the position: yes, but in the right order.' },
      { ru: 'Факты в сочинении должны быть общеизвестными. Точные цифры приводят, только если есть источник.', en: 'Facts in an essay should be common knowledge. Only give exact figures if you have a source.' }
    ]
  },
  {
    tab: 'chunks', topic: 'summarising', id: 'de-mt-kaufhaus', level: 'C1', kind: 'summary',
    title: { de: 'Zusammenfassung: Was tun mit dem alten Kaufhaus?', ru: 'Краткое изложение: что делать со старым универмагом?', en: 'Summary: What to do with the old department store?' },
    task: { de: 'Lesen Sie den Text „Was tun mit dem alten Kaufhaus?“ und fassen Sie ihn in eigenen Worten zusammen. Ihre Meinung gehört nicht hinein (ca. 120 Wörter).', ru: 'Прочитайте текст «Was tun mit dem alten Kaufhaus?» и изложите его кратко своими словами. Своё мнение не высказывайте (около 120 слов).', en: 'Read the text “Was tun mit dem alten Kaufhaus?” and summarise it in your own words. Leave out your own opinion (about 120 words).' },
    source: 'de-lt-kaufhaus',
    phrases: ['ch-w7-der-artikel-befasst-sich-mit', 'ch-w7-im-weiteren-verlauf-geht-es-um', 'ch-w6-im-mittelpunkt-steht-die-frage-ob', 'ch-w7-die-kernaussage-lautet', 'ch-w6-festzuhalten-bleibt-dass'],
    sentences: [
      { t: '{{Der Bericht befasst sich mit|ch-w7-der-artikel-befasst-sich-mit}} der Umnutzung eines ehemaligen Kaufhauses, das sechs Jahre lang leer stand und in schlechtem Zustand war.', ru: 'В репортаже речь идёт о новой жизни бывшего универмага, который шесть лет пустовал и был в плохом состоянии.', en: 'The report deals with the conversion of a former department store that stood empty for six years and was in poor condition.' },
      { t: 'Zunächst wird beschrieben, wie das Gebäude heute genutzt wird: Es gibt dort einen Markt mit Produkten aus der Region und die Stadtbibliothek, ganz oben entstehen Wohnungen.', ru: 'Сначала описано, как здание используют сейчас: там работают рынок с местными продуктами и городская библиотека, а наверху строят квартиры.', en: 'It first describes how the building is used today: it houses a market with local produce and the city library, and flats are being built at the top.' },
      { para: true, t: '{{Im weiteren Verlauf geht es um|ch-w7-im-weiteren-verlauf-geht-es-um}} die Vorgeschichte.', ru: 'Дальше речь идёт о предыстории.', en: 'It then turns to the background.' },
      { t: 'Ein Investor hatte an derselben Stelle ein Bürohochhaus geplant, scheiterte jedoch am Bebauungsplan.', ru: 'Инвестор хотел построить на этом месте офисную высотку, но этому помешал план застройки.', en: 'An investor had planned an office tower on the same site but was defeated by the local development plan.' },
      { t: 'Daraufhin erwarb die Stadt das Gebäude.', ru: 'После этого здание купил город.', en: 'The city then acquired the building.' },
      { t: 'Dieser Kauf ist bis heute umstritten: Eine Stadträtin hätte das Geld lieber in Schulen investiert, während der Architekt darauf verweist, dass ein Neubau nicht billiger gewesen wäre und auch Leerstand Geld kostet.', ru: 'Об этой покупке спорят до сих пор: одна из депутатов городского совета предпочла бы вложить деньги в школы, а архитектор напоминает, что новое здание вышло бы не дешевле и что простой тоже стоит денег.', en: 'The purchase is still controversial today: a city councillor would rather have invested the money in schools, while the architect points out that a new building would not have been cheaper and that empty buildings cost money too.' },
      { para: true, t: 'Am Ende deutet der Text an, dass das Haus zwar nicht schön ist, von den Bürgern aber angenommen wird.', ru: 'В конце текст даёт понять, что красивым здание не назовёшь, но горожане его приняли.', en: 'The text ends by suggesting that the building may not be beautiful but is accepted by local people.' }
    ],
    notes: [
      { ru: 'Первое предложение называет вид текста и тему. Здесь автор исходного текста неизвестен, поэтому «Der Bericht befasst sich mit …».', en: 'The first sentence names the type of text and its topic. The author is not given here, hence “Der Bericht befasst sich mit …”.' },
      { ru: 'Изложение идёт в настоящем времени: «wird beschrieben», «deutet … an». Прошедшее нужно только для предыстории.', en: 'A summary is written in the present: “wird beschrieben”, “deutet … an”. Past tenses are only for the background events.' },
      { ru: 'Детали выпущены: эскалатор с подушками, берёзы, помидоры. Остаётся то, без чего текст непонятен.', en: 'Details are left out: the escalator with cushions, the birch trees, the tomatoes. What stays is what the reader needs to understand the text.' },
      { ru: 'Прямая речь пересказана своими словами: из цитаты про две школы получилось «hätte das Geld lieber in Schulen investiert».', en: 'Direct speech is reworded: the quotation about two schools becomes “hätte das Geld lieber in Schulen investiert”.' }
    ]
  },
  {
    tab: 'chunks', topic: 'trends', id: 'de-mt-arbeitsweg', level: 'B2', kind: 'chart',
    title: { de: 'Grafik: Der Weg zur Arbeit', ru: 'График: дорога на работу', en: 'Chart: the way to work' },
    task: { de: 'Die Grafik zeigt, wie die Beschäftigten einer erfundenen Firma zur Arbeit kommen. Beschreiben Sie die wichtigsten Veränderungen zwischen 2015 und 2025 und nennen Sie einen möglichen Grund (ca. 130 Wörter).', ru: 'График показывает, как сотрудники вымышленной фирмы добираются на работу. Опишите самые важные изменения между 2015 и 2025 годом и назовите возможную причину (около 130 слов).', en: 'The chart shows how the employees of an invented company get to work. Describe the most important changes between 2015 and 2025 and suggest a possible reason (about 130 words).' },
    figures: { title: 'Wie kommen Sie meistens zur Arbeit? (Anteil der Befragten)', unit: '%', series: ['2015', '2025'], rows: [['Auto', 62, 41], ['Bus und Bahn', 21, 23], ['Fahrrad', 9, 24], ['zu Fuß', 8, 12]] },
    phrases: ['ch-w7-aus-der-grafik-geht-hervor-dass', 'ch-w6-ist-auf-zurueckgegangen', 'ch-w7-verglichen-mit', 'ch-w7-ein-grund-dafuer-duerfte-sein', 'ch-w6-die-zahl-der-ist-um-prozent-gestiegen', 'ch-w7-der-trend-geht-hin-zu'],
    sentences: [
      { t: 'Die Grafik zeigt, wie die Beschäftigten einer Firma in den Jahren 2015 und 2025 zur Arbeit gekommen sind.', ru: 'График показывает, как сотрудники одной фирмы добирались на работу в 2015 и 2025 годах.', en: 'The chart shows how a company’s employees got to work in 2015 and 2025.' },
      { t: 'Angegeben sind die Anteile in Prozent.', ru: 'Доли указаны в процентах.', en: 'The shares are given as percentages.' },
      { para: true, t: '{{Aus der Grafik geht hervor, dass|ch-w7-aus-der-grafik-geht-hervor-dass}} das Auto noch immer an erster Stelle steht, aber deutlich an Bedeutung verloren hat.', ru: 'Из графика видно, что машина по-прежнему на первом месте, но её значение заметно снизилось.', en: 'The chart shows that the car still comes first but has clearly lost importance.' },
      { t: '{{Sein Anteil ist von 62 auf 41 Prozent zurückgegangen.|ch-w6-ist-auf-zurueckgegangen}}', ru: 'Её доля снизилась с 62 до 41 процента.', en: 'Its share has fallen from 62 to 41 per cent.' },
      { t: 'Das ist ein Minus von 21 Prozentpunkten.', ru: 'Это на 21 процентный пункт меньше.', en: 'That is a drop of 21 percentage points.' },
      { para: true, t: 'Besonders auffällig ist die Entwicklung beim Fahrrad: {{Verglichen mit|ch-w7-verglichen-mit}} 2015 hat sich sein Anteil fast verdreifacht, nämlich von 9 auf 24 Prozent.', ru: 'Особенно заметны изменения у велосипеда: по сравнению с 2015 годом его доля выросла почти втрое, с 9 до 24 процентов.', en: 'The change in cycling is especially striking: compared with 2015, its share has almost tripled, from 9 to 24 per cent.' },
      { t: 'Bus und Bahn liegen dagegen fast unverändert bei gut einem Fünftel, und der Anteil der Fußgänger ist leicht gestiegen, von 8 auf 12 Prozent.', ru: 'Доля автобусов и поездов, напротив, почти не изменилась и составляет чуть больше одной пятой, а доля тех, кто ходит пешком, немного выросла: с 8 до 12 процентов.', en: 'Buses and trains, by contrast, are almost unchanged at just over a fifth, and the share of those who walk has risen slightly, from 8 to 12 per cent.' },
      { para: true, t: '{{Ein Grund für den Zuwachs beim Fahrrad dürfte|ch-w7-ein-grund-dafuer-duerfte-sein}} sein, dass viele inzwischen ein E-Bike besitzen und sich auch längere Strecken zutrauen.', ru: 'Одна из причин, по которым на велосипеде стали ездить чаще, вероятно, в том, что у многих теперь есть электровелосипед и длинные поездки их не пугают.', en: 'One reason for the rise in cycling is probably that many people now own an e-bike and are willing to tackle longer distances.' },
      { t: 'Die Grafik selbst sagt darüber allerdings nichts aus.', ru: 'Сам график, правда, об этом ничего не говорит.', en: 'The chart itself, however, says nothing about this.' }
    ],
    notes: [
      { ru: 'Сначала вступление: что показывает график, какие годы, какие единицы.', en: 'Start with the basics: what the chart shows, which years, which units.' },
      { ru: 'Потом главное, а не всё подряд: самое большое значение, самое сильное изменение, то, что почти не изменилось.', en: 'Then the main points rather than every number: the largest value, the strongest change, what has hardly changed.' },
      { ru: '«von … auf …» показывает начало и конец, «um …» показывает разницу. С 62 до 41 процента: это 21 Prozentpunkte, а не 21 Prozent.', en: '“von … auf …” gives start and end, “um …” gives the difference. From 62 to 41 per cent is 21 Prozentpunkte, not 21 Prozent.' },
      { ru: 'Причина отделена от данных: «dürfte» показывает, что это предположение, а последнее предложение говорит об этом прямо.', en: 'The reason is kept apart from the data: “dürfte” marks it as a guess, and the last sentence says so openly.' }
    ]
  },
  {
    tab: 'chunks', topic: 'trends', id: 'de-mt-bibliothek', level: 'C1', kind: 'chart',
    title: { de: 'Grafik: Ausleihen einer Bibliothek', ru: 'График: выдача в библиотеке', en: 'Chart: library loans' },
    task: { de: 'Die Grafik zeigt erfundene Zahlen einer Stadtbibliothek. Werten Sie die Entwicklung aus: Beschreiben Sie beide Reihen, vergleichen Sie sie und ziehen Sie einen vorsichtigen Schluss (ca. 170 Wörter).', ru: 'На графике вымышленные данные городской библиотеки. Проанализируйте их: опишите оба ряда, сравните их и сделайте осторожный вывод (около 170 слов).', en: 'The chart shows invented figures for a city library. Analyse the development: describe both sets of figures, compare them and draw a cautious conclusion (about 170 words).' },
    figures: { title: 'Ausleihen pro Jahr (in Tausend)', series: ['gedruckte Bücher', 'E-Books'], rows: [['2019', 180, 20], ['2020', 95, 45], ['2021', 110, 50], ['2022', 140, 52], ['2023', 150, 54], ['2024', 152, 55]] },
    phrases: ['ch-w6-auf-den-ersten-blick-bei-naeherem-hinsehen', 'ch-w7-hat-sich-innerhalb-von-verdoppelt', 'ch-w7-die-kurve-flacht-allmaehlich-ab', 'ch-w7-die-zahlen-stagnieren-seit', 'ch-w7-zwischen-und-besteht-ein-zusammenhang', 'ch-w6-sollte-sich-diese-entwicklung-fortsetzen'],
    sentences: [
      { t: 'Die Grafik stellt dar, wie sich die Ausleihen einer Stadtbibliothek zwischen 2019 und 2024 entwickelt haben, getrennt nach gedruckten Büchern und E-Books.', ru: 'На графике показано, как менялась выдача в городской библиотеке с 2019 по 2024 год: отдельно печатные книги и электронные.', en: 'The chart shows how loans at a city library developed between 2019 and 2024, separately for printed books and e-books.' },
      { para: true, t: '{{Auf den ersten Blick|ch-w6-auf-den-ersten-blick-bei-naeherem-hinsehen}} fällt der Einbruch im Jahr 2020 auf: Die Zahl der ausgeliehenen gedruckten Bücher sank von 180 000 auf 95 000 und damit um fast die Hälfte.', ru: 'Сразу бросается в глаза обвал 2020 года: число выданных печатных книг упало со 180 000 до 95 000, то есть почти вдвое.', en: 'At first glance, the slump in 2020 stands out: the number of printed books borrowed fell from 180,000 to 95,000, or by almost half.' },
      { t: 'Im selben Zeitraum {{hat sich die Nutzung von E-Books mehr als verdoppelt|ch-w7-hat-sich-innerhalb-von-verdoppelt}}.', ru: 'За то же время электронные книги стали брать более чем вдвое чаще.', en: 'Over the same period, the use of e-books more than doubled.' },
      { para: true, t: 'In den folgenden Jahren erholten sich die Buchausleihen, ohne jedoch das frühere Niveau wieder zu erreichen.', ru: 'В следующие годы выдача печатных книг восстанавливалась, но прежнего уровня не достигла.', en: 'In the years that followed, book loans recovered, though without returning to their former level.' },
      { t: 'Zuletzt lagen sie bei 152 000, also rund 16 Prozent unter dem Ausgangswert.', ru: 'В последнем году их было 152 000, то есть примерно на 16 процентов меньше, чем в начале.', en: 'Most recently they stood at 152,000, around 16 per cent below the starting figure.' },
      { t: 'Bei den E-Books {{flacht die Kurve allmählich ab|ch-w7-die-kurve-flacht-allmaehlich-ab}}: Seit 2022 kamen jährlich höchstens 2 000 Ausleihen hinzu.', ru: 'Рост выдачи электронных книг постепенно замедляется: с 2022 года прибавлялось не больше 2 000 выдач в год.', en: 'The curve for e-books is gradually levelling off: since 2022, no more than 2,000 loans have been added each year.' },
      { para: true, t: 'Zählt man beide Reihen zusammen, ergibt sich ein überraschendes Bild.', ru: 'Если сложить оба ряда, получается неожиданная картина.', en: 'Adding the two together gives a surprising picture.' },
      { t: 'Mit 207 000 Ausleihen wurde 2024 sogar etwas mehr gelesen als 2019, zumindest wurde mehr ausgeliehen.', ru: 'В 2024 году, с 207 000 выдач, читали даже чуть больше, чем в 2019-м; по крайней мере, больше брали.', en: 'With 207,000 loans, people read slightly more in 2024 than in 2019, or at least borrowed more.' },
      { t: 'Von einem Rückgang des Interesses kann also keine Rede sein; verändert hat sich vielmehr die Form.', ru: 'Так что о падении интереса говорить нельзя: изменилась скорее форма.', en: 'So there can be no question of declining interest; what has changed is the format.' },
      { t: 'Ob die E-Books dauerhaft neue Leser gewonnen haben, lässt sich aus diesen Zahlen allein nicht ablesen.', ru: 'Появились ли благодаря электронным книгам новые постоянные читатели, по одним этим цифрам не понять.', en: 'Whether e-books have won over new readers for good cannot be told from these figures alone.' }
    ],
    notes: [
      { ru: 'Описание идёт от заметного к менее заметному: обвал, восстановление, выравнивание, сумма. Годы не перечисляются один за другим.', en: 'The description moves from the obvious to the less obvious: slump, recovery, levelling off, total. It does not simply go through the years.' },
      { ru: 'Глаголы движения разные: sinken, sich erholen, sich verdoppeln, abflachen. Одно steigen на весь текст утомляет.', en: 'The verbs of change vary: sinken, sich erholen, sich verdoppeln, abflachen. Using only steigen would be tiring.' },
      { ru: 'Настоящий анализ начинается там, где складывают оба ряда: этого на графике прямо не видно.', en: 'The real analysis begins where the two sets are added together: the chart does not show that directly.' },
      { ru: 'Автор сам себя поправляет: «zumindest wurde mehr ausgeliehen». Выдача книги ещё не значит, что её прочли.', en: 'The writer qualifies the claim: “zumindest wurde mehr ausgeliehen”. Borrowing a book does not mean reading it.' },
      { ru: 'Последнее предложение говорит, чего данные не доказывают. На C1 это ценят выше, чем смелый прогноз.', en: 'The last sentence says what the data cannot prove. At C1 that counts for more than a bold forecast.' }
    ]
  }
]);
