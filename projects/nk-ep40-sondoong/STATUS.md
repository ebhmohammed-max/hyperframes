# EP40 — status

Film: "உலகின் மிகப் பெரிய குகை" (Hang Sơn Đoòng), 10–15 minutes asked; the film as generated is 14 min 0 s.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts: `FACT_SHEET.md`.

## Turn 1 (14 Dec 2026)

- Topic and length from the channel owner. Research (the explorers' paper of 2016 as the primary source). Project made from
  the EP39 tool set. Script written: 9 clips, 44 lines, 11,871 characters, 1,510 words (`script/ch00.mjs`).

## Turn 2 (14 Dec 2026)

- **Narration recorded: N01–N09 and END** (`voice-02`; 83.7, 91.7, 83.8, 93.8, 92.6, 91.0, 77.1, 89.2, 70.9, 7.3 s = 781 s).
  **The spoken text is frozen.** `script/align.py` → 44 lines, none flagged; `tools/endjson.py` → `narration/end.json`.
  - The recording was made before the figures were checked, which was the wrong order. The check was done straight after,
    against the paper: doline widths 110 m and 163 m are the paper's own (geology section); "no climbing equipment in 2009",
    38 °C, agarwood and 2008 are sourced (`FACT_SHEET.md`). **No line had to be recorded again.**
- `shots/expand.py` rewritten for this film (picture rules, looks J / C / D / X, `CAST`); `shots/shots.txt`: 30 pictures.
- **Pictures 001–010 generated** (N01, N02), sheet looked at: no face, no writing. 011–030 are not made (the tool allows ten
  pictures a turn).
- Film code written for this film: `film/cave.mjs` (the schematic long section; cross-sections to scale beside the vimana),
  station cards in `film/gen.mjs`, the `sect` plate in `film/fx.mjs`, `film/title.mjs`, `film/end.mjs`,
  `script/fx_table.mjs` (plates for all nine clips). A line in the lower bar says for the whole film that the pictures are
  generated illustrations, not photographs of the cave.
- All nine clips generate without error; stills of every card and plate looked at (`tools/stills.py`); corrected: the end
  card's three words overlapped; the entrance card's labels overlapped; station 6 showed the 90 m climb as a width.
- Rendering started: TITLE, N01, N02, END.

## Next

1. Pictures 011–020 (N03–N05), then 021–030 (N06–N09): `generate_image` with the prompts of `shots/prompts.json`, into
   `out/raw/NNN.jpg`; `$PY tools/batch.py <batch> <first> <last>`; look at the sheet; upload the zip.
2. `node film/gen.mjs N03 …`; `$PY tools/stills.py N03 …`; `bash tools/render.sh N03 …`; frames inside the lines
   (`tools/frames.sh`); upload each part.
3. `bash tools/join.sh`; loudness; upload the film (the relay if over 100 MB); `PUBLISH.md`; row 40 of `../SERIES_LOG.md`
   (now "in progress") confirmed on the finished film.

## After a wipe

`bash tools/setup.sh`; narration from `EP40_narration_N01-N09_END.zip`, pictures from the `EP40_Bnn_images_…` zips into
`out/raw/` (file names carry the number), then `bash tools/restore.sh`.

## On Drive (folder `EP40_SonDoong`, id `1uUm7loZ6pwLkUBhDEFUKJ5Qbwyg0v3K_`)

| File | Id |
| --- | --- |
| `EP40_narration_N01-N09_END.zip` | `1xrPymULaxsqEaH6C8g0yCWYpfwa31-G-` |
| `EP40_B01_images_001-010.zip` | `1wCFlqasyh_5n_dgLLFCmXW4vTnL3ZG_V` |
