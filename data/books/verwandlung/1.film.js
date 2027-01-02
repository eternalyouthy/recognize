/* Die Verwandlung, chapter I, as a film: sentences 1–62 (about eight minutes). Player and format: js/film.js.
 * All pictures are drawn here in SVG (1600 × 900; keep what matters between x 460 and 1140, a phone shows only the middle).
 * Kafka asked his publisher not to draw the insect. It is never shown: only a blanket and a shadow on the wall. */
(function () {
  'use strict';
  var seed = 11;
  function R(a, b) { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function times(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
  function rect(x, y, w, h, fill, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function path(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' + (more || '') + '/>'; }
  function line(d, stroke, w, more) { return path(d, 'none', 'stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (more || '')); }
  function grad(id, stops, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>'; }).join('') + '</linearGradient>';
  }
  function glow(id, stops, cx, cy, r) { return grad(id, stops, 0, 0).replace(/linearGradient/g, 'radialGradient').replace('x1="0" y1="0" x2="0" y2="0"', 'cx="' + cx + '" cy="' + cy + '" r="' + r + '"'); }

  /** A shaggy ellipse: fur. */
  function fur(cx, cy, rx, ry, n, amp, fill, hair) {
    var d = '', i, a, k;
    for (i = 0; i < n; i++) {
      a = i / n * Math.PI * 2; k = 1 + R(0.3, 1) * amp;
      var b = (i + 0.55) / n * Math.PI * 2;
      d += (i ? 'L' : 'M') + n1(cx + Math.cos(a) * rx * k) + ' ' + n1(cy + Math.sin(a) * ry * k) + 'L' + n1(cx + Math.cos(b) * rx * (1 - amp * 0.3)) + ' ' + n1(cy + Math.sin(b) * ry * (1 - amp * 0.3));
    }
    var h = times(Math.round(n * 1.6), function () {
      var t = R(0, 6.28), q = Math.sqrt(R(0.02, 0.86)), x = cx + Math.cos(t) * rx * q, y = cy + Math.sin(t) * ry * q;
      return 'M' + n1(x) + ' ' + n1(y) + 'l' + n1(Math.cos(t) * R(8, 20)) + ' ' + n1(Math.sin(t) * R(6, 14) + 7);
    });
    return path(d + 'Z', fill) + line(h, hair, 2, 'opacity=".5"');
  }

  /* ---------- 1. the bed and the shadow ---------- */
  function pane(u0, u1, v0, v1) {
    function p(u, v) { return n1(455 + u * 640 + v * 70) + ' ' + n1(95 + v * 450 - u * 34); }
    return 'M' + p(u0, v0) + 'L' + p(u1, v0) + 'L' + p(u1, v1) + 'L' + p(u0, v1) + 'Z';
  }
  var legs = times(13, function (i) {
    var a = (198 + i * 12) * Math.PI / 180, x = 800 + Math.cos(a) * 262, y = 590 + Math.sin(a) * 232;
    var l1 = R(66, 96), l2 = R(62, 92), a1 = a + R(-0.25, 0.25), a2 = a1 + (i % 2 ? 1 : -1) * R(0.7, 1.15);
    var kx = x + Math.cos(a1) * l1, ky = y + Math.sin(a1) * l1, ex = kx + Math.cos(a2) * l2, ey = ky + Math.sin(a2) * l2;
    return '<g class="vw-leg" style="transform-origin:' + n1(x) + 'px ' + n1(y) + 'px;animation-delay:-' + n1(R(0, 3)) + 's">' +
      line('M' + n1(x) + ' ' + n1(y + 8) + 'L' + n1(kx) + ' ' + n1(ky), '#0a1016', 10) + line('M' + n1(kx) + ' ' + n1(ky) + 'L' + n1(ex) + ' ' + n1(ey), '#0a1016', 5.5) + '</g>';
  });
  // The shadow is dark where the light falls and hardly visible beside it.
  var PANES = [[0, 0.47, 0, 0.36], [0.53, 1, 0, 0.36], [0, 0.47, 0.41, 1], [0.53, 1, 0.41, 1]].map(function (p) { return pane.apply(null, p); });
  var shadow = '<g class="vw-shade"><g class="vw-rock">' + legs +
    path('M528 640C520 470 640 356 800 352C964 350 1082 468 1076 640Z', '#0a1016') +
    path('M560 640C500 640 462 600 474 552C486 510 540 500 574 526Z', '#0a1016') +
    line('M490 530C462 470 430 452 392 450M508 516C496 462 476 424 440 398', '#0a1016', 4.5) + '</g></g>';
  var bedWall = '<defs><clipPath id="vwPanes">' + path(PANES.join('')) + '</clipPath>' + grad('vwA', [[0, '#141d26'], [0.55, '#2b3c48'], [1, '#1a2630']], 1, 0.2) + grad('vwB', [[0, '#c4d3d2'], [1, '#7e97a0']], 0.3, 1) + '</defs>' +
    rect(0, 0, 1600, 900, 'url(#vwA)') +
    times(27, function (i) { return rect(i * 62, 0, 20, 700, '#ffffff', 'opacity=".022"'); }) +
    '<g class="vw-light">' + path(PANES.join(''), 'url(#vwB)') + '</g><g opacity=".3">' + shadow + '</g><g clip-path="url(#vwPanes)" opacity=".86">' + shadow + '</g>' +
    rect(0, 700, 1600, 200, '#0c1218') + rect(0, 694, 1600, 10, '#33444f', 'opacity=".5"');
  var bed = '<defs>' + grad('vwC', [[0, '#7d929a'], [0.4, '#465862'], [1, '#141c24']], 0.25, 1) + grad('vwD', [[0, '#b9c7c6'], [1, '#5c6f78']], 0.3, 1) + '</defs>' +
    line('M352 800V436M352 470C372 420 300 420 300 470V800M300 560H352M300 640H352', '#070b0f', 13) +
    line('M1262 800V520M1262 552C1282 504 1330 504 1330 552V800M1262 620H1330', '#070b0f', 13) +
    '<circle cx="352" cy="430" r="13" fill="#0b1117"/><circle cx="1262" cy="512" r="13" fill="#0b1117"/>' +
    rect(346, 672, 920, 62, '#8b9da2') + rect(346, 728, 920, 34, '#0a0f14') +
    path('M362 676C356 616 398 596 452 602C520 606 560 640 548 680Z', 'url(#vwD)') + line('M398 640C430 626 470 628 504 650', '#5c6f78', 3) +
    '<g class="vw-rock slow">' + path('M470 690C520 660 560 506 800 498C1010 494 1090 610 1236 660L1250 752C1190 792 1150 742 1090 778C1020 818 970 752 900 790C830 824 790 760 720 786C650 810 610 752 560 772C510 786 478 744 470 690Z', 'url(#vwC)') +
    line('M640 566C668 640 660 710 690 770M800 506C822 600 806 700 842 776M960 530C990 620 1000 700 1040 772M1090 596C1114 650 1130 700 1150 752M560 640C576 680 580 720 584 756', '#0f171e', 4, 'opacity=".55"') +
    line('M590 580C650 520 720 506 800 504C900 502 980 540 1050 590', '#c9d6d5', 3, 'opacity=".4"') + '</g>' +
    path('M346 762H1266L1300 900H300Z', '#05080b', 'opacity=".9"');
  var bedFront = path('M1420 900V360C1420 320 1480 320 1480 360V900Z', '#04070a') + '<circle cx="1450" cy="318" r="34" fill="#04070a"/>' + path('M0 900V690C90 650 180 700 230 900Z', '#04070a');

  /* ---------- 2. the room between its four walls ---------- */
  var room = '<defs>' + grad('vwE', [[0, '#2f414c'], [1, '#3d525d']], 0, 1) + grad('vwF', [[0, '#0d141a'], [1, '#26353f']], 1, 0) + grad('vwG', [[0, '#1e2b34'], [1, '#0b1117']], 1, 0) +
    grad('vwH', [[0, '#253039'], [1, '#0a0e13']], 0, 1) + grad('vwI', [[0, '#d5e0de'], [1, '#93a9ae']], 0, 1) + grad('vwJ', [[0, '#cfe0e0', 0.34], [1, '#cfe0e0', 0]], 0.2, 1) + '</defs>' +
    path('M0 0H1600L1120 160H480Z', '#121a21') + path('M0 0L480 160V570L0 900Z', 'url(#vwF)') + path('M1600 0L1120 160V570L1600 900Z', 'url(#vwG)') + rect(480, 160, 640, 410, 'url(#vwE)') +
    path('M480 570H1120L1600 900H0Z', 'url(#vwH)') + line(times(9, function (i) { var x = 520 + i * 70; return 'M' + x + ' 570L' + (800 + (x - 800) * 2.5) + ' 900'; }), '#06090c', 2.5, 'opacity=".7"') +
    times(16, function (i) { return rect(488 + i * 40, 160, 12, 402, '#fff', 'opacity=".025"'); }) + rect(480, 560, 640, 10, '#1a252d') +
    // window
    rect(574, 204, 196, 252, '#0e151b') + '<g class="vw-pane">' + rect(586, 216, 80, 88, 'url(#vwI)') + rect(678, 216, 80, 88, 'url(#vwI)') + rect(586, 316, 80, 128, 'url(#vwI)') + rect(678, 316, 80, 128, 'url(#vwI)') + '</g>' + rect(564, 456, 216, 12, '#6d8188') +
    path('M556 190H606C600 290 590 380 552 470Z', '#1b2831') + path('M788 190H738C744 290 754 380 792 470Z', '#1b2831') +
    // picture and table
    rect(926, 216, 96, 126, '#b88a3e') + rect(935, 225, 78, 108, '#4a2a20') + '<circle cx="974" cy="263" r="12" fill="#d7b592"/>' + path('M944 333C946 292 1002 292 1004 333Z', '#1b0f0c') + rect(954, 243, 40, 13, '#22130f', 'rx="6"') +
    rect(868, 452, 218, 13, '#0b1015') + line('M884 465V588M1070 465V588', '#0b1015', 9) + rect(892, 440, 54, 12, '#7c5b43') + rect(952, 434, 46, 18, '#54646b') + rect(1004, 442, 60, 10, '#8a7a55') +
    // door on the left, a line of lamplight under it
    path('M150 104L352 164V658L150 794Z', '#080d12') + path('M168 128L336 176V640L168 752Z', '#1c2830') + path('M190 170L316 202V384L190 400Z', '#141e25') + path('M190 436L316 414V604L190 676Z', '#141e25') + '<circle cx="324" cy="420" r="8" fill="#c79a4b"/>' + '<path class="vw-lamp" d="M154 794L352 658V665L154 804Z" fill="#f0b95c"/>' +
    // chest with the alarm clock
    path('M1158 470L1330 494V742L1158 640Z', '#0c1218') + path('M1172 494L1316 518V572L1172 540ZM1172 556L1316 590V646L1172 600ZM1172 616L1316 662V716L1172 646Z', '#1c2830') + '<circle cx="1226" cy="446" r="30" fill="#0a0f14"/><circle cx="1226" cy="446" r="23" fill="#c9d3cf"/>' + line('M1226 446V464M1226 446L1220 457', '#0a0f14', 3.5) + line('M1208 418L1200 410M1244 418L1252 410', '#0a0f14', 6);
  var roomBed = '<defs>' + grad('vwK', [[0, '#8199a1'], [0.5, '#40525c'], [1, '#121a21']], 0.2, 1) + '</defs>' +
    path('M586 468H758L930 800H480Z', 'url(#vwL)', 'class="vw-shaft"').replace('url(#vwL)', '#cfe0e0').replace('/>', ' opacity=".08"/>') +
    line('M476 700V514M476 540C486 508 446 508 446 540V700', '#05080b', 8) + line('M900 712V574M900 596C910 566 940 566 940 596V712', '#05080b', 8) +
    rect(472, 636, 432, 32, '#7f9298') + rect(472, 664, 432, 20, '#070b0f') + path('M480 640C478 608 502 600 528 604C560 608 574 624 570 642Z', '#a9b8b7') +
    path('M536 648C566 628 584 554 696 550C800 548 832 606 888 632L894 676C862 696 838 670 806 690C770 710 742 676 706 696C668 712 640 678 608 690C572 700 540 678 536 648Z', 'url(#vwK)') +
    line('M624 580C636 620 632 660 646 690M700 552C710 600 704 650 720 692M784 570C798 612 804 650 820 686', '#0f171e', 3, 'opacity=".5"');

  /* ---------- 3. the lady in the gilded frame ---------- */
  var ladyBack = '<defs>' + glow('vwM', [[0, '#a8785a'], [0.6, '#5b3527'], [1, '#26130e']], 0.5, 0.36, 0.7) + grad('vwN', [[0, '#e6c5a2'], [0.55, '#cfa381'], [1, '#7f5642']], 1, 0.1) + grad('vwO', [[0, '#3a211b'], [1, '#120807']], 0.4, 1) +
    '<pattern id="vwDots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="2" cy="2" r="1.5" fill="#1c0d09"/></pattern></defs>';
  var lady = rect(0, 0, 560, 690, 'url(#vwM)') +
    path('M52 690C60 520 120 436 214 410L346 410C440 436 500 520 508 690Z', 'url(#vwO)') +
    path('M244 300H318L330 420H232Z', '#a97a5e') +
    path('M196 214C176 280 196 330 216 344L350 344C372 322 386 276 364 214Z', '#1d0f0c') +
    path('M218 214C214 290 238 344 281 356C326 344 348 290 344 214C316 190 246 190 218 214Z', 'url(#vwN)') +
    line('M234 252C244 245 258 245 267 251M297 251C306 245 320 245 330 252', '#3a2018', 4) +
    path('M238 268C246 260 260 260 266 269C258 274 246 274 238 268ZM298 269C304 260 318 260 326 268C318 274 306 274 298 269Z', '#1d0f0c') +
    line('M284 262C287 284 291 294 283 299', '#8b5f49', 3) + path('M264 319C274 313 279 316 282 317C286 316 291 313 300 319C292 330 272 330 264 319Z', '#8c2f2a') +
    fur(281, 168, 128, 58, 74, 0.11, '#2a1712', '#8a6249') + fur(281, 130, 92, 44, 54, 0.12, '#321c16', '#94694e') +
    fur(281, 404, 150, 56, 90, 0.13, '#38211a', '#a57a5b') + fur(214, 480, 48, 96, 60, 0.15, '#321c16', '#94694e');
  var muff = path('M480 520C520 590 478 650 420 640L352 610L372 500Z', '#160a08') + fur(292, 566, 156, 92, 96, 0.12, '#40271e', '#b58a68') + '<ellipse cx="410" cy="566" rx="26" ry="58" fill="#0e0605"/>';
  function frame(x, y, w, h, b) {
    return rect(x + 10, y + 18, w, h, '#05080b', 'opacity=".55"') + rect(x, y, w, h, 'url(#vwGold)') + rect(x + b * 0.22, y + b * 0.22, w - b * 0.44, h - b * 0.44, 'none', 'stroke="#f3d893" stroke-width="' + b * 0.06 + '" opacity=".7"') +
      rect(x + b * 0.6, y + b * 0.6, w - b * 1.2, h - b * 1.2, 'none', 'stroke="#5c3f16" stroke-width="' + b * 0.12 + '"') + rect(x + b, y + b, w - 2 * b, h - 2 * b, '#1a0d0a');
  }
  var gold = '<defs>' + grad('vwGold', [[0, '#e2bd6d'], [0.35, '#a87a30'], [0.6, '#d3a753'], [1, '#75521e']], 1, 1) + grad('vwWall', [[0, '#1b2730'], [0.5, '#334650'], [1, '#17212a']], 1, 0.3) + '</defs>';
  var ladyWall = gold + ladyBack + rect(0, 0, 1600, 900, 'url(#vwWall)') + times(27, function (i) { return rect(i * 62, 0, 20, 900, '#fff', 'opacity=".022"'); }) + frame(474, 59, 652, 782, 46) +
    '<svg x="520" y="105" width="560" height="690" viewBox="0 0 560 690">' + lady + rect(0, 0, 560, 690, 'url(#vwDots)', 'opacity=".2"') + '</svg>';
  var ladyFront = '<g class="vw-muff"><g transform="translate(520 105)">' + muff + '</g></g>' + path('M560 105H700L560 420Z', '#fff', 'opacity=".05"') + path('M740 105H790L560 640V520Z', '#fff', 'opacity=".045"');

  /* ---------- 4. the table with the cloth samples, the picture above it ---------- */
  var tableWall = rect(0, 0, 1600, 900, 'url(#vwWall)') + times(27, function (i) { return rect(i * 62, 0, 20, 900, '#fff', 'opacity=".022"'); }) + frame(664, 40, 272, 330, 20) +
    '<svg x="684" y="60" width="232" height="290" viewBox="0 0 560 690" preserveAspectRatio="xMidYMid slice">' + lady + muff + '</svg>';
  function cloth(x, y, w, h, r, base, pat) { return '<g transform="rotate(' + r + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' + rect(x + 5, y + 8, w, h, '#05080b', 'opacity=".45"') + rect(x, y, w, h, base) + rect(x, y, w, h, 'url(#' + pat + ')') + line('M' + x + ' ' + (y + 2) + 'H' + (x + w), '#fff', 2, 'opacity=".18"') + '</g>'; }
  function bolt(x, y, w, base, pat) { return rect(x, y, w, 46, base) + rect(x, y, w, 46, 'url(#' + pat + ')') + rect(x, y + 28, w, 18, '#05080b', 'opacity=".4"') + '<ellipse cx="' + (x + w) + '" cy="' + (y + 23) + '" rx="12" ry="23" fill="' + base + '"/>' + '<ellipse cx="' + (x + w) + '" cy="' + (y + 23) + '" rx="6" ry="12" fill="none" stroke="#0a0f14" stroke-width="2"/>'; }
  var table = '<defs><pattern id="vwP1" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M3 0V12" stroke="#0a0f14" stroke-width="2.5" opacity=".5"/></pattern>' +
    '<pattern id="vwP2" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 6H22M6 0V22" stroke="#e8dcc0" stroke-width="2" opacity=".4"/><path d="M0 15H22M15 0V22" stroke="#0a0f14" stroke-width="4" opacity=".35"/></pattern>' +
    '<pattern id="vwP3" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 8L4 0L8 8L12 16L16 8M0 16L4 8M12 8L16 0" stroke="#e8dcc0" stroke-width="1.6" fill="none" opacity=".45"/></pattern>' +
    '<pattern id="vwP4" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.8" fill="#e8dcc0" opacity=".55"/><circle cx="11" cy="11" r="1.8" fill="#e8dcc0" opacity=".55"/></pattern>' + grad('vwT', [[0, '#4b3a2d'], [1, '#1a1310']], 0, 1) + '</defs>' +
    path('M300 600H1300L1400 760H200Z', 'url(#vwT)') + rect(200, 760, 1200, 26, '#0c0907') + rect(250, 786, 40, 200, '#090706') + rect(1310, 786, 40, 200, '#090706') +
    // the open case
    path('M452 470H664L676 606H440Z', '#1d120d') + path('M464 482H652L662 596H454Z', '#6b4a35') + path('M432 604H686L700 668H418Z', '#26170f') + line('M432 604H686', '#b88a3e', 4) + rect(544, 662, 34, 12, '#b88a3e') +
    bolt(700, 566, 190, '#5b6d76', 'vwP1') + bolt(724, 524, 170, '#7a4438', 'vwP3') + bolt(930, 570, 170, '#8c7a4f', 'vwP2') +
    cloth(690, 640, 120, 82, -9, '#40535e', 'vwP2') + cloth(806, 630, 116, 78, 6, '#8a5a3c', 'vwP1') + cloth(912, 646, 122, 84, -5, '#2f3a42', 'vwP4') + cloth(1024, 632, 112, 80, 11, '#6d2f2b', 'vwP3') + cloth(590, 676, 116, 76, 7, '#8f8462', 'vwP3') + cloth(760, 690, 120, 66, -3, '#5a6b52', 'vwP4') + cloth(1000, 694, 118, 62, 4, '#51606a', 'vwP1');

  /* ---------- 5. the window in the rain ---------- */
  var street = '<defs>' + grad('vwS', [[0, '#5d6f77'], [0.7, '#9aa9a9'], [1, '#aab6b2']], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwS)') +
    path('M0 470L180 400L330 452L420 380L560 440L640 396L760 452L900 372L1010 440L1150 392L1300 452L1440 398L1600 452V900H0Z', '#7c8e93') +
    rect(330, 400, 940, 500, '#4d5f67') + path('M310 404L360 352H1240L1290 404Z', '#3b4b53') + [470, 700, 930, 1130].map(function (x) { return rect(x, 306, 30, 60, '#3b4b53'); }).join('') +
    times(39, function (i) { var lit = i === 17; return rect(372 + i % 13 * 68, 440 + Math.floor(i / 13) * 96, 32, 56, lit ? '#e0b25c' : '#2b3941', lit ? 'class="vw-lamp"' : ''); });
  var sash = path('M-200 -200H1800V1100H-200ZM508 96V262H786V96ZM814 96V262H1092V96ZM508 290V640H786V290ZM814 290V640H1092V290Z', '#0d141a', 'fill-rule="evenodd"') +
    line('M508 96H786V262H508ZM814 96H1092V262H814ZM508 290H786V640H508ZM814 290H1092V640H814Z', '#43565f', 4) + '<circle cx="800" cy="452" r="9" fill="#b88a3e"/>' + line('M800 452V484', '#b88a3e', 7) +
    path('M470 662H1130L1160 700H440Z', '#7b9097') + path('M440 700H1160V716H440Z', '#33434b') +
    times(16, function (i) { return '<ellipse class="vw-drip" style="animation-delay:-' + n1(R(0, 1.4)) + 's;transform-origin:' + (480 + i * 43) + 'px ' + (672 + i * 7 % 22) + 'px" cx="' + (480 + i * 43) + '" cy="' + (672 + i * 7 % 22) + '" rx="13" ry="4" fill="none" stroke="#e6f0f0" stroke-width="2"/>'; });
  function drape(x, m) { return '<g transform="translate(' + x + ' 0) scale(' + m + ' 1)">' + path('M-420 -100H60C52 200 70 420 10 640C-10 740 -10 820 0 1000H-420Z', '#151f27') + line('M20 -20C10 240 20 430 -34 660M-40 -20C-44 260 -40 460 -84 700V900M-110 -20C-112 300 -112 560 -140 900', '#2c3c46', 5) + '</g>'; }
  var drapes = drape(486, 1) + drape(1114, -1);

  /* ---------- 6. day in, day out: the train ---------- */
  var hills = path('M0 520C160 440 300 470 460 500C640 530 720 430 900 450C1100 470 1240 540 1380 500C1480 470 1560 500 1600 520V900H0Z', '#33454e') + path('M0 580C200 540 360 600 560 570C800 530 960 600 1180 570C1360 548 1500 590 1600 580V900H0Z', '#22313a') +
    [240, 262, 980, 1010, 1032].map(function (x, i) { return rect(x, 546 - i % 2 * 12, 18, 40, '#18242b') + (i % 2 ? rect(x + 5, 552, 7, 9, '#e0b25c') : ''); }).join('') + path('M985 540L1004 488L1022 540Z', '#18242b');
  var poles = rect(0, 640, 1600, 300, '#0f171d') + [180, 980].map(function (x) { return rect(x, 150, 16, 520, '#0a0f14') + rect(x - 46, 190, 108, 10, '#0a0f14') + rect(x - 36, 224, 88, 9, '#0a0f14'); }).join('') +
    line('M-620 186Q-216 260 188 186Q588 260 988 186Q1388 260 1788 186M-620 220Q-216 292 188 220Q588 292 988 220Q1388 292 1788 220', '#0a0f14', 3) +
    path('M0 660C60 610 130 620 170 660C300 600 420 640 480 664C620 620 700 640 760 660C860 600 960 640 1020 664C1200 610 1300 640 1380 660C1460 620 1540 630 1600 660V700H0Z', '#0c1318');
  function person(x, m, hat, tall) {
    return '<g transform="translate(' + x + ' ' + (tall || 0) + ') scale(' + m + ' 1)">' + path('M-150 900V640C-146 560 -96 526 -34 514L-30 470H36L42 514C104 528 146 566 150 640V900Z', '#070b0f') + path('M-54 410C-56 352 -28 326 6 326C44 326 62 356 58 396L74 428L58 436C58 470 44 488 10 488C-32 486 -52 458 -54 410Z', '#070b0f') +
      (hat === 'bare' ? path('M-56 400C-66 316 52 304 60 378C30 352 -20 356 -40 430Z', '#1a232a') : hat === 'bun' ? path('M-60 420C-76 306 56 300 62 372C30 352 -22 356 -40 440Z', '#1a232a') + '<circle cx="-52" cy="336" r="30" fill="#1a232a"/>' : hat === 'bowler' ? path('M-84 366H92C92 380 74 382 60 380H-60C-78 382 -84 376 -84 366ZM-58 368C-62 296 66 296 62 368Z', '#070b0f') : hat === 'lady' ? path('M-120 356C-60 316 90 316 132 352C90 380 -70 384 -120 356ZM-50 340C-40 280 60 280 60 340Z', '#070b0f') + line('M40 300C70 240 110 244 126 268', '#070b0f', 9) : path('M-60 372C-70 312 60 300 66 356L98 372C70 384 -40 384 -60 372Z', '#070b0f')) +
      line('M58 396L74 428L58 436C58 470 44 488 10 488', '#9fb3b8', 2.5, 'opacity=".5"') + '</g>';
  }
  var coach = path('M-200 -200H1800V1100H-200ZM470 130Q440 130 440 160V560Q440 590 470 590H1130Q1160 590 1160 560V160Q1160 130 1130 130Z', '#10181e', 'fill-rule="evenodd"') + line('M470 130Q440 130 440 160V560Q440 590 470 590H1130Q1160 590 1160 560V160Q1160 130 1130 130Z', '#5b4630', 12) + rect(792, 130, 16, 460, '#2b2118') +
    line('M380 84H1220M400 60H1200' + times(26, function (i) { return 'M' + (400 + i * 32) + ' 60L' + (416 + i * 32) + ' 84'; }), '#3c4d56', 3) + rect(560, 20, 130, 44, '#1d120d', 'rx="6"') + rect(880, 12, 170, 52, '#251a14', 'rx="8"') + rect(420, 612, 760, 14, '#2b2118');
  var folk = '<g class="vw-folk a">' + person(560, 1, 'bowler') + person(1050, -1, 'lady', 14) + '</g><g class="vw-folk b">' + person(600, 1, 'lady', 6) + person(1020, -1, 'cap', -16) + '</g><g class="vw-folk c">' + person(540, 1, 'cap', -10) + person(1060, -1, 'bowler', 8) + '</g>';
  var sample = path('M676 700H924V900H676Z', '#1d120d') + path('M684 708H916V900H684Z', '#4e3526') + line('M752 700V676H848V700', '#1d120d', 12) + rect(700, 730, 30, 14, '#b88a3e') + rect(870, 730, 30, 14, '#b88a3e') + rect(758, 760, 84, 44, '#d9ccab') + line('M770 774H830M770 788H812', '#4e3526', 3);

  /* ---------- 7. the other travellers at breakfast ---------- */
  var DARK = '#070b0f';
  var inn = '<defs>' + grad('vwInn', [[0, '#3a2a20'], [0.6, '#7a5a3e'], [1, '#2c1f18']], 1, 0.35) + grad('vwDay', [[0, '#f3e3bd'], [1, '#c9a66b']], 0.2, 1) + grad('vwCl', [[0, '#e9e0cb'], [0.25, '#b9ad94'], [1, '#4a4034']], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwInn)') +
    times(20, function (i) { return rect(i * 84, 430, 76, 300, '#1f150f', 'opacity=".32"') + line('M' + (i * 84 + 8) + ' 440V720', '#a97f58', 2, 'opacity=".25"'); }) + rect(0, 414, 1600, 14, '#1f150f') +
    rect(624, 70, 352, 300, '#1f150f') + rect(640, 86, 152, 268, 'url(#vwDay)') + rect(808, 86, 152, 268, 'url(#vwDay)') + line('M640 190H960', '#1f150f', 9) + path('M606 54H700C690 190 668 300 612 384Z', '#7c3a2e') + path('M994 54H900C910 190 932 300 988 384Z', '#7c3a2e') + rect(590, 44, 420, 16, '#1f150f') +
    line('M1120 120H1420M1160 120V150M1250 120V150M1340 120V150', '#1f150f', 9) + path('M1104 176H1216C1214 190 1106 190 1104 176ZM1126 176C1124 130 1196 130 1194 176Z', DARK) + path('M1298 182H1392C1390 194 1300 194 1298 182ZM1316 182C1314 132 1374 132 1374 182Z', DARK) +
    line('M330 0V120', '#1f150f', 5) + path('M262 176C270 120 390 120 398 176Z', '#1f150f') + '<ellipse class="vw-lamp" cx="330" cy="180" rx="64" ry="12" fill="#f6cf86"/>';
  function cup(x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 40) + '" rx="48" ry="11" fill="#8f8570"/>' + path('M' + (x - 30) + ' ' + y + 'H' + (x + 30) + 'C' + (x + 30) + ' ' + (y + 30) + ' ' + (x + 16) + ' ' + (y + 40) + ' ' + x + ' ' + (y + 40) + 'C' + (x - 16) + ' ' + (y + 40) + ' ' + (x - 30) + ' ' + (y + 30) + ' ' + (x - 30) + ' ' + y + 'Z', '#f2ead8') + '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="7" fill="#3b2416"/>' + line('M' + (x + 29) + ' ' + (y + 8) + 'C' + (x + 52) + ' ' + (y + 6) + ' ' + (x + 48) + ' ' + (y + 28) + ' ' + (x + 22) + ' ' + (y + 28), '#f2ead8', 6) + steam(x, y - 12); }
  function steam(x, y) { return '<g class="vw-steam" style="animation-delay:-' + n1(R(0, 4)) + 's">' + line('M' + (x - 9) + ' ' + y + 'C' + (x - 26) + ' ' + (y - 30) + ' ' + (x + 8) + ' ' + (y - 50) + ' ' + (x - 8) + ' ' + (y - 86) + 'M' + (x + 10) + ' ' + y + 'C' + (x - 6) + ' ' + (y - 26) + ' ' + (x + 26) + ' ' + (y - 46) + ' ' + (x + 10) + ' ' + (y - 74), '#fff3d8', 5, 'opacity=".45"') + '</g>'; }
  var guests = '<g class="vw-chew">' + person(560, 1, 'bare', 60) + '</g><g class="vw-chew b">' + person(1056, -1, 'bare', 44) + '</g>' + person(800, 1, 'bare', 30) +
    // the one in the middle reads his newspaper
    '<g class="vw-page">' + path('M664 470L800 490L936 470V690L800 712L664 690Z', '#d8cdb2') + line('M800 490V712', '#8f8469', 3) + line('M682 500L784 514M816 514L918 500', '#3a3226', 9) + times(8, function (i) { var y = 530 + i * 19; return line('M682 ' + y + 'L784 ' + (y + 14) + 'M816 ' + (y + 14) + 'L918 ' + y, '#6b6150', 4, 'opacity=".7"'); }) + '<ellipse cx="672" cy="600" rx="17" ry="24" fill="#070b0f"/><ellipse cx="928" cy="600" rx="17" ry="24" fill="#070b0f"/></g>';
  var laid = path('M150 700H1450L1600 900H0Z', 'url(#vwCl)') + cup(560, 716) + cup(1040, 716) + '<ellipse cx="800" cy="776" rx="118" ry="24" fill="#f2ead8"/><ellipse cx="800" cy="773" rx="84" ry="15" fill="#cfc4ab"/>' + path('M730 768C730 722 800 716 812 764ZM790 770C790 720 868 722 872 768Z', '#b9783c') + line('M748 744L762 756M770 736L784 750M812 744L826 756M832 738L846 752', '#7c4a22', 4) +
    path('M930 764C930 716 974 716 974 764Z', '#f7efe0') + path('M926 762H978L966 796H938Z', '#8fa4ab') + path('M656 776H700V744C700 730 656 730 656 744Z', '#7a2f22') + rect(652, 738, 52, 9, '#e9e0cb');

  /* ---------- 8. the boss on top of his desk ---------- */
  var office = '<defs>' + grad('vwOf', [[0, '#0c1319'], [0.5, '#2b3a43'], [1, '#0f171d']], 1, 0) + grad('vwDk', [[0, '#5a3d28'], [0.5, '#3a2618'], [1, '#140c08']], 0.2, 1) + glow('vwGl', [[0, '#ffdf9a', 0.75], [0.5, '#f0b95c', 0.22], [1, '#f0b95c', 0]], 0.5, 0.5, 0.5) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwOf)') +
    times(7, function (r) { var y = r * 130 - 20; return times(50, function (i) { var h = R(70, 106), x = i * 32; return x > 590 && x < 980 ? '' : rect(x + 2, y + 118 - h, 27, h, ['#1b262d', '#26343c', '#3a2a20', '#20302f'][Math.floor(R(0, 3.99))]) + rect(x + 7, y + 118 - h + 16, 17, 5, '#8c7a4f', 'opacity=".5"'); }) + rect(0, y + 118, 1600, 9, '#06090c'); }) +
    rect(592, -40, 416, 560, '#06090c') + rect(612, -40, 376, 540, '#b9c6c2', 'opacity=".55"') + line('M612 120H988M612 290H988M738 -40V500M862 -40V500', '#06090c', 9);
  var desk = path('M506 360H1094L1180 900H420Z', 'url(#vwDk)') + path('M476 322H1124L1136 366H464Z', '#7a5638') + line('M478 324H1122', '#d3a46f', 4) + path('M560 410H780L766 620H538ZM820 410H1040L1062 620H834ZM534 660H764L750 900H506ZM836 660H1066L1092 900H850Z', '#2a1a10') + line('M560 410H780M820 410H1040M534 660H764M836 660H1066', '#8a6242', 3) +
    rect(980, 250, 12, 74, '#8c7a4f') + path('M934 254C940 206 1032 206 1038 254Z', '#2f5a48') + '<circle class="vw-lamp" cx="986" cy="270" r="150" fill="url(#vwGl)"/>' + path('M560 322L576 286H676L690 322Z', '#1b262d') + path('M570 288L584 262H668L678 288Z', '#7a2f22');
  var boss = '<g class="vw-boss">' + path('M700 330C686 230 716 160 776 146L824 146C888 160 914 226 902 330Z', DARK) + path('M752 96C750 44 790 26 818 30C856 34 868 66 860 98L870 118L857 124C854 150 838 158 814 156C776 156 756 136 752 96Z', DARK) +
    path('M750 86C748 30 790 14 818 18C846 20 862 38 864 62C840 44 800 44 772 62Z', '#1a232a') + line('M866 196C932 190 920 120 866 92', DARK, 30) + line('M716 212C690 262 700 300 740 326', DARK, 30) +
    path('M690 318C690 292 910 292 912 318C926 340 922 362 906 368C896 400 894 424 898 452H850C846 414 838 388 826 372H776C764 388 756 414 752 452H704C708 424 706 400 696 368C680 362 676 340 690 318Z', DARK) + path('M686 450H754V474H664C664 460 674 452 686 450ZM848 450H914C928 452 938 460 938 474H848Z', DARK) + line('M694 326C730 340 756 346 776 372M908 326C872 340 846 346 826 372M704 452C708 424 706 400 696 368M898 452C894 424 896 400 906 368', '#9fb3b8', 2.5, 'opacity=".38"') + line('M860 98L870 118L857 124C854 150 838 158 814 156', '#9fb3b8', 2.5, 'opacity=".6"') + '</g>';
  var clerk = '<g transform="translate(700 560) scale(.52)">' + person(560, 1, 'bare') + path('M396 800C400 770 470 768 478 796L500 806C470 822 400 820 378 806Z', '#1a232a') + '</g>';

  /* ---------- 9. the debt ---------- */
  function coins(x, y, n) { return times(n, function (i) { var q = y - i * 13, d = n1(R(-3, 3)); return '<ellipse cx="' + (x + d) + '" cy="' + (q + 9) + '" rx="46" ry="15" fill="#6f4e1c"/><ellipse cx="' + (x + d) + '" cy="' + q + '" rx="46" ry="15" fill="#c9983f"/><ellipse cx="' + (x + d) + '" cy="' + q + '" rx="34" ry="10" fill="none" stroke="#f0cf85" stroke-width="2.5"/>'; }); }
  var wood = '<defs>' + grad('vwWd', [[0, '#1a120d'], [0.5, '#3d2b1f'], [1, '#120c08']], 1, 0.5) + grad('vwPg', [[0, '#e6dcc2'], [1, '#b3a583']], 0.3, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwWd)') + times(13, function (i) { return line('M0 ' + (i * 74 + 20) + 'C400 ' + (i * 74 - 6 + R(0, 30)) + ' 1100 ' + (i * 74 + R(0, 40)) + ' 1600 ' + (i * 74 + 14), '#0c0805', 4, 'opacity=".55"'); });
  var sheet = rect(520, 120, 560, 660, 'url(#vwPg)') + '<text x="800" y="200" text-anchor="middle" font-family="Georgia, serif" font-size="46" fill="#2c2318">Schuld</text>' + line('M560 226H1040', '#7a2f22', 4) + line('M930 240V750', '#7a2f22', 2, 'opacity=".6"') +
    times(12, function (i) { var y = 272 + i * 40, w = R(160, 320), v = 90 - i * 7; return line('M560 ' + y + 'C' + (580 + w * 0.3) + ' ' + (y - 12) + ' ' + (560 + w * 0.6) + ' ' + (y + 8) + ' ' + (560 + w) + ' ' + (y - 3), '#3b3226', 4, 'opacity=".8"') + line('M560 ' + (y + 14) + 'H1040', '#8f8469', 1.5, 'opacity=".6"') + '<text x="1030" y="' + (y + 4) + '" text-anchor="end" font-family="Georgia, serif" font-size="25" fill="#3b3226">' + v + '00</text>'; });
  var debt = '<defs><clipPath id="vwCutL"><path d="M400 0H830L770 900H400Z"/></clipPath><clipPath id="vwCutR"><path d="M830 0H1200V900H770Z"/></clipPath></defs><g class="vw-cutL"><g clip-path="url(#vwCutL)">' + sheet + '</g></g><g class="vw-cutR"><g clip-path="url(#vwCutR)">' + sheet + '</g></g>';
  var money = coins(480, 800, 9) + coins(590, 842, 5) + coins(1090, 830, 3) + coins(1168, 780, 1);

  /* ---------- 10. the alarm clock ---------- */
  var chest = '<defs>' + grad('vwNi', [[0, '#0d141a'], [0.6, '#31434e'], [1, '#101920']], 1, 0.4) + glow('vwFc', [[0, '#eee9d6'], [0.8, '#c8c9ba'], [1, '#85908d']], 0.45, 0.4, 0.62) + grad('vwBr', [[0, '#f0d08a'], [0.4, '#b1843a'], [1, '#4f3713']], 1, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwNi)') + times(27, function (i) { return rect(i * 62, 0, 20, 740, '#fff', 'opacity=".022"'); }) + rect(0, 726, 1600, 180, '#0b1117') + rect(0, 720, 1600, 12, '#53666f');
  var alarm = '<ellipse cx="800" cy="738" rx="250" ry="20" fill="#05080b" opacity=".7"/><g class="vw-bell">' + line('M650 620L606 730M950 620L994 730', '#8a6528', 24) + path('M560 250C566 166 690 130 738 196Z', 'url(#vwBr)') + path('M1040 250C1034 166 910 130 862 196Z', 'url(#vwBr)') + line('M800 190V136M772 136H828', '#8a6528', 14) + '<circle cx="800" cy="450" r="262" fill="url(#vwBr)"/><circle cx="800" cy="450" r="232" fill="#2a1d0c"/><circle cx="800" cy="450" r="224" fill="url(#vwFc)"/>' +
    times(60, function (i) { return '<path d="M800 236V' + (i % 5 ? 246 : 258) + '" stroke="#1b2328" stroke-width="' + (i % 5 ? 2.5 : 7) + '" transform="rotate(' + i * 6 + ' 800 450)"/>'; }) +
    times(12, function (i) { var a = (i + 1) * Math.PI / 6; return '<text x="' + n1(800 + Math.sin(a) * 166) + '" y="' + n1(450 - Math.cos(a) * 166 + 15) + '" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="#1b2328">' + (i + 1) + '</text>'; }) +
    // the small dial: the alarm is set to four
    '<circle cx="800" cy="366" r="40" fill="none" stroke="#1b2328" stroke-width="2.5"/>' + times(12, function (i) { return '<path d="M800 328V334" stroke="#1b2328" stroke-width="2" transform="rotate(' + i * 30 + ' 800 366)"/>'; }) + '<path d="M800 370V334" stroke="#8c2f2a" stroke-width="4" transform="rotate(120 800 366)"/>' +
    '<g class="vw-hh"><path d="M791 470L794 342L800 326L806 342L809 470Z" fill="#12181c"/></g><g class="vw-mh"><path d="M794 486L796 272L800 254L804 272L806 486Z" fill="#12181c"/></g><circle cx="800" cy="450" r="13" fill="#8a6528"/>' + path('M640 330C690 260 760 236 820 236C740 270 690 320 660 400Z', '#fff', 'opacity=".28"') + '</g>';

  /* ---------- 11. the platform without him ---------- */
  function puffs(x, y, n, sp) { return times(n, function (i) { return '<circle class="vw-puff" style="animation-delay:-' + n1(R(0, 6)) + 's" cx="' + n1(x + R(-sp, sp)) + '" cy="' + n1(y + R(-sp * 0.35, sp * 0.35)) + '" r="' + n1(R(50, 120)) + '" fill="url(#vwSt)"/>'; }); }
  var hall = '<defs>' + grad('vwHl', [[0, '#3d4f58'], [0.55, '#a9b6b3'], [1, '#6a7b80']], 0, 1) + glow('vwSt', [[0, '#f2f4ee', 0.55], [0.6, '#dfe6e2', 0.22], [1, '#dfe6e2', 0]], 0.5, 0.5, 0.5) + grad('vwFl', [[0, '#55666c'], [1, '#121a20']], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, 'url(#vwHl)') +
    times(5, function (i) { var k = 1 - i * 0.17, w = 900 * k, y = 560 - 520 * k; return line('M' + (800 - w) + ' 640V' + n1(y + 260 * k) + 'C' + (800 - w * 0.9) + ' ' + n1(y - 60 * k) + ' ' + (800 + w * 0.9) + ' ' + n1(y - 60 * k) + ' ' + (800 + w) + ' ' + n1(y + 260 * k) + 'V640', '#1a252c', n1(20 * k)); }) + line(times(9, function (i) { return 'M800 420L' + (i * 400 - 800) + ' -60'; }), '#1a252c', 4, 'opacity=".6"') + path('M0 640H1600V900H0Z', 'url(#vwFl)') + path('M0 640H700L420 900H0Z', '#0c1318');
  var leaving = '<g class="vw-go">' + path('M-300 300H560Q600 300 604 340L640 640H-300Z', '#0c1318') + line('M-300 318H556', '#4a5d66', 5) + times(6, function (i) { return rect(-250 + i * 136, 372, 92, 110, i % 3 === 1 ? '#8a6a35' : '#e0b25c', 'rx="6"'); }) + line('M-300 520H624', '#4a3a22', 8) + '<circle cx="616" cy="560" r="12" fill="#c2382c"/>' + times(6, function (i) { return '<circle cx="' + (-210 + i * 150) + '" cy="644" r="30" fill="#05080b"/>'; }) + '</g>' + puffs(420, 600, 9, 330);
  var waiting = line('M700 0V96M900 0V96', '#1a252c', 7) + rect(690, 90, 220, 12, '#1a252c') + '<circle cx="800" cy="186" r="92" fill="#1a252c"/><circle class="vw-lamp" cx="800" cy="186" r="78" fill="#f4e6bf"/>' + times(12, function (i) { return '<path d="M800 114V126" stroke="#1a252c" stroke-width="6" transform="rotate(' + i * 30 + ' 800 186)"/>'; }) + '<path d="M800 186L827 232" stroke="#1a252c" stroke-width="9" stroke-linecap="round"/><path d="M800 192V126" stroke="#1a252c" stroke-width="6" stroke-linecap="round"/>' +
    '<g class="vw-bow">' + person(960, -1, 'cap', -20) + line('M914 560C850 600 840 640 866 660', DARK, 34) + line('M1010 640C960 690 900 690 866 664M878 660C900 690 940 700 964 672', '#9fb3b8', 2.5, 'opacity=".5"') + '<circle cx="862" cy="650" r="19" fill="#c79a4b"/><circle cx="862" cy="650" r="13" fill="#f4e6bf"/>' + '</g>';

  /* ---------- 12. the boss brings the doctor ---------- */
  var hallway = '<defs>' + grad('vwLt', [[0, '#f6dfa8'], [1, '#c98f3f']], 0, 1) + grad('vwBm', [[0, '#f0b95c', 0.6], [1, '#f0b95c', 0]], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, '#0b1116') + times(27, function (i) { return rect(i * 62, 0, 20, 720, '#fff', 'opacity=".016"'); }) + rect(430, 30, 740, 720, '#05080b') + rect(462, 62, 676, 690, 'url(#vwLt)') + path('M462 752H1138L1420 900H180Z', 'url(#vwBm)') + path('M1138 62L1300 20V830L1138 752Z', '#1c2830') + path('M1160 100L1276 72V370L1160 380ZM1160 420L1276 416V740L1160 690Z', '#141e25');
  var callers = '<g transform="translate(-60 60)">' + person(700, 1, 'bowler', -40) + '</g><g class="vw-chew">' + '<g transform="translate(130 50)">' + person(810, -1, 'bare', -10) + path('M730 322H884C880 338 736 338 730 322ZM756 324L762 190H848L856 324Z', DARK) + '</g></g>' + '<g transform="translate(0 -70)">' + path('M770 716H914V850H770Z', '#1d120d') + path('M778 724H906V846H778Z', '#3a2618') + line('M812 716C812 678 872 678 872 716', '#1d120d', 11) + rect(828, 738, 28, 14, '#b88a3e') + line('M842 776V816M822 796H862', '#d9ccab', 8) + '</g>';
  var parents = '<g transform="translate(150 330) scale(.68)">' + person(480, 1, 'bare') + '</g><g transform="translate(330 372) scale(.64)">' + person(1160, -1, 'bun') + '</g>';

  /* ---------- 13. three doors ---------- */
  function foot(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="7" fill="#05080b"/>'; }
  var walls = '<defs>' + grad('vwDa', [[0, '#1d2a33'], [1, '#2b3b46']], 0, 1) + grad('vwDb', [[0, '#080d12'], [1, '#1b2831']], 1, 0) + grad('vwDc', [[0, '#1b2831'], [1, '#080d12']], 1, 0) + grad('vwDd', [[0, '#f0b95c', 0.62], [1, '#f0b95c', 0]], 0, 1) + '</defs>' + rect(0, 0, 1600, 900, '#070b0f') +
    path('M0 0H1600L1050 110H550Z', '#0a0f14') + path('M0 0L550 110V640L0 900Z', 'url(#vwDb)') + path('M1600 0L1050 110V640L1600 900Z', 'url(#vwDc)') + rect(550, 110, 500, 530, 'url(#vwDa)') + times(12, function (i) { return rect(558 + i * 42, 110, 13, 530, '#fff', 'opacity=".022"'); }) + path('M550 640H1050L1600 900H0Z', '#0d1419') + line(times(9, function (i) { var x = 590 + i * 52; return 'M' + x + ' 640L' + (800 + (x - 800) * 3) + ' 900'; }), '#05080b', 2.5, 'opacity=".8"');
  // the middle door: the mother; left: the father; right: the sister
  var doors = rect(682, 196, 236, 444, '#05080b') + rect(698, 212, 204, 420, '#25343d') + rect(722, 238, 156, 160, '#1a262e') + rect(722, 424, 156, 180, '#1a262e') +
    path('M296 142L470 176V684L296 772Z', '#05080b') + path('M314 164L456 192V676L314 748Z', '#22303a') + path('M336 204L436 222V404L336 416ZM336 444L436 430V636L336 684Z', '#17222a') +
    path('M1304 142L1130 176V684L1304 772Z', '#05080b') + path('M1286 164L1144 192V676L1286 748Z', '#22303a') + path('M1264 204L1164 222V404L1264 416ZM1264 444L1164 430V636L1264 684Z', '#17222a') +
    '<g class="vw-dr m">' + path('M698 630H902L1010 830H590Z', 'url(#vwDd)') + rect(698, 628, 204, 9, '#ffd98e') + '<g class="vw-feet">' + foot(776, 632) + foot(826, 632) + '</g></g>' +
    '<g class="vw-dr f">' + path('M314 748L456 676L700 740L520 880Z', 'url(#vwDd)') + path('M314 742L456 671V679L314 752Z', '#ffd98e') + '<g class="vw-feet">' + foot(366, 722) + foot(410, 700) + '</g></g>' +
    '<g class="vw-dr g">' + path('M1286 748L1144 676L900 740L1080 880Z', 'url(#vwDd)') + path('M1286 742L1144 671V679L1286 752Z', '#ffd98e') + '<g class="vw-feet">' + foot(1234, 722) + foot(1190, 700) + '</g></g>' +
    [[716, 420], [446, 424], [1154, 424]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#c79a4b"/>' + line('M' + p[0] + ' ' + (p[1] + 22) + 'v16m-6 0h12', '#e2bd6d', 4); }).join('');
  var headboard = path('M590 900V760C590 700 640 690 650 740H950C960 690 1010 700 1010 760V900Z', '#04070a') + path('M640 900C640 800 720 780 800 780C880 780 960 800 960 900Z', '#131c23');

  var css = [
    '.vw-leg{animation:vw-leg 3.2s ease-in-out infinite alternate}',
    '[data-cue~="legs"] .vw-leg{animation:vw-kick .3s ease-in-out infinite alternate}',
    '@keyframes vw-leg{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}',
    '@keyframes vw-kick{from{transform:rotate(-15deg)}to{transform:rotate(17deg)}}',
    '.vw-shade{opacity:.92;transition:opacity 2.6s ease,transform 3.4s cubic-bezier(.2,.6,.2,1)}',
    '[data-cue~="asleep"] .vw-shade{opacity:0;transform:translateY(190px)}',
    '.vw-rock{transform-origin:800px 690px}',
    '[data-cue~="rock"] .vw-rock{animation:vw-rock 1.9s cubic-bezier(.45,0,.55,1) infinite alternate}',
    '[data-cue~="rock"] .vw-rock.slow{animation-name:vw-rock2}',
    '@keyframes vw-rock{from{transform:rotate(-7deg)}to{transform:rotate(11deg)}}',
    '@keyframes vw-rock2{from{transform:rotate(-1.4deg)}to{transform:rotate(2.6deg)}}',
    '.vw-light{animation:vw-light 9s ease-in-out infinite alternate}@keyframes vw-light{from{opacity:.62}to{opacity:.82}}',
    '.vw-lamp{animation:vw-lamp 5s ease-in-out infinite alternate}@keyframes vw-lamp{0%,60%{opacity:.95}70%{opacity:.6}100%{opacity:.8}}',
    '.vw-muff{transform-origin:812px 700px;animation:vw-muff 9s ease-in-out both}@keyframes vw-muff{from{transform:translateY(34px) scale(.95)}to{transform:none}}',
    '.vw-drip{animation:vw-drip 1.4s linear infinite}@keyframes vw-drip{from{transform:scale(.1);opacity:.9}50%,to{transform:scale(1.2);opacity:0}}',
    '.vw-folk{opacity:0;transition:opacity 1.4s ease}[data-cue~="a"] .vw-folk.a,[data-cue~="b"] .vw-folk.b,[data-cue~="c"] .vw-folk.c{opacity:1}',
    '.vw-steam{animation:vw-steam 4s ease-in-out infinite}@keyframes vw-steam{0%{opacity:0;transform:translateY(14px)}40%{opacity:1}100%{opacity:0;transform:translateY(-26px)}}',
    '.vw-chew{animation:vw-chew 2.6s ease-in-out infinite alternate}.vw-chew.b{animation-duration:3.3s}@keyframes vw-chew{from{transform:none}to{transform:translateY(9px)}}',
    '.vw-page{transform-origin:800px 700px;animation:vw-chew 5s ease-in-out infinite alternate}',
    '.vw-boss{transform-origin:800px 330px;transition:transform .5s ease}[data-cue~="fall"] .vw-boss{transition:transform 1.9s cubic-bezier(.6,0,.9,.5) .5s;transform:translate(330px,760px) rotate(128deg)}',
    '.vw-cutL,.vw-cutR{transition:transform 1.5s cubic-bezier(.3,0,.1,1) .7s}[data-cue~="cut"] .vw-cutL{transform:translate(-92px,26px) rotate(-5deg)}[data-cue~="cut"] .vw-cutR{transform:translate(96px,34px) rotate(6deg)}',
    '.vw-cutL,.vw-cutR{transform-origin:800px 800px}',
    '.vw-hh,.vw-mh{transform-origin:800px 450px;transition:transform 9s cubic-bezier(.3,0,.6,1)}.vw-hh{transform:rotate(195deg)}.vw-mh{transform:rotate(180deg)}[data-cue~="late"] .vw-hh{transform:rotate(202deg)}[data-cue~="late"] .vw-mh{transform:rotate(264deg)}[data-cue~="seven"] .vw-hh{transform:rotate(202.5deg)}[data-cue~="seven"] .vw-mh{transform:rotate(270deg)}',
    '.vw-bell{transform-origin:800px 730px}[data-cue~="ring"] .vw-bell{animation:vw-ring .09s linear infinite alternate}@keyframes vw-ring{from{transform:translate(-4px,1px) rotate(-1.1deg)}to{transform:translate(4px,-3px) rotate(1.1deg)}}',
    '.vw-puff{transform-box:fill-box;transform-origin:center;animation:vw-puff 6s ease-out infinite}@keyframes vw-puff{from{opacity:0;transform:translateY(40px) scale(.5)}30%{opacity:1}to{opacity:0;transform:translate(70px,-170px) scale(1.7)}}',
    '.vw-go{transition:transform 9s cubic-bezier(.5,0,.8,.6)}[data-cue~="gone"] .vw-go{transform:translateX(-1150px)}',
    '.vw-bow{transform-origin:960px 900px;transition:transform 2.4s ease}[data-cue~="bow"] .vw-bow{transform:rotate(-13deg) translateY(50px)}',
    '.vw-dr{opacity:.1;transition:opacity 1.4s ease}[data-cue~="m"] .vw-dr.m,[data-cue~="f"] .vw-dr.f,[data-cue~="g"] .vw-dr.g{opacity:1}',
    '.vw-feet{transition:transform 5s ease-in-out,opacity 5s ease}[data-cue~="away"] .vw-feet{transform:translateX(74px);opacity:0}',
    '@media (prefers-reduced-motion:reduce){.vw-leg,.vw-rock,.vw-light,.vw-lamp,.vw-muff,.vw-drip,.vw-steam,.vw-chew,.vw-page,.vw-bell,.vw-puff{animation:none!important}}'
  ].join('\n');

  var ROOM = { rain: 0.5, music: 0.75, tick: 0.12 };
  GT.registerFilm('verwandlung', 1, {
    to: 61,   // last sentence (counted from 0)
    css: css,
    poster: 2,   // number of the shot that stands on the Films page
    /* Places to jump to on the time line: first sentence and name; a third number: the sentence whose picture stands on the Films page. */
    chapters: [[0, 'Waking up'], [4, 'The room'], [6, 'The lady in furs', 7], [8, 'Rain'], [10, 'On his right side', 11], [12, 'The job', 14], [16, 'The itch', 18], [20, 'The others'], [22, 'The boss'], [27, 'The debt'], [30, 'The alarm clock'], [36, 'The five o’clock train'], [42, 'The doctor'], [45, 'A knock'], [52, 'Three doors']],
    /* The first words of the 2nd, 3rd … piece of a long sentence: pieces are spoken and shown one by one. */
    cuts: {
      0: ['fand er sich'],
      1: ['seinen gewölbten', 'auf dessen Höhe'],
      6: ['– Samsa war', 'das er vor kurzem', 'und in einem hübschen'],
      7: ['aufrecht dasaß', 'in dem ihr ganzer'],
      8: ['– man hörte', '– machte ihn'],
      9: ['aber das war', 'denn er war gewöhnt', 'konnte sich aber'],
      10: ['immer wieder'],
      11: ['um die zappelnden', 'und ließ erst ab'],
      14: ['und außerdem', 'die Sorgen um', 'das unregelmäßige', 'ein immer wechselnder'],
      16: ['schob sich auf', 'fand die juckende', 'und wollte mit', 'denn bei der'],
      21: ['sitzen diese Herren'],
      22: ['ich würde auf'],
      24: ['ich hätte längst', 'ich wäre vor', 'und hätte ihm'],
      26: ['und von der', 'der überdies'],
      27: ['habe ich einmal', '– es dürfte', 'mache ich die'],
      31: ['Es war halb', 'es war sogar'],
      33: ['gewiß hatte'],
      35: ['aber wahrscheinlich'],
      37: ['um den einzuholen', 'und die Kollektion', 'und er selbst'],
      38: ['ein Donnerwetter', 'denn der Geschäftsdiener', 'und die Meldung'],
      41: ['denn Gregor'],
      42: ['würde den Eltern', 'und alle Einwände', 'für den es'],
      44: ['abgesehen von', 'ganz wohl'],
      45: ['ohne sich', '– gerade', 'klopfte es'],
      46: ['»es ist'],
      49: ['die wohl', 'in die sich', 'das die Worte', 'um sie im', 'daß man'],
      50: ['beschränkte sich', '»Ja, ja'],
      51: ['denn die Mutter'],
      52: ['daß Gregor', 'und schon klopfte', 'schwach, aber'],
      53: ['»was ist'],
      59: ['und bemühte', 'und durch Einschaltung', 'seiner Stimme alles'],
      60: ['die Schwester aber'],
      61: ['sondern lobte', 'auch zu Hause']
    },
    /* d: depth. 1 moves with the camera, less is further away, more is closer. */
    scenes: {
      bed: [{ d: 0.7, svg: bedWall }, { d: 1.05, svg: bed }, { d: 0.9, weather: 'dust' }, { d: 1.8, svg: bedFront, soft: true }],
      room: [{ d: 0.9, svg: room }, { d: 1.1, svg: roomBed }, { d: 1, weather: 'dust' }],
      table: [{ d: 0.95, svg: gold + tableWall }, { d: 1.15, svg: table }],
      lady: [{ d: 0.95, svg: ladyWall }, { d: 1.15, svg: ladyFront }],
      window: [{ d: 0.4, svg: street }, { d: 0.6, weather: 'rain' }, { d: 1, svg: sash }, { d: 1.3, svg: drapes, soft: true }],
      train: [{ d: 0.2, svg: rect(0, 0, 1600, 900, 'url(#vwS)') }, { d: 0.3, svg: hills, scroll: 34 }, { d: 0.5, svg: poles, scroll: 5 }, { d: 0.6, weather: 'train' }, { d: 1, svg: coach }, { d: 1.15, svg: folk }, { d: 1.4, svg: sample }],
      inn: [{ d: 0.8, svg: inn }, { d: 1, svg: guests }, { d: 1.15, svg: laid }, { d: 1, weather: 'dust' }],
      office: [{ d: 0.6, svg: office }, { d: 0.95, svg: '<g transform="translate(0 96)">' + desk + boss + '</g>' }, { d: 1.3, svg: clerk }, { d: 1, weather: 'dust' }],
      debt: [{ d: 0.9, svg: wood }, { d: 1, svg: debt }, { d: 1.25, svg: money }],
      clock: [{ d: 0.7, svg: chest }, { d: 1, svg: alarm }, { d: 1, weather: 'dust' }],
      platform: [{ d: 0.5, svg: hall }, { d: 0.8, svg: leaving }, { d: 1.1, svg: waiting }],
      visit: [{ d: 0.85, svg: hallway }, { d: 1, svg: callers }, { d: 1.25, svg: parents, soft: true }],
      doors: [{ d: 0.85, svg: walls }, { d: 0.95, svg: doors }, { d: 1, weather: 'dust' }, { d: 1.4, svg: headboard, soft: true }]
    },
    /* s: sentence, c: piece of it; cam: from → to, each [x %, y %, zoom, roll°]. A shot lasts until the next one. */
    shots: [
      { s: 0, scene: 'bed', cue: 'asleep', cam: [[0, 0, 1.02], [0, 2, 1.1]], sound: ROOM },
      { s: 0, c: 1, scene: 'bed', cue: '', cam: [[0, 2, 1.1], [0, -3, 1.24]], sound: { rain: 0.4, music: 1 } },
      { s: 1, scene: 'bed', cue: '', cam: [[-5, 6, 1.5], [6, 3, 1.4]], sound: { rain: 0.4, music: 0.9 } },
      { s: 2, scene: 'bed', cue: 'legs', cam: [[2, -10, 1.55], [0, -13, 1.85]], sound: { rain: 0.3, music: 0.8 }, hit: 'legs' },
      { s: 3, scene: 'bed', cue: '', cam: [[-12, 2, 2], [-10, 1, 2.15, -1]], sound: { rain: 0.25, music: 0.5 }, hit: 'heart' },
      { s: 4, scene: 'room', cam: [[0, 0, 1.5], [0, 0, 1.42]], sound: { rain: 0.6, tick: 0.5 }, lead: 900 },
      { s: 5, scene: 'room', cam: [[0, 0, 1.42], [0, 0, 1.02]], sound: ROOM },
      { s: 6, scene: 'table', cam: [[-7, 20, 1.75], [8, 19, 1.65]], sound: ROOM, lead: 600 },
      { s: 6, c: 2, scene: 'table', cam: [[8, 19, 1.65], [0, -26, 1.75]], sound: ROOM, lead: 0 },
      { s: 7, scene: 'lady', cam: [[0, -14, 1.45], [0, -10, 1.35]], sound: { rain: 0.3, music: 1 }, lead: 600 },
      { s: 7, c: 1, scene: 'lady', cam: [[0, -10, 1.35], [1, 21, 1.42]], sound: { rain: 0.3, music: 1 }, lead: 0 },
      { s: 8, scene: 'window', cam: [[0, -3, 1.05], [0, -4, 1.4]], sound: { rain: 1.1, music: 0.8 }, lead: 900 },
      { s: 9, c: 1, scene: 'bed', cue: '', cam: [[4, 4, 1.35], [0, 0, 1.2]], sound: ROOM, lead: 500 },
      { s: 10, scene: 'bed', cue: 'rock', cam: [[3, 0, 1.3, -1.5], [-2, -2, 1.35, 1.5]], sound: { rain: 0.4, music: 0.6 }, hit: 'creak' },
      { s: 11, scene: 'bed', cue: 'rock', fx: 'shut', cam: [[0, -4, 1.4], [0, -6, 1.5]], sound: { rain: 0.2, music: 0.5 }, hit: 'creak' },
      { s: 11, c: 2, scene: 'bed', cue: 'legs', fx: 'pain', cam: [[0, -8, 1.6], [-4, 0, 1.75, 1]], sound: { rain: 0.25, music: 0.7 }, hit: 'heart' },
      { s: 12, scene: 'window', cam: [[8, -4, 1.4], [-6, -6, 1.6]], sound: { rain: 0.9, music: 0.6, train: 0.25 }, lead: 600 },
      { s: 13, scene: 'train', cue: '', cam: [[0, 0, 1.02], [0, -2, 1.12]], sound: { train: 0.9, rain: 0.15, music: 0.35 }, lead: 900 },
      { s: 14, scene: 'train', cue: 'a', cam: [[-2, 0, 1.12], [2, 1, 1.16]], sound: { train: 0.8, rain: 0.15, music: 0.4 } },
      { s: 14, c: 2, scene: 'train', cue: 'b', cam: [[2, 1, 1.16], [-2, 2, 1.2]], sound: { train: 0.8, rain: 0.15, music: 0.4 }, lead: 0 },
      { s: 14, c: 3, scene: 'train', cue: 'c', cam: [[-2, 2, 1.2], [1, 2, 1.24]], sound: { train: 0.8, rain: 0.15, music: 0.4 }, lead: 0 },
      { s: 14, c: 4, scene: 'train', cue: '', cam: [[1, 2, 1.24], [0, -3, 1.5]], sound: { train: 0.7, rain: 0.15, music: 0.5 }, lead: 0 },
      { s: 15, scene: 'room', fx: 'bolt', cam: [[0, 0, 1.25], [0, 0, 1.12]], sound: { rain: 1.2, music: 0.6 }, hit: 'thunder', lead: 700 },
      { s: 16, scene: 'bed', cue: '', cam: [[2, 2, 1.25], [0, -4, 1.5]], sound: ROOM, lead: 700 },
      { s: 16, c: 3, scene: 'bed', cue: 'legs', cam: [[0, -6, 1.6], [0, -10, 1.8]], sound: { rain: 0.35, music: 0.7 }, hit: 'legs', lead: 0 },
      { s: 16, c: 4, scene: 'bed', cue: 'legs', fx: 'pain', cam: [[0, -8, 1.8], [2, -4, 1.6, 1]], sound: { rain: 0.3, music: 0.7 }, hit: 'heart', lead: 0 },
      { s: 17, scene: 'bed', cue: '', cam: [[2, -2, 1.5], [0, 2, 1.2]], sound: ROOM },
      { s: 18, scene: 'window', cam: [[-4, -4, 1.3], [4, -4, 1.5]], sound: { rain: 0.9, music: 0.6 }, lead: 600 },
      { s: 20, scene: 'inn', cam: [[0, -6, 1.5], [0, 0, 1.12]], sound: { music: 0.5, rain: 0.12 }, hit: 'cups', lead: 800 },
      { s: 21, c: 1, scene: 'inn', cam: [[0, 0, 1.12], [0, 14, 1.5]], sound: { music: 0.5, rain: 0.12 }, hit: 'cups', lead: 0 },
      { s: 22, scene: 'office', cue: '', cam: [[3, 20, 1.55], [0, -12, 1.4]], sound: { tick: 0.4, music: 0.6 }, lead: 900 },
      { s: 24, scene: 'office', cue: '', cam: [[0, -12, 1.4], [0, 2, 1.04]], sound: { tick: 0.4, music: 0.8 } },
      { s: 25, scene: 'office', cue: 'fall', cam: [[0, 0, 1.06], [3, 6, 1.14]], sound: { music: 0.4 }, hit: 'fall' },
      { s: 26, scene: 'office', cue: '', cam: [[0, -20, 1.9], [2, 4, 1.15]], sound: { tick: 0.4, music: 0.6 }, lead: 700 },
      { s: 27, scene: 'debt', cue: '', cam: [[-4, 14, 1.5], [0, 0, 1.12]], sound: { music: 0.9, tick: 0.3 }, hit: 'coins', lead: 800 },
      { s: 28, scene: 'debt', cue: 'cut', cam: [[0, 0, 1.12], [0, -3, 1.25]], sound: { music: 0.6 }, hit: 'cut' },
      { s: 29, scene: 'room', cam: [[6, 2, 1.2], [18, 2, 1.7]], sound: { rain: 0.5, tick: 0.7 }, lead: 600 },
      { s: 30, scene: 'clock', cue: '', cam: [[0, 2, 1.02], [0, 0, 1.25]], sound: { rain: 0.3, tick: 1.6 }, lead: 900 },
      { s: 31, c: 1, scene: 'clock', cue: 'late', cam: [[0, 0, 1.25], [0, 2, 1.7]], sound: { rain: 0.2, tick: 1.9, music: 0.4 }, hit: 'heart', lead: 0 },
      { s: 32, scene: 'clock', cue: 'late', cam: [[0, -14, 1.5], [0, -10, 1.7]], sound: { rain: 0.2, tick: 1.6, music: 0.5 } },
      { s: 34, scene: 'clock', cue: 'late ring', cam: [[0, -4, 1.3, -1], [0, -2, 1.45, 1]], sound: { rain: 0.1, tick: 0.5 }, hit: 'bell' },
      { s: 35, scene: 'bed', cue: 'rock', cam: [[0, 2, 1.25], [0, 0, 1.4]], sound: { rain: 0.5, music: 0.5 }, hit: 'creak', lead: 700 },
      { s: 36, scene: 'platform', cue: '', cam: [[-8, 2, 1.3], [-2, 0, 1.1]], sound: { train: 0.5, music: 0.5 }, hit: 'steam', lead: 900 },
      { s: 37, c: 2, scene: 'table', cam: [[-6, 18, 1.6], [6, 18, 1.5]], sound: { rain: 0.5, music: 0.6, tick: 0.5 }, lead: 0 },
      { s: 37, c: 3, scene: 'bed', cue: '', cam: [[0, 2, 1.2], [0, -2, 1.4]], sound: ROOM, lead: 0 },
      { s: 38, scene: 'platform', cue: 'gone', cam: [[-4, 0, 1.15], [4, 0, 1.1]], sound: { train: 0.8, music: 0.5 }, hit: 'steam', lead: 700 },
      { s: 38, c: 2, scene: 'platform', cue: 'gone', cam: [[4, 0, 1.1], [9, 4, 1.5]], sound: { train: 0.2, music: 0.6 }, lead: 0 },
      { s: 39, scene: 'platform', cue: 'gone bow', cam: [[9, 4, 1.5], [9, 8, 1.7]], sound: { music: 0.7 }, hit: 'creak' },
      { s: 40, scene: 'bed', cue: '', cam: [[-8, 2, 1.5], [0, 0, 1.3]], sound: ROOM, lead: 600 },
      { s: 42, scene: 'visit', cam: [[0, -4, 1.5], [0, 0, 1.15]], sound: { music: 0.9, rain: 0.2 }, hit: 'creak', lead: 900 },
      { s: 42, c: 1, scene: 'visit', cam: [[0, 0, 1.15], [-4, 6, 1.35]], sound: { music: 0.9, rain: 0.2 }, lead: 0 },
      { s: 42, c: 3, scene: 'visit', cam: [[-4, 6, 1.35], [5, 10, 1.55]], sound: { music: 0.9, rain: 0.2 }, lead: 0 },
      { s: 44, scene: 'bed', cue: '', cam: [[0, 0, 1.1], [0, -4, 1.45]], sound: ROOM, lead: 700 },
      { s: 45, scene: 'bed', cue: 'rock', cam: [[0, -4, 1.45], [0, -2, 1.3]], sound: { rain: 0.4, tick: 0.8, music: 0.4 } },
      { s: 45, c: 2, scene: 'clock', cue: 'seven', cam: [[0, 0, 1.2], [0, 0, 1.4]], sound: { tick: 1.6 }, hit: 'chime', lead: 0 },
      { s: 45, c: 3, scene: 'doors', cue: 'm', cam: [[0, 4, 1.05], [0, 12, 1.3]], sound: { rain: 0.25 }, hit: 'knock', lead: 0 },
      { s: 46, scene: 'doors', cue: 'm', cam: [[0, 12, 1.3], [0, 14, 1.5]], sound: { rain: 0.25, music: 0.5 } },
      { s: 49, scene: 'bed', cue: '', cam: [[-10, 2, 1.6], [-8, 0, 1.85]], sound: { rain: 0.2, music: 0.6 }, hit: 'heart', lead: 600 },
      { s: 49, c: 2, scene: 'bed', cue: 'legs', cam: [[-8, 0, 1.85, -1], [-4, -6, 1.6, 1]], sound: { rain: 0.2, music: 0.8 }, hit: 'squeak', lead: 0 },
      { s: 50, scene: 'doors', cue: 'm', cam: [[0, 12, 1.25], [0, 14, 1.45]], sound: { rain: 0.25, music: 0.5 }, lead: 600 },
      { s: 51, scene: 'doors', cue: 'm away', cam: [[0, 14, 1.45], [0, 9, 1.15]], sound: { rain: 0.3, music: 0.5 }, hit: 'steps' },
      { s: 52, scene: 'doors', cue: '', cam: [[0, 9, 1.15], [0, 5, 1.04]], sound: { rain: 0.3, music: 0.4 } },
      { s: 52, c: 2, scene: 'doors', cue: 'f', cam: [[0, 5, 1.04], [-15, 14, 1.4]], sound: { rain: 0.25 }, hit: 'fist', lead: 0 },
      { s: 53, scene: 'doors', cue: 'f', cam: [[-15, 14, 1.4], [-17, 15, 1.55]], sound: { rain: 0.25, music: 0.4 } },
      { s: 55, scene: 'doors', cue: 'f', cam: [[-17, 15, 1.55], [-18, 16, 1.7]], sound: { rain: 0.25, music: 0.4 }, hit: 'fist' },
      { s: 56, scene: 'doors', cue: 'g', cam: [[6, 9, 1.25], [16, 14, 1.45]], sound: { rain: 0.25, music: 0.8 }, lead: 500 },
      { s: 59, scene: 'bed', cue: '', cam: [[-4, 2, 1.3], [-8, 0, 1.6]], sound: ROOM, lead: 600 },
      { s: 60, scene: 'doors', cue: 'f away', cam: [[-12, 12, 1.35], [-6, 9, 1.2]], sound: { rain: 0.3, music: 0.5 }, hit: 'steps', lead: 600 },
      { s: 60, c: 1, scene: 'doors', cue: 'g', cam: [[10, 11, 1.35], [17, 14, 1.55]], sound: { rain: 0.25, music: 0.8 }, lead: 0 },
      { s: 61, scene: 'doors', cue: '', cam: [[0, 12, 1.3], [0, 4, 1]], sound: { rain: 0.5, music: 1 }, hit: 'lock', lead: 600 }
    ]
  });
})();
