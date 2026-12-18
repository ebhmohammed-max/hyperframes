#!/usr/bin/env python3
"""Where does a plate's sentence time (film/fx.mjs, U) differ between the old estimate (share of letters, snapped to a phrase)
and the aligned start of that sentence (narration/align.json, `un`)?   python3 tools/utimes.py [min difference, default 0.6]
Prints every sentence index a plate uses (at, xat, fat, from, until) whose two times differ by more than that."""
import json, re, sys
MIN = float(sys.argv[1]) if len(sys.argv) > 1 else 0.6
L = json.load(open("script/lines.json", encoding="utf8")); A = json.load(open("narration/align.json", encoding="utf8"))
def refs(fx):
    out = []
    for k in ("doc", "acct", "pair", "quote"):
        P = fx.get(k)
        if not P: continue
        for key in ("from", "until", "fat"):
            if P.get(key) is not None: out.append((k + "." + key, P[key]))
        if k == "doc": out += [("doc.row", r[1]) for r in P["rows"] if len(r) > 1 and r[1] is not None]
        if k == "acct":
            for side in ("a", "b"):
                for e in P.get(side, []):
                    if len(e) > 1 and e[1] is not None: out.append(("acct.at", e[1]))
                    if len(e) > 2 and e[2] is not None: out.append(("acct.xat", e[2]))
        if k == "pair": out += [("pair.at", x) for x in (P["at"] if isinstance(P.get("at"), list) else [P.get("at")]) if x is not None]
    st = fx.get("stat")
    if st:
        for s in (st if isinstance(st[0], list) else [st]):
            if len(s) > 3 and s[3] is not None: out.append(("stat.at", s[3]))
    return out
def old(a, text, i):
    S = [x for x in re.split(r"(?<=[.?!:])\s+", text) if x]; k = min(int(i), len(S) - 1); f = i - int(i)
    tot = sum(len(x) + 1 for x in S); off = sum(len(x) + 1 for x in S[:k]) + f * len(S[k])
    est = a["a0"] + (a["a1"] - a["a0"]) * off / tot
    near = None if f else next(iter(sorted((p[0] for p in a["ph"] if abs(p[0] - est) < 1.3), key=lambda t: abs(t - est))), None)
    return near if near is not None else est
def new(a, text, i):
    S = [x for x in re.split(r"(?<=[.?!:])\s+", text) if x]; k = min(int(i), len(S) - 1); f = i - int(i)
    Un = [x.strip() for x in re.split(r"(?<=[.?!…])\s+", text) if x.strip()]
    if len(Un) != len(a["un"]): return None
    off = sum(len(x) + 1 for x in S[:k]) + f * len(S[k]); c = 0
    for j, u in enumerate(Un):
        if off < c + len(u) + 1 or j == len(Un) - 1:
            t0, t1 = a["un"][j]; g = max(0.0, (off - c) / max(1, len(u)))
            if g < 1e-6: return t0
            est = t0 + (t1 - t0) * g
            if f: return est
            near = sorted((p[0] for p in a["ph"] if t0 < p[0] < t1 and abs(p[0] - est) < 1.3), key=lambda t: abs(t - est))
            return near[0] if near else est
        c += len(u) + 1
n = bad = 0
for l in L:
    fx = l.get("fx")
    if not fx: continue
    a = A[l["clip"]]["lines"][l["q"]]; text = l.get("say") or l["cap"]
    for name, i in refs(fx):
        n += 1; o = old(a, text, i); w = new(a, text, i)
        if w is None: print(l["clip"], l["q"], "UNITS DIFFER", len(a["un"])); continue
        if abs(o - w) > MIN: bad += 1; print(f"{l['clip']} q{l['q']} {name} {i}: old {o:.2f} new {w:.2f} diff {o - w:+.2f}")
print(n, "references,", bad, "differ by more than", MIN)
