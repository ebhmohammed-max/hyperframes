#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP25 picture code: photographic film stills for what is recorded or measured; look C (a painted storybook plate) for everything
imagined, so the viewer can always tell the legend from the record. Maps are drawn in code (film/maps), never generated."""
import json, collections, os
NOPE = "no signboards, no lettering of any kind"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key action stay clear of the top and bottom edges"
TAIL = "Cinematic film still from a feature documentary drama, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people with expressive faces and real skin, photographic realism, not a painting, not a cartoon, " + FRAME + ", " + CROP + ", palette of deep sea teal, wet sand and warm amber lamp light, deep shadows, fine film grain. No readable writing anywhere. No text, no captions, no watermark."
TAIL_C = "Hand-painted illustration in the manner of a plate from an old Indian storybook and a hand-tinted antique engraving: flat washes of ochre, gold, vermilion and deep teal, fine ink outlines, visible paper grain and brush texture, slightly faded like a page from an old book, clearly an imagined legendary scene and not a photograph, " + FRAME + ", " + CROP + ". No readable writing anywhere. No text, no captions, no watermark, no border, no frame."
LOOK = {
 "K": ("the southern tip of India today", "The rocky coast at the southern tip of India in the present day: dark granite rocks, open ocean to the horizon, strong surf, " + NOPE + ", no monuments, no statues, no buildings"),
 "T": ("ancient Tamil country", "The Tamil country between about 1,800 and 800 years ago: pillared halls of granite, brick and timber, oil lamps, palm-leaf manuscripts written with an iron stylus, men in white cotton veshti with bare chests, a shoulder cloth and simple gold ornaments, women in draped cotton with flowers in their hair, " + NOPE),
 "C": ("the legend as imagined (painted)", "An imagined ancient Tamil land of legend by the southern sea: tiered towers, palm groves, rivers and hills, people in white and gold cloth", TAIL_C),
 "E": ("Victorian Europe, 1860s to 1880s", "Europe between 1864 and 1888: gas lamps, dark wood panelling, brass instruments, glass specimen cases, shelves of leather books, men in frock coats and waistcoats, " + NOPE),
 "M": ("Madras, 1870s to 1940s", "Madras in British India between 1875 and 1945: whitewashed colonial buildings with deep verandas, banyan and palm trees, bullock carts, Tamil men in white veshti with long coats and turbans, oil and early electric lamps, palm-leaf bundles and printed books, " + NOPE),
 "G": ("Tamil Nadu, 1970s to 1980s", "Tamil Nadu between 1970 and 1985: plain government buildings, ceiling fans, tube lights, men in white shirts and veshti, women in cotton saris, " + NOPE + ", no flags, no party symbols"),
 "S": ("science: sea and laboratory", "Present-day ocean science: research ships, sonar, the deep sea floor, rock samples, clean laboratories, " + NOPE + ", no logos"),
 "I": ("the ice-age coast", "The coast of southern India during the last ice age, about 15,000 years ago: wide tidal flats, grassland, dunes and mangroves where there is open sea today, small bands of dark-skinned hunter-gatherers in simple wraps of hide and plant fibre with stone-tipped spears and shell beads, no metal, no pottery, no buildings, no boats with sails"),
 "X": ("one object", "A still life: one object on a plain surface in a dim room, a single shaft of soft window light, deep shadows, no people, no lettering of any kind"),
 "O": ("setting given in the subject", ""),
}
lines = json.load(open("script/lines.json", encoding="utf8"))
cap = {(l["clip"], l["q"]): l["cap"] for l in lines}
rows, per, names = [], collections.Counter(), collections.Counter()
for raw in open("shots/shots.txt", encoding="utf8"):
    raw = raw.strip()
    if not raw or raw.startswith("#"): continue
    clip, q, name, look, subj = raw.split("|", 4)
    q = int(q); per[(clip, q)] += 1; names[name] += 1
    assert (clip, q) in cap, (clip, q)
    n = len(rows) + 1
    L = LOOK[look]
    rows.append({"n": n, "clip": clip, "q": q, "k": per[(clip, q)] - 1, "name": name, "look": look,
                 "file": f"EP25_{n:03d}_{clip}q{q:02d}_{name}.jpg",
                 "prompt": f"{subj[0].upper()+subj[1:]}. " + (L[1] + ". " if L[1] else "") + (L[2] if len(L) > 2 else TAIL)})
bad = 0
if os.path.exists("shots/counts.json"):
    for clip, cs in json.load(open("shots/counts.json")).items():
        for q, c in enumerate(cs):
            if per[(clip, q)] != c: bad += 1; print("count", clip, q, "want", c, "have", per[(clip, q)])
for k, v in names.items():
    if v > 1: print("duplicate name", k); bad += 1
json.dump(rows, open("shots/prompts.json", "w"), indent=1, ensure_ascii=False)
md = [f"# EP25 குமரிக்கண்டம்: கதையா, வரலாறா? (Kumari Kandam: legend or history?): shot list\n\n{len(rows)} images so far (the list grows chapter by chapter). File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a photograph or a record. Photographic film stills stand for what is recorded or measured; "
      "look **C**, a painted storybook plate, is used for everything imagined (the legend's cities, the Sangams by the sea), so the legend never looks like evidence. "
      "Named people of the past (Sclater, Haeckel, Blavatsky, the Tamil scholars) are played by invented figures, not likenesses. "
      "No readable writing in any picture; every number, name, date and source is set in the edit (film/fx.mjs). Maps are drawn in code from real data (film/maps).\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
