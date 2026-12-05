# EP27 status

**Film:** காலி சுவர் · மோனா லிசா திருட்டு, 1911. A police file in nine dated entries (see `OUTLINE.md`).
**State on 3 Dec 2026: finished.** The film is joined and on Drive; `PUBLISH.md` has the link, the chapter times, the description draft and the list of things to check before upload.

## What exists

| Part | State | Where |
|---|---|---|
| Script | 10 clips, 66 lines, 11,380 characters, 1,407 words | `script/ch00.mjs`–`ch04.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 (717.0 s) and the end line (7.4 s) | `narration/align.json`, `narration/end.json`; audio on Drive: `EP27_narration.zip`, `EP27_END_narration.zip` |
| Pictures | 39 (015 made twice; the second is used) | Drive `EP27_MonaLisa/images`: four batch zips and `EP27_R1_images_015.zip` (unpack R1 last; `tools/restore.sh` does this) |
| Graphics | 12 kinds of file page on 16 lines | `film/case.mjs`, `script/fx_table.mjs` |
| Clips | 12 rendered (N01–N10, TITLE, END) | Drive `EP27_MonaLisa/clips_work`, seven zips; unzip into `out/renders/` |
| Film | 12 min 53 s, 408 MB | Drive `EP27_MonaLisa/EP27_MonaLisa_FULL_1080p.mp4` |
| Documents | Fact sheet, outline, cast, publish sheet | `FACT_SHEET.md`, `OUTLINE.md`, `shots/CAST.md`, `PUBLISH.md` |

## Open points

- Nobody has watched the film or heard the narration.
- The sources were read as search results only.
- Kafka's visit (entry 3) is not checked.
- Small picture flaws are listed in `PUBLISH.md`, section 4.

## Lessons from this film

- Background renders started in one turn keep running in the next. Check `ps` before starting a render, or two renders write the same clip.
- A picture that shows a face where the shot list asked for hands is cheaper to make again than to crop: the raw pictures are 1376 × 768.
- `tools/stills.py` samples only cards and graphics; sample the rendered clip as well to see how long a picture is held.

## How to change things

| To change | Edit | Then |
|---|---|---|
| A graphic on a line | `script/fx_table.mjs` | `node script/build.mjs`, `node film/gen.mjs <clip>` |
| The look of a file page | `film/case.mjs` | `node film/gen.mjs <clip>` |
| Spoken words | `script/chNN.mjs` | Record that clip again, `python script/align.py`, rebuild |
| The map coastline | `film/build_europe.mjs` (needs `world-atlas` and `topojson-client`) | `node film/build_europe.mjs film/europe.json` |

Setup of the render tools: `bash ../nk-ep23-hitler/tools/setup.sh`. The full recipe is in `../nk-ep20-capstone/STATUS.md`.
