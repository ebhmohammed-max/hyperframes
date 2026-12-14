#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP42 picture code. The film is about real people and real events of 1526-1857. Two kinds of picture:
- G: a place, generated for this film (an empty throne, a plain, a staircase, a tomb): no person is shown close, no face.
- W: a reproduction of a painting or photograph of the period (shots/works.tsv says which, where it is kept and where the
  file came from). Shown whole on a dark mat, never cropped into, nothing drawn on it.
The family tree, the maps, the figures and the lists are drawn in code (film/tree.mjs, film/maps.mjs, film/fx.mjs).
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No generated face of any real person: the emperors are seen only in paintings of their own time or soon after.
- No writing in any generated picture.
- No picture of killing or of bodies."""
import json, collections, os, re
NOPE = "no faces visible, no close figures, no blood, no writing, no captions, no inscriptions, no calligraphy, no lettering, no numbers, no flags with symbols, no logos, no watermark"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a historical documentary film, photographic realism, natural colours, physically plausible light, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {}
LOOK = {
 "G": ("a place, generated", "Documentary photography in natural light, no person shown close, no face"),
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
           "file": f"EP42_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    elif look == "D": row["of"] = int(subj.split(":")[0].split()[-1]); row["prompt"] = "DETAIL, not generated: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] in "WD")
md = [f"# EP42 முகலாயப் பேரரசு: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated pictures of places and {nw} reproductions of works of the period. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: **no generated face of a real person**: the emperors are seen only in paintings of their own time or soon after (shots/works.tsv). "
      "**No writing in any generated picture**; the family tree, the maps, the figures and the lists are drawn in code. **No picture of killing.**\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
