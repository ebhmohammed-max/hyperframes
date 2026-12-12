#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP29 picture code. Every picture is made for this film; none is a photograph of 1947 or of any other year in the story.
No picture shows the face of a real person: Mountbatten ({MB}), Nehru ({JN}), Jinnah ({MJ}), Bose, Lord Mayo and every other
named person are invented figures seen strictly from behind, or are shown only by a desk, a cap or a pair of hands. The islands'
first peoples are never shown close: only their shore, canoes and forest, or small far silhouettes. No picture shows violence,
a body or a flag whose design can be made out. No picture carries writing or a map; every name, date, number, quotation, flag
and map is set in the edit (film/reg.mjs, film/fx.mjs)."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no signboards, no logos, no watermark, no map lettering, no flags with a visible design"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic film still from a historical drama, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people and real places, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
BACK = "seen strictly from behind so that no part of his face is visible,"
CAST = {
 "MB": "an invented tall naval officer of about forty-seven in a white tropical uniform, " + BACK,
 "JN": "an invented slim man of about fifty-seven in a white cotton cap and a long pale buttoned coat, " + BACK,
 "MJ": "an invented tall, very thin man of about seventy in a pale double-breasted suit, " + BACK,
}
LOOK = {
 "S": ("the sea and the islands", "The Andaman Sea: long forested tropical islands, reefs and deep blue water under monsoon cloud, no modern buildings, nobody close to the camera"),
 "A": ("before 1800", "A historical scene of the period named, with wooden sailing ships and hand-made things only, every person an invented figure seen from behind or from far away"),
 "C": ("the penal settlement, 1858 to 1938", "A British penal settlement on a tropical island between 1858 and 1938: red brick and timber, iron bars, rain forest and sea, convicts and guards as invented figures seen only from behind or far away, the muted colour of old hand-tinted photographs"),
 "W": ("the war years, 1942 to 1945", "A tropical island harbour during the Second World War: grey ships, khaki, humid overcast light, every person an invented figure seen from behind or from far away"),
 "L": ("London, 1947", "Government London in 1947: dark panelled rooms, grey window light, green leather and brass, paper files, any person an invented figure seen from behind"),
 "D": ("India, summer 1947", "India in the hot summer of 1947: red sandstone and whitewash, ceiling fans, hard white light through shutters, any person an invented figure seen from behind or from far away"),
 "X": ("one object", "A still life: the things alone on a dark desk, a single source of soft warm light, deep shadows, fine detail, any paper blank or turned away so that nothing can be read, no people's faces"),
 "M": ("today", "The present day in the Andaman and Nicobar Islands or the seas around them: soft natural light, any person seen only from behind or from far away"),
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
                 "file": f"EP29_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL})
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP29 அந்தமான் யாருக்கு? 1947: shot list\n\n{len(rows)} images. File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a photograph of the time. **No picture shows the face of a real person**: Mountbatten, Nehru, "
      "Jinnah, Bose, Lord Mayo and every other named person are invented figures seen from behind, or are shown by a desk, a cap or hands. **The islands' "
      "first peoples are never shown close**: only their shore, canoes and forest, or far silhouettes. No violence, no body, no flag with a visible design, "
      "no writing and no map in any picture; every name, date, number, quotation, flag and map is set in the edit (film/reg.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
