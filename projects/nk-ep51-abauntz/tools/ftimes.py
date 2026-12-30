#!/usr/bin/env python3
"""Times for tools/frames.sh: the chapter card, the end of every line, and the middle of every line whose plate has `until`
(such a plate is gone by the end of its line).   bash tools/frames.sh N11 _fr_E42_N11 $(python3 tools/ftimes.py N11)"""
import json, sys
c = sys.argv[1]
A = json.load(open("narration/align.json", encoding="utf8"))[c]["lines"]; L = [l for l in json.load(open("script/lines.json", encoding="utf8")) if l["clip"] == c]
card = bool(next(x for x in json.load(open("script/clips.json", encoding="utf8")) if x["id"] == c)["title"]); lead = 5.85 if card else 0.4
ts = [3.0] if card else []
for l in L:
    a = A[l["q"]]; fx = l.get("fx") or {}
    P = fx.get("doc") or fx.get("acct") or fx.get("pair") or fx.get("quote")
    if P and P.get("until") is not None:
        S = len(a["un"]); k = min(int(P["until"]), S - 1)
        ts.append(round(lead + a["un"][k][0] - 0.9, 1))  # just before the plate goes
    ts.append(round(lead + a["a1"] - 0.4, 1))
print(" ".join(str(t) for t in sorted(set(ts))))
