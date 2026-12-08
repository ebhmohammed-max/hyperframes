#!/usr/bin/env python3
# Per line of a clip: start and end in the rendered film (lead added), the fx kinds, the reuse pictures, the caption start.
# Last line: frame times for tools/frames.py (two or three per line).
#   python3 tools/pl.py N31 N32       (run from the project folder; needs narration/align.json and script/lines.json)
import json, sys
YEAR = [c["id"] for c in json.load(open("script/clips.json", encoding="utf-8")) if c.get("title")]  # clips that open with a chapter card
A = json.load(open("narration/align.json", encoding="utf-8"))
L = json.load(open("script/lines.json", encoding="utf-8"))
for c in sys.argv[1:]:
    lead = 4.65 if c in YEAR else 0.4
    print(f"{c}  lead {lead}  narration {A[c]['dur']:.1f} s")
    ts = [2.0] if lead > 1 else []
    for a in A[c]["lines"]:
        l = next(x for x in L if x["clip"] == c and x["q"] == a["q"])
        fx = l.get("fx") or {k: v for k, v in l.items() if k not in ("clip", "slug", "q", "say", "cap")}
        kinds = []
        if "reg" in fx: kinds.append(fx["reg"][0] + (f" from {fx['regFrom']}" if "regFrom" in fx else "") + (f" until {fx['regUntil']}" if "regUntil" in fx else ""))
        if "stat" in fx: kinds.append("stat")
        if "reuse" in fx: kinds.append("reuse " + ",".join(fx["reuse"]))
        s, e = a["a0"] + lead, a["a1"] + lead
        print(f"  {a['q']}: {s:6.1f}-{e:6.1f}  {'; '.join(kinds):60s} {l['cap'][:50]}")
        n = 3 if ("reg" in fx or e - s > 13) else 2
        ts += [round(s + (e - s) * (i + 0.7) / n, 1) for i in range(n)]
    print("  frames:", " ".join(str(t) for t in ts))
