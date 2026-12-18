#!/usr/bin/env python3
"""shots/shots.txt -> shots/prompts.json, SHOTLIST.md.  Run from the project folder:  python3 shots/expand.py
EP25 picture code. Everything in this film happened before photography, so no picture may look like a record.
Cinematic stills (looks G, M, D, L, X, O) carry the plain narrative; look P, a painted plate in the manner of a 14th-century Persian
manuscript, is used where the film repeats what a chronicler tells (a quotation, an omen, a court scene nobody else saw).
Named people are invented figures described once in CAST and written in shots.txt as {GK}, {JD} ... Maps are drawn in code (film/maps)."""
import json, collections, os, re
NOPE = "no signboards, no inscriptions, no lettering of any kind"
SAFE = "no blood, no wounds, no bodies on the ground"
FRAME = "full-bleed 16:9 image filling the whole frame edge to edge with no black bars"
CROP = "composed for a 2.2:1 widescreen crop so heads and key action stay clear of the top and bottom edges"
TAIL = "Cinematic film still from a historical epic, photographed on 35mm anamorphic lenses with shallow depth of field and natural motivated light, real people with expressive weathered faces and real skin, real horses, worn leather, iron and felt, photographic realism, not a painting, not a cartoon, " + FRAME + ", " + CROP + ", palette of dust ochre, cold steel blue and deep crimson, drifting dust or mist, deep shadows, fine film grain. " + SAFE.capitalize() + ". No modern objects. No readable writing anywhere. No text, no captions, no watermark."
TAIL_P = "Painted illustration in the manner of a 14th-century Persian manuscript miniature of the Ilkhanid period: flat opaque colour, gold and lapis blue, fine ink outlines, stylised rocks, curling clouds and a high horizon, figures in profile or three-quarter view, men in the dress of 13th-century Central Asia and Iran (lamellar armour, pointed helmets, turbans, long belted robes), nothing European, plain single-colour banners with no animals, no emblems and no heraldry, slightly worn paper texture, clearly a painting made by a later artist and not a photograph, the picture alone with no calligraphy panels and no script, " + FRAME + ", " + CROP + ". " + SAFE.capitalize() + ". No readable writing anywhere. No text, no captions, no watermark, no border, no frame, no paper margin: the painted scene itself runs to all four edges of the image."
CAST = {
 "GK": "an invented Mongol ruler of about sixty with a broad weathered face, a thin grey moustache and a sparse pointed grey beard, grey hair in looped braids behind the ears under a fur-trimmed felt hat, wearing a dark blue silk robe crossed to the right under a plain leather lamellar cuirass (not a likeness of any known portrait)",
 "JD": "an invented young Khwarezmian prince of about twenty-two with a lean face and a short black beard, a steel helmet wrapped with a white turban cloth, a mail shirt over a deep red tunic",
 "TB": "an invented Mongol general of about forty-five with a scarred cheek and a drooping black moustache, an iron helmet with a horsehair plume, dark lamellar armour over a brown robe",
 "QQ": "an invented heavy-set Turkic governor of about fifty with a trimmed grey beard, a white turban and a fur-lined crimson robe over mail",
 "JZ": "an invented elderly scholar-judge with a long white beard, a large white turban and a plain dark robe",
 "YC": "an invented tall adviser of about thirty-five with a very long black beard, a black gauze scholar's cap and a plain grey Chinese robe",
 "BB": "an invented stern Turkic sultan of about sixty with a hawk-like face, a full white beard, a tall jewelled turban and a dark green brocade robe",
 "PM": "an invented prince of about thirty-five with a calm intelligent face and a short dark beard, a turban-wrapped helmet and gilded mail over a blue robe",
 "KH": "an invented slim poet of about thirty with a thoughtful face and a trimmed beard, a small white turban and a plain cream scholar's robe",
 "AK": "an invented sultan of about thirty-five with a hard, handsome face, a thick black beard and heavy brows, a dark turban with a single jewel and mail showing under a deep crimson robe",
 "ZK": "an invented broad-shouldered general of about forty with a greying beard and a scar through one eyebrow, a steel helmet with a red plume and mail over a quilted coat",
 "GM": "an invented weather-beaten frontier commander of about forty-five with a grey-streaked beard, a plain iron helmet wrapped in a faded turban cloth and worn undecorated mail",
 "MK": "an invented beardless Indian commander from Gujarat of about thirty-five with warm brown skin, dark brown eyes, black hair and fine composed features, a cold steady gaze, a jewelled turban and richly worked armour",
 "MN": "an invented Indian-born commander of about forty with dark skin and a heavy moustache, a turban-wrapped helmet and mail over a saffron tunic",
 "BR": "an invented Central Asian ruler of about forty-three with a lively intelligent face and a short dark beard, a turban with a small plume and a quilted riding coat",
}
LOOK = {
 "G": ("the Mongol armies and Central Asia, 1219-1241", "Central Asia and the Afghan mountains in the early 13th century: Mongol horsemen in leather and iron lamellar armour, fur-trimmed hats and long robes, with composite bows and small sturdy horses, round felt tents; their opponents in mail shirts, pointed steel helmets and turbans; plain banners without symbols, " + NOPE),
 "D": ("the Delhi Sultanate, 1241-1311", "Delhi in the 13th and early 14th centuries: walls and halls of rubble masonry and red sandstone with pointed arches, Turkic nobles and soldiers in long belted robes, turbans and mail, horse archers, armoured war elephants, small open clay oil lamps and torches (no glass lanterns), plain banners without symbols, " + NOPE),
 "M": ("the Chagatai Mongols, around 1300", "Mongol horsemen of Central Asia around the year 1300: leather and iron lamellar armour, fur-trimmed hats and long robes, composite bows, small sturdy horses, round felt tents, plain banners without symbols, " + NOPE),
 "L": ("Lahore and the Punjab, winter 1241", "A walled city of fired brick on the flat Punjab plain in midwinter in the 13th century: brick ramparts and timber gates, narrow lanes and bazaars, cold mist, men in quilted cotton robes, shawls and turbans, plain banners without symbols, " + NOPE),
 "P": ("what a chronicler tells (painted)", "A scene as a court chronicler described it", TAIL_P),
 "X": ("one object", "A still life: one object of the 13th century on a plain surface in a dim room, a single shaft of soft window light, deep shadows, no people, no lettering of any kind"),
 "O": ("setting given in the subject", ""),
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
md = [f"# EP25 மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை?: shot list\n\n{len(rows)} images so far (the list grows chapter by chapter). File names carry the running number, narration clip and line.\n",
      "Rules: every picture is made for this film; none is a record, and nothing here was ever photographed. Cinematic stills carry the plain narrative; "
      "look **P**, a painted plate in the manner of a Persian manuscript, is used where the film repeats what a chronicler tells. "
      "Named people (Genghis Khan, Jalal al-Din, the governor of Lahore, Juzjani and the rest) are invented figures, not likenesses. "
      "No readable writing in any picture; every number, name, date and source is set in the edit (film/fx.mjs). Battle is shown from a distance, with no bodies. Maps are drawn in code from real data (film/maps).\n",
      "Looks: " + "; ".join(f"**{k}** {v[0]}" for k, v in LOOK.items()) + ".\n"]
cur = None
for r_ in rows:
    if r_["clip"] != cur: cur = r_["clip"]; md.append(f"\n## {cur}\n")
    md.append(f"**{r_['n']:03d}** `{r_['file']}` [{r_['look']}] ({r_['clip']} q{r_['q']:02d}: “{cap[(r_['clip'], r_['q'])]}”)  \n{r_['prompt']}\n")
open("SHOTLIST.md", "w", encoding="utf8").write("\n".join(md))
print(len(rows), "images;", bad, "problems;", dict(collections.Counter(r_["clip"] for r_ in rows)))
