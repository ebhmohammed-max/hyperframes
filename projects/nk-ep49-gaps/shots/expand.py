#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP49 picture code. Kinds of picture:
- G: a place or a thing as it might have looked, generated for this film in the series style
  (a realistic documentary still, as in EP46 and before). People only far away and from behind, no face.
- M: a chart drawn in code (film/maps.mjs), rendered to a still by tools/mapgen.mjs. The charts carry no political borders.
Rules of this film:
- No writing of any kind in a generated picture, and that includes every ancient script: no generated Brahmi, cuneiform that can
  be read, hieroglyphs, Indus signs or Syriac. A generated "inscription" would be a forgery of the very evidence the film is about.
  Where a script must be seen, the film sets the real letters in type (Brahmi) or draws a plain diagram and names it as a drawing.
- No generated lidar image, newspaper page or DNA read-out: these are drawn in code as diagrams.
- No generated face of any real person. No human remains.
- A generated picture is never offered as proof; where the voice speaks of a find, the plate carries the claim.
- Real places (the Delhi pillar, Sanchi, Hattusa, Mohenjo-daro, Angkor Wat) are likenesses, not photographs of the place."""
import json, collections, os, re
NOPE = "no faces visible, no close figures, no blood, no writing, no captions, no lettering, no numbers, no signature, no logos, no watermark, nothing modern unless the subject asks for it"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
# 17 Dec 2026, the user: the picture style stays the series style (as in EP46 and before). The aquatint prints of the first try are dropped.
STYLE = "Cinematic colour still from a historical documentary film, photographic realism, natural colours, physically plausible light, not a painting, not a cartoon"
TAIL = STYLE + ", " + NOPE + ", " + FRAME + ", " + CROP
CAST = {}
LOOK = {
 "G": ("a place or a thing, generated", "Documentary photography in natural light, no person shown close, no face"),
 "M": ("a chart drawn in code (film/maps.mjs)", ""),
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
           "file": f"EP49_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    elif look == "M": row["map"] = subj; row["prompt"] = "MAP, drawn in code: film/maps.mjs, " + subj
    elif look == "D": row["of"] = int(subj.split(":")[0].split()[-1]); row["prompt"] = "DETAIL, not generated: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] in "WD"); nm = sum(1 for r_ in rows if r_["look"] == "M")
md = [f"# EP49 வரலாற்றுல இருந்த இடைவெளிகள்: shot list\n\n{len(rows)} pictures so far: {len(rows) - nw - nm} generated prints of places and things, {nm} charts drawn in code and {nw} reproductions of works of the period. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: **no generated face of a real person**; **no writing in any generated picture**; **the maps carry no political borders**.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
