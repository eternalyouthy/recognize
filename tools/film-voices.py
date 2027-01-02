"""Record the voices of a film (js/film.js) with Piper, a free text-to-speech program that runs on this computer.

  python -m venv <venv>;  <venv>/Scripts/pip install "piper-tts[alignment]" av
  <venv>/Scripts/python tools/film-voices.py <folder with the .onnx voices> [book] [chapter]

Voices: https://huggingface.co/rhasspy/piper-voices (de/de_DE/<name>/<quality>/, both .onnx and .onnx.json).
Use only voices whose MODEL_CARD says CC0. The voices themselves (60-114 MB) never go into the project.

Writes data/books/<book>/<chapter>.<voice>.mp3 and data/books/<book>/<chapter>.voices.js with the time of every word.
A human reading made with tools/film-reading.cjs is kept and stays the first voice.
Run it again after a change of the text, of `cuts` or of `to` in the film; the regression test notices a mismatch.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import av
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

sys.stdout.reconfigure(encoding='utf8')
ROOT = Path(__file__).resolve().parent.parent
MODELS = Path(sys.argv[1])
BOOK = sys.argv[2] if len(sys.argv) > 2 else 'verwandlung'
CHAPTER = sys.argv[3] if len(sys.argv) > 3 else '1'
DIR = ROOT / 'data' / 'books' / BOOK

VOICES = [  # id, name in the list, model, speaker, slowness (1 = as the model speaks)
    ('thorsten', 'Thorsten', 'de_DE-thorsten-high', None, 1.15),
    ('kerstin', 'Kerstin', 'de_DE-kerstin-low', None, 1.1),
]
# The spelling of 1915 would be read with a long vowel.
OLD = {'daß': 'dass', 'muß': 'muss', 'mußte': 'musste', 'mußten': 'mussten', 'schloß': 'schloss', 'schloss': 'schloss', 'gewiß': 'gewiss', 'bißchen': 'bisschen'}

# The pieces come from the player itself, so that recording and subtitles are always cut alike.
NODE = r'''
const fs = require('fs'), vm = require('vm'), dir = process.argv[1], n = process.argv[2];
global.self = global;
const run = f => vm.runInThisContext(fs.readFileSync(f, 'utf8'));
run(dir + '/../../../js/film.js');
GT.registerChapter = (b, c, d) => { global.ch = d; };
run(dir + '/' + n + '.js');
run(dir + '/' + n + '.film.js');
const film = GT.film.get(process.argv[3], n);
console.log(JSON.stringify(ch.sentences.slice(0, film.to + 1).map((s, i) => ({ para: !!s.para, pieces: GT.film.pieces(s.t, film.cuts[i]) }))));
'''


def spoken(token):
    """A written word as the voice should read it; '' when there is nothing to read (a dash)."""
    word = re.sub(r'[»«]', '', token)
    word = re.sub(r'\w+', lambda m: (lambda new: new.capitalize() if m[0][0].isupper() else new)(OLD[m[0].lower()]) if m[0].lower() in OLD else m[0], word)
    return word


def fix_ich(voice):
    """espeak writes the ich-sound as c + cedilla; some voices know only the single letter and would lose it."""
    ids = voice.config.phoneme_id_map
    if '\u0327' in ids or 'ç' not in ids:
        return
    plain = voice.phonemize

    def phonemize(text):
        out = []
        for sentence in plain(text):
            r = []
            for ch in sentence:
                if ch == '\u0327' and r and r[-1] == 'c':
                    r[-1] = 'ç'
                else:
                    r.append(ch)
            out.append(r)
        return out
    voice.phonemize = phonemize


def record(voice, cfg, tokens):
    """Sound of a sentence and the second at which each of its written words begins."""
    said = [(i, spoken(t)) for i, t in enumerate(tokens)]
    said = [(i, w) for i, w in said if re.search(r'\w', w)]
    # A dash becomes a comma: a pause, but no word.
    words = [w + (',' if i + 1 < len(tokens) and not re.search(r'\w', tokens[i + 1]) and w[-1].isalnum() else '') for i, w in said]
    sound, starts, pos = [], [], 0
    rate = voice.config.sample_rate
    for chunk in voice.synthesize(' '.join(words), cfg, include_alignments=True):
        a = chunk.audio_float_array.astype(np.float32)
        t, fresh = pos, True
        assert chunk.phoneme_alignments, 'this voice gives no times'
        for p in chunk.phoneme_alignments:
            if p.phoneme == ' ':
                fresh = True
            elif fresh and p.phoneme not in '^$_,.;:!?–-':
                starts.append(t / rate)
                fresh = False
            t += p.num_samples
        sound.append(a)
        pos += len(a)
    exact = len(starts) == len(words)
    if not exact:  # espeak joined or split words: share the time out by letters
        lens = np.cumsum([0] + [len(w) + 1 for w in words])
        starts = [float(x) / lens[-1] * pos / rate for x in lens[:-1]]
    times, k = [], 0
    for i in range(len(tokens)):
        times.append(starts[min(k, len(starts) - 1)])
        if k < len(said) and said[k][0] == i:
            k += 1
    return np.concatenate(sound), times, exact


def save(path, x, rate):
    out = av.open(str(path), 'w')
    st = out.add_stream('mp3', rate=rate)
    st.codec_context.layout = 'mono'
    st.codec_context.bit_rate = 48000 if rate > 16000 else 40000
    frame = av.AudioFrame.from_ndarray((x * 32767).astype(np.int16)[None], format='s16', layout='mono')
    frame.sample_rate = rate
    res = av.AudioResampler(format='s16p', layout='mono', rate=rate, frame_size=1152)
    for f in res.resample(frame) + res.resample(None):
        for p in st.encode(f):
            out.mux(p)
    for p in st.encode(None):
        out.mux(p)
    out.close()


def main():
    text = json.loads(subprocess.run(['node', '-e', NODE, DIR.as_posix(), CHAPTER, BOOK], capture_output=True, check=True, encoding='utf8').stdout)
    result = []
    for vid, name, model, speaker, slow in VOICES:
        voice = PiperVoice.load(str(MODELS / (model + '.onnx')), include_alignments=True)
        fix_ich(voice)
        cfg = SynthesisConfig(speaker_id=speaker, length_scale=slow)
        rate, sound, pos, table, loose = voice.config.sample_rate, [], 0.0, [], []
        for si, s in enumerate(text):
            gap = 0.25 if not si else 0.8 if s['para'] else 0.45
            sound.append(np.zeros(int(rate * gap), np.float32))
            pos += len(sound[-1]) / rate
            cut = [p.split() for p in s['pieces']]
            a, times, exact = record(voice, cfg, [t for p in cut for t in p])
            if not exact:
                loose.append(si)
            end, rows, k = pos + len(a) / rate, [], 0
            for p in cut:
                rows.append([round((pos + t) * 100) for t in times[k:k + len(p)]])
                k += len(p)
            for j, row in enumerate(rows):  # last number: where the piece ends
                row.append(rows[j + 1][0] if j + 1 < len(rows) else round(end * 100))
            table.append(rows)
            sound.append(a)
            pos = end
        sound.append(np.zeros(int(rate * 0.3), np.float32))
        x = np.concatenate(sound)
        x = np.tanh(x / np.sqrt((x[np.abs(x) > 0.01] ** 2).mean()) * 0.16)  # the same loudness for every voice
        path = DIR / f'{CHAPTER}.{vid}.mp3'
        save(path, x, rate)
        result.append({'id': vid, 'name': name, 't': table})
        print(f'{vid}: {len(x) / rate:.1f} s, {path.stat().st_size // 1024} KB, peak {np.abs(x).max():.2f}, sentences with shared-out times: {loose}')
    # A human reading (tools/film-reading.cjs) stays, and stays first: the film starts with the first voice.
    target, made = DIR / f'{CHAPTER}.voices.js', {v[0] for v in VOICES}
    old = [json.loads(line.rstrip(',')) for line in target.read_text(encoding='utf8').splitlines() if line.startswith('  {')] if target.exists() else []
    result = [v for v in old if v['id'] not in made] + result
    target.write_text(
        '/* Generated by tools/film-voices.py: when every word is spoken, in 1/100 s; [sentence][piece][word …, end]. Voices made here: Piper, CC0. */\n'
        f"GT.registerVoices('{BOOK}', {CHAPTER}, [\n" + ',\n'.join('  ' + json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in result) + '\n]);\n', encoding='utf8', newline='\n')


main()
