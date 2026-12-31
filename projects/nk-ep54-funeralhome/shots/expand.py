#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP54 picture code. Kinds of picture:
- G: a place or a thing as it might have looked, generated for this film in the series style
  (a realistic documentary still). People only far away and from behind; no face.
Rules of this film:
- EVERY GENERATED PICTURE CARRIES THE NOTE "உருவாக்கின படம்" ON SCREEN (film/gen.mjs, LIKE), and the voice says in N01
  that the pictures are not photographs from the excavation. The shaft, the chamber, the cups, the mask are likenesses.
- No generated face of any real person (the excavator is a figure far away, seen from behind; no likeness is attempted).
- No writing of any kind in a generated picture. Where a cup's ink label is the subject, the prompt asks for worn brush
  strokes that cannot be read: a generated picture must not pass for a real inscription.
- No body, no unwrapped mummy, nothing of the work on a body: coffins and sarcophagi are closed.
- Look A (an artefact with a face: the silver mask) drops "no faces visible" from the prompt; no person is shown.
- A generated picture is never offered as proof; counts and findings stand on plates with their grade."""
import json, collections, os, re
NOPE = "no faces visible, no close figures, no blood, no writing, no captions, no lettering, no numbers, no signature, no logos, no watermark, nothing modern unless the subject asks for it"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "key subjects kept well clear of all four edges"
# 17 Dec 2026, the user: the picture style stays the series style (as in EP46 and before). The aquatint prints of the first try are dropped.
STYLE = "Cinematic colour still from a historical documentary film, photographic realism, natural colours, physically plausible light, not a painting, not a cartoon"
TAIL = STYLE + ", " + NOPE + ", " + FRAME + ", " + CROP
TAIL_A = STYLE + ", " + NOPE.replace("no faces visible, no close figures", "no people") + ", " + FRAME + ", " + CROP
CAST = {}
LOOK = {
 "G": ("a place or a thing, generated", "Documentary photography in natural light, no person shown close, no face"),
 "A": ("an artefact, generated", "Documentary photography of an object, no person shown"),
 "M": ("a diagram drawn in code", ""),
 "W": ("a reproduction of a work of the period", ""),
 "D": ("a detail of a reproduction, filling the frame (shots/details.tsv)", ""),
}
lines = json.load(open("script/lines.json", encoding="utf8"))
cap = {(l["clip"], l["q"]): l["cap"] for l in lines}
rows, per, names = [], collections.Counter(), collections.Counter()
for raw in open("shots/shots.txt", encoding="utf8"):
    raw = raw.strip()
    if not raw or raw.startswith("#"): continue
    clip, q, name, look, subj = raw.split("|", 4)
    subj = re.sub(r"\{([A-Z]+)\}", lambda m: CAST[m.group(1)], subj)
    q = int(q); per[(clip, q)] += 1; names[name] += 1
    assert (clip, q) in cap, (clip, q)
    n = len(rows) + 1
    L = LOOK[look]
    row = {"n": n, "clip": clip, "q": q, "k": per[(clip, q)] - 1, "name": name, "look": look,
           "file": f"EP54_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    elif look == "M": row["map"] = subj; row["prompt"] = "MAP, drawn in code: film/maps.mjs, " + subj
    elif look == "D": row["of"] = int(subj.split(":")[0].split()[-1]); row["prompt"] = "DETAIL, not generated: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + (TAIL_A if look == "A" else TAIL)
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] in "WD"); nm = sum(1 for r_ in rows if r_["look"] == "M")
md = [f"# EP54 மம்மி செஞ்ச பட்டறை கிடைச்சது: shot list\n\n{len(rows)} pictures, all generated in the series style (realistic documentary stills). File names carry the running number.\n",
      "Rules: **every generated picture carries the note “உருவாக்கின படம்”**; **no generated face of a real person**; **no writing in any picture** (a cup's ink label is asked for as worn strokes that cannot be read); **no body, nothing of the work on a body**.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items() if k in "GA") + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
