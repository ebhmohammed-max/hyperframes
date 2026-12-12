#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP31 picture code. Every picture is an illustration made for this film of the world of the fourth century BC; none is a photograph
and none copies an ancient portrait. No likeness of Alexander or of anyone else survives from life, so every person is an invented
figure seen from behind, from far away, helmeted or in shadow; the king is marked by costume only (CAST). Battles are shown wide and
far: dust, lines of men, no wounds and no blood. No picture carries writing or a map; every map, battle plan, name and number is
drawn in code in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no inscriptions, no watermark, no map, no modern objects, no blood, no wounds"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic still from a historical documentary film, photographed on 35mm anamorphic lenses with natural light, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "ALEX": "a young Macedonian king in his twenties with tousled shoulder-length tawny hair, clean-shaven, in a white linen cuirass with a dark red-purple cloak, seen only from behind or as a small distant figure, his face never visible",
 "BOY": "a boy of about twelve with tousled tawny hair in a short white tunic, seen only from behind, his face never visible",
 "PHIL": "a broad, bearded Macedonian king in middle age in a dark cloak, seen only from behind or from far away, his face never visible",
 "MAC": "Macedonian soldiers of the fourth century BC in plain tunics, bronze helmets and small round shields, carrying very long pikes",
}
LOOK = {
 "P": ("a place", "The eastern Mediterranean and Asia of the fourth century BC: the place itself in clear natural light, buildings whole and in use as they were then, nobody close to the camera"),
 "S": ("a scene with people", "A scene of the fourth century BC with clothing, weapons and buildings of that time; every person an invented figure seen from behind, from far away, helmeted or in shadow, no face shown clearly"),
 "B": ("a battle or a march, seen wide", "A wide, distant view of an army of the fourth century BC: lines of men, horses and dust under a big sky, seen from far away or from behind the lines, no single face visible, no wounds and no blood"),
 "X": ("one object", "A still life: the things alone on a dark table or stone ledge, a single source of soft warm light, deep shadows, fine detail, nothing that can be read, no faces"),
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
                 "file": f"EP31_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP31 மாவீரன் அலெக்சாண்டர்: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is an illustration made for this film; none is a photograph and none copies an ancient portrait. "
      "**No face is shown clearly**; every figure is invented and seen from behind, from far away, helmeted or in shadow. Battles are wide and far, without wounds or blood. "
      "No writing and no map in any picture: every map, battle plan, name and number is drawn in code (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
