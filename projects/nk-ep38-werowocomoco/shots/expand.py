#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP38 picture code. Two kinds of picture:
- looks P, S, X, H: illustrations generated for this film. None is a photograph of the time and none copies a real room.
- look W: a work by Leonardo himself (painting, drawing, notebook page; all more than 500 years old), shown as a photographic
  reproduction. A W row is never generated: its "prompt" is the search line used to find the reproduction, and the page it came
  from is recorded in shots/works.tsv. On screen a W picture carries the name of the collection that holds the work.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No generated face of a real person: Leonardo, his family, his patrons and his pupils are never generated as portraits. A figure
  is a hand, a sleeve, a back, or a shape far away.
- No generated imitation of his works: a panel or sheet in a generated picture is blank, turned away or covered.
- No violence shown: the murder of 1478 and the hanging of 1479 are told; the only picture of the hanging is his own sketch.
- No writing in any generated picture: lines, dates, contracts and maps are drawn in code in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no readable text on any paper, book, panel or sign, no watermark, no map, no recognisable portrait of any real person, no copy of any famous painting or drawing, no nudity, no blood, nothing modern"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "DRESS": "Italian dress of the late fifteenth century: knee-length belted tunics, hose, soft caps, long plain cloaks",
 "OLDMAN": "an old man of the early 1500s with long white hair and a long white beard, in a long dark fur-collared robe and a soft dark cap, seen only from behind or far away so that his face is never visible",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, people only small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene of the past", "A scene of its time with correct dress and architecture; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly, nobody recognisable"),
 "X": ("one object", "A still life: the things alone, a single source of soft warm light, deep shadows, fine detail, every paper blank or turned away, nothing that can be read, no faces"),
 "H": ("hands", "Only hands and sleeves in the frame, no face and no head, correct dress of the time, soft warm light, shallow depth of field"),
 "W": ("a work by Leonardo, reproduced", ""),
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
           "file": f"EP38_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] == "W")
md = [f"# EP38 லியோனார்டோ டா வின்சி: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated illustrations and {nw} reproductions of Leonardo's own works (look W). File names carry the running number, narration clip and line.\n",
      "Rules: a generated picture is an illustration made for this film, not a photograph of the time. "
      "**No generated face of a real person**: a figure is a hand, a sleeve, a back or a shape far away. "
      "**No generated imitation of his works**: his paintings, drawings and notebook pages are shown only as reproductions of the real thing, with the collection named on screen (sources in `shots/works.tsv`). "
      "**No violence shown.** No writing in any generated picture: lines, dates, contracts and maps are drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
