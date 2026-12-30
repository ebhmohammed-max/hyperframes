#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP39 picture code. The film is an explainer: its figures, balance sheets and quotations are drawn in code (film/fx.mjs). The
pictures only set the scene under them. Two kinds of picture:
- looks P, S, X, H: illustrations generated for this film. None is a photograph of a real bank, press, mint or person.
- look W: a reproduction of something real (a document, a photograph of a building). A W row is never generated: its "prompt"
  is the search line used to find the file, and the page it came from is recorded in shots/works.tsv.
Rules of this film (FACT_SHEET.md, "What the film does not do"):
- No generated face of a real person (no governor, minister, president or banker as a portrait). A figure is a hand, a sleeve,
  a back, or a shape far away. Selvi and Murugan are invented; they too are shown only as hands or from behind.
- No banknote or coin design that can be recognised: paper money is shown as plain blank tinted paper, edge-on, bundled, or out
  of focus; coins as blank worn discs. Nothing that could pass for a picture of real currency.
- No logo, name or building of a real bank or company. A bank is a generic branch; the central bank a generic stone building.
- No writing in any generated picture: figures, laws and dates are drawn in code in the edit (film/fx.mjs). No violence."""
import json, collections, os, re
NOPE = "no writing, no captions, no labels, no lettering, no numbers, no digits, no readable text on any paper, sign, screen, banknote or coin, no watermark text, no logos, no brand names, no portraits printed on money, no recognisable banknote design of any country, no recognisable portrait of any real person, no flags, no nudity, no blood"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so key subjects stay clear of the top and bottom edges"
TAIL = "Cinematic colour still from a documentary film, photographed on 35mm anamorphic lenses, photographic realism, not a painting, not a cartoon, " + NOPE + ", " + FRAME + ", " + CROP
CAST = {
 "NOTE": "plain blank banknote-sized slips of pale lilac and grey-green security paper with no printing at all on them, completely blank surfaces",
 "COIN": "plain blank metal discs like unstruck coin blanks, smooth faces with no design, no numbers and no lettering",
 "BRANCH": "the inside of an ordinary bank branch in a town in Tamil Nadu, India: a long wooden counter with glass partitions, steel chairs, ceiling fans, a tiled floor, morning light through barred windows, plain blank walls with no signs or posters",
 "PEOPLE": "ordinary South Indian people in everyday clothes (cotton saris, shirts and veshtis), seen only from behind or small and far away so that no face is visible",
 "OFFICE": "a quiet back office of a bank: a desk with a desktop computer whose screen is turned away from the camera, a stack of plain cardboard files, a steel cupboard, a table lamp",
 "CENTRAL": "a large dignified central bank building of pale stone with tall columns and a wide flight of steps, in a big Indian city, with no signboard, no emblem and no lettering anywhere on it",
 "PRESS": "the hall of a high-security printing works: long steel printing machines with heavy rollers, pallets stacked with large uncut sheets of plain blank pale lilac paper, clean concrete floor, cold even light",
 "LEDGER": "an old cloth-bound account ledger lying open, its two facing pages ruled with fine red and blue lines into empty columns, nothing written on them",
}
LOOK = {
 "P": ("a place", "The place itself in clear natural light, people only small and far away, nobody close to the camera, no face shown"),
 "S": ("a scene", "A scene of everyday life in present-day India; every person an invented figure seen from behind, from far away or in shadow, no face shown clearly, nobody recognisable"),
 "X": ("one object", "A still life: the things alone, a single source of soft light, deep shadows, fine detail, every paper blank or turned away, nothing that can be read, no faces"),
 "H": ("hands", "Only hands and sleeves in the frame, no face and no head, soft light, shallow depth of field"),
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
           "file": f"EP39_{n:03d}_{clip}q{q:02d}_{name}.jpg"}
    if look == "W": row["work"] = subj; row["prompt"] = "REPRODUCTION, not generated. Find: " + subj
    else: row["prompt"] = f"{subj[0].upper()+subj[1:]}. " + L[1] + ". " + TAIL
    rows.append(row)
bad = 0
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
nw = sum(1 for r_ in rows if r_["look"] == "W")
md = [f"# EP39 பணம் எப்படி உருவாகுது?: shot list\n\n{len(rows)} pictures: {len(rows) - nw} generated illustrations and {nw} reproductions. File names carry the running number, narration clip and line, and a short name.\n",
      "Rules: a generated picture is an illustration made for this film, not a photograph of a real bank, press, mint or person. "
      "**No generated face of a real person**: a figure is a hand, a sleeve, a back or a shape far away. "
      "**No recognisable banknote or coin design, no logo or name of a real bank.** Paper money is blank tinted paper; coins are blank discs. "
      "**No writing in any generated picture**: figures, balance sheets, laws and dates are drawn in code (film/fx.mjs), not generated.\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "pictures;", nw, "reproductions;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
