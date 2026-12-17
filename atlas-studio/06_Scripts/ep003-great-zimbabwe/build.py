# EP003 "The City They Erased" (Great Zimbabwe) — script source of truth, V2 schema.
# Writes ../10_Animation_Projects/ep003-great-zimbabwe/episode.json
# V2: per-line `img` (1–3 plate names → img/<name>.jpg) + optional fx plates
# (letter / stat / quote / doc). Pilot now: episode title + HOOK clip (style
# validation + first real images). Full 7-part script after the research turn.
# Bible compliance for the hook: context ≤3 s (audio+visual+text), lean, snapback,
# stakes+novelty, promise window; context+lean ≤40 words; NUM-family opening
# (series log: not MOMENT, not NUM-ep002-style standalone; this opens on the
# object in place — PD-adjacent, will be logged as EV/PD blend after research).
# NUMBERS FLAGGED PROVISIONAL (verify in research turn): 11 m wall height,
# "ten thousand" residents, three centuries of denial, trade-goods attribution.
import json, os

CLIPS = [
 dict(id="C01", sec="HOOK", lines=[
  dict(text="In southern Africa, a wall rises out of the savanna. Dry granite, laid without a drop of mortar. Great Zimbabwe.",
       img=["aerial-enclosure"]),
  dict(text="The largest ancient stone city south of the pyramids. Ten thousand people lived inside its walls.",
       img=["wall-detail", "conical-tower"],
       fx=dict(stat=dict(big="11 m", label="height of the highest walls", source="Great Zimbabwe National Monument, UNESCO", at=1))),
  dict(text="Gold from its region reached the coasts of Africa. Chinese porcelain, Persian glass, buried in its ruins.",
       img=["gold-beads", "celadon"]),
  dict(text="And when the outside world finally examined it, the answer to one simple question was refused. In print. By law.",
       img=["engraving-camp"],
       fx=dict(letter=dict(at=1, lines=4))),
  dict(text="Who built Great Zimbabwe?",
       img=["hill-complex"]),
  dict(text="The ruins had already told the truth. The lie took three centuries to die, and it was killed by evidence.",
       img=["museum-case"]),
  dict(text="This is the story of the city they erased, and the scholarship that brought it back.",
       img=["savanna-dawn", "cattle-dawn"]),
 ]),
]

words = sum(len(l["text"].split()) for c in CLIPS for l in c["lines"])
ep = dict(id="ep003-great-zimbabwe",
          title="The City They Erased",
          subtitle="Great Zimbabwe",
          clips=[dict(id=c["id"], sec=c.get("sec"), lines=[dict(q=i, **l) for i, l in enumerate(c["lines"])]) for c in CLIPS])
out = os.path.join(os.path.dirname(__file__), "..", "..", "10_Animation_Projects", "ep003-great-zimbabwe", "episode.json")
os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump(ep, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"episode.json: {len(CLIPS)} clips, {sum(len(c['lines']) for c in CLIPS)} lines, {words} words (~{words/149:.1f} min at 149 wpm)")
