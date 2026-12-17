#!/usr/bin/env python3
"""captions_v2.py — SRT + VTT from align.json (Bible: captions ≤76 chars,
one chunk on screen, timed inside each sentence by word weight)."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
NAR = os.path.normpath(os.path.join(HERE, '..', 'narration'))
SUBS = os.path.normpath(os.path.join(HERE, '..', 'subs'))
os.makedirs(SUBS, exist_ok=True)
A = json.load(open(os.path.join(NAR, 'align.json')))

def chunks(text, mx=76):
    if len(text) <= mx:
        return [text]
    parts = re.split(r'(?<=,)\s+', text)
    out = []
    for p in parts:
        if len(p) <= mx:
            out.append(p); continue
        ws = p.split(' ')
        k = max(1, -(-len(p) // mx))
        per = -(-len(ws) // k)
        for i in range(0, len(ws), per):
            out.append(' '.join(ws[i:i + per]))
    # glue short tails
    for i in range(len(out) - 1, 0, -1):
        if len(out[i]) < 14 and len(out[i - 1]) + len(out[i]) + 1 <= mx + 8:
            out[i - 1] += ' ' + out[i]; out.pop(i)
    return [c for c in out if c.strip()]

def ts(t, sep=','):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return '%02d:%02d:%02d%s%03d' % (h, m, s, sep, int(round((s - int(s)) * 1000)))

cues = []
for sen in A['sentences']:
    ws = sen['words']
    n = len(ws) or 1
    t0, t1 = sen['t0'], sen['t1']
    span = max(t1 - t0, 0.3)
    chs = chunks(sen['text'])
    cw = [max(len(c.split(' ')), 1) for c in chs]
    tot = sum(cw)
    acc = 0.0
    for c, wgt in zip(chs, cw):
        a = t0 + span * acc / tot
        b = t0 + span * (acc + wgt) / tot
        acc += wgt
        cues.append([a, b, c])
    # enforce min duration / no overlap
for i, cue in enumerate(cues):
    if cue[1] - cue[0] < 0.7:
        cue[1] = cue[0] + 0.7
    if i + 1 < len(cues):
        cue[1] = min(cue[1], cues[i + 1][0] - 0.05)
    if cue[1] <= cue[0]:
        cue[1] = cue[0] + 0.3
cues = [c for c in cues if c[2].strip()]

srt = []
for i, (a, b, t) in enumerate(cues, 1):
    # split >76 into two display lines at a natural point
    if len(t) > 76:
        cut = t.rfind(' ', 40, 76)
        t = t[:cut] + '\n' + t[cut + 1:]
    srt.append('%d\n%s --> %s\n%s\n' % (i, ts(a), ts(b), t))
open(os.path.join(SUBS, 'narration.srt'), 'w').write('\n'.join(srt))

vtt = ['WEBVTT\n']
for i, (a, b, t) in enumerate(cues, 1):
    if len(t) > 76:
        cut = t.rfind(' ', 40, 76)
        t = t[:cut] + '\n' + t[cut + 1:]
    vtt.append('%d\n%s --> %s\n%s\n' % (i, ts(a, '.'), ts(b, '.'), t))
open(os.path.join(SUBS, 'narration.vtt'), 'w').write('\n'.join(vtt))

durs = [b - a for a, b, _ in cues]
print('cues: %d  total span %.1f-%.1f  avg dur %.1fs  max %s' % (
    len(cues), cues[0][0], cues[-1][1], sum(durs) / len(durs),
    '%.1f' % max(durs)))
print('overlaps:', sum(1 for i in range(len(cues) - 1) if cues[i][1] > cues[i + 1][0]))
print('longest text:', max(len(t) for _, _, t in cues))
print('wrote', os.path.join(SUBS, 'narration.srt'), '+ .vtt')
