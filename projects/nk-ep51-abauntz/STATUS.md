# EP51 status (the Abauntz stone)

**State on 24 Dec 2026, end of turn 2: NOT FINISHED.** Script complete; 10 of 14 clips recorded; 10 of about 40 pictures made;
the drawn stone and the look work; TITLE and the first clips rendered. See the table.

Drive folder `EP51_AbauntzMap`: `1PPeH7VjPAF6sP1C9jXir4Bt8yfb4uyEL`
- `EP51_narration_a.zip` `1rbaYN1voC68tL8UyLx1iUrr9wY7T0ym5` (N01–N10; **N10 in it is to be replaced**, see below)
- `EP51_pictures_a.zip` `1LQvEaZBqrFyBC8gIJZtac9qX4d2P-ipi` (001–010, raw)
- `EP51_clip_TITLE.mp4` `1Qu4pYhJh7TBgzym3HORmals60LcF2Hl0` (10 s)
- `EP51_clip_N01.mp4` `1UrFZOjpZRVAmZbjuTD3hTm2BtgQLd3wv` (69.6 s; first cut without plates; its two stone stills still have the note at the top, since moved under the stone)
- `EP51_clip_N06.mp4` `1lH1ZL-rwKDAm1I_-b05jA6RvIt6ObKv_` (76.5 s; first cut without plates; the notes stand under the stone)

## Clips

| Clip | Part | Voice | Pictures | Plates | Rendered | Drive |
| --- | --- | --- | --- | --- | --- | --- |
| TITLE | | none | drawn | | yes | on Drive |
| N01 | opening | recorded | 4 generated + 2 stone stills | none yet | first cut (no plates) | on Drive |
| N02 | 1 | recorded | 4 of about 6 | none yet | no | |
| N03 | 1 | recorded | 2 of about 5 | none yet | no | |
| N04 | 2 | recorded | 3 of about 4 | none yet | no | |
| N05 | 2 | recorded | 1 + 3 stone stills, of about 6 | none yet | no | |
| N06 | 3 | recorded | 7 stone stills | none yet | first cut (no plates) | see below |
| N07 | 3 | recorded | 7 stone stills | none yet | no | |
| N08 | 3 | recorded | 5 stone stills | none yet | no | |
| N09 | 4 | recorded | none | none | no | |
| N10 | 4 | **recorded, to record again** (line 6 carries "within one hour's walk", withdrawn: FACT_SHEET.md) | none | none | no | |
| N11–N14 | 5–7 | **not recorded** (text final in `narration/text/`) | none | none | no | |
| END | | **not written, not recorded** | drawn (`film/end.mjs` is still EP50's) | | no | |

## What is left, in order

1. `generate_speech` `voice-02`: N10 again, N11, N12, N13, N14, END (write `narration/text/END.txt` first; EP50's ended
   "…அடுத்த கதைக்கு, நிலவன் கதைகள் சேனலை சப்ஸ்கிரைப் பண்ணி வையுங்க."). Then `$PY script/align.py N10 N11 N12 N13 N14`,
   a narration zip `EP51_narration_b.zip` (N10 in it replaces the one in `_a`: unzip `_b` after `_a`; `tools/restore.sh` does,
   by name order).
2. Pictures (10 a turn), append to `shots/shots.txt` (the number of a picture is its row; rows 1–10 are generated, 11–35 are
   stone stills, the next generated picture is **036**: save it as `images/raw/036.jpg`):
   N02 (the valley of the planned reservoir; Roman coins in earth), N03 (an AMS laboratory; a foal), N05 (a stereo microscope
   over a stone, no face; a left hand drawing a goat on paper), N09 (the crag across the gorge; a printed topographic sheet with
   no legible writing; ibex on a rock face; the two streams meeting), N10 (the flat plain with spring ponds), N11 (a museum
   case; a newspaper stand of 2009 without legible text), N12 (a mammoth-tusk fragment with engraved lines; an ivory plaque; a
   mud-brick wall with a red mural: likenesses, the plate says so), N13 (a large engraved schist slab in a cellar; a small clay
   tablet with a circle), N14 (a cave floor of flat stones; an empty museum case light).
3. Stone stills still to draw in `film/maps.mjs`: the named stone (readings in ochre, guesses dashed) for N09–N11 and N14, the
   stone with only the upper half strong (N09) and only the lower half (N10), the legend of three grades.
4. Plates (`script/fx_table.mjs`; only `reuse` entries exist): N01 the three words; N02 the counts 45 / 6 / 283 / 5; N03 the
   date 11,760 ± 90 and 13,660; N04 "we cannot confirm" as a quote; N11 the two quotations and the three tests; N13 80 %,
   30 × 21 km, 12 cm, 2,600 years. Then the checks: `caplines`, `statwidth`, `platecheck`, `lint_empty`.
5. `film/end.mjs` (still EP50's words and names), `tools/statwidth.json`.
6. Render the rest (`bash tools/render.sh <clips>`, one at a time, about 5 min a clip), look at frames, join
   (`bash tools/join.sh full`), loudness, send the film to Drive by the relay
   (`projects/nk-ep45-silkroad/tools/relay/README.md`), `PUBLISH.md`, row 51 of `projects/SERIES_LOG.md` (now marked "in work").
7. A clip rendered before its plates exist (N01, N06) is a first cut and is rendered again.

## How to start again after a reset

```
git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD
cd projects/nk-ep51-abauntz && bash tools/setup.sh            # by start_process, about 2 min
# Drive: download EP51_narration_*.zip, EP51_pictures_*.zip (and EP51_clip_*.mp4) into <repo>/google_drive/
bash tools/restore.sh && . /tmp/hfenv.sh
node script/build.mjs && python3 shots/expand.py && node tools/mapgen.mjs && $PY tools/sheet.py 1 35
$PY script/align.py N01 N02 N03 N04 N05 N06 N07 N08 N09 N10    # only clips whose mp3 exists
node film/title.mjs && node film/gen.mjs N01 && bash tools/render.sh TITLE N01
```

The Drive folder is made with the connector's `create_file` (`mime_type: application/vnd.google-apps.folder`).

## Known faults of this state

- N10's recording says "the whole land lies within one hour's walk of the cave": not found in any source we read. To record again.
- N03 says "horse first, then deer, ibex": right by number of animals, not by number of bones (FACT_SHEET.md). Left.
- The pictures 001–010 were generated from prompts written by hand; `shots/prompts.json` gives the same subjects with the
  standard tail of `shots/expand.py`, so the wording of the tail differs a little from what was sent.
- Picture 001 shows scratches on the stone in the hand. They are meant to be unreadable; look at it again at full size.
- Picture 007 shows the core as dark flint-like stone inside a pale crust: a likeness of "hard core, soft rind", not the real rock.
- The hind of side B and the horse are plain drawings; the stag's open mouth is hard to see at film size.
- `tools/overlap.mjs` is broken (as in EP50); `tools/renderq.sh` is not to be used.
