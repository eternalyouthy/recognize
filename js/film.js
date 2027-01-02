/* Films: a book passage read aloud over slowly moving scenes, full screen (js/film.js).
 * The player is generic; scenes, shots and sentence cuts come from data/books/<id>/<n>.film.js through GT.registerFilm.
 *   GT.film.play({ book, chapter, sentences, film, onExit })
 * Nothing interrupts the film. Space (or a tap) stops it and explains the sentence; Space again goes on
 * from the same word, Space twice starts the scene (a part of the time line) over.
 * Voices: recordings with the time of every word (data/books/<id>/<n>.<voice>.mp3 and <n>.voices.js, made by tools/film-reading.cjs or film-voices.py),
 * and the browser's speech synthesis. Rain, train and music are synthesised here.
 * Preferences (translation, background sound) are stored in etrnl.film.v1. */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});
  var KEY = 'etrnl.film.v1';
  var films = {};
  var recorded = {};   // '<id>/<n>' -> [{ id, name, t: [sentence][piece][start of every word …, end] in 1/100 s }]
  GT.registerFilm = function (id, n, data) { films[id + '/' + n] = data; };
  GT.registerVoices = function (id, n, list) { recorded[id + '/' + n] = list; };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function calm() { return !!(self.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function prefs() { var p = { tr: false, sound: true, vol: 1, mute: false }; try { Object.assign(p, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {} return p; }
  function savePrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }

  /** The sentence cut into the pieces that are spoken and shown one after another; starts: the first words of pieces 2, 3 … */
  function pieces(text, starts) {
    var out = [], from = 0;
    (starts || []).forEach(function (w) {
      var at = text.indexOf(w, from + 1);
      if (at < 0) return;
      out.push(text.slice(from, at).trim());
      from = at;
    });
    out.push(text.slice(from).trim());
    return out;
  }
  /** One moment of the film as a picture of its own (an SVG document): the scene as the camera of this shot sees it at the end. */
  function still(f, shot) {
    var DEFS = /<defs>[\s\S]*?<\/defs>/g, all = Object.keys(f.scenes).map(function (k) { return f.scenes[k].map(function (l) { return l.svg || ''; }).join(''); }).join('');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="960" height="540" data-cue="' + (shot.cue || '') + '"><style>' + (f.css || '').replace(/&/g, '&amp;').replace(/</g, '&lt;') + '\n*{animation:none!important;transition:none!important}</style>' +
      (all.match(DEFS) || []).join('') + f.scenes[shot.scene].filter(function (l) { return l.svg; }).map(function (l) {
        var m = eye(shot.cam[1], l.d);
        return '<g transform="translate(' + (800 + m.x * 18.56).toFixed(1) + ' ' + (450 + m.y * 10.44).toFixed(1) + ') rotate(' + m.roll + ') scale(' + (m.z * 1.16).toFixed(4) + ') translate(-800 -450)">' + l.svg.replace(DEFS, '') + '</g>';
      }).join('') + '</svg>';
  }
  /** Length in minutes: the first recording, else a guess. */
  function minutes(id, n, sentences) {
    var f = films[id + '/' + n], v = (recorded[id + '/' + n] || [])[0], ms = 0;
    for (var s = 0; s <= f.to; s++) ms += 350 + (v ? (v.t[s][v.t[s].length - 1].slice(-1)[0] - v.t[s][0][0]) * 10 : guess(sentences[s].t));
    return Math.max(1, Math.round(ms / 60000));
  }
  function rate() { var s = GT.store && GT.store.settings; return Math.min(1.1, Math.max(0.6, Number(s && s.speechRate) || 0.9)); }
  /** Rough speaking time in ms. Letters, not words: German words are long. */
  function guess(text) { return 350 + text.length * 68 / rate(); }

  /** Volume of the voice and, with it, of everything else: 0 … 1. */
  function loud() { return P.prefs.mute ? 0 : Math.max(0, Math.min(1, Number(P.prefs.vol) || 0)); }

  /** Speaking time of a piece: exact for a recording, guessed for a browser voice. */
  function span(s, c) {
    var t = P.voice && P.voice.t[s][c];
    return t ? (t[t.length - 1] - t[0]) * 10 / speed() : guess(P.cut[s][c]);
  }
  /** A recording is already as slow as a story should be: “Normal” plays it as it is. */
  function speed() { return rate() / 0.9; }

  /* ---------------- background sound ---------------- */
  /** All sound is built in the given context (an OfflineAudioContext works too). */
  function makeSound(ctx) {
    var out = ctx.createGain(), comp = ctx.createDynamicsCompressor(), beds = {}, sr = ctx.sampleRate;
    out.gain.value = 0.0001;
    out.connect(comp); comp.connect(ctx.destination);

    function noise(sec) {
      var b = ctx.createBuffer(1, Math.floor(sr * sec), sr), d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }
    var hiss = noise(3);
    var room = ctx.createConvolver(), ir = ctx.createBuffer(2, Math.floor(sr * 2.6), sr);
    for (var ch = 0; ch < 2; ch++) { var q = ir.getChannelData(ch); for (var i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3); }
    room.buffer = ir;
    var wet = ctx.createGain(); wet.gain.value = 0.5;
    room.connect(wet); wet.connect(out);

    function filter(type, f, Q) { var n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; if (Q) n.Q.value = Q; return n; }
    function bed(name) { var g = ctx.createGain(); g.gain.value = 0; g.connect(out); beds[name] = g; return g; }
    function loop(to, type, f, Q, vol) {
      var s = ctx.createBufferSource(), n = filter(type, f, Q), g = ctx.createGain();
      s.buffer = hiss; s.loop = true; g.gain.value = vol;
      s.connect(n); n.connect(g); g.connect(to); s.start(0, Math.random() * 2);
      return g;
    }
    /** A short burst of filtered noise. */
    function puff(to, at, f, Q, vol, len, type) {
      var s = ctx.createBufferSource(), n = filter(type || 'bandpass', f, Q), g = ctx.createGain();
      s.buffer = hiss;
      g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      s.connect(n); n.connect(g); g.connect(to); s.start(at, Math.random() * 2, len + 0.05);
    }
    /** A soft felt-piano note. */
    function note(to, at, f, vol, len) {
      [[1, 1], [2, 0.28], [3, 0.08]].forEach(function (h) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f * h[0];
        g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol * h[1], at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, at + len / h[0]);
        o.connect(g); g.connect(to); o.start(at); o.stop(at + len + 0.1);
      });
    }

    var rain = bed('rain'); loop(rain, 'bandpass', 1500, 0.4, 0.1); loop(rain, 'lowpass', 420, 0, 0.1);
    var train = bed('train'), rumble = loop(train, 'lowpass', 150, 0, 0.55);
    var music = bed('music'); music.connect(room);
    var tick = bed('tick');
    // A low chord that breathes under everything.
    [55, 82.4, 110.3].forEach(function (f, k) {
      var o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f; g.gain.value = 0.045; l.frequency.value = 0.05 + k * 0.023; lg.gain.value = 0.02;
      l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(music); o.start(); l.start();
    });

    var TUNE = [220, 261.6, 329.6, 246.9, 220, 196, 174.6, 207.7, 220, 329.6, 349.2, 329.6, 261.6, 246.9, 207.7, 220];
    var at = { drip: 0, wheel: 0, note: 0.6, tick: 0 }, step = 0;
    /** Schedule the single events (drips, wheels, notes, ticks) up to the given time. */
    function fill(until) {
      while (at.drip < until) { puff(rain, at.drip, 1700 + Math.random() * 2600, 9, 0.5 + Math.random() * 0.6, 0.05); at.drip += 0.05 + Math.random() * 0.3; }
      while (at.wheel < until) { [0, 0.13].forEach(function (d) { puff(train, at.wheel + d, 190, 1.2, 1.1, 0.12); }); at.wheel += 0.78; }
      while (at.tick < until) { puff(tick, at.tick, 3200, 6, 0.6, 0.03); at.tick += 0.5; }
      while (at.note < until) {
        var f = TUNE[step % TUNE.length];
        note(music, at.note, f, 0.07, 4.5);
        if (step % 4 === 0) note(music, at.note, f / 2, 0.06, 6);
        step++; at.note += step % 4 === 0 ? 3 : 1.5;
      }
    }
    var HITS = {
      legs: function (t) { for (var i = 0; i < 46; i++) puff(out, t + i * 0.1 + Math.random() * 0.07, 2600 + Math.random() * 1800, 5, 0.09, 0.025); },
      thunder: function (t) { puff(out, t + 0.5, 95, 0, 1.3, 4.2, 'lowpass'); puff(out, t + 0.9, 60, 0, 1.1, 5, 'lowpass'); },
      heart: function (t) { [0, 1.1, 2.2].forEach(function (d) { note(out, t + d, 48, 0.4, 0.3); note(out, t + d + 0.24, 43, 0.3, 0.3); }); },
      knock: function (t) { [0, 0.26, 0.52].forEach(function (d) { puff(out, t + d, 260, 2.5, 1.5, 0.09); puff(out, t + d, 900, 3, 0.3, 0.03); }); },
      fist: function (t) { [0, 0.42, 0.8].forEach(function (d) { puff(out, t + d, 120, 1.2, 2.4, 0.2, 'lowpass'); puff(out, t + d, 420, 2, 0.5, 0.05); }); },
      bell: function (t) { for (var i = 0; i < 46; i++) { var f = i % 2 ? 2093 : 2349; note(out, t + i * 0.065, f, 0.045, 0.22); note(out, t + i * 0.065, f * 1.5, 0.014, 0.12); } },
      chime: function (t) { [0, 1.1, 2.2].forEach(function (d) { note(music, t + d, 523.3, 0.16, 2.6); note(out, t + d, 1318, 0.03, 1.2); }); },
      steam: function (t) { puff(out, t, 3400, 0.5, 0.34, 2.6); [0.5, 1.3, 2, 2.6].forEach(function (d) { puff(out, t + d, 1500, 0.6, 0.4, 0.5); }); },
      coins: function (t) { for (var i = 0; i < 9; i++) note(out, t + i * 0.17 + Math.random() * 0.05, 2600 + Math.random() * 1500, 0.035, 0.3); },
      cups: function (t) { [0, 0.7, 0.86, 2.1].forEach(function (d, i) { note(out, t + d, 1900 + i * 310, 0.03, 0.35); }); },
      cut: function (t) { puff(out, t + 0.5, 5200, 3, 0.6, 0.16); puff(out, t + 0.72, 3600, 4, 0.8, 0.1); },
      fall: function (t) { puff(out, t + 1.9, 90, 0, 2.4, 0.9, 'lowpass'); puff(out, t + 1.9, 380, 1.5, 0.8, 0.14); },
      steps: function (t) { for (var i = 0; i < 7; i++) puff(out, t + i * 0.55, 700, 1.2, 0.34 * (1 - i / 8), 0.24); },
      squeak: function (t) { [0, 0.35, 0.6, 1.3, 1.5].forEach(function (d, i) { note(out, t + d, 2700 + (i % 3) * 420, 0.022, 0.12); }); },
      lock: function (t) { puff(out, t, 2400, 7, 0.7, 0.04); puff(out, t + 0.16, 1300, 6, 0.9, 0.07); },
      creak: function (t) { [0, 0.9, 1.9, 2.8].forEach(function (d) { puff(out, t + d, 520, 14, 0.35, 0.34); puff(out, t + d + 0.12, 690, 16, 0.22, 0.25); }); }
    };
    return {
      ctx: ctx, fill: fill,
      mix: function (levels, t, sec) {
        Object.keys(beds).forEach(function (k) { beds[k].gain.setTargetAtTime((levels && levels[k]) || 0, t, (sec || 1.6) / 3); });
      },
      hit: function (name, t) { if (HITS[name]) HITS[name](t); },
      volume: function (v, t, sec) { out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(Math.max(0.0001, v), t, (sec || 0.6) / 3); }
    };
  }

  /* ---------------- weather on canvas ---------------- */
  function makeWeather(cv, kind) {
    var W = cv.width = 960, H = cv.height = 540, g = cv.getContext('2d'), slant = kind === 'train' ? -0.75 : -0.06, a = [], beads = [], i;
    if (!g) return function () {};
    if (kind === 'dust') {
      for (i = 0; i < 46; i++) a.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.5, p: Math.random() * 6 });
      return function (dt, t) {
        g.clearRect(0, 0, W, H); g.fillStyle = '#dfe9ea';
        a.forEach(function (d) {
          d.y -= dt * 5; d.x += Math.sin(t * 0.4 + d.p) * dt * 6; if (d.y < -4) d.y = H + 4;
          g.globalAlpha = 0.16 + 0.14 * Math.sin(t * 0.7 + d.p);
          g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
        });
      };
    }
    for (i = 0; i < 150; i++) a.push({ x: Math.random() * W * 1.6, y: Math.random() * H, v: 620 + Math.random() * 520, l: 12 + Math.random() * 22, o: 0.1 + Math.random() * 0.25 });
    for (i = 0; i < 70; i++) beads.push({ x: Math.random() * W, y: Math.random() * H, r: 0.9 + Math.random() * 2.1, v: 0, w: Math.random() * 9 });
    return function (dt) {
      g.clearRect(0, 0, W, H); g.strokeStyle = '#e4eef0'; g.lineWidth = 1;
      a.forEach(function (d) {
        d.y += d.v * dt; d.x += d.v * slant * dt;
        if (d.y > H + 30) { d.y = -30; d.x = Math.random() * W * 1.6; }
        g.globalAlpha = d.o; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - d.l * slant, d.y - d.l); g.stroke();
      });
      g.fillStyle = '#eef6f7';
      beads.forEach(function (b) {
        b.w -= dt; if (b.w < 0) b.v = Math.min(150, b.v + dt * 90);
        b.y += b.v * dt; b.x += b.v * slant * dt * 0.8;
        if (b.v > 0) { g.globalAlpha = 0.13; g.fillRect(b.x - 0.6, b.y - 34, 1.2, 34); }
        if (b.y > H + 40 || b.x < -9) { b.y = Math.random() * H * 0.6; b.x = Math.random() * W; b.v = 0; b.w = 1 + Math.random() * 8; }
        g.globalAlpha = 0.42; g.beginPath(); g.ellipse(b.x, b.y, b.r, b.r * 1.3, 0, 0, 7); g.fill();
      });
    };
  }

  /* ---------------- player ---------------- */
  var P = null;      // the running film
  var turn = 0;      // grows with every step, over all films: whatever was started before is then ignored
  var hasty = false; // this voice engine reports the end of a sentence while it is still speaking
  var SILENCE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
  function clock(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  function layerHTML(l) {
    var body = l.weather ? '<canvas data-weather="' + l.weather + '"></canvas>' : '<svg viewBox="0 0 1600 900" preserveAspectRatio="none">' + l.svg + '</svg>';
    if (l.scroll) body = '<div class="flm-roll" style="animation-duration:' + l.scroll + 's">' + body + body + '</div>';
    return '<div class="flm-l' + (l.soft ? ' soft' : '') + '" data-d="' + l.d + '">' + body + '</div>';
  }
  function icon(d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var ICON = {
    loud: icon('M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11'), mute: icon('M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5'),
    mini: icon('M3.5 5h17v14h-17zM12.5 12.5h6v4.5h-6z'), page: icon('M3.5 5h17v14h-17zM15 15.5L8 9M8 13V9h4'), full: icon('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'), unfull: icon('M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'),
    close: icon('M6 6l12 12M18 6L6 18')
  };
  /** Controls: the time line cut into chapters, and the buttons. Shown when the mouse moves and when the film stands still. */
  function barHTML(f) {
    function b(a, label, text, more) { return '<button type="button" data-flm="' + a + '" aria-label="' + label + '" title="' + label + '"' + (more || '') + '>' + text + '</button>'; }
    return '<div class="flm-bar" role="group" aria-label="Film controls"><div class="flm-line">' +
      (f.chapters || [[0, 'Film']]).map(function (c, i) { return '<button type="button" class="flm-ch" data-flm="ch" data-n="' + i + '" aria-label="Go to: ' + esc(c[1]) + '"><i></i><span>' + esc(c[1]) + '</span></button>'; }).join('') + '</div>' +
      '<div class="flm-row">' + b('toggle', 'Pause', '❚❚', ' class="flm-play"') + b('prev', 'Previous sentence', '←') + b('next', 'Next sentence', '→') +
      '<span class="flm-vol">' + b('mute', 'Mute', ICON.loud) + '<input type="range" min="0" max="100" step="5" aria-label="Volume"></span>' +
      '<span class="flm-time"></span><span class="flm-name"></span><span class="flm-gap"></span>' +
      '<label class="flm-pick"><span>Voice</span><select class="flm-voice"></select></label><label class="flm-pick"><span>Speed</span><select class="flm-rate"><option value="0.75">Slow</option><option value="0.9">Normal</option><option value="1">Fast</option></select></label>' +
      b('tr', 'Translation under the text', 'Translation') + b('sound', 'Rain and music', 'Music') +
      b('mini', 'Small window: read the book meanwhile, drag it anywhere', ICON.mini) + b('full', 'Full screen', ICON.full) + '</div><p class="flm-tip" hidden>These voices sound robotic. Microsoft Edge has natural ones, free: open this page there.</p></div>';
  }
  function shellHTML(f, o) {
    return '<style>' + (f.css || '') + '</style><div class="flm-stage" aria-hidden="true">' +
      Object.keys(f.scenes).map(function (k) { return '<div class="flm-scene" data-scene="' + k + '">' + f.scenes[k].map(layerHTML).join('') + '</div>'; }).join('') +
      '<div class="flm-lids"><i></i><i></i></div><div class="flm-flash"></div><div class="flm-grain"></div><div class="flm-vig"></div></div>' +
      '<div class="flm-card on"><p>' + esc(o.book.author) + '</p><h2 lang="' + o.book.lang + '">' + esc(o.book.title) + '</h2><p>' + esc(o.book.chapters[o.chapter - 1]) + '</p></div>' +
      '<div class="flm-sub"><p class="flm-t" lang="' + o.book.lang + '"></p><p class="flm-tr"></p></div>' +
      '<p class="flm-load" role="status">Loading the voice…</p><p class="flm-hint"><span class="k">Space</span><span class="t">Tap</span> stops the film and explains the sentence</p>' +
      '<div class="flm-pause" hidden></div><button type="button" class="flm-x" data-flm="exit">← Exit</button>' + barHTML(f) +
      '<div class="flm-mb"><button type="button" class="flm-mplay" data-flm="toggle" aria-label="Pause">❚❚</button><button type="button" data-flm="expand" aria-label="Back to the large player" title="Back to the large player">' + ICON.page + '</button>' +
      '<button type="button" data-flm="full" aria-label="Full screen" title="Full screen">' + ICON.full + '</button>' +
      '<button type="button" data-flm="exit" aria-label="Close the film" title="Close the film">' + ICON.close + '</button></div>';
  }

  /** What a camera [x, y, zoom, roll] does to a layer; x, y in % of the picture. Deeper layers move less. */
  function eye(c, d) {
    var z = 1 + (c[2] - 1) * d, room = Math.max(0, 50 * z - 44.2 - Math.abs(c[3] || 0));
    function lim(v) { return Math.max(-room, Math.min(room, -v * d)); }
    return { x: lim(c[0]), y: lim(c[1]), z: z, roll: c[3] || 0 };
  }
  function lens(c, d) {
    var m = eye(c, d);
    return 'translate(-50%,-50%) translate(' + m.x.toFixed(2) + '%,' + m.y.toFixed(2) + '%) scale(' + m.z.toFixed(4) + ') rotate(' + m.roll + 'deg)';
  }
  function order(s, c) { return s * 100 + c; }
  function shotAt(s, c) {
    var hit = P.film.shots[0];
    P.film.shots.forEach(function (x) { if (order(x.s, x.c || 0) <= order(s, c)) hit = x; });
    return hit;
  }
  /** How long a shot lasts: the guessed speaking time up to the next one. */
  function shotTime(shot) {
    var next = P.film.shots[P.film.shots.indexOf(shot) + 1], ms = 0;
    for (var s = shot.s; s <= P.film.to; s++) for (var c = 0; c < P.cut[s].length; c++) {
      if (order(s, c) < order(shot.s, shot.c || 0)) continue;
      if (next && order(s, c) >= order(next.s, next.c || 0)) return ms;
      ms += span(s, c) + (P.voice && c ? 0 : 350);
    }
    return ms;
  }
  function show(shot, again, quietly) {
    if (P.shot === shot && !again) return;
    var scene = P.root.querySelector('[data-scene="' + shot.scene + '"]'), ms = shotTime(shot) * 1.12 + 900;
    var cam = calm() ? [shot.cam[0], shot.cam[0]] : shot.cam;
    // An upright phone shows only the middle of the picture: come less close.
    if (P.stage.clientWidth < P.stage.clientHeight * 1.2) cam = cam.map(function (c) { return [c[0], c[1], 1 + (c[2] - 1) * 0.5, c[3]]; });
    P.shot = shot;
    P.root.querySelectorAll('.flm-scene').forEach(function (x) { x.classList.toggle('on', x === scene); });
    scene.dataset.cue = shot.cue || '';
    P.stage.dataset.fx = shot.fx || '';
    scene.querySelectorAll('.flm-l').forEach(function (l) {
      var d = Number(l.dataset.d);
      var was = quietly && l.camera ? l.camera.currentTime : 0;
      if (l.camera) l.camera.cancel();
      l.style.transform = lens(cam[1], d);
      l.camera = l.animate ? l.animate([{ transform: lens(cam[0], d) }, { transform: lens(cam[1], d) }], { duration: ms, easing: 'cubic-bezier(0.35, 0, 0.45, 1)', fill: 'both' }) : null;
      if (was) l.camera.currentTime = was;
    });
    var cv = scene.querySelector('canvas');
    P.weather = cv && (cv.paint || (cv.paint = makeWeather(cv, cv.dataset.weather)));
    if (P.weather) P.weather(0, 0);
    if (P.sound) {
      P.sound.mix(shot.sound, P.sound.ctx.currentTime);
      if (shot.hit && !P.paused && !quietly) P.sound.hit(shot.hit, P.sound.ctx.currentTime + 0.1);
    }
  }

  function wait(ms, fn) { var k = turn; clearTimeout(P.timer); P.timer = setTimeout(function () { if (P && turn === k) fn(); }, ms); }
  /** Silence, for certain. One cancel() is not always enough: a voice that is just starting may miss it, so it is repeated
   * unless something new is being said. An engine that believes it has finished ignores cancel(); a new, mute sentence makes it listen again. */
  function hush() {
    var S = self.speechSynthesis, n = GT.spoken;
    if (!S) return;
    function stop() {
      if (GT.spoken !== n) return;
      try {
        if (hasty) { var u = new SpeechSynthesisUtterance('.'); u.volume = 0; S.speak(u); }
        S.cancel();
      } catch (e) {}
    }
    stop();
    [80, 300, 800].forEach(function (ms) { setTimeout(stop, ms); });
  }

  /* ---------------- recorded voices ---------------- */
  var files = {};   // url -> promise of a local copy, kept while the page is open: a local copy can be entered at any word
  function fetchVoice(v) { return local('data/books/' + P.o.book.id + '/' + P.o.chapter + '.' + v.id + '.mp3'); }
  function local(url) {
    return files[url] || (files[url] = fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url);
      return r.blob();
    }).then(function (b) { return URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); }).catch(function (e) { delete files[url]; throw e; }));
  }
  function voices() { return recorded[P.o.book.id + '/' + P.o.chapter] || []; }
  /** The chosen recording; null: a browser voice. Without a choice the first recording speaks. */
  function chooseVoice() {
    var all = voices();
    P.voice = P.prefs.voice === 'browser' ? null : all.filter(function (v) { return v.id === P.prefs.voice; })[0] || all[0] || null;
    if (P.voice) fetchVoice(P.voice).catch(function () {});
  }
  function shush() { if (P && P.audio) { clearInterval(P.watch); P.audio.pause(); } }
  /** Number of the word that begins at (or contains) this place of the piece. */
  function wordAt(x, at) { return x.slice(0, at).split(/\s+/).length - 1; }

  function sayRecorded(text, done) {
    var k = turn, v = P.voice, t = v.t[P.s][P.c], a = P.audio, end = t[t.length - 1] / 100, more = P.c + 1 < P.cut[P.s].length;
    var from = t[Math.min(t.length - 2, wordAt(text, P.from))] / 100;
    function gone() { return !P || turn !== k; }
    function broken() {   // no recording: a browser voice takes over for this time
      if (gone()) return;
      if (GT.toast) GT.toast('The recording did not load, a browser voice reads instead.');
      P.voice = null; measure(); drawBar(); say(text, done);
    }
    P.root.classList.add('waits');
    fetchVoice(v).then(function (url) {
      if (gone()) return;
      if (a.src !== url) a.src = url;
      a.playbackRate = speed(); a.volume = loud();
      // The next piece of a sentence simply plays on; everything else is a jump.
      if (a.paused || Math.abs(a.currentTime - from) > 0.35) a.currentTime = from;
      return a.play();
    }).then(function () {
      if (gone()) return;
      P.root.classList.remove('waits');
      P.said = Date.now(); P.long = (end - from) * 1000 / speed();
      clearInterval(P.watch);
      P.watch = setInterval(function () {
        if (gone()) return;
        if (a.currentTime < end - 0.02 && !a.ended) return;
        clearInterval(P.watch);
        if (!more) a.pause();
        done();
      }, 25);
    }).catch(broken);
  }

  /** Say one piece; done() comes once, also when the voice fails, is missing or never reports its end. */
  function say(text, done) {
    if (P.voice) { sayRecorded(text, done); return; }
    text = text.slice(P.from);
    var k = turn, t0 = Date.now(), g = guess(text), over = false;
    P.said = t0; P.long = g; P.word = -1;
    function end() {
      if (over || !P || turn !== k) return;
      over = true;
      var spent = Date.now() - t0;
      if (spent < g * 0.3) hasty = true;
      wait(spent < g * 0.3 ? g - spent : 60, done);   // the voice failed or lied: leave the time the sentence needs
    }
    if (GT.pickVoiceFor && !GT.pickVoiceFor(P.o.book.lang)) { wait(g, done); return; }
    wait(g * 2.4 + 5000, end);
    GT.reading.speak(text, P.o.book.lang, end, rate(), function (at) { if (P && turn === k) P.word = at; }, loud());
  }
  /** Where in the piece the voice is now: the beginning of a word. Voices that do not report their words: a guess, one word early. */
  function spot() {
    var x = P.cut[P.s][P.c], at = P.from;
    if (!P.said) return at;
    if (P.voice) {
      var t = P.voice.t[P.s][P.c], now = P.audio.currentTime * 100, n = 0, i = 0, m, re = /\S+/g;
      while (n + 2 < t.length && t[n + 1] <= now) n++;
      while ((m = re.exec(x)) && i < n) i++;
      return m ? m.index : at;
    }
    if (P.word >= 0) return Math.min(x.length - 1, at + P.word);
    var end = Math.min(x.length - 1, at + Math.floor((x.length - at) * Math.min(1, (Date.now() - P.said) / P.long)));
    var a = x.lastIndexOf(' ', end - 1), b = a > 0 ? x.lastIndexOf(' ', a - 1) : -1;
    return Math.max(at, b + 1);
  }
  /** Go on when the voice before is silent: two voices never sound together. */
  function quiet(fn) {
    var n = 0;
    (function look() {
      wait(n ? 60 : 260, function () { if (n++ < 14 && self.speechSynthesis && speechSynthesis.speaking) look(); else fn(); });
    })();
  }
  /** When every piece begins, by guessed speaking time; the time line is drawn from it. */
  function measure() {
    var t = 0;
    P.at = P.cut.slice(0, P.film.to + 1).map(function (cs, s) { return cs.map(function (x, c) { var a = t; t += span(s, c) + (P.voice && c < cs.length - 1 ? 0 : 350); return a; }); });
    P.all = t;
    P.ch = (P.film.chapters || [[0, 'Film']]).map(function (c, i, all) { return { s: c[0], name: c[1], from: P.at[c[0]][0], to: all[i + 1] ? P.at[all[i + 1][0]][0] : t }; });
    P.root.querySelectorAll('.flm-ch').forEach(function (b, i) { b.style.flexGrow = P.ch[i].to - P.ch[i].from; });
  }
  function drawTime() {
    var t = P.at[P.s][P.c] + span(P.s, P.c) * P.from / P.cut[P.s][P.c].length + (P.said && !P.paused ? Math.min(P.long, Date.now() - P.said) : 0), now = P.ch[0];
    if (P.ended) t = P.all;
    P.root.querySelectorAll('.flm-ch').forEach(function (b, i) {
      var c = P.ch[i];
      if (P.s >= c.s) now = c;
      b.firstChild.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (t - c.from) / (c.to - c.from))).toFixed(3) + ')';
    });
    P.root.querySelector('.flm-time').textContent = clock(t) + ' / ' + clock(P.all);
    P.root.querySelector('.flm-name').textContent = now.name;
  }
  function put(a, html, label) {
    var b = P.root.querySelector('.flm-bar [data-flm="' + a + '"]');
    if (b.title === label) return;
    b.innerHTML = html; b.title = label; b.setAttribute('aria-label', label);
  }
  /** The volume while something is playing; a browser voice takes it with its next piece. */
  function setVolume(v, mute) {
    P.prefs.vol = v; P.prefs.mute = mute;
    savePrefs(P.prefs);
    P.audio.volume = loud();
    if (P.sound && !P.paused && P.prefs.sound) P.sound.volume(0.55 * loud(), P.sound.ctx.currentTime, 0.1);
    drawBar();
  }
  /** Buttons and lists of the bar as things stand now. */
  function drawBar() {
    var play = P.root.querySelector('.flm-play'), S = GT.store.settings, name = P.paused ? 'Continue' : 'Pause';
    play.textContent = P.paused ? '▶' : '❚❚';
    play.title = name; play.setAttribute('aria-label', name);
    var mplay = P.root.querySelector('.flm-mplay'), v = P.root.querySelector('.flm-vol input');
    mplay.textContent = P.paused || P.ended ? '▶' : '❚❚';
    mplay.setAttribute('aria-label', P.ended ? 'Watch again' : name);
    v.value = Math.round(loud() * 100);
    v.style.setProperty('--v', v.value + '%');
    put('mute', loud() ? ICON.loud : ICON.mute, loud() ? 'Mute' : 'Sound on');
    put('full', document.fullscreenElement ? ICON.unfull : ICON.full, document.fullscreenElement ? 'Leave full screen' : 'Full screen');
    ['tr', 'sound'].forEach(function (a) { P.root.querySelector('.flm-bar [data-flm="' + a + '"]').setAttribute('aria-pressed', String(P.prefs[a])); });
    P.root.querySelector('.flm-bar [data-flm="prev"]').disabled = !P.s;
    P.root.querySelector('.flm-bar [data-flm="next"]').disabled = P.s >= P.film.to;
    P.root.querySelector('.flm-rate').value = String([0.75, 0.9, 1].reduce(function (a, b) { return Math.abs(b - rate()) < Math.abs(a - rate()) ? b : a; }));
    var sel = P.root.querySelector('.flm-voice'), lang = P.o.book.lang, vs = [], cur = S[GT.voiceKeyFor(lang)] || 'auto';
    try { vs = speechSynthesis.getVoices().filter(function (v) { return GT.LANGS[lang].voiceLang.test(v.lang); }); } catch (e) {}
    var recs = voices();
    if (P.voice) cur = 'rec:' + P.voice.id;
    var key = cur + vs.map(function (v) { return v.voiceURI; }).join();
    if (sel.dataset.key !== key) {
      sel.dataset.key = key;
      sel.innerHTML = (recs.length ? '<optgroup label="Recorded">' + recs.map(function (v) { return '<option value="rec:' + v.id + '">' + esc(v.name) + '</option>'; }).join('') + '</optgroup><optgroup label="From this browser">' : '') +
        '<option value="auto">' + (vs.length ? 'Best voice' : 'No voice, only text') + '</option>' + vs.map(function (v) { return '<option value="' + esc(v.voiceURI || v.name) + '">' + esc(v.name.replace(/^Microsoft /, '').replace(/ - .*$/, '')) + '</option>'; }).join('') + (recs.length ? '</optgroup>' : '');
      sel.value = cur;
      if (sel.selectedIndex < 0) sel.value = 'auto';
    }
    P.root.querySelector('.flm-tip').hidden = !!P.voice || vs.some(function (v) { return /natural|google|premium|enhanced|siri/i.test(v.name); }) || !vs.length || /Edg\//.test(navigator.userAgent) || !/Windows/.test(navigator.userAgent);
  }
  /** A new voice or speed goes on from the word the old one was at; while the film stands still, it only gives a sample. */
  function onChoice(e) {
    var S = GT.store.settings, x = e.target;
    if (!x.matches('.flm-voice, .flm-rate')) return;
    var at = P.paused || P.root.classList.contains('intro') ? P.from : spot();   // asked while the old voice is still there
    if (x.classList.contains('flm-rate')) S.speechRate = Number(x.value);
    else {
      if (x.value.indexOf('rec:') === 0) P.prefs.voice = x.value.slice(4);
      else { P.prefs.voice = 'browser'; S[GT.voiceKeyFor(P.o.book.lang)] = x.value; }
      savePrefs(P.prefs);
    }
    GT.store.saveSettings();
    turn++; clearTimeout(P.timer); hush(); shush(); P.said = 0;
    chooseVoice();
    if (GT.refreshVoice) GT.refreshVoice();
    measure(); drawBar();
    x.blur(); P.root.focus({ preventScroll: true }); onMove();
    if (P.ended) return;
    if (P.root.classList.contains('intro')) { begin(P.s); return; }   // nothing has been said yet
    P.from = at;
    if (!P.paused) { quiet(step); return; }
    quiet(function () { if (P.voice || GT.pickVoiceFor(P.o.book.lang)) say(P.cut[P.s][P.c], shush); });
  }
  function subtitle() {
    P.sub.innerHTML = '';
    P.sub.textContent = P.cut[P.s][P.c];
    var t = GT.books.tr(P.o.sentences[P.s]);
    P.tr.textContent = P.prefs.tr ? t.t : '';
    P.tr.lang = t.lang;
  }
  function step() {
    var shot = shotAt(P.s, P.c), fresh = shot !== P.shot;
    show(shot);
    P.said = 0;
    P.root.classList.add('talk');
    tell(P.s);
    subtitle(); drawTime(); drawBar();
    // A recording runs on inside a sentence, whatever the picture does.
    wait(fresh && !(P.voice && P.c) ? shot.lead || 250 : 0, function () {
      say(P.cut[P.s][P.c], function () {
        if (P.c + 1 < P.cut[P.s].length) { P.c++; P.from = 0; step(); return; }
        if (P.s >= P.film.to) { P.root.classList.remove('talk'); wait(2600, finish); return; }
        var next = P.o.sentences[P.s + 1];
        wait(next.para ? 900 : 380, function () { P.s++; P.c = 0; P.from = 0; step(); });
      });
    });
  }

  /** Stop or start the camera; the CSS animations stop through the class "paused". */
  function freeze(on) {
    P.stage.querySelectorAll('.flm-l').forEach(function (l) {
      var c = l.camera;
      if (!c) return;
      if (on && c.playState === 'running') c.pause(); else if (!on && c.playState === 'paused') c.play();
    });
  }
  function soundOn(on) {
    var s = P.sound; if (!s) return;
    clearTimeout(P.soundTimer);
    if (on && P.prefs.sound) { s.ctx.resume(); s.volume(0.55 * loud(), s.ctx.currentTime, 0.8); }
    else { s.volume(0, s.ctx.currentTime, 0.2); P.soundTimer = setTimeout(function () { s.ctx.suspend(); }, 260); }
  }
  function startSound() {
    var AC = self.AudioContext || self.webkitAudioContext;
    if (P.sound || !AC || !P.prefs.sound) return;
    try { P.sound = makeSound(new AC()); } catch (e) { return; }
    P.sound.mix((P.shot || P.film.shots[0]).sound, P.sound.ctx.currentTime);
  }

  function pauseHTML() {
    var s = P.o.sentences[P.s];
    return '<div class="flm-box" role="document"><p class="flm-s" lang="' + P.o.book.lang + '">' + GT.books.sentHTML(s) + '</p>' + GT.books.explainHTML(s, P.o.book.lang) +
      (GT.record ? GT.record.html(s.t, P.o.book.lang, sample(P.o.book.id, P.o.chapter, P.s)) : '') +
      '<p class="flm-keys"><span class="k">Space: go on. Twice: this scene from the beginning.</span><span class="t">Tap outside: go on. Twice: this scene from the beginning.</span></p>' +
      '</div>';
  }
  function drawPause() {
    P.box.innerHTML = pauseHTML();
    P.box.hidden = false;
    P.box.scrollTop = 0;
    drawBar(); drawTime();
    if (!P.root.contains(document.activeElement) || document.activeElement.disabled) focusRoot();
  }
  /** The small window never takes the keyboard away from the page. */
  function focusRoot() { if (!P.mini) P.root.focus({ preventScroll: true }); }
  function pause() {
    if (P.paused || P.ended) return;
    P.from = spot(); P.said = 0;
    turn++; clearTimeout(P.timer); hush(); shush();
    P.paused = true;
    P.root.classList.add('paused');
    P.root.classList.remove('intro');
    P.card.classList.remove('on');
    freeze(true); soundOn(false);
    drawPause();
  }
  function resume() {
    if (!P.paused) return;
    if (GT.record) GT.record.hush();
    turn++; hush(); shush();
    P.paused = false;
    P.root.classList.remove('paused');
    P.box.hidden = true;
    focusRoot();
    startSound(); soundOn(true); freeze(false); onMove();
    P.went = Date.now();
    quiet(step);   // from the word where it stopped
  }
  /** Space, a tap, the play button. The second of two quick ones after a pause starts the scene over. */
  function toggle() {
    if (P.ended) { begin(); return; }
    if (P.paused) { resume(); return; }
    if (P.went && Date.now() - P.went < 400) {
      var s = P.ch[0].s;
      P.ch.forEach(function (c) { if (P.s >= c.s) s = c.s; });
      P.went = 0; P.shot = null;
      goTo(s);
      return;
    }
    pause();
  }
  function jump(by) {
    if (P.ended || (by > 0 && P.s >= P.film.to)) return;
    goTo(Math.max(0, P.s + by));
  }
  function goTo(s) {
    if (GT.record) GT.record.hush();
    turn++; clearTimeout(P.timer); hush(); shush();
    P.said = 0;
    P.s = s; P.c = 0; P.from = 0;
    P.card.classList.remove('on');
    P.root.classList.remove('intro');
    if (!P.paused) { quiet(step); return; }
    show(shotAt(s, 0), true); freeze(true); subtitle(); drawPause();
  }

  /** The page marks the sentence that is being read. */
  function tell(s) { if (P.o.onSentence) P.o.onSentence(s); }

  /** Small window in the corner: the film goes on, the page under it can be read and used. */
  function setMini(on) {
    if (!!P.mini === on) return;
    if (on && GT.record) GT.record.hush();   // its Stop button is not visible there
    P.mini = on;
    if (on && document.fullscreenElement) document.exitFullscreen().catch(function () {});
    P.root.classList.toggle('mini', on);
    P.root.classList.remove('awake');
    document.documentElement.classList.toggle('flm-open', !on);
    if (on) { P.root.removeAttribute('aria-modal'); if (document.activeElement && P.root.contains(document.activeElement)) document.activeElement.blur(); if (P.o.onMini) P.o.onMini(P.s); }
    else { P.root.setAttribute('aria-modal', 'true'); focusRoot(); onMove(); }
    if (P.shot) show(P.shot, true, true);   // the frame has another shape now
    if (P.paused) freeze(true);
    onResize();
    drawBar();
  }
  /** The whole monitor. Whoever comes from the small window gets back to it afterwards. */
  function setFull() {
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (P.root.requestFullscreen) {
      var p = P;
      P.back = !!P.mini;
      setMini(false);
      P.root.requestFullscreen({ navigationUI: 'hide' }).catch(function () { p.back = false; });
    } else setMini(false);   // iPhone: only videos may fill the screen there
    focusRoot();
  }

  /** Moves the small window, dx and dy away from its corner, but never off the screen, under the top bar or the bottom menu. */
  function place(dx, dy) {
    if (!P || !P.mini) return;
    var r = P.root.getBoundingClientRect(), x0 = r.left - (P.dx || 0), y0 = r.top - (P.dy || 0);
    var bar = document.querySelector('.topbar'), top = (bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0) + 8;
    P.dx = Math.round(Math.max(8 - x0, Math.min(0, dx)));
    P.dy = Math.round(Math.max(Math.min(0, top - y0), Math.min(0, dy)));
    P.root.style.setProperty('--dx', P.dx + 'px');
    P.root.style.setProperty('--dy', P.dy + 'px');
  }
  function onResize() { if (P) place(P.dx || 0, P.dy || 0); }
  function onGrab(e) {
    if (!P || !P.mini || e.button || e.target.closest('button')) return;
    var root = P.root, id = e.pointerId, x = e.clientX - (P.dx || 0), y = e.clientY - (P.dy || 0), sx = e.clientX, sy = e.clientY, moved = false;
    P.dragged = false;
    function move(ev) {
      if (ev.pointerId !== id || !P || P.root !== root || !P.mini) return;
      if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
      if (!moved) { moved = P.dragged = true; root.classList.add('drag'); try { root.setPointerCapture(id); } catch (x) {} }
      place(ev.clientX - x, ev.clientY - y);
    }
    function drop(ev) {
      if (ev.pointerId !== id) return;
      self.removeEventListener('pointermove', move); self.removeEventListener('pointerup', drop); self.removeEventListener('pointercancel', drop);
      root.classList.remove('drag');
      if (moved) setTimeout(function () { if (P && P.root === root) P.dragged = false; }, 0);   // after the click that ends the drag
    }
    self.addEventListener('pointermove', move); self.addEventListener('pointerup', drop); self.addEventListener('pointercancel', drop);
  }

  /** A click on the time line: the sentence that is spoken at this moment; from the keyboard: the beginning of the chapter. */
  function seek(b, e) {
    var c = P.ch[Number(b.dataset.n)], r = b.getBoundingClientRect(), s = c.s;
    if (e && e.detail && r.width) {
      var t = c.from + (c.to - c.from) * Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      while (s < P.film.to && P.at[s + 1][0] <= t) s++;
    }
    goTo(s);
  }

  /** Does the film tell the whole book, to its last sentence? */
  function whole() { return P.film.to >= P.o.sentences.length - 1 && P.o.chapter >= P.o.book.total; }
  function finish() {
    P.ended = true;
    P.said = 0; drawTime();
    P.root.classList.add('ended');
    if (P.sound) P.sound.mix({ music: 0.5, rain: 0.25 }, P.sound.ctx.currentTime, 4);
    P.box.innerHTML = '<div class="flm-box flm-end">' + (whole() ? '<h2>The end</h2><p>That was the whole tale. You can read it at your own pace in the text.</p>' : '<h2>To be continued</h2><p>The film ends here for now. The chapter goes on in the text.</p>') +
      '<div class="bk-acts"><button type="button" class="btn primary small" data-flm="read">' + (whole() ? 'Read the text' : 'Read on') + '</button><button type="button" class="btn small" data-flm="again">Watch again</button></div></div>';
    P.box.hidden = false;
    if (!P.mini) P.box.querySelector('button').focus({ preventScroll: true });
    drawBar(); tell(-1);
  }
  function begin(at) {
    P.ended = false; P.paused = false; P.s = at = Math.min(at || 0, P.film.to); P.c = 0; P.from = 0; P.shot = null; P.said = 0; turn++;
    drawBar(); drawTime();
    P.box.hidden = true;
    shush();
    P.root.classList.remove('ended', 'talk', 'paused', 'waits');
    P.root.classList.add('intro');
    drawBar();
    P.card.classList.add('on');
    P.stage.querySelectorAll('.flm-scene').forEach(function (x) { x.classList.remove('on'); });
    focusRoot();
    startSound(); soundOn(true);
    if (P.sound) P.sound.mix(shotAt(at, 0).sound, P.sound.ctx.currentTime);
    // Whoever goes on in the middle has seen the title before.
    wait(at ? 1600 : 3800, function () { P.card.classList.remove('on'); show(shotAt(at, 0)); wait(1500, function () { P.root.classList.remove('intro'); step(); }); });
  }

  function exit(to, read) {
    if (!P) return;
    if (GT.record) GT.record.hush();
    var p = P, s = to == null ? p.s : to, k = p.o.book.id + '/' + p.o.chapter;
    // Where to go on next time; nothing after the end or when it has hardly begun.
    p.prefs.seen = Object.assign({}, p.prefs.seen);
    if (p.ended || p.s < 2) delete p.prefs.seen[k]; else p.prefs.seen[k] = p.s;
    savePrefs(p.prefs);
    P = null;
    turn++;
    clearTimeout(p.timer); clearTimeout(p.soundTimer); clearInterval(p.beat); clearTimeout(p.idle);
    cancelAnimationFrame(p.frame); hush();
    clearInterval(p.watch); p.audio.pause(); p.audio.removeAttribute('src');
    if (p.sound) p.sound.ctx.close();
    if (p.lock) p.lock.release().catch(function () {});
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('fullscreenchange', onFull);
    document.removeEventListener('visibilitychange', onHide);
    self.removeEventListener('resize', onResize);
    self.removeEventListener('hashchange', onHash);
    self.removeEventListener('pagehide', onHash);
    if (self.speechSynthesis && speechSynthesis.removeEventListener) speechSynthesis.removeEventListener('voiceschanged', onVoices);
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    document.documentElement.classList.remove('flm-open');
    p.root.remove();
    if (p.o.onSentence) p.o.onSentence(-1);
    // Back to the button that started the film, unless the reader has been using the page or onExit knows a better place.
    if (!p.mini && p.opener && p.opener.isConnected && p.opener.focus) p.opener.focus({ preventScroll: true });
    if (p.o.onExit) p.o.onExit(s, p.mini, read);
  }

  function onVoices() { if (P) drawBar(); }
  function act(a, b, e) {
    if (a === 'exit') exit();
    else if (a === 'toggle') toggle();
    else if (a === 'mini') setMini(true);
    else if (a === 'expand') setMini(false);
    else if (a === 'full') setFull();
    else if (a === 'mute') setVolume(P.prefs.mute || P.prefs.vol ? P.prefs.vol : 1, !P.prefs.mute && !!P.prefs.vol);
    else if (a === 'ch') seek(b, e);
    else if (a === 'prev') jump(-1);
    else if (a === 'next') jump(1);
    else if (a === 'again') begin();
    else if (a === 'read') exit(whole() ? 0 : Math.min(P.film.to + 1, P.o.sentences.length - 1), true);
    else if (a === 'tr' || a === 'sound') { P.prefs[a] = !P.prefs[a]; savePrefs(P.prefs); subtitle(); drawBar(); if (a === 'sound' && !P.paused) { startSound(); soundOn(true); } }
  }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || P.mini) return;
    e.stopPropagation();   // the page under the film has its own shortcuts
    if (e.target.type === 'range' && /^Arrow/.test(e.key)) return;
    if (e.key === ' ' && e.target.closest('[data-rec]')) return;   // the space bar presses the record button
    if (e.target.tagName === 'SELECT' && e.key !== 'Escape' && e.key !== 'Tab') return;
    if (e.key === 'Escape') { e.preventDefault(); exit(); }
    else if (e.key === ' ' && !P.ended) { e.preventDefault(); if (!e.repeat) toggle(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); jump(e.key === 'ArrowLeft' ? -1 : 1); }
    else if ((e.key === 't' || e.key === 'T') && !P.ended) act('tr');
    else if (e.key === 'm' || e.key === 'M') { act('mute'); onMove(); }
    else if (e.key === 'f' || e.key === 'F') setFull();
    else if (e.key === 'i' || e.key === 'I') setMini(true);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); setVolume(Math.max(0, Math.min(1, Math.round((loud() + (e.key === 'ArrowUp' ? 0.1 : -0.1)) * 10) / 10)), false); onMove(); }
    else if (e.key === 'Tab') {
      var all = Array.prototype.filter.call(P.root.querySelectorAll('button, select, input, a[href]'), function (x) { return !x.disabled && x.getClientRects().length; });
      var i = all.indexOf(document.activeElement);
      e.preventDefault(); onMove();
      if (all.length) all[(i + (e.shiftKey ? (i < 0 ? 0 : -1) : 1) + all.length) % all.length].focus();
    }
  }
  function onFull() {
    if (!P) return;
    if (!document.fullscreenElement && P.back) { P.back = false; setMini(true); }
    drawBar();
  }   // Esc in full screen: back to the window; Esc once more closes the film
  function onHide() { if (P && document.hidden) pause(); }
  function onHash(e) { if (P && P.mini && e.type === 'hashchange') return; exit(); }   // the small window stays while the reader walks through the site
  function onClick(e) {
    var b = e.target.closest('[data-flm]');
    if (b) { act(b.dataset.flm, b, e); return; }
    if (P.dragged || e.target.closest('.flm-box, .flm-bar, .flm-mb')) return;
    if (P.ended && !P.mini) return;
    toggle();
  }
  function onMove() {
    P.root.classList.add('awake');
    clearTimeout(P.idle);
    P.idle = setTimeout(function () {
      if (!P) return;
      var a = document.activeElement;
      // Not while a list is open, the mouse rests on the controls, or somebody walks through them with the keyboard.
      if (P.root.querySelector('.flm-bar:hover, .flm-x:hover') || (a && a.closest && a.closest('.flm-bar') && (a.tagName === 'SELECT' || a.type === 'range' && P.root.querySelector('.flm-bar:hover') || a.matches(':focus-visible')))) { onMove(); return; }
      P.root.classList.remove('awake');
    }, 2200);
  }

  function play(o) {
    if (P) exit();
    if (GT.record) GT.record.hush();
    var opener = document.activeElement, root = document.createElement('div'), f = o.film;
    root.className = 'flm';
    root.tabIndex = -1;
    root.lang = 'en';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Film: ' + o.book.title);
    root.innerHTML = shellHTML(f, o);
    document.body.appendChild(root);
    document.documentElement.classList.add('flm-open');
    P = { o: o, film: f, root: root, opener: opener, s: 0, c: 0, prefs: prefs(), cut: o.sentences.map(function (s, i) { return pieces(s.t, f.cuts && f.cuts[i]); }) };
    P.stage = root.querySelector('.flm-stage'); P.card = root.querySelector('.flm-card'); P.box = root.querySelector('.flm-pause');
    P.sub = root.querySelector('.flm-t'); P.tr = root.querySelector('.flm-tr');
    root.addEventListener('click', onClick);
    root.addEventListener('pointerdown', onGrab);
    root.addEventListener('pointermove', function (e) { if (P && !P.mini && e.pointerType === 'mouse') onMove(); });
    root.addEventListener('input', function (e) { if (P && e.target.type === 'range') setVolume(e.target.value / 100, false); });
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('fullscreenchange', onFull);
    document.addEventListener('visibilitychange', onHide);
    self.addEventListener('resize', onResize);
    self.addEventListener('hashchange', onHash);
    self.addEventListener('pagehide', onHash);
    if (self.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', onVoices);
    root.addEventListener('change', onChoice);
    // Phones let a page start sound later only if this element has played during the click itself: a moment of silence does it.
    P.audio = new Audio(SILENCE);
    P.audio.preservesPitch = true;
    var hello = P.audio.play();
    if (hello) hello.catch(function () {});
    chooseVoice();
    measure();
    if (root.requestFullscreen) root.requestFullscreen({ navigationUI: 'hide' }).catch(function () {});
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { if (P && P.root === root) P.lock = l; else l.release(); }).catch(function () {});
    var me = P, last = 0, drawn = 0;
    P.beat = setInterval(function () { var s = me.sound; if (s && s.ctx.state === 'running') s.fill(s.ctx.currentTime + 1.2); }, 300);
    (function frame(now) {
      if (P !== me) return;
      me.frame = requestAnimationFrame(frame);
      var dt = Math.min(0.05, ((now || 0) - last) / 1000); last = now || 0;
      if (last - drawn > 200) { drawn = last; if (!me.paused && !me.ended) drawTime(); }
      if (me.weather && !me.paused && !calm()) me.weather(dt, last / 1000);
    })(0);
    begin(o.from);
  }

  /** The recorded voice for a sentence of a film, or for piece c of it: { src, from, to } in seconds, or null. */
  function sample(id, n, s, c) {
    var v = (recorded[id + '/' + n] || [])[0], rows = v && v.t[s];
    if (rows && c != null) rows = rows.slice(c, c + 1);
    return rows ? { src: 'data/books/' + id + '/' + n + '.' + v.id + '.mp3', from: Math.max(0, rows[0][0] / 100 - 0.05), to: rows[rows.length - 1].slice(-1)[0] / 100 + 0.08 } : null;
  }
  GT.film = { play: play, sample: sample, local: local, SILENCE: SILENCE, get: function (id, n) { return films[id + '/' + n]; }, voices: function (id, n) { return recorded[id + '/' + n]; }, pieces: pieces, makeSound: makeSound, exit: exit,
    still: still, minutes: minutes, seen: function (id, n) { return (prefs().seen || {})[id + '/' + n] || 0; },
    /** Is a film speaking right now? The page then leaves the browser voice alone. */
    /** The page was drawn again: mark the sentence once more. */
    mark: function () { if (P && !P.paused && !P.ended) tell(P.s); },
    playing: function () { return !!P && !P.paused && !P.ended; }, pause: function () { if (P) pause(); } };
})();
