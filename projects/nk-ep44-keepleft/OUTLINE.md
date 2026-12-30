# EP44 outline

**ஏன் இடது பக்கம்? · இந்தியாவோட சாலை விதி · பின்னோக்கி · நாலு மைல்கல்**
(Why the left side? · India's rule of the road · backwards · four milestones)
Topic as given: "Why does India drive on the left?", under 5 minutes. Voice 216 s; film about 4 min 25 s.

## The form: a rule followed upstream

The keep-left rule is one sentence of law. The film takes that sentence as it stands today and walks backwards along the
papers it came from, the way one follows a river to its source: each stop is an older paper that says the same thing.
The stops are milestones on one road, drawn in code. Milestone 1 (today) stands on the right, milestone 4 on the left, so
that older is further left, as on any time line. A stone is blank until the film reaches it.

| Part | Clip | Milestone | What the paper says | Question asked there |
|---|---|---|---|---|
| Opening (LIFE) | N01 | — | You turn left every morning without thinking. Two thirds of the world turn right. India: the British. The British: why? | — |
| Title (9 s) | | | The road; a walker crosses it from right to left; four blank stones | |
| 1 | N02 | 2017 | The Motor Vehicles (Driving) Regulations in force: keep as far left as practicable; let oncoming traffic pass on your right. The 1989 rule before it was headed "Keep left" | What does the rule say today? |
| 2 | N03 | 1939 | Motor Vehicles Act, Tenth Schedule, rule 1: nearly the same sentence. The two are set side by side; the second half did not change in 78 years | When was that sentence written? |
| 3 | N04 | 1835 | England's Highway Act, section 78: keep to the left on meeting another carriage. It speaks of waggons, horses and mules; the motor car is fifty years away | Where did the British get it? |
| 4 | N05 | 1756 | The London Bridge Act: traffic leaving London keeps to the east side, which is the left. The sword and the Pope: no document. Kincaid: the driver's seat. America: no seat, so the right | And before that? Why left? |
| Closing (FACT) | N06 | — | 54 countries, a third of mankind. Sweden changed in ten minutes in 1967; Burma in 1970; India did not. No technical reason for either side. What remains is a paper, and its sentence is still in force | — |
| End card | END | | The road with its four years; one yellow line along it | |

Types (rule of `SERIES_LOG.md`): opening **LIFE**, closing **FACT**. The two films before: EP43 "four sentences checked one
by one" (NUM / OPEN), EP42 "a family tree read from the top" (CLAIM / REF).

## What is new (against EP43)

1. **The spine is a road that is walked against time.** EP43 had a sheet of paper that collected stamps. Here the film has
   a direction: each milestone card moves a walker one stone further into the past and paints the year on that stone.
   Title, four cards, two plates and the end card all use the same drawing (`film/road.mjs`).
2. **Two sentences of law side by side** (N03): the 1939 rule and the 2017 rule on two sheets, and a highlighter run over
   the half that is the same in both. The claim "78 years, two governments, one sentence" is shown, not only said.
3. **A world map made from country data** (`film/world.mjs`, `tools/worldgen.mjs`): right-hand countries in blue, the 54
   left-hand states in yellow, a dot for every state too small to see. In the opening the same map carries the argument
   across two lines: India lights up, then Britain, then a question mark at Britain.
4. **Three diagrams drawn in code, seen from above** (`film/seat.mjs`): the driver's seat and the side of the road, for the
   English coach and for the American wagon, on the same road so that they can be compared; London Bridge, where the plan
   turns until the cart heads up the frame and the east side is seen to be the left; Sweden's ten minutes as a clock with
   cars changing lanes.
5. **The fact sheet was written before the recording** (`FACT_SHEET.md`), with the four law texts in full, so that the
   wording of each rule was fixed against its source before it was spoken.
6. **Shorter and tighter:** 406 words against 718; the milestone cards are 5.2 s instead of 5.6 s.
7. **A new palette:** asphalt at night, road-marking yellow, sign blue, signal red.

## Looks

- Pictures: 13 (10 generated places, 3 reproductions on a mat: Samuel Scott's Old London Bridge, Trotter's Conestoga
  Wagon, the photograph of Kungsgatan on 3 September 1967). No generated face of a real person; no writing in a generated
  picture; no picture of the sword or of the Pope's order, since the film says they have no document.
- Plates: `film/fx.mjs` lists every kind. A sentence of law is shown on paper (`page`), a year top right (`year`), a
  count on a card (`stat`), a researcher's judgement as a quotation (`quote`).
- Evidence tags, top left: பதிவான உண்மை · சட்டத்தின் வாசகம் · சொல்லப்படுவது · மதிப்பீடு · ஆய்வாளர் விளக்கம் · எங்க விளக்கம்.
- India on the world map is drawn with the outline of official Indian maps (`tools/worldgen.mjs`).
