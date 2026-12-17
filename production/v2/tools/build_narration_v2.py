#!/usr/bin/env python3
"""build_narration_v2.py — atempo + chapter-aligned cuts + gap plan for Ep.01 v2.
Input : production/v2/narration/narration_v2_raw.mp3 (concat of c01..c09)
        production/v2/narration/seg_XX.txt (segment texts for anchor offsets)
Output: production/v2/narration/narration_final_v2.mp3 (~908 s, 15:08)
        production/v2/narration/timing_v2.json (piece list + gaps)
Plan  : atempo a chosen so total=908 with external gaps >= 8% silence floor.
        Cuts at sentence-start anchors (nearest natural pause), gap = anullsrc.
"""
import subprocess, re, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
NAR = os.path.join(os.path.dirname(HERE), 'narration')  # production/v2/narration
WORK = os.path.join(NAR, 'work')
os.makedirs(WORK, exist_ok=True)
RAW = os.path.join(NAR, 'narration_v2_raw.mp3')
FINAL = os.path.join(NAR, 'narration_final_v2.mp3')
TARGET = 908.0

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL:', ' '.join(cmd[:6]), r.stderr[-800:])
        sys.exit(1)
    return r

def dur(path):
    r = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
             '-of', 'csv=p=0', path])
    return float(r.stdout.strip())

raw_dur = dur(RAW)
print('raw concat: %.2f s' % raw_dur)

# --- measure internal silence on raw (scaled later by 1/a) ---
run(['ffmpeg', '-y', '-i', RAW, '-af',
     'silencedetect=noise=-35dB:d=0.28', '-f', 'null', '-'])
# silencedetect logs to stderr of that run; re-run capturing stderr
r = subprocess.run(['ffmpeg', '-i', RAW, '-af', 'silencedetect=noise=-35dB:d=0.28',
                    '-f', 'null', '-'], capture_output=True, text=True)
sil = [float(x) for x in re.findall(r'silence_duration: ([\d.]+)', r.stderr)]
S = sum(sil)
print('internal silence raw: %.1f s over %d pauses' % (S, len(sil)))

# --- choose atempo: total = raw/a + ext = TARGET; sil_total = ext + S/a >= 0.08*TARGET
# ext = TARGET - raw/a  ->  sil = TARGET - (raw-S)/a >= 72.64 -> a >= (raw-S)/835.36
a_min_sil = (raw_dur - S) / (TARGET - 0.08 * TARGET)
a_min_ext = raw_dur / (TARGET - 30.0)   # keep >=30s external gaps
a = max(0.866, a_min_sil, a_min_ext)
a = min(a, 0.945)  # keep effective rate >= ~142 wpm (164*a)
ext_total = TARGET - raw_dur / a
print('atempo=%.3f (rate~%.0f wpm), external gaps=%.1f s, sil_total=%.1f%%'
      % (a, 164 * a, ext_total, 100 * (ext_total + S / a) / TARGET))

# --- gap plan: 10 anchor gaps + 8 clip-join breaths, scaled to ext_total
ANCHORS = [  # (phrase, gap_s, clip_index)
    ('Start with the problem.',             2.2, 0),  # CH1
    ('Now the numbers that keep this alive', 2.2, 1),  # CH2
    ('And even that is not the worst',      2.6, 3),  # MIDPOINT snap
    ('Ostia, Rome\'s original port',        3.2, 3),  # CH3 (+ re-stake reset)
    ('In 123 B.C., the reformer',           2.6, 5),  # CH4
    ('First, in A.D. 330, Egypt',           2.6, 6),  # CH5
    ('The consequences read like a census', 2.6, 7),  # false-solution hold
    ('The annona was a state-managed',      2.2, 7),  # OUTRO / DT7
    ('Fifteen days. That was always',       1.6, 8),  # loop line lands alone
    ('If you want more of the hidden',      1.6, 8),  # after loop line
]
JOIN_BREATH = 1.35
base = sum(g for _, g, _ in ANCHORS) + 8 * JOIN_BREATH
scale = ext_total / base
ANCHORS = [(p, g * scale, ci) for p, g, ci in ANCHORS]
JOIN = JOIN_BREATH * scale
print('scaled gaps: anchors sum=%.1f join=%.2f x8' % (sum(g for _, g, _ in ANCHORS), JOIN))

# --- load segments, apply atempo once to each clip (wav44k), then cut
segs = []
for i in range(1, 10):
    p = os.path.join(NAR, 'seg_%02d.txt' % i)
    segs.append(open(p).read().strip())

# atempo whole raw once -> work wav (single encode, then cut from it)
work = os.path.join(WORK, 'atempo.wav')
run(['ffmpeg', '-y', '-i', RAW, '-af', 'atempo=%.4f' % a,
     '-ar', '44100', '-ac', '2', work])
print('atempo done: %.2f s' % dur(work))

# clip boundaries inside work (proportional to raw durations)
clips_raw = [dur(os.path.join(NAR, 'c%02d.mp3' % i)) for i in range(1, 10)]
clip_start, t = [], 0.0
for d in clips_raw:
    clip_start.append(t); t += d
work_dur = dur(work)
scale_w = work_dur / raw_dur
clip_start = [c * scale_w for c in clip_start] + [work_dur]
print('clip starts:', ['%.1f' % c for c in clip_start])

def find_silences(path):
    r = subprocess.run(['ffmpeg', '-i', path, '-af',
                        'silencedetect=noise=-35dB:d=0.26',
                        '-f', 'null', '-'], capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
    return list(zip(starts, ends))

sils = find_silences(work)

def est_time(seg_text, off, clip_lo, clip_hi):
    """Sentence-cumulative time model: words/2.73 wps + 0.32s pause each,
    normalized to the clip's real (atempo'd) duration."""
    prot = seg_text.replace('A.D.', 'A·D·').replace('B.C.', 'B·C·')
    sents = re.split(r'(?<=[.!?]) +', prot)
    model, acc, hit = [], 0.0, None
    pos = 0
    for s in sents:
        w = len(re.findall(r"[A-Za-z][A-Za-z'’-]*", s))
        sent_start = pos
        pos += len(s) + 1
        if hit is None and sent_start >= off:
            hit = acc  # time at START of the anchor sentence
        acc += w / 2.73 + 0.32
    if hit is None:
        hit = acc
    total = acc or 1.0
    return clip_lo + (hit / total) * (clip_hi - clip_lo)

# resolve each anchor -> global time in work
cuts = []  # (global_time, label, gap)
for phrase, gap, idx in ANCHORS:
    if phrase not in segs[idx]:
        print('ANCHOR NOT FOUND in clip', idx, ':', phrase); sys.exit(1)
    off = segs[idx].find(phrase)
    clo, chi = clip_start[idx], clip_start[idx + 1]
    est = est_time(segs[idx], off, clo, chi)
    # natural pause nearest to est, restricted to this clip's range
    cand = [((s + e) / 2, abs((s + e) / 2 - est)) for s, e in sils
            if clo <= (s + e) / 2 <= chi
            and abs((s + e) / 2 - est) <= max(4.0, (chi - clo) * 0.3)]
    if not cand:  # widen within clip
        cand = [((s + e) / 2, abs((s + e) / 2 - est)) for s, e in sils
                if clo <= (s + e) / 2 <= chi]
    if not cand:
        print('NO PAUSE in clip for %r -> using est' % phrase); ct = est
    else:
        ct = min(cand, key=lambda x: x[1])[0]
    cuts.append((ct, phrase, gap))
    print('cut %-42s est=%6.1f -> %6.1f (d=%+.1f) gap=%.2f'
          % (phrase[:42], est, ct, ct - est, gap))

# also clip-join times (no anchor coincides with joins)
joins = [(clip_start[i], None, JOIN) for i in range(1, 9)]
events = sorted(cuts + joins)

# --- build piece list: [0,e1), [e1,e2) ... with gaps between
bounds = [0.0] + [e[0] for e in events] + [work_dur]
gap_at = [e[2] for e in events] + [None]  # gap AFTER piece i sits between piece i and i+1
# sanity: monotonic
for i in range(1, len(bounds)):
    if bounds[i] <= bounds[i - 1]:
        print('BAD BOUND ORDER', i, bounds[i-1], bounds[i]); sys.exit(1)

manifest, concat_lines = [], []
total = 0.0
for i in range(len(bounds) - 1):
    s, e = bounds[i], bounds[i + 1]
    if e - s < 0.4:
        print('skip tiny piece %.2f-%.2f' % (s, e)); continue
    piece = os.path.join(WORK, 'p%02d.wav' % i)
    run(['ffmpeg', '-y', '-ss', '%.3f' % s, '-to', '%.3f' % e,
         '-i', work, '-c', 'copy', piece])
    d = dur(piece); total += d
    manifest.append({'file': os.path.basename(piece), 'start': round(s, 3),
                     'dur': round(d, 3)})
    concat_lines.append("file '%s'" % piece)
    g = gap_at[i]
    if g:
        gapf = os.path.join(WORK, 'g%02d.wav' % i)
        run(['ffmpeg', '-y', '-f', 'lavfi', '-i',
             'anullsrc=channel_layout=stereo:sample_rate=44100',
             '-t', '%.3f' % g, '-c', 'pcm_s16le', gapf])
        total += g
        manifest.append({'file': os.path.basename(gapf), 'gap': round(g, 3)})
        concat_lines.append("file '%s'" % gapf)

listf = os.path.join(WORK, 'concat.txt')
open(listf, 'w').write('\n'.join(concat_lines) + '\n')
run(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', listf,
     '-c', 'pcm_s16le', os.path.join(WORK, 'final.wav')])
run(['ffmpeg', '-y', '-i', os.path.join(WORK, 'final.wav'),
     '-c:a', 'libmp3lame', '-b:a', '192k', FINAL])
fd = dur(FINAL)
print('FINAL: %s  %.2f s (%d:%05.2f)' % (FINAL, fd, int(fd // 60), fd % 60))

# silence report on final
r = subprocess.run(['ffmpeg', '-i', FINAL, '-af',
                    'silencedetect=noise=-35dB:d=0.28',
                    '-f', 'null', '-'], capture_output=True, text=True)
fs = [float(x) for x in re.findall(r'silence_duration: ([\d.]+)', r.stderr)]
print('final silence: %.1f s = %.1f%% (target 8-12%%) over %d pauses'
      % (sum(fs), 100 * sum(fs) / fd, len(fs)))

json.dump({'atempo': a, 'raw_dur': raw_dur, 'final_dur': fd,
           'internal_silence_raw': S, 'manifest': manifest},
          open(os.path.join(NAR, 'timing_v2.json'), 'w'), indent=1)
print('wrote timing_v2.json')
