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

## Turn 5 (14 Dec 2026) — film finished

- Pictures 041–049 (N15–N18) generated, looked at on the sheet and enlarged, all kept. Notes: 043 blurred figures behind
  the hands; 046 an invented queue (not a photograph of November 2016), three small men at the far end face the camera;
  048 an invented Swiss square with a notice board whose lines cannot be read. Zip `EP39_B05_images_041-049.zip`.
- N14–N18 generated, stills looked at before rendering (plates, struck-out entries, lists with figures). One label shortened
  (N16 line 2: "நோட்டுகளின் மொத்த மதிப்பு").
- Rendered, frames looked at inside the lines (`tools/ftimes.py`), uploaded: N18, N16, N15, N14, N17.
  **N17 was rendered twice:** its last line speaks of a signature in a bank branch and the first render ended on the market
  street; `script/fx_table.mjs` now ends it on `signing_pen`. Valid file `EP39_N17_v2.mp4`.
- TITLE, END, N01, N04, N06, N07 downloaded from Drive (the machine had been wiped), all 20 parts joined with
  `tools/join.sh`: **`EP39_Money_FULL_1080p.mp4`, 1431.2 s (23 min 51 s), 620,794,611 bytes,
  md5 `8aee473187b21e7dff36a12b2d580617`, −14.7 LUFS, true peak −3.2 dBFS.** Fourteen frames of the joined file looked at.
- Sent to Drive through the relay (seven pieces, two pushes, three calls; edge function `ep39-relay` made and deleted,
  temporary commits removed). **Drive id `1WQY7huD2KqA_M_PX_SzLuBn1MPS6Dh4F`**, md5 on Drive the same.
- `PUBLISH.md` filled; series log row 39 confirmed.
- **Not done by anyone: watching the film, listening to it.**

## Turn 4 (14 Dec 2026)

- Pictures 031–040 (N11–N14) generated and looked at on the sheet and enlarged. Kept with a note: 031 blurred shop signs at
  the left edge, passers-by with dark faces; 032 a woman at a stall in profile, small; 038 and 039 slips with a faint printed
  pattern, nothing legible.
- All 49 picture rows are now in `shots/shots.txt` (041–049 not generated yet: ten pictures a turn).
- **A timing fault found and mended (`film/fx.mjs`, function `U`).** A row or figure on a plate comes in at "sentence n" of
  its line. That time was estimated from the share of letters over the whole line; in 36 of 223 places it was 0.6 to 2.2 s
  off, mostly early. Seen in N13: the plate left the screen as the voice said its last row. The time is now the measured
  start of that sentence (`narration/align.json`, `un`), the same the captions use. `tools/utimes.py` lists the places.
  Clips whose times changed: N02, N03, N05, N08, N09, N10 (already rendered and uploaded) and N11–N14, N18.
  N01, N04, N06, N07 did not change.
- Rendered with the new times, frames looked at, uploaded: N13 (`EP39_N13_v2.mp4`; the first `EP39_N13.mp4` is out of date),
  N12, N11. Rendered again with the new times, frames looked at, uploaded as `EP39_<part>_v2.mp4`: N02, N03, N05, N08, N09,
  N10. In `tools/clip_ids.tsv` the rows ending `_v2` are the valid ones; the older files of those parts are marked out of
  date and stay on Drive. Valid parts now: TITLE, END, N01–N13 (15 of 20).
- `PUBLISH.md` drafted (film file, chapter times and pictures 041–049 still to fill).
- `tools/ftimes.py <clip>`: the times to look at for a clip. `tools/chapters.py` now prints "கணக்கு n · title".

## Turn 3 (14 Dec 2026)

- Pictures 021–030 (N07–N10) generated and looked at on the sheet. Nothing that can be read, no clear face. Kept with a note:
  022 has an empty yellow signboard band on one building, 023 blurred notices behind the counter, 027 a vendor's face in deep
  shadow, 025 is a modern glass boardroom.
- The planned row `N10|2|port_containers` was dropped: the film has **49 pictures**, not 50.
- `script/fx_table.mjs`: a `REUSE` table at the end names, for lines without a picture of their own, which earlier pictures
  they show. Filled for N07–N18.
- `film/fx.mjs`: a label of a number pair now shrinks by itself to fit its half of the screen (the build stops if it would
  fall under 27 px); an entry struck out in an account is less faint and its strike is thicker.
- Stills of N07–N10 looked at (`_sheet_E39SB1`, `_sheet_E39SB2`), two faults mended (a pair label ran off the edge in N07;
  struck-out entries too faint in N08 and N10).
- Rendered, frames looked at, uploaded: N07–N10 (77.9, 58.2, 65.1, 87.2 s). With the earlier parts: 799 s of the film.
- Rows 31–40 (N11–N14) moved into `shots/shots.txt`; their prompts are in `shots/prompts.json`. **Not generated yet**: the
  limit of ten pictures a turn was used for 021–030. Row 38 (`wheelbarrow_paper`) was changed from look S to P, because
  look S says "present-day India" and the scene is in southern Africa.

## Turn 2 (14 Dec 2026)

- Narration complete: N11–N18 and END recorded (`voice-02`). All 18 clips aligned: 92 lines, none flagged. Voice total 1,361 s
  (22 min 41 s); with title, cards and end card the film will run about 24 minutes. `narration/end.json` written
  (END text: "பதிமூணு ரூபாய் காகிதம். எண்பத்தேழு ரூபாய் கணக்கு. மூணு வாக்குறுதி." and the request to subscribe).
- Pictures 011–020 (N03–N06) generated and looked at on the sheet: no writing, no note design, no face. 020 checked enlarged.
- Film code is now this film's own:
  - `film/fx.mjs`: palette (ledger green, cream, mint = asset side, blue = liability side, red rule); new plate `acct`
    (a two-sided account, entries written in, an entry can be struck out; "words|amount"); `dd` of EP38 removed.
  - `film/gen.mjs`: account card ("கணக்கு n / 6", title, line, the book as a two-sided account with one entry a side, six boxes;
    the last chapter shows the three promises instead). `credit()` no longer names EP38. Subscribe pop-up moved to N02 line 5.
  - `film/title.mjs`: an empty account draws itself, one entry on each side in the same instant, "=", then the title.
  - `film/end.mjs`: a bar of a hundred, 13 and 87, three small accounts, the request.
  - `script/fx_table.mjs`: plates for N01–N06 (N07–N18 still to write). Card entries of N04, N12, N15 reworded in the script
    (cards are not spoken) so that the word "கடன்" is not used for both the loan and the liability side.
  - `tools/stills.py` adjusted (prefix `E39S`, `acct`). `tools/clip_ids.tsv` started (header only).
- Stills of TITLE, END, N02, N04 looked at (`google_drive/_sheet_E39SA1.jpg`, `_sheet_E39SA2.jpg`); two faults found and mended
  (end card: two sentences ran into each other; account plate: foot line too small).
- Rendered, frames looked at, uploaded: TITLE (9 s), END (13 s), N01–N06 (86.7, 94.9, 85.2, 75.8, 80.7, 66.3 s) = 511 s of the
  film. A part renders in about 6.5 minutes. Parts measure −16.4 to −16.6 LUFS (the join raises them with gain 2.5).
  Faults found on frames and mended before the kept render: number pairs too small (N01, N03, N05; sizing now counts
  only letters that take width), a pair label that reached the divider (N01, N03). Ids: `tools/clip_ids.tsv`.
- `shots/next_rows.txt`: the 30 picture rows for N07–N18, planned but not yet in `shots/shots.txt`.
- Fact sheet: two rows moved from M to S (Zimbabwe 2009; shredding of soiled notes).

## Next

Nothing is left to make. Before upload (yours): watch and listen once, write your role into the description, decide the
doubts of `PUBLISH.md` section 4. If a part has to be made again: `node film/gen.mjs <part>`, `bash tools/render.sh <part>`,
put every valid part (table `tools/clip_ids.tsv`) into `out/renders/<part>.mp4`, `bash tools/join.sh`, relay
(`tools/relay/README.md`).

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
| `EP39_narration_N11-N18_END.zip` | `1WDSKynCf9he4Sec9kHY9X41gu4mSBp34` | 4,960,961 |
| `EP39_B02_images_011-020.zip` | `13xC-Fr6a6K_rj8zKS4CtYUC41aS7xH6E` | 1,810,304 |
| `EP39_B03_images_021-030.zip` | `1CwXe5s7FTxZrLwvXMrRIjCLZWw-NNY-8` | 1,887,978 |
| `EP39_B04_images_031-040.zip` | `1nO4C8V97f1vP9dKvEyAVazJstFfOjHvY` | 1,759,288 |
| `EP39_B05_images_041-049.zip` | `1dRufwnjmOD9zEz3kTBsunVBXt1NFMH47` | 1,582,132 |
| **`EP39_Money_FULL_1080p.mp4`** (the film) | `1WQY7huD2KqA_M_PX_SzLuBn1MPS6Dh4F` | 620,794,611 |
| film parts `EP39_<part>.mp4` | see `tools/clip_ids.tsv` (a row ending `_v2` replaces the row without it) | |
