/* The Happy Prince as a film: sentences 1–92, from the statue to the end of the first night. Player and format: js/film.js.
 * All pictures are drawn here in SVG (1600 × 900; keep what matters between x 460 and 1140, a phone shows only the middle).
 * Cues: day, tears, drop, autumn, wind, bow, flock, loop, ruby, gone, asleep, fan, sleepy. Without "day" the city is dark. */
(function () {
  'use strict';
  var seed = 23;
  function R(a, b) { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function times(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
  function rect(x, y, w, h, fill, more) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function path(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' + (more || '') + '/>'; }
  function line(d, stroke, w, more) { return path(d, 'none', 'stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (more || '')); }
  function dot(x, y, r, fill, more) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function oval(x, y, rx, ry, fill, more) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function g(cls, body, more) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' ' + (more || '') + '>' + body + '</g>'; }
  function at(x, y, s, body, more) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + s + (more ? ' ' + more : '') + ')">' + body + '</g>'; }
  function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>'; }).join(''); }
  function grad(id, a, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops(a) + '</linearGradient>'; }
  function glow(id, a, cx, cy, r) { return '<radialGradient id="' + id + '" cx="' + (cx == null ? 0.5 : cx) + '" cy="' + (cy == null ? 0.5 : cy) + '" r="' + (r || 0.5) + '">' + stops(a) + '</radialGradient>'; }

  /* ---------- shared: colours, stars, the Swallow ---------- */
  var DEFS = '<defs>' +
    grad('hpSky', [[0, '#070d22'], [0.45, '#17274f'], [0.8, '#35507f'], [1, '#5f7ea6']], 0, 1) +
    grad('hpDay', [[0, '#4d6c9e'], [0.45, '#c98f7c'], [0.75, '#f2bd7c'], [1, '#fbe0a6']], 0, 1) +
    grad('hpGold', [[0, '#fff0b8'], [0.35, '#e8b74f'], [0.7, '#b0752a'], [1, '#64401a']], 1, 0.7) +
    grad('hpGoldD', [[0, '#d69d3c'], [0.6, '#8f5d22'], [1, '#462c14']], 1, 0.8) +
    grad('hpStone', [[0, '#8fa0bb'], [0.5, '#56658a'], [1, '#232e50']], 1, 0) +
    grad('hpBack', [[0, '#4c69a6'], [0.5, '#22365f'], [1, '#101a35']], 0.2, 1) +
    glow('hpMoon', [[0, '#fdf6dc'], [0.16, '#fdf6dc'], [0.19, '#dfe6f2', 0.5], [0.5, '#9fb6dc', 0.15], [1, '#9fb6dc', 0]]) +
    glow('hpRuby', [[0, '#ffd0c8'], [0.25, '#f2384a'], [0.7, '#a30d2a'], [1, '#4c0616']], 0.38, 0.32, 0.75) +
    glow('hpRed', [[0, '#ff5a5a', 0.75], [0.4, '#e0263c', 0.3], [1, '#e0263c', 0]]) +
    glow('hpWarm', [[0, '#ffe7ad', 0.95], [0.3, '#f6b95e', 0.42], [1, '#f6b95e', 0]]) + '</defs>';
  function stars(n, h) {
    return times(n, function (i) { return dot(R(0, 1600), R(0, h), i % 9 ? R(0.8, 2) : R(2.2, 3.2), '#f4f1e0', (i % 3 ? 'opacity="' + n1(R(0.4, 1)) + '"' : 'class="hp-tw" style="animation-delay:-' + n1(R(0, 5)) + 's"')); });
  }
  /** The Swallow in flight, to the right, about 280 wide; gem: with the ruby in his beak. */
  function fly(gem) {
    return g('hp-wing far', path('M36 -12C44 -60 20 -128 -22 -176C-34 -120 -26 -50 -4 -8Z', '#142040')) +
      path('M-60 -6L-178 -40L-112 -6L-184 24L-58 8Z', '#16233f') + line('M-66 -4L-170 -36M-66 6L-172 20', '#3f5a92', 2) +
      path('M-72 2C-34 -28 38 -34 76 -18C94 -14 104 -4 112 0L96 6C88 14 76 16 62 20C20 34 -36 22 -72 2Z', 'url(#hpBack)') +
      path('M-62 6C-24 30 34 34 70 14C76 10 74 4 66 4C24 12 -24 12 -62 6Z', '#efe8d6') + path('M72 -6C88 -8 98 -2 96 6C88 16 74 16 64 12C60 4 62 -4 72 -6Z', '#b4472c') +
      line('M-30 -14C6 -24 40 -24 66 -18', '#7f9cd2', 3, 'opacity=".7"') + dot(84, -9, 4.4, '#05070d') + dot(85.4, -10.4, 1.4, '#fff') +
      g('hp-wing', path('M34 -10C4 -44 -50 -122 -136 -160C-128 -108 -92 -40 -38 0C-10 8 20 4 34 -10Z', '#1b2c53') + line('M20 -12C-12 -44 -60 -106 -124 -146M4 -6C-28 -32 -72 -84 -112 -118M-12 -2C-40 -20 -70 -52 -92 -82', '#5876b4', 2.5, 'opacity=".7"')) +
      (gem ? dot(122, 6, 46, 'url(#hpRed)') + path('M114 -4L128 -6L136 5L126 18L112 12Z', 'url(#hpRuby)') : '');
  }
  /** The Swallow sitting, looking right, feet at 0 0, about 170 high. */
  function sit(asleep) {
    return path('M-34 -50L-96 22L-70 14L-82 38L-14 -30Z', '#16233f') + line('M-4 -16V0M10 -16V0M-10 0H2M4 0H18', '#3a2a22', 4) +
      path('M-44 -44C-54 -96 -26 -140 12 -152C40 -160 62 -146 60 -126L' + (asleep ? '58 -112L54 -104' : '80 -120L60 -112') + 'C60 -72 34 -20 -8 -14C-30 -14 -40 -26 -44 -44Z', 'url(#hpBack)') +
      path('M-2 -16C32 -24 56 -70 54 -104C40 -112 24 -104 14 -82C6 -62 4 -40 -2 -16Z', '#efe8d6') + path('M60 -130C66 -112 50 -102 32 -108C26 -122 42 -134 60 -130Z', '#b4472c') +
      path('M-26 -112C6 -104 12 -60 -14 -32L-84 14C-76 -30 -54 -88 -26 -112Z', '#1b2c53') + line('M-22 -100C-4 -84 -8 -58 -26 -38M-34 -86C-22 -72 -26 -54 -42 -34', '#5876b4', 3, 'opacity=".7"') +
      (asleep ? line('M32 -130C36 -126 42 -126 46 -130', '#05070d', 3.5) : dot(40, -132, 4.6, '#05070d') + dot(41.6, -133.6, 1.5, '#fff')) + line('M-20 -126C-6 -142 10 -148 26 -148', '#7f9cd2', 3, 'opacity=".7"');
  }
  /** Houses side by side up to x 1600: { d: outline, w: lit windows }. */
  function town(base, lo, hi, wide, lit) {
    var d = '', w = '', x = -20;
    while (x < 1620) {
      var b = R(wide * 0.6, wide * 1.3), h = R(lo, hi), y = base - h, roof = R(0.35, 0.62) * b;
      d += 'M' + n1(x) + ' ' + base + 'V' + n1(y) + 'L' + n1(x + b / 2) + ' ' + n1(y - roof) + 'L' + n1(x + b) + ' ' + n1(y) + 'V' + base + 'Z';
      if (R(0, 1) > 0.45) d += 'M' + n1(x + b * 0.68) + ' ' + n1(y) + 'V' + n1(y - roof) + 'H' + n1(x + b * 0.82) + 'V' + n1(y) + 'Z';
      for (var r = 0; r < Math.floor(h / 46); r++) for (var c = 0; c < 2; c++) if (R(0, 1) < lit) w += rect(x + b * (0.2 + c * 0.38), y + 14 + r * 44, b * 0.17, 20, '#f7cf7c', 'opacity="' + n1(R(0.55, 1)) + '"');
      x += b - 1;
    }
    return { d: d, w: w };
  }
  function both(d, day, night) { return path(d, day) + g('hp-n', path(d, night)); }

  /* ---------- 1. the city and the column ---------- */
  var skyC = DEFS + rect(0, 0, 1600, 900, 'url(#hpDay)') + oval(1180, 520, 330, 330, 'url(#hpWarm)') + g('', [[330, 210, 1], [1230, 150, 1.2], [520, 320, 0.8], [1380, 330, 0.7]].map(function (c) { return at(c[0], c[1], c[2], path('M-190 8C-140 -8 -90 -4 -60 -14C-20 -34 40 -30 66 -12C110 -18 160 -4 200 8C120 16 -100 18 -190 8Z', '#fde3c2')); }).join(''), 'opacity=".5"') +
    g('hp-n', rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(150, 620) + dot(1130, 190, 250, 'url(#hpMoon)'));
  var far = town(660, 60, 150, 84, 0.3), near = town(800, 80, 190, 128, 0.42);
  var CATH = 'M300 690V430L318 300L336 430V470H430V430L448 320L466 430V690ZM336 470L383 410L430 470ZM314 300V268H308V260H314V246H322V260H328V268H322V300Z', DOME = 'M1180 690V520H1220C1222 450 1268 424 1296 418V392H1304V418C1332 424 1378 450 1380 520H1420V690Z';
  var farC = both(far.d + CATH + DOME + 'M-200 655H1800V940H-200Z', '#8a6f86', '#22345e') + g('hp-n', far.w + times(3, function (i) { return rect(1210 + i * 74, 560, 26, 54, '#f7cf7c', 'opacity=".85"'); }) + dot(383, 540, 20, '#c96a7c', 'opacity=".8"') + line('M383 520V560M363 540H403', '#22345e', 4)) + dot(383, 540, 20, '#f2c9a0', 'class="hp-d"');
  var nearC = both(near.d, '#5c4a66', '#121d3e') + g('hp-n', near.w) + rect(0, 798, 1600, 120, '#0d1630');
  /** The statue, feet at 0 0, about 260 high. */
  function prince(gem) {
    return path('M-28 -190C-66 -130 -74 -50 -64 -4H64C74 -50 66 -130 28 -190Z', 'url(#hpGoldD)') + path('M-27 0L-24 -100H24L27 0H7L1 -84L-7 0Z', 'url(#hpGold)') + line('M-26 -34H-6M8 -34H27', '#64401a', 3) +
      path('M-36 -88C-38 -140 -32 -178 -25 -192H25C32 -178 38 -140 36 -88C14 -80 -14 -80 -36 -88Z', 'url(#hpGold)') + line('M-34 -118C-12 -110 12 -110 34 -118', '#64401a', 5) + line('M0 -190V-122M-14 -186L-20 -124M14 -186L20 -124', '#8f5d22', 2) +
      path('M-28 -188C-50 -170 -56 -140 -52 -118L-30 -108L-26 -122L-40 -130C-40 -146 -34 -158 -24 -166Z', 'url(#hpGold)') + path('M26 -188C48 -172 58 -146 56 -120L44 -116L38 -142L24 -164Z', 'url(#hpGoldD)') +
      line('M50 -112V-4', '#e9dcb0', 5) + line('M34 -108H66', '#e8b74f', 7) + line('M50 -126V-110', '#8f5d22', 8) + (gem ? dot(50, -132, 24, 'url(#hpRed)', 'class="hp-gem"') + dot(50, -132, 6.5, 'url(#hpRuby)') : '') +
      path('M-22 -212C-28 -244 28 -244 22 -212C26 -200 24 -190 18 -188H-18C-24 -190 -26 -200 -22 -212Z', '#8f5d22') + path('M-15 -220C-16 -200 -10 -188 0 -186C10 -188 16 -200 15 -220C8 -230 -8 -230 -15 -220Z', 'url(#hpGold)') +
      line('M-10 -211H-4M4 -211H10', '#2d57c9', 3.4) + path('M-20 -230L-23 -254L-11 -242L0 -258L11 -242L23 -254L20 -230Z', 'url(#hpGold)') + dot(0, -238, 3, '#a30d2a');
  }
  var column = '<defs>' + grad('hpCol', [[0, '#c9b9a8'], [0.4, '#9a8a8c'], [1, '#4c4460']], 1, 0) + '</defs>';
  function pillar(a, b) { return path('M762 480H838L846 900H754Z', a) + line('M778 486L774 900M794 486L792 900M810 486L812 900M826 486L832 900', b, 4, 'opacity=".5"') + path('M738 452H862L846 486H754Z', a) + rect(730, 436, 140, 20, a) + line('M732 438H868', '#fff', 2.5, 'opacity=".35"'); }
  farC += g('hp-tower', at(440, 400, 0.3, fly(true)));
  var colC = column + pillar('url(#hpCol)', '#4c4460') + g('hp-n', pillar('url(#hpStone)', '#18224a')) + dot(800, 300, 260, 'url(#hpWarm)', 'opacity=".34"') + at(800, 438, 1, prince(true));
  /** People who look up, seen from behind. */
  function man(x, y, s, coat, hat, skin) { return at(x, y, s, path('M-44 0L-38 -120C-34 -146 34 -146 38 -120L44 0Z', coat) + dot(0, -164, 21, skin || '#4a2e24') + path('M-12 -150H12L16 -136H-16Z', '#c99878') + (hat === 'top' ? rect(-20, -220, 40, 44, '#17131f') + rect(-32, -180, 64, 8, '#17131f', 'rx="4"') : hat === 'hood' ? path('M-28 -140C-34 -200 34 -200 28 -140C14 -132 -14 -132 -28 -140Z', coat) : hat === 'lady' ? path('M-38 -172C-20 -202 22 -202 38 -172C20 -164 -20 -164 -38 -172Z', '#6a3550') + dot(18, -190, 8, '#e0b25c') + dot(0, -148, 13, '#4a2e24') : path('M-22 -166C-24 -194 24 -194 22 -166Z', '#3b2418'))); }
  var crowd = g('hp-d', rect(0, 830, 1600, 90, '#2a2238') + man(560, 880, 0.95, '#3a3350', 'top') + man(474, 890, 1, '#5a3c50', 'lady') + man(1040, 880, 0.98, '#54394f', 'lady') + man(1106, 892, 0.6, '#37557a', '') +
    g('hp-kids', [640, 690, 738, 872, 918, 966].map(function (x, i) { return man(x, 884 + i % 2 * 8, 0.58, '#b3262e', 'hood') + at(x, 884 + i % 2 * 8, 0.58, path('M-20 0L-16 -84H16L20 0Z', '#f4efe4')); }).join(''))) ;

  /* ---------- 2. the face of the Prince ---------- */
  var faceBack = rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(120, 900) + dot(1240, 170, 330, 'url(#hpMoon)') + path('M0 900V800L90 770L180 812L300 760L420 806L560 770L700 810L860 776L1000 812L1140 768L1290 806L1420 770L1600 802V900Z', '#101a38');
  var curls = ['M652 330C600 380 640 430 604 480C580 520 620 560 596 610', 'M676 300C620 360 664 420 632 480C610 530 650 560 630 620', 'M948 330C1000 380 960 430 996 480C1020 520 980 560 1004 610', 'M924 300C980 360 936 420 968 480C990 530 950 560 970 620'];
  var face = '<defs>' + grad('hpFace', [[0, '#b0752a'], [0.28, '#d9a142'], [0.62, '#ffe59c'], [1, '#e2ac4a']], 1, 0.15) + grad('hpNeck', [[0, '#7a4c1e'], [0.6, '#dca649'], [1, '#a8702c']], 1, 0) + grad('hpCape', [[0, '#5b3817'], [0.35, '#b57a2e'], [0.7, '#f0c565'], [1, '#8a5a22']], 1, 0.4) +
    glow('hpBlue', [[0, '#6fb0ff', 0.5], [1, '#6fb0ff', 0]]) + glow('hpEye', [[0, '#bfe0ff'], [0.35, '#3f83f0'], [0.75, '#1a3fb0'], [1, '#0b1b5a']], 0.4, 0.3, 0.8) + '</defs>' + dot(800, 420, 520, 'url(#hpWarm)', 'opacity=".22"') +
    path('M640 340C570 400 566 540 586 610C594 650 650 660 690 640H910C950 660 1006 650 1014 610C1034 540 1030 400 960 340Z', '#7a4c1e') +
    path('M716 560H884V700C850 740 750 740 716 700Z', 'url(#hpNeck)') + path('M716 590C760 640 840 640 884 590V620C840 672 760 672 716 620Z', '#64401a', 'opacity=".55"') +
    path('M330 900C360 760 520 690 690 672C740 720 860 720 910 672C1080 690 1240 760 1270 900Z', 'url(#hpCape)') + line('M520 900C560 800 620 730 700 690M640 900C660 810 690 750 730 712M1080 900C1040 800 980 730 900 690M960 900C940 810 910 750 870 712', '#64401a', 5, 'opacity=".6"') +
    path('M676 664C740 716 860 716 924 664L940 706C870 766 730 766 660 706Z', 'url(#hpGold)') + line('M668 704C736 756 864 756 932 704', '#64401a', 4) + dot(800, 742, 25, 'url(#hpGold)') + dot(800, 742, 14, '#1a3fb0') + dot(795, 736, 4, '#bfe0ff') +
    path('M664 300C656 450 690 560 800 606C910 560 944 450 936 300C900 236 700 236 664 300Z', 'url(#hpFace)') + path('M664 300C656 450 690 560 800 606C738 566 690 470 690 300Z', '#64401a', 'opacity=".34"') + path('M664 300C656 450 690 560 800 606C756 570 722 500 714 420C712 380 716 340 720 300Z', '#64401a', 'opacity=".14"') +
    // brows, lids, eyes of sapphire
    line('M690 378C708 356 742 344 772 344M828 344C858 344 892 356 910 378', '#7a4c1e', 9) + path('M694 404C712 378 756 378 774 404C756 424 712 424 694 404Z', '#f6dc9a') + path('M826 404C844 378 888 378 906 404C888 424 844 424 826 404Z', '#f6dc9a') +
    [734, 866].map(function (x) { return g('hp-sap', dot(x, 402, 46, 'url(#hpBlue)') + path('M' + (x - 19) + ' 402L' + (x - 11) + ' 386H' + (x + 11) + 'L' + (x + 19) + ' 402L' + x + ' 423Z', 'url(#hpEye)') + line('M' + (x - 19) + ' 402H' + (x + 19) + 'M' + (x - 8) + ' 402L' + x + ' 423L' + (x + 8) + ' 402', '#bfe0ff', 1.6, 'opacity=".7"') + dot(x - 6, 394, 3.4, '#fff')); }).join('') +
    line('M692 402C712 374 756 374 776 402M824 402C844 374 888 374 908 402', '#64401a', 5) +
    line('M800 392C806 440 824 470 812 486C804 494 792 494 784 488', '#8a5a22', 5) + path('M800 388C792 430 782 470 790 482C800 486 806 440 800 388Z', '#fff6d0', 'opacity=".55"') +
    path('M756 536C776 524 792 528 800 532C808 528 824 524 844 536C824 548 776 548 756 536Z', '#a8642a') + line('M752 540C776 534 824 534 848 540', '#64401a', 3.5) +
    // hair and crown
    path('M664 330C640 250 700 200 800 198C900 200 960 250 936 330C920 290 880 268 800 268C720 268 680 290 664 330Z', '#b57a2e') + curls.map(function (d) { return line(d, '#d9a142', 26) + line(d, '#fff0b8', 5, 'opacity=".5"'); }).join('') +
    line('M690 292C720 256 760 246 800 250M910 292C880 256 840 246 800 250', '#fff0b8', 5, 'opacity=".5"') +
    path('M652 246L632 120L700 178L742 92L800 160L858 92L900 178L968 120L948 246C860 214 740 214 652 246Z', 'url(#hpGold)') + line('M654 240C740 208 860 208 946 240', '#64401a', 5) + line('M656 222C742 190 858 190 944 222', '#fff0b8', 3, 'opacity=".7"') +
    [[632, 118], [742, 90], [858, 90], [968, 118]].map(function (p) { return dot(p[0], p[1], 10, 'url(#hpGold)'); }).join('') + dot(800, 196, 13, 'url(#hpRuby)') + dot(722, 206, 8, '#1a3fb0') + dot(878, 206, 8, '#1a3fb0') +
    // seams of the gold leaf
    line('M700 452L742 470L736 520M878 300L868 340M900 452L862 470M560 800L640 780M1040 800L960 780', '#8a5a22', 1.6, 'opacity=".5"');
  var tears = g('hp-tears', [[738, 0], [862, 1.3], [728, 2.4], [872, 3.3]].map(function (t) { return path('M' + t[0] + ' 424C' + (t[0] - 9) + ' 442 ' + (t[0] - 9) + ' 454 ' + t[0] + ' 455C' + (t[0] + 9) + ' 454 ' + (t[0] + 9) + ' 442 ' + t[0] + ' 424Z', '#dff0ff', 'class="hp-tear" style="animation-delay:-' + t[1] + 's" stroke="#8fb8e8" stroke-width="1.5"'); }).join('') +
    line('M736 424C730 470 738 510 748 552M864 424C870 470 862 510 852 552', '#e8f4ff', 5, 'opacity=".5"'));
  var shoulder = g('hp-guest', at(1010, 706, 1.05, sit(), '').replace('scale(1.05)', 'scale(-1.05 1.05)'));

  /* ---------- 3. between the golden feet ---------- */
  var roofs = town(900, 60, 170, 110, 0.4);
  var feetBack = rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(150, 640) + dot(430, 180, 260, 'url(#hpMoon)') + path(roofs.d, '#142145') + roofs.w;
  function boot(m) { return '<g transform="translate(800 0) scale(' + m + ' 1)">' + path('M150 -60C140 180 150 400 128 520C120 590 60 620 62 668H330C352 640 330 590 316 540C300 380 330 160 340 -60Z', 'url(#hpGold)') + path('M262 -60C268 200 262 420 276 560C290 620 326 640 330 668C352 640 330 590 316 540C300 380 330 160 340 -60Z', '#64401a', 'opacity=".45"') +
    path('M120 250C180 284 270 284 326 250L330 300C270 336 180 336 124 300Z', '#c58a34') + line('M120 250C180 284 270 284 326 250M124 300C180 336 270 336 330 300', '#64401a', 4) + line('M168 -40C160 180 170 380 152 510', '#fff6d0', 7, 'opacity=".55"') + rect(56, 660, 284, 20, '#8f5d22', 'rx="8"') + line('M130 540C180 560 240 560 300 540M180 90L230 130L214 190', '#8a5a22', 3, 'opacity=".6"') + '</g>'; }
  var feet = boot(-1) + boot(1) + path('M330 676H1270L1330 760H270Z', '#8fa0bb') + path('M270 760H1330V900H270Z', 'url(#hpStone)') + line('M334 678H1266', '#dfe6f2', 4, 'opacity=".7"') + line('M420 800H1180', '#232e50', 5, 'opacity=".5"') +
    g('hp-awake', at(800, 690, 1.25, sit())) + g('hp-nap', at(800, 690, 1.25, sit(true))) +
    g('hp-drops', [[846, 0], [830, 1.1], [862, 2]].map(function (t) { return path('M' + t[0] + ' 30C' + (t[0] - 13) + ' 58 ' + (t[0] - 13) + ' 76 ' + t[0] + ' 78C' + (t[0] + 13) + ' 76 ' + (t[0] + 13) + ' 58 ' + t[0] + ' 30Z', '#cfe6ff', 'class="hp-drop" style="animation-delay:' + t[1] + 's"'); }).join('') + g('hp-splash', line('M846 486L828 462M856 480V450M866 486L886 464', '#dff0ff', 4)));

  /* ---------- 4. the river and the Reed ---------- */
  var riverSky = '<defs>' + grad('hpEve', [[0, '#6f9bc4'], [0.5, '#f0cf9a'], [1, '#f6a877']], 0, 1) + grad('hpAut', [[0, '#6d7486'], [0.6, '#a79a92'], [1, '#b98f68']], 0, 1) + grad('hpWat', [[0, '#e9b98a'], [0.4, '#7c93a8'], [1, '#23405a']], 0, 1) + '</defs>' +
    rect(0, 0, 1600, 560, 'url(#hpEve)') + dot(560, 400, 300, 'url(#hpWarm)') + dot(560, 400, 52, '#fff3cf') + g('hp-aut', rect(0, 0, 1600, 560, 'url(#hpAut)') + line('M100 150C400 120 700 170 1000 140M600 240C900 220 1200 260 1500 230', '#8b8c98', 26, 'opacity=".4"'));
  var bank = path('M0 470C120 430 200 450 300 440C420 424 520 458 660 452C840 446 980 430 1100 446C1260 430 1420 440 1600 424V560H0Z', '#5b7350') + g('', [90, 150, 1240, 1330, 1480].map(function (x, i) { return path('M' + (x - 60) + ' 470C' + (x - 90) + ' 380 ' + (x - 40) + ' 320 ' + x + ' 318C' + (x + 50) + ' 322 ' + (x + 90) + ' 380 ' + (x + 60) + ' 470Z', i % 2 ? '#48613f' : '#3d5638') + line('M' + (x - 46) + ' 440C' + (x - 66) + ' 384 ' + (x - 30) + ' 344 ' + (x - 6) + ' 338M' + (x - 14) + ' 448C' + (x - 26) + ' 410 ' + (x - 10) + ' 380 ' + x + ' 372', '#8a9a5c', 5, 'opacity=".6"'); }).join('')) +
    g('hp-aut', path('M0 470C120 430 200 450 300 440C420 424 520 458 660 452C840 446 980 430 1100 446C1260 430 1420 440 1600 424V560H0Z', '#7a6240') + [90, 150, 1240, 1330, 1480].map(function (x) { return path('M' + (x - 60) + ' 470C' + (x - 90) + ' 380 ' + (x - 40) + ' 320 ' + x + ' 318C' + (x + 50) + ' 322 ' + (x + 90) + ' 380 ' + (x + 60) + ' 470Z', '#9a6232'); }).join('')) +
    // the mill
    '<g transform="translate(0 42)">' + path('M1010 448V350L1058 308L1106 350V448Z', '#8c6a52') + path('M1000 354L1058 300L1116 354Z', '#5a3b30') + rect(1046, 372, 24, 28, '#2e2420') + '<g class="hp-wheel">' + dot(1010, 424, 40, 'none', 'stroke="#3d2b22" stroke-width="7"') + line('M970 424H1050M1010 384V464M982 396L1038 452M1038 396L982 452', '#3d2b22', 5) + '</g></g>';
  var water = rect(0, 500, 1600, 420, 'url(#hpWat)') + times(13, function (i) { return oval(560 + R(-12, 12), 512 + i * 19, R(34, 60) + i * 2, 5, '#fff3cf', 'class="hp-rip" opacity="' + n1(0.75 - i * 0.05) + '" style="animation-delay:-' + n1(R(0, 4)) + 's"'); }) + g('hp-aut', rect(0, 500, 1600, 420, '#3a4a58', 'opacity=".62"')) +
    times(34, function (i) { var x = R(0, 1540), y = 520 + i * 10; return line('M' + n1(x) + ' ' + y + 'q' + n1(R(20, 46)) + ' -6 ' + n1(R(50, 110)) + ' 0', i % 3 ? '#fbe6c4' : '#dceaf0', 2.5, 'class="hp-rip" style="animation-delay:-' + n1(R(0, 4)) + 's" opacity=".5"'); });
  function reed(x, base, h, bend, c, plume) {
    var tx = x + bend, ty = base - h;
    return '<g class="hp-reed" style="transform-origin:' + x + 'px ' + base + 'px;animation-delay:-' + n1(R(0, 4)) + 's">' + line('M' + x + ' ' + base + 'C' + x + ' ' + n1(base - h * 0.5) + ' ' + n1(x + bend * 0.3) + ' ' + n1(base - h * 0.8) + ' ' + n1(tx) + ' ' + n1(ty), c, 7) +
      path('M' + x + ' ' + n1(base - h * 0.3) + 'C' + (x + 40) + ' ' + n1(base - h * 0.5) + ' ' + (x + 70) + ' ' + n1(base - h * 0.56) + ' ' + (x + 104) + ' ' + n1(base - h * 0.46) + 'C' + (x + 66) + ' ' + n1(base - h * 0.5) + ' ' + (x + 34) + ' ' + n1(base - h * 0.4) + ' ' + x + ' ' + n1(base - h * 0.24) + 'Z', c) +
      path('M' + n1(tx) + ' ' + n1(ty + 74) + 'C' + n1(tx - 22) + ' ' + n1(ty + 34) + ' ' + n1(tx - 12) + ' ' + n1(ty - 30) + ' ' + n1(tx + 12) + ' ' + n1(ty - 62) + 'C' + n1(tx + 26) + ' ' + n1(ty - 20) + ' ' + n1(tx + 22) + ' ' + n1(ty + 36) + ' ' + n1(tx) + ' ' + n1(ty + 74) + 'Z', plume) + '</g>';
  }
  var reedsBack = times(22, function (i) { var x = 40 + i * 74; return x > 760 && x < 1040 ? '' : reed(x, 860, R(260, 400), R(-20, 30), '#4b6140', '#6e5540'); });
  // Her: slender, with two leaves like arms.
  var she = '<g class="hp-she">' + line('M900 900C900 740 872 640 892 520C902 452 918 410 912 330', '#9db45e', 11) + line('M903 900C903 740 876 640 896 520C906 452 920 410 914 334', '#e3ecae', 3, 'opacity=".8"') +
    path('M886 600C830 570 800 590 760 660C806 628 846 630 888 628Z', '#8aa452') + path('M890 560C950 520 990 540 1040 606C990 580 950 586 892 592Z', '#8aa452') + path('M894 470C930 440 960 444 990 470C956 466 926 478 896 496Z', '#a9be68') +
    path('M912 352C876 310 884 226 926 168C958 224 958 306 912 352Z', '#c98f6a') + line('M914 344C910 290 916 232 926 184M914 320C900 296 896 270 900 246M916 312C934 290 940 262 938 240', '#f4d3a8', 4, 'opacity=".8"') + '</g>';
  var wooer = g('hp-loop', at(640, 330, 0.72, fly())) + g('hp-stand', path('M506 716C520 682 580 676 630 682C690 684 724 700 730 720C690 734 540 736 506 716Z', '#4c5664') + path('M530 700C560 682 640 682 690 698C640 692 570 692 530 700Z', '#8b97a6') + at(610, 690, 0.95, sit())) + g('hp-flock', [[700, 210, 0.3], [780, 170, 0.26], [860, 216, 0.3], [940, 150, 0.22], [1010, 196, 0.25], [1080, 140, 0.2], [620, 168, 0.24]].map(function (b) { return at(b[0], b[1], b[2], fly()); }).join(''));
  var reedsFront = g('', times(7, function (i) { return reed(300 + i * 26, 960, R(220, 330), R(-10, 30), '#2f4431', '#4a3a30') + reed(1190 + i * 30, 960, R(220, 360), R(-10, 30), '#2f4431', '#4a3a30'); }));

  /* ---------- 5. over the roofs ---------- */
  var flySky = rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(170, 760) + dot(1060, 210, 300, 'url(#hpMoon)');
  function strip(base, lo, hi, w, c, lit, smoke) {   // ends as it begins, so that it can roll on
    var n = Math.round(1600 / w), d = '', win = '', i, x, h, first = 0;
    for (i = 0; i < n; i++) {
      x = i * 1600 / n; h = R(lo, hi); var b = 1600 / n, y = base - h, r = b * 0.42;
      d += 'M' + n1(x) + ' 900V' + n1(y) + 'L' + n1(x + b / 2) + ' ' + n1(y - r) + 'L' + n1(x + b) + ' ' + n1(y) + 'V900Z';
      if (i % 2) { d += 'M' + n1(x + b * 0.66) + ' ' + n1(y) + 'V' + n1(y - r * 1.1) + 'H' + n1(x + b * 0.8) + 'V' + n1(y) + 'Z'; if (smoke) win += line('M' + n1(x + b * 0.73) + ' ' + n1(y - r * 1.2) + 'c-20 -30 16 -44 -4 -80c-12 -26 14 -40 2 -64', '#8fa6cc', 11, 'opacity=".16"'); }
      for (var k = 0; k < 4; k++) if (R(0, 1) < lit) win += rect(x + b * (k % 2 ? 0.56 : 0.24), y + 20 + (k > 1 ? 56 : 0), b * 0.15, 26, '#f7cf7c', 'opacity="' + n1(R(0.5, 1)) + '"');
    }
    return path(d, c) + win;
  }
  var roofFar = strip(660, 30, 130, 100, '#1b2b54', 0.3), roofMid = strip(790, 40, 150, 160, '#111c3c', 0.5, true);
  var flyer = g('hp-glide', g('hp-no', at(780, 380, 1.15, fly())) + g('hp-ruby', at(780, 380, 1.15, fly(true))));

  /* ---------- 6. Sans-Souci ---------- */
  var palaceSky = '<defs>' + grad('hpPal', [[0, '#1c2b58'], [0.5, '#6a5a8c'], [1, '#e8a06e']], 0, 1) + grad('hpWall', [[0, '#f4dcb4'], [1, '#b88c76']], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#hpPal)') + stars(60, 260);
  function pair(x, y, s, gown, coat) { return at(x, y, s, g('hp-waltz', path('M-10 0C-52 -10 -50 -60 -18 -86L-6 -86C4 -60 12 -20 6 0Z', gown) + dot(-14, -104, 11, '#5a3a30') + path('M10 0L8 -88H30L32 0Z', coat) + dot(18, -104, 11, '#3a2620') + line('M12 -76L-10 -66', coat, 6) + line('M-8 -80L10 -92', '#e6b694', 4), 'style="animation-delay:-' + n1(R(0, 3)) + 's"')); }
  var palace = path('M0 640C300 590 500 600 800 596C1100 600 1300 590 1600 640V900H0Z', '#3d4a3c') +
    rect(380, 300, 840, 310, 'url(#hpWall)') + path('M360 300H1240V276H360Z', '#fbeacb') + path('M640 276C650 190 720 150 800 146C880 150 950 190 960 276Z', '#4f6a7c') + line('M800 146V96', '#e8b74f', 6) + dot(800, 92, 9, '#e8b74f') + times(12, function (i) { return rect(380 + i * 72, 246, 12, 30, '#fbeacb'); }) +
    times(7, function (i) { var x = 412 + i * 114; return path('M' + x + ' 590V390C' + x + ' 346 ' + (x + 76) + ' 346 ' + (x + 76) + ' 390V590Z', '#ffdd94') + line('M' + (x + 38) + ' 360V590M' + x + ' 440H' + (x + 76), '#c08a5a', 4) + line('M' + (x + 38) + ' 372V396', '#fff', 3) + g('', [0, 1, 2].map(function (k) { return dot(x + 24 + k * 14, 402, 4, '#fff8e0'); }).join('')); }) +
    [452, 568, 684, 800, 916, 1030, 1146].map(function (x, i) { return pair(x, 590, 1, ['#e7a7b4', '#f4efe4', '#a9c2e6', '#f0c565', '#c9a2d6', '#f4efe4', '#e7a7b4'][i], ['#37406e', '#5a2c38', '#2e3f3a', '#37406e', '#5a2c38', '#2e3f3a', '#37406e'][i]); }).join('') +
    path('M340 610H1260L1330 652H270Z', '#e9d3b0') + line('M340 610H1260', '#fff', 3, 'opacity=".5"');
  var garden = path('M0 690C400 640 1200 640 1600 690V900H0Z', '#2f4431') + g('', [500, 620, 980, 1100].map(function (x) { return path('M' + (x - 36) + ' 706C' + (x - 40) + ' 600 ' + (x - 10) + ' 540 ' + x + ' 520C' + (x + 10) + ' 540 ' + (x + 40) + ' 600 ' + (x + 36) + ' 706Z', '#24402f') + line('M' + (x + 8) + ' 550C' + (x + 26) + ' 600 ' + (x + 28) + ' 650 ' + (x + 24) + ' 700', '#e8a06e', 4, 'opacity=".35"'); }).join('')) +
    oval(800, 738, 120, 24, '#8fa6cc') + oval(800, 734, 104, 18, '#cfe0f0') + line('M800 730V660M800 664C776 650 760 690 756 724M800 664C824 650 840 690 844 724M800 660C790 640 776 690 782 726M800 660C810 640 824 690 818 726', '#eef6ff', 4, 'class="hp-rip"') +
    times(40, function (i) { return dot(R(300, 1300), R(760, 860), R(4, 8), ['#e7a7b4', '#f4efe4', '#d6494f', '#f0c565'][i % 4]); });
  var wall = g('hp-lofty', path('M-100 560L470 660V920H-100Z', '#54496a') + path('M1700 560L1130 660V920H1700Z', '#453b5c') + line(times(8, function (i) { return 'M-100 ' + (590 + i * 42) + 'L470 ' + (684 + i * 30) + 'M1700 ' + (590 + i * 42) + 'L1130 ' + (684 + i * 30); }), '#2c2540', 4, 'opacity=".7"') + line('M-100 560L470 660M1700 560L1130 660', '#b79fc0', 7));

  /* ---------- 7. the poor house ---------- */
  var roomBack = '<defs>' + grad('hpRoom', [[0, '#1b1518'], [0.45, '#57402f'], [1, '#20191b']], 1, 0.25) + grad('hpSatin', [[0, '#fdf7ff'], [0.5, '#cfc3e4'], [1, '#7f73a4']], 0.6, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#hpRoom)') +
    times(12, function (i) { return line('M' + n1(R(100, 1500)) + ' ' + n1(R(80, 640)) + 'l' + n1(R(-30, 30)) + ' ' + n1(R(20, 60)) + 'l' + n1(R(-20, 30)) + ' ' + n1(R(14, 40)), '#120d10', 3, 'opacity=".5"'); }) + path('M0 60H1600V96H0ZM300 96H340V720H300ZM1290 96H1330V720H1290Z', '#171013') + rect(0, 700, 1600, 220, '#1c1414') + line(times(7, function (i) { return 'M' + (i * 260) + ' 900L' + (400 + i * 130) + ' 700'; }), '#0d090a', 4) +
    // the open window
    rect(452, 150, 210, 270, '#171013') + rect(466, 164, 182, 242, 'url(#hpSky)') + times(16, function () { return dot(R(472, 640), R(170, 320), R(1, 2.4), '#f4f1e0'); }) + path('M466 406V350L500 330L530 352V340L566 318L600 346L648 330V406Z', '#101a38') + path('M466 164L400 146V430L466 406Z', '#33414f', 'opacity=".8"') + line('M466 284L400 288M466 164L400 146V430L466 406', '#171013', 9) + rect(440, 406, 236, 18, '#2b1e1a') +
    dot(610, 520, 420, 'url(#hpWarm)', 'class="hp-can" opacity=".62"') + line('M716 180V262M700 262H732L740 300H692Z', '#171013', 5) + path('M700 262H732L740 300H692Z', '#171013');
  var bed = path('M940 470H956V760H940ZM1284 540H1300V760H1284Z', '#171013') + rect(950, 610, 342, 90, '#2b1e1a') + path('M952 560C948 516 1000 504 1060 510C1112 514 1124 548 1118 590H952Z', '#d9cdbb') + line('M972 548C1000 532 1060 530 1096 546', '#a7988a', 3) +
    // the boy
    path('M1008 540C1000 486 1076 478 1080 534C1080 566 1060 582 1042 582C1022 582 1010 566 1008 540Z', '#e6b694') + path('M1002 536C992 470 1090 464 1086 526C1064 506 1036 512 1002 536Z', '#6e4327') + line('M1024 546C1030 551 1037 551 1042 547M1058 547C1063 551 1069 551 1073 546', '#4a2b1c', 3) + g('hp-ill', dot(1026, 560, 9, '#e0604a', 'opacity=".55"') + dot(1070, 560, 9, '#e0604a', 'opacity=".55"') + line('M1040 569C1046 565 1052 565 1058 569', '#8f4a3a', 3)) + g('hp-well', line('M1038 565C1045 572 1053 572 1060 565', '#8f4a3a', 3)) +
    path('M960 640C1000 580 1090 574 1130 588C1210 590 1284 604 1290 640V720H956Z', '#5f6f86') + line('M980 630C1020 594 1100 590 1140 604M1060 590L1050 716M1170 594L1180 716M960 664C1060 650 1190 650 1290 664', '#3c4860', 4) + rect(1076, 628, 60, 50, '#9a5b4a', 'transform="rotate(-4 1106 653)"') + rect(1200, 620, 52, 46, '#8a7a4f', 'transform="rotate(5 1226 643)"') +
    path('M1004 606C1020 590 1046 594 1052 606C1046 620 1016 622 1004 606Z', '#e6b694');
  var table = path('M440 600H800L820 626H424Z', '#6e4a33') + rect(424, 626, 396, 16, '#2b1e1a') + path('M450 642H474L470 800H452ZM772 642H796L798 800H778Z', '#1f1513') +
    rect(600, 530, 20, 70, '#efe3c8') + path('M584 596H636L628 610H592Z', '#a8702c') + line('M610 530V518', '#2b1e1a', 3) + g('hp-flame', path('M610 474C626 498 624 522 610 524C596 522 594 498 610 474Z', '#ffe7ad') + path('M610 496C617 508 616 520 610 521C604 520 603 508 610 496Z', '#fff')) + path('M452 576H492L488 602H456Z', '#7f93a8') + line('M452 582C440 582 442 596 455 596', '#7f93a8', 5) +
    path('M530 588H545L547 602H528Z', '#c8ccd4') + line('M531 592H545', '#8d95a4', 2) + g('hp-gift', dot(568, 588, 80, 'url(#hpRed)') + path('M552 584L568 570L586 582L580 602L557 602Z', 'url(#hpRuby)') + line('M552 584H586M568 570L566 602', '#ffd0c8', 1.5, 'opacity=".7"'));
  var gown = path('M742 590C700 610 690 660 712 720C690 780 640 800 600 830H960C940 780 920 700 892 640C860 590 790 576 742 590Z', 'url(#hpSatin)') + line('M760 610C740 670 750 740 700 820M820 606C820 680 830 750 800 824M868 630C880 700 890 760 900 820', '#9a8cc0', 4, 'opacity=".7"') +
    [[730, 690], [790, 660], [846, 720], [764, 768], [880, 790], [690, 800]].map(function (p) { return at(p[0], p[1], 1, times(10, function (i) { return '<ellipse cx="0" cy="-15" rx="4.6" ry="11" fill="#7a4fb0" transform="rotate(' + i * 36 + ')"/>'; }) + dot(0, 0, 8, '#f4efe4') + dot(0, 0, 4, '#d6a13c')); }).join('');
  var awake = g('hp-sews', path('M800 440C880 452 918 540 908 640L880 660C840 640 790 640 748 620L744 590L800 566C776 530 776 470 800 440Z', '#4a3a44') + path('M786 462C820 440 880 456 900 530C860 500 820 500 790 520Z', '#7c4b46') +
    path('M736 404C730 372 748 348 780 348C812 350 822 380 812 410C806 436 780 446 762 440C750 436 742 430 742 420L732 414Z', '#dcae90') + path('M744 372C748 336 800 326 822 358C838 388 822 424 806 430C806 400 790 378 744 372Z', '#5d4a44') + dot(832, 372, 21, '#5d4a44') + line('M752 396C757 400 763 400 767 397', '#4a2b1c', 3) + line('M745 428H756', '#8f4a3a', 3) + line('M764 410L772 420', '#b98a70', 2.5) +
    g('hp-hand', path('M812 540C790 570 760 588 728 592L724 608C764 612 812 600 838 566Z', '#5b4650') + path('M734 588C718 584 704 590 700 600C708 612 728 612 738 606Z', '#c9866e') + line('M702 598L676 570', '#e6ecf4', 2.5) + line('M676 570C640 600 690 640 740 640', '#7a4fb0', 1.6)));
  var slept = g('hp-slept', path('M850 560C920 580 930 640 912 680L870 690C820 660 760 640 740 622L744 590C780 560 820 552 850 560Z', '#4a3a44') + path('M640 604C640 584 700 574 780 580L800 606C740 614 660 616 640 604Z', '#5b4650') +
    path('M690 574C690 540 730 524 766 536C790 548 790 580 770 592C740 600 700 598 690 574Z', '#dcae90') + path('M712 534C740 506 800 516 806 556C806 584 786 596 770 592C776 566 752 540 712 534Z', '#5d4a44') + dot(812, 536, 20, '#5d4a44') + line('M706 566C711 571 718 571 722 567', '#4a2b1c', 3));
  var nurse = g('hp-fan', at(1000, 400, 0.72, fly())) + g('hp-peep', at(560, 408, 0.5, sit())) + g('hp-onT', at(494, 606, 0.5, sit()));

  /* ---------- 8. Egypt, and the tomb of the King ---------- */
  var egypt = '<defs>' + grad('hpEgy', [[0, '#3f5f9a'], [0.45, '#e89a66'], [1, '#ffd98a']], 0, 1) + grad('hpPyr', [[0, '#f0bd72'], [0.5, '#d99a52'], [0.51, '#8f5a3a'], [1, '#6b3f30']], 1, 0) + grad('hpNil', [[0, '#ffcf86'], [0.5, '#7d8fa0'], [1, '#1f4a5c']], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#hpEgy)') + dot(880, 400, 340, 'url(#hpWarm)') + dot(880, 400, 74, '#fff3cf') +
    path('M0 560C300 520 600 540 900 530C1200 522 1400 540 1600 530V640H0Z', '#c98a52');
  var pyr = path('M500 560L700 310L900 560Z', 'url(#hpPyr)') + path('M850 560L980 400L1110 560Z', 'url(#hpPyr)') + path('M380 560L470 450L560 560Z', 'url(#hpPyr)') + path('M0 560C400 536 1200 536 1600 560V600H0Z', '#a8683e') +
    [300, 352, 1190, 1250, 1400].map(function (x, i) { var h = 150 + i % 3 * 34, y = 580 - h; return line('M' + x + ' 590C' + (x + 8) + ' ' + (590 - h / 2) + ' ' + (x - 6) + ' ' + (y + 20) + ' ' + (x + 6) + ' ' + y, '#3d2b2a', 11) + times(7, function (k) { var a = -Math.PI * (0.02 + k * 0.16), ex = x + 6 + Math.cos(a) * 78, ey = y + Math.sin(a) * 40 + 26; return path('M' + (x + 6) + ' ' + y + 'Q' + n1((x + 6 + ex) / 2) + ' ' + n1(y - 42) + ' ' + n1(ex) + ' ' + n1(ey) + 'Q' + n1((x + 6 + ex) / 2) + ' ' + n1(y - 18) + ' ' + (x + 6) + ' ' + y + 'Z', '#2f4431'); }); }).join('');
  var nile = rect(0, 590, 1600, 330, 'url(#hpNil)') + times(15, function (i) { return oval(880 + R(-14, 14), 602 + i * 20, R(44, 78) + i * 2, 5, '#fff3cf', 'class="hp-rip" opacity="' + n1(0.75 - i * 0.04) + '" style="animation-delay:-' + n1(R(0, 4)) + 's"'); }) + times(24, function (i) { return line('M' + n1(R(0, 1500)) + ' ' + (606 + i * 11) + 'q40 -6 ' + n1(R(60, 130)) + ' 0', '#ffe7c0', 2.5, 'class="hp-rip" opacity=".45" style="animation-delay:-' + n1(R(0, 4)) + 's"'); }) +
    [[560, 760, 1], [1030, 780, 1.1], [760, 830, 1.3], [420, 820, 1.2], [1180, 840, 1.2]].map(function (p) { return at(p[0], p[1], p[2], oval(0, 18, 74, 14, '#2f5a48') + [-52, -26, 0, 26, 52].map(function (a) { return '<path d="M0 12C-16 -12 -12 -42 0 -58C12 -42 16 -12 0 12Z" fill="' + (a ? '#f0a9b8' : '#fbd9de') + '" transform="rotate(' + a + ' 0 12)"/>'; }).join('')); }).join('') +
    g('hp-skim', [[640, 480, 0.42], [760, 420, 0.34], [900, 500, 0.4], [1010, 440, 0.3], [540, 420, 0.28]].map(function (b) { return at(b[0], b[1], b[2], fly()); }).join(''));
  var tomb = '<defs>' + grad('hpTom', [[0, '#120c10'], [0.5, '#5a3c26'], [1, '#120c10']], 1, 0) + grad('hpLin', [[0, '#b98a34'], [0.5, '#f5d988'], [1, '#a8742c']], 1, 0) + '</defs>' + rect(0, 0, 1600, 900, 'url(#hpTom)') + dot(800, 430, 520, 'url(#hpWarm)', 'class="hp-can" opacity=".5"') +
    times(5, function (r) { return times(12, function (c) { var x = 60 + c * 130, y = 90 + r * 130; return x > 560 && x < 1000 ? '' : g('', ['<path d="M0 30C14 0 46 0 60 30C46 52 14 52 0 30Z" fill="none" stroke="#d6a13c" stroke-width="5"/><circle cx="30" cy="28" r="10" fill="#d6a13c"/>', line('M10 60V10L30 0L50 10V60M20 30H40', '#3f8f86', 6), line('M6 20Q18 4 30 20T54 20M6 42Q18 26 30 42T54 42', '#c9684a', 6), line('M30 62V24', '#d6a13c', 6) + oval(30, 14, 12, 14, 'none', 'stroke="#d6a13c" stroke-width="6"') + line('M14 34H46', '#d6a13c', 6)][(r * 5 + c) % 4], 'transform="translate(' + x + ' ' + y + ')" opacity=".55"'); }); });
  var king = path('M640 900C600 640 600 420 650 330C660 190 720 110 800 108C880 110 940 190 950 330C1000 420 1000 640 960 900Z', '#3a2016') + path('M660 900C622 640 622 440 668 350C676 206 730 130 800 128C870 130 924 206 932 350C978 440 978 640 940 900Z', 'url(#hpLin)') +
    line(times(9, function (i) { return 'M634 ' + (560 + i * 40) + 'L966 ' + (520 + i * 40) + 'M634 ' + (520 + i * 40) + 'L966 ' + (560 + i * 40); }), '#9a6a26', 6, 'opacity=".75"') +
    path('M676 400C660 260 716 160 800 158C884 160 940 260 924 400L894 470L870 400C868 380 732 380 730 400L706 470Z', '#1f4a86') + line(times(8, function (i) { return 'M' + (680 - i * 0.4) + ' ' + (236 + i * 24) + 'H' + (732 - i) + 'M' + (868 + i) + ' ' + (236 + i * 24) + 'H' + (920 + i * 0.4); }), '#f0c565', 9) + line('M700 230C740 190 860 190 900 230', '#f0c565', 9) +
    path('M732 250C726 340 752 396 800 408C848 396 874 340 868 250C850 214 750 214 732 250Z', '#d9a142') + line('M750 280C764 272 780 274 788 282M812 282C820 274 836 272 850 280', '#1b1315', 6) + path('M748 302C760 290 780 292 788 304C776 312 758 312 748 302ZM812 304C820 292 840 290 852 302C842 312 824 312 812 304Z', '#1b1315') + line('M748 302L728 308M852 302L872 308', '#1b1315', 5) + line('M800 300C804 326 808 340 800 346', '#8f5d22', 4) + line('M780 366C792 374 808 374 820 366', '#8f4a3a', 5) + path('M790 404H810L806 462H794Z', '#1f4a86') + path('M792 214C788 190 812 190 808 214L800 226Z', '#3f8f86') +
    // jade chain and hands like withered leaves
    [0, 1, 2].map(function (r) { return times(13 + r * 2, function (i) { var n = 12 + r * 2, a = Math.PI * i / n, rx = 104 + r * 24, ry = 62 + r * 22; return oval(800 - Math.cos(a) * rx, 440 + Math.sin(a) * ry, 9, 11, ['#a9dcb4', '#7fc29a', '#c9ecc9'][r], 'stroke="#3f7a5a" stroke-width="2"'); }); }).join('') +
    path('M690 620C740 590 800 600 850 640L838 662C790 640 740 640 700 652ZM910 620C860 590 800 600 750 640L762 662C810 640 860 640 900 652Z', '#8a6238') + line('M836 646L862 658M830 654L852 670M764 646L738 658M770 654L748 670', '#6b4828', 6);

  /* ---------- 9. the sword ---------- */
  var hiltBack = rect(0, 0, 1600, 900, '#0b1228') + path('M0 0H1600V900H0Z', 'url(#hpGoldD)', 'opacity=".55"') + line('M180 -20C240 300 160 600 220 920M420 -20C380 300 470 600 420 920M1180 -20C1230 300 1140 600 1190 920M1420 -20C1380 300 1460 600 1410 920', '#2b1a0c', 26, 'opacity=".55"') + line('M210 -20C270 300 190 600 250 920M1210 -20C1260 300 1170 600 1220 920', '#f0c565', 8, 'opacity=".35"');
  var hilt = '<defs>' + grad('hpSteel', [[0, '#5f7396'], [0.45, '#f4f8ff'], [0.55, '#a9b9d6'], [1, '#4a5c80']], 1, 0) + '</defs>' + path('M754 640H846L836 920H764Z', 'url(#hpSteel)') + line('M800 650V920', '#6d80a4', 5) +
    path('M520 610C560 580 680 600 800 600C920 600 1040 580 1080 610C1096 650 1060 676 1030 660C960 640 880 650 800 650C720 650 640 640 570 660C540 676 504 650 520 610Z', 'url(#hpGold)') + line('M548 626C640 612 720 620 800 620C880 620 960 612 1052 626', '#fff6d0', 4, 'opacity=".8"') + dot(540, 632, 17, 'url(#hpGold)') + dot(1060, 632, 17, 'url(#hpGold)') +
    path('M758 430H842L848 606H752Z', '#7a4c1e') + line(times(8, function (i) { return 'M754 ' + (446 + i * 21) + 'L846 ' + (436 + i * 21); }), '#f0c565', 7) + path('M684 312C684 236 736 190 800 190C864 190 916 236 916 312C916 386 866 436 800 436C734 436 684 386 684 312Z', 'url(#hpGold)') + times(12, function (i) { var a = i / 12 * 6.283; return dot(800 + Math.cos(a) * 99, 313 + Math.sin(a) * 105, 9, '#fff0b8'); });
  var gem = g('hp-stone', dot(800, 312, 330, 'url(#hpRed)', 'class="hp-gem"') + path('M728 300L760 244H840L872 300L846 366L800 396L754 366Z', 'url(#hpRuby)') + line('M728 300H872M760 244L776 300L800 396L824 300L840 244M776 300L800 244L824 300M754 366L776 300M846 366L824 300', '#ffc2bc', 2.5, 'opacity=".7"') + path('M764 250L782 250L770 292L738 296Z', '#fff', 'opacity=".55"')) + g('hp-hole', path('M736 300L764 250H836L864 300L840 360L800 388L760 360Z', '#2b1a0c') + line('M736 300L764 250H836L864 300', '#64401a', 6)) + g('hp-pick', g('hp-nogem', at(560, 330, 1.05, fly())) + g('hp-took', at(560, 330, 1.05, fly(true))));

  /* ---------- 10. the balcony ---------- */
  var balSky = rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(210, 620) + dot(520, 170, 280, 'url(#hpMoon)') + path('M0 900V620L120 590L240 626L420 580L600 622L760 600V900Z', '#142145') + times(24, function () { return rect(R(0, 740), R(650, 800), 9, 13, '#f7cf7c', 'opacity=".7"'); });
  var balcony = path('M960 0H1600V900H960Z', '#4a5178') + line('M960 0V900', '#8b93bc', 8) + line(times(9, function (i) { return 'M960 ' + (i * 100) + 'H1600'; }), '#373d60', 4) + path('M1010 690V230C1010 130 1230 130 1230 230V690Z', '#ffdd94') + dot(1120, 420, 330, 'url(#hpWarm)', 'opacity=".7"') + line('M1120 160V690M1010 300H1230M1010 480H1230', '#a8703c', 8) + line('M1010 690V230C1010 130 1230 130 1230 230V690', '#2c3152', 14) + path('M1010 200C1000 340 1030 520 1006 690H1050C1066 520 1040 320 1060 160Z', '#b3262e', 'opacity=".85"') +
    // she and he
    path('M800 690C770 640 790 560 826 500L868 500C892 560 930 630 940 690Z', '#f4e3ee') + line('M826 540C812 590 806 640 812 686M862 540C880 590 894 640 900 686', '#c9a2c0', 4) + path('M826 504C822 460 834 430 848 424C864 430 874 462 868 504Z', '#e9bcd0') + path('M828 452C800 480 790 520 782 560L796 564C808 530 822 500 840 484Z', '#e6b694') + dot(848, 392, 25, '#e6b694') + path('M822 396C816 356 872 346 880 388C884 416 876 440 866 446C870 420 860 386 822 396Z', '#6a3a1e') + line('M827 394C831 398 836 398 839 395', '#4a2b1c', 2.5) + line('M828 408H836', '#b3485a', 3) + dot(872, 366, 13, '#6a3a1e') + dot(872, 360, 5, '#e7a7b4') +
    path('M700 690L706 500C708 452 770 446 782 492L792 690Z', '#28315c') + line('M744 470V680', '#e8b74f', 4) + times(5, function (i) { return dot(754, 500 + i * 34, 4, '#e8b74f'); }) + line('M708 482H728M764 480H782', '#e8b74f', 9) + dot(748, 412, 26, '#dcae90') + path('M722 408C716 372 776 366 776 404C764 394 742 392 722 408Z', '#2b1a14') + line('M752 410C757 414 763 414 767 410', '#4a2b1c', 2.5) + line('M757 426C762 429 767 428 770 425', '#8f4a3a', 2.5) + path('M770 486C796 500 812 520 822 548L808 556C792 540 776 528 764 524Z', '#28315c') +
    path('M560 690H980V716H560Z', '#aab3d6') + times(12, function (i) { var x = 574 + i * 34; return path('M' + x + ' 716C' + (x - 10) + ' 750 ' + (x - 10) + ' 790 ' + x + ' 824H' + (x + 14) + 'C' + (x + 24) + ' 790 ' + (x + 24) + ' 750 ' + (x + 14) + ' 716Z', '#8b93bc'); }) + rect(540, 824, 460, 90, '#6a7299') + g('hp-past', at(640, 250, 0.6, fly(true)));

  /* ---------- 11. the lanterns on the river ---------- */
  var port = rect(0, 0, 1600, 900, 'url(#hpSky)') + stars(150, 480) + dot(1180, 160, 240, 'url(#hpMoon)') + path(town(560, 40, 120, 90, 0).d, '#1b2b54') + rect(0, 556, 1600, 350, '#0e1a3a');
  function ship(x, s, l) {
    return at(x, 600, s, path('M-170 0H170L130 74H-130Z', '#1f1620') + line('M-168 4H168', '#8f5d22', 6) + line('M-70 0V-340M60 0V-390M-150 -4L-70 -336L60 -386L164 -4M-120 -250H-20M0 -290H120M-110 -150H-30M10 -170H112', '#0a1020', 6) + path('M-116 -246C-90 -210 -90 -190 -110 -154H-32C-16 -190 -18 -216 -24 -246Z', '#54628a', 'opacity=".8"') + path('M4 -286C26 -240 26 -210 12 -174H110C128 -214 126 -250 116 -286Z', '#46537a', 'opacity=".8"') +
      l.map(function (p) { return dot(p[0], p[1], 74, 'url(#hpWarm)', 'class="hp-can"') + rect(p[0] - 9, p[1] - 12, 18, 24, '#ffe7ad', 'rx="5"') + line('M' + p[0] + ' ' + (p[1] - 30) + 'V' + (p[1] - 12), '#0a1020', 3); }).join('')) +
      l.map(function (p) { return times(6, function (k) { return oval(x + p[0] * s + R(-10, 10), 690 + k * 26, R(14, 30), 4, '#f6b95e', 'class="hp-rip" opacity="' + n1(0.8 - k * 0.12) + '"'); }); }).join('');
  }
  var ships = ship(620, 1, [[-70, -210], [60, -250], [150, -20]]) + ship(1010, 0.86, [[-70, -240], [60, -140]]) + ship(250, 0.7, [[60, -200]]) + ship(1400, 0.8, [[-70, -200]]) + g('hp-past', at(800, 250, 0.66, fly(true)));
  var quay = path('M-50 830C300 800 500 850 800 836C1100 820 1400 850 1650 820V920H-50Z', '#070c1c') + line('M420 830V740M1160 830V730', '#070c1c', 20);

  var css = [
    '.hp-n{opacity:1;transition:opacity 2.4s ease}[data-cue~="day"] .hp-n{opacity:0}.hp-d{opacity:0;transition:opacity 2.4s ease}[data-cue~="day"] .hp-d{opacity:1}',
    '.hp-tw{animation:hp-tw 5s ease-in-out infinite}@keyframes hp-tw{50%{opacity:.25}}',
    '.hp-tower{opacity:0}[data-cue~="tower"] .hp-tower{opacity:1;animation:hp-tower 7s linear both}@keyframes hp-tower{from{transform:translate(-90px,26px)}to{transform:translate(110px,-24px)}}',
    '.hp-wing{transform-box:view-box;transform-origin:0 -6px;animation:hp-flap .42s ease-in-out infinite alternate}.hp-wing.far{animation-delay:-.05s}@keyframes hp-flap{from{transform:scaleY(1.02)}to{transform:scaleY(-.62)}}',
    '.hp-glide{animation:hp-glide 5.5s ease-in-out infinite alternate}@keyframes hp-glide{from{transform:translate(-34px,24px) rotate(-2deg)}to{transform:translate(30px,-30px) rotate(1deg)}}.hp-glide{transform-origin:800px 400px}',
    '.hp-ruby{opacity:0}[data-cue~="ruby"] .hp-ruby{opacity:1}[data-cue~="ruby"] .hp-no,[data-cue~="alone"] .hp-no{opacity:0}',
    '.hp-gem{animation:hp-gem 3.4s ease-in-out infinite alternate}@keyframes hp-gem{from{opacity:.55}to{opacity:1}}',
    '.hp-sap{animation:hp-gem 4.6s ease-in-out infinite alternate}',
    '.hp-tears{opacity:0;transition:opacity 1.6s ease}[data-cue~="tears"] .hp-tears{opacity:1}.hp-tear{animation:hp-tear 4.4s cubic-bezier(.5,0,.8,.6) infinite}@keyframes hp-tear{0%{transform:translateY(-10px) scale(.4);opacity:0}14%{opacity:1}80%{opacity:1}100%{transform:translateY(170px);opacity:0}}.hp-tear{transform-box:fill-box;transform-origin:50% 0}',
    '.hp-guest{opacity:0;transition:opacity 1.2s ease}[data-cue~="guest"] .hp-guest{opacity:1}',
    '.hp-nap{opacity:0;transition:opacity 1.2s ease}.hp-awake{transition:opacity 1.2s ease}[data-cue~="sleepy"] .hp-nap{opacity:1}[data-cue~="sleepy"] .hp-awake{opacity:0}[data-cue~="empty"] .hp-awake,[data-cue~="empty"] .hp-nap{opacity:0}',
    '.hp-drop,.hp-splash{opacity:0}[data-cue~="drop"] .hp-drop{animation:hp-drop 1.25s cubic-bezier(.6,0,.9,.5) 1}[data-cue~="drop"] .hp-splash{animation:hp-splash .5s ease-out 1.15s 1}@keyframes hp-drop{0%{opacity:1;transform:none}99%{opacity:1;transform:translateY(410px)}100%{opacity:0;transform:translateY(410px)}}@keyframes hp-splash{0%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}',
    '.hp-rip{animation:hp-rip 4.5s ease-in-out infinite alternate}@keyframes hp-rip{from{transform:translateX(-12px)}to{transform:translateX(16px)}}',
    '.hp-reed{animation:hp-reed 4.2s ease-in-out infinite alternate}@keyframes hp-reed{from{transform:rotate(-1.6deg)}to{transform:rotate(2.6deg)}}[data-cue~="wind"] .hp-reed{animation-duration:1.5s}',
    '.hp-she{transform-origin:900px 900px;animation:hp-she 5s ease-in-out infinite alternate}@keyframes hp-she{from{transform:rotate(-1.4deg)}to{transform:rotate(1.8deg)}}[data-cue~="bow"] .hp-she{animation:hp-bow 3.6s ease-in-out infinite}@keyframes hp-bow{0%,100%{transform:none}45%,60%{transform:rotate(-17deg)}}[data-cue~="wind"] .hp-she{animation:hp-curt 2.2s ease-in-out infinite}@keyframes hp-curt{0%,100%{transform:rotate(1deg)}50%{transform:rotate(12deg)}}[data-cue~="no"] .hp-she{animation:hp-no 1.3s ease-in-out infinite alternate}@keyframes hp-no{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}',
    '.hp-aut{opacity:0;transition:opacity 3.2s ease}[data-cue~="autumn"] .hp-aut{opacity:1}',
    '.hp-wheel{transform-origin:1010px 424px;animation:hp-wheel 14s linear infinite}@keyframes hp-wheel{to{transform:rotate(360deg)}}',
    '.hp-loop{opacity:0;animation:hp-loop 7s ease-in-out infinite}[data-cue~="loop"] .hp-loop{opacity:1}@keyframes hp-loop{0%,100%{transform:translate(0,0)}25%{transform:translate(170px,120px) rotate(10deg)}50%{transform:translate(430px,30px) rotate(-8deg)}75%{transform:translate(210px,-110px) rotate(-4deg)}}',
    '.hp-stand{opacity:0;transition:opacity 1s ease}[data-cue~="stand"] .hp-stand{opacity:1}',
    '.hp-flock{opacity:0;transition:opacity 1.2s ease,transform 11s cubic-bezier(.4,0,.8,.6)}[data-cue~="flock"] .hp-flock{opacity:1}[data-cue~="leave"] .hp-flock{opacity:1;transform:translate(520px,-190px) scale(.8)}',
    '.hp-waltz{animation:hp-waltz 3s ease-in-out infinite alternate}@keyframes hp-waltz{from{transform:translateX(-9px) rotate(-2deg)}to{transform:translateX(9px) rotate(2deg)}}',
    '.hp-can{animation:hp-can 2.7s ease-in-out infinite}@keyframes hp-can{0%,100%{opacity:.62}30%{opacity:.5}55%{opacity:.7}75%{opacity:.56}}',
    '.hp-flame{transform-origin:610px 524px;animation:hp-flame .9s ease-in-out infinite alternate}@keyframes hp-flame{from{transform:scale(.96,.94) skewX(-2deg)}to{transform:scale(1.04,1.08) skewX(3deg)}}',
    '.hp-hand{transform-origin:830px 560px;animation:hp-hand 1.9s ease-in-out infinite alternate}@keyframes hp-hand{from{transform:rotate(-3deg)}to{transform:rotate(6deg)}}',
    '.hp-slept,.hp-gift,.hp-fan,.hp-peep,.hp-onT{opacity:0;transition:opacity 1.1s ease}.hp-sews{transition:opacity 1.1s ease}[data-cue~="asleep"] .hp-slept,[data-cue~="gift"] .hp-gift,[data-cue~="fan"] .hp-fan,[data-cue~="peep"] .hp-peep,[data-cue~="onT"] .hp-onT{opacity:1}[data-cue~="asleep"] .hp-sews{opacity:0}',
    '[data-cue~="fan"] .hp-fan{animation:hp-fan 5s ease-in-out infinite alternate}@keyframes hp-fan{from{transform:translate(-70px,10px)}to{transform:translate(90px,-14px)}}',
    '.hp-well{opacity:0;transition:opacity 1.6s ease}.hp-ill{transition:opacity 1.6s ease}[data-cue~="well"] .hp-well{opacity:1}[data-cue~="well"] .hp-ill{opacity:0}',
    '.hp-skim{animation:hp-glide 6s ease-in-out infinite alternate}',
    '.hp-hole,.hp-pick{opacity:0;transition:opacity .8s ease}.hp-stone{transition:opacity .8s ease 1.4s}[data-cue~="gone"] .hp-stone{opacity:0}[data-cue~="gone"] .hp-hole{opacity:1;transition-delay:1.4s}[data-cue~="gone"] .hp-pick{opacity:1}.hp-took{opacity:0}.hp-took,.hp-nogem{transition:opacity .5s ease 1.4s}[data-cue~="gone"] .hp-took{opacity:1}[data-cue~="gone"] .hp-nogem{opacity:0}',
    '.hp-past{animation:hp-past 13s linear both}@keyframes hp-past{from{transform:translate(-620px,70px)}to{transform:translate(760px,-60px)}}',
    '@media (prefers-reduced-motion:reduce){[class*="hp-"]{animation:none!important}}'
  ].join('\n');

  var NIGHT = { music: 0.8 }, RIVER = { music: 0.6, rain: 0.1 };
  GT.registerFilm('happy-prince', 1, {
    to: 91,
    css: css,
    poster: 61,
    chapters: [[0, 'The statue'], [10, 'The Swallow and the Reed'], [18, 'Autumn'], [26, 'A golden bedroom', 29], [35, 'The third drop', 38], [43, 'Sans-Souci', 44], [51, 'The little street', 52], [60, 'The Nile'], [66, 'One night', 67], [74, 'The ruby'], [75, 'Over the roofs', 77], [82, 'The boy', 84], [87, 'A good action', 90]],
    cuts: {
      1: ['and a large red'],
      3: ['remarked one', '“only not', 'fearing lest'],
      6: ['muttered a'],
      7: ['said the Charity', 'in their bright'],
      9: ['and the Mathematical', 'for he did'],
      11: ['but he had stayed', 'for he was in love'],
      12: ['as he was flying', 'and had been so', 'that he had stopped'],
      13: ['who liked', 'and the Reed'],
      16: ['twittered', '“she has', 'and indeed'],
      19: ['“and I am afraid', 'for she is'],
      21: ['“but I love', 'and my wife'],
      22: ['but the Reed', 'she was so'],
      31: ['he said softly', 'and he prepared', 'but just as', 'a large drop'],
      32: ['“there is not', 'the stars are', 'and yet'],
      36: ['“I must look', 'and he determined'],
      37: ['and he looked up'],
      43: ['answered the statue', '“I did not', 'for I lived', 'where sorrow'],
      45: ['but I never', 'everything about'],
      48: ['that I can see', 'and though my heart', 'yet I cannot'],
      53: ['and she has'],
      54: ['for the loveliest', 'to wear at'],
      66: ['“will you not', 'and be my'],
      69: ['there were two', 'who were always'],
      70: ['we swallows', 'and besides', 'but still'],
      74: ['and flew away'],
      79: ['she answered', '“I have ordered', 'but the seamstresses'],
      81: ['and saw', 'and weighing']
    },
    scenes: {
      city: [{ d: 0.25, svg: skyC }, { d: 0.5, svg: farC }, { d: 0.72, svg: nearC }, { d: 1, svg: colC }, { d: 1.25, svg: crowd }],
      face: [{ d: 0.35, svg: faceBack }, { d: 1, svg: face + tears }, { d: 1.15, svg: shoulder }],
      feet: [{ d: 0.35, svg: feetBack }, { d: 1, svg: feet }],
      river: [{ d: 0.25, svg: riverSky }, { d: 0.45, svg: bank }, { d: 0.6, svg: water }, { d: 0.8, svg: reedsBack }, { d: 1, svg: she + wooer }, { d: 1.35, svg: reedsFront, soft: true }],
      roofs: [{ d: 0.2, svg: flySky }, { d: 0.5, svg: roofFar, scroll: 70 }, { d: 0.8, svg: roofMid, scroll: 30 }, { d: 1, svg: flyer }],
      palace: [{ d: 0.25, svg: palaceSky }, { d: 0.7, svg: palace }, { d: 0.9, svg: garden }, { d: 1.2, svg: wall }],
      room: [{ d: 0.7, svg: roomBack }, { d: 0.95, svg: bed + table }, { d: 1.05, svg: awake + slept + gown + nurse }, { d: 1, weather: 'dust' }],
      egypt: [{ d: 0.3, svg: egypt }, { d: 0.55, svg: pyr }, { d: 1, svg: nile }],
      tomb: [{ d: 0.5, svg: tomb }, { d: 1, svg: king }, { d: 1, weather: 'dust' }],
      hilt: [{ d: 0.5, svg: hiltBack }, { d: 1, svg: hilt + gem }],
      balcony: [{ d: 0.3, svg: balSky }, { d: 1, svg: balcony }],
      port: [{ d: 0.3, svg: port }, { d: 0.9, svg: ships }, { d: 1.2, svg: quay, soft: true }]
    },
    shots: [
      { s: 0, scene: 'city', cue: 'day', cam: [[0, 22, 1.5], [0, -14, 1.5]], sound: { music: 0.9 } },
      { s: 1, scene: 'city', cue: 'day', cam: [[0, -26, 2], [0, -48, 2.5]], sound: { music: 0.9 } },
      { s: 1, c: 1, scene: 'hilt', cue: '', cam: [[0, 14, 1.15], [0, -12, 1.35]], sound: { music: 1 }, lead: 0 },
      { s: 2, scene: 'city', cue: 'day', cam: [[0, 40, 1.7], [0, 8, 1.15]], sound: { music: 0.7 }, lead: 500 },
      { s: 3, scene: 'city', cue: 'day', cam: [[-22, 44, 1.85], [-26, 48, 2]], sound: { music: 0.6 } },
      { s: 4, scene: 'city', cue: 'day', cam: [[22, 44, 1.85], [29, 59, 2]], sound: { music: 0.6 } },
      { s: 6, scene: 'city', cue: 'day', cam: [[-26, 48, 2], [0, -24, 2]], sound: { music: 0.7 } },
      { s: 7, scene: 'city', cue: 'day', cam: [[-8, 49, 2], [8, 46, 1.9]], sound: { music: 0.7 }, hit: 'chime' },
      { s: 9, c: 1, scene: 'city', cue: 'day', cam: [[-26, 48, 2], [0, 0, 1.08]], sound: { music: 0.7 }, lead: 0 },
      { s: 10, scene: 'roofs', cue: '', cam: [[-12, 8, 1.05], [0, 0, 1.2]], sound: NIGHT, lead: 1000 },
      { s: 11, scene: 'river', cue: 'leave', cam: [[2, -14, 1.3], [8, -16, 1.35]], sound: RIVER, lead: 700 },
      { s: 11, c: 2, scene: 'river', cue: 'stand', cam: [[-3, -4, 1.25], [-2, -5, 1.35]], sound: RIVER, lead: 0 },
      { s: 12, scene: 'river', cue: 'loop', cam: [[-4, -6, 1.1], [2, -6, 1.25]], sound: RIVER },
      { s: 13, scene: 'river', cue: 'bow stand', cam: [[0, 4, 1.3], [0, 2, 1.38]], sound: RIVER },
      { s: 14, scene: 'river', cue: 'loop', cam: [[2, 2, 1.25], [0, 0, 1.05]], sound: RIVER },
      { s: 16, scene: 'river', cue: 'flock', cam: [[2, -22, 1.5], [3, -22, 1.62]], sound: RIVER, hit: 'squeak' },
      { s: 16, c: 3, scene: 'river', cue: 'flock', cam: [[3, -16, 1.5], [0, 2, 1.04]], sound: RIVER, lead: 0 },
      { s: 17, scene: 'river', cue: 'leave autumn', cam: [[0, -6, 1.1], [3, -14, 1.3]], sound: { music: 0.7, rain: 0.25 }, lead: 700 },
      { s: 18, scene: 'river', cue: 'stand autumn', cam: [[0, 2, 1.2], [-10, 12, 1.6]], sound: { music: 0.7, rain: 0.25 } },
      { s: 19, scene: 'river', cue: 'wind stand autumn', cam: [[-2, 0, 1.2], [-1, -2, 1.35]], sound: { music: 0.5, rain: 0.35 } },
      { s: 21, scene: 'river', cue: 'stand autumn', cam: [[-10, 12, 1.6], [-8, 10, 1.45]], sound: { music: 0.6, rain: 0.25 } },
      { s: 22, c: 1, scene: 'river', cue: 'no stand autumn', cam: [[-2, 0, 1.2], [0, -2, 1.3]], sound: { music: 0.6, rain: 0.25 }, lead: 0 },
      { s: 23, scene: 'river', cue: 'loop autumn', cam: [[0, 0, 1.3], [0, -4, 1.12]], sound: { music: 0.5, rain: 0.25 } },
      { s: 24, scene: 'egypt', cue: '', cam: [[-4, 0, 1.3], [3, -2, 1.2]], sound: { music: 0.9 }, lead: 500 },
      { s: 26, scene: 'roofs', cue: '', cam: [[-6, -4, 1.3], [4, 2, 1.05]], sound: NIGHT, lead: 800 },
      { s: 28, scene: 'city', cue: '', cam: [[-4, 4, 1.02], [0, -12, 1.7]], sound: NIGHT, lead: 700 },
      { s: 30, scene: 'feet', cue: '', cam: [[0, -10, 1.35], [0, 10, 1.15]], sound: NIGHT, lead: 600 },
      { s: 31, scene: 'feet', cue: '', cam: [[0, 8, 1.15], [0, 10, 1.4]], sound: NIGHT },
      { s: 31, c: 3, scene: 'feet', cue: 'sleepy', cam: [[0, 10, 1.4], [0, 11, 1.5]], sound: { music: 0.6 }, lead: 0 },
      { s: 31, c: 4, scene: 'feet', cue: 'drop', cam: [[0, 11, 1.5], [0, 4, 1.2]], sound: { music: 0.4 }, lead: 0 },
      { s: 32, scene: 'feet', cue: '', cam: [[0, 4, 1.2], [-6, -14, 1.3]], sound: NIGHT },
      { s: 34, scene: 'river', cue: 'wind autumn', cam: [[6, -4, 1.25], [8, -8, 1.4]], sound: { music: 0.5, rain: 0.6 } },
      { s: 35, scene: 'feet', cue: 'drop', cam: [[0, 6, 1.3], [0, 8, 1.45]], sound: { music: 0.4 } },
      { s: 36, scene: 'feet', cue: '', cam: [[0, 8, 1.45], [2, 8, 1.3]], sound: NIGHT },
      { s: 37, scene: 'feet', cue: 'drop', cam: [[0, 8, 1.4], [0, -12, 1.5]], sound: { music: 0.5 } },
      { s: 38, scene: 'face', cue: 'tears', cam: [[0, 16, 1.5], [0, -2, 1.5]], sound: { music: 1 }, lead: 900 },
      { s: 39, scene: 'face', cue: 'tears', cam: [[0, -2, 1.5], [0, 0, 1.06]], sound: { music: 1 } },
      { s: 40, scene: 'face', cue: 'guest', cam: [[12, 14, 1.5], [8, 8, 1.3]], sound: NIGHT },
      { s: 41, scene: 'face', cue: 'guest', cam: [[0, -2, 1.35], [0, -3, 1.45]], sound: NIGHT },
      { s: 42, scene: 'face', cue: 'guest tears', cam: [[11, 14, 1.5], [6, 6, 1.25]], sound: NIGHT },
      { s: 43, scene: 'face', cue: 'guest', cam: [[0, -4, 1.5], [0, -5, 1.7]], sound: NIGHT },
      { s: 43, c: 3, scene: 'palace', cue: '', cam: [[0, -8, 1.4], [0, -4, 1.1]], sound: { music: 1.1 }, lead: 0 },
      { s: 44, scene: 'palace', cue: '', cam: [[0, 24, 1.7], [0, 10, 1.9]], sound: { music: 1.1 } },
      { s: 45, scene: 'palace', cue: '', cam: [[-20, 16, 1.5], [20, 14, 1.5]], sound: { music: 0.9 } },
      { s: 46, scene: 'palace', cue: '', cam: [[4, 8, 2], [0, 0, 1.02]], sound: { music: 1 } },
      { s: 47, scene: 'city', cue: '', cam: [[0, -14, 1.9], [0, 0, 1.04]], sound: NIGHT, lead: 900 },
      { s: 48, c: 2, scene: 'face', cue: 'tears guest', cam: [[0, 2, 1.25], [0, -3, 1.6]], sound: { music: 1 }, lead: 0 },
      { s: 49, scene: 'face', cue: 'guest', cam: [[13, 14, 1.7], [12, 14, 1.8]], sound: NIGHT },
      { s: 51, scene: 'roofs', cue: 'alone', cam: [[0, 12, 1.4], [0, 20, 1.7]], sound: NIGHT, lead: 700 },
      { s: 52, scene: 'room', cue: '', cam: [[-8, -4, 1.1], [0, 2, 1.12]], sound: { music: 0.6, tick: 0.3 }, lead: 800 },
      { s: 53, scene: 'room', cue: '', cam: [[0, -4, 1.7], [-4, 10, 2]], sound: { music: 0.6, tick: 0.3 } },
      { s: 54, scene: 'room', cue: '', cam: [[2, 24, 1.8], [-2, 27, 1.9]], sound: { music: 0.7 } },
      { s: 55, scene: 'room', cue: '', cam: [[10, 8, 1.4], [16, 8, 1.8]], sound: { music: 0.6 } },
      { s: 57, scene: 'room', cue: '', cam: [[16, 8, 1.8], [4, 4, 1.2]], sound: { music: 0.6 } },
      { s: 58, scene: 'hilt', cue: '', cam: [[0, 0, 1.15], [0, -12, 1.7]], sound: { music: 1 }, lead: 500 },
      { s: 59, scene: 'feet', cue: 'empty', cam: [[0, -6, 1.3], [0, 14, 1.3]], sound: NIGHT },
      { s: 60, scene: 'face', cue: 'guest', cam: [[13, 14, 1.6], [12, 12, 1.5]], sound: NIGHT },
      { s: 61, scene: 'egypt', cue: '', cam: [[-6, 2, 1.1], [4, -2, 1.3]], sound: { music: 0.9 }, lead: 700 },
      { s: 62, scene: 'tomb', cue: '', cam: [[0, 8, 1.02], [0, -8, 1.25]], sound: { music: 0.8 }, lead: 600 },
      { s: 64, scene: 'tomb', cue: '', cam: [[0, 24, 1.6], [0, 12, 1.5]], sound: { music: 0.8 } },
      { s: 65, scene: 'tomb', cue: '', cam: [[0, 0, 1.7], [0, 14, 1.8]], sound: { music: 0.8 } },
      { s: 66, scene: 'face', cue: 'guest', cam: [[3, 2, 1.2], [0, -2, 1.4]], sound: NIGHT, lead: 700 },
      { s: 67, scene: 'room', cue: '', cam: [[16, 8, 1.8], [6, 6, 1.4]], sound: { music: 0.6 } },
      { s: 68, scene: 'face', cue: 'guest', cam: [[13, 14, 1.7], [12, 13, 1.6]], sound: NIGHT },
      { s: 69, scene: 'river', cue: 'loop', cam: [[12, -8, 1.5], [6, -6, 1.3]], sound: RIVER },
      { s: 70, c: 1, scene: 'river', cue: 'loop', cam: [[0, -6, 1.35], [0, -2, 1.1]], sound: RIVER, lead: 0 },
      { s: 71, scene: 'face', cue: 'guest tears', cam: [[0, -2, 1.5], [6, 6, 1.2]], sound: NIGHT },
      { s: 74, scene: 'hilt', cue: 'gone', cam: [[-10, -8, 1.25], [-8, -6, 1.1]], sound: { music: 0.9 }, lead: 500 },
      { s: 74, c: 1, scene: 'roofs', cue: 'ruby', cam: [[0, -4, 1.45], [0, 2, 1.1]], sound: { music: 1 }, lead: 0 },
      { s: 75, scene: 'city', cue: 'tower', cam: [[-94, 14, 2.7], [-104, -8, 3]], sound: { music: 1 }, hit: 'chime' },
      { s: 76, scene: 'palace', cue: '', cam: [[-6, 0, 1.3], [4, 6, 1.6]], sound: { music: 1.1 } },
      { s: 77, scene: 'balcony', cue: '', cam: [[-4, -6, 1.1], [0, 2, 1.25]], sound: { music: 0.9 }, lead: 600 },
      { s: 79, scene: 'balcony', cue: '', cam: [[2, 4, 1.5], [3, 6, 1.65]], sound: { music: 0.8 } },
      { s: 80, scene: 'port', cue: '', cam: [[-6, 0, 1.1], [6, 2, 1.25]], sound: { music: 0.7, rain: 0.15 }, lead: 600 },
      { s: 81, scene: 'roofs', cue: 'ruby', cam: [[4, 6, 1.2], [-4, 4, 1.35]], sound: NIGHT },
      { s: 82, scene: 'room', cue: 'peep asleep', cam: [[-20, -14, 2], [-8, -2, 1.3]], sound: { music: 0.6, tick: 0.3 }, lead: 700 },
      { s: 83, scene: 'room', cue: 'peep asleep', cam: [[14, 8, 1.7], [0, 8, 1.4]], sound: { music: 0.6, tick: 0.3 } },
      { s: 84, scene: 'room', cue: 'onT gift asleep', cam: [[-22, 13, 1.7], [-24, 15, 1.9]], sound: { music: 0.8 } },
      { s: 85, scene: 'room', cue: 'fan gift asleep', cam: [[8, 2, 1.3], [14, 4, 1.7]], sound: { music: 0.9 } },
      { s: 86, scene: 'room', cue: 'fan gift asleep well', cam: [[15, 6, 1.8], [12, 4, 1.45]], sound: { music: 1 } },
      { s: 87, scene: 'roofs', cue: '', cam: [[0, 0, 1.3], [0, 0, 1.05]], sound: NIGHT, lead: 600 },
      { s: 88, scene: 'face', cue: 'guest', cam: [[12, 13, 1.5], [6, 6, 1.2]], sound: { music: 1 } },
      { s: 90, scene: 'feet', cue: 'sleepy', cam: [[0, 9, 1.5], [0, 0, 1.06]], sound: { music: 1 }, lead: 600 }
    ]
  });
})();
