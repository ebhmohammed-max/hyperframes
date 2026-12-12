#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP27 picture code. Every picture is made for this film; none is a record or a photograph of 1911. No picture shows the face of a
real person: Vincenzo Peruggia is an invented figure seen strictly from behind ({VP} in the white smock, {VS} in his suit in
Florence), and so are Beroud, Apollinaire, Picasso, Geri, Poggi and the policemen. The Mona Lisa is never drawn: where the painting
is in view it is far away, turned to the wall, wrapped, hidden by a body, or out of focus. No picture carries readable writing;
names, dates, numbers and sources are set in the edit (film/fx.mjs, film/case.mjs)."""
import json, collections, os, re
NOPE = "no signboards, no logos, no brand names, no lettering of any kind"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key action stay clear of the top and bottom edges"
ART = "any painting in view is far away, turned away, covered or out of focus so that its subject cannot be made out"
TAIL = "Cinematic film still from a period crime drama, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people and real places, photographic realism, not a painting, not a cartoon, " + ART + ", " + NOPE + ", " + FRAME + ", " + CROP
BACK = "seen strictly from behind so that no part of his face is visible,"
CAST = {
 "VP": "an invented short, slight man of about thirty with dark hair, in a white knee-length workman's smock over dark trousers, " + BACK,
 "VS": "an invented short, thin man of about thirty with dark hair, in a modest dark suit and a hat, " + BACK,
}
LOOK = {
 "P": ("Paris, 1911 to 1914", "Paris in 1911: the clothes, hats and uniforms of that year, daylight through tall windows and glass roofs, the muted colour of early colour photography, " + NOPE),
 "F": ("Florence, 1913 and 1914", "Florence, Italy, in the winter of 1913: the clothes and rooms of that year, pale stone and warm low light, muted colour, " + NOPE),
 "X": ("one object", "A still life: the objects on a plain surface in a quiet room, a single source of soft light, deep shadows, no people's faces, " + NOPE),
 "M": ("today", "A museum in the present day: soft even light, ordinary visitors in everyday clothes seen only from behind, " + NOPE),
 "O": ("an image for an idea", "A plain, real-looking photograph, muted colour, " + NOPE),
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
                 "file": f"EP27_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + (L[1] + ". " if L[1] else "") + (L[2] if len(L) > 2 else TAIL)})
bad = 0
if os.path.exists("shots/counts.json"):
    for clip, cs in json.load(open("shots/counts.json")).items():
        for q, c in enumerate(cs):
            if per[(clip, q)] != c: bad += 1; print("count", clip, q, "want", c, "have", per[(clip, q)])
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP27 காலி சுவர்: மோனா லிசா திருட்டு, 1911: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a record or a photograph of 1911. **No picture shows the face of a real person**: "
      "Peruggia and every other named person are invented figures seen from behind. **The Mona Lisa is never drawn**: where the painting is in view "
      "it is far away, turned, wrapped, hidden or out of focus. No readable writing in any picture; every name, date, number and source is set in the edit. "
      "Plans, timelines, the evidence board, the fingerprint card and the maps are drawn in code (film/case.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
