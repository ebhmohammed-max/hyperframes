#!/usr/bin/env python3
"""gen.py — Ep.01 v2 per-clip film generator (Atlas Understory).
Contract studied from reference branch (READ-ONLY): scene/index/buildShots/
grain/flicker/bars/pills/caption chunking, sub-composition hosts, assets symlink.
Run: python3 gen.py            -> film/N01..N09
     python3 gen.py N01        -> one clip
"""
import json, os, re, sys, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
V2 = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(V2))
ALIGN = json.load(open(os.path.join(V2, 'narration', 'align.json')))
SHOTS_DIR = os.path.join(V2, 'shots')
BAR = 104
HOLD = 9.5

def r(x):
    return round(x + 0.0, 3)

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def rng(seed):
    """mulberry32 (reference rng ported to Python)"""
    a = seed & 0xFFFFFFFF
    def f():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF
        t = a
        t = ((t ^ (t >> 15)) * (t | 1)) & 0xFFFFFFFF
        t = (t ^ ((t + (((t ^ (t >> 7)) * (t | 61)) & 0xFFFFFFFF)) & 0xFFFFFFFF)) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296
    return f

FONTS = (
    '@font-face{font-family:"AU Serif";src:url("assets/fonts/EBGaramond-400.woff2");font-weight:400;font-display:block}'
    '@font-face{font-family:"AU Serif";src:url("assets/fonts/EBGaramond-700.woff2");font-weight:700;font-display:block}'
    '@font-face{font-family:"AU Sans";src:url("assets/fonts/Inter-400.woff2");font-weight:400;font-display:block}'
    '@font-face{font-family:"AU Sans";src:url("assets/fonts/Inter-700.woff2");font-weight:700;font-display:block}'
    '@font-face{font-family:"AU Mono";src:url("assets/fonts/JetBrainsMono-400.woff2");font-weight:400;font-display:block}'
    '@font-face{font-family:"AU Mono";src:url("assets/fonts/JetBrainsMono-700.woff2");font-weight:700;font-display:block}'
    '@font-face{font-family:"AU Oswald";src:url("assets/fonts/oswald-latin-400-normal.woff2");font-weight:400;font-display:block}'
    '@font-face{font-family:"AU Oswald";src:url("assets/fonts/oswald-latin-600-normal.woff2");font-weight:600;font-display:block}'
    '@font-face{font-family:"AU Oswald";src:url("assets/fonts/oswald-latin-700-normal.woff2");font-weight:700;font-display:block}'
)

def scene(sid, css='', html='', js=''):
    return ('<template>\n  <style>\n    #root { position: absolute; inset: 0; overflow: hidden; }\n'
            + css + '\n  </style>\n  <div id="root" data-composition-id="' + sid + '" data-width="1920" data-height="1080">\n'
            + html + '\n  </div>\n  <script>\n    (function () {\n      const tl = gsap.timeline({ paused: true });\n'
            + js + '\n      window.__timelines["' + sid + '"] = tl;\n    })();\n  </script>\n</template>\n')

def index(title, dur, hosts, audio, lang='en'):
    host_tags = []
    for i, h in enumerate(hosts):
        hid = h['id'] if isinstance(h, dict) else h
        kind = 'captions' if hid == 'cap' else 'graphics'
        host_tags.append(
            '      <div\n        id="%s"\n        data-composition-id="%s"\n        data-composition-src="compositions/%s.html"\n'
            '        data-start="0"\n        data-duration="%s"\n        data-track-index="%d"\n        data-track-kind="%s"\n'
            '        data-width="1920"\n        data-height="1080"\n        style="z-index: %d"\n      ></div>'
            % (hid, hid, hid, r(dur), i + 1, kind, i + 1))
    audio_tags = []
    for i, a in enumerate(audio):
        audio_tags.append(
            '      <audio id="%s" class="clip" src="%s" data-start="%s" data-duration="%s" data-track-index="%d" data-volume="%s"></audio>'
            % (a['id'], a['src'], r(a['start']), r(a['dur']), len(hosts) + i + 1, a.get('vol', 1)))
    return ('<!doctype html>\n<html lang="%s">\n  <head>\n    <meta charset="UTF-8" />\n'
            '    <meta name="viewport" content="width=1920, height=1080" />\n    <title>%s</title>\n'
            '    <script src="assets/vendor/gsap.min.js"></script>\n    <style>\n'
            '      * { margin: 0; padding: 0; box-sizing: border-box; }\n'
            '      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #000; }\n'
            '      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #000; }\n'
            '    </style>\n  </head>\n  <body>\n    <div id="root" data-composition-id="main" data-start="0" data-duration="%s" data-width="1920" data-height="1080">\n'
            '%s\n%s\n    </div>\n    <script>\n      window.__timelines = window.__timelines || {};\n'
            '      window.__timelines["main"] = gsap.timeline({ paused: true });\n    </script>\n  </body>\n</html>\n'
            % (lang, esc(title), r(dur), '\n'.join(host_tags), '\n'.join(audio_tags)))

# ── camera moves (reference grammar) ──────────────────────────────────────
MOVES = [
    {'o': '50% 50%', 'a': [1.06, 0, 0], 'b': [1.14, 0, 0]},
    {'o': '50% 45%', 'a': [1.15, 0, 0], 'b': [1.07, 0, 0]},
    {'o': '40% 50%', 'a': [1.12, 34, 0], 'b': [1.12, -34, 0]},
    {'o': '60% 50%', 'a': [1.12, -34, 0], 'b': [1.12, 34, 0]},
    {'o': '50% 60%', 'a': [1.1, 0, 18], 'b': [1.15, 0, -14]},
    {'o': '35% 40%', 'a': [1.07, 0, 0], 'b': [1.17, 0, 0]},
    {'o': '65% 55%', 'a': [1.17, 0, 0], 'b': [1.08, 0, 0]},
]
PUNCH = [
    {'o': '34% 46%', 'a': [1.26, 0, 0], 'b': [1.33, 0, 0]},
    {'o': '66% 52%', 'a': [1.33, 0, 0], 'b': [1.26, 0, 0]},
    {'o': '50% 38%', 'a': [1.24, 0, 0], 'b': [1.31, 0, 0]},
]

def build_shots(shots, trans, src_fmt='assets/plates/%s.jpg', track=1):
    """shots: [{plate, t0, t1, cut?, o, a, b}] -> (css, html, js)"""
    trs = []
    for i, s in enumerate(shots):
        trs.append({'type': 'cut', 'd': 0} if i == 0 else trans(i, s, shots[i - 1]))
    html, js = '', ''
    for i, s in enumerate(shots):
        d = trs[i]['d']
        dn = trs[i + 1]['d'] if i + 1 < len(shots) else 0
        start = r(max(0.0, s['t0'] - d / 2))
        end = r(shots[i + 1]['t0'] + dn / 2) if i + 1 < len(shots) else r(s['t1'])
        dur = r(end - start)
        pid = 'p%d' % (i + 1)
        html += ('    <div id="%s" class="p-shot clip" data-start="%s" data-duration="%s" data-track-index="%d" style="z-index: %d">\n'
                 '      <div id="%s-tr" class="p-tr"><div id="%s-kb" class="p-kb" style="transform-origin: %s"><img src="%s" alt="" /></div></div>\n'
                 '    </div>\n' % (pid, start, dur, track + (i % 2), 10 + i, pid, pid, s['o'], src_fmt % s['plate']))
        A, B = s['a'], s['b']
        js += ('      tl.fromTo("#%s-kb", { scale: %s, x: %s, y: %s }, { scale: %s, x: %s, y: %s, duration: %s, ease: "none" }, %s);\n'
               % (pid, r(A[0]), r(A[1]), r(A[2]), r(B[0]), r(B[1]), r(B[2]), dur, start))
        T = trs[i]
        if T['type'] == 'fade':
            js += ('      tl.fromTo("#%s-tr", { opacity: 0 }, { opacity: 1, duration: %s, ease: "power1.inOut" }, %s);\n'
                   % (pid, d, start))
        elif T['type'] == 'zoom':
            js += ('      tl.fromTo("#%s-tr", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: %s, ease: "power3.out" }, %s);\n'
                   % (pid, d, start))
        elif T['type'] == 'push':
            js += ('      tl.fromTo("#%s-tr", { x: 1920 }, { x: 0, duration: %s, ease: "power3.inOut" }, %s);\n'
                   % (pid, d, start))
            js += ('      tl.fromTo("#p%d-tr", { x: 0 }, { x: -1920, duration: %s, ease: "power3.inOut", immediateRender: false }, %s);\n'
                   % (i, d, start))
        elif T['type'] == 'whip':
            js += ('      tl.fromTo("#%s-tr", { x: 1920, filter: "blur(22px)" }, { x: 0, filter: "blur(0px)", duration: %s, ease: "power4.inOut" }, %s);\n'
                   % (pid, d, start))
            js += ('      tl.to("#p%d-tr", { x: -1920, filter: "blur(22px)", duration: %s, ease: "power4.inOut" }, %s);\n'
                   % (i, d, start))
    css = ('    .p-shot { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }\n'
           '    .p-tr, .p-kb { position: absolute; inset: 0; }\n'
           '    .p-kb img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; }')
    return css, html, js

def grade(D, seed, hook=False):
    """bars + vignette + grain + flicker (reference film look)"""
    fr = rng(seed)
    offs = [int(fr() * 97) for _ in range(48)]
    css = ('    #p-vig { position: absolute; inset: 0; z-index: 50; pointer-events: none; background: linear-gradient(180deg, rgba(8,11,16,0) 58%, rgba(8,11,16,0.7) 100%), radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(8,11,16,0.46) 100%); }\n'
           '    .p-bar { position: absolute; left: 0; width: 1920px; height: __BAR__px; background: #000; z-index: 85; pointer-events: none; }\n'
           '    #p-bar-t { top: 0; } #p-bar-b { bottom: 0; }\n'
           '    #p-grain { position: absolute; inset: -60px; z-index: 60; pointer-events: none; opacity: 0.15; background-image: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E"); }\n'
           '    #p-flick { position: absolute; inset: 0; z-index: 61; background: #000; opacity: 0; pointer-events: none; }').replace('__BAR__', str(BAR))
    html = ('    <div id="p-vig" data-layout-ignore></div>\n'
            '    <div id="p-grain" data-layout-ignore></div>\n'
            '    <div id="p-flick" data-layout-ignore></div>\n'
            '    <div id="p-bar-t" class="p-bar" data-layout-ignore></div>\n'
            '    <div id="p-bar-b" class="p-bar" data-layout-ignore></div>\n')
    js = ''
    for f in range(int(D * 12)):
        js += '      tl.set("#p-flick", { opacity: %s }, %s);\n' % (r(fr() * fr() * 0.045), r(f / 12))
    for f in range(int(D * 8)):
        js += '      tl.set("#p-grain", { x: %d, y: %d }, %s);\n' % (offs[f % 48], offs[(f + 7) % 48], r(f / 8))
    return css, html, js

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
    for i in range(len(out) - 1, 0, -1):
        if len(out[i]) < 14 and len(out[i - 1]) + len(out[i]) + 1 <= mx + 8:
            out[i - 1] += ' ' + out[i]; out.pop(i)
    return [c for c in out if c.strip()]

# ── clip data ─────────────────────────────────────────────────────────────
CLIPS = [  # id, file range start, plates rotation (handoff sheet)
    ('N01', 0.00,   [201, 203, 202, 204, 201, 205, 201, 203]),
    ('N02', 100.09, [204, 205, 206, 204, 203, 206, 205, 204]),
    ('N03', 202.32, [206, 207, 205, 206, 208, 207, 206, 205]),
    ('N04', 311.44, [208, 211, 205, 210, 212, 206, 211, 210, 209, 208]),
    ('N05', 423.25, [210, 212, 209, 210, 212, 209, 210, 212]),
    ('N06', 528.37, [210, 213, 214, 213, 214, 213, 214, 213]),
    ('N07', 632.90, [215, 214, 216, 215, 204, 214, 215, 216]),
    ('N08', 744.40, [216, 217, 218, 216, 219, 217, 218, 219]),
    ('N09', 852.73, [201, 219, 220, 219, 220, 201]),
]
CARDS = [  # phrase -> (title, gap_s) ; card fills the silence before the sentence
    ('Start with the problem', 'THE FLEET THAT FED ROME', 1.94),
    ('Now the numbers that keep this alive', 'BREAD ON WOODEN PLANKS', 1.94),
    ('Ostia, Rome', 'THE HARBOR THAT ATE SHIPS', 2.82),
    ('In 123 B.C.', 'BREAD IS A WEAPON', 2.29),
    ('First, in A.D. 330', 'WHEN THE LINE BROKE', 2.29),
    ('The annona was a state-managed', 'WHAT OUTLIVED ROME', 1.94),
]
TITLES = {'N01': 'cold open', 'N02': 'ch1 dole', 'N03': 'ch2 ships', 'N04': 'midpoint+ch3',
          'N05': 'ch3 portus', 'N06': 'ch4 weapon', 'N07': 'ch5 line', 'N08': 'collapse', 'N09': 'outro'}

# ── semantic plate matching (narrative-driven visual selection) ───────────
KW = {
    201: ['winter', 'fifteen days', 'margin', 'ships to sail', 'winds were wrong', 'grain arrived', 'closed'],
    202: ['countryside', 'vineyard', 'villa', 'soil', 'wine', 'breadbaskets', 'three breadbaskets'],
    203: ['egypt', 'nile', 'harvest', 'april', 'alexandria', 'flood', 'first fleet', 'festival'],
    204: ['dole', 'tessera', 'queue', 'token', 'ration', 'porticus', 'modius', 'thirty-three',
          'meal ticket', 'grain stops', 'riots', 'citizens', 'bread and circuses'],
    205: ['route', 'cyprus', 'crete', 'malta', 'syracuse', 'puteoli', 'checkpoint', 'headland',
          'voyage', 'eastbound', 'westbound', 'round trip', 'africa', 'deck'],
    206: ['corbitae', 'sacks', 'cargo', 'weevil', 'dried', 'tons', 'container', 'wet grain',
          'hull', 'wooden planks', 'round-bottomed', 'split'],
    207: ['isis', 'piraeus', 'lucian', 'fifty-five', 'ballard', 'wreck', 'freighter', 'four stories'],
    208: ['winter', 'storm', 'closed', 'gale', 'sinking', 'ship goes down', 'paul', 'winds turn'],
    209: ['tiber', 'ox', 'barge', 'lighter', 'saccarii', 'towpath', 'sacks into', 'river', 'tow'],
    210: ['hexagon', 'trajan', 'portus', 'quay', 'warehouse', 'basin', 'breakwater',
          'five hundred years', 'three hundred and fifty', 'sheltered water'],
    211: ['a.d. 62', 'storm hits', 'grain ships sink', 'harbor built', 'fragile', 'breaks where',
          'officially open'],
    212: ['lighthouse', 'obelisk', 'foundation', 'concrete', 'claudius digs', 'two hundred and fifty',
          'entirely new harbor', 'sink it'],
    213: ['gracchus', 'clodius', 'fixed, cheap price', 'free', '123 b.c', '58 b.c', 'assess', 'asses',
          'annexing cyprus', 'permanent law', 'budget', 'meal', 'right, not charity', 'not charity'],
    214: ['pompey', 'senate', 'tiberius', 'piracy', 'command', 'augustus', 'five-year', 'state cash',
          'emergency reserves', 'ruin of the state', 'utter ruin'],
    215: ['africa', 'grain fields', 'gildo', 'province', 'load-bearing wall', 'leverage', '330'],
    216: ['vandal', 'carthage', '439', 'october', 'genseric', 'smoke', 'address', 'apparatus', 'loses the annona'],
    217: ['468', 'cape bon', 'wreck', 'last great fleet', 'failed', 'never tries again'],
    218: ['limps', 'stops mattering', 'no longer', 'reduced form', 'no one ever passes', 'granaries, the barges'],
    219: ['shrank', 'population', 'leaves', 'fall of rome', 'supply lines', 'bloodstream',
          'cut in one season', 'battle map'],
    220: ['constantinople', 'next time', 'outlasted', 'new capital', 'kept eating', 'western one'],
}

def pick_plate(text, allowed, recent, rot, rot_i):
    """best keyword match among allowed plates; else next rotation not recently used"""
    tl = text.lower()
    best, bs = None, 0
    for pid in allowed:
        s = sum(1 for k in KW.get(pid, []) if k in tl)
        if s > bs:
            best, bs = pid, s
    if best is not None and bs >= 1:
        return best, rot_i  # semantic hit wins even back-to-back (crop/move still differs)
    for _ in range(len(rot)):
        cand = rot[rot_i % len(rot)]
        rot_i += 1
        if cand not in recent[-2:]:
            return cand, rot_i - 1
    return rot[rot_i % len(rot)], rot_i

def sentences_in(a, b):
    out = []
    for s in ALIGN['sentences']:
        if s['t0'] >= b - 0.01 and s['t0'] < b + (a and 0 or 0) + 1e9:
            pass
    out = [s for s in ALIGN['sentences'] if a - 0.01 <= s['t0'] < b - 0.05 or (s['t0'] < a and s['t1'] > a + 0.1 and False)]
    # simpler: sentence starts inside [a, b)
    out = [s for s in ALIGN['sentences'] if a - 0.01 <= s['t0'] < b - 0.10]
    return [{'text': s['text'], 't0': r(s['t0'] - a), 't1': r(min(s['t1'], b + 0.4) - a)}
            for s in out]

def build(cid, c0, plates):
    sents = sentences_in(c0, c0 + 2000)  # clip end refined below
    # clip end = next clip start (or film end)
    nxt = [c for i, (k, t, _) in enumerate(CLIPS) if k == cid for c in [CLIPS[i + 1][1] if i + 1 < len(CLIPS) else 908.91]]
    sents = sentences_in(c0, nxt[0])
    D = r(nxt[0] - c0)
    hook = cid == 'N01'
    rand = rng(1100 + int(cid[1:]) * 17)

    # ── picture windows: group sentences so each >= 3.5 s (visual change rhythm)
    wins, cur = [], None
    for s in sents:
        if cur is None:
            cur = dict(s)
        else:
            cur['t1'] = s['t1']; cur['text'] += ' ' + s['text']
        if cur['t1'] - cur['t0'] >= 3.5:
            wins.append(cur); cur = None
    if cur:
        if wins and cur['t1'] - wins[-1]['t0'] < 5.5:
            wins[-1]['t1'] = cur['t1']; wins[-1]['text'] += ' ' + cur['text']
        else:
            wins.append(cur)

    # ── shots: one plate per window, rotate with varied moves; HOLD>9.5 -> punch crops
    shots, mv = [], int(rand() * len(MOVES))
    recent, rot_i = [], 0
    for w in wins:
        mv = (mv + 1 + int(rand() * 3)) % len(MOVES)
        M = MOVES[mv]
        pid, rot_i = pick_plate(w['text'], plates, recent, plates, rot_i)
        recent.append(pid)
        shots.append({'plate': pid, 't0': w['t0'], 't1': w['t1'],
                      'cut': 0 if not shots else 1, 'o': M['o'], 'a': list(M['a']), 'b': list(M['b'])})
    if not shots:
        raise SystemExit(cid + ': no windows')
    shots[0]['t0'] = 0.0
    shots[-1]['t1'] = D
    # hold split (reference rule)
    out_s, pk = [], int(rand() * len(PUNCH))
    for s in shots:
        dur = s['t1'] - s['t0']
        k = int(min(3, max(2, -(-dur // HOLD)))) if dur > HOLD else 1
        if k < 2:
            out_s.append(s); continue
        step = dur / k
        for j in range(k):
            if j == 0:
                out_s.append(dict(s, t1=r(s['t0'] + step)))
            else:
                pk = (pk + 1) % len(PUNCH)
                P = PUNCH[pk]
                out_s.append(dict(s, t0=r(s['t0'] + step * j), t1=r(s['t0'] + step * (j + 1)),
                                 cut=1, o=P['o'], a=list(P['a']), b=list(P['b'])))
    shots = out_s

    def trans(i, s, prev):
        if hook:
            return {'type': 'zoom' if i % 2 else 'fade', 'd': 0.22} if s.get('cut') else {'type': 'fade', 'd': 0.32}
        return {'type': 'fade', 'd': 0.5} if s.get('cut') else {'type': 'fade', 'd': 0.9}

    pcss, phtml, pjs = build_shots(shots, trans)
    gcss, ghtml, gjs = grade(D, 11 + int(cid[1:]))

    # ── chapter cards (fill the gap before their sentence)
    ccss, chtml, cjs = '', '', ''
    for phrase, title, gap in CARDS:
        hit = next((s for s in ALIGN['sentences'] if phrase in s['text'] and c0 - 1 <= s['t0'] < c0 + D + 1), None)
        if not hit:
            continue
        a = r(hit['t0'] - c0 - gap + 0.06)
        b = r(hit['t0'] - c0 - 0.06)
        if b - a < 0.8:
            continue
        ccss += ('    #k-card { position: absolute; inset: 0; z-index: 80; background: radial-gradient(ellipse at 50% 42%, #1d2430 0%, #10151c 55%, #0a0d12 92%); opacity: 0; }\n'
                 '    #k-t { position: absolute; left: 0; top: 430px; width: 1920px; text-align: center; font: 700 118px/1.2 "AU Oswald", sans-serif; letter-spacing: 0.06em; color: #f3efe4; white-space: nowrap; opacity: 0; }\n'
                 '    #k-rule { position: absolute; left: 810px; top: 610px; width: 300px; height: 4px; background: #f2c230; transform-origin: 50% 50%; opacity: 0; }\n')
        chtml += ('    <div id="k-card" class="clip" data-start="%s" data-duration="%s" data-track-index="4" data-layout-allow-overflow>\n'
                  '      <div id="k-t">%s</div><div id="k-rule"></div>\n    </div>\n' % (a, r(b - a), esc(title)))
        cjs += ('      tl.fromTo("#k-card", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, %s);\n'
                '      tl.fromTo("#k-t", { opacity: 0, y: 18, scale: 1.05 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, %s);\n'
                '      tl.fromTo("#k-rule", { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.45, ease: "power2.out" }, %s);\n'
                '      tl.to("#k-card", { opacity: 0, duration: 0.3, ease: "power2.in" }, %s);\n'
                % (a, r(a + 0.12), r(a + 0.4), r(b - 0.3)))

    pic = scene('pic', pcss + '\n' + gcss + '\n' + ccss + FONTS and pcss + '\n' + gcss + '\n' + ccss,
                phtml + ghtml + chtml, pjs + gjs + cjs)
    # (FONTS lives in ovl/cap too; pic gets it via concat below)
    pic = scene('pic', FONTS + '\n' + pcss + '\n' + gcss + '\n' + ccss, phtml + ghtml + chtml, pjs + gjs + cjs)

    # ── captions
    cap_html, cap_js = '', ''
    n = 0
    allchunks = []
    for s in sents:
        chs = chunks(s['text'])
        cw = [max(len(c.split(' ')), 1) for c in chs]
        tot = sum(cw) or 1
        span = max(s['t1'] - s['t0'], 0.4)
        acc = 0.0
        for c, wgt in zip(chs, cw):
            a = s['t0'] + span * acc / tot
            b = s['t0'] + span * (acc + wgt) / tot
            acc += wgt
            allchunks.append([a, b, c])
    for i, (a, b, t) in enumerate(allchunks):
        n += 1
        st = r(max(0.05, a - 0.07))
        nx = allchunks[i + 1][0] if i + 1 < len(allchunks) else D - 0.1
        en = r(min(nx - 0.09, b + 0.5))
        if en - st < 0.25:
            en = st + 0.25
        cap_html += ('    <div id="c%d" class="c-cap clip" data-start="%s" data-duration="%s" data-track-index="1">'
                     '<div id="c%d-in" class="c-in">%s</div></div>\n' % (n, st, r(en - st), n, esc(t)))
        cap_js += ('      tl.fromTo("#c%d-in", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, %s);\n'
                   '      tl.to("#c%d-in", { opacity: 0, duration: 0.1, ease: "power2.in" }, %s);\n'
                   % (n, st, n, r(en - 0.11)))
    cap = scene('cap',
                FONTS + '\n    .c-cap { position: absolute; left: 190px; width: 1540px; bottom: %dpx; text-align: center; }\n'
                '    .c-in { opacity: 0; font: 500 52px/1.4 "AU Sans", sans-serif; color: #fff; text-wrap: balance; text-shadow: 0 0 5px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.9); }' % (BAR + 18),
                cap_html, cap_js)

    # ── overlay: chapter cards live in pic; ovl holds evidence-pill slots (cards already above)
    ovl = scene('ovl', FONTS + '\n    .o-tag { position: absolute; left: 64px; top: 21px; height: 64px; }',
                '    <div id="g0" class="o-tag clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n', '')

    audio = [
        {'id': 'vo', 'src': 'assets/vo/%s.mp3' % cid, 'start': 0, 'dur': r(D - 0.02), 'vol': 1},
        {'id': 'bed', 'src': 'assets/bed.mp3', 'start': 0, 'dur': r(D - 0.02), 'vol': 1},
    ]
    html = index('AU Ep01 %s %s' % (cid, TITLES.get(cid, '')), D,
                 [{'id': 'pic'}, {'id': 'ovl'}, {'id': 'cap', 'kind': 'captions'}], audio)

    out = os.path.join(HERE, cid)
    os.makedirs(os.path.join(out, 'compositions'), exist_ok=True)
    open(os.path.join(out, 'index.html'), 'w').write(html)
    open(os.path.join(out, 'compositions', 'pic.html'), 'w').write(pic)
    open(os.path.join(out, 'compositions', 'ovl.html'), 'w').write(ovl)
    open(os.path.join(out, 'compositions', 'cap.html'), 'w').write(cap)
    json.dump({'$schema': 'https://hyperframes.heygen.com/schema/hyperframes.json',
               'registry': 'https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry',
               'paths': {'blocks': 'compositions', 'components': 'compositions/components', 'assets': 'assets'},
               'media': {'autoProxy': True}}, open(os.path.join(out, 'hyperframes.json'), 'w'), indent=2)
    json.dump({'id': 'au-ep01-' + cid.lower(), 'name': 'AU Ep01 ' + cid,
               'createdAt': '2026-12-17T12:00:00.000Z'}, open(os.path.join(out, 'meta.json'), 'w'), indent=2)
    link = os.path.join(out, 'assets')
    if os.path.islink(link) or os.path.exists(link):
        if os.path.islink(link):
            os.unlink(link)
        else:
            shutil.rmtree(link)
    os.symlink(os.path.relpath(os.path.join(V2, 'assets'), out), link)
    print('%s: %.2fs, %d pictures, %d captions, cards=%d' %
          (cid, D, len(shots), n, chtml.count('k-card') // 2))

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('-')]
    for cid, c0, plates in CLIPS:
        if args and cid not in args:
            continue
        build(cid, c0, plates)
