/* Die Verwandlung, chapter I, as a film: sentences 1–16 (about three minutes). Player and format: js/film.js.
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
      (hat === 'bowler' ? path('M-84 366H92C92 380 74 382 60 380H-60C-78 382 -84 376 -84 366ZM-58 368C-62 296 66 296 62 368Z', '#070b0f') : hat === 'lady' ? path('M-120 356C-60 316 90 316 132 352C90 380 -70 384 -120 356ZM-50 340C-40 280 60 280 60 340Z', '#070b0f') + line('M40 300C70 240 110 244 126 268', '#070b0f', 9) : path('M-60 372C-70 312 60 300 66 356L98 372C70 384 -40 384 -60 372Z', '#070b0f')) +
      line('M58 396L74 428L58 436C58 470 44 488 10 488', '#9fb3b8', 2.5, 'opacity=".5"') + '</g>';
  }
  var coach = path('M-200 -200H1800V1100H-200ZM470 130Q440 130 440 160V560Q440 590 470 590H1130Q1160 590 1160 560V160Q1160 130 1130 130Z', '#10181e', 'fill-rule="evenodd"') + line('M470 130Q440 130 440 160V560Q440 590 470 590H1130Q1160 590 1160 560V160Q1160 130 1130 130Z', '#5b4630', 12) + rect(792, 130, 16, 460, '#2b2118') +
    line('M380 84H1220M400 60H1200' + times(26, function (i) { return 'M' + (400 + i * 32) + ' 60L' + (416 + i * 32) + ' 84'; }), '#3c4d56', 3) + rect(560, 20, 130, 44, '#1d120d', 'rx="6"') + rect(880, 12, 170, 52, '#251a14', 'rx="8"') + rect(420, 612, 760, 14, '#2b2118');
  var folk = '<g class="vw-folk a">' + person(560, 1, 'bowler') + person(1050, -1, 'lady', 14) + '</g><g class="vw-folk b">' + person(600, 1, 'lady', 6) + person(1020, -1, 'cap', -16) + '</g><g class="vw-folk c">' + person(540, 1, 'cap', -10) + person(1060, -1, 'bowler', 8) + '</g>';
  var sample = path('M676 700H924V900H676Z', '#1d120d') + path('M684 708H916V900H684Z', '#4e3526') + line('M752 700V676H848V700', '#1d120d', 12) + rect(700, 730, 30, 14, '#b88a3e') + rect(870, 730, 30, 14, '#b88a3e') + rect(758, 760, 84, 44, '#d9ccab') + line('M770 774H830M770 788H812', '#4e3526', 3);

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
    '@media (prefers-reduced-motion:reduce){.vw-leg,.vw-rock,.vw-light,.vw-lamp,.vw-muff,.vw-drip{animation:none!important}}'
  ].join('\n');

  var ROOM = { rain: 0.5, music: 0.75, tick: 0.12 };
  GT.registerFilm('verwandlung', 1, {
    to: 15,   // last sentence (counted from 0)
    css: css,
    /* Places to jump to on the time line: first sentence and name. */
    chapters: [[0, 'Waking up'], [4, 'The room'], [6, 'The lady in furs'], [8, 'Rain'], [10, 'On his right side'], [12, 'The job']],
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
      14: ['und außerdem', 'die Sorgen um', 'das unregelmäßige', 'ein immer wechselnder']
    },
    /* d: depth. 1 moves with the camera, less is further away, more is closer. */
    scenes: {
      bed: [{ d: 0.7, svg: bedWall }, { d: 1.05, svg: bed }, { d: 0.9, weather: 'dust' }, { d: 1.8, svg: bedFront, soft: true }],
      room: [{ d: 0.9, svg: room }, { d: 1.1, svg: roomBed }, { d: 1, weather: 'dust' }],
      table: [{ d: 0.95, svg: gold + tableWall }, { d: 1.15, svg: table }],
      lady: [{ d: 0.95, svg: ladyWall }, { d: 1.15, svg: ladyFront }],
      window: [{ d: 0.4, svg: street }, { d: 0.6, weather: 'rain' }, { d: 1, svg: sash }, { d: 1.3, svg: drapes, soft: true }],
      train: [{ d: 0.2, svg: rect(0, 0, 1600, 900, 'url(#vwS)') }, { d: 0.3, svg: hills, scroll: 34 }, { d: 0.5, svg: poles, scroll: 5 }, { d: 0.6, weather: 'train' }, { d: 1, svg: coach }, { d: 1.15, svg: folk }, { d: 1.4, svg: sample }]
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
      { s: 15, scene: 'room', fx: 'bolt', cam: [[0, 0, 1.25], [0, 0, 1.12]], sound: { rain: 1.2, music: 0.6 }, hit: 'thunder', lead: 700 }
    ]
  });
})();
