/* Record yourself and compare (js/record.js): say a sentence, hear the model and then your own recording.
 *   GT.record.html(text, lang, sample)   the buttons for one sentence ('' where the browser cannot record)
 *   GT.record.model(text, lang, sample, done, rate)   the model: a human recording if there is one, else the browser voice
 * sample: { src, from, to } in seconds, a piece of a recorded voice (GT.film.sample). One recording at a time; it stays in the
 * memory of the page, is never stored or sent, and is gone when another sentence is recorded or the page is closed. */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});
  var LIMIT = 40;   // seconds
  var R = { key: null, state: 'idle', url: null, note: '' };   // idle | wait | on | done
  var rec = null, stream = null, timer = null, audio = null, run = 0;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function can() { return typeof MediaRecorder !== 'undefined' && !!(self.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }

  function inner(key) {
    var s = R.key === key ? R.state : 'idle';
    function b(act, text, cls) { return '<button type="button" class="btn small' + (cls || '') + '" data-rec="' + act + '">' + text + '</button>'; }
    return (s === 'on' ? b('stop', '<i class="rec-dot" aria-hidden="true"></i>Stop', ' rec-on')
      : s === 'wait' ? '<button type="button" class="btn small" disabled>Microphone…</button>'
      : s === 'done' ? b('both', 'Compare') + b('mine', 'My recording', ' ghost') + b('start', 'Record again', ' ghost')
      : b('start', '<i class="rec-dot" aria-hidden="true"></i>Record yourself')) +
      '<span class="rec-note" role="status">' + esc(R.key === key ? R.note : '') + '</span>';
  }
  function html(text, lang, sample) {
    if (!can()) return '';
    return '<div class="rec" data-rec-key="' + esc(text) + '" data-rec-lang="' + esc(lang) + '"' + (sample ? ' data-rec-sample="' + esc(JSON.stringify(sample)) + '"' : '') + '>' + inner(text) + '</div>';
  }
  function draw() {
    document.querySelectorAll('[data-rec-key]').forEach(function (el) {
      var had = el.contains(document.activeElement);
      el.innerHTML = inner(el.dataset.recKey);
      var b = had && el.querySelector('button:not([disabled])');
      if (b) b.focus({ preventScroll: true });
    });
  }

  /** Silence everything that plays from here. */
  function hush() {
    run++;
    if (audio) { audio.pause(); audio = null; }
    if (typeof speechSynthesis !== 'undefined') try { speechSynthesis.cancel(); } catch (e) {}
  }
  function play(src, from, to, done, failed, rate) {
    var a = audio = new Audio(src), me = run, over = false;
    a.preservesPitch = true;
    a.defaultPlaybackRate = a.playbackRate = rate || 1;
    function end(ok) { if (over) return; over = true; a.pause(); if (me !== run) return; audio = null; if (ok) { if (done) done(); } else if (failed) failed(); }
    a.onended = function () { end(true); };
    a.onerror = function () { end(false); };
    if (from) a.currentTime = from;
    if (to) (function watch() { if (over || me !== run) return; if (a.currentTime >= to) end(true); else setTimeout(watch, 30); })();
    a.play().catch(function () { end(false); });
  }
  /** rate: 1 as recorded (the browser voice: the speed of the settings). */
  function model(text, lang, sample, done, rate) {
    hush();
    function voice() { if (GT.reading) GT.reading.speak(text, lang, done, rate && rate < 1 ? rate * 0.9 : undefined); }
    if (sample) play(sample.src, sample.from, sample.to, done, voice, rate); else voice();
  }

  function release() {
    clearInterval(timer);
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });   // the browser's microphone light goes out
    stream = rec = null;
  }
  function start(key) {
    hush();
    if (rec) stop(true);
    if (R.url) URL.revokeObjectURL(R.url);
    var me = R = { key: key, state: 'wait', url: null, note: '' };
    draw();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      if (me !== R) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      var parts = [];
      stream = s;
      rec = new MediaRecorder(s);
      rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = function () {
        if (me !== R) return;
        var type = parts[0] && parts[0].type;
        release();
        if (parts.length) { me.url = URL.createObjectURL(new Blob(parts, { type: type })); me.state = 'done'; } else { me.state = 'idle'; me.note = 'Nothing was recorded.'; }
        draw();
      };
      rec.start();
      me.state = 'on';
      // Ends by itself after a while, and when its sentence is closed.
      var until = Date.now() + LIMIT * 1000;
      timer = setInterval(function () {
        if (![].some.call(document.querySelectorAll('[data-rec-key]'), function (el) { return el.dataset.recKey === key; })) stop(true);
        else if (Date.now() > until) stop();
      }, 400);
      draw();
    }).catch(function (e) {
      if (me !== R) return;
      release();
      me.state = 'idle';
      me.note = e && e.name === 'NotAllowedError' ? 'The browser does not allow the microphone for this site.' : e && e.name === 'NotFoundError' ? 'No microphone found.' : 'The microphone did not start.';
      draw();
    });
  }
  /** drop: throw the recording away. */
  function stop(drop) {
    var r = rec;
    if (drop) { R = { key: null, state: 'idle', url: R.url, note: '' }; release(); }
    if (r && r.state !== 'inactive') r.stop();
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-rec]'), box = b && b.closest('[data-rec-key]');
      if (!box) return;
      var act = b.dataset.rec, key = box.dataset.recKey, sample = box.dataset.recSample && JSON.parse(box.dataset.recSample);
      if (act !== 'stop') { if (GT.film) GT.film.pause(); if (GT.reading) GT.reading.quiet(); }
      if (act === 'start') start(key);
      else if (act === 'stop') stop();
      else if (act === 'mine') { hush(); play(R.url); }
      else if (act === 'both') model(key, box.dataset.recLang, sample, function () { var me = run; setTimeout(function () { if (me === run && R.url) play(R.url); }, 350); });
    });
    // Leaving the page: microphone off, silence.
    if (self.addEventListener) self.addEventListener('hashchange', function () { if (rec) { stop(true); } if (audio) hush(); });
  }

  GT.record = { html: html, model: model, hush: function () { if (rec) { stop(true); draw(); } hush(); }, can: can };
})();
