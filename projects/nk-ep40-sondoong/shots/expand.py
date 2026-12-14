#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP40 picture code. The film walks through a real cave (Hang Sơn Đoòng, Vietnam) that we have not seen and have no pictures of
our own of. Every picture is an ILLUSTRATION generated for this film from the explorers' written description (Limbert and
others, 2016): none is a photograph of the cave, and none copies a published photograph. The film says so on screen (a small
mark on every generated picture, film/gen.mjs) and in the description. The measured things (the long section, the cross-sections
against the Thanjavur vimana, the figures) are drawn in code (film/fx.mjs).
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No face of a real person: Hồ Khanh, the cavers, the divers and the porters are small figures, seen from behind or far away.
- People in the cave are tiny, for scale; the cave is the subject.
- No writing in any generated picture, no map, no sign, no logo of the tour operator or of any maker of equipment.
- Nothing that the sources do not describe: no dinosaur, no invented animal, no crystal fantasy cave, no glowing colours."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no numbers, no readable text on any equipment, clothing, paper or sign, no logos, no brand names, no watermark, no recognisable face of any real person, no fantasy creatures, no dinosaurs, no glowing crystals, no artificial coloured lighting, no flags, no nudity, no blood"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a natural-history documentary film, photographed on 35mm anamorphic lenses, photographic realism, natural colours, not a painting, not a cartoon, not a fantasy illustration, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "KARST": "the limestone karst mountains of central Vietnam near the border with Laos: steep grey limestone cliffs and ridges smothered in dense dark-green tropical rainforest, low cloud caught on the ridges",
 "FOREST": "dense tropical rainforest on limestone: huge buttressed trees, lianas, ferns, wet leaves, sharp grey limestone outcrops between the roots",
 "CAVERS": "cave explorers in mud-stained caving oversuits and helmets with headlamps, seen only from behind or small and far away so that no face is visible",
 "TINY": "tiny human figures with headlamps, seen from very far away, no bigger than grains of rice against the rock, giving the scale",
 "VAST": "a colossal natural limestone cave passage more than a hundred and fifty metres high and more than a hundred metres wide, its roof and far walls fading into darkness, huge fallen boulders the size of houses on the floor",
 "KHANH": "a slim young Vietnamese forest man of the year 1990 in a faded shirt, rolled trousers and plastic sandals, a cloth bag over his shoulder and a machete at his belt, seen only from behind",
}
LOOK = {
 "J": ("the jungle outside", "The forest and the rock in natural daylight or rain, people only small or from behind, no face shown"),
 "C": ("inside the cave, in the dark", "The only light comes from the explorers' headlamps and hand lamps: warm small pools of light in an immense darkness, wet rock, real limestone colours (grey, brown, cream), people tiny for scale, no face shown"),
 "D": ("inside the cave, under a hole in the roof", "Daylight falls into the cave through a collapsed section of the roof far above: shafts of sunlight in damp air, green plants where the light reaches and bare dark rock where it does not, people tiny for scale, no face shown"),
 "X": ("a close view", "A close view in the light of one lamp: fine detail of rock, water or equipment, deep shadows, nothing that can be read, no faces"),
 "W": ("a reproduction (a document or a photograph of a real place)", ""),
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
           "file": f"EP40_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] == "W")
md = [f"# EP40 உலகின் மிகப் பெரிய குகை: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated illustrations and {nw} reproductions. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: **every picture is an illustration generated for this film from the explorers' written description; none is a photograph of Hang Sơn Đoòng and none copies a published photograph.** "
      "**No face of a real person**: Hồ Khanh, the cavers, the divers and the porters are small figures seen from behind or far away. "
      "**No writing in any generated picture**; the long section, the cross-sections and the figures are drawn in code (film/fx.mjs). "
      "**Nothing the sources do not describe**: no invented animal, no fantasy colours.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
