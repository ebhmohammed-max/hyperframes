#!/usr/bin/env python3
"""SHOTLIST.md from shots/shots.txt, shots/works.tsv and shots/details.tsv.   python3 tools/shotlist.py"""
import csv, os
rows = [l.rstrip("\n").split("|", 4) for l in open("shots/shots.txt", encoding="utf8") if l.strip() and not l.startswith("#")]
W = {int(r["n"]): r for r in csv.DictReader(open("shots/works.tsv", encoding="utf8"), delimiter="\t")}
D = {int(r["n"]): r for r in csv.DictReader(open("shots/details.tsv", encoding="utf8"), delimiter="\t")}
LOOK = {"G": "generated view", "W": "reproduction on a mat", "D": "detail of a reproduction"}
o = ["# EP43 shot list", "",
     f"{len(rows)} pictures. Row number = picture number (`out/img/NNN.jpg`). Looks: **G** a place or a thing as it might have looked, generated, "
     "with no person close, no face and no writing; **W** a work of the time, shown whole on a dark mat with a credit line; **D** a closer window into such a work.",
     "No picture shows a killing, a bite or a snake being bred. No face of a real person is generated: Fayrer appears only in a photograph of his lifetime.", "",
     "| No. | Clip, line | Name | Look | Subject | File |", "|---|---|---|---|---|---|"]
for n, (clip, q, name, look, subj) in enumerate(rows, 1):
    have = "yes" if os.path.exists(f"out/img/{n:03d}.jpg") else "**to make**"
    o.append(f"| {n:03d} | {clip} q{q} | `{name}` | {look} | {subj.split('. Documentary')[0]} | {have} |")
o += ["", "## Reproductions: where each file came from", "",
      "| No. | Work | Collection | Source page of the file | Not checked, or weak |", "|---|---|---|---|---|"]
for n, r in sorted(W.items()):
    o.append(f"| {n:03d} | {r['work']} | {r['collection']} | {r['source page of the reproduction']} | {r['note']} |")
o += ["", "## Details", "", "| No. | Window into | Centre (x, y) | Width of the window | Enlargement |", "|---|---|---|---|---|"]
from PIL import Image
for n, r in sorted(D.items()):
    w = Image.open("works/src/" + r["src"]).size[0] if os.path.exists("works/src/" + r["src"]) else 0
    o.append(f"| {n:03d} | {r['src']} | {r['cx']}, {r['cy']} | {r['w']} | {'×%.2f' % (1920 / (float(r['w']) * w)) if w else 'source file absent'} |")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(o) + "\n"); print(len(rows), "rows")
