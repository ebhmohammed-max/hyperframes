#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  $PY shots/expand.py
EP01 picture code. Every picture is an illustration made for this film; none is a photograph of the time and none copies one.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No real person's face: researchers, diggers and haulers are invented figures seen from behind, from far away, in shadow,
  or not shown at all. No face is shown clearly anywhere in the film.
- No writing in any picture (pages blank, notebooks closed or blank, nothing readable); titles, years, maps, verdict cards
  and evidence tags are drawn in code in the edit (film/reg.mjs), not generated.
- No modern objects or clothing; Neolithic people are always small and distant."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no readable text on any page or object, no watermark, no map, no modern objects, no modern clothing, no cars, no fences, no signposts, no face shown clearly, no real person's face"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a historical documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "STONEHENGE": "the monument of Stonehenge on Salisbury Plain: a ring of enormous pale grey sarsen uprights carrying curved lintels, with smaller blue-grey bluestones set inside them, on open chalk grassland",
 "PRESELI": "the Preseli hills of west Wales: low moorland ridges of heather and green grass with grey dolerite outcrops and natural rock pillars, deep valleys beyond",
 "QUARRY": "a Neolithic stone quarry high on a Welsh hillside: a crag of prismatic grey rock pillars with a worked stone platform, spoil heaps, stone wedges and wooden levers left in place",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, whole as it was or is, any people small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene with people", "A scene with the tools and clothing of its time; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly"),
 "A": ("the ancient world", "Neolithic Britain and Wales: stone, timber, rope, hide and wood, no metal tools, no glass, no printed words; warm dusty or cold grey light; any people small and far away, no face shown"),
 "X": ("one object", "A still life: the things alone on a dark wooden table, a single source of soft warm light, deep shadows, fine detail, nothing that can be read, no faces"),
 "D": ("a close detail", "A close-up detail of the thing itself filling the frame, natural or single-source light, fine texture and grain, nothing that can be read, no faces"),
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
                 "file": f"EP01_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP01 ස්ටෝන්හෙන්ජ්: ඇවිදින ගල් — shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of the time and none copies one. "
      "**No real person's face**: every figure is invented and seen from behind, from far away or in shadow. "
      "**No writing in any picture**: titles, years, maps, verdict cards and evidence tags are drawn in code (film/reg.mjs), not generated. "
      "No modern objects; Neolithic people are always small and distant.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
