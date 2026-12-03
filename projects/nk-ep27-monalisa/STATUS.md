# EP27 status

**Film:** காலி சுவர் · மோனா லிசா திருட்டு, 1911. A police file in nine dated entries (see `OUTLINE.md`).
**State on 3 Dec 2026:** script, narration, end line and graphics are done. 29 of 39 pictures are made (030–039 remain). Nine of twelve clips are rendered (title, end card, N01–N07); N08, N09 and N10 wait for their pictures. Nothing is joined yet.

## Done

| Part | State | Where |
|---|---|---|
| Script | 10 clips, 66 lines, 11,380 characters. Spoken text is frozen | `script/ch00.mjs`–`ch04.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 recorded, 717.0 s, timing checked (0 lines flagged) | `narration/align.json`; audio in Drive `EP27_MonaLisa/EP27_narration.zip` |
| Shot list | 39 prompts (the cemetery shot was dropped; the film ends on the man seen from behind) | `shots/shots.txt`, `shots/prompts.json`, `SHOTLIST.md` |
| Pictures 001–029 | Made. 015 was made again (hands only, no face) | Drive `EP27_MonaLisa/images`: `EP27_B01_images_001-010.zip`, `EP27_B02_images_011-020.zip`, `EP27_B03_images_021-029.zip`, `EP27_R1_images_015.zip` (unpack the R1 zip last) |
| Rendered clips | TITLE, END, N01–N07 | Drive `EP27_MonaLisa/clips_work`, four zips; unzip into `out/renders/` |
| End line | Recorded, 7.4 s | `narration/text/END.txt`, `narration/end.json`; audio is `narration/END.mp3` (not in Git) |
| Graphics | 12 kinds of file page, tested on stills | `film/case.mjs`, placed per line in `script/fx_table.mjs` |
| Entry cards, labels, number cards | Restyled as paper for this film | `film/gen.mjs`, `film/fx.mjs` |
| Title | File cover, 9 s, after N01 | `film/title.mjs` |
| End card | Last sheet of the file; code written | `film/end.mjs` |
| Fact sheet, outline, cast | Written | `FACT_SHEET.md`, `OUTLINE.md`, `shots/CAST.md` |

## To do

1. Pictures 030–039, then `bash tools/restore.sh` and `python tools/batch.py <batch> <from> <to>`; upload each zip to Drive `images`.
2. Put `narration/END.mp3` on Drive with the narration.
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
