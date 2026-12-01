/* Russian pack: existing cards attached to the 2026-12-01 topics (data/ru/words_dec26.js).
 * Loaded last, so every id (incl. Professional cards) exists. One card, shared progress — no duplicate headwords. */
[
  ['ru-w-pererabotka', 'b2_environment'],                  // переработка
  ['ru-w3-doverennost', 'b2_rights'],                      // доверенность
  ['ru-pro5-prosrochka', 'b2_rights'],                     // просрочка
  ['ru-w3-vnzh', 'b2_rights'],                             // вид на жительство
  ['ru-w3-kompensatsiya', 'b2_rights'],                    // компенсация
  ['ru-w3-poshlina', 'b2_rights'],                         // пошлина
  ['ru-content26-hotel-deposit', 'b2_rights'],             // залог
  ['ru-w-grazhdanstvo', 'b2_rights'],                      // гражданство
  ['ru-w2-stavit-pod-somnenie', 'b2_rights'],              // оспаривать
  ['ru-w-prodlevat', 'b2_rights'],                         // продлевать
  ['ru-w-neravenstvo', 'c1_society'],                      // неравенство
  ['ru-content26-culture-preemstvennost', 'c1_society']    // преемственность
].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
