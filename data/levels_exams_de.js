/* Explicit CEFR levels & exam tags (Goethe B1, telc B2, Beruf B2) for the German pack.
 * Loaded before memberships.js so every item in GT.packs.de has an explicit `level` and exam tags. */
(function () {
  'use strict';
  var P = GT._target;
  if (!P) return;

  var WORK_PRO_TOPICS = {
    work: 1, b2_beruf: 1, b2_arbeitswelt: 1, b2_wirtschaft: 1, authorities: 1
  };
  var CHUNK_B1 = {
    opinion: 1, agree: 1, clarify: 1, complain: 1, problem: 1,
    phone: 1, appointments: 1, email: 1, smalltalk: 1
  };
  var CHUNK_BERUF = {
    it_standup: 1, it_bug: 1, it_help: 1, it_meeting: 1, phone: 1, appointments: 1, email: 1
  };

  function topicLevelOf(it) {
    var t = (P.config && P.config.TOPICS && P.config.TOPICS[it.tab] || []).find(function (x) { return x.id === it.topic; });
    return t && t.level ? String(t.level).toUpperCase() : '';
  }

  function addExam(it, tag) {
    if (!it.exam) it.exam = [];
    if (it.exam.indexOf(tag) < 0) it.exam.push(tag);
  }

  (P.items || []).forEach(function (it) {
    var tl = topicLevelOf(it);
    if (!it.level) {
      if (it.tab === 'words') {
        it.level = tl || 'B1';
      } else if (it.tab === 'it') {
        it.level = tl || 'B2';
      } else if (it.tab === 'chunks') {
        it.level = CHUNK_B1[it.topic] ? 'B1' : 'B2';
      } else if (it.tab === 'expressions') {
        it.level = it.topic === 'everyday' ? 'B1' : 'B2';
      } else if (it.tab === 'literature') {
        it.level = 'C1';
      } else if (it.tab === 'roots') {
        it.level = it.base ? 'B1' : 'B2';
      } else {
        it.level = tl || 'B2';
      }
    }

    var lv = String(it.level).toUpperCase();
    if (it.tab === 'words') {
      if (lv === 'B1' || lv === 'A2') addExam(it, 'goethe-b1');
      if (lv === 'B2') addExam(it, 'telc-b2');
      if (WORK_PRO_TOPICS[it.topic]) addExam(it, 'beruf-b2');
    } else if (it.tab === 'it') {
      addExam(it, 'beruf-b2');
    } else if (it.tab === 'chunks') {
      if (CHUNK_B1[it.topic]) addExam(it, 'goethe-b1');
      if (CHUNK_BERUF[it.topic]) addExam(it, 'beruf-b2');
      if (!CHUNK_BERUF[it.topic]) addExam(it, 'telc-b2');
    } else if (it.tab === 'roots') {
      if (lv === 'B1') addExam(it, 'goethe-b1');
      else addExam(it, 'telc-b2');
    }
  });
})();
