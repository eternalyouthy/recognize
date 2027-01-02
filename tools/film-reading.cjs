/* A human reading as the voice of a film (js/film.js): finds the time of every word and cuts the recording.
 *
 *   node tools/film-reading.cjs <recording.mp3> <book> <chapter> <voice id> "<name in the list>" [seconds to search, default 900]
 *
 * Windows only, nothing to install: Windows itself decodes the mp3, and its voice for the language of the book (German: Microsoft
 * Hedda, English: David) reads the same text into a file. It reports when each word begins; the two recordings are laid over each other (MFCC + dynamic time warping)
 * and the times carried over. That voice never gets into the project. Checked against a recording with known times: half of the words
 * are at most 0.01 s off, 97 % at most 0.05 s.
 *
 * The recording must read the same text from the first sentence on; an announcement before it is skipped.
 * Writes data/books/<book>/<chapter>.<id>.mp3 (the passage of the film, cut without re-encoding) and <chapter>.voices.js.
 * Only recordings in the public domain (LibriVox) or under CC0. Run it again after a change of the text, of `cuts` or of `to`. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm'), cp = require('child_process');
const [, , MP3, BOOK, CHAPTER, ID, NAME, SEARCH] = process.argv;
if (!NAME) { console.log('node tools/film-reading.cjs <recording.mp3> <book> <chapter> <voice id> "<name>" [seconds to search]'); process.exit(1); }
const ROOT = path.resolve(__dirname, '..'), DIR = path.join(ROOT, 'data/books', BOOK), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'reading-'));
const SR = 16000, N = 512, HOP = 160, NB = 26, NC = 13, DIM = NC * 2;

/* ---------- the text, cut like the subtitles ---------- */
const ctx = vm.createContext({ self: null, GT: {} });
ctx.self = ctx;
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
run(path.join(ROOT, 'js/film.js'));
const LANG = (fs.readFileSync(path.join(ROOT, 'js/books.js'), 'utf8').match(new RegExp("id: '" + BOOK + "', lang: '(\\w+)'")) || [])[1];
const VOICE = { de: 'Microsoft Hedda Desktop', en: 'Microsoft David Desktop', ru: 'Microsoft Irina Desktop' }[LANG];
if (!VOICE) { console.log('No language for this book in GT.BOOKS (js/books.js): ' + BOOK); process.exit(1); }
let chapter;
ctx.GT.registerChapter = (b, n, d) => { chapter = d; };
run(path.join(DIR, CHAPTER + '.js'));
run(path.join(DIR, CHAPTER + '.film.js'));
const film = ctx.GT.film.get(BOOK, CHAPTER), words = [];
const pieces = chapter.sentences.slice(0, film.to + 1).map((s, i) => ctx.GT.film.pieces(s.t, film.cuts[i]));
// One sentence more than the film needs: it shows where the last one ends.
const more = chapter.sentences[film.to + 1];
let text = '';
pieces.concat(more ? [[more.t]] : []).forEach((ps, s) => {
  ps.forEach((p, c) => p.split(/\s+/).forEach(w => { words.push({ s, c, w, at: text.length, end: text.length + w.length }); text += w + ' '; }));
  text += '\r\n';
});

/* ---------- Windows: decode the mp3, read the text into a file ---------- */
const ps = path.join(TMP, 'w.ps1'), file = n => path.join(TMP, n);
fs.writeFileSync(file('text.txt'), text);
fs.writeFileSync(ps, `param($mp3, $dir)
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('${VOICE}')
$s.SetOutputToWaveFile("$dir\\ref.wav", (New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(${SR}, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)))
$script:w = New-Object System.Collections.ArrayList
$s.add_SpeakProgress([System.EventHandler[System.Speech.Synthesis.SpeakProgressEventArgs]]{ param($o, $e) [void]$script:w.Add(('{0}|{1}|{2}' -f [int]$e.AudioPosition.TotalMilliseconds, $e.CharacterPosition, $e.CharacterCount)) })
$s.Speak([System.IO.File]::ReadAllText("$dir\\text.txt", [System.Text.Encoding]::UTF8))
$s.Dispose()
[System.IO.File]::WriteAllLines("$dir\\ref.txt", $script:w)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Transcoding.MediaTranscoder, Windows.Media.Transcoding, ContentType = WindowsRuntime]
$null = [Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media.MediaProperties, ContentType = WindowsRuntime]
$ext = [System.WindowsRuntimeSystemExtensions].GetMethods()
$op = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation\`1' })[0]
$pr = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress\`1' })[0]
function Wait-Result($t, $type) { $k = $op.MakeGenericMethod($type).Invoke($null, @($t)); $k.Wait(); $k.Result }
$in = Wait-Result ([Windows.Storage.StorageFile]::GetFileFromPathAsync($mp3)) ([Windows.Storage.StorageFile])
$folder = Wait-Result ([Windows.Storage.StorageFolder, Windows.Storage, ContentType = WindowsRuntime]::GetFolderFromPathAsync($dir)) ([Windows.Storage.StorageFolder])
$out = Wait-Result ($folder.CreateFileAsync('rec.wav')) ([Windows.Storage.StorageFile])
$profile = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateWav([Windows.Media.MediaProperties.AudioEncodingQuality]::Low)
$profile.Audio = [Windows.Media.MediaProperties.AudioEncodingProperties]::CreatePcm(${SR}, 1, 16)
$tc = New-Object Windows.Media.Transcoding.MediaTranscoder
$tc.TrimStopTime = [TimeSpan]::FromSeconds(${Number(SEARCH) || 900})
$ready = Wait-Result ($tc.PrepareFileTranscodeAsync($in, $out, $profile)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
if (-not $ready.CanTranscode) { Write-Output "Windows cannot decode this file: $($ready.FailureReason)"; exit 1 }
$pr.MakeGenericMethod([double]).Invoke($null, @($ready.TranscodeAsync())).Wait()
`);
const win = cp.spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps, path.resolve(MP3), TMP], { encoding: 'utf8' });
if (!fs.existsSync(file('ref.txt')) || !fs.existsSync(file('rec.wav'))) { console.log(win.stdout, win.stderr); process.exit(1); }
const marks = fs.readFileSync(file('ref.txt'), 'utf8').trim().split(/\r?\n/).map(l => l.split('|').map(Number));

/* ---------- sound → features ---------- */
function readWav(f) {
  const b = fs.readFileSync(f), at = b.indexOf('data') + 8, n = (b.length - at) >> 1, x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = b.readInt16LE(at + i * 2) / 32768;
  return x;
}
const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
const edge = Array.from({ length: NB + 2 }, (_, i) => Math.floor((N + 1) * hz(mel(100) + i * (mel(7000) - mel(100)) / (NB + 1)) / SR));
function fft(re, im) {
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) [re[i], re[j], im[i], im[j]] = [re[j], re[i], im[j], im[i]]; }
  for (let L = 2; L <= N; L <<= 1) for (let k = 0; k < L / 2; k++) {
    const c = Math.cos(-2 * Math.PI * k / L), s = Math.sin(-2 * Math.PI * k / L);
    for (let i = k; i < N; i += L) { const r = i + L / 2, a = re[r] * c - im[r] * s, b = re[r] * s + im[r] * c; re[r] = re[i] - a; im[r] = im[i] - b; re[i] += a; im[i] += b; }
  }
}
/** 13 cepstral values and their change every 10 ms, normalised over the speech; E: loudness in dB. */
function features(x) {
  const T = Math.floor((x.length - 400) / HOP), C = new Float32Array(T * NC), E = new Float32Array(T), F = new Float32Array(T * DIM), re = new Float64Array(N), im = new Float64Array(N), fb = new Float64Array(NB);
  for (let t = 0; t < T; t++) {
    let e = 0;
    re.fill(0); im.fill(0);
    for (let i = 0, o = t * HOP; i < 400; i++) { re[i] = (x[o + i] - 0.97 * (o + i ? x[o + i - 1] : 0)) * (0.54 - 0.46 * Math.cos(2 * Math.PI * i / 399)); e += x[o + i] ** 2; }
    E[t] = 10 * Math.log10(e / 400 + 1e-9);
    fft(re, im);
    for (let b = 0; b < NB; b++) {
      let s = 0;
      for (let k = edge[b]; k < edge[b + 2]; k++) s += (k < edge[b + 1] ? (k - edge[b]) / (edge[b + 1] - edge[b] || 1) : (edge[b + 2] - k) / (edge[b + 2] - edge[b + 1] || 1)) * (re[k] ** 2 + im[k] ** 2);
      fb[b] = Math.log(s + 1e-7);
    }
    for (let c = 0; c < NC; c++) for (let b = 0; b < NB; b++) C[t * NC + c] += fb[b] * Math.cos(Math.PI * c * (b + 0.5) / NB);
  }
  const so = Float32Array.from(E).sort(), th = (so[Math.floor(T * 0.1)] + so[Math.floor(T * 0.85)]) / 2 - 4;
  for (let c = 0; c < NC; c++) {
    let m = 0, v = 0, n = 0;
    for (let t = 0; t < T; t++) if (E[t] > th) { m += C[t * NC + c]; n++; }
    m /= n;
    for (let t = 0; t < T; t++) if (E[t] > th) v += (C[t * NC + c] - m) ** 2;
    v = Math.sqrt(v / n);
    for (let t = 0; t < T; t++) C[t * NC + c] = Math.max(-4, Math.min(4, (C[t * NC + c] - m) / v));
  }
  for (let t = 0; t < T; t++) for (let c = 0; c < NC; c++) {
    F[t * DIM + c] = C[t * NC + c] * (c ? 1 : 1.3);
    F[t * DIM + NC + c] = (C[Math.min(T - 1, t + 2) * NC + c] - C[Math.max(0, t - 2) * NC + c]) * 0.6;
  }
  return { T, F, E, quiet: th - 6 };
}
function pool(f, k) {
  const T = Math.floor(f.T / k), F = new Float32Array(T * DIM);
  for (let t = 0; t < T; t++) for (let c = 0; c < DIM; c++) { for (let i = 0; i < k; i++) F[t * DIM + c] += f.F[(t * k + i) * DIM + c] / k; }
  return { T, F };
}
/** Is frame t silent? For pooled features: most of its parts. */
function silence(f, k, T) { return Uint8Array.from({ length: T }, (_, t) => { let n = 0; for (let i = 0; i < k; i++) n += f.E[t * k + i] < f.quiet; return n * 2 > k ? 1 : 0; }); }
/** The cheapest way through both recordings. It may begin and end anywhere in B; band(i): the part of B that is looked at.
 * Nobody reads more than twice as fast or slow as the other voice: only a pause may be longer or missing. Without this limit the way
 * runs through unlike voices far too fast and ends up in the wrong place. */
function warp(A, B, band) {
  const back = [], rows = [], FAST = 0.8, SLOW = 0.3, NOPAUSE = 1.2, PAUSE = 0.15, EXTRA = 4;
  const at = (r, j) => r && j >= r.lo && j < r.hi ? r.v[j - r.lo] : 1e30;
  for (let i = 0; i < A.T; i++) {
    const [lo, hi] = band(i), d = new Float32Array(hi - lo), v = new Float32Array(hi - lo).fill(1e30), bp = new Uint8Array(hi - lo);
    for (let j = lo; j < hi; j++) { let q = 0; for (let c = 0; c < DIM; c++) q += (A.F[i * DIM + c] - B.F[j * DIM + c]) ** 2; d[j - lo] = Math.sqrt(q); }
    const r1 = rows[i - 1], r2 = rows[i - 2], dist1 = r1 && { lo: r1.lo, hi: r1.hi, v: r1.d };
    for (let j = lo; j < hi; j++) {
      const here = d[j - lo];
      let best = i ? 1e30 : here, w = 0;
      if (i) {
        const ways = [at(r1, j - 1) + here, at(r2, j - 1) + at(dist1, j) + here + FAST, j > lo ? at(r1, j - 2) + (d[j - 1 - lo] + here) / 2 + SLOW : 1e30, A.still[i] ? at(r1, j) + NOPAUSE : 1e30, j > lo ? v[j - 1 - lo] + (B.still[j] ? PAUSE : EXTRA) : 1e30];
        for (let k = 0; k < 5; k++) if (ways[k] < best) { best = ways[k]; w = k; }
      }
      v[j - lo] = best; bp[j - lo] = w;
    }
    rows[i] = { lo, hi, v, d }; if (i > 1) rows[i - 2] = null;
    back.push([lo, bp]);
  }
  const end = rows[A.T - 1];
  let j = end.lo + end.v.indexOf(end.v.reduce((a, b) => Math.min(a, b))), i = A.T - 1;
  const first = new Int32Array(A.T).fill(1e9), last = new Int32Array(A.T), cost = at(end, j) / A.T;
  const put = (i, j) => { first[i] = Math.min(first[i], j); last[i] = Math.max(last[i], j); };
  while (i >= 0 && j >= 0) {
    put(i, j);
    if (!i) break;
    const w = back[i][1][j - back[i][0]];
    if (w === 1) put(i - 1, j);
    if (w === 2) put(i, j - 1);
    i -= [1, 2, 1, 1, 0][w]; j -= [1, 1, 2, 0, 1][w];
  }
  return { first, last, cost };
}
const A = features(readWav(file('ref.wav'))), B = features(readWav(file('rec.wav'))), K = 6, a = pool(A, K), b = pool(B, K);
A.still = silence(A, 1, A.T); B.still = silence(B, 1, B.T); a.still = silence(A, K, a.T); b.still = silence(B, K, b.T);
const rough = warp(a, b, () => [0, b.T]);
const fine = warp(A, B, i => {
  let lo = 1e9, hi = 0;
  for (let q = Math.max(0, Math.floor(i / K) - 3); q <= Math.min(a.T - 1, Math.floor(i / K) + 3); q++) { lo = Math.min(lo, rough.first[q]); hi = Math.max(hi, rough.last[q]); }
  return [Math.max(0, (lo - 12) * K), Math.min(B.T, (hi + 12) * K)];
});

/* ---------- the time of every word ---------- */
const silent = t => B.E[t] < B.quiet;
words.forEach(w => {
  const m = marks.find(x => x[1] < w.end && x[1] + x[2] > w.at);
  if (!m) return;   // a dash: no sound of its own
  let t = fine.last[Math.min(A.T - 1, Math.round(m[0] / 10))], q = t;
  while (q < B.T && q < t + 60 && silent(q)) q++;
  w.t = q > t && q < t + 60 ? q - 2 : t;
});
words.forEach((w, i) => { if (w.t == null) w.t = (words.slice(i).find(x => x.t != null) || words[i - 1]).t; });
for (let i = 1; i < words.length; i++) words[i].t = Math.max(words[i].t, words[i - 1].t);
/** Where the voice falls silent before t. */
function stop(t, from) { let q = t - 1; while (q > from && silent(q)) q--; return Math.min(t, q + 12); }
const start = Math.max(0, words[0].t - 30), of = (s, c) => words.filter(w => w.s === s && w.c === c);
const times = pieces.map((ps, s) => ps.map((p, c) => {
  const ws = of(s, c), next = words[words.indexOf(ws[ws.length - 1]) + 1], lastT = ws[ws.length - 1].t;
  const end = !next ? fine.last[A.T - 1] : next.s === s ? next.t : stop(next.t, lastT + 5);
  return ws.map(w => w.t - start).concat(end - start);
}));
const stopAt = times[times.length - 1].at(-1).at(-1) + start + 40;

/* ---------- cut the mp3 between two of its frames ---------- */
const mp3 = fs.readFileSync(MP3), RATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], FREQ = [44100, 48000, 32000];
let at = mp3.toString('latin1', 0, 3) === 'ID3' ? 10 + ((mp3[6] << 21) | (mp3[7] << 14) | (mp3[8] << 7) | mp3[9]) : 0, sec = 0;
const keep = [], rates = new Set();
while (at + 4 < mp3.length && sec * 100 < stopAt) {
  if (mp3[at] !== 0xff || (mp3[at + 1] & 0xfe) !== 0xfa) { at++; continue; }
  const rate = RATES[mp3[at + 2] >> 4], freq = FREQ[(mp3[at + 2] >> 2) & 3], len = Math.floor(144000 * rate / freq) + ((mp3[at + 2] >> 1) & 1);
  if (!rate || !freq) { at++; continue; }
  if (/Xing|Info/.test(mp3.toString('latin1', at, at + 60))) { at += len; continue; }   // a header without sound
  if (sec * 100 >= start) { keep.push(mp3.subarray(at, at + len)); rates.add(rate); }
  at += len; sec += 1152 / freq;
}
if (rates.size > 1) console.log('Warning: the bit rate changes (' + [...rates].join(', ') + '): browsers may jump to a wrong place.');
const mp3Out = path.join(DIR, CHAPTER + '.' + ID + '.mp3');
fs.writeFileSync(mp3Out, Buffer.concat(keep));
// The reader comes first (the film starts with the first voice); voices made by tools/film-voices.py or by an earlier run stay.
const voicesFile = path.join(DIR, CHAPTER + '.voices.js');
if (fs.existsSync(voicesFile)) run(voicesFile);
const others = (ctx.GT.film.voices(BOOK, CHAPTER) || []).filter(v => v.id !== ID);
fs.writeFileSync(voicesFile, '/* Generated by tools/film-reading.cjs: when every word is spoken, in 1/100 s; [sentence][piece][word …, end]. */\n' +
  "GT.registerVoices('" + BOOK + "', " + CHAPTER + ', [\n' + [{ id: ID, name: NAME, t: times }, ...others].map(v => '  ' + JSON.stringify(v)).join(',\n') + '\n]);\n');
fs.rmSync(TMP, { recursive: true, force: true });

/* ---------- report: a sentence read much faster or slower than the others points to a different text ---------- */
const pace = times.map((p, s) => pieces[s].join(' ').length / ((p.at(-1).at(-1) - p[0][0]) / 100)), mid = [...pace].sort((x, y) => x - y)[pace.length >> 1];
pace.forEach((p, s) => { if (p > mid * 1.5 || p < mid * 0.55) console.log('Check sentence ' + s + ': ' + p.toFixed(1) + ' letters a second (usual: ' + mid.toFixed(1) + '): ' + pieces[s][0].slice(0, 60)); });
console.log(path.basename(mp3Out) + ': ' + (fs.statSync(mp3Out).size / 1e6).toFixed(1) + ' MB, from ' + (start / 100).toFixed(1) + ' s to ' + (stopAt / 100).toFixed(1) + ' s of the recording; fit ' + fine.cost.toFixed(2));
