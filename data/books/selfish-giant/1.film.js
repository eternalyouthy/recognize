/* The Selfish Giant as a film: the complete tale, sentences 1–92. Player and format: js/film.js.
 * All pictures are drawn here in SVG (1600 × 900; keep what matters between x 460 and 1140, a phone shows only the middle).
 * Seasons by cue: nothing = spring, "winter", "autumn". Everything of spring has the class sg-sp, of winter sg-wi, of autumn sg-au. */
(function () {
  'use strict';
  var seed = 41;
  function R(a, b) { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function times(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
  function rect(x, y, w, h, fill, more) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function path(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' + (more || '') + '/>'; }
  function line(d, stroke, w, more) { return path(d, 'none', 'stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (more || '')); }
  function dot(x, y, r, fill, more) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function oval(x, y, rx, ry, fill, more) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function g(cls, body, more) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' ' + (more || '') + '>' + body + '</g>'; }
  function at(x, y, s, body) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + s + ')">' + body + '</g>'; }
  function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>'; }).join(''); }
  function grad(id, a, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops(a) + '</linearGradient>'; }
  function glow(id, a) { return '<radialGradient id="' + id + '">' + stops(a) + '</radialGradient>'; }
  function sp(b) { return g('sg-sp', b); }
  function wi(b) { return g('sg-wi', b); }
  function au(b) { return g('sg-au', b); }

  var DEFS = '<defs>' + grad('sgSky', [[0, '#7db4d8'], [0.5, '#c9e3e4'], [1, '#fdeecb']], 0, 1) + grad('sgCold', [[0, '#5f7088'], [0.6, '#a3b1c0'], [1, '#d5dce2']], 0, 1) + grad('sgFall', [[0, '#7f9fb4'], [0.5, '#f0cf9a'], [1, '#f7e0b0']], 0, 1) +
    grad('sgLawn', [[0, '#9fc463'], [1, '#4d8a45']], 0, 1) + grad('sgSnow', [[0, '#f4f8fb'], [1, '#b9c9d8']], 0, 1) + grad('sgBark', [[0, '#8a6248'], [1, '#4a3128']], 1, 0) + grad('sgTunic', [[0, '#5f9160'], [1, '#2c5240']], 1, 0.3) + grad('sgStone', [[0, '#b9aca2'], [1, '#7d7278']], 1, 0.4) +
    glow('sgSun', [[0, '#fff6d6'], [0.2, '#fff1c0', 0.8], [1, '#fff1c0', 0]]) + glow('sgHoly', [[0, '#fffdf0', 0.98], [0.35, '#fff2b8', 0.6], [1, '#fff2b8', 0]]) + '</defs>';

  /* ---------- people ---------- */
  /** A child, feet at 0 0, about 100 high. o: c clothes, h hair, girl, pose: up | run | sit | cry | look (seen from behind). */
  function kid(o) {
    var c = o.c, skin = o.skin || '#f0c4a0', p = o.pose || 'up', hair = o.h || '#6b4327', s = '';
    var leg = { up: 'M-7 -32L-9 -2M7 -32L9 -2', run: 'M-6 -32L-24 -12L-34 -18M6 -32L20 -16L14 -1', sit: 'M-6 -34L18 -30L20 -6M4 -34L30 -32L33 -8', cry: 'M-7 -32L-8 -2M7 -32L8 -2', look: 'M-7 -32L-8 -2M7 -32L8 -2' }[p];
    s += line(leg, skin, 8) + (p === 'sit' ? line('M20 -5H27M33 -7H40', '#5a3a30', 7) : p === 'run' ? line('M-34 -18L-38 -24M14 -1H22', '#5a3a30', 7) : line('M-9 -2H-13M9 -2H13', '#5a3a30', 7));
    var arm = { up: 'M-12 -62L-27 -84M12 -62L27 -86', run: 'M-12 -60L-28 -50M12 -60L30 -70', sit: 'M-11 -60L-20 -40M11 -60L24 -44', cry: 'M-11 -60L-20 -70L-8 -80M11 -60L20 -70L8 -80', look: 'M-12 -60L-17 -38M12 -60L17 -38' }[p];
    if (p !== 'cry') s += line(arm, c, 8) + line(arm.replace(/M(-?\d+) (-?\d+)L(-?\d+) (-?\d+)/g, function (m, a, b, x, y) { return 'M' + x + ' ' + y + 'l0 -1'; }), skin, 8);
    s += o.girl ? path('M-10 -70H10L20 -28H-20Z', c) : path('M-12 -70H12L13 -30H-13Z', c) + (p === 'sit' ? '' : path('M-13 -34H13L14 -22H2L0 -28L-2 -22H-14Z', '#4a4a5c'));
    s += dot(0, -85, 15, skin);
    if (p === 'look') s += dot(0, -88, 16, hair) + (o.girl ? line('M-9 -84L-14 -62M9 -84L14 -62', hair, 6) : '');
    else {
      s += path('M-16 -86C-18 -108 18 -108 16 -86C10 -96 -6 -97 -16 -86Z', hair) + (o.girl ? line('M-14 -88L-20 -68M14 -88L20 -68', hair, 6) : '');
      s += p === 'cry' ? line('M-9 -84L-4 -82M9 -84L4 -82M-4 -75Q0 -79 4 -75', '#5a3326', 1.8) + line(arm, c, 7) + line('M-10 -78V-66M10 -78V-66', '#bfe2f5', 3, 'class="sg-tear"') : dot(-5, -85, 1.9, '#33211b') + dot(5, -85, 1.9, '#33211b') + line(o.sad ? 'M-4 -76Q0 -79 4 -76' : 'M-5 -78Q0 -73 5 -78', '#a2503c', 1.9) + dot(-9, -80, 3, '#e88b78', 'opacity=".5"') + dot(9, -80, 3, '#e88b78', 'opacity=".5"');
    }
    return s;
  }
  var KIDS = [{ c: '#d9534f', h: '#5a3420' }, { c: '#e9b949', h: '#2f211c', girl: 1, skin: '#b9805a' }, { c: '#4f86b8', h: '#c98a3c' }, { c: '#c76a9a', h: '#7a4526', girl: 1 }, { c: '#5f9a6a', h: '#1f1714', skin: '#8f5f42' }, { c: '#8a6bb0', h: '#d9a75a', girl: 1 }, { c: '#e0813f', h: '#3a241a' }, { c: '#5bb0ae', h: '#a5532c', girl: 1 }];
  function child(i, pose, more) { var o = {}, k = KIDS[i % KIDS.length]; for (var a in k) o[a] = k[a]; for (a in more || {}) o[a] = more[a]; o.pose = pose; return kid(o); }
  var LITTLE = { c: '#f4efe2', h: '#e2b866' };
  /** The Giant's head, centre 0 0, radius about 62. mood: gruff | glad | sad | awe; side: looks to the right. */
  function head(old, mood, side) {
    var hair = old ? '#eeece6' : '#b9572c', dark = old ? '#c3c2c0' : '#85381b', skin = mood === 'angry' ? '#dc6f58' : '#e6b08c', dx = side ? 20 : 0;
    var s = path('M-70 6C-84 -76 -34 -96 4 -92C52 -92 82 -66 68 8C60 50 -58 54 -70 6Z', dark) + oval(-62 + dx * 0.4, 4, 12, 17, skin) + (side ? '' : oval(62, 4, 12, 17, skin)) + path('M-58 -14C-58 -66 58 -66 58 -14C60 46 36 66 0 66C-36 66 -60 46 -58 -14Z', skin);
    s += path('M-58 2C-52 26 -34 22 -22 20C-8 14 8 14 22 20C36 22 52 26 58 2C66 60 50 112 ' + (old ? '20 150C6 168 -8 166 -20 148' : '8 116C0 124 -4 120 -12 114') + 'C-52 104 -66 60 -58 2Z', hair) + line(old ? 'M-34 50C-32 90 -20 120 -8 146M34 50C32 90 20 120 6 148M0 56V150' : 'M-34 50C-32 74 -22 94 -12 106M34 50C32 74 22 94 10 108M0 56V112', dark, 3.5, 'opacity=".6"');
    s += path('M-64 -20C-62 -74 -24 -92 6 -88C46 -88 66 -60 64 -18C50 -50 20 -56 -10 -54C-36 -52 -54 -44 -64 -20Z', hair) + line('M-50 -42C-30 -68 10 -72 40 -56', dark, 3.5, 'opacity=".5"');
    s += (mood === 'gruff' || mood === 'angry') ? line('M' + (-34 + dx) + ' -24L' + (-10 + dx) + ' -12M' + (34 + dx) + ' -24L' + (10 + dx) + ' -12', dark, 8) : mood === 'glad' ? line('M' + (-34 + dx) + ' -24Q' + (-22 + dx) + ' -34 ' + (-10 + dx) + ' -26M' + (34 + dx) + ' -24Q' + (22 + dx) + ' -34 ' + (10 + dx) + ' -26', dark, 7) : line('M' + (-34 + dx) + ' -18L' + (-10 + dx) + ' -28M' + (34 + dx) + ' -18L' + (10 + dx) + ' -28', dark, 7);
    s += mood === 'glad' ? line('M' + (-30 + dx) + ' -4Q' + (-21 + dx) + ' -14 ' + (-12 + dx) + ' -4M' + (30 + dx) + ' -4Q' + (21 + dx) + ' -14 ' + (12 + dx) + ' -4', '#33211b', 4.5) : mood === 'asleep' ? line('M' + (-30 + dx) + ' -6Q' + (-21 + dx) + ' 2 ' + (-12 + dx) + ' -6M' + (30 + dx) + ' -6Q' + (21 + dx) + ' 2 ' + (12 + dx) + ' -6', '#33211b', 4.5) : dot(-21 + dx, -5, 6, '#33211b') + dot(21 + dx, -5, 6, '#33211b') + dot(-19 + dx, -7, 2, '#fff') + dot(23 + dx, -7, 2, '#fff');
    s += oval(dx * 1.5, 12, 15, 12, '#d98f6c') + path('M' + (-30 + dx) + ' 32C' + (-16 + dx) + ' 18 ' + (-6 + dx) + ' 22 ' + dx + ' 26C' + (6 + dx) + ' 22 ' + (16 + dx) + ' 18 ' + (30 + dx) + ' 32C' + (16 + dx) + ' 38 ' + (6 + dx) + ' 36 ' + dx + ' 32C' + (-6 + dx) + ' 36 ' + (-16 + dx) + ' 38 ' + (-30 + dx) + ' 32Z', dark);
    s += mood === 'glad' ? path('M' + (-13 + dx) + ' 37Q' + dx + ' 52 ' + (13 + dx) + ' 37Z', '#7a2f26') : (mood === 'gruff' || mood === 'angry') ? line('M' + (-11 + dx) + ' 44Q' + dx + ' 37 ' + (11 + dx) + ' 44', '#7a2f26', 5) : line('M' + (-8 + dx) + ' 42H' + (8 + dx), '#7a2f26', 4.5);
    return s + oval(-38 + dx * 0.6, 14, 11, 8, '#e27e66', 'opacity=".4"') + oval(38 + dx * 0.6, 14, 11, 8, '#e27e66', 'opacity=".4"');
  }
  var SKIN = '#e6b08c';
  /** The Giant standing, feet at 0 0, 600 high. o: old, mood, side, arms: hips | down | reach | axe | wave. */
  function giant(o) {
    var a = o.arms || 'down', s = '';
    var back = { hips: 'M-96 -408C-160 -360 -168 -300 -104 -262', down: 'M-96 -408C-134 -340 -138 -280 -126 -226', reach: 'M-96 -408C-134 -340 -138 -280 -126 -226', axe: 'M-90 -410C-60 -350 20 -330 92 -350', wave: 'M-96 -408C-150 -440 -170 -500 -166 -560' }[a];
    var front = { hips: 'M96 -408C160 -360 168 -300 104 -262', down: 'M96 -408C134 -340 138 -280 126 -226', reach: 'M84 -400C140 -370 200 -366 262 -384', axe: 'M96 -408C150 -420 180 -450 190 -500', wave: 'M96 -408C150 -440 170 -500 166 -560' }[a];
    function hand(d) { var m = d.match(/(-?\d+) (-?\d+)$/); return dot(+m[1], +m[2], 27, SKIN); }
    s += path('M-92 -420C-130 -300 -136 -150 -118 -66H118C136 -150 130 -300 92 -420Z', '#6a3e58') + path('M-62 -190H-4L-10 -30H-64ZM62 -190H4L10 -30H64Z', '#54483f') + path('M-70 -74H-4V-20C-4 0 -96 4 -98 -8C-98 -26 -74 -30 -70 -40ZM70 -74H4V-20C4 0 96 4 98 -8C98 -26 74 -30 70 -40Z', '#3d2b26') + line('M-72 -72H-4M72 -72H4', '#7a5a46', 12);
    if (a !== 'axe') s += line(back, '#3f6b4d', 52) + hand(back);
    s += path('M-104 -430C-60 -452 60 -452 104 -430C116 -330 112 -230 120 -160C60 -142 -60 -142 -120 -160C-112 -230 -116 -330 -104 -430Z', 'url(#sgTunic)') + path('M-114 -270H114L117 -232H-117Z', '#5b3a28') + rect(-24, -276, 48, 50, '#d9a944', 'rx="6"') + rect(-12, -264, 24, 26, '#5b3a28') + line('M-46 -224C-50 -200 -52 -180 -54 -156M46 -224C50 -200 52 -180 54 -156M0 -222V-148', '#244536', 4, 'opacity=".6"');
    if (a === 'axe') s += line('M40 -318L236 -610', '#7a5a3c', 17) + path('M196 -600C232 -650 292 -640 316 -590C286 -588 262 -570 244 -536Z', '#c9d3dc') + line('M316 -590C286 -588 262 -570 244 -536', '#fff', 5) + line(back, '#3f6b4d', 52) + hand(back);
    s += line(front, '#4a7a58', 52) + hand(front) + path('M-76 -436C-40 -414 40 -414 76 -436L66 -396C30 -378 -30 -378 -66 -396Z', '#6a3e58');
    return s + at(0, -508, 1, head(o.old, o.mood, o.side));
  }

  /* ---------- trees and seasons ---------- */
  /** A tree, root at 0 0, about 430 high. k.gold: the golden one of the last scene. */
  var TREE = 'M-26 0C-16 -70 -20 -120 -14 -170C-50 -210 -104 -222 -136 -262L-130 -270C-92 -246 -52 -236 -18 -212C-24 -270 -58 -310 -66 -352L-56 -354C-36 -318 -10 -290 0 -250C10 -300 42 -330 50 -376L60 -374C58 -326 36 -286 20 -218C60 -240 98 -250 130 -284L138 -276C110 -236 60 -214 22 -176C18 -120 16 -60 30 0Z';
  function tree(x, y, s, o) {
    o = o || {};
    var tint = o.tint || ['#f7c3cf', '#fbdce0', '#f0a3b6'], sp1 = times(9, function (i) { var a = i * 0.72; return dot(Math.cos(a) * 118 * (i % 2 ? 1 : 0.62), -318 + Math.sin(a) * 84 * (i % 2 ? 1 : 0.6), R(58, 78), tint[i % 2 ? 0 : 2]); }) + times(7, function (i) { return dot(-96 + i * 32, -352 + Math.abs(i - 3) * 20, R(34, 48), tint[1]); }) +
      times(46, function () { var a = R(0, 6.283), r = Math.sqrt(R(0, 1)); return dot(Math.cos(a) * r * 176, -318 + Math.sin(a) * r * 122, R(4, 8), R(0, 1) > 0.5 ? '#fff6f2' : '#e88aa4'); });
    var fall = times(9, function (i) { var a = i * 0.72; return dot(Math.cos(a) * 118 * (i % 2 ? 1 : 0.62), -318 + Math.sin(a) * 84 * (i % 2 ? 1 : 0.6), R(56, 76), ['#d98a35', '#c96a2c', '#e3a94a'][i % 3]); }) + times(16, function () { var a = R(0, 6.283), r = Math.sqrt(R(0, 1)); return dot(Math.cos(a) * r * 150, -310 + Math.sin(a) * r * 100, 12, '#ffd55e', 'stroke="#c98a24" stroke-width="2"'); });
    var ice = path(TREE, '#7d7f90') + line('M-134 -268C-96 -246 -54 -236 -20 -214M-60 -354C-38 -318 -12 -290 -2 -254M54 -376C50 -330 32 -290 16 -232M134 -284C100 -250 62 -240 26 -214', '#fff', 11) + line('M-96 -246V-216M-60 -232V-206M70 -240V-212M104 -258V-232M-40 -312V-286M42 -320V-296', '#dff1fb', 5) + times(16, function () { return dot(R(-136, 136), R(-370, -230), R(2, 4.5), '#fff'); });
    return at(x, y, s, (o.ice === false ? '' : wi(ice)) + (o.only ? '' : sp(path(TREE, 'url(#sgBark)') + g('sg-sway', sp1)) + (o.fall ? au(path(TREE, 'url(#sgBark)') + fall) : '')));
  }
  function flowers(n, x0, x1, y0, y1, s) { return times(n, function (i) { var x = R(x0, x1), y = R(y0, y1), k = s * R(0.7, 1.2), c = ['#fff6ea', '#f2c14e', '#e2687c', '#b58ad6', '#fff6ea'][i % 5]; return at(x, y, n1(k), line('M0 0V-20', '#3d7038', 3) + times(5, function (j) { var a = j * 1.257; return dot(Math.cos(a) * 6, -26 + Math.sin(a) * 6, 5, c); }) + dot(0, -26, 4, '#e9a22e')); }); }
  /** Falling flakes, petals or hail: two copies, so that they can fall without end. */
  function falling(cls, n, f) { var a = times(n, f); return g(cls, a + '<g transform="translate(0 -900)">' + a + '</g>'); }
  var snowfall = wi(falling('sg-flakes', 90, function () { return dot(R(0, 1600), R(0, 900), R(2, 6), '#fff', 'opacity="' + n1(R(0.5, 1)) + '"'); }));
  var petals = sp(falling('sg-petals', 26, function (i) { return oval(R(0, 1600), R(0, 900), 7, 4, i % 2 ? '#fbdce0' : '#f0a3b6', 'opacity=".85"'); }));
  function sky() { return DEFS + rect(0, 0, 1600, 900, 'url(#sgSky)') + sp(dot(1120, 210, 300, 'url(#sgSun)') + dot(1120, 210, 54, '#fff6d6') + [[360, 180, 1], [820, 120, 0.8], [1380, 300, 1.1]].map(function (c) { return at(c[0], c[1], c[2], path('M-130 20C-140 -10 -100 -26 -74 -14C-60 -54 0 -56 16 -22C44 -44 90 -28 88 0C120 -4 134 14 120 24Z', '#fff', 'opacity=".85"')); }).join('')) + au(rect(0, 0, 1600, 900, 'url(#sgFall)')) + wi(rect(0, 0, 1600, 900, 'url(#sgCold)')); }
  function hills(y, a, b, c) { var d = 'M0 ' + y + 'C200 ' + (y - 70) + ' 380 ' + (y - 60) + ' 560 ' + (y - 20) + 'C760 ' + (y - 80) + ' 960 ' + (y - 70) + ' 1120 ' + (y - 24) + 'C1300 ' + (y - 70) + ' 1460 ' + (y - 60) + ' 1600 ' + (y - 10) + 'V920H0Z'; return path(d, a) + au(path(d, c || a)) + wi(path(d, b)); }
  function ground(y) { var d = 'M0 ' + y + 'C300 ' + (y - 34) + ' 520 ' + (y - 30) + ' 800 ' + (y - 14) + 'C1060 ' + (y - 34) + ' 1340 ' + (y - 30) + ' 1600 ' + y + 'V920H0Z'; return path(d, 'url(#sgLawn)') + au(path(d, '#b9a04e')) + wi(path(d, 'url(#sgSnow)') + line('M120 ' + (y + 90) + 'C300 ' + (y + 70) + ' 420 ' + (y + 76) + ' 560 ' + (y + 92) + 'M900 ' + (y + 60) + 'C1080 ' + (y + 44) + ' 1200 ' + (y + 50) + ' 1340 ' + (y + 64), '#a9bccd', 6, 'opacity=".6"')); }
  /** The castle, foot at 0 0, about 420 high. */
  var CASTLE = 'M-180 0V-210H-150V-190H-120V-210H-90V-190H-60V-250H60V-190H90V-210H120V-190H150V-210H180V0Z';
  function castle(x, y, s) {
    function tower(a, w, h) { return rect(a - w / 2, -h, w, h, 'url(#sgStone)') + path('M' + (a - w / 2 - 12) + ' ' + -h + 'L' + a + ' ' + (-h - w * 1.3) + 'L' + (a + w / 2 + 12) + ' ' + -h + 'Z', '#6d4a62') + wi(path('M' + (a - w / 2 - 14) + ' ' + (-h + 4) + 'L' + a + ' ' + (-h - w * 1.3 - 6) + 'L' + (a + w / 2 + 14) + ' ' + (-h + 4) + 'C' + (a + w / 4) + ' ' + (-h - 16) + ' ' + (a - w / 4) + ' ' + (-h - 18) + ' ' + (a - w / 2 - 14) + ' ' + (-h + 4) + 'Z', '#f4f8fb')) + path('M' + (a - 12) + ' ' + (-h + 78) + 'V' + (-h + 44) + 'C' + (a - 12) + ' ' + (-h + 26) + ' ' + (a + 12) + ' ' + (-h + 26) + ' ' + (a + 12) + ' ' + (-h + 44) + 'V' + (-h + 78) + 'Z', '#3a2c3c') + line('M' + a + ' ' + (-h - w * 1.3) + 'v-34', '#4a3128', 4) + path('M' + a + ' ' + (-h - w * 1.3 - 34) + 'l34 9l-34 9Z', '#c9504a'); }
    return at(x, y, s, tower(-60, 74, 320) + tower(150, 80, 290) + tower(-170, 84, 250) + path(CASTLE, 'url(#sgStone)') + line('M-150 -150H-118M-90 -120H-62M70 -150H104M100 -90H140M-140 -60H-106M40 -200H70', '#6a5f66', 4, 'opacity=".5"') + path('M-34 0V-70C-34 -116 34 -116 34 -70V0Z', '#4a3128') + line('M0 -102V0M-34 -50H34', '#2e1f1a', 4) + [[-110, -130], [110, -130], [0, -180]].map(function (p) { return path('M' + (p[0] - 15) + ' ' + p[1] + 'v-34c0 -20 30 -20 30 0v34Z', '#3a2c3c'); }).join('') + wi(line('M-178 -212H-152M-118 -212H-92M-58 -252H58M92 -212H118M152 -212H178', '#f8fbfd', 11)));
  }

  /* ---------- 1. the garden ---------- */
  var far = hills(560, '#8fb87a', '#dfe7ee', '#c9a85c') + [150, 320, 1270, 1450].map(function (x, i) { return tree(x, 560, 0.36 + i % 2 * 0.06); }).join('') + g('sg-wall', rect(-50, 486, 1700, 90, '#a5917f') + line('M-50 516H1650M-50 546H1650' + times(34, function (i) { return 'M' + (i * 50 - 20) + ' 486V516M' + (i * 50 + 6) + ' 516V546M' + (i * 50 - 20) + ' 546V576'; }), '#7d6a5c', 3) + rect(-50, 478, 1700, 14, '#c0ad9a') + wi(rect(-50, 470, 1700, 16, '#f8fbfd', 'rx="8"')));
  var castleL = castle(800, 590, 0.92);
  var lawn = ground(600) + path('M770 590C760 660 700 740 560 920H1010C900 760 836 660 830 590Z', '#e3cf9c', 'opacity=".9"') + wi(path('M770 590C760 660 700 740 560 920H1010C900 760 836 660 830 590Z', '#eaf0f5')) +
    [[500, 690, 0.92], [1110, 690, 0.95], [260, 670, 0.8], [1350, 676, 0.86]].map(function (t) { return tree(t[0], t[1], t[2], { fall: true }); }).join('') +
    g('sg-intrees', [[430, 458, 0, 0.9], [520, 400, 1, 0.86], [590, 470, 2, 0.9], [1036, 462, 3, 0.9], [1116, 404, 4, 0.88], [1196, 470, 5, 0.9], [230, 470, 6, 0.8], [1380, 460, 7, 0.84]].map(function (k) { return at(k[0], k[1], k[3], child(k[2], 'sit')); }).join('')) + sp(flowers(46, 60, 1540, 640, 740, 0.8));
  var BIRD = path('M-36 -18C-30 -50 0 -60 22 -52C30 -66 50 -62 52 -48L66 -44L52 -38C48 -14 14 -6 -10 -14L-56 2Z', '#4f86b8') + path('M-4 -18C14 -14 42 -18 46 -36C28 -44 4 -38 -4 -18Z', '#f2e2c0') + dot(42, -50, 3, '#1b1315');
  var birds = g('sg-birds', [[590, 330, -1, 0.62], [420, 330, 1, 0.62], [500, 300, 1, 0.55], [1030, 330, 1, 0.62], [1190, 340, -1, 0.62], [1110, 296, -1, 0.55]].map(function (b) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] * b[3] + ' ' + b[3] + ')">' + BIRD + '</g>'; }).join('')) + g('sg-wings', [[660, 250, 1], [900, 200, -1], [780, 150, 1], [980, 290, -1]].map(function (b, i) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] * 0.62 + ' .62)">' + g('sg-hop', BIRD + path('M-14 -44C-34 -84 -20 -104 6 -112C10 -84 14 -62 12 -46Z', '#3a6a98'), 'style="animation-delay:-' + i * 0.3 + 's"') + '</g>'; }).join(''));
  var playing = g('sg-play', [[610, 800, 0, 'run', 1.15], [716, 842, 1, 'up', 1.2], [880, 836, 2, 'up', 1.15], [990, 800, 3, 'run', 1.15], [802, 770, 5, 'up', 1.05], [500, 850, 4, 'up', 1.2], [1112, 850, 7, 'up', 1.2]].map(function (k, i) { return at(k[0], k[1], k[4], g('sg-hop', child(k[2], k[3]), 'style="animation-delay:-' + n1(i * 0.23) + 's"')); }).join('')) +
    g('sg-flee', [[420, 830, 0], [330, 800, 2], [1130, 820, 3], [1220, 850, 6], [250, 850, 4], [1310, 810, 1]].map(function (k) { return '<g transform="translate(' + k[0] + ' ' + k[1] + ') scale(' + (k[0] < 800 ? -1.15 : 1.15) + ' 1.15)">' + g('sg-hop', child(k[2], 'run', { sad: 1 })) + '</g>'; }).join(''));
  var inGarden = g('sg-gruff', at(800, 850, 0.98, giant({ mood: 'gruff', arms: 'hips' }))) + g('sg-glad', at(800, 850, 0.98, giant({ mood: 'glad', arms: 'wave' }))) + g('sg-sorry', at(800, 850, 0.98, giant({ mood: 'sad', arms: 'down' })));
  var front = sp(flowers(26, 40, 1560, 860, 905, 1.5));

  /* ---------- 2. the country ---------- */
  function house(x, y, s, c) { return at(x, y, s, rect(-44, -60, 88, 60, '#f0e0c4') + path('M-56 -58L0 -106L56 -58Z', c) + rect(-10, -34, 20, 34, '#6b4a38') + rect(-34, -46, 16, 16, '#7fa6b8') + rect(18, -46, 16, 16, '#7fa6b8')); }
  var land = path('M0 520C300 440 560 470 800 450C1060 470 1340 440 1600 520V920H0Z', '#8fbf68') + au(path('M0 520C300 440 560 470 800 450C1060 470 1340 440 1600 520V920H0Z', '#d1ab55')) + [[250, 610, 0.9, '#b5563c'], [350, 650, 1, '#8a4a5a'], [1260, 600, 0.9, '#b5563c'], [1370, 650, 1, '#4f6a7c'], [520, 810, 1.1, '#8a4a5a'], [1110, 800, 1.1, '#b5563c']].map(function (h) { return house(h[0], h[1], h[2], h[3]); }).join('') +
    line('M-20 800C300 700 420 780 620 740C800 700 960 790 1180 720C1340 690 1460 730 1620 700', '#ead8a8', 26);
  // the trees of other people: always as the season wants them
  function good(x, y, s) { return tree(x, y, s, { ice: false, fall: true }); }
  var others = [[170, 640, 0.42], [440, 620, 0.38], [1180, 620, 0.4], [1470, 640, 0.44], [620, 850, 0.5], [1010, 850, 0.5], [420, 860, 0.5], [1230, 860, 0.52], [300, 800, 0.46], [1350, 800, 0.46]].map(function (t) { return good(t[0], t[1], t[2]); }).join('');
  var island = path('M560 610C560 560 680 540 800 540C920 540 1040 560 1040 610L1046 640C1040 700 920 716 800 716C680 716 560 700 554 640Z', '#eef4f8') + castle(800, 600, 0.62).replace(/sg-wi/g, 'sg-ever') + [[640, 640, 0.3], [700, 656, 0.32], [900, 656, 0.32], [966, 640, 0.3]].map(function (t) { return tree(t[0], t[1], t[2], { only: true }).replace(/sg-wi/g, 'sg-ever'); }).join('') +
    path('M548 612C560 680 680 704 800 704C920 704 1040 680 1052 612V652C1040 724 920 748 800 748C680 748 560 724 548 652Z', '#a5917f') + line('M552 634C566 700 690 722 800 722C910 722 1034 700 1048 634', '#7d6a5c', 3) + line('M548 610C560 680 680 702 800 702C920 702 1040 680 1052 610', '#f8fbfd', 9) +
    '<g clip-path="url(#sgIsle)">' + falling('sg-flakes', 50, function () { return dot(R(540, 1060), R(0, 900), R(2, 4), '#fff'); }) + '</g>' + oval(800, 300, 300, 62, '#8b9bb0', 'opacity=".85"') + oval(700, 282, 140, 54, '#9fadc0') + oval(900, 286, 150, 56, '#9fadc0');
  var clip = '<defs><clipPath id="sgIsle"><rect x="548" y="310" width="504" height="340"/></clipPath></defs>';
  var walker = g('sg-walker', at(560, 760, 0.62, g('sg-stride', giant({ mood: 'gruff', arms: 'down', side: true }))));
  var greenIsle = castle(800, 620, 0.62) + good(640, 660, 0.34) + good(960, 660, 0.34);

  /* ---------- 3. the wall, from the road ---------- */
  function bricks(x0, x1, y0, y1) {
    var s = rect(x0, y0, x1 - x0, y1 - y0, '#a88f7c'), row = 0;
    for (var y = y0; y < y1; y += 44, row++) for (var x = x0 - (row % 2) * 52; x < x1; x += 104) { var a = Math.max(x, x0), b = Math.min(x + 104, x1); if (b - a > 8) s += rect(a + 2, y + 2, b - a - 4, Math.min(40, y1 - y - 2), ['#b39a86', '#a58a76', '#bba48f', '#9c8370'][Math.floor(R(0, 4))], 'rx="5"'); }
    return s;
  }
  var behind = tree(480, 520, 1, {}) + tree(1120, 520, 1, {}) + tree(800, 500, 0.9, {}) + castle(1330, 420, 0.8);
  var builder = g('sg-build', at(800, 690, 1, giant({ mood: 'gruff', arms: 'down' })) + rect(560, 268, 110, 44, '#b39a86', 'rx="5"') + rect(930, 268, 110, 44, '#a58a76', 'rx="5"') + dot(640, 296, 26, SKIN) + dot(960, 296, 26, SKIN));
  var wallBody = bricks(-100, 1700, 330, 740) + path('M-100 300H1700V338H-100Z', '#c9b6a2') + wi(path('M-100 304C200 270 300 300 500 286C800 270 1000 300 1200 284C1400 276 1500 296 1700 286V322H-100Z', '#f8fbfd'));
  var hole = g('sg-hole', path('M1000 740C990 690 1006 650 1040 646C1080 644 1096 690 1090 740Z', '#4b6b3c') + path('M1014 740C1008 700 1020 664 1042 662C1070 662 1080 700 1076 740Z', '#9fc463') + at(1030, 776, 1.05, child(2, 'run')) + at(930, 800, 1.1, child(3, 'look')));
  var board = g('sg-board', line('M676 640V480M924 640V480', '#4a3128', 15) + path('M610 384L992 376L998 540L604 546Z', '#8a6444') + path('M622 396L980 388L986 528L616 534Z', '#f2e6c8') + '<g font-family="Georgia, serif" font-weight="700" fill="#3a2320" text-anchor="middle"><text x="800" y="436" font-size="40" textLength="316" lengthAdjust="spacingAndGlyphs">TRESPASSERS</text><text x="800" y="474" font-size="30" textLength="150" lengthAdjust="spacingAndGlyphs">WILL BE</text><text x="800" y="516" font-size="40" textLength="316" lengthAdjust="spacingAndGlyphs">PROSECUTED</text></g>' + dot(634, 408, 5, '#4a3128') + dot(970, 400, 5, '#4a3128') + dot(974, 516, 5, '#4a3128') + dot(628, 522, 5, '#4a3128'));
  var broken = '<defs>' + grad('sgGap', [[0, '#cfe6e0', 0], [0.5, '#e4ecd2', 1], [1, '#fdeecb']], 0, 1) + '</defs>' + path('M520 300H1080V760H520Z', 'url(#sgGap)') + path('M500 620C640 590 960 590 1100 620V760H500Z', 'url(#sgLawn)') + tree(620, 690, 0.74, { ice: false }) + tree(1000, 690, 0.74, { ice: false }) + at(800, 640, 0.5, '') + bricks(-100, 500, 330, 740) + bricks(1100, 1700, 330, 740) + rect(-100, 300, 560, 38, '#c9b6a2') + rect(1140, 300, 560, 38, '#c9b6a2') +
    path('M500 330L460 330L470 374L520 378L506 418L560 424L544 466L590 510L560 554L610 600L586 644L640 690L620 742H500Z', '#b39a86') + path('M1100 330L1140 330L1130 374L1080 378L1094 418L1040 424L1056 466L1010 510L1040 554L990 600L1014 644L960 690L980 742H1100Z', '#a58a76') +
    [[560, 760, 20], [640, 790, -14], [700, 752, 8], [930, 780, 24], [1010, 764, -20], [1060, 800, 6], [480, 800, 12]].map(function (b) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + b[2] + ')">' + rect(-44, -20, 88, 38, '#b39a86', 'rx="5"') + line('M-40 -18H40', '#d6c3ae', 4) + '</g>'; }).join('');
  var road = path('M0 730H1600V920H0Z', '#d9c39a') + wi(path('M0 730H1600V748H0Z', '#eef4f8')) + times(40, function () { return oval(R(0, 1600), R(756, 900), R(5, 20), R(3, 9), R(0, 1) > 0.5 ? '#b39b76' : '#a38a68'); }) + sp(flowers(18, 20, 560, 736, 752, 0.9) + flowers(18, 1040, 1590, 736, 752, 0.9));
  var flower = g('sg-flower', at(560, 800, 1.5, g('sg-stem', line('M0 10C-6 -40 10 -70 0 -110', '#4d8a45', 8) + path('M0 -20C-30 -50 -56 -46 -70 -26C-44 -14 -20 -8 0 -12ZM2 -36C30 -66 54 -62 66 -44C44 -32 22 -26 2 -28Z', '#5f9a4e') + times(8, function (i) { return '<ellipse cx="0" cy="-31" rx="13" ry="22" fill="' + (i % 2 ? '#e2687c' : '#ef8f9d') + '" transform="translate(0 -128) rotate(' + i * 45 + ')"/>'; }) + dot(0, -128, 22, '#f2c14e') + dot(-8, -132, 2.6, '#4a2b1c') + dot(8, -132, 2.6, '#4a2b1c') + line('M-6 -118Q0 -123 6 -118M-13 -141L-5 -144M13 -141L5 -144', '#4a2b1c', 2.4)))) + wi(path('M440 800C490 776 640 774 690 802C640 830 490 830 440 800Z', '#f8fbfd'));
  var outside = flower + g('sg-sadkids', [[560, 842, 0, 'look'], [650, 860, 3, 'look'], [744, 846, 2, 'look'], [880, 858, 1, 'look'], [968, 842, 4, 'look'], [1050, 862, 5, 'look']].map(function (k) { return at(k[0], k[1], 1.5, child(k[2], k[3])); }).join('')) +
    g('sg-dusty', [[620, 846, 6], [780, 862, 7], [940, 850, 4]].map(function (k) { return at(k[0], k[1], 1.5, child(k[2], 'up', { sad: 1 })); }).join('') + [[560, 850], [860, 870], [1020, 856], [700, 872]].map(function (d, i) { return oval(d[0], d[1], 90, 26, '#efdcb4', 'class="sg-dust" opacity=".7" style="animation-delay:-' + i + 's"'); }).join('')) +
    g('sg-axe', at(800, 850, 0.92, giant({ mood: 'glad', arms: 'axe' })) + at(560, 850, 1.3, child(0, 'up')) + at(1090, 850, 1.3, child(3, 'up')));

  /* ---------- 4. Snow, Frost, the North Wind and the Hail ---------- */
  var iceBack = DEFS + rect(0, 0, 1600, 900, 'url(#sgCold)') + path('M0 560C200 490 380 500 560 540C760 480 960 490 1120 536C1300 490 1460 500 1600 550V920H0Z', '#dfe7ee');
  function cold(s) { return s.replace(/sg-wi/g, 'sg-ever'); }
  var iceMid = cold(castle(1000, 620, 1)) + path('M0 620C300 586 520 590 800 606C1060 586 1340 590 1600 620V920H0Z', 'url(#sgSnow)') + cold(tree(470, 720, 1.15, { only: true })) + cold(tree(1330, 720, 1.1, { only: true })) + cold(tree(210, 700, 1, { only: true }));
  var snowLady = g('sg-lady', path('M640 420C560 520 420 700 300 860C500 920 900 920 1060 850C900 720 800 540 724 420Z', '#fff') + line('M640 470C580 600 500 740 420 850M682 480C680 620 660 760 640 880M722 470C780 600 850 740 930 850', '#c3d4e4', 6) + path('M636 424C650 500 714 500 728 424L704 400H660Z', '#dce9f4') + path('M632 440C560 460 520 440 470 400L460 416C506 480 570 510 640 500ZM732 440C800 460 850 440 900 396L912 412C866 480 800 510 726 500Z', '#eef5fb') + dot(464, 404, 13, '#e3eef8') + dot(908, 400, 13, '#e3eef8') +
    dot(682, 360, 46, '#e8f1fa') + path('M632 366C620 290 744 290 732 366C740 400 752 430 744 456C724 430 728 390 720 344C694 330 668 330 644 344C636 390 640 430 620 456C612 430 624 400 632 366Z', '#fff') + path('M640 322L650 280L668 308L682 268L696 308L714 280L724 322Z', '#bfe0f2') + line('M662 360Q668 354 674 360M690 360Q696 354 702 360', '#5d7690', 4) + line('M670 380Q682 390 694 380', '#8aa0b8', 4) + times(26, function () { return dot(R(420, 920), R(700, 880), R(3, 6), '#dbe8f3'); }));
  var frost = g('sg-frost', at(1010, 800, 1, path('M-34 0L-26 -210H26L34 0Z', '#a8cbe2') + line('M-20 0L-14 -190M0 0V-200M20 0L14 -190', '#e3f3fb', 4) + path('M-44 -220L-60 -120L-34 -150L-20 -100L0 -146L20 -100L34 -150L60 -120L44 -220Z', '#cfe6f4') + line('M-34 -210L-120 -270L-170 -330', '#a8cbe2', 20) + line('M36 -210L70 -130', '#a8cbe2', 20) + line('M-168 -328L-214 -388', '#7a5a46', 8) + path('M-226 -408L-204 -396L-214 -374C-236 -380 -238 -396 -226 -408Z', '#f4fbff') + dot(0, -262, 36, '#d9edf8') + path('M-40 -262L-54 -310L-30 -296L-20 -336L0 -302L20 -336L30 -296L54 -310L40 -262C20 -290 -20 -290 -40 -262Z', '#fff') + path('M-14 -232L0 -176L14 -232Z', '#fff') + dot(-12, -262, 4, '#3f5f7c') + dot(8, -262, 4, '#3f5f7c') + line('M-12 -244Q-2 -238 8 -244', '#6a8aa6', 4)) + g('sg-paint', times(14, function () { return dot(R(740, 840), R(360, 440), R(2, 5), '#fff'); })));
  var wind = g('sg-wind', line('M700 330C860 300 980 350 1130 310M690 370C860 350 1000 410 1180 380M680 410C840 420 960 460 1120 450', '#f4f9fd', 9, 'class="sg-gust"') + at(560, 360, 1.3, path('M-180 190C-210 80 -150 10 -60 0C30 0 90 70 100 190C40 240 -120 240 -180 190Z', '#7a675c') + times(26, function (i) { var a = i / 25 * 3.14; return dot(-40 - Math.cos(a) * 128, 150 - Math.sin(a) * 140, 24, i % 2 ? '#a8948a' : '#c4b3a8'); }) + dot(0, 30, 74, '#b9cbdc') + path('M-76 30C-96 -60 -30 -100 40 -70C10 -60 -10 -50 -20 -30C-40 -20 -60 0 -76 30Z', '#e9f1f8') + path('M-60 60C-70 130 -20 160 20 140C50 126 60 104 56 84C30 100 -20 100 -60 60Z', '#e9f1f8') + oval(36, 50, 32, 26, '#a5bace') + path('M62 34C80 30 92 40 92 48C92 58 80 66 62 62Z', '#8ca3ba') + dot(88, 48, 9, '#50667e') + line('M0 6L30 14M44 8L62 2', '#6f879f', 8) + dot(24, 24, 5, '#2b3d50') + dot(54, 20, 5, '#2b3d50')));
  var hail = g('sg-hail', g('sg-runner', at(1000, 380, 0.9, g('sg-jig', line('M-16 -60L-40 -14L-20 0M16 -60L44 -30L66 -40', '#5d6672', 18) + path('M-34 -170H34L44 -50H-44Z', '#7d8793') + line('M-30 -158L-84 -196M30 -158L88 -214', '#7d8793', 18) + dot(-84, -196, 12, '#c8d2dc') + dot(88, -214, 12, '#c8d2dc') + path('M-30 -172C-40 -240 40 -240 30 -172Z', '#656e7a') + dot(0, -196, 27, '#cdd8e2') + line('M-14 -206L-4 -200M14 -206L4 -200', '#3b444e', 5) + dot(-8, -196, 3.5, '#2b3440') + dot(8, -196, 3.5, '#2b3440') + path('M-10 -184Q0 -174 10 -184Z', '#3b444e')))) + falling('sg-stones', 70, function () { return dot(R(300, 1500), R(0, 900), R(4, 9), '#eef5fb', 'stroke="#a9bccd" stroke-width="1.5"'); }));

  /* ---------- 5. at the window ---------- */
  var view = sky().replace(DEFS, '') + hills(470, '#8fb87a', '#dfe7ee') + ground(500) + tree(800, 600, 0.7) + tree(1020, 600, 0.74) + tree(910, 540, 0.4) + g('sg-intrees', [[750, 440, 0], [820, 400, 1], [980, 436, 3], [1050, 400, 4]].map(function (k) { return at(k[0], k[1], 0.62, child(k[2], 'sit')); }).join('')) + snowfall;
  var frame = '<defs>' + grad('sgRoom', [[0, '#3a2a30'], [1, '#6e5348']], 1, 0) + '</defs><path fill-rule="evenodd" d="M-50 -50H1650V950H-50ZM700 640V250C700 60 1120 60 1120 250V640Z" fill="url(#sgRoom)"/>' + line('M120 120H300M360 220H560M140 330H330M1220 180H1400M1260 320H1500M200 560H420M1240 520H1440M330 440H520', '#2b1e24', 6, 'opacity=".5"') +
    line('M700 640V250C700 60 1120 60 1120 250V640', '#8f7a6c', 30) + line('M910 108V640M700 330H1120', '#4a3128', 12) + rect(660, 636, 500, 34, '#a08a7a', 'rx="6"') + path('M590 70C620 260 610 460 560 690H640C676 470 680 270 690 90Z', '#8f3f4a') + path('M1230 70C1200 260 1210 460 1260 690H1180C1144 470 1140 270 1130 90Z', '#7a3340') + rect(560, 52, 700, 20, '#c99a4a', 'rx="10"') + wi(path('M716 636C780 606 840 622 900 628C980 612 1060 618 1106 636Z', '#f4f8fb')) +
    g('sg-linnet', at(1060, 636, 1, line('M-4 -14V0M6 -14V0', '#5a3a30', 3) + path('M-36 -18C-30 -50 0 -60 22 -52C30 -66 50 -62 52 -48L66 -44L52 -38C48 -14 14 -6 -10 -14L-56 2Z', '#8a5f42') + path('M-4 -18C14 -14 42 -18 46 -36C28 -44 4 -38 -4 -18Z', '#d9694f') + path('M30 -60C40 -66 50 -60 50 -54L34 -52Z', '#c9413c') + dot(42, -50, 3, '#1b1315') + path('M-30 -22C-14 -40 8 -40 16 -28C4 -16 -14 -14 -30 -22Z', '#5d3d2b')) + g('sg-notes', [[1020, 560], [960, 520], [900, 560]].map(function (n, i) { return at(n[0], n[1], 1, line('M0 0V-40L22 -46V-8', '#fff6dc', 4) + oval(-7, 0, 9, 7, '#fff6dc') + oval(15, -7, 9, 7, '#fff6dc')).replace('<g ', '<g opacity="' + (0.9 - i * 0.2) + '" '); }).join('')));
  function atWindow(old, mood) { return at(560, 1010, 1.06, giant({ old: old, mood: mood, side: true, arms: 'reach' })); }
  var bed = g('sg-bed', path('M240 560C240 500 280 470 330 470V920H240Z', '#4a3128') + path('M300 700C360 640 470 640 560 660L580 760H300Z', '#efe6d6') + '<g transform="translate(470 620) rotate(-24)">' + head(false, 'glad', true) + '</g>' + path('M380 740C560 680 880 690 1180 740L1220 930H340Z', '#4f6d92') + line('M420 760C600 710 860 716 1150 764M560 730L540 920M780 714L790 920M1000 726L1040 920', '#38506f', 6) + path('M380 740C560 680 880 690 1180 740L1184 776C880 730 560 720 372 780Z', '#efe6d6'));
  var sitter = g('sg-young', atWindow(false, 'sad')) + g('sg-melt', atWindow(false, 'glad')) + g('sg-aged', atWindow(true, 'glad'));

  /* ---------- 6. the farthest corner ---------- */
  var cornerBack = sky() + hills(520, '#8fb87a', '#dfe7ee') + g('sg-standing', cold(bricks(-50, 1650, 420, 640)).replace(/#b39a86/g, '#9c8b82') + rect(-50, 404, 1700, 22, '#c0ad9a') + wi(rect(-50, 392, 1700, 22, '#f8fbfd', 'rx="10"')));
  // here the trees have a season of their own: "bare" and "bloom"
  function own(s) { return s.replace(/class="sg-sp"/g, 'class="sg-bloom"').replace(/class="sg-wi"/g, 'class="sg-bare"'); }
  var bigTree = own(tree(960, 770, 1.5)) + g('sg-bare', falling('sg-flakes', 60, function () { return dot(R(640, 1300), R(0, 900), R(2, 6), '#fff'); }));
  var cornerGround = ground(700) + g('sg-bare', path('M560 790C640 716 1260 716 1380 790C1300 880 640 880 560 790Z', '#eef4f8')) + g('sg-bloom', flowers(24, 560, 1350, 760, 840, 1));
  var boyCries = g('sg-boy', at(850, 800, 1.35, kid({ c: LITTLE.c, h: LITTLE.h, pose: 'cry' })));
  var comes = g('sg-comes', at(560, 850, 1, giant({ mood: 'sad', side: true, arms: 'down' })));
  var lifts = g('sg-lifts', at(560, 850, 1, giant({ mood: 'glad', side: true, arms: 'reach' })) + at(828, 450, 1.25, kid({ c: LITTLE.c, h: LITTLE.h, pose: 'sit' })) + path('M790 462C800 490 850 490 862 462Z', SKIN));
  var kiss = g('sg-kiss', at(560, 850, 1, giant({ mood: 'glad', side: true, arms: 'reach' })) + at(690, 400, 1.3, '<g transform="rotate(-10)">' + line('M-6 -60L-46 -66M6 -58L-40 -52', LITTLE.c, 9) + kid({ c: LITTLE.c, h: LITTLE.h, pose: 'sit' }) + '</g>') + line('M700 440C720 450 760 470 812 466', '#4a7a58', 46));
  var treetop = g('sg-sings', [[1060, 330, 1], [860, 300, -1], [1160, 420, -1]].map(function (b) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] * 0.8 + ' .8)">' + BIRD + '</g>'; }).join(''));

  /* ---------- 7. the armchair ---------- */
  var oldMan = path('M560 850V470C560 330 640 270 800 270C960 270 1040 330 1040 470V850Z', '#8f3f4a') + path('M596 840V480C596 370 670 310 800 310C930 310 1004 370 1004 480V840Z', '#a8525a') + times(9, function (i) { return dot(660 + i % 3 * 140, 370 + Math.floor(i / 3) * 70, 6, '#7a3340'); }) +
    path('M690 700C640 740 640 820 650 872H738L760 740ZM910 700C960 740 960 820 950 872H862L840 740Z', '#54483f') + path('M640 860H742V890C700 900 640 898 622 886C622 872 634 868 640 860ZM960 860H858V890C900 900 960 898 978 886C978 872 966 868 960 860Z', '#3d2b26') +
    path('M690 480C740 456 860 456 910 480C930 580 940 680 930 752C850 772 750 772 670 752C660 680 670 580 690 480Z', 'url(#sgTunic)') + path('M672 640C740 620 860 620 928 640L940 770C850 800 750 800 660 770Z', '#7c6a94') + line('M700 650L690 780M760 636V796M840 636V796M900 650L910 780M668 700C760 680 840 680 934 700M664 744C760 728 840 728 938 744', '#a795bd', 4) +
    at(800, 420, 1.02, head(true, 'glad')) + line('M700 510C640 560 620 600 612 650M900 510C960 560 980 600 988 650', '#4a7a58', 50) + dot(610, 656, 26, SKIN) + dot(990, 656, 26, SKIN) + path('M540 660H640C660 660 660 700 640 704L630 860H552C540 800 530 700 540 660ZM1060 660H960C940 660 940 700 960 704L970 860H1048C1060 800 1070 700 1060 660Z', '#8f3f4a');
  var around = [[440, 860, 0, 'run'], [510, 800, 5, 'up'], [1110, 860, 3, 'run'], [1170, 800, 2, 'up'], [330, 820, 4, 'up'], [1290, 850, 1, 'up']].map(function (k, i) { return at(k[0], k[1], 1.2, g('sg-hop', child(k[2], k[3]), 'style="animation-delay:-' + n1(i * 0.21) + 's"')); }).join('');

  /* ---------- 8. the white tree ---------- */
  var holyBack = DEFS + rect(0, 0, 1600, 900, 'url(#sgCold)') + path('M0 540C200 470 380 480 560 520C760 460 960 470 1120 516C1300 470 1460 480 1600 530V920H0Z', '#dfe7ee') + bricks(-50, 1650, 470, 650).replace(/#b39a86/g, '#aba3a6').replace(/#a58a76/g, '#9f979c').replace(/#bba48f/g, '#b5aeb0').replace(/#9c8370/g, '#979096') + rect(-50, 444, 1700, 24, '#f8fbfd', 'rx="10"') + path('M0 640C300 606 520 610 800 626C1060 606 1340 610 1600 640V920H0Z', 'url(#sgSnow)');
  var gold = '<defs>' + grad('sgGold', [[0, '#fff0b0'], [0.5, '#e3ac3f'], [1, '#a8702a']], 1, 0.2) + '</defs>' + g('sg-holy', dot(900, 430, 560, 'url(#sgHoly)')) + at(900, 780, 1.55, path(TREE, 'url(#sgGold)') + times(64, function (i) { var a = i * 2.4, r = Math.sqrt(i / 64); return dot(Math.cos(a) * r * 176, -312 + Math.sin(a) * r * 104, R(20, 34), i % 3 ? '#ffffff' : '#f3eefa', 'opacity=".92"'); }) + line('M-134 -266C-96 -246 -54 -236 -20 -214M-60 -352C-38 -318 -12 -290 -2 -254M54 -374C50 -330 32 -290 16 -232M134 -280C100 -250 62 -240 26 -214', '#e3ac3f', 6) + times(70, function (i) { var a = i * 2.4 + 1, r = Math.sqrt(i / 70), x = Math.cos(a) * r * 190, y = -312 + Math.sin(a) * r * 118; return times(5, function (j) { return dot(x + Math.cos(j * 1.257) * 6, y + Math.sin(j * 1.257) * 6, 5, '#fff', 'stroke="#e6dcee" stroke-width=".8"'); }) + dot(x, y, 3, '#f2c95a'); }) +
    [[-120, -210], [-62, -196], [62, -200], [118, -222], [-150, -262], [150, -270], [20, -262], [-24, -300]].map(function (p) { return line('M' + p[0] + ' ' + (p[1] - 20) + 'V' + p[1], '#c98f34', 2.5) + dot(p[0], p[1] + 11, 12, '#cfd8e2', 'stroke="#8d9bab" stroke-width="2"') + dot(p[0] - 4, p[1] + 7, 3.5, '#fff'); }).join('')) + falling('sg-petals', 34, function () { return oval(R(560, 1260), R(0, 900), 7, 4.5, '#fff'); });
  /** The child under the tree, arms open. */
  var holyChild = g('sg-child', dot(900, 700, 150, 'url(#sgHoly)') + at(900, 810, 1.6, path('M-14 -70H14L24 -6C10 0 -10 0 -24 -6Z', '#fffdf6') + line('M-8 -4V2M8 -4V2', '#f0c4a0', 8) + line('M-12 -62L-36 -46M12 -62L36 -46', '#fffdf6', 10) + dot(-40, -44, 7, '#f0c4a0') + dot(40, -44, 7, '#f0c4a0') + dot(-40, -44, 1.9, '#b0483c') + dot(40, -44, 1.9, '#b0483c') + dot(-8, 1, 1.5, '#b0483c') + dot(8, 1, 1.5, '#b0483c') + dot(0, -85, 15, '#f0c4a0') + path('M-16 -84C-20 -108 20 -108 16 -84C10 -96 -6 -97 -16 -84Z', '#e2b866') + dot(-5, -85, 1.9, '#33211b') + dot(5, -85, 1.9, '#33211b') + line('M-5 -78Q0 -73 5 -78', '#a2503c', 1.9)));
  var comesOld = g('sg-runs', at(560, 860, 0.94, giant({ old: true, mood: 'glad', side: true, arms: 'reach' }))) + g('sg-angry', at(560, 860, 0.94, giant({ old: true, mood: 'angry', side: true, arms: 'hips' })));
  var kneels = g('sg-kneels', at(600, 860, 0.94, path('M-110 -250C-150 -150 -150 -60 -130 0H70C90 -80 90 -180 90 -250Z', '#6a3e58') + path('M-90 -120H40L150 -84C170 -76 170 -30 150 -20H40V0H-150C-166 -30 -120 -60 -90 -70Z', '#54483f') + path('M-150 -34H-96V0H-170C-176 -16 -166 -30 -150 -34Z', '#3d2b26') + path('M-100 -330C-60 -352 60 -352 100 -330C112 -250 104 -160 108 -84C60 -66 -60 -66 -116 -84C-108 -160 -112 -250 -100 -330Z', 'url(#sgTunic)') + line('M-104 -150H106', '#5b3a28', 30) + line('M76 -300C130 -270 150 -240 168 -206', '#4a7a58', 48) + line('M-50 -296C40 -240 100 -210 160 -190', '#4a7a58', 46) + dot(172, -198, 25, SKIN) + path('M-72 -336C-40 -314 40 -314 72 -336L62 -296C30 -278 -30 -278 -62 -296Z', '#6a3e58') + at(10, -404, 1, '<g transform="rotate(10)">' + head(true, 'awe', true) + '</g>')));
  var sleeps = g('sg-sleeps', '<g transform="translate(0 -44)">' + path('M500 850C520 790 640 760 760 764C900 760 1060 770 1140 820C1170 850 1150 872 1100 874H540C510 874 494 866 500 850Z', 'url(#sgTunic)') + path('M1010 780C1090 784 1160 810 1190 850C1196 868 1180 876 1150 876H1000Z', '#54483f') + '<g transform="translate(560 800) rotate(-78) scale(.9)">' + head(true, 'asleep') + '</g>' + line('M720 800C780 830 830 836 890 826', '#4a7a58', 44) + dot(898, 826, 22, SKIN) + times(120, function (i) { var x = R(600, 1200), y = 874 - Math.pow(R(0, 1), 0.8) * (118 - Math.abs(x - 860) * 0.16); return at(x, y, n1(R(0.8, 1.4)), times(5, function (j) { return dot(Math.cos(j * 1.257) * 6, Math.sin(j * 1.257) * 6, 5.5, '#fff', 'stroke="#ddd6e6" stroke-width=".8"'); }) + dot(0, 0, 3, '#f2c95a')); }) +
    [[420, 866, 0], [1230, 860, 3], [1310, 880, 2], [330, 880, 5]].map(function (k) { return at(k[0], k[1], 1.25, child(k[2], 'look')); }).join('') + '</g>');

  function show(cue, cls) { return '.' + cls + '{opacity:0;transition:opacity 1.3s ease}[data-cue~="' + cue + '"] .' + cls + '{opacity:1}'; }
  var css = [
    '.sg-wi,.sg-au{opacity:0}.sg-sp,.sg-wi,.sg-au{transition:opacity 3s ease}[data-cue~="winter"] .sg-wi,[data-cue~="autumn"] .sg-au{opacity:1}[data-cue~="winter"] .sg-sp,[data-cue~="autumn"] .sg-sp{opacity:0}[data-cue~="winter"]:not([data-cue~="freeze"]) .sg-wi,[data-cue~="winter"]:not([data-cue~="freeze"]) .sg-sp{transition:none}',
    '.sg-bare{opacity:0}.sg-bare,.sg-bloom{transition:opacity 2.6s ease}[data-cue~="bare"] .sg-bare{opacity:1}[data-cue~="bare"] .sg-bloom{opacity:0}[data-cue~="bare"] .sg-bare,[data-cue~="bare"] .sg-bloom{transition:none}',
    [['play', 'sg-play'], ['flee', 'sg-flee'], ['wall', 'sg-wall'], ['birds', 'sg-birds'], ['wings', 'sg-wings'], ['trees', 'sg-intrees'], ['gruff', 'sg-gruff'], ['glad', 'sg-glad'], ['sorry', 'sg-sorry'], ['walk', 'sg-walker'], ['build', 'sg-build'], ['board', 'sg-board'], ['hole', 'sg-hole'], ['sadkids', 'sg-sadkids'], ['dusty', 'sg-dusty'], ['axe', 'sg-axe'], ['flower', 'sg-flower'], ['axe', 'sg-broken'],
      ['snow', 'sg-lady'], ['frost', 'sg-frost'], ['wind', 'sg-wind'], ['hail', 'sg-hail'], ['linnet', 'sg-linnet'], ['bed', 'sg-bed'], ['young', 'sg-young'], ['melt', 'sg-melt'], ['aged', 'sg-aged'], ['boy', 'sg-boy'], ['comes', 'sg-comes'], ['lifts', 'sg-lifts'], ['kiss', 'sg-kiss'], ['kiss', 'sg-sings'],
      ['child', 'sg-child'], ['runs', 'sg-runs'], ['angry', 'sg-angry'], ['kneels', 'sg-kneels'], ['sleeps', 'sg-sleeps'], ['isle', 'sg-isle'], ['greenisle', 'sg-greenisle']].map(function (c) { return show(c[0], c[1]); }).join(''),
    '[data-cue~="open"] .sg-standing{opacity:0}',
    '.sg-whole{transition:opacity .9s ease}[data-cue~="axe"] .sg-whole{opacity:0}',
    '.sg-hop{animation:sg-hop .8s ease-in-out infinite alternate}@keyframes sg-hop{from{transform:none}to{transform:translateY(-13px)}}',
    '.sg-sway{transform-origin:0 -180px;animation:sg-sway 5s ease-in-out infinite alternate}@keyframes sg-sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.6deg)}}',
    '.sg-flakes{animation:sg-down 11s linear infinite}.sg-petals{animation:sg-down 24s linear infinite}.sg-stones{animation:sg-down 1.5s linear infinite}@keyframes sg-down{from{transform:translateY(0)}to{transform:translateY(900px)}}',
    '.sg-stride{animation:sg-stride 1s ease-in-out infinite alternate}@keyframes sg-stride{from{transform:rotate(-2deg)}to{transform:rotate(2deg) translateY(-10px)}}',
    '[data-cue~="walk"] .sg-walker{animation:sg-walk 12s linear both}@keyframes sg-walk{from{transform:translateX(-240px)}to{transform:translateX(190px)}}',
    '.sg-tear{animation:sg-tear 1.6s ease-in infinite}@keyframes sg-tear{0%{opacity:0;transform:translateY(-4px)}30%{opacity:1}100%{opacity:0;transform:translateY(12px)}}',
    '.sg-dust{animation:sg-dust 3.4s ease-in-out infinite alternate}@keyframes sg-dust{from{transform:translateX(-30px)}to{transform:translateX(40px) translateY(-14px)}}',
    '.sg-gust{stroke-dasharray:300 120;animation:sg-gust 1.5s linear infinite}@keyframes sg-gust{to{stroke-dashoffset:-420}}',
    '[data-cue~="run"] .sg-runner{transform:translate(-240px,390px);animation:sg-run 3.2s ease-in-out infinite alternate}@keyframes sg-run{from{transform:translate(70px,370px)}to{transform:translate(-440px,400px)}}',
    '.sg-jig{animation:sg-jig .5s ease-in-out infinite alternate}@keyframes sg-jig{from{transform:translateX(-26px) rotate(-7deg)}to{transform:translateX(26px) rotate(7deg) translateY(-22px)}}',
    '[data-cue~="snow"] .sg-lady{animation:sg-lady 6s ease-in-out infinite alternate}@keyframes sg-lady{from{transform:translateX(-14px)}to{transform:translateX(14px)}}.sg-paint{animation:sg-hop 1s ease-in-out infinite alternate}',
    '.sg-stem{transition:transform 2.6s ease-in;transform-origin:0 10px}[data-cue~="sinks"] .sg-stem{transform:translateY(20px) scale(0)}[data-cue~="all"] .sg-wind{transform:translate(-200px,-60px) scale(.9)}',
    '.sg-notes{animation:sg-hop 1.3s ease-in-out infinite alternate}',
    '[data-cue~="build"] .sg-build{animation:sg-rise 5s ease-out both}@keyframes sg-rise{from{transform:translateY(120px)}to{transform:none}}',
    '.sg-holy{transform-origin:900px 430px;animation:sg-holy 5s ease-in-out infinite alternate}@keyframes sg-holy{from{opacity:.55}to{opacity:.95}}[data-cue~="light"] .sg-holy{transform:scale(1.5);opacity:1}.sg-holy{transition:transform 5s ease}',
    '@media (prefers-reduced-motion:reduce){[class*="sg-"]{animation:none!important}}'
  ].join('\n');

  var SPRING = { music: 0.9 }, COLD = { music: 0.5, rain: 0.25 }, STORM = { music: 0.4, rain: 0.6 };
  GT.registerFilm('selfish-giant', 1, {
    to: 91,
    css: css,
    poster: 41,
    chapters: [[0, 'The garden'], [5, 'The Giant comes back', 9], [11, 'The wall', 12], [18, 'Winter stays', 24], [31, 'At the window'], [36, 'The linnet', 38], [43, 'Children in the trees', 45], [47, 'The farthest corner', 49], [56, 'The Giant’s heart', 60], [62, 'The wall falls'], [64, 'The little boy is gone', 68], [74, 'The old Giant', 75], [77, 'The white tree', 82], [91, 'White blossoms']],
    cuts: {
      2: ['and there were twelve', 'and in the autumn'],
      3: ['that the children'],
      7: ['for his conversation', 'and he determined'],
      10: ['“any one can', 'and I will'],
      15: ['but the road', 'and they did'],
      16: ['and talk about'],
      21: ['but when it saw', 'that it slipped', 'and went off'],
      26: ['and he roared', 'and blew'],
      29: ['till he broke', 'and then he ran'],
      31: ['said the Selfish', 'and looked out', '“I hope'],
      35: ['and the North'],
      38: ['but it was so long', 'that it seemed'],
      39: ['and the North', 'and a delicious'],
      43: ['and they were'],
      45: ['that they had', 'and were waving'],
      46: ['and the flowers'],
      49: ['and he was wandering'],
      50: ['and the North'],
      51: ['and it bent', 'but the boy'],
      54: ['and then I', 'and my garden'],
      57: ['that they all', 'and the garden'],
      59: ['and put him'],
      60: ['and the birds', 'and the little boy', 'and kissed him.'],
      61: ['came running', 'and with them'],
      62: ['and he took'],
      63: ['they found'],
      69: ['and had never', 'and the Giant'],
      75: ['so he sat', 'and watched', 'and admired'],
      78: ['for he knew', 'and that the flowers'],
      82: ['and underneath'],
      85: ['and he said'],
      86: ['and the prints'],
      87: ['“tell me'],
      89: ['and a strange', 'and he knelt'],
      90: ['“You let me', 'to-day you'],
      91: ['they found', 'all covered']
    },
    scenes: {
      garden: [{ d: 0.2, svg: sky() }, { d: 0.4, svg: far }, { d: 0.55, svg: castleL }, { d: 0.8, svg: lawn + birds }, { d: 1, svg: inGarden + playing }, { d: 1.15, svg: snowfall + petals }, { d: 1.35, svg: front, soft: true }],
      country: [{ d: 0.3, svg: clip + sky() }, { d: 0.8, svg: land + g('sg-greenisle', greenIsle) + g('sg-isle', island) }, { d: 1, svg: others + walker }],
      wall: [{ d: 0.3, svg: sky() }, { d: 0.6, svg: behind + builder }, { d: 1, svg: g('sg-whole', wallBody) + g('sg-broken', broken) + road + hole + board }, { d: 1.15, svg: outside }, { d: 1.2, svg: snowfall }],
      cold: [{ d: 0.3, svg: iceBack }, { d: 0.7, svg: iceMid }, { d: 1, svg: snowLady + frost + wind + hail }, { d: 1.2, svg: cold(snowfall) }],
      window: [{ d: 0.6, svg: DEFS + view }, { d: 1, svg: frame + bed + sitter }],
      corner: [{ d: 0.3, svg: cornerBack }, { d: 0.9, svg: cornerGround + bigTree }, { d: 1, svg: boyCries + comes + lifts + kiss + treetop }],
      chair: [{ d: 0.2, svg: sky() }, { d: 0.4, svg: far }, { d: 0.55, svg: castle(1230, 590, 0.8) }, { d: 0.8, svg: ground(600) + tree(480, 690, 0.95) + tree(1130, 690, 0.95) + tree(250, 670, 0.8) + flowers(40, 60, 1540, 640, 760, 0.8) }, { d: 1, svg: oldMan + around }, { d: 1.15, svg: petals }],
      white: [{ d: 0.3, svg: holyBack }, { d: 0.9, svg: gold + holyChild }, { d: 1, svg: comesOld + kneels + sleeps }]
    },
    shots: [
      { s: 0, scene: 'garden', cue: 'play', cam: [[0, -10, 1.3], [0, 2, 1.05]], sound: SPRING },
      { s: 1, scene: 'garden', cue: 'play', cam: [[-12, 16, 1.4], [12, 16, 1.4]], sound: SPRING },
      { s: 2, c: 1, scene: 'garden', cue: 'play', cam: [[-18, -8, 1.5], [-16, -12, 1.7]], sound: SPRING, lead: 0 },
      { s: 2, c: 2, scene: 'garden', cue: 'autumn play', cam: [[18, -10, 1.6], [16, -10, 1.45]], sound: SPRING, lead: 0 },
      { s: 3, scene: 'garden', cue: 'play birds', cam: [[16, -4, 1.4], [0, 10, 1.25]], sound: SPRING },
      { s: 5, scene: 'country', cue: 'walk greenisle', cam: [[-4, 0, 1.15], [2, 2, 1.25]], sound: { music: 0.6 }, hit: 'steps', lead: 700 },
      { s: 8, scene: 'garden', cue: 'gruff play', cam: [[0, 20, 1.6], [0, 0, 1.15]], sound: { music: 0.5 }, hit: 'thunder', lead: 600 },
      { s: 9, scene: 'garden', cue: 'gruff flee', cam: [[0, -12, 1.7], [0, 2, 1.06]], sound: { music: 0.4 }, fx: 'bolt' },
      { s: 10, scene: 'garden', cue: 'gruff', cam: [[0, -14, 1.9], [0, -15, 2.15]], sound: { music: 0.4 } },
      { s: 11, scene: 'wall', cue: 'build', cam: [[0, -16, 1.4], [0, -6, 1.15]], sound: { music: 0.4 }, hit: 'fist', lead: 600 },
      { s: 12, scene: 'wall', cue: 'board', cam: [[0, 4, 1.35], [0, 2, 1.55]], sound: { music: 0.3 }, hit: 'thunder' },
      { s: 13, scene: 'wall', cue: 'build board', cam: [[0, -12, 1.5], [0, -8, 1.25]], sound: { music: 0.4 } },
      { s: 14, scene: 'wall', cue: 'board sadkids', cam: [[0, 38, 1.6], [0, 14, 1.25]], sound: { music: 0.6 }, lead: 600 },
      { s: 15, scene: 'wall', cue: 'dusty board', cam: [[-4, 26, 1.7], [4, 24, 1.5]], sound: { music: 0.5 } },
      { s: 16, scene: 'wall', cue: 'board sadkids', cam: [[-12, 18, 1.5], [10, 16, 1.4]], sound: { music: 0.6 } },
      { s: 17, scene: 'garden', cue: 'play', cam: [[0, 8, 1.5], [0, 2, 1.2]], sound: SPRING },
      { s: 18, scene: 'country', cue: 'isle', cam: [[-16, 14, 1.5], [0, 2, 1.04]], sound: SPRING, lead: 800 },
      { s: 19, scene: 'country', cue: 'isle', cam: [[0, 2, 1.1], [0, 8, 1.9]], sound: COLD },
      { s: 20, scene: 'garden', cue: 'winter wall', cam: [[-14, -6, 1.5], [10, -4, 1.3]], sound: COLD, lead: 600 },
      { s: 21, scene: 'wall', cue: 'winter flower board', cam: [[-12, 26, 1.5], [-10, 16, 1.35]], sound: COLD },
      { s: 21, c: 2, scene: 'wall', cue: 'winter sinks flower board', cam: [[-10, 16, 1.35], [-16, 34, 1.7]], sound: COLD, lead: 0 },
      { s: 22, scene: 'cold', cue: 'snow frost', cam: [[0, 0, 1.04], [0, -2, 1.14]], sound: COLD, lead: 600 },
      { s: 23, scene: 'cold', cue: 'snow frost', cam: [[-7, -6, 1.7], [-6, -4, 1.55]], sound: COLD },
      { s: 24, scene: 'cold', cue: 'snow frost', cam: [[-6, 20, 1.5], [6, -2, 1.4]], sound: COLD },
      { s: 25, scene: 'cold', cue: 'wind', cam: [[-15, -2, 1.2], [-18, -4, 1.45]], sound: STORM, hit: 'creak', lead: 500 },
      { s: 27, scene: 'cold', cue: 'wind', cam: [[-25, -2, 1.9], [-23, -2, 1.75]], sound: STORM },
      { s: 28, scene: 'cold', cue: 'hail', cam: [[14, -8, 1.2], [20, -14, 1.6]], sound: { rain: 0.9 }, hit: 'cups' },
      { s: 29, c: 2, scene: 'cold', cue: 'hail run', cam: [[6, 4, 1.2], [-2, 4, 1.1]], sound: { rain: 0.9 }, lead: 0 },
      { s: 30, scene: 'cold', cue: 'hail', cam: [[20, -16, 1.6], [22, -22, 1.75]], sound: { rain: 0.7 } },
      { s: 31, scene: 'window', cue: 'young winter', cam: [[-10, -4, 1.1], [-12, -4, 1.25]], sound: { music: 0.6, rain: 0.15, tick: 0.3 }, lead: 800 },
      { s: 32, scene: 'country', cue: 'isle', cam: [[0, 4, 1.4], [0, 2, 1.2]], sound: COLD, lead: 600 },
      { s: 33, scene: 'country', cue: 'isle autumn', cam: [[0, 4, 1.1], [0, 4, 1.25]], sound: COLD },
      { s: 35, scene: 'cold', cue: 'snow frost wind hail all', cam: [[0, -2, 1.25], [0, 0, 1.04]], sound: STORM },
      { s: 36, scene: 'window', cue: 'bed winter', cam: [[-27, 18, 1.4], [-23, 14, 1.3]], sound: { music: 0.8 }, lead: 900 },
      { s: 38, scene: 'window', cue: 'bed winter linnet', cam: [[12, 10, 1.5], [4, 6, 1.2]], sound: { music: 1 }, hit: 'squeak' },
      { s: 39, c: 1, scene: 'window', cue: 'bed linnet', cam: [[4, 6, 1.2], [6, -4, 1.4]], sound: { music: 1 }, lead: 0 },
      { s: 40, scene: 'window', cue: 'melt linnet', cam: [[-8, -4, 1.1], [-11, -6, 1.3]], sound: { music: 1 } },
      { s: 43, scene: 'wall', cue: 'hole board', cam: [[18, 26, 1.9], [14, 22, 1.5]], sound: SPRING, lead: 700 },
      { s: 43, c: 1, scene: 'garden', cue: 'trees wall', cam: [[-18, -6, 1.7], [-14, -4, 1.5]], sound: SPRING, lead: 0 },
      { s: 44, scene: 'garden', cue: 'trees wall', cam: [[0, 0, 1.04], [26, -8, 1.5]], sound: SPRING },
      { s: 45, scene: 'garden', cue: 'trees wall', cam: [[18, -8, 1.5], [18, -8, 1.75]], sound: { music: 1.1 } },
      { s: 46, scene: 'garden', cue: 'trees wall wings', cam: [[-16, 14, 1.6], [0, 2, 1.1]], sound: { music: 1.1 } },
      { s: 47, scene: 'corner', cue: 'bare boy', cam: [[4, 2, 1.04], [6, 16, 1.4]], sound: COLD, lead: 700 },
      { s: 49, scene: 'corner', cue: 'bare boy', cam: [[6, 46, 1.9], [6, 58, 2.3]], sound: COLD },
      { s: 50, scene: 'corner', cue: 'bare boy', cam: [[8, -6, 1.4], [8, 14, 1.25]], sound: STORM },
      { s: 51, scene: 'corner', cue: 'bare boy', cam: [[6, 14, 1.3], [8, 46, 1.7]], sound: COLD },
      { s: 52, scene: 'window', cue: 'young', cam: [[-12, 0, 1.5], [-14, -2, 1.75]], sound: { music: 1 }, lead: 700 },
      { s: 54, scene: 'corner', cue: 'bare boy', cam: [[6, 44, 1.7], [6, 12, 1.2]], sound: { music: 0.8 } },
      { s: 55, scene: 'window', cue: 'young', cam: [[-15, -2, 1.9], [-14, 0, 1.7]], sound: { music: 0.8 } },
      { s: 56, scene: 'garden', cue: 'sorry trees wall', cam: [[0, -6, 1.6], [0, 0, 1.2]], sound: { music: 0.7 }, hit: 'creak', lead: 700 },
      { s: 57, scene: 'garden', cue: 'sorry flee wall', cam: [[0, 4, 1.2], [0, 2, 1.06]], sound: { music: 0.5 } },
      { s: 57, c: 2, scene: 'garden', cue: 'sorry winter freeze wall', cam: [[0, 2, 1.06], [0, -4, 1.3]], sound: COLD, lead: 0 },
      { s: 58, scene: 'corner', cue: 'winter bare boy comes', cam: [[4, 50, 1.8], [-4, 9, 1.12]], sound: { music: 0.7 }, lead: 600 },
      { s: 59, scene: 'corner', cue: 'winter bare lifts', cam: [[-5, 2, 1.1], [-9, -8, 1.3]], sound: { music: 0.9 } },
      { s: 60, scene: 'corner', cue: 'lifts', cam: [[-8, -6, 1.3], [-4, 0, 1.06]], sound: { music: 1.1 }, hit: 'chime' },
      { s: 60, c: 2, scene: 'corner', cue: 'kiss', cam: [[-12, -12, 1.5], [-21, -20, 2]], sound: { music: 1.1 }, lead: 0 },
      { s: 61, scene: 'garden', cue: 'glad play wall', cam: [[0, 10, 1.3], [0, 0, 1.04]], sound: { music: 1.1 } },
      { s: 62, scene: 'wall', cue: 'axe', cam: [[2, -14, 1.5], [0, 0, 1.05]], sound: { music: 1 }, hit: 'thunder', lead: 600 },
      { s: 63, scene: 'garden', cue: 'glad play', cam: [[0, 0, 1.04], [0, 14, 1.3]], sound: { music: 1.1 }, hit: 'bell' },
      { s: 64, scene: 'garden', cue: 'glad play', cam: [[8, 19, 1.5], [0, 18, 1.35]], sound: SPRING, lead: 800 },
      { s: 65, scene: 'garden', cue: 'sorry play', cam: [[0, -12, 1.7], [0, -10, 1.55]], sound: { music: 0.7 } },
      { s: 66, scene: 'corner', cue: 'kiss open', cam: [[-18, -16, 1.8], [-11, -8, 1.3]], sound: { music: 0.9 } },
      { s: 67, scene: 'garden', cue: 'sorry play', cam: [[0, 20, 1.7], [0, 10, 1.4]], sound: { music: 0.7 } },
      { s: 69, c: 2, scene: 'garden', cue: 'sorry', cam: [[0, -12, 1.7], [0, -14, 2]], sound: { music: 0.7 }, lead: 0 },
      { s: 70, scene: 'garden', cue: 'glad play', cam: [[-6, 8, 1.3], [6, 4, 1.2]], sound: SPRING, lead: 700 },
      { s: 71, scene: 'corner', cue: 'open', cam: [[6, 0, 1.3], [6, 12, 1.5]], sound: { music: 0.6 } },
      { s: 72, scene: 'garden', cue: 'sorry play', cam: [[0, 0, 1.15], [0, -12, 1.7]], sound: { music: 0.7 } },
      { s: 74, scene: 'chair', cue: '', cam: [[0, -8, 1.6], [0, 0, 1.2]], sound: { music: 0.8 }, lead: 900 },
      { s: 75, c: 2, scene: 'chair', cue: '', cam: [[-14, 20, 1.6], [14, 18, 1.5]], sound: { music: 0.8 }, lead: 0 },
      { s: 76, scene: 'chair', cue: '', cam: [[0, -10, 1.6], [0, -12, 1.9]], sound: { music: 0.9 } },
      { s: 77, scene: 'window', cue: 'aged winter', cam: [[-10, -6, 1.3], [-10, -4, 1.1]], sound: { music: 0.7, tick: 0.3 }, lead: 900 },
      { s: 79, scene: 'window', cue: 'aged winter', cam: [[-15, -4, 1.5], [-24, -6, 1.9]], sound: { music: 0.9 }, hit: 'chime' },
      { s: 80, scene: 'white', cue: '', cam: [[6, -10, 1.7], [4, 0, 1.15]], sound: { music: 1.1 }, lead: 600 },
      { s: 82, scene: 'white', cue: '', cam: [[6, -12, 1.9], [-2, -8, 1.7]], sound: { music: 1.1 } },
      { s: 82, c: 1, scene: 'white', cue: 'child', cam: [[6, 4, 1.3], [10, 40, 1.9]], sound: { music: 1.1 }, lead: 0 },
      { s: 83, scene: 'white', cue: 'child runs', cam: [[-7, -2, 1.2], [-5, 0, 1.08]], sound: { music: 1 }, hit: 'steps' },
      { s: 85, scene: 'white', cue: 'child angry', cam: [[-18, -14, 1.5], [-26, -18, 1.9]], sound: { music: 0.5 } },
      { s: 86, scene: 'white', cue: 'child', cam: [[12, 54, 2], [15, 88, 2.5]], sound: { music: 0.8 } },
      { s: 87, scene: 'white', cue: 'child angry', cam: [[-13, -6, 1.3], [-22, -16, 1.7]], sound: { music: 0.5 } },
      { s: 88, scene: 'white', cue: 'child', cam: [[13, 58, 2.3], [10, 40, 1.9]], sound: { music: 1 } },
      { s: 89, scene: 'white', cue: 'child kneels', cam: [[-5, 16, 1.35], [-4, 12, 1.25]], sound: { music: 1 } },
      { s: 90, scene: 'white', cue: 'child kneels light', cam: [[-5, 20, 1.35], [-3, 16, 1.25]], sound: { music: 1.2 } },
      { s: 91, scene: 'white', cue: 'sleeps', cam: [[-22, 36, 1.5], [-9, 20, 1.3]], sound: { music: 1 }, lead: 1200 }
    ]
  });
})();
