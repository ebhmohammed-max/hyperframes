#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP33 picture code. Every picture is an illustration made for this film; none is a photograph of the time and none copies one.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- Nobody is shown as Jesus (Isa), at any age: no figure, no silhouette, no painting or statue of him. No prophet and no founder of
  a faith is shown. Buddhist, Hindu, Christian and Muslim places are shown as places, with respect, never as a joke.
- No real person's face: the writers, the travellers, the lama and the swami are invented figures seen from behind, from far away
  or in shadow.
- No writing in any picture (books and manuscripts are closed, blank or too far to read); titles, years, quotations, the shelf and
  the maps are drawn in code in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no readable text on any book or page, no watermark, no map, no modern objects, no halo, no figure of Jesus or of any prophet, no crucifix"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a historical documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "TRAV": "a European traveller of the 1880s in a long dark travelling coat and a fur cap, seen only from behind, his face never visible",
 "LAMA": "an elderly Tibetan Buddhist monk in maroon and saffron robes, seen only from behind or in deep shadow, his face never visible",
 "PROF": "a European scholar of the 1890s in a dark frock coat, seen only from behind, his face never visible",
 "SWAMI": "an Indian Hindu monk of the 1920s in plain ochre robes and a shawl, seen only from behind, his face never visible",
 "GOMPA": "a large whitewashed Tibetan Buddhist monastery of many storeys with dark red upper walls and flat roofs, built against a bare brown mountainside in Ladakh",
 "PECHA": "a Tibetan loose-leaf manuscript: a stack of long narrow pages held between two carved wooden boards and wrapped in yellow cloth, closed",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, buildings whole and in use as they were at that time, any people small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene with people", "A scene with the clothing and objects of its time; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly"),
 "A": ("the ancient world", "The first century: stone, timber, linen and wool, oil lamps, no glass windows, no printed books; warm dusty light; any people small and far away, no face shown, nobody singled out as a holy figure"),
 "X": ("one object", "A still life: the things alone on a dark wooden table, a single source of soft warm light, deep shadows, fine detail, every book closed or its pages blank, nothing that can be read, no faces"),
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
                 "file": f"EP33_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP33 இயேசு இந்தியாவுக்கு வந்தாரா?: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of the time and none copies one. "
      "**Nobody is shown as Jesus (Isa)**, and no prophet or founder of a faith is shown. **No real person's face**: every figure is invented and seen from behind, from far away or in shadow. "
      "No writing in any picture: titles, years, quotations, the shelf and the maps are drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
