#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP38 picture code. Two kinds of picture:
- looks P, S, X, H: illustrations generated for this film. None is a photograph of the dig, of the finds or of the people; a
  generated town, ditch or house is a reconstruction drawn for the eye, not what the archaeologists photographed.
- look W: a reproduction of something real: a map, a book page, an engraving or a drawing of the time (1585-1624), a museum
  object, or a photograph of the place today. A W row is never generated: its "prompt" is the search line used to find the file,
  and the page it came from is recorded in shots/works.tsv. On screen a W picture carries its maker, date and collection.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No generated face of a real person: Wahunsenacawh (Powhatan), Pocahontas, John Smith, Newport, the Ripleys and the
  archaeologists are never generated as portraits. A figure is a hand, a sleeve, a back, or a shape far away.
- No human remains and no burial shown or generated (the site holds a child's burial; the film does not go there).
- Virginia Algonquian people and their town as the sources describe them: houses of bent saplings covered with reed mats or
  bark, dugout canoes, deerskin mantles. Never tipis, feather war bonnets, totem poles, horses or log cabins.
- No violence shown. No writing in any generated picture: maps, dates and lists are drawn in code in the edit (film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no numbers, no readable text on any paper, sign, tag or screen, no watermark, no recognisable portrait of any real person, no human bones, no graves, no nudity, no blood, no tipis, no feather headdresses, no totem poles, no horses"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "TOWN": "a Virginia Algonquian town of about 1600 on the low bank of a wide tidal river: long barrel-roofed houses with rounded ends, built of bent saplings and covered with woven reed mats and sheets of bark, thin smoke rising from the roofs, small garden plots between the houses, dugout log canoes drawn up on the shore, tall oak and pine woods behind",
 "PEOPLE": "Virginia Algonquian people of about 1600, wrapped in long fringed deerskin mantles, dark hair, seen only from behind or small and far away so that no face is visible",
 "ENGLISH": "English men of 1607 in plain wool doublets and breeches, a few in steel morion helmets and breastplates, seen only from behind or far away so that no face is visible",
 "DIG": "a modern archaeological excavation in a flat grassy farm field near a wide tidal river in coastal Virginia: neat square trenches with straight vertical walls cut into yellow-brown clay, string lines and wooden pegs, trowels, buckets, wooden sieve frames, summer light",
 "CREW": "students and archaeologists in sun hats and plain work clothes, seen only from behind or far away so that no face is visible",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, people only small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene", "A scene with correct dress and buildings for its time; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly, nobody recognisable"),
 "X": ("one object", "A still life: the things alone, a single source of soft light, deep shadows, fine detail, every paper blank or turned away, nothing that can be read, no faces"),
 "H": ("hands", "Only hands and sleeves in the frame, no face and no head, soft light, shallow depth of field"),
 "W": ("a reproduction (map, book, engraving, drawing, museum object or photograph of the place)", ""),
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
md = [f"# EP38 வெரோவோகோமோகோ: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated illustrations and {nw} reproductions (look W: maps, book pages, engravings and drawings of 1585-1624, a museum object, photographs of the place). File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: a generated picture is an illustration made for this film, not a photograph of the dig, the finds or the people. "
      "**No generated face of a real person**: a figure is a hand, a sleeve, a back or a shape far away. "
      "**No human remains, no burial.** The town and its people as the sources describe them (mat-covered houses, dugout canoes, deerskin mantles), never tipis or feather bonnets. "
      "**No violence shown.** No writing in any generated picture: maps, dates and lists are drawn in code (film/fx.mjs), not generated. Sources of the reproductions: `shots/works.tsv`.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
