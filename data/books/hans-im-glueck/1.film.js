/* Hans im Glück as a film: the complete tale, sentences 1–89. Player and format: js/film.js.
 * All pictures are drawn here in SVG (1600 × 900; keep what matters between x 460 and 1140, a phone shows only the middle).
 * The tale lasts one day: dawn at the master's house, noon on the heath, evening at the well, dusk at his mother's door.
 * Hans always walks to the right. Scenes "way" and "ride" are the road between the deals: the land rolls by, a cue says what he has with him. */
(function () {
  'use strict';
  var seed = 73;
  function R(a, b) { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function times(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
  function rect(x, y, w, h, fill, more) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function path(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' + (more || '') + '/>'; }
  function line(d, stroke, w, more) { return path(d, 'none', 'stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (more || '')); }
  function dot(x, y, r, fill, more) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function oval(x, y, rx, ry, fill, more) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function g(cls, body, more) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' ' + (more || '') + '>' + body + '</g>'; }
  function at(x, y, s, body, turn) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ')' + (turn ? ' rotate(' + turn + ')' : '') + ' scale(' + s + ')">' + body + '</g>'; }
  /** The same, looking to the left. */
  function flip(x, y, s, body) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + -s + ' ' + s + ')">' + body + '</g>'; }
  function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>'; }).join(''); }
  function grad(id, a, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops(a) + '</linearGradient>'; }
  function glow(id, a) { return '<radialGradient id="' + id + '">' + stops(a) + '</radialGradient>'; }
  function pivot(x, y) { return 'style="transform-origin:' + x + 'px ' + y + 'px"'; }

  var DEFS = '<defs>' + grad('hgDawn', [[0, '#5b6f9c'], [0.45, '#d99a92'], [0.75, '#fbd3a0'], [1, '#fdeccb']], 0, 1) + grad('hgMorn', [[0, '#6fb2dc'], [0.6, '#cfe8ea'], [1, '#fdf3d8']], 0, 1) + grad('hgNoon', [[0, '#3f9fd8'], [0.55, '#bfe3ec'], [1, '#fdf0c0']], 0, 1) +
    grad('hgAft', [[0, '#6ea9cf'], [0.5, '#e4dfc6'], [1, '#fbd9a2']], 0, 1) + grad('hgEve', [[0, '#5a6ea3'], [0.4, '#e8a27c'], [0.75, '#fcc873'], [1, '#fff0bd']], 0, 1) + grad('hgDusk', [[0, '#1f2b55'], [0.5, '#6b5687'], [0.85, '#e58f76'], [1, '#f8c48a']], 0, 1) + grad('hgNight', [[0, '#0d1430'], [1, '#33406a']], 0, 1) +
    grad('hgGold', [[0, '#fff3a8'], [0.45, '#f2bd3a'], [1, '#a9651a']], 0.7, 1) + grad('hgHorse', [[0, '#a8683c'], [1, '#6b3b22']], 0.2, 1) + grad('hgCow', [[0, '#c47a45'], [1, '#8a4a2a']], 0.2, 1) + grad('hgPig', [[0, '#f9c3b5'], [1, '#dd8f86']], 0.1, 1) + grad('hgStone', [[0, '#c2c0ba'], [1, '#77777c']], 0.5, 1) + grad('hgRoad', [[0, '#e6cf9f'], [1, '#c29f6c']], 0, 1) +
    glow('hgSun', [[0, '#fffbe2'], [0.18, '#fff3bf', 0.85], [1, '#fff0b0', 0]]) + glow('hgLamp', [[0, '#ffe7a0', 0.95], [0.4, '#ffc860', 0.45], [1, '#ffb040', 0]]) + glow('hgDeep', [[0, '#0a1620'], [0.7, '#15303c'], [1, '#2d5560']]) + '</defs>';

  /* ---------- people ---------- */
  var SKIN = '#f0c09a', INK = '#33221a';
  /** Head, centre 0 0, looking to the right. */
  function head(o) {
    var skin = o.skin || SKIN, hair = o.hair || '#6b4327', m = o.mood || 'glad', s = '';
    if (o.hat !== 'bonnet') s += path('M-27 14C-40 -6 -30 -36 2 -34C26 -34 20 -16 10 -14C-4 -10 -10 0 -12 20C-18 24 -24 22 -27 14Z', hair);
    s += oval(3, 0, 26, 30, skin) + oval(29, 5, 7.5, 6, skin) + oval(-12, 5, 6, 8, skin) + line('M-13 2Q-9 5 -13 9', '#c98a66', 1.6);
    if (o.beard) s += path('M-14 8C-10 20 2 14 10 12C18 10 26 10 30 12C34 30 22 ' + (o.beard > 1 ? 62 : 44) + ' 8 ' + (o.beard > 1 ? 64 : 42) + 'C-8 40 -16 24 -14 8Z', hair);
    s += oval(12, 13, 7, 5, '#e27e66', 'opacity=".45"');
    s += m === 'joy' || m === 'shut' ? line(m === 'joy' ? 'M6 -4Q10 -10 14 -4M19 -4Q23 -10 27 -4' : 'M6 -6Q10 -1 14 -6M19 -6Q23 -1 27 -6', INK, 2.6) : dot(11, -5, 2.9, INK) + dot(23, -5, 2.9, INK) + dot(12, -6, 0.9, '#fff') + dot(24, -6, 0.9, '#fff');
    s += line(m === 'sad' ? 'M4 -12L14 -17M29 -12L20 -17' : m === 'cross' ? 'M5 -17L15 -12M29 -16L20 -12' : m === 'oh' ? 'M5 -17Q10 -22 15 -18M19 -18Q24 -22 29 -17' : 'M5 -14Q10 -18 15 -15M19 -15Q24 -18 28 -14', o.beard ? hair : '#7a5436', 2.8);
    s += m === 'joy' ? path('M9 13Q18 30 27 12Q18 16 9 13Z', '#8c3329') : m === 'oh' ? oval(19, 19, 5, 6.5, '#8c3329') : line(m === 'sad' ? 'M11 21Q18 14 25 20' : m === 'plain' || m === 'cross' || m === 'shut' ? 'M12 18H24' : 'M10 15Q18 24 26 14', '#8c3329', 2.8);
    var h = o.hat;
    if (h === 'cap') s += path('M-29 -8C-34 -44 22 -50 30 -16L46 -8C36 -3 10 -14 -6 -12C-16 -11 -24 -10 -29 -8Z', '#80532f') + line('M-28 -12C-10 -18 12 -20 30 -15', '#5a371d', 3) + dot(0, -40, 4, '#5a371d');
    else if (h === 'straw') s += path('M-20 -18C-20 -54 24 -54 26 -18Z', '#e3bf6a') + oval(2, -18, 50, 9, '#d3a94f') + line('M-20 -22Q2 -14 26 -22', '#9c4a34', 5);
    else if (h === 'feather') s += path('M-22 -16C-24 -52 24 -56 28 -18Z', '#2f4a3b') + path('M-44 -12C-20 -30 30 -32 52 -18C40 -8 -20 -8 -44 -12Z', '#3b5c49') + path('M-16 -30C-34 -60 -60 -66 -76 -58C-60 -50 -40 -34 -16 -24Z', '#e9e2cf') + line('M-16 -28C-34 -46 -54 -56 -72 -58', '#b9ad92', 1.8);
    else if (h === 'top') s += path('M-20 -16L-24 -66H28L26 -16Z', '#3a3040') + oval(3, -16, 42, 7, '#2d2533') + line('M-21 -24H26', '#a6433a', 6);
    else if (h === 'flat') s += path('M-30 -12C-38 -40 30 -48 40 -18C28 -12 -14 -14 -30 -12Z', o.hatc || '#6d6a72') + line('M-28 -12C-6 -18 20 -18 40 -17', '#00000055', 3);
    else if (h === 'bonnet') s += path('M8 -33C-34 -42 -44 -6 -30 22C-24 30 -14 28 -12 22C-14 4 -6 -14 24 -20C24 -28 18 -32 8 -33Z', '#fbf7ec') + line('M-12 22C-14 4 -6 -14 24 -20', '#d5cbb5', 3) + path('M-4 -12C4 -20 14 -22 24 -20C18 -14 8 -12 0 -4Z', '#d8d4cf');
    else s += path('M-24 -4C-34 -40 24 -46 30 -16C20 -22 6 -22 -4 -14C-12 -10 -20 -10 -24 -4Z', hair);
    return s;
  }
  function sleeve(x, y, c, skin, bend, w) {
    var dx = x, dy = y + 88, len = Math.sqrt(dx * dx + dy * dy) || 1, b = bend == null ? 20 : bend;
    return line('M0 -88Q' + n1(dx / 2 - dy / len * b * 1.6) + ' ' + n1((y - 88) / 2 + dx / len * b * 1.6) + ' ' + n1(x) + ' ' + n1(y), c, w || 22) + dot(x + dx / len * 7, y + dy / len * 7, 10.5, skin || SKIN);
  }
  function leg(kx, ky, fx, fy, o, toe) {
    return line('M' + kx + ' ' + ky + 'L' + fx + ' ' + fy, o.socks || '#efe7d4', 15) + line('M0 2L' + kx + ' ' + ky, o.pants || '#6a5440', 28) + at(fx, fy, 1, path('M-10 -4H8C14 2 28 4 30 14H-12Z', o.shoes || '#3e2a20'), toe || 0);
  }
  var HIP = { stand: 140, walk: 140, jump: 150, kneel: 78, sit: 78, ride: 0 };
  /** A person looking to the right, feet at 0 0, about 310 high (riding: seat at 0 0). f, b: front and back hand, measured from the hip. */
  function man(o) {
    var p = o.legs || 'stand', f = o.f || [14, -2], b = o.b || [-6, 0], s, top;
    var A = { stand: [6, 66, 8, 126], walk: [26, 62, 44, 122, -12], jump: [46, 26, 26, 84, 20], kneel: [20, 62, -48, 64, 80], sit: [62, 2, 66, 66], ride: [34, 34, 22, 98] }[p];
    var B = { stand: [-8, 66, -14, 126], walk: [-10, 66, -42, 116, 28], jump: [-34, 40, -82, 62, 60], kneel: [34, 24, 40, 64], sit: [54, 0, 50, 66], ride: [34, 34, 22, 98] }[p];
    function L(a) { return leg(a[0], a[1], a[2], a[3], o, a[4]); }
    top = path('M-24 -100C-36 -60 -34 -14 -32 ' + (o.long || 14) + 'H32C36 -14 38 -60 24 -101C8 -110 -12 -110 -24 -100Z', o.coat || '#a6433a') + (o.vest ? path('M6 -106C22 -106 26 -96 30 -70C33 -40 32 -10 31 10H14C16 -30 14 -70 6 -106Z', o.vest) + line('M21 -78V-76M22 -56V-54M22 -34V-32M22 -12V-10', '#f3d27a', 5) : '') +
      (o.apron ? path('M-6 -74H32C36 -40 36 20 38 62H-10C-12 10 -10 -30 -6 -74Z', o.apron) : '') + (o.belt === 0 ? '' : line('M-32 -2H33', o.belt || '#3e2a20', 7)) + path('M-16 -106C-4 -98 14 -98 24 -104L20 -92C8 -86 -6 -86 -18 -94Z', o.scarf || '#f2ead6');
    s = g(p === 'walk' ? 'hg-lb' : '', L(B)) + g(o.wave ? 'hg-wave' : '', sleeve(b[0], b[1], o.back || o.arm || o.coat || '#a6433a', o.skin, o.bb), o.wave ? pivot(0, -88) : '') + (o.behind || '') + g(p === 'walk' ? 'hg-la' : '', L(A)) + (o.fat ? '<g transform="scale(' + o.fat + ' 1)">' + top + '</g>' : top) +
      at(6, -136, o.head || 1, head(o), o.tilt || 0) + (o.item || '') + (o.noarm ? '' : g('', sleeve(f[0], f[1], o.arm || o.coat || '#a6433a', o.skin, o.fb)));
    return g(p === 'walk' ? 'hg-bob' : 'hg-breath', '<g transform="translate(0 ' + -HIP[p] + ')">' + s + '</g>');
  }
  function mix(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b || {}) o[k] = b[k]; return o; }
  function hans(o) { return man(mix({ coat: '#b5483b', arm: '#f4ecd8', back: '#ddd2b8', pants: '#5d6b48', hair: '#e2ae52', hat: 'cap', scarf: '#3f7f8c' }, o)); }
  function master(o) { return man(mix({ coat: '#4a4468', vest: '#c9a24c', pants: '#3c3648', hair: '#b9b4ae', beard: 1, hat: 'top', fat: 1.35, long: 40, belt: 0 }, o)); }
  function rider(o) { return man(mix({ coat: '#3f6b57', vest: '#e6d6a8', pants: '#e2d3ae', socks: '#4a2f20', hair: '#4a2c1c', hat: 'feather', long: 34, belt: 0 }, o)); }
  function farmer(o) { return man(mix({ coat: '#4f77a0', arm: '#e9e2cf', back: '#cfc6ae', pants: '#7a6248', hair: '#a5532c', beard: 1, hat: 'straw', fat: 1.15 }, o)); }
  function butcher(o) { return man(mix({ coat: '#8c5a6a', arm: '#f0d9cf', back: '#d8bfb4', apron: '#f5efe2', pants: '#4b4550', hair: '#2f211c', hat: 'flat', hatc: '#7d3b3b', fat: 1.3, skin: '#eeb490' }, o)); }
  function lad(o) { return man(mix({ coat: '#c9953b', arm: '#c9953b', back: '#a87a2c', pants: '#46586b', hair: '#7a3f1e', hat: 'flat', hatc: '#3f5f4f', scarf: '#a6433a' }, o)); }
  function grinder(o) { return man(mix({ coat: '#5d5f72', arm: '#e4dcc8', back: '#c7bea7', apron: '#8a5f3c', pants: '#41434f', hair: '#8e8983', beard: 1, hat: 'flat', hatc: '#a6433a' }, o)); }
  function mother(o) {
    return man(mix({ coat: '#6f8f6a', arm: '#6f8f6a', back: '#587455', hat: 'bonnet', hair: '#d8d4cf', belt: 0, scarf: '#fbf7ec', pants: '#7a4a5a', socks: '#7a4a5a' }, o)).replace('<g class="hg-breath" >', '<g class="hg-breath" >' + path('M-30 -140C-50 -80 -56 -40 -60 -8C-30 2 30 2 62 -8C56 -50 46 -90 32 -140Z', '#7a4a5a') + path('M0 -140C-8 -90 -10 -50 -12 -14H44C42 -60 38 -100 30 -140Z', '#f5efe2'));
  }

  /* ---------- animals and things ---------- */
  function paw(x, y, w, c, hoof, cls, len, bend) { return g(cls, line('M' + x + ' ' + y + 'L' + (x + (bend || 0)) + ' ' + (y + len * 0.5), c, w) + line('M' + (x + (bend || 0)) + ' ' + (y + len * 0.5) + 'L' + x + ' ' + (y + len - 8), c, w * 0.62) + path('M' + (x - w * 0.42) + ' ' + (y + len - 12) + 'H' + (x + w * 0.4) + 'L' + (x + w * 0.56) + ' ' + (y + len) + 'H' + (x - w * 0.5) + 'Z', hoof), pivot(x, y)); }
  /** A horse looking to the right, hooves at 0 0; the seat is at -6 -198. */
  function horse(run, more) {
    var a = run ? 'hg-ta' : '', b = run ? 'hg-tb' : '', dark = '#3f2216';
    return g(run ? 'hg-trot' : 'hg-breath', paw(-84, -130, 34, '#5e331d', '#2b1a12', b, 130, -8) + paw(92, -130, 30, '#5e331d', '#2b1a12', a, 130, 4) + g('hg-tail', path('M-126 -190C-176 -184 -186 -120 -172 -56C-156 -78 -142 -120 -116 -156Z', dark), pivot(-124, -186)) +
      path('M-120 -198C-60 -214 30 -208 84 -214C104 -240 122 -284 148 -310C164 -322 184 -314 194 -300L240 -252C246 -240 236 -226 222 -229L184 -244C170 -218 150 -170 116 -128C60 -102 -60 -98 -112 -112C-150 -128 -150 -186 -120 -198Z', 'url(#hgHorse)') +
      paw(-106, -138, 40, '#84492a', '#2b1a12', a, 138, -10) + paw(74, -134, 32, '#84492a', '#2b1a12', b, 134, 5) + path('M152 -310L154 -342L172 -312Z', '#84492a') + path('M150 -318C110 -296 92 -240 66 -206C84 -206 96 -204 104 -214C112 -250 134 -290 160 -306Z', dark) + path('M158 -318C176 -322 184 -304 180 -288C172 -296 164 -302 152 -306Z', dark) +
      dot(186, -284, 4.5, '#1c100a') + dot(187.500, -285.500, 1.4, '#fff') + dot(232, -242, 3, '#3a1f14') + line('M222 -229C214 -234 206 -236 198 -238', '#3a1f14', 2.5) + line('M172 -306L164 -254M206 -288L192 -246M164 -272L200 -262', '#2b1a12', 4) +
      path('M-46 -210C-20 -198 10 -198 36 -212L44 -168C10 -156 -26 -156 -50 -168Z', '#7d2f2a') + line('M-50 -168C-26 -156 10 -156 44 -168', '#e3bf6a', 4) + line('M-2 -160V-112', '#2b1a12', 5) + (more || ''));
  }
  var REINS = line('M196 -250C150 -214 90 -226 44 -250', '#2b1a12', 4);
  /** A cow looking to the right, hooves at 0 0. */
  function cow(walk, mood) {
    var a = walk ? 'hg-wa' : '', b = walk ? 'hg-wb' : '';
    return g('hg-breath', paw(-88, -84, 32, '#7a4227', '#2b1a12', b, 84, -3) + paw(96, -84, 30, '#7a4227', '#2b1a12', a, 84, 2) + g('hg-tail', line('M-138 -170C-166 -150 -158 -100 -164 -70', '#8a4a2a', 7) + oval(-165, -60, 9, 16, '#4a2818'), pivot(-138, -170)) +
      oval(-62, -72, 34, 20, '#f3b6a4') + line('M-76 -58V-48M-52 -56V-46', '#e39a88', 8) +
      path('M-130 -182C-60 -196 60 -186 124 -194C150 -180 146 -112 122 -86C60 -66 -70 -68 -122 -84C-152 -108 -154 -170 -130 -182Z', 'url(#hgCow)') + path('M-70 -188C-20 -192 10 -178 2 -140C-10 -108 -60 -112 -84 -130C-104 -150 -98 -184 -70 -188ZM70 -188C100 -192 118 -180 112 -150C100 -130 66 -140 58 -160C54 -174 58 -184 70 -188ZM-20 -80C0 -96 40 -94 52 -76C30 -70 0 -70 -20 -80Z', '#f7efe0') +
      paw(-112, -92, 36, '#a35c35', '#2b1a12', a, 92, -4) + paw(78, -88, 32, '#a35c35', '#2b1a12', b, 88, 2) +
      path('M104 -190C124 -214 150 -226 176 -220L214 -176C224 -160 214 -142 196 -142L160 -150C144 -140 128 -130 112 -134Z', '#b06a3c') + path('M150 -222C140 -240 144 -262 160 -270C156 -254 162 -240 170 -228ZM178 -224C178 -242 190 -258 206 -258C198 -246 194 -234 190 -216Z', '#efe4c8') + path('M146 -214C128 -226 110 -222 102 -210C118 -200 134 -200 148 -204Z', '#8a4a2a') +
      oval(203, -158, 21, 17, '#f0b9a6') + dot(210, -164, 3, '#7a3f36') + dot(196, -166, 3, '#7a3f36') + line('M192 -149C200 -145 210 -146 216 -150', '#7a3f36', 2.5) + dot(178, -196, 5, '#1c100a') + dot(179.500, -197.500, 1.5, '#fff') + line(mood === 'cross' ? 'M168 -210L186 -203' : 'M170 -207Q178 -211 186 -205', '#5e331d', 4) +
      line('M118 -200C132 -176 136 -152 130 -128', '#5a371d', 7) + path('M120 -128H142L147 -102H115Z', '#d9a944') + dot(131, -100, 5, '#8a5f1f'));
  }
  /** A young pig looking to the right, feet at 0 0. */
  function pig(walk) {
    var a = walk ? 'hg-wa' : '', b = walk ? 'hg-wb' : '';
    return g('hg-breath', paw(-38, -30, 17, '#cf8279', '#6b3a36', b, 30) + paw(40, -30, 17, '#cf8279', '#6b3a36', a, 30) + line('M-74 -62C-92 -74 -96 -54 -84 -54C-74 -54 -82 -78 -100 -72', '#dd8f86', 5) + path('M-74 -60C-70 -100 -20 -104 20 -98C40 -112 78 -108 90 -82L104 -74C110 -66 108 -54 98 -52L84 -48C70 -24 40 -18 0 -18C-50 -18 -78 -28 -74 -60Z', 'url(#hgPig)') +
      paw(-54, -32, 19, '#eaa59a', '#6b3a36', a, 32) + paw(28, -32, 19, '#eaa59a', '#6b3a36', b, 32) + path('M44 -102C40 -124 54 -130 66 -122C72 -112 68 -98 60 -92Z', '#dd8f86') + oval(100, -63, 9, 12, '#f0a79c') + dot(99, -67, 2, '#7a3f36') + dot(102, -59, 2, '#7a3f36') + dot(78, -82, 3.6, '#1c100a') + dot(79, -83, 1.1, '#fff') + line('M76 -56Q86 -50 92 -55', '#a8584e', 2.6) + oval(-26, -76, 20, 11, '#fff', 'opacity=".25"'));
  }
  /** A goose looking to the right; legs: standing, else ready to be carried (the middle of the body is at 0 -50). */
  function goose(legs) {
    return (legs ? line('M-6 -22V-4L8 0M10 -22V-4L24 0', '#e08a2e', 5) : '') + g('hg-neck', line('M38 -62C58 -80 46 -112 56 -132', '#fdfbf4', 19) + oval(62, -138, 16, 13, '#fdfbf4') + path('M74 -144L98 -134L74 -128Z', '#ef9a35') + dot(66, -141, 2.8, '#1c100a'), pivot(38, -62)) +
      path('M-84 -74C-60 -72 -40 -92 0 -90C40 -88 56 -66 46 -44C36 -20 -20 -14 -48 -32C-60 -42 -70 -56 -84 -74Z', '#fdfbf4') + path('M-64 -66C-36 -74 0 -74 16 -62C6 -42 -30 -36 -50 -48Z', '#e4e2dc') + line('M-50 -58C-30 -60 -10 -60 4 -56M-44 -50C-28 -50 -14 -50 -4 -48', '#c6c5c2', 3);
  }
  function gold(r) { return at(0, 0, r / 40, path('M-34 12L-38 -12L-16 -34L10 -38L34 -22L40 4L24 30L-8 36Z', 'url(#hgGold)') + path('M-16 -34L-4 -10L-34 12L-38 -12ZM-4 -10L34 -22L10 -38L-16 -34Z', '#fff6c2', 'opacity=".55"') + path('M-4 -10L-8 36L24 30L40 4L34 -22Z', '#8a4f12', 'opacity=".22"')); }
  function sparkle(x, y, s) { return g('hg-spark', at(x, y, s, path('M0 -20C2 -4 4 -2 20 0C4 2 2 4 0 20C-2 4 -4 2 -20 0C-4 -2 -2 -4 0 -20Z', '#fffbe2')), pivot(x, y)); }
  function bundle() { return path('M-34 6C-44 -22 -20 -44 2 -42C30 -42 46 -20 36 8C26 32 -24 32 -34 6Z', '#c9503f') + times(9, function (i) { return dot(-22 + (i % 3) * 22 + (i > 2 && i < 6 ? 8 : 0), -24 + Math.floor(i / 3) * 18, 3, '#fbe8d0'); }) + path('M-6 -40C-24 -62 -34 -54 -28 -44ZM4 -40C12 -66 30 -62 26 -46Z', '#e2705c') + path('M10 -38C22 -34 34 -24 36 -8C26 -14 16 -24 10 -38Z', 'url(#hgGold)'); }
  function whet() { return path('M-40 -10L30 -22L44 -10L42 12L-26 24L-42 12Z', 'url(#hgStone)') + path('M-40 -10L30 -22L44 -10L-26 2Z', '#d9d7d0') + line('M-30 6L-20 22M20 -4L26 12', '#66666b', 2.5); }
  function rock() { return path('M-44 22C-54 -6 -34 -34 -6 -36C26 -40 50 -18 46 10C44 26 30 30 0 30C-24 32 -40 30 -44 22Z', 'url(#hgStone)') + path('M-34 -10C-26 -28 -6 -32 12 -30C2 -18 -18 -10 -34 -10Z', '#dcdad4', 'opacity=".8"') + line('M10 -8L22 6L18 20', '#66666b', 2.5); }
  function strap(d) { return line(d, '#8a6a44', 5); }

  /* ---------- the land ---------- */
  /** A hill line; with whole waves (k) it can roll by without an end. */
  function hill(y, a, k, ph, fill, bottom) {
    var d = '', x, t = Math.PI * 2 / 1600;
    for (x = -160; x <= 1760; x += 40) d += (d ? 'L' : 'M') + x + ' ' + n1(y + Math.sin(x * t * k + ph) * a + Math.sin(x * t * (k + 2) + ph * 2) * a * 0.35);
    return path(d + 'V' + (bottom || 960) + 'H-160Z', fill);
  }
  /** The same, cut to one tile of the rolling landscape. */
  function tile(y, a, k, ph, fill) { return hill(y, a, k, ph, fill).replace(/M-160 [^L]+L-120 [^L]+L-80 [^L]+L-40 [^L]+L/, 'M').replace(/L1640 [^V]*V960H-160Z/, 'L1601 ' + n1(y + Math.sin(ph) * a + Math.sin(ph * 2) * a * 0.35) + 'V960H0Z'); }
  function tree(x, y, s, c, c2) {
    return at(x, y, s, path('M-9 0C-5 -40 -6 -80 -4 -120H6C6 -80 8 -40 13 0Z', '#6b4a33') + line('M0 -90L-26 -124M2 -80L28 -116', '#6b4a33', 6) + g('hg-sway', [[0, -190, 46], [-40, -158, 38], [40, -160, 40], [-20, -130, 32], [24, -128, 32], [0, -154, 44]].map(function (b) { return dot(b[0], b[1], b[2], c); }).join('') + [[-14, -204, 20], [-48, -170, 16], [30, -178, 18], [-4, -160, 18]].map(function (b) { return dot(b[0], b[1], b[2], c2, 'opacity=".6"'); }).join(''), pivot(0, -60)));
  }
  function poplar(x, y, s, c) { return at(x, y, s, rect(-4, -40, 8, 40, '#6b4a33') + path('M0 -210C30 -160 30 -70 0 -24C-30 -70 -30 -160 0 -210Z', c)); }
  function tufts(n, x0, x1, y0, y1, c, big) { return times(n, function () { var x = R(x0, x1), y = R(y0, y1), h = R(12, 26) * (big || 1); return line('M' + n1(x) + ' ' + n1(y) + 'q-3 ' + n1(-h * 0.6) + ' -9 ' + n1(-h) + 'M' + n1(x) + ' ' + n1(y) + 'v' + n1(-h * 1.2) + 'M' + n1(x) + ' ' + n1(y) + 'q3 ' + n1(-h * 0.6) + ' 10 ' + n1(-h * 0.9), c, 2.6 * (big || 1)); }); }
  var PETALS = ['#e2574c', '#f5f1e6', '#f2c14e', '#7f9fd8'];
  function flowers(n, x0, x1, y0, y1, s) { return times(n, function (i) { var x = R(x0, x1), y = R(y0, y1), c = PETALS[i % 4]; return line('M' + n1(x) + ' ' + n1(y) + 'v' + n1(-16 * s), '#5d7c3d', 2.4) + dot(x, y - 18 * s, 5.5 * s, c) + dot(x, y - 18 * s, 2 * s, i % 4 === 1 ? '#f2c14e' : '#4a2a20'); }); }
  function wheat(x0, x1, y, h, c) { return times(Math.round((x1 - x0) / 13), function (i) { var x = x0 + i * 13 + R(-3, 3), k = R(0.85, 1.1) * h; return line('M' + n1(x) + ' ' + y + 'q2 ' + n1(-k * 0.6) + ' ' + n1(R(-4, 8)) + ' ' + n1(-k), c, 3) + oval(x + 3, y - k, 3.6, 10, '#edc766'); }); }
  function cloud(x, y, s, o) { return g('hg-cloud', at(x, y, s, path('M-90 20C-110 -6 -70 -30 -48 -20C-36 -56 20 -58 32 -26C60 -40 96 -16 84 20Z', '#ffffff', 'opacity="' + (o || 0.85) + '"'))); }
  function sun(x, y, r) { return dot(x, y, r, 'url(#hgSun)'); }
  function sky(id) { return rect(-200, -200, 2000, 1300, 'url(#' + id + ')'); }
  function church(x, y, s, c, roof) { return at(x, y, s, rect(-14, -70, 28, 70, c) + path('M-18 -70L0 -130L18 -70Z', roof) + rect(10, -40, 54, 40, c) + path('M8 -40L18 -62H58L68 -40Z', roof) + [[-60, 30], [84, 34], [128, 26], [-104, 26]].map(function (h) { return rect(h[0], -h[1] + 4, 36, h[1] - 4, c) + path('M' + (h[0] - 5) + ' ' + (-h[1] + 6) + 'L' + (h[0] + 18) + ' ' + (-h[1] - 16) + 'L' + (h[0] + 41) + ' ' + (-h[1] + 6) + 'Z', roof); }).join('')); }
  function fence(x0, x1, y, c) { return line('M' + x0 + ' ' + (y - 44) + 'H' + x1 + 'M' + x0 + ' ' + (y - 20) + 'H' + x1, c, 8) + times(Math.floor((x1 - x0) / 62) + 1, function (i) { return rect(x0 + i * 62 - 6, y - 68, 12, 72, c, 'rx="4"'); }); }
  function shade(x, y, rx) { return oval(x, y, rx, 11, '#3a2a18', 'opacity=".22"'); }
  /** A half-timbered house, the door step at 0 0. */
  function house(x, y, s, o) {
    o = o || {};
    var w = o.w || 300, wall = o.wall || '#f3e6cb', beam = '#6a4630', roof = o.roof || '#a8523a', b = '';
    b += path('M' + (-w / 2 - 34) + ' -210L' + (-w / 2 + 40) + ' -370H' + (w / 2 - 40) + 'L' + (w / 2 + 34) + ' -210Z', roof) + times(5, function (i) { return line('M' + n1(-w / 2 - 22 + i * 15) + ' ' + (-236 - i * 28) + 'H' + n1(w / 2 + 22 - i * 15), '#00000022', 4); }) + rect(w / 4, -410, 32, 74, '#9a6a55') + rect(w / 4 - 4, -416, 40, 12, '#7d5344');
    b += rect(-w / 2, -212, w, 212, wall) + line('M' + -w / 2 + ' -208H' + w / 2 + 'M' + -w / 2 + ' -108H' + w / 2 + 'M' + (-w / 2 + 5) + ' -208V0M' + (w / 2 - 5) + ' -208V0M-52 -208V0M52 -208V0M' + (-w / 2 + 6) + ' -108L-56 -206M' + (w / 2 - 6) + ' -108L56 -206', beam, 10);
    b += rect(-34, -128, 68, 128, '#7a4a2e') + line('M-12 -124V-2M12 -124V-2', '#5a3420', 3) + dot(22, -60, 4, '#e3bf6a') + [-1, 1].map(function (k) { var cx = k * (w / 4 + 26); return rect(cx - 26, -92, 52, 54, o.lit ? '#ffd877' : '#9fc4d0') + line('M' + cx + ' -92V-38M' + (cx - 26) + ' -65H' + (cx + 26), '#fff8e6', 4) + rect(cx - 30, -40, 60, 9, '#6a4630') + times(5, function (i) { return dot(cx - 22 + i * 11, -46, 6, i % 2 ? '#e2574c' : '#f5f1e6'); }); }).join('');
    return at(x, y, s, b);
  }
  function road(y, h, c) { return path('M-200 ' + y + 'C200 ' + (y - 14) + ' 500 ' + (y + 10) + ' 800 ' + y + 'S1400 ' + (y - 10) + ' 1800 ' + y + 'V' + (y + h) + 'C1400 ' + (y + h - 12) + ' 1100 ' + (y + h + 12) + ' 800 ' + (y + h) + 'S200 ' + (y + h + 10) + ' -200 ' + (y + h) + 'Z', c || 'url(#hgRoad)') + times(34, function () { return oval(R(-100, 1700), R(y + 16, y + h - 14), R(4, 11), R(2, 4), '#a98a5c', 'opacity=".6"'); }); }
  var GREENS = { dawn: ['#9a93a8', '#8d9a7c', '#7d9a55', '#678a45'], morn: ['#a7c7c4', '#9cc07c', '#83b255', '#659a43'], noon: ['#b3ccb4', '#d2c67a', '#c2b257', '#a89a48'], aft: ['#b2bfa6', '#b4b768', '#8fab51', '#6f9140'], eve: ['#b58f8a', '#b59a58', '#94914a', '#73793b'], dusk: ['#5a5482', '#57607a', '#465c55', '#36493f'] };
  /** A quiet landscape: [sky, far, near] in the light of an hour. */
  function land(hour, skyId, sunAt) {
    var c = GREENS[hour];
    return [DEFS + sky(skyId) + sun(sunAt[0], sunAt[1], sunAt[2]) + (hour === 'dusk' ? times(40, function () { return dot(R(0, 1600), R(0, 330), R(1, 2.6), '#fff', 'opacity=".8"'); }) : cloud(360, 170, 1.2) + cloud(1180, 120, 0.9) + cloud(1480, 250, 1.1, 0.6)),
      hill(520, 34, 2, 1, c[0]) + hill(570, 26, 3, 2.2, c[1]) + times(7, function (i) { return poplar(120 + i * 42, 566 + (i % 3) * 5, 0.42, c[2]); }) + church(1220, 560, 0.8, hour === 'dusk' ? '#6d6688' : '#f0e4cc', hour === 'dusk' ? '#4a3a58' : '#a8604a'),
      hill(640, 18, 2, 0.4, c[2]) + tufts(40, 0, 1600, 660, 900, c[3]) + flowers(26, 0, 1600, 660, 740, 0.8)];
  }
  function front(c) { return tufts(26, -50, 1650, 905, 960, c, 2.6) + flowers(9, 0, 1600, 915, 960, 2.2); }

  /* ---------- the road between the deals: everything rolls by ---------- */
  function hourSky(cue, id, x, y, r) { return g('hg-' + cue, sky(id) + sun(x, y, r)); }
  var rollSky = DEFS + sky('hgMorn') + sun(1180, 190, 330) + hourSky('noon', 'hgNoon', 800, 70, 480) + hourSky('aft', 'hgAft', 420, 250, 380) + hourSky('eve', 'hgEve', 300, 470, 460);
  var rollFar = tile(500, 36, 2, 1, '#a9c3bb') + tile(560, 24, 3, 2, '#a5bd7c') + church(560, 556, 0.75, '#f0e4cc', '#a8604a') + times(6, function (i) { return poplar(1000 + i * 44, 560 + (i % 2) * 8, 0.44, '#7b9a5a'); }) + cloud(300, 190, 1.1) + cloud(1120, 130, 1.3, 0.75);
  var rollMid = tile(630, 16, 2, 0.5, '#8fae55') + wheat(560, 1010, 690, 76, '#d1a548') + tree(220, 690, 1.05, '#5f8f43', '#8ab85a') + tree(1240, 680, 0.85, '#6b994a', '#97c063') + tree(1380, 694, 1.15, '#5a873f', '#86b257') + flowers(20, 30, 1570, 690, 730, 0.9);
  var rollRoad = rect(0, 716, 1601, 250, '#7da04a') + rect(0, 752, 1601, 92, 'url(#hgRoad)') + times(30, function () { return oval(R(20, 1580), R(764, 836), R(4, 11), R(2, 4), '#a98a5c', 'opacity=".65"'); }) + tufts(46, 20, 1580, 738, 754, '#5f8738') + tufts(40, 20, 1580, 856, 900, '#5f8738', 1.3) + flowers(20, 20, 1580, 862, 900, 1.1) + times(2, function (i) { return at(300 + i * 800, 748, 1, path('M-15 0V-34C-15 -46 15 -46 15 -34V0Z', '#cfcbc0') + line('M-6 -22H6M-6 -14H6', '#8d8a82', 2.5)); });
  var rollFront = tufts(22, 20, 1580, 912, 960, '#4f7631', 2.6) + flowers(8, 30, 1570, 920, 960, 2.3);
  /** A thought above a head; x, y: the head. */
  function thought(cls, x, y, w, h, body) { return g(cls + ' hg-think', dot(x + 8, y - 20, 8, '#fffdf4') + dot(x + 22, y - 44, 13, '#fffdf4') + at(x + 60, y - 76 - h / 2, 1, path('M' + -w / 2 + ' 0C' + (-w / 2 - 26) + ' ' + -h * 0.5 + ' ' + -w * 0.3 + ' ' + -h * 0.72 + ' ' + -w * 0.14 + ' ' + -h * 0.5 + 'C' + -w * 0.04 + ' ' + -h * 0.78 + ' ' + w * 0.26 + ' ' + -h * 0.74 + ' ' + w * 0.28 + ' ' + -h * 0.48 + 'C' + w * 0.56 + ' ' + -h * 0.6 + ' ' + w * 0.62 + ' ' + -h * 0.06 + ' ' + w * 0.5 + ' ' + h * 0.1 + 'C' + w * 0.56 + ' ' + h * 0.5 + ' ' + w * 0.24 + ' ' + h * 0.66 + ' ' + w * 0.1 + ' ' + h * 0.5 + 'C' + -w * 0.06 + ' ' + h * 0.74 + ' ' + -w * 0.36 + ' ' + h * 0.64 + ' ' + -w * 0.36 + ' ' + h * 0.42 + 'C' + -w * 0.6 + ' ' + h * 0.44 + ' ' + -w * 0.6 + ' ' + h * 0.1 + ' ' + -w / 2 + ' 0Z', '#fffdf4') + body)); }
  function bread(x, y, s) { return at(x, y, s, path('M-40 14C-52 -8 -36 -26 0 -26C36 -26 52 -8 40 14C30 20 -30 20 -40 14Z', '#c98a45') + line('M-20 -18L-12 -2M0 -20L8 -4M20 -18L26 -4', '#f0cf9a', 5)); }
  function cheese(x, y, s) { return at(x, y, s, path('M-36 16L30 -22L40 -6V16Z', '#f4ca55') + path('M-36 16L30 -22L40 -6L-36 16Z', '#fbe08a') + dot(6, 6, 5, '#d9a53a') + dot(24, 8, 4, '#d9a53a') + dot(-10, 12, 3, '#d9a53a')); }
  function jug(x, y, s) { return at(x, y, s, path('M-20 26C-30 0 -18 -14 -14 -32H16C18 -14 30 0 20 26Z', '#5f88a8') + line('M20 -18C42 -18 40 12 22 12', '#5f88a8', 7) + oval(1, -32, 15, 5, '#fff') + line('M-20 4H22', '#e9e2cf', 4)); }
  function butter(x, y, s) { return at(x, y, s, path('M-28 12L-28 -6L-8 -16L32 -12V8L12 18Z', '#f7dc77') + path('M-28 -6L-8 -16L32 -12L12 -2Z', '#fdf0b0') + line('M-40 20H42', '#e9e2cf', 6)); }
  function roast(x, y, s) { return at(x, y, s, oval(0, 22, 70, 12, '#e9e6df') + path('M-50 14C-58 -20 -20 -38 14 -32C44 -28 58 -8 50 14Z', '#b8692f') + line('M34 -18L62 -40M28 -4L64 -22', '#d98a45', 13) + dot(64, -42, 7, '#f7efe0') + dot(67, -24, 7, '#f7efe0') + path('M-34 -6C-24 -22 0 -26 14 -22C0 -14 -18 -8 -34 -6Z', '#e6a566') + line('M-20 -46C-26 -56 -14 -62 -20 -72M6 -44C0 -54 12 -60 6 -70', '#cfc8ba', 4)); }
  function pillow(x, y, s) { return at(x, y, s, path('M-54 22C-62 4 -58 -18 -50 -26C-20 -32 20 -32 50 -26C60 -14 60 8 54 22C20 30 -20 30 -54 22Z', '#f6f8fb', 'stroke="#c3cad6" stroke-width="3"') + line('M-6 -10C6 -18 22 -14 26 -6C14 -4 2 -4 -6 -10', '#9aa6b8', 3)); }
  function slice(x, y, s) { return at(x, y, s, path('M-34 20C-42 -14 -28 -28 0 -28C28 -28 42 -14 34 20Z', '#9a6234') + path('M-26 12C-32 -10 -22 -19 0 -19C22 -19 32 -10 26 12Z', '#fdf3d2')); }
  var SIT = -198 * 1.25;
  var walkers = [
    ['bundle', shade(800, 826, 84) + at(800, 826, 1.25, hans({ legs: 'walk', f: [34, -14], b: [-34, -92], bb: -26, behind: at(-38, -122, 1, bundle()) }))],
    ['riding', shade(800, 832, 190) + g('hg-trot2', at(790, 832, 1.25, horse(true)) + at(784, 832 + SIT, 1.25, hans({ legs: 'ride', mood: 'joy', f: [44, -52], b: [40, -50] })) + at(790, 832, 1.25, REINS))],
    ['cow', shade(930, 826, 190) + shade(590, 830, 76) + at(930, 826, 1.25, cow(true)) + at(590, 830, 1.25, hans({ legs: 'walk', mood: 'joy', f: [58, -40], b: [-8, -6], item: line('M48 -24L132 -96', '#8a6a44', 6) }))],
    ['pig', shade(1010, 832, 110) + shade(690, 828, 76) + at(1010, 832, 1.25, pig(true)) + line('M778 614C850 690 900 730 972 742', '#d8bd85', 6) + at(690, 828, 1.25, hans({ legs: 'walk', mood: 'joy', f: [60, -32], b: [-10, -4] }))],
    ['goose', shade(800, 826, 84) + at(800, 826, 1.25, hans({ legs: 'walk', mood: 'joy', f: [34, -34], fb: 38, b: [-16, -4], item: at(14, 6, 0.95, goose()) }))],
    ['stones', shade(800, 826, 84) + at(800, 826, 1.25, hans({ legs: 'walk', f: [24, -28], fb: 34, b: [20, -98], bb: 34, behind: at(-22, -114, 0.9, rock()), item: at(26, -36, 0.9, whet()) }))],
    ['tired', shade(800, 826, 84) + at(800, 826, 1.25, '<g transform="rotate(9)">' + hans({ mood: 'sad', tilt: 12, f: [24, -22], fb: 34, b: [16, -94], bb: 34, behind: at(-26, -104, 0.9, rock()), item: at(26, -30, 0.9, whet()) }) + '</g>') + g('hg-sweat', line('M868 420V434M884 440V452M852 446V458', '#8fd0ee', 6))]
  ].map(function (w) { return g('hg-w-' + w[0], w[1]); }).join('') +
    thought('hg-butter', 660, 440, 420, 190, bread(-120, 4, 1.15) + butter(-22, 10, 1) + cheese(70, 4, 1.1) + jug(150, -2, 1)) +
    thought('hg-roast', 850, 440, 360, 190, roast(-86, 2, 1) + slice(18, 0, 1.05) + pillow(114, 2, 0.95)) +
    thought('hg-wish', 740, 440, 330, 180, at(-100, 6, 1, gold(40)) + line('M-44 0H-22M-32 -9L-22 0L-32 9', '#8a6a44', 5) + at(22, 46, 0.24, horse()) + line('M70 0H92M82 -9L92 0L82 9', '#8a6a44', 5) + at(128, 34, 0.24, cow()));

  /* ---------- dawn: the master pays ---------- */
  var D = land('dawn', 'hgDawn', [420, 430, 420]);
  var yardHouse = house(1120, 770, 1.55, { w: 380, wall: '#ecd9bd', roof: '#8a4a42' });
  var yardFront = path('M-200 770C300 752 700 756 1000 768S1500 760 1800 772V960H-200Z', '#b89a70') + times(40, function () { return oval(R(0, 1600), R(786, 890), R(5, 16), R(2, 5), '#9c8058', 'opacity=".6"'); }) + at(300, 790, 1, rect(-60, -70, 120, 74, '#8a6240') + line('M-60 -48H60M-60 -20H60', '#5a3a24', 7) + oval(0, -70, 60, 13, '#4f7f95')) + tufts(20, 0, 1600, 768, 780, '#7d9a55');
  var yardFolk = shade(620, 836, 84) + shade(960, 836, 104) +
    g('hg-c-asks', at(620, 836, 1.25, hans({ hat: 'none', f: [40, -40], b: [34, -36], item: at(50, -34, 0.9, at(0, 0, 1, path('M-29 -8C-34 -44 22 -50 30 -16L46 -8C36 -3 10 -14 -6 -12C-16 -11 -24 -10 -29 -8Z', '#80532f'))) })) + flip(960, 836, 1.25, master({ mood: 'plain', f: [18, -20], fb: 32, b: [-20, -8] }))) +
    g('hg-c-pays', at(620, 836, 1.25, hans({ mood: 'joy', f: [72, -50], b: [66, -44] })) + flip(960, 836, 1.25, master({ f: [92, -52], b: [84, -44] })) + at(788, 604, 1.3, gold(40)) + sparkle(752, 560, 1.2) + sparkle(836, 584, 0.8)) +
    g('hg-c-wraps', at(620, 836, 1.25, hans({ f: [56, -44], b: [30, -40], item: at(48, -52, 1.1, bundle()) })) + flip(990, 836, 1.25, master({ f: [18, -20], fb: 32, b: [-52, -126], wave: true })));

  /* ---------- morning: the rider ---------- */
  var M = land('morn', 'hgMorn', [1250, 180, 330]);
  var hansBundle = { f: [20, -6], b: [-34, -92], bb: -26, behind: at(-38, -122, 1, bundle()) };
  var mRoad = road(752, 110);
  var meet = g('hg-c-passes', shade(560, 826, 80) + at(560, 826, 1.2, hans(mix(hansBundle, { mood: 'oh', tilt: -6 }))) + g('hg-crossing', shade(960, 838, 190) + flip(960, 838, 1.25, horse(true)) + flip(966, 838 + SIT, 1.25, rider({ legs: 'ride', f: [44, -52], b: [40, -50] })) + flip(960, 838, 1.25, REINS))) +
    g('hg-c-talks', shade(540, 826, 80) + at(540, 826, 1.2, hans(mix(hansBundle, { mood: 'sad', tilt: 8 }))) + shade(980, 838, 190) + flip(980, 838, 1.25, horse()) + flip(986, 838 + SIT, 1.25, rider({ legs: 'ride', tilt: 10, f: [72, -70], b: [40, -50] })) + flip(980, 838, 1.25, REINS)) +
    g('hg-c-swaps', shade(760, 838, 190) + at(760, 838, 1.25, horse()) + at(754, 838 + SIT, 1.25, hans({ legs: 'ride', mood: 'joy', f: [44, -52], b: [40, -50] })) + at(760, 838, 1.25, REINS) + shade(1180, 830, 84) + flip(1180, 830, 1.2, rider({ mood: 'joy', f: [62, -96], b: [30, -30], item: at(28, -34, 1, bundle()) })));

  /* ---------- the ditch ---------- */
  var ditch = '<g transform="translate(0 -56)">' + path('M-200 842C200 824 420 830 620 838C820 846 1100 836 1800 846V960H-200Z', '#5f8a3f') + path('M300 846C420 832 760 834 900 848C960 880 900 960 800 970H380C290 950 250 880 300 846Z', '#4a3a28') + path('M330 880C460 866 740 868 870 882C880 920 840 960 780 970H400C340 950 320 910 330 880Z', '#6f8f9a') + line('M420 900H520M620 916H760M500 934H600', '#a9c6cc', 4) + tufts(34, 260, 940, 846, 862, '#3f6a2c', 1.3) + '</g>';
  var fallen = g('hg-c-thrown', shade(1010, 800, 150) + at(1130, 806, 1.1, horse(true)) + g('hg-tumble', at(560, 745, 1.2, '<g transform="rotate(-118)">' + hans({ legs: 'jump', mood: 'oh', hat: 'none', f: [60, -120], b: [-50, -120] }) + '</g>')) + g('hg-hat', at(760, 520, 1.1, path('M-29 -8C-34 -44 22 -50 30 -16L46 -8C36 -3 10 -14 -6 -12C-16 -11 -24 -10 -29 -8Z', '#80532f'), 24))) +
    g('hg-c-caught', shade(1160, 800, 170) + flip(1180, 806, 1.05, horse()) + shade(900, 806, 80) + at(900, 806, 1.15, farmer({ mood: 'cross', f: [76, -108], b: [-34, -40] })) + shade(620, 790, 150) + at(620, 790, 0.95, cow()) + line('M788 620C810 640 840 660 862 700', '#d8bd85', 5) + at(470, 838, 1.15, hans({ legs: 'kneel', mood: 'sad', hat: 'none', f: [44, -14], b: [-20, -150], bb: 30 }))) +
    g('hg-c-grumbles', shade(1230, 790, 150) + flip(1270, 792, 1, horse()) + shade(1010, 792, 90) + flip(1010, 792, 1.15, farmer({ mood: 'plain', f: [26, -12], b: [-78, -104] })) + shade(520, 788, 84) + at(520, 788, 1.2, hans({ mood: 'cross', f: [70, -74], b: [-26, -22], bb: 30 })) + shade(770, 786, 150) + at(790, 786, 0.95, cow())) +
    g('hg-c-deal', g('hg-off', shade(1180, 806, 170) + at(1180, 806, 1.05, horse(true)) + at(1174, 806 - 198 * 1.05, 1.05, farmer({ legs: 'ride', mood: 'joy', f: [44, -52], b: [-40, -130], wave: true })) + at(1180, 806, 1.05, REINS)) + shade(820, 788, 170) + at(820, 788, 1.1, cow()) + shade(560, 788, 80) + at(560, 788, 1.2, hans({ mood: 'joy', f: [78, -84], b: [-40, -128] })));

  /* ---------- the inn ---------- */
  var inn = house(1060, 760, 1.6, { w: 380, wall: '#f6ead0', roof: '#b0563a' }) + line('M760 470H856', '#3a2a20', 8) + g('hg-sign', at(808, 478, 1, line('M-30 0V16M30 0V16', '#3a2a20', 4) + rect(-46, 16, 92, 74, '#3f6b57', 'rx="8"') + path('M-18 34H14V74H-18Z', '#f2c14e') + line('M14 44C30 44 30 64 14 64', '#f2c14e', 6) + path('M-22 36C-22 24 20 24 18 36Z', '#fffdf4')), pivot(808, 478));
  var innFront = road(770, 200, '#d9be8c') + shade(1290, 800, 150) + flip(1290, 800, 0.95, cow()) + shade(760, 842, 220) + rect(560, 690, 400, 20, '#8a5f3c', 'rx="6"') + line('M600 710L586 836M920 710L934 836', '#6b4630', 15) + rect(420, 758, 150, 15, '#8a5f3c', 'rx="6"') + line('M440 772V838M550 772V838', '#6b4630', 13) +
    at(500, 838, 1.2, hans({ legs: 'sit', mood: 'joy', f: [74, -76], b: [60, -40], item: at(84, -92, 0.62, bread(0, 0, 1)) })) + at(720, 676, 0.9, bread(0, 0, 1)) + cheese(830, 674, 0.9) + g('hg-beer', at(640, 690, 1, rect(-19, -46, 38, 46, '#e9a93a', 'rx="4"') + line('M19 -38C38 -38 38 -10 19 -10', '#cfe2e6', 6) + rect(-19, -24, 38, 0.100, '#fff') + path('M-22 -40C-26 -56 26 -56 22 -40Z', '#fffdf4') + rect(-19, -46, 38, 46, '#ffffff', 'rx="4" opacity=".14"'))) + at(890, 690, 1, path('M-22 0C-26 -10 26 -10 22 0Z', '#c98a45') + dot(-6, -12, 6, '#b5703a') + dot(8, -14, 6, '#b5703a'));

  /* ---------- noon: the heath ---------- */
  var heathBack = DEFS + sky('hgNoon') + g('hg-heat', sun(800, 60, 560)) + sun(800, 96, 130) + dot(800, 96, 44, '#fffdf0');
  var heathMid = hill(540, 20, 2, 1.3, '#c9c48a') + hill(590, 16, 3, 0.2, '#c0a868') + times(60, function () { return oval(R(0, 1600), R(600, 690), R(14, 40), R(5, 12), ['#a06a8c', '#b98aa0', '#9a8f4c'][Math.floor(R(0, 3))], 'opacity=".75"'); });
  var heathGround = hill(690, 10, 2, 2, '#cdb06a') + road(770, 96, '#e7cf98') + tufts(50, 0, 1600, 704, 764, '#a08a3e') + times(40, function () { return oval(R(0, 1600), R(880, 940), R(20, 50), R(8, 16), ['#8f5a7c', '#a87a94', '#8a8040'][Math.floor(R(0, 3))]); }) +
    line('M1080 790C1076 700 1090 620 1082 540M1084 640C1120 600 1140 560 1150 500M1082 600C1050 560 1030 530 1000 500M1118 590C1150 580 1180 560 1200 530M1030 536C1010 530 990 540 970 530M1082 540C1078 500 1090 470 1084 430M1146 520C1160 490 1158 470 1170 450', '#6e5644', 15) + line('M1150 500C1152 480 1146 460 1150 440M1000 500C986 480 980 460 984 440M1200 530C1216 524 1230 510 1240 512M1084 430C1076 416 1078 400 1072 388', '#6e5644', 6) + oval(1154, 436, 7, 4, '#a8a04a') + oval(986, 436, 7, 4, '#a8a04a');
  var CAPTOP = path('M-34 0C-36 26 36 26 34 0Z', '#80532f') + oval(0, 0, 34, 8, '#4a2c18');
  var heathFolk = g('hg-c-thirst', shade(640, 826, 80) + at(640, 826, 1.2, hans({ mood: 'sad', tilt: 10, f: [30, -128], fb: 30, b: [-10, -4] })) + shade(900, 816, 180) + at(900, 816, 1.15, cow()) + g('hg-sweat', line('M706 430V446M722 452V464M690 458V470', '#8fd0ee', 6))) +
    g('hg-c-milks', shade(820, 816, 190) + at(840, 816, 1.15, cow()) + line('M990 640L1078 690', '#d8bd85', 6) + at(770, 808, 0.9, CAPTOP) + at(620, 832, 1.2, hans({ legs: 'kneel', hat: 'none', mood: 'plain', tilt: 12, f: [100, -12], b: [90, -20] }))) +
    g('hg-c-kicks', shade(860, 816, 190) + at(880, 816, 1.15, '<g transform="rotate(4)">' + cow(false, 'cross') + '</g>') + g('hg-kick', line('M754 712L664 690', '#a35c35', 34) + path('M652 676L672 674V708L650 704Z', '#2b1a12'), pivot(754, 712)) + at(560, 850, 1.2, '<g transform="rotate(-74)">' + hans({ hat: 'none', mood: 'shut', f: [40, -120], b: [-40, -118] }) + '</g>') + g('hg-stars', [[330, 640], [390, 600], [460, 610], [300, 700]].map(function (p) { return at(p[0], p[1], 0.9, path('M0 -20L6 -6L20 -6L9 4L13 18L0 10L-13 18L-9 4L-20 -6L-6 -6Z', '#ffd94a')); }).join(''), pivot(390, 660))) +
    g('hg-c-dazed', shade(1170, 814, 150) + at(1210, 814, 0.95, cow()) + shade(560, 840, 110) + at(540, 842, 1.2, hans({ legs: 'sit', hat: 'none', mood: 'shut', tilt: -10, f: [20, -128], fb: 32, b: [-44, -6] })) + g('hg-stars', [[540, 560], [610, 540], [660, 580]].map(function (p) { return at(p[0], p[1], 0.7, path('M0 -20L6 -6L20 -6L9 4L13 18L0 10L-13 18L-9 4L-20 -6L-6 -6Z', '#ffd94a')); }).join(''), pivot(600, 590)));
  /** The barrow, wheel to the left. */
  function barrow(withPig) { return (withPig ? at(-16, -56, 0.95, flip(0, 0, 1, pig())) + line('M-60 -62C-20 -80 20 -80 50 -62', '#d8bd85', 6) : '') + path('M-92 -62H84L62 -22H-70Z', '#9a6a40') + line('M-86 -50H78M-78 -36H70', '#6b4630', 4) + line('M60 -44L176 -84M50 -26L58 -2', '#7a5030', 11) + g('', dot(-96, -26, 27, '#00000000', 'stroke="#5a3a24" stroke-width="8"') + line('M-96 -50V-2M-120 -26H-72', '#5a3a24', 5)); }
  heathFolk += g('hg-c-butcher', shade(760, 830, 130) + at(770, 830, 1.15, barrow(true)) + shade(990, 830, 100) + flip(1000, 830, 1.2, butcher({ mood: 'oh', f: [34, -28], b: [30, -24] })) + at(500, 842, 1.2, hans({ legs: 'sit', hat: 'none', mood: 'sad', f: [20, -128], fb: 32, b: [-44, -6] }))) +
    g('hg-c-drinks', shade(1230, 810, 150) + at(1270, 810, 0.95, cow()) + shade(560, 830, 80) + at(560, 830, 1.2, hans({ hat: 'none', tilt: -14, f: [62, -126], fb: 30, b: [6, -4], item: at(56, -132, 1, '<g transform="rotate(-104)">' + path('M-13 0V-32L-6 -44V-58H6V-44L13 -32V0Z', '#5f7f4a') + '</g>') })) + shade(840, 832, 100) + flip(840, 832, 1.2, butcher({ f: [20, -14], b: [-36, -20], bb: 32 })) + shade(1040, 840, 110) + at(1040, 840, 0.95, barrow(true))) +
    g('hg-c-pigdeal', shade(600, 830, 80) + at(600, 830, 1.2, hans({ mood: 'joy', f: [66, -40], b: [-34, -126] })) + shade(760, 840, 90) + at(780, 842, 1.1, pig()) + line('M686 622C720 680 760 720 800 752', '#d8bd85', 5) + shade(1010, 826, 100) + at(1010, 826, 1.2, butcher({ mood: 'joy', f: [76, -84], b: [-10, -4] })) + shade(1290, 812, 160) + at(1300, 812, 1, cow()));

  /* ---------- afternoon: the boy with the goose ---------- */
  var A = land('aft', 'hgAft', [330, 260, 380]);
  var laneBack = tree(260, 740, 1.5, '#6f9440', '#a3b958') + tree(1400, 746, 1.35, '#688c3c', '#9bb254') + fence(-100, 1700, 752, '#a58560') + road(764, 110);
  var lane = g('hg-c-greets', shade(540, 830, 80) + at(540, 830, 1.2, hans({ mood: 'joy', f: [66, -92], b: [40, -28] })) + shade(700, 838, 90) + at(710, 840, 1, pig()) + line('M590 640C630 700 660 740 740 758', '#d8bd85', 5) + shade(1030, 830, 84) + flip(1030, 830, 1.2, lad({ f: [34, -34], fb: 38, b: [-16, -4], item: at(14, 6, 0.95, goose()) }))) +
    g('hg-c-lifts', shade(560, 830, 80) + at(560, 830, 1.2, hans({ mood: 'oh', f: [92, -76], b: [-28, -20], bb: 30 })) + at(760, 668, 1.15, goose()) + shade(980, 830, 84) + flip(980, 830, 1.2, lad({ mood: 'joy', f: [118, -72], fb: 8, b: [104, -52], bb: 8 })) + shade(440, 846, 80) + flip(400, 850, 0.95, pig())) +
    g('hg-c-warns', shade(960, 834, 90) + flip(960, 834, 1.3, lad({ mood: 'cross', tilt: 6, f: [34, -34], fb: 38, b: [74, -128], bb: 24, item: at(4, 8, 0.95, goose()) })) + shade(600, 834, 84) + at(600, 834, 1.25, hans({ mood: 'oh', f: [26, -30], b: [-8, -2] })) + shade(440, 846, 80) + at(380, 850, 0.95, pig())) +
    g('hg-c-begs', shade(600, 834, 84) + at(600, 834, 1.25, hans({ mood: 'sad', f: [84, -62], b: [76, -52] })) + shade(960, 834, 90) + flip(970, 834, 1.25, lad({ mood: 'plain', f: [30, -26], b: [-10, -2], item: at(8, 6, 0.95, goose()) })) + shade(440, 846, 80) + at(390, 850, 0.95, pig())) +
    g('hg-c-sneaks', g('hg-off', shade(1180, 806, 70) + at(1180, 806, 0.95, lad({ legs: 'walk', mood: 'joy', f: [56, -34], b: [-8, -4] })) + line('M1244 646C1290 690 1320 710 1356 736', '#d8bd85', 4) + at(1390, 812, 0.85, pig(true))) + shade(660, 834, 84) + at(660, 834, 1.25, hans({ f: [34, -34], fb: 38, b: [-44, -126], item: at(14, 6, 0.95, goose()), wave: true })));

  /* ---------- what Hans is afraid of ---------- */
  function guard(x, y, s, lamp) { return at(x, y, s, man({ legs: 'walk', coat: '#54669c', pants: '#414d78', socks: '#6b76a0', shoes: '#151a2c', hat: 'flat', hatc: '#2f3a5c', mood: 'cross', hair: '#2f211c', skin: '#d9a47e', f: [62, -104], b: [16, -40], behind: line('M20 40L-10 -210', '#5a4636', 7) + path('M-18 -206L-10 -240L-2 -206Z', '#aab4c4') })) + g('hg-lantern', dot(x + 76 * s, y - 232 * s, 130 * s, 'url(#hgLamp)') + at(x + 76 * s, y - 226 * s, s, rect(-12, -18, 24, 32, '#ffe08a') + line('M-12 -18H12M-12 14H12M-12 -18V14M12 -18V14M0 -30V-18', '#2a2233', 4)), '') ; }
  var nightBack = DEFS + sky('hgNight') + times(70, function () { return dot(R(0, 1600), R(0, 420), R(1, 2.8), '#fff', 'opacity=".8"'); }) + dot(1180, 170, 130, 'url(#hgSun)', 'opacity=".5"') + dot(1180, 170, 48, '#f7efcf') + dot(1200, 160, 44, '#1b2547') + hill(620, 20, 2, 1, '#1c2745') + church(360, 640, 1.2, '#2c3659', '#1b223d');
  var nightSty = g('hg-n-stall', rect(-100, 700, 1800, 260, '#1e2a33') + at(800, 820, 1.5, path('M-240 -190L0 -300L240 -190V-180H-240Z', '#3a2c3a') + rect(-220, -184, 440, 184, '#4d3b3a') + times(9, function (i) { return line('M' + (-200 + i * 50) + ' -180V0', '#3a2b2c', 4); }) + rect(-70, -130, 140, 130, '#120f18') + g('', path('M70 -130L150 -112V16L70 0Z', '#6b4f42') + line('M76 -96L146 -80M76 -34L146 -16', '#3a2b2c', 6)) + line('M-50 -4C-20 -14 30 -14 56 -4', '#c9a860', 8) + times(5, function (i) { return oval(92 + i * 40, 26 + (i % 2) * 14, 8, 5, '#0f141c'); })) + at(480, 850, 1.2, man({ coat: '#5a4a6a', vest: '#8a7340', hat: 'top', mood: 'cross', beard: 1, hair: '#8d8a88', fat: 1.3, f: [72, -128], fb: 26, b: [-62, -126], bb: 26, belt: 0, long: 34 })));
  var nightMen = g('hg-n-men', rect(-100, 720, 1800, 260, '#18222e') + guard(560, 840, 1.15) + guard(820, 830, 1.15) + guard(1090, 842, 1.15));
  var nightJail = g('hg-n-jail', rect(-200, -200, 2000, 1300, '#1d212c') + times(11, function (r) { return times(13, function (c) { return rect(c * 140 - 120 + (r % 2) * 70, r * 90 - 40, 132, 82, ['#2b303d', '#262b37', '#303643'][(r * 5 + c * 3) % 3], 'rx="8"'); }); }) + path('M640 620V330C640 220 960 220 960 330V620Z', '#0a0c13') + path('M640 620V330C640 220 960 220 960 330V620Z', 'url(#hgLamp)', 'opacity=".2"') + at(790, 900, 1.45, hans({ mood: 'sad', f: [58, -92], b: [-50, -92], fb: 26, bb: 26 })).replace('<g transform', '<g clip-path="url(#hgCell)"><g transform') + '</g><defs><clipPath id="hgCell">' + path('M640 620V330C640 220 960 220 960 330V620Z', '#000') + '</clipPath></defs>' + times(5, function (i) { return line('M' + (684 + i * 58) + ' 244V620', '#5b6373', 15) + line('M' + (681 + i * 58) + ' 250V616', '#8790a2', 4); }) + rect(620, 612, 360, 30, '#3c4352', 'rx="6"'));

  /* ---------- the last village: the grinder ---------- */
  var street = house(300, 748, 1.35, { wall: '#f6e7c8', roof: '#9a4f3e' }) + house(800, 720, 1.1, { wall: '#eed9b4', roof: '#7f5a4a', w: 340 }) + house(1330, 748, 1.35, { wall: '#f9efd8', roof: '#b0563a' });
  var wheelCart = shade(980, 838, 150) + line('M880 720L850 836M1080 720L1110 836M860 740H1180', '#6b4630', 15) + line('M1110 800L1200 800', '#6b4630', 10) + dot(1190, 800, 34, '#00000000', 'stroke="#5a3a24" stroke-width="9"') + line('M1190 768V832M1158 800H1222', '#5a3a24', 5) + g('hg-spin', dot(960, 706, 72, 'url(#hgStone)') + dot(960, 706, 58, '#a9a7a2') + line('M960 650V762M904 706H1016', '#8d8b87', 4) + dot(960, 706, 13, '#4a3a30'), pivot(960, 706)) + line('M960 706L900 820', '#4a3a30', 7) + rect(1030, 640, 58, 44, '#7a5a3c', 'rx="4"') + line('M1032 656C1014 656 1012 650 1004 654', '#9fc4d0', 5);
  var sparks = g('hg-sparks', times(16, function (i) { var a = -2.6 + R(-0.5, 0.5), r = R(30, 110); return line('M' + n1(898 + Math.cos(a) * r * 0.5) + ' ' + n1(668 + Math.sin(a) * r * 0.5) + 'l' + n1(Math.cos(a) * 16) + ' ' + n1(Math.sin(a) * 16), i % 2 ? '#ffd94a' : '#ff9d3a', 3.5); }));
  var gooseArm = { f: [34, -34], fb: 38, b: [-10, -4], item: at(14, 6, 0.95, goose()) };
  var grind = g('hg-c-grinds', at(1130, 838, 1, '') + flip(1110, 836, 1.25, grinder({ mood: 'joy', f: [110, -66], fb: 12, b: [100, -58], bb: 10 })) + wheelCart + line('M890 654L836 640', '#cfd6dc', 9) + line('M890 654L842 664', '#aab2ba', 9) + sparks + g('hg-notes', [[1010, 420], [1060, 380], [950, 372]].map(function (p) { return at(p[0], p[1], 1.2, oval(0, 0, 8, 6, '#4a3a58') + line('M7 -1V-30L20 -24', '#4a3a58', 3.5)); }).join('')) + shade(600, 834, 84) + at(600, 834, 1.25, hans(gooseArm))) +
    g('hg-c-asks2', flip(1110, 836, 1.25, grinder({ f: [60, -66], b: [-10, -4] })) + wheelCart + shade(620, 834, 84) + at(620, 834, 1.25, hans(mix(gooseArm, { mood: 'joy', b: [-10, -4] })))) +
    g('hg-c-rich', wheelCart + flip(1000, 860, 1.5, grinder({ mood: 'joy', f: [66, -70], b: [-16, -6], item: at(74, -92, 0.9, [[0, 0], [-16, -24], [12, -34], [-4, -56]].map(function (p) { return oval(p[0], p[1], 9, 8, 'url(#hgGold)') + sparkle(p[0] + 4, p[1] - 4, 0.4); }).join('')) }))) +
    g('hg-c-offers', wheelCart + shade(960, 850, 90) + flip(960, 850, 1.3, grinder({ f: [92, -58], b: [84, -46] })) + at(826, 604, 1.15, whet()) + shade(600, 842, 84) + at(600, 842, 1.28, hans(mix(gooseArm, { mood: 'oh' })))) +
    g('hg-c-takes', wheelCart + shade(960, 850, 90) + flip(980, 850, 1.3, grinder({ mood: 'joy', f: [36, -36], fb: 38, b: [-14, -4], item: at(14, 6, 0.95, goose()) })) + shade(620, 842, 84) + at(620, 842, 1.28, hans({ mood: 'joy', f: [44, -40], b: [34, -34], item: at(48, -54, 1, whet()) }))) +
    g('hg-c-rock', wheelCart + shade(960, 850, 90) + flip(960, 850, 1.3, grinder({ mood: 'glad', f: [88, -46], b: [78, -36] })) + at(842, 600, 1.15, rock()) + shade(600, 842, 84) + at(600, 842, 1.28, hans({ mood: 'glad', f: [36, -36], b: [-14, -4], item: at(38, -48, 1, whet()) })) + at(1160, 850, 0.9, goose(true)));

  /* ---------- seven years, backwards ---------- */
  function coin(x, cls, body) { return g('hg-coin ' + cls, dot(x, 450, 92, '#6a4630') + dot(x, 450, 84, '#fbe9bf') + dot(x, 450, 84, 'url(#hgSun)', 'opacity=".7"') + body + dot(x, 450, 88, 'none', 'stroke="#d9a944" stroke-width="7"')); }
  var chainBack = DEFS + rect(-200, -200, 2000, 1300, '#3a2a30') + rect(-200, -200, 2000, 1300, 'url(#hgLamp)', 'opacity=".38"') + times(50, function () { return dot(R(0, 1600), R(0, 900), R(1.5, 4), '#f2c14e', 'opacity=".5"'); });
  var chain = line('M300 450H1300', '#d9a944', 7, 'stroke-dasharray="2 18"') + coin(400, 'hg-k1', at(400, 454, 1.25, gold(40)) + sparkle(366, 410, 0.9)) + coin(600, 'hg-k2', at(592, 514, 0.38, horse())) + coin(800, 'hg-k3', at(792, 504, 0.42, cow())) + coin(1000, 'hg-k4', at(992, 494, 0.8, pig())) + coin(1200, 'hg-k5', at(1196, 512, 0.9, goose(true)));

  /* ---------- evening: the well ---------- */
  var E = land('eve', 'hgEve', [360, 470, 470]);
  var wellGround = tree(1330, 742, 1.6, '#8a8a3e', '#c9a94e') + path('M-200 760C300 742 900 752 1800 764V960H-200Z', '#8f8f48') + tufts(50, 0, 1600, 770, 900, '#6b7434', 1.2) + flowers(24, 0, 1600, 770, 900, 1);
  function rim(x0, x1, y, rows) { return times(rows, function (r) { return times(Math.ceil((x1 - x0) / 62) + 1, function (i) { var x = Math.max(x0, x0 + i * 62 - (r % 2) * 31), e = Math.min(x1, x0 + i * 62 - (r % 2) * 31 + 58); return e - x > 6 ? rect(x, y + r * 34, e - x, 30, ['#a39a90', '#b3a99c', '#8f877f', '#aaa196'][(r * 3 + i) % 4], 'rx="7"') : ''; }); }); }
  var wellBack = oval(960, 742, 190, 34, '#8f877f') + oval(960, 746, 164, 25, '#10222b') + oval(960, 752, 120, 14, '#2a5260');
  var wellFront = path('M770 742C776 790 1144 790 1150 742V850C1100 880 820 880 770 850Z', '#8a8178') + rim(772, 1148, 762, 3) + path('M770 742C800 790 1120 790 1150 742L1150 760C1120 806 800 806 770 760Z', '#c2b8aa');
  var onRim = at(850, 758, 1, whet()) + at(930, 760, 1, rock());
  var wellFolk = g('hg-c-creeps', at(600, 850, 1.22, '<g transform="rotate(10)">' + hans({ mood: 'sad', tilt: 12, f: [24, -22], fb: 34, b: [16, -94], bb: 34, behind: at(-26, -104, 0.9, rock()), item: at(26, -30, 0.9, whet()) }) + '</g>')) +
    g('hg-c-lays', onRim + at(640, 856, 1.22, hans({ legs: 'sit', mood: 'glad', f: [110, -30], fb: 10, b: [-36, -4] }))) +
    g('hg-c-drops', g('hg-falls', at(880, 730, 1, whet(), 20) + at(960, 712, 1, rock(), -16)) + at(700, 858, 1.22, '<g transform="rotate(16)">' + hans({ legs: 'kneel', mood: 'oh', f: [104, -40], fb: 8, b: [60, -20] }) + '</g>') + g('hg-splash', line('M900 720C890 670 870 650 850 640M940 712C938 650 944 620 940 590M980 716C994 670 1010 650 1032 640M1010 728C1030 700 1050 690 1070 690M870 730C850 706 830 700 812 700', '#bfe6f2', 9) + dot(842, 622, 7, '#bfe6f2') + dot(1046, 622, 7, '#bfe6f2') + dot(942, 568, 8, '#bfe6f2') + dot(1084, 676, 6, '#bfe6f2')));
  wellFolk += g('hg-c-thanks', dot(640, 560, 330, 'url(#hgSun)', 'opacity=".75"') + at(620, 862, 1.28, hans({ legs: 'kneel', hat: 'none', mood: 'shut', tilt: -16, f: [46, -96], fb: 30, b: [42, -94], bb: 30 })) + at(520, 858, 0.8, CAPTOP) + g('hg-tear', line('M672 606V618', '#9fd6ee', 6))) +
    g('hg-c-leaps', shade(640, 866, 80) + g('hg-hop', at(640, 840, 1.28, hans({ legs: 'jump', hat: 'none', mood: 'joy', f: [66, -150], b: [-56, -146] })) + at(800, 330, 1.1, path('M-29 -8C-34 -44 22 -50 30 -16L46 -8C36 -3 10 -14 -6 -12C-16 -11 -24 -10 -29 -8Z', '#80532f'), 20)));
  var deepBack = DEFS + rect(-200, -200, 2000, 1300, '#4c4540') + times(5, function (r) { return times(24, function (i) { var a = i / 24 * 6.283 + r * 0.13, q = 470 - r * 52; return '<g transform="translate(800 450) rotate(' + n1(a * 57.3) + ') translate(' + q + ' 0)">' + rect(-22, -q * 0.118, 44, q * 0.236, ['#8a8178', '#7a726a', '#968c80', '#6e675f'][(i + r) % 4], 'rx="7" opacity="' + (1 - r * 0.14) + '"') + '</g>'; }); }) + dot(800, 450, 246, 'url(#hgDeep)') + oval(740, 380, 90, 44, '#f6c98a', 'opacity=".14" transform="rotate(-24 740 380)"');
  var deepIn = g('hg-sink', at(740, 470, 1.5, whet(), 24) + at(870, 430, 1.5, rock(), -12), pivot(800, 450)) + g('hg-rings', [70, 120, 175, 225].map(function (r) { return dot(800, 450, r, 'none', 'stroke="#9fd0da" stroke-width="5" opacity=".6"'); }).join(''), pivot(800, 450));

  /* ---------- dusk: home ---------- */
  var H = land('dusk', 'hgDusk', [300, 560, 380]);
  var cottage = tree(1420, 756, 1.5, '#37513f', '#4f6a4c') + house(1060, 764, 1.45, { wall: '#c9ab8c', roof: '#5e3a44', lit: true, w: 320 }) + g('hg-heat', dot(906, 672, 120, 'url(#hgLamp)') + dot(1214, 672, 120, 'url(#hgLamp)') + dot(1060, 690, 170, 'url(#hgLamp)')) + line('M1160 200C1150 170 1180 150 1166 120C1156 100 1176 80 1170 60', '#b9aec2', 12, 'opacity=".4" class="hg-smoke"');
  var homeFront = path('M-200 764C300 750 900 756 1800 768V960H-200Z', '#3b5044') + path('M-200 860C300 820 700 800 1000 772H1120C1000 840 700 900 300 960H-200Z', '#b3937a') + fence(-100, 720, 790, '#6a5248') + tufts(40, 0, 1600, 800, 920, '#2c3f35', 1.3) + flowers(18, 0, 1600, 800, 920, 1.1);
  var homeFolk = g('hg-c-runs', shade(1050, 820, 70) + flip(1050, 820, 1.1, mother({ mood: 'oh', f: [56, -110], b: [50, -60] })) + g('hg-arrive', shade(560, 862, 70) + g('hg-hop', at(560, 850, 1.2, hans({ legs: 'jump', hat: 'none', mood: 'joy', f: [70, -140], b: [-50, -130] }))))) +
    g('hg-c-hugs', dot(860, 660, 300, 'url(#hgLamp)', 'opacity=".6"') + shade(860, 850, 130) + flip(905, 848, 1.2, mother({ mood: 'shut', tilt: 8, f: [70, -76], b: [60, -50] })) + at(812, 850, 1.24, hans({ hat: 'none', mood: 'shut', tilt: 6, f: [66, -66], b: [58, -84] })));

  function when(cue, cls) { return '.' + cls + '{opacity:0;transition:opacity .9s ease}[data-cue~="' + cue + '"] .' + cls + '{opacity:1}'; }
  var css = [
    ['asks', 'pays', 'wraps', 'passes', 'talks', 'swaps', 'thrown', 'caught', 'grumbles', 'deal', 'thirst', 'milks', 'kicks', 'dazed', 'butcher', 'drinks', 'pigdeal', 'greets', 'lifts', 'warns', 'begs', 'sneaks', 'grinds', 'asks2', 'rich', 'offers', 'takes', 'rock', 'creeps', 'lays', 'drops', 'thanks', 'leaps', 'runs', 'hugs'].map(function (c) { return when(c, 'hg-c-' + c); }).join(''),
    ['bundle', 'riding', 'cow', 'pig', 'goose', 'stones', 'tired'].map(function (c) { return when(c, 'hg-w-' + c); }).join(''),
    ['stall', 'men', 'jail'].map(function (c) { return when(c, 'hg-n-' + c); }).join(''),
    ['noon', 'aft', 'eve', 'butter', 'roast', 'wish'].map(function (c) { return when(c, 'hg-' + c); }).join(''),
    '.hg-coin{opacity:.28;transition:opacity .7s ease}' + [1, 2, 3, 4, 5].map(function (k) { return '[data-cue~="k' + k + '"] .hg-k' + k; }).join(',') + '{opacity:1}',
    '.hg-la{animation:hg-la .62s ease-in-out infinite alternate}@keyframes hg-la{from{transform:none}to{transform:rotate(44deg)}}.hg-lb{animation:hg-lb .62s ease-in-out infinite alternate}@keyframes hg-lb{from{transform:none}to{transform:rotate(-44deg)}}',
    '.hg-bob{animation:hg-bob .62s ease-in-out infinite alternate}@keyframes hg-bob{0%,100%{transform:none}50%{transform:translateY(-7px)}}',
    '.hg-breath{animation:hg-breath 2.6s ease-in-out infinite alternate}@keyframes hg-breath{from{transform:none}to{transform:scaleY(1.012)}}',
    '.hg-ta{animation:hg-ta .34s ease-in-out infinite alternate}@keyframes hg-ta{from{transform:rotate(24deg)}to{transform:rotate(-26deg)}}.hg-tb{animation:hg-tb .34s ease-in-out infinite alternate}@keyframes hg-tb{from{transform:rotate(-26deg)}to{transform:rotate(24deg)}}',
    '.hg-wa{animation:hg-wa .8s ease-in-out infinite alternate}@keyframes hg-wa{from{transform:rotate(14deg)}to{transform:rotate(-14deg)}}.hg-wb{animation:hg-wb .8s ease-in-out infinite alternate}@keyframes hg-wb{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}',
    '.hg-trot2{animation:hg-hop .34s ease-in-out infinite alternate}@keyframes hg-hop{from{transform:none}to{transform:translateY(-12px)}}.hg-hop{animation:hg-leap .7s cubic-bezier(.3,0,.5,1) infinite alternate}@keyframes hg-leap{from{transform:none}to{transform:translateY(-46px)}}',
    '.hg-tail{animation:hg-tail 1.5s ease-in-out infinite alternate}@keyframes hg-tail{from{transform:rotate(-5deg)}to{transform:rotate(10deg)}}.hg-neck{animation:hg-neck 1.9s ease-in-out infinite alternate}@keyframes hg-neck{from{transform:rotate(-5deg)}to{transform:rotate(8deg)}}',
    '.hg-wave{animation:hg-wave .5s ease-in-out infinite alternate}@keyframes hg-wave{from{transform:rotate(-9deg)}to{transform:rotate(12deg)}}',
    '.hg-sway{animation:hg-sway 5s ease-in-out infinite alternate}@keyframes hg-sway{from{transform:rotate(-1deg)}to{transform:rotate(1.4deg)}}.hg-sign{animation:hg-sway 2.4s ease-in-out infinite alternate}',
    '.hg-cloud{animation:hg-cloud 60s linear infinite alternate}@keyframes hg-cloud{from{transform:none}to{transform:translateX(120px)}}',
    '.hg-spark{animation:hg-spark 1.5s ease-in-out infinite alternate}@keyframes hg-spark{from{transform:scale(.3) rotate(0)}to{transform:scale(1.15) rotate(30deg)}}',
    '.hg-heat{animation:hg-heat 3s ease-in-out infinite alternate}@keyframes hg-heat{from{opacity:.6}to{opacity:1}}.hg-lantern{animation:hg-heat .9s ease-in-out infinite alternate}',
    '.hg-sweat,.hg-tear{animation:hg-sweat 1.2s ease-in infinite}@keyframes hg-sweat{0%{opacity:0;transform:none}30%{opacity:1}100%{opacity:0;transform:translateY(34px)}}',
    '.hg-stars{animation:hg-stars 2.2s linear infinite}@keyframes hg-stars{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}',
    '.hg-spin{animation:hg-spin 1.5s linear infinite}@keyframes hg-spin{to{transform:rotate(-360deg)}}.hg-sparks{animation:hg-sparks .22s linear infinite alternate}@keyframes hg-sparks{from{opacity:.35;transform:none}to{opacity:1;transform:translate(-9px,-7px)}}.hg-notes{animation:hg-hop .8s ease-in-out infinite alternate}',
    '[data-cue~="passes"] .hg-crossing{animation:hg-crossing 9s linear both}@keyframes hg-crossing{from{transform:translateX(520px)}to{transform:translateX(0)}}',
    '[data-cue~="thrown"] .hg-tumble{animation:hg-tumble 1.3s cubic-bezier(.4,0,.8,.6) both}@keyframes hg-tumble{from{transform:translate(420px,-330px)}to{transform:none}}[data-cue~="thrown"] .hg-hat{animation:hg-hat 1.8s ease-in both}@keyframes hg-hat{from{transform:translate(150px,0)}to{transform:translate(0,250px)}}',
    '[data-cue~="away"] .hg-off{animation:hg-off 6s ease-in .6s both}@keyframes hg-off{from{transform:none}to{transform:translateX(560px)}}',
    '[data-cue~="kicks"] .hg-kick{animation:hg-kick .5s ease-out both}@keyframes hg-kick{from{transform:rotate(-80deg)}to{transform:none}}',
    '[data-cue~="drops"] .hg-falls{animation:hg-falls 1.1s ease-in .5s both}@keyframes hg-falls{from{transform:none}70%{opacity:1}to{transform:translateY(70px);opacity:0}}[data-cue~="drops"] .hg-splash{animation:hg-splash 1.6s ease-out 1.5s both}@keyframes hg-splash{0%{opacity:0;transform:translateY(60px)}25%{opacity:1;transform:none}100%{opacity:0;transform:translateY(24px)}}',
    '.hg-sink{animation:hg-sink 6s ease-in both}@keyframes hg-sink{from{transform:none;opacity:1}to{transform:scale(.25) rotate(40deg);opacity:0}}.hg-rings{animation:hg-rings 3s ease-out infinite}@keyframes hg-rings{from{transform:scale(.35);opacity:.9}to{transform:scale(1.06);opacity:0}}',
    '[data-cue~="runs"] .hg-arrive{animation:hg-arrive 5s ease-out both}@keyframes hg-arrive{from{transform:translateX(-420px)}to{transform:translateX(150px)}}',
    '@media (prefers-reduced-motion:reduce){[class*="hg-"]{animation:none!important}}'
  ].join('\n');

  /** Camera on a point of the picture: what is at x y stands in the middle. */
  function cam(x, y, z) { return [n1((x - 800) * z / 16), n1((y - 450) * z / 9), z]; }
  function S(s, scene, cue, a, b, sound, more) { var o = { s: Math.floor(s), scene: scene, cue: cue, cam: [cam.apply(null, a), cam.apply(null, b)], sound: sound }, c = Math.round((s - Math.floor(s)) * 10), k; if (c) { o.c = c; o.lead = 0; } for (k in more || {}) o[k] = more[k]; return o; }
  var MU = { music: 0.9 }, LOW = { music: 0.5 }, HIGH = { music: 1.1 };
  GT.registerFilm('hans-im-glueck', 1, {
    to: 88,
    css: css,
    poster: 12,
    // Pieces that are not offered for dictation: the reader says another word there (so groß als, angst und bange), or it could not be confirmed.
    skip: '0.1 0.2 1.2 4.0 5.1 6.0 7.1 7.2 7.3 8.0 8.1 9.0 10.2 10.3 12.1 13.2 14.1 16.2 16.3 16.4 17.0 19.1 22.0 22.2 26.1 28.0 29.1 37.0 38.0 46.0 47.0 50.0 51.0 53.0 53.1 53.2 54.0 54.1 57.1 57.2 57.3 57.4 58.0 59.1 60.2 66.0 67.0 68.0 69.0 70.0 73.0 73.2 73.3 75.1 75.2 76.1 77.0 77.1 77.2 77.3 78.1 78.2 79.0 81.1 82.0 82.1 85.1 85.2 86.1 86.5',
    chapters: [[0, 'Seven years’ wages', 1], [3, 'The horse', 11], [13, 'The ditch', 16], [19, 'The cow', 22], [24, 'At the inn'], [26, 'On the heath', 29], [31, 'The butcher', 34], [42, 'The pig'], [43, 'The goose', 46], [50, 'A bad rumour', 53], [56, 'A goose under his arm', 57], [59, 'The grinder'], [64, 'And the gold?', 70], [75, 'Two stones', 78], [81, 'The well', 84], [86, 'The luckiest man', 87]],
    cuts: {
      0: ['„Herr,', 'gebt mir'], 1: ['wie der Dienst', 'und gab ihm'], 2: ['setzte ihn auf'], 3: ['kam ihm ein', 'der frisch'],
      5: ['spart die'], 7: ['„da habe ich', 'es ist zwar', 'auch drückt'], 8: ['Ich gebe dir'], 10: ['gab ihm die', '„Wenn’s nun', 'so musst'],
      12: ['und fing an'], 13: ['und ehe', 'der die Äcker'], 14: ['wenn es nicht', 'der des Weges'], 16: ['„Es ist ein', 'zumal wenn', 'die stößt', 'ich setze mich'],
      17: ['da kann einer', 'und hat obendrein'], 19: ['so will ich'], 20: ['der Bauer'], 22: ['so kann ich', 'hab ich Durst'], 24: ['aß in der', 'sein Mittags', 'und ließ sich'],
      26: ['und Hans befand'], 29: ['und da er', 'so stellte', 'aber wie'], 30: ['so gab ihm', 'dass er zu', 'wo er war'], 31: ['der auf einem'], 35: ['das höchstens'],
      40: ['„Euch zuliebe'], 41: ['übergab ihm', 'und den Strick'], 42: ['begegnete ihm'], 44: ['und wie er'], 46: ['„wie schwer', 'die ist aber'], 48: ['„die hat'],
      53: ['und es wäre', 'das Geringste'], 54: ['„helft mir', 'nehmt mein'], 55: ['„aber ich'], 56: ['der gute Hans', 'mit der Gans'],
      57: ['„habe ich', 'erstlich den', 'hernach', 'das gibt', 'und endlich', 'und darauf'], 59: ['stand da', 'sein Rad', '„Ich schleife'], 60: ['endlich', '„Euch geht’s'],
      73: ['„könnt Ihr’s', 'wenn Ihr', 'so habt'], 75: ['dazu gehört', 'das andere'], 76: ['dafür sollt'], 77: ['„ich werde', 'habe ich Geld', 'was brauche', 'reichte ihm'],
      78: ['der neben', '„da habt', 'auf dem'], 80: ['seine Augen', '„Ich muss', '„alles, was'], 81: ['begann er', 'auch plagte', 'da er allen'], 82: ['und musste', 'dabei'], 83: ['wie gut'],
      84: ['wollte da', 'damit er', 'legte er'], 85: ['da versah', 'und beide'], 86: ['sprang vor', 'und dankte', 'dass er ihm', 'und ihn auf', 'von den schweren', 'die ihm allein'], 88: ['sprang er', 'bis er']
    },
    scenes: {
      yard: [{ d: 0.2, svg: D[0] }, { d: 0.45, svg: D[1] }, { d: 0.75, svg: D[2] + yardHouse }, { d: 0.95, svg: yardFront }, { d: 1, svg: yardFolk }, { d: 1.35, svg: front('#566f3a'), soft: true }],
      way: [{ d: 0.15, svg: rollSky }, { d: 0.3, svg: rollFar, scroll: 120 }, { d: 0.6, svg: rollMid, scroll: 46 }, { d: 0.95, svg: rollRoad, scroll: 17 }, { d: 1, svg: walkers }, { d: 1.35, svg: rollFront, scroll: 11, soft: true }],
      ride: [{ d: 0.15, svg: rollSky }, { d: 0.3, svg: rollFar, scroll: 40 }, { d: 0.6, svg: rollMid, scroll: 13 }, { d: 0.95, svg: rollRoad, scroll: 4.5 }, { d: 1, svg: walkers }, { d: 1.35, svg: rollFront, scroll: 3, soft: true }],
      meet: [{ d: 0.2, svg: M[0] }, { d: 0.45, svg: M[1] }, { d: 0.8, svg: M[2] + tree(200, 740, 1.4, '#5f9645', '#8fc060') }, { d: 0.95, svg: mRoad }, { d: 1, svg: meet }, { d: 1.35, svg: front('#4f7f35'), soft: true }],
      ditch: [{ d: 0.2, svg: M[0] }, { d: 0.45, svg: M[1] }, { d: 0.8, svg: M[2] + wheat(-60, 1660, 740, 80, '#d1a548') }, { d: 0.95, svg: road(740, 90) }, { d: 1, svg: ditch + fallen }, { d: 1.35, svg: front('#3f6a2c'), soft: true }],
      inn: [{ d: 0.2, svg: M[0] }, { d: 0.45, svg: M[1] }, { d: 0.8, svg: M[2] + tree(250, 760, 1.7, '#5f9645', '#8fc060') }, { d: 0.9, svg: inn }, { d: 1, svg: innFront }],
      heath: [{ d: 0.2, svg: heathBack }, { d: 0.5, svg: heathMid }, { d: 0.95, svg: heathGround }, { d: 1, svg: heathFolk }, { d: 1.35, svg: tufts(26, -50, 1650, 905, 960, '#8a7a34', 2.6), soft: true }],
      lane: [{ d: 0.2, svg: A[0] }, { d: 0.45, svg: A[1] }, { d: 0.8, svg: A[2] }, { d: 0.95, svg: laneBack }, { d: 1, svg: lane }, { d: 1.35, svg: front('#5f7a30'), soft: true }],
      fear: [{ d: 0.3, svg: nightBack }, { d: 1, svg: nightSty + nightMen + nightJail }],
      village: [{ d: 0.2, svg: A[0] }, { d: 0.45, svg: A[1] }, { d: 0.8, svg: street }, { d: 0.95, svg: rect(-200, 738, 2000, 240, '#c9ab7c') + times(90, function () { return oval(R(-50, 1650), R(752, 900), R(14, 26), R(6, 10), ['#b89a6c', '#d6ba8c', '#ae9062'][Math.floor(R(0, 3))]); }) }, { d: 1, svg: grind }],
      chain: [{ d: 0.3, svg: chainBack }, { d: 1, svg: chain }],
      well: [{ d: 0.2, svg: E[0] }, { d: 0.45, svg: E[1] }, { d: 0.8, svg: E[2] }, { d: 1, svg: wellGround + wellBack + wellFront + wellFolk }, { d: 1.35, svg: front('#55602a'), soft: true }],
      deep: [{ d: 0.6, svg: deepBack }, { d: 1, svg: deepIn }],
      home: [{ d: 0.2, svg: H[0] }, { d: 0.45, svg: H[1] }, { d: 0.8, svg: H[2] }, { d: 0.95, svg: cottage }, { d: 1, svg: homeFront + homeFolk }, { d: 1.35, svg: front('#223229'), soft: true }]
    },
    shots: [
      S(0, 'yard', 'asks', [800, 450, 1.05], [780, 560, 1.3], MU),
      S(0.1, 'yard', 'asks', [690, 560, 1.5], [660, 540, 1.75], MU),
      S(1, 'yard', 'asks', [900, 540, 1.6], [920, 520, 1.8], MU),
      S(1.2, 'yard', 'pays', [790, 590, 1.9], [800, 570, 1.5], HIGH, { hit: 'coins' }),
      S(2, 'yard', 'wraps', [700, 600, 1.7], [800, 560, 1.25], MU),
      S(2.1, 'way', 'bundle', [800, 560, 1.5], [800, 520, 1.15], MU, { hit: 'steps' }),
      S(3, 'way', 'bundle', [800, 720, 1.9], [800, 620, 1.6], MU),
      S(3.1, 'meet', 'passes', [860, 560, 1.2], [780, 560, 1.3], MU, { hit: 'knock' }),
      S(4, 'meet', 'passes', [600, 520, 1.7], [700, 530, 1.4], MU),
      S(5, 'meet', 'talks', [940, 560, 1.5], [960, 480, 1.7], MU),
      S(6, 'meet', 'talks', [980, 470, 1.9], [900, 510, 1.5], MU),
      S(7, 'meet', 'talks', [560, 560, 1.7], [540, 530, 2], LOW),
      S(8, 'meet', 'talks', [800, 540, 1.15], [800, 560, 1.4], MU),
      S(9, 'meet', 'talks', [560, 530, 1.8], [660, 550, 1.4], MU),
      S(10, 'meet', 'swaps', [900, 560, 1.2], [800, 540, 1.45], HIGH),
      S(10.2, 'meet', 'swaps', [1120, 560, 1.6], [1000, 540, 1.4], MU),
      S(11, 'ride', 'riding', [800, 540, 1.1], [800, 560, 1.4], HIGH),
      S(12, 'ride', 'riding', [800, 440, 1.8], [820, 470, 1.6], HIGH),
      S(13, 'ride', 'riding', [800, 720, 1.7], [820, 640, 1.5], HIGH, { hit: 'legs' }),
      S(13.1, 'ditch', 'thrown', [760, 620, 1.25], [620, 700, 1.45], LOW, { hit: 'fall' }),
      S(14, 'ditch', 'thrown', [1100, 600, 1.5], [1060, 600, 1.3], LOW),
      S(14.1, 'ditch', 'caught', [1000, 620, 1.5], [860, 620, 1.25], MU),
      S(15, 'ditch', 'caught', [520, 740, 1.8], [560, 700, 1.5], MU),
      S(16, 'ditch', 'grumbles', [760, 560, 1.15], [560, 560, 1.6], MU),
      S(16.3, 'ditch', 'grumbles', [1000, 580, 1.4], [1060, 580, 1.55], MU),
      S(17, 'ditch', 'grumbles', [760, 640, 1.6], [800, 620, 1.9], MU),
      S(18, 'ditch', 'grumbles', [540, 560, 1.9], [560, 550, 1.7], MU),
      S(19, 'ditch', 'grumbles', [980, 560, 1.8], [940, 580, 1.5], MU),
      S(20, 'ditch', 'deal', [640, 590, 1.6], [760, 590, 1.3], HIGH),
      S(20.1, 'ditch', 'deal away', [960, 590, 1.3], [900, 570, 1.1], HIGH, { hit: 'knock' }),
      S(21, 'way', 'cow', [800, 560, 1.1], [800, 580, 1.35], MU),
      S(22, 'way', 'cow butter', [740, 430, 1.35], [740, 410, 1.6], MU),
      S(23, 'way', 'cow butter', [620, 480, 1.9], [660, 500, 1.6], HIGH),
      S(24, 'inn', '', [860, 500, 1.05], [800, 560, 1.3], MU, { hit: 'bell' }),
      S(24.1, 'inn', '', [620, 640, 1.7], [660, 640, 1.9], MU),
      S(24.3, 'inn', '', [660, 660, 2.2], [640, 640, 1.9], MU, { hit: 'cups' }),
      S(25, 'way', 'cow noon', [800, 560, 1.15], [840, 600, 1.4], MU),
      S(26, 'heath', 'thirst', [800, 200, 1.4], [800, 420, 1.15], LOW),
      S(26.1, 'heath', 'thirst', [800, 560, 1.15], [780, 580, 1.3], LOW),
      S(27, 'heath', 'thirst', [660, 560, 1.8], [660, 530, 2.1], LOW),
      S(28, 'heath', 'thirst', [800, 580, 1.4], [840, 640, 1.6], LOW),
      S(29, 'heath', 'milks', [920, 600, 1.4], [860, 640, 1.4], MU),
      S(29.2, 'heath', 'milks', [740, 720, 1.7], [740, 740, 2.1], MU),
      S(29.3, 'heath', 'milks', [660, 680, 1.9], [680, 690, 1.7], LOW),
      S(30, 'heath', 'milks', [1000, 620, 2], [980, 620, 1.8], LOW),
      S(30.1, 'heath', 'kicks', [700, 680, 1.6], [620, 700, 1.4], LOW, { hit: 'fist' }),
      S(30.2, 'heath', 'dazed', [620, 680, 1.7], [620, 660, 1.5], LOW),
      S(31, 'heath', 'butcher', [860, 600, 1.2], [860, 620, 1.35], MU, { hit: 'creak' }),
      S(31.1, 'heath', 'butcher', [760, 740, 2], [770, 730, 1.8], MU, { hit: 'squeak' }),
      S(32, 'heath', 'butcher', [960, 540, 1.8], [880, 580, 1.5], MU),
      S(33, 'heath', 'drinks', [760, 560, 1.2], [720, 560, 1.4], MU),
      S(34, 'heath', 'drinks', [620, 520, 1.8], [660, 530, 1.6], MU),
      S(35, 'heath', 'drinks', [1160, 620, 1.5], [1200, 620, 1.7], MU),
      S(36, 'heath', 'drinks', [580, 530, 1.9], [600, 550, 1.7], LOW),
      S(37, 'heath', 'drinks', [1180, 600, 1.6], [1100, 600, 1.4], LOW),
      S(39, 'heath', 'drinks', [1040, 760, 1.9], [1030, 740, 2.2], MU, { hit: 'squeak' }),
      S(40, 'heath', 'drinks', [820, 520, 1.9], [800, 560, 1.5], MU),
      S(41, 'heath', 'pigdeal', [640, 560, 1.6], [760, 600, 1.35], HIGH),
      S(41.1, 'heath', 'pigdeal', [1100, 600, 1.3], [940, 610, 1.15], HIGH),
      S(42, 'way', 'pig wish aft', [800, 460, 1.25], [780, 430, 1.5], MU),
      S(42.1, 'way', 'pig aft', [840, 640, 1.5], [860, 660, 1.3], MU, { hit: 'squeak' }),
      S(43, 'lane', 'greets', [880, 560, 1.15], [960, 580, 1.5], MU),
      S(44, 'lane', 'greets', [600, 560, 1.6], [700, 580, 1.35], MU),
      S(45, 'lane', 'greets', [1010, 600, 1.9], [1000, 580, 1.7], MU),
      S(46, 'lane', 'lifts', [800, 600, 1.5], [780, 600, 1.8], MU),
      S(47, 'lane', 'lifts', [960, 540, 1.9], [900, 560, 1.7], MU),
      S(48, 'lane', 'lifts', [580, 560, 1.7], [640, 600, 1.4], MU),
      S(49, 'lane', 'warns', [940, 540, 1.6], [940, 500, 2], LOW),
      S(50, 'lane', 'warns', [780, 560, 1.3], [820, 550, 1.5], LOW),
      S(51, 'fear', 'stall', [760, 560, 1.1], [740, 620, 1.35], { music: 0.35 }, { hit: 'creak' }),
      S(52, 'lane', 'warns', [620, 540, 1.8], [560, 620, 1.5], LOW),
      S(53, 'fear', 'men', [700, 580, 1.2], [880, 580, 1.4], { music: 0.35 }, { hit: 'steps' }),
      S(53.2, 'fear', 'jail', [800, 440, 1.3], [800, 420, 1.9], { music: 0.3 }, { hit: 'lock' }),
      S(54, 'lane', 'begs', [620, 540, 1.9], [700, 560, 1.5], LOW),
      S(55, 'lane', 'begs', [960, 540, 1.9], [900, 560, 1.6], LOW),
      S(56, 'lane', 'sneaks away', [960, 580, 1.2], [1000, 580, 1.35], MU, { hit: 'squeak' }),
      S(56.1, 'way', 'goose aft', [800, 540, 1.15], [800, 560, 1.45], MU),
      S(57, 'way', 'goose aft', [820, 480, 1.9], [830, 500, 1.7], MU),
      S(57.2, 'way', 'goose roast aft', [880, 400, 1.4], [880, 380, 1.7], MU),
      S(58, 'way', 'goose aft', [810, 470, 1.8], [800, 540, 1.3], HIGH),
      S(59, 'village', 'grinds', [800, 480, 1.05], [860, 560, 1.3], MU),
      S(59.2, 'village', 'grinds', [940, 640, 1.9], [960, 580, 1.6], HIGH, { hit: 'legs' }),
      S(60, 'village', 'grinds', [640, 570, 1.6], [700, 580, 1.4], MU),
      S(61, 'village', 'asks2', [1060, 560, 1.7], [1040, 560, 1.5], MU),
      S(62, 'village', 'rich', [960, 560, 1.4], [950, 500, 1.7], HIGH, { hit: 'coins' }),
      S(63, 'village', 'asks2', [700, 600, 1.7], [660, 600, 2], MU),
      S(64, 'chain', 'k5', [1160, 450, 1.5], [1180, 450, 1.9], LOW),
      S(65, 'chain', 'k5 k4', [1100, 450, 1.9], [1020, 450, 1.9], LOW),
      S(66, 'chain', 'k3 k4 k5', [960, 450, 1.8], [840, 450, 1.9], LOW),
      S(68, 'chain', 'k2 k3 k4 k5', [780, 450, 1.8], [630, 450, 1.9], LOW),
      S(70, 'chain', 'k1 k2 k3 k4 k5', [560, 450, 1.8], [430, 450, 2], MU, { hit: 'coins' }),
      S(72, 'chain', 'k1 k2 k3 k4 k5', [480, 450, 1.7], [800, 450, 1.15], MU, { hit: 'chime' }),
      S(73, 'village', 'asks2', [900, 560, 1.3], [1020, 550, 1.7], MU),
      S(74, 'village', 'asks2', [640, 540, 1.9], [640, 550, 1.7], MU),
      S(75, 'village', 'offers', [900, 560, 1.5], [860, 580, 1.8], MU),
      S(77, 'village', 'offers', [620, 540, 1.8], [640, 550, 1.6], HIGH),
      S(77.4, 'village', 'takes', [800, 580, 1.3], [760, 590, 1.55], HIGH),
      S(78, 'village', 'rock', [900, 580, 1.5], [860, 590, 1.9], MU, { hit: 'fist' }),
      S(79, 'village', 'rock', [760, 560, 1.3], [700, 570, 1.5], MU),
      S(80, 'way', 'stones eve', [800, 560, 1.2], [800, 560, 1.5], HIGH),
      S(80.1, 'way', 'stones eve', [820, 460, 2], [810, 490, 1.7], HIGH),
      S(81, 'way', 'tired eve', [800, 560, 1.3], [810, 520, 1.6], LOW),
      S(82, 'way', 'tired eve', [790, 720, 1.8], [800, 620, 1.6], LOW),
      S(83, 'way', 'tired eve', [820, 470, 1.9], [820, 480, 2.1], LOW),
      S(84, 'well', 'creeps', [820, 540, 1.1], [760, 600, 1.35], MU),
      S(84.3, 'well', 'lays', [840, 680, 1.9], [800, 660, 1.6], MU),
      S(85, 'well', 'lays', [700, 640, 1.5], [760, 680, 1.7], MU),
      S(85.1, 'well', 'drops', [860, 680, 1.6], [880, 680, 1.8], LOW, { hit: 'fall' }),
      S(86, 'deep', '', [800, 450, 1.1], [800, 450, 1.6], LOW),
      S(86.1, 'well', 'thanks', [700, 620, 1.3], [650, 620, 1.7], HIGH, { hit: 'chime' }),
      S(86.5, 'well', 'thanks', [900, 620, 1.3], [800, 560, 1.1], HIGH),
      S(87, 'well', 'leaps', [700, 560, 1.4], [720, 540, 1.15], HIGH),
      S(88, 'home', 'runs', [760, 560, 1.15], [860, 600, 1.35], HIGH),
      S(88.2, 'home', 'hugs', [860, 620, 1.7], [880, 520, 1.08], HIGH, { hit: 'chime' })
    ]
  });
})();
