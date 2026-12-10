#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP37 picture code. Every picture is an illustration made for this film; none is a photograph of the time, none shows the real
aircraft, the real ships or a real room, and none copies one.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No real person's face: the people of the story (Taylor, the crews, Kusche) are never shown as portraits. A figure is a hand,
  a sleeve, a back, or a shape far away.
- No crash, no explosion at close range, no bodies, no wreckage with people: the film says these things; the pictures show the
  aircraft or the ship before, the sea after, or a glow on the horizon.
- Nothing supernatural: no glowing triangle, no vortex, no strange light. The sea is an ordinary sea.
- No writing in any picture and no map: the triangle, the pins, the routes and all figures are drawn in code in the edit
  (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no readable text on any paper, book, box or sign, no watermark, no map, no flag, no recognisable portrait of any real person, no national insignia, no aircraft or ship markings, no blood, no violence, nothing supernatural"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "AVENGER": "dark sea-blue single-engine propeller torpedo bombers of the United States Navy of 1945, of the Grumman Avenger type, thick-bodied with a long glazed canopy and a small gun turret behind it, without any markings",
 "TUDOR": "a silver four-engine propeller airliner of the late 1940s with a tail wheel and a single tall fin, without any markings",
 "COLLIER": "a very large grey steel naval coal-carrying ship of the 1910s with a row of tall lattice coaling derricks along its deck like a row of gallows frames and two thin funnels side by side near the stern",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, people only small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene of the past", "A scene of its time with correct dress and architecture; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly, nobody recognisable"),
 "X": ("one object", "A still life: the things alone, a single source of soft warm light, deep shadows, fine detail, every paper blank or turned away, nothing that can be read, no faces"),
 "H": ("hands", "Only hands and sleeves in the frame, no face and no head, correct dress of the time, soft warm light, shallow depth of field"),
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
                 "file": f"EP37_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP37 பெர்முடா முக்கோணம்: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph of the time, and none shows the real aircraft, ships or rooms. "
      "**No real person's face**: a figure is a hand, a sleeve, a back or a shape far away. "
      "**No crash, no explosion at close range, no bodies. Nothing supernatural.** "
      "No writing and no map in any picture: the triangle, the pins and the routes are drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
