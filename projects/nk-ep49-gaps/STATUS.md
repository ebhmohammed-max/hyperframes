# EP49 · வரலாற்றுல இருந்த இடைவெளிகள் · status

Last update: 22 Dec 2026 (turn 1 of this film): **in the making; 2 of 7 clips rendered (N01, N02), with the title and the end card.** Branch `arena/d486087a-hyperframes`.
Drive folder `EP49_Gaps`, id `1dAzKf9i9arcA_qYxKm2dGAcVaP9Gk5as`.

## Done
- Topic from the user: "Hidden Gaps In History We Now Understand"; 8–12 minutes; the telling and the screen design may change; pictures and voice stay.
- Script frozen and recorded: 7 clips (N01–N07), 63 lines, 1,098 words, voice 578 s; END 9.4 s. Form: a ring of keys (five small keys in the order
  of the year they were found, a sixth lock without a key). Opening CLAIM, closing OPEN. Line timings `narration/align.json` (63 lines, none flagged),
  `narration/end.json`. Drive: `EP49_narration_a.zip` `1W9xH7zbOEw3tayK8H1K5oUWOH15NNh6d` (N01–N07, END).
- New look, "the key ring": `film/look.mjs` (umber ground, brass = the key, verdigris = ours, ivory = on record; `ring()` the spine of six rows),
  part cards, `film/title.mjs` (lock plate, five keys and a dashed sixth), `film/end.mjs` (the full ring, three phrases, the button).
- Plates: `script/fx_table.mjs` filled for all 7 clips. `tools/platecheck.mjs` on all 7: 44 reports, every one a "·", a unit, or a word said with a
  case ending (read one by one); no plate carries a word the voice does not say. `tools/caplines.mjs` N01, N02: no caption over two lines.
- Stills of every plate of N03–N07 were made and looked at before their pictures exist (`tools/stills.py`, sheets `out/sheets/still_E49*.jpg`).
  Found and mended there: chips lay on the town names of the Indus chart (now `dim: true` on those two chips plates, N04 lines 4 and 8, and
  the chart moved down); the word for Europe and the word for Kyrgyzstan stood under the chips (both moved below the chip band).
- Charts drawn in code (`film/maps.mjs`, no borders): `indus` (015), `plague` (020), `europe` (023); every name inside the safe zone.
- Pictures: 23 on the shot list (20 generated, 3 charts). Generated and looked at on contact sheets: **001–010**.
  Drive: `EP49_pictures_a.zip` `1WBEzldF1xNugCAj5kkKm76pZC_6J36Mq` (001–010, as generated).
- Rendered and looked at in frames: **TITLE** (10 s), **N01** (54.1 s), **N02** (88.2 s, third render), **END** (14 s, third render).
  Drive: `EP49_clip_TITLE.mp4` `1qFxFXw5HfEH5jxC4Iemg8QsEGZqzaQ_1`; `EP49_clip_N01.mp4` `174qfaaCxMUV4p-v1E9x9i-_-EfHbFpTV`;
  `EP49_clip_END.mp4` `1GugiGoEvvvTaBimxfpGi-ug-rSps9Dgl`;
  `EP49_clip_N02.mp4` `1nwS0eDlx9R0zNeiy1KxrQPzXdAxa-kGG`.
- The ring was mended twice after the first renders (header ran into its sub-line; key words touched the matter column): `YW` 96, `KW` 250,
  key words 27 px, matter at least 25 px. N01 carries no ring and was not rendered again.
- `FACT_SHEET.md`: sections 9 and 10 name the four statements that were looked up only after the recording, and what still rests on search extracts.

## Not done
- Pictures **011, 012, 013, 014, 016, 017, 018, 019, 021, 022** (ten: one turn's allowance). Each is to be looked at in full size before a render.
- Renders of **N03–N07** (about 100 s of film each, about 7 minutes of work each, one at a time); frames of every plate looked at.
- Join (`tools/join.sh full`), loudness, full decode, upload by the relay (over 100 MB), `PUBLISH.md`.

## To continue after a reset
1. `git fetch` and fast-forward to the remote head of the branch.
2. `bash tools/setup.sh` (about 2 minutes), then `. /tmp/hfenv.sh`.
3. Download from the Drive folder into `google_drive/` (never committed): `EP49_narration_*.zip`, `EP49_pictures_*.zip`, `EP49_clip_*.mp4`;
   `bash tools/restore.sh`.
4. `node tools/mapgen.mjs && $PY tools/sheet.py 15 23` (the three charts); new pictures into `images/raw/NNN.jpg`, then `$PY tools/sheet.py a b`.
5. `node film/gen.mjs N03` … ; `bash tools/render.sh N03 N04 …` (skips a clip whose mp4 exists).
