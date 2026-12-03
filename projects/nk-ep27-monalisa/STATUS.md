# EP27 status

**Film:** காலி சுவர் · மோனா லிசா திருட்டு, 1911. A police file in nine dated entries (see `OUTLINE.md`).
**State on 3 Dec 2026:** script, narration and graphics are done. 10 of 40 pictures are made. Nothing is joined yet.

## Done

| Part | State | Where |
|---|---|---|
| Script | 10 clips, 66 lines, 11,380 characters. Spoken text is frozen | `script/ch00.mjs`–`ch04.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 recorded, 717.0 s, timing checked (0 lines flagged) | `narration/align.json`; audio in Drive `EP27_MonaLisa/EP27_narration.zip` |
| Shot list | 40 prompts | `shots/shots.txt`, `shots/prompts.json`, `SHOTLIST.md` |
| Pictures 001–010 | Made and kept as they are (no redo) | Drive `EP27_MonaLisa/images/EP27_B01_images_001-010.zip` |
| Graphics | 12 kinds of file page, tested on stills | `film/case.mjs`, placed per line in `script/fx_table.mjs` |
| Entry cards, labels, number cards | Restyled as paper for this film | `film/gen.mjs`, `film/fx.mjs` |
| Title | File cover, 9 s, after N01 | `film/title.mjs` |
| End card | Last sheet of the file; code written | `film/end.mjs` |
| Fact sheet, outline, cast | Written | `FACT_SHEET.md`, `OUTLINE.md`, `shots/CAST.md` |

## To do

1. Pictures 011–040 (ten at a time), then `bash tools/restore.sh` and `python tools/batch.py <batch> <from> <to>`; upload each zip to Drive `images`.
2. Record the end line (`narration/text/END.txt`) as `narration/END.mp3`; measure the two sentences and write `narration/end.json` as `{ "dur": seconds, "s": [[text, start, end], [text, start, end]] }`; then `node film/end.mjs`.
3. `node film/gen.mjs N01 … N10`, `python tools/stills.py` to check every clip once the pictures exist, then `bash tools/render.sh <clips>` and `bash tools/join.sh`.
4. `PUBLISH.md` with chapter times, the description block with sources, "how this was made", and "AI use: Yes".
5. Fill the EP27 row in `projects/SERIES_LOG.md`.

## Before upload

- Open the sources in `FACT_SHEET.md` once; they were read as search results only.
- Check the date of Kafka's visit (N04). If it does not hold, that line needs a new recording.

## How to change things

| To change | Edit | Then |
|---|---|---|
| A graphic on a line | `script/fx_table.mjs` | `node script/build.mjs`, `node film/gen.mjs <clip>` |
| The look of a file page | `film/case.mjs` | `node film/gen.mjs <clip>` |
| Spoken words | `script/chNN.mjs` | Record that clip again, `python script/align.py`, rebuild |
| The map coastline | `film/build_europe.mjs` (needs `world-atlas` and `topojson-client`) | `node film/build_europe.mjs film/europe.json` |

Setup of the render tools: `bash ../nk-ep23-hitler/tools/setup.sh`. The full recipe is in `../nk-ep20-capstone/STATUS.md`.
