#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP26 picture code. The film remembers a man who died two days before it was written, so the rule of EP21 holds: no picture shows
the face of Warren Buffett or of any other real person. Where he appears he is an invented figure seen strictly from behind
({WB} the boy, {WY} the young man, {WO} the old man); Ajit Jain is {AJ}, also from behind. Crowds and bystanders are invented people.
No picture carries readable writing, a logo or a brand; numbers, names, dates and sources are set in the edit (film/fx.mjs)."""
import json, collections, os, re
NOPE = "no signboards, no logos, no brand names, no lettering of any kind"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key action stay clear of the top and bottom edges"
TAIL = "Cinematic film still from a biographical drama, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people and real places, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
BACK = "seen strictly from behind so that no part of his face is visible,"
CAST = {
 "WB": "an invented boy of eleven with short neatly cut light-brown hair, in a 1940s woollen jacket, short trousers and long socks, " + BACK,
 "WY": "an invented slim young man in his twenties with short dark-blond hair, in a plain dark 1950s suit that is a little too big for him, " + BACK,
 "WO": "an invented very old man with thin white hair, slightly stooped, in a plain grey suit that hangs loosely on him, " + BACK,
 "AJ": "an invented slim Indian man of about thirty-five with neat black hair, in a plain dark suit of the 1980s, " + BACK,
}
LOOK = {
 "A": ("America, 1930 to 1985", "The United States in the year given: period clothes, cars and furniture of that year, the muted colour of old film stock, " + NOPE),
 "N": ("America, 1986 to 2026", "The American Midwest in recent years: plain, unshowy offices and streets, soft natural colour, " + NOPE),
 "I": ("India, March 2011", "India in 2011: bright warm daylight, people in everyday Indian and western dress, " + NOPE),
 "X": ("one object", "A still life: the objects on a plain surface in a quiet room, a single source of soft light, deep shadows, no people's faces, " + NOPE),
 "O": ("an image for an idea", "A plain, real-looking photograph, " + NOPE),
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
                 "file": f"EP26_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + (L[1] + ". " if L[1] else "") + (L[2] if len(L) > 2 else TAIL)})
bad = 0
if os.path.exists("shots/counts.json"):
    for clip, cs in json.load(open("shots/counts.json")).items():
        for q, c in enumerate(cs):
            if per[(clip, q)] != c: bad += 1; print("count", clip, q, "want", c, "have", per[(clip, q)])
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP26 ஒரு சகாப்தத்தின் முடிவு: வாரன் பஃபெட்: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a record or a real photograph. **No picture shows the face of Warren Buffett or of any other real person**: "
      "he is an invented figure seen from behind (boy, young man, old man), and so is Ajit Jain. Crowds and bystanders are invented people. "
      "No readable writing, logo or brand in any picture; every number, name, date and source is set in the edit (film/fx.mjs).\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
