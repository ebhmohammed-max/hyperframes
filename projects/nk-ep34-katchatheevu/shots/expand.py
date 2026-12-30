#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP34 picture code. Every picture is an illustration made for this film; none is a photograph of the island, of the feast or of
any event, and none copies one.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No real person's face and no politician, living or dead: every figure is invented and seen from behind, from far away or in shadow.
- No national flag, no uniform, no naval or police insignia, no weapon, and no scene of an arrest: the pictures show boats, nets,
  the sea, the island and paper, never an incident.
- The church is shown as a place, with respect: a plain white building with a simple cross; no statue or painting of a saint and no
  figure of Jesus.
- No writing in any picture and no map: the agreement, its articles, the line, the maps and all figures are drawn in code in the
  edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no readable text on any paper, book, boat or sign, no watermark, no map, no national flag, no uniform, no insignia, no weapon, no statue, no painting of a holy figure"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "ISLE": "a very small, low, flat tropical island of white coral sand, grey coral rock and thorn scrub, with no tree taller than a bush and no fresh water",
 "CHURCH": "a single small plain whitewashed church with a red tiled roof and a simple cross on its gable, standing alone, with no statue",
 "TRAWL": "a mechanised wooden fishing trawler of the Tamil Nadu coast, about fifteen metres long, with a small wheelhouse at the stern and a winch, its hull painted blue and red, carrying no flag",
 "VALLAM": "a small open fibreglass fishing boat with an outboard motor, of the kind used on the northern coast of Sri Lanka, carrying no flag",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, as it is today, any people small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene with people", "Ordinary people of the Tamil coasts today in everyday clothes (saris, shirts, lungis, sarongs); every person an invented figure seen from behind, from far away or in shadow, no face shown clearly, nobody in uniform"),
 "H": ("an office of the past", "A government office of its time: teak furniture, ceiling fans, shuttered windows, paper and ink; every person an invented figure seen from behind or from far away, no face shown, nobody recognisable"),
 "X": ("one object", "A still life: the things alone on a dark wooden table, a single source of soft warm light, deep shadows, fine detail, every paper blank or turned away, nothing that can be read, no faces"),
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
    rows.append({"n": n, "clip": clip, "q": q, "k": per[(clip, q)] - 1, "name": name, "look": look,
                 "file": f"EP34_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP34 கச்சத்தீவு: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of the island, the feast or any event, and none copies one. "
      "**No real person's face and no politician**: every figure is invented and seen from behind, from far away or in shadow. "
      "**No flag, no uniform, no weapon, no scene of an arrest.** The church is shown as a place: no statue, no figure of Jesus or of a saint. "
      "No writing and no map in any picture: the agreement, the line and the maps are drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
