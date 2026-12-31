# EP54 · மம்மி செஞ்ச பட்டறை கிடைச்சது · status

**In work.** Turn 1 done (31 Dec 2026): script, narration, look, first ten pictures, title, end card, N01, N02, preview.

## Done

- Script frozen: 7 clips, 55 lines, 910 words (`script/ch01.mjs`, `SCRIPT_TA.md`). Narration recorded (voice-02): 487 s.
- Papers: `FACT_SHEET.md`, `OUTLINE.md`, `SHOTLIST.md`, row 54 of `../SERIES_LOG.md`.
- The look "the shaft": `film/look.mjs`, `gen.mjs`, `fx.mjs`, `title.mjs`, `end.mjs`.
- Plates written for N01 and N02 (`script/fx_table.mjs`).
- Pictures 001–010 of 30. Renders: TITLE, END, N01, N02.

## To do

1. Pictures 011–020 (N03 to N05), then 021–030 (N05 to N07): ten a turn. Prompts in `shots/prompts.json`.
2. Plates for N03–N07 in `script/fx_table.mjs` (every word on a plate is said in its line); `node tools/measure.mjs` after.
3. Stills (`$PY tools/stills.py <clip> --E54x`), then renders N03–N07, one process at a time.
4. `bash tools/join.sh full`; the film to Drive (over 100 MB: the relay, `../nk-ep45-silkroad/tools/relay/README.md`).
5. `PUBLISH.md` (title, description, chapters, sources), `tools/chapters.py`.

## Drive: folder `EP54_FuneralHome` · `1ja-R5YgVNqchTg376KI-lTabexycHrJL`

| File | Id |
|---|---|
| `EP54_narration_a.zip` (N01–N07, END) | `1urnFPnk-nsJIlbJ4DS_OOkmyETc1i92G` |
| `EP54_pictures_a.zip` (001–010) | `1C2ZzpcXzID5bzQHIsRcDgD5b8H_tghzK` |

## After a workspace reset

`git fetch` and reset to the branch; `bash tools/setup.sh` (by start_process); download the zips and clips of the Drive folder
into `<repo>/google_drive/`; `bash tools/restore.sh`.

## Notes

- Pictures come back 1376 × 768; `tools/sheet.py` scales them to 1920 × 1080 (`out/img`).
- 027 (the silver mask) has look **A**: an artefact with a face; its prompt drops "no faces visible" and shows no person.
- `tools/measure.mjs` now measures Noto Serif Tamil and every text of the plates; `look.mjs` `tw()` uses the measured width.
- Doubts for the user: see the end of `FACT_SHEET.md`.
