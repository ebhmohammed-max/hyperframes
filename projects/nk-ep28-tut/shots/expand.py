#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP28 picture code. Every picture is made for this film; none is a photograph of 1922 and none is a photograph of the real object.
The objects are drawn after published descriptions and will differ from the real ones in detail; the film says so on its object cards
and in the description. No picture shows the face of a real person: Howard Carter ({HC}) and Lord Carnarvon ({LC}) are invented
figures seen strictly from behind, and so are the workmen, the officials and the young king. The king's body is never shown, nor are
the two children of box 317: only closed coffins and closed boxes. No picture carries modern writing; names, dates, numbers and
sources are set in the edit (film/fx.mjs, film/reg.mjs)."""
import json, collections, os, re
NOPE = "no modern writing, no captions, no labels, no signboards, no logos, no watermark"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic film still from a historical drama, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people and real places, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
BACK = "seen strictly from behind so that no part of his face is visible,"
CAST = {
 "HC": "an invented stocky man of about fifty in a rumpled pale linen suit and a soft felt hat, " + BACK,
 "LC": "an invented tall, thin man of about fifty-five in a long light overcoat and a wide-brimmed hat, leaning on a walking stick, " + BACK,
}
LOOK = {
 "E": ("the dig, 1922 to 1925", "Upper Egypt in the 1920s: a dry valley of pale limestone cliffs, hard sun and dust, Egyptian workmen in long robes and turbans seen from behind or far away, the muted colour of early colour photography, " + NOPE),
 "T": ("inside the tomb", "Inside a small rock-cut Egyptian tomb chamber as found in 1922: rough pale walls, thick dust, darkness lit by one warm lamp, gold catching the light, nobody's face in view, " + NOPE),
 "A": ("Egypt, about 1330 BC", "Egypt of the late Eighteenth Dynasty, about 1330 BC: linen kilts and robes, painted columns and mud brick, strong sun or torchlight, every person an invented figure seen from behind or from far away, " + NOPE),
 "X": ("one object", "A museum still life: the object alone on a plain dark surface, a single source of soft warm light, deep shadows, fine detail, no people's faces, " + NOPE),
 "M": ("today", "The present day: soft even light, people in everyday or laboratory clothes seen only from behind or as gloved hands, " + NOPE),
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
                 "file": f"EP28_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + (L[1] + ". " if L[1] else "") + (L[2] if len(L) > 2 else TAIL)})
bad = 0
if os.path.exists("shots/counts.json"):
    for clip, cs in json.load(open("shots/counts.json")).items():
        for q, c in enumerate(cs):
            if per[(clip, q)] != c: bad += 1; print("count", clip, q, "want", c, "have", per[(clip, q)])
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP28 ஐயாயிரம் பொருள்: டுட்டன்காமன் கல்லறை, 1922: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a photograph of 1922 and **none is a photograph of the real object** (the objects are drawn after "
      "published descriptions and differ in detail). **No picture shows the face of a real person**: Carter, Carnarvon and every other named person are "
      "invented figures seen from behind. **The king's body and the two children of box 317 are never shown**, only closed coffins and boxes. No modern "
      "writing in any picture; every name, date, number and source is set in the edit. The tomb plan, the nest of shrines and coffins, the nickel bars, "
      "the king list, the family tree and the object cards are drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
