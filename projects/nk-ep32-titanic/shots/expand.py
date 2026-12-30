#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP32 picture code. Every picture is an illustration made for this film of April 1912; none is a photograph of the time and none
copies one. No real person is shown: every figure is invented and seen from behind, from far away or in shadow. The sinking is shown
wide and far: the ship, the boats, the rockets; nobody in the water, no bodies, no close view of fear. No picture carries writing,
a ship's name or a map; every message, chart, clock and number is drawn in code in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no ship's name, no watermark, no map, no modern objects, no people in the water, no bodies"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a historical documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "SHIP": "a very large ocean liner of 1912 with a long black hull, white upper decks, four tall buff-yellow funnels with black tops and two masts, with no name or lettering visible anywhere on it",
 "OP": "a young wireless operator of 1912 in a dark uniform jacket wearing headphones, seen only from behind, his face never visible",
 "OFF": "ship's officers of 1912 in dark double-breasted greatcoats and peaked caps, seen only from behind, their faces never visible",
}
LOOK = {
 "P": ("a place or a ship by day", "The North Atlantic and its ports in April 1912: the place itself in cold clear daylight, ships and buildings whole and in use as they were then, nobody close to the camera"),
 "S": ("a scene with people", "A scene of April 1912 with the clothing, uniforms and equipment of that time; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly"),
 "N": ("night at sea", "Night at sea in April 1912: a moonless sky crowded with stars, flat calm black water like glass, the only light from ships' own lamps and portholes, deep blue-black tones; nobody close to the camera, no face shown"),
 "X": ("one object", "A still life of 1912: the things alone on a dark wooden desk, a single source of soft warm lamplight, deep shadows, fine detail, every paper blank, nothing that can be read, no faces"),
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
                 "file": f"EP32_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP32 டைட்டானிக்: ஆறு எச்சரிக்கை: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of 1912 and none copies one. "
      "**No real person is shown**; every figure is invented and seen from behind, from far away or in shadow. The sinking is shown wide and far, with nobody in the water. "
      "No writing, no ship's name and no map in any picture: every message, chart, clock and number is drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
