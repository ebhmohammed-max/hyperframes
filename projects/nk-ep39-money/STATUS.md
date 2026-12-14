# EP39 — status

Film: "பணம் எப்படி உருவாகுது?" (How is money created?), 20–30 minutes asked; the script gives about 24½.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Doubts: `FACT_SHEET.md`.

## Turn 1 (14 Dec 2026)

- Project made from the EP38 tool set (`kit/`, `shared/`, `tools/`, `film/`, `script/build.mjs`, `script/align.py`,
  `shots/expand.py`). **`film/gen.mjs`, `film/title.mjs`, `film/end.mjs` and `film/fx.mjs` are still EP38's code with the
  name changed**: the layer card, the title and the end card must be rewritten for this film before anything is rendered.
- Research done; script written: 18 clips, 92 lines, 21,718 characters, 2,651 words (`script/ch00.mjs` N01–N10,
  `script/ch01.mjs` N11–N18; `node script/build.mjs` → `SCRIPT_TA.md`).
- **Narration recorded: N01–N10** (`voice-02`; 85.7, 89.6, 84.2, 70.6, 79.8, 65.3, 72.6, 57.2, 64.1, 82.0 s = 751 s,
  15.9 characters a second). **These ten texts are frozen.** Not recorded: N11–N18 and the end card.
- `script/align.py N01 … N10` → `narration/align.json`: 52 lines, none flagged.
- Pictures 001–010 generated (clips N01, N02), sheet looked at: no writing, no note design, no face.
- Row 39 added to `../SERIES_LOG.md`.

## Next

1. Record N11–N18 (eight calls) and the end card; `script/align.py` for them.
2. `script/fx_table.mjs`: plates. New kind needed in `film/fx.mjs`: a two-sided account (asset | liability) whose entries are
   written in and struck out.
3. `film/gen.mjs`: the two-sided chapter card ("கணக்கு n / 6"; `clip.card` = [asset, liability], `clip.stamp` = "book · line");
   colours of this film; `film/title.mjs`; `film/end.mjs`.
4. Pictures for N03–N18 (`shots/shots.txt` is append only), ten a turn.
5. Render, look at frames, join, upload, `PUBLISH.md`.

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `<repo>/google_drive/`, `/tmp`).

1. `git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD`; `bash tools/setup.sh` as a background
   process (about two minutes; then `. /tmp/hfenv.sh`).
2. Drive connector `download_file` (`{"input": {"file_id": …, "acknowledge_abuse": null, "supports_all_drives": true}}`) for
   every id of the table below; the files land in `<repo>/google_drive/`.
3. `for z in ../../google_drive/EP39_narration_*.zip; do unzip -o -q $z -d narration/; done`
4. `bash tools/restore.sh` (pictures from the `_images_` zips; film copies in `out/img`).
5. `node script/build.mjs && python3 shots/expand.py`.

## Drive

Folder `EP39_Money`, id `1p8NvpZbi_EqqIlmmiGqG8OB2Jbq8doWP`.

| File | Id | Bytes |
| --- | --- | --- |
| `EP39_narration_N01-N10.zip` | `1mHADGdMkFRNzoAK2VkfzVPMp2C6e-zFX` | 6,012,914 |
| `EP39_B01_images_001-010.zip` | `1J2-KWPYTQZiQMD4HIm2HwXCLb1UzUcE0` | 1,498,239 |
