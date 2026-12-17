#!/usr/bin/env python3
"""align_sentences.py — monotone match of VO sentences to detected pauses in
narration_final_v2.mp3 (no ASR needed: TTS pauses precede each sentence).

Inputs : narration/seg_XX.txt (sentence source, same order as synthesis)
         narration_final_v2.mp3 (silence detect)
Output : narration/align.json — sentences with t0/t1, pause list, word spans
Calibration: cumulative word model scaled to measured speech span between
the first and last detected pause, then DP-matched monotonically.
"""
import subprocess, re, json, os, sys

NAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'narration')
NAR = os.path.normpath(NAR)
FINAL = os.path.join(NAR, 'narration_final_v2.mp3')
OUT = os.path.join(NAR, 'align.json')

def protect(t):
    return t.replace('A.D.', 'A·D·').replace('B.C.', 'B·C·')

def sentences_of(seg):
    prot = protect(seg)
    return [s.replace('A·D·', 'A.D.').replace('B·C·', 'B.C.')
            for s in re.split(r'(?<=[.!?]) +', prot) if s.strip()]

# ── sentences in film order
segs = []
for i in range(1, 10):
    segs.append(open(os.path.join(NAR, 'seg_%02d.txt' % i)).read().strip())
S = []  # {text, seg, words, wcum (model seconds, relative)}
wcum = 0.0
for si, sg in enumerate(segs):
    for st in sentences_of(sg):
        w = len(re.findall(r"[A-Za-z][A-Za-z'’-]*", st))
        dur = w / 2.73 + 0.30
        S.append({'text': st, 'seg': si, 'w': w, 'm0': wcum, 'm1': wcum + dur})
        wcum += dur
print('sentences:', len(S), 'model total: %.1f s' % wcum)

# ── pauses in final (>= 0.30 s, -35 dB)
r = subprocess.run(['ffmpeg', '-i', FINAL, '-af', 'silencedetect=noise=-35dB:d=0.30',
                    '-f', 'null', '-'], capture_output=True, text=True)
starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
P = [round((s + e) / 2, 3) for s, e in zip(starts, ends)]
P = [p for i, p in enumerate(P) if i == 0 or p - P[i - 1] > 0.05]
print('pauses:', len(P))

# ── calibrate model clock to pause span: model m0 of sentence i should sit at
# the pause that precedes it. Use first/last anchors: S[0] starts at P[0] (or 0.05),
# last sentence starts before final pause.
if not P:
    sys.exit('no pauses found')
t_first, t_last = P[0], P[-1]
m_first, m_last = S[0]['m0'], S[-1]['m0']
span_m = max(m_last - m_first, 1.0)
span_t = max(t_last - t_first, 1.0)
gain = span_t / span_m  # seconds of audio per model second

def est(i):
    return t_first + (S[i]['m0'] - m_first) * gain

# ── monotone DP (sentence 0 starts at file head; sentences 1.. bind to pauses)
NS, NP = len(S), len(P)
INF = float('inf')
GAP = 4.0  # cost of a pause not bound to any sentence (clause pause / chapter gap)

def run_dp(est_fn):
    dp = [[INF] * (NP + 1) for _ in range(NS + 1)]
    bk = [[None] * (NP + 1) for _ in range(NS + 1)]
    dp[0][0] = 0.0
    # sentence 0 consumes no pause (starts at 0.05)
    dp[1][0] = 0.0; bk[1][0] = ('z', 0, 0)
    for i in range(NS + 1):
        for j in range(NP + 1):
            if dp[i][j] == INF:
                continue
            if j < NP and dp[i][j + 1] > dp[i][j] + GAP:
                dp[i][j + 1] = dp[i][j] + GAP; bk[i][j + 1] = ('p', i, j)
            if 1 <= i < NS and j < NP:  # sentences 1..NS-1 bind pauses
                c = abs(P[j] - est_fn(i))
                if dp[i + 1][j + 1] > dp[i][j] + c:
                    dp[i + 1][j + 1] = dp[i][j] + c; bk[i + 1][j + 1] = ('s', i, j)
    path, i, j = [], NS, NP
    while i > 0 or j > 0:
        b = bk[i][j]
        if b is None:
            break
        kind, pi, pj = b
        path.append((kind, pi, pj))
        i, j = pi, pj
    path.reverse()
    bind = {0: None}
    for kind, pi, pj in path:
        if kind == 's':
            bind[pi] = pj
    missing = [k for k in range(1, NS) if k not in bind or bind[k] is None]
    if missing:
        used = set(v for v in bind.values() if v is not None)
        for k in missing:
            j = min((j for j in range(NP) if j not in used),
                    key=lambda j: abs(P[j] - est_fn(k)), default=None)
            bind[k] = j
            if j is not None:
                used.add(j)
    return bind

bind = run_dp(est)
# ── refit clock from bindings (least squares t = a + b*m), then re-run
pairs = [(S[k]['m0'], P[bind[k]]) for k in range(1, NS)
         if bind.get(k) is not None]
if len(pairs) > 10:
    n = len(pairs)
    sm = sum(p[0] for p in pairs); st = sum(p[1] for p in pairs)
    smm = sum(p[0] * p[0] for p in pairs); smt = sum(p[0] * p[1] for p in pairs)
    b_ = (n * smt - sm * st) / max(n * smm - sm * sm, 1e-9)
    a_ = (st - b_ * sm) / n
    est2 = lambda i, a=a_, b=b_: a + b * S[i]['m0']
    bind2 = run_dp(est2)
    # accept refit only if total error improves
    e1 = sum(abs(P[bind[k]] - est(k)) for k in range(1, NS) if bind.get(k) is not None)
    e2 = sum(abs(P[bind2[k]] - est2(k)) for k in range(1, NS) if bind2.get(k) is not None)
    if e2 < e1:
        bind = bind2
        est = est2
        print('refit accepted: a=%.2f b=%.3f  err %.1f -> %.1f' % (a_, b_, e1, e2))

# ── chunk-accurate clock: every cut/breath in timing_v2.json is a sentence
# boundary with an exact time; remap linearly inside each chunk, then snap
# non-anchor sentences to their natural pause.
import json as _json
MAN = _json.load(open(os.path.join(NAR, 'timing_v2.json')))['manifest']
gaps = []
acc = 0.0
for e in MAN:
    if 'gap' in e:
        acc += e['gap']
        gaps.append(round(acc, 3))
    else:
        acc += e.get('dur', 0.0)
print('manifest walk: %.2f s, %d gaps' % (acc, len(gaps)))

EVENTS = [  # (phrase, seg_index) in film-clock order (cut/breath events)
    ('Start with the problem.', 0),
    ('Each gets about thirty-three', 1),
    ('Now the numbers that keep this alive', 1),
    ('Call it one modern', 2),
    ('From mid-November', 3),
    ('And even that is not the worst', 3),
    ('Ostia, Rome', 3),
    ('Trajan perfects', 4),
    ('What the records', 5),
    ('In 123 B.C., the reformer', 5),
    ('The Senate hands', 6),
    ('First, in A.D. 330', 6),
    ('In 429, the Vandals', 7),
    ('The consequences read like a census', 7),
    ('The annona was a state-managed', 7),
    ('Rome ate from the sea', 8),
    ('Fifteen days.', 8),  # sentence-split: "Fifteen days." / "That was always the margin."
    ('If you want more of the hidden', 8),
]
assert len(EVENTS) == len(gaps), (len(EVENTS), len(gaps))
idx_of = []
for ph, si in EVENTS:
    k = next((k for k, s in enumerate(S)
              if s['seg'] == si and ph in s['text']), None)
    if k is None:
        sys.exit('event sentence not found: %r seg %d' % (ph, si))
    idx_of.append(k)
# monotone check
assert all(idx_of[i] < idx_of[i + 1] for i in range(len(idx_of) - 1)), idx_of

bounds = [(0, 0.05)] + list(zip(idx_of, gaps)) + [(NS - 1, None)]
starts_t = [0.05] * NS
anchor_t = dict(zip(idx_of, gaps))
for c in range(len(bounds) - 1):
    i0, t0 = bounds[c]
    i1 = bounds[c + 1][0]
    t1 = bounds[c + 1][1]
    if t1 is None:
        t1 = 908.3
    m0, m1 = S[i0]['m0'], S[min(i1, NS - 1)]['m0']
    if m1 <= m0:
        m1 = m0 + 1.0
    for k in range(i0, min(i1 + (1 if c == len(bounds) - 2 else 0), NS)):
        if k in anchor_t:
            starts_t[k] = anchor_t[k]
        else:
            starts_t[k] = round(t0 + (S[k]['m0'] - m0) * (t1 - t0) / (m1 - m0), 3)

# snap non-anchor sentences to nearest pause within ±3 s, monotone
pauses_sorted = P
for k in range(NS):
    if k in anchor_t:
        continue
    t = starts_t[k]
    cands = [p for p in pauses_sorted if abs(p - t) <= 3.0]
    if cands:
        p0 = min(cands, key=lambda p: abs(p - t))
        if k == 0 or p0 > starts_t[k - 1] + 0.12:
            starts_t[k] = p0
# enforce strictly increasing with min step
for a in range(1, NS):
    if starts_t[a] <= starts_t[a - 1]:
        starts_t[a] = round(starts_t[a - 1] + 0.08, 3)
T1 = [None] * NS
for k in range(NS):
    T1[k] = round(starts_t[k + 1] - 0.06, 3) if k + 1 < NS else 908.5

# ── word spans inside each sentence (uniform by words)
out = []
for k, s in enumerate(S):
    ws = re.findall(r"\S+", s['text'])
    n = len(ws) or 1
    t0, t1 = starts_t[k], max(T1[k], starts_t[k] + 0.2)
    span = t1 - t0
    words = []
    acc = t0
    for wi, w in enumerate(ws):
        words.append({'t': w, 't0': round(acc, 3)})
        acc += span / n
    for wi, wobj in enumerate(words):
        wobj['t1'] = round(words[wi + 1]['t0'], 3) if wi + 1 < len(words) else round(t1, 3)
    out.append({'i': k, 'seg': s['seg'], 'text': s['text'],
                't0': round(t0, 3), 't1': round(t1, 3), 'words': words})

json.dump({'dur': 907.55, 'pauses': P, 'sentences': out},
          open(OUT, 'w'), indent=1)
errs = [abs(starts_t[k] - est(k)) for k in range(NS)]
print('wrote align.json: %d sentences' % NS)
print('bind error: median %.2fs  p90 %.2fs  max %.2fs' % (
    sorted(errs)[NS // 2], sorted(errs)[int(NS * 0.9)], max(errs)))
print('first t0=%.2f  last t0=%.2f  last t1=%.2f' % (starts_t[0], starts_t[-1], T1[-1]))
