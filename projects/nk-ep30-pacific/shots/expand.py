#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP30 picture code. Every picture is an illustration made for this film; none is a photograph of a real flight, airline or person.
The flight and its passenger are illustrative: aircraft carry no airline markings, every person is an invented figure seen from
behind or from far away, screens are blank or out of focus. No picture shows an accident or an emergency. No picture carries
writing or a map; every map, route, distance, name and number is drawn in code in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no signboards, no logos, no airline markings, no watermark, no map, no flags"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic still from a documentary film, photographed on 35mm anamorphic lenses with natural light, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {}
LOOK = {
 "J": ("the flight, today", "A present-day long-haul flight: a modern twin-engine wide-body airliner in plain white without any markings, or its cabin; soft natural light; any person an invented figure seen only from behind or from far away; any screen blank or out of focus"),
 "O": ("ocean, islands and sky", "The open Pacific: sea, cloud and remote islands in clear natural light, nobody close to the camera"),
 "H": ("an earlier time", "A historical scene of the period named, with aircraft, ships and things of that period carrying no markings, every person an invented figure seen from behind or from far away, the muted colour of old film"),
 "X": ("one object", "A still life: the things alone on a dark table, a single source of soft warm light, deep shadows, fine detail, nothing that can be read, no faces"),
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
                 "file": f"EP30_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP30 பசிபிக் மேல விமானம் பறக்காதா?: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of a real flight. Aircraft carry no airline markings. "
      "**No picture shows a real person**; every figure is invented and seen from behind or from far away. No accident, no emergency. "
      "No writing and no map in any picture: every map, route, distance, name and number is drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
