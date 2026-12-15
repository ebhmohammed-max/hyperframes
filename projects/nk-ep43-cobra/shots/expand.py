#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP43 picture code. The film is about a reward scheme of British India (1870s) and a story told about it. Two kinds of picture:
- G: a place or a thing, generated for this film (a desk, a veranda, a records room, a snake in the grass): no person is shown
  close, no face.
- W: a reproduction of a plate or photograph published in the period (shots/works.tsv says which, where the file came from and
  why it may be used). Shown whole on a dark mat, nothing drawn on it. D: a closer look at part of such a work.
The story sheet, the maps, the counts and the cuttings are drawn in code (film/story.mjs, film/maps.mjs, film/fx.mjs).
Rules of this film:
- No generated face of any real person: Fayrer is seen only in a portrait made in his lifetime.
- No writing in any generated picture: no newspaper in the film is a picture; the quoted lines are plates set in type by the film.
- No picture of a snake being killed, of a bite or of a body. No picture that shows the breeding the film finds no proof of."""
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
           "file": f"EP43_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    elif look == "D": row["of"] = int(subj.split(":")[0].split()[-1]); row["prompt"] = "DETAIL, not generated: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] in "WD")
md = [f"# EP43 நாகப்பாம்புக்குப் பரிசு: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated pictures of places and things and {nw} reproductions of works of the period. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: **no generated face of a real person**; **no writing in any generated picture**; **no picture of killing, of a bite, or of the breeding the film finds no proof of**.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
