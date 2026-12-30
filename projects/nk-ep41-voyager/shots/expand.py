#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP41 picture code. The film is about a real spacecraft (Voyager 1) and real events. Every picture is an ILLUSTRATION generated
for this film: none is a NASA photograph or a NASA artist's concept, and none copies one. The film says so on screen (a small
mark for as long as pictures show, film/gen.mjs) and in the description. The lamp board, the figures and the lists are drawn
in code (film/probe.mjs, film/fx.mjs).
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No face of a real person: engineers are seen from behind.
- No writing in any generated picture, no logo, no agency insignia, no flag, no mission patch.
- The generated "last look back" shows a pale blue point near a bright star; it is an illustration of the idea and is not
  offered as the photograph of 14 February 1990.
- Nothing invented in space: no coloured nebula, no aliens, no second spacecraft."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no numbers, no readable text on any equipment, screen, paper or sign, no logos, no agency insignia, no mission patches, no flags, no brand names, no watermark, no recognisable face of any real person, no aliens, no coloured nebula clouds, no lens flare streaks, no second spacecraft, no nudity"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a science documentary film, photographic realism, natural colours, physically plausible light, not a painting, not a cartoon, not a fantasy illustration, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "CRAFT": "an unmanned deep-space probe of the 1970s: a large white parabolic dish antenna about four metres across on top of a low ten-sided body wrapped in black thermal blankets, a long thin lattice boom on one side carrying science instruments, a shorter boom on the other side carrying three cylindrical power units, two very long thin whip antennas, a small gold-coloured disc fixed to the side of the body",
 "TINY": "a tiny unmanned space probe with a white dish antenna and thin booms, very small in the frame",
}
LOOK = {
 "S": ("the craft in deep space", "Deep space far from any sun: a black sky with many faint stars, the only light a weak cold light from one distant star, the white dish and the metal of the probe catching it faintly, deep shadows"),
 "P": ("a planet as the craft passed it", "The planet as a passing space probe would see it: sunlight from one side, natural colours, sharp detail, black space, no spacecraft in the picture"),
 "G": ("on the ground", "Documentary photography on Earth in natural or practical light, people only from behind or far away, no face shown"),
 "X": ("a close view", "A close view in soft light from one side: fine detail of metal or paper, shallow focus, nothing that can be read, no faces"),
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
           "file": f"EP41_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] == "W")
md = [f"# EP41 வாயேஜர் 1: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated illustrations and {nw} reproductions. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: **every picture is an illustration generated for this film; none is a NASA photograph or a NASA artist's concept and none copies one.** "
      "**No face of a real person**: engineers are seen from behind. "
      "**No writing, logo, insignia or flag in any generated picture**; the lamp board, the figures and the lists are drawn in code (film/probe.mjs, film/fx.mjs). "
      "**Nothing invented in space**: no coloured nebula, no second spacecraft.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
