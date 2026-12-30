# EP49 · வரலாற்றுல இருந்த இடைவெளிகள் · status

Last update: 23 Dec 2026 (turn 2 of this film): **the film is finished and on Drive.** Branch `arena/d486087a-hyperframes`.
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
- Pictures **011, 012, 013, 014, 01## Done on 23 Dec (turn 2)
- Pictures **011, 012, 013, 014, 016, 017, 018, 019, 021, 022** generated and looked at in full size; all used.
  Drive: `EP49_pictures_b.zip` `1VrG-bmsOUQIIhW-fWtlpsG1-Jw42lDPV` (as generated).
  **017** came back with walkers in T-shirts and shorts: window cut above the nearest (`CROP`), four in the middle distance filled with the
  road's colour (`FILL` in `tools/sheet.py`; the first try used a measured grain of 12 levels and gave salt and pepper: the grain is 3).
  **021** showed two masked heads: window cut below them (`CROP`).
- Rendered and looked at in frames: **N03** (101.4 s), **N04** (98.5 s), **N05** (95.5 s), **N06** (104.4 s), **N07** (75.7 s); 350 to 385 s of work each.
  Drive: `EP49_clip_N03.mp4` `1DNM1YC39pY-_q6s3QZXNC-zgYrP6ctNK`; `EP49_clip_N04.mp4` `1SuYmLOFqMC4RlZUJON9Gl6Zt2oz77sHe`;
  `EP49_clip_N05.mp4` `1kBCLsD3mBF_ftMcz0C3SERMhX9GGIn1g`; `EP49_clip_N06.mp4` `163R51zEKwwOSMr_Sfp5to7zzUjg4-fVh`;
  `EP49_clip_N07.mp4` `1Z0BjBWny02xUs13mxFkwcT9vsTRELK28`.
- Checks on all 7 clips: `caplines.mjs` 0 of 205 captions on more than two lines; `statwidth.mjs` 120 texts, 0 too wide;
  `lint_empty.mjs 2` no plate empty longer than 2 s.
- **The film:** `tools/join.sh full` → `out/final/EP49_Gaps_FULL_1080p.mp4`, 338,051,895 bytes, 641.8 s (10 min 42 s),
  md5 `5f275d360f3dbd7294677bebe2730ca9`; -14.8 LUFS, peak -3.2 dBFS (gain 2.5 dB); decoded from start to end without an error;
  20 frames of the joined film looked at. **Drive: file id `1qBS0L8l_eRHuSks1JX2wVKyIXgy0UZ4a`**, size and md5 equal the local file.
  Sent by the relay: 4 pieces in one push, edge function `ep49-relay`, one call with blocks of 16 MB (8.3 s). Afterwards the function
  was deleted and the branch reset to the commit before the pieces.
- `PUBLISH.md` written. Row 49 of `../SERIES_LOG.md` corrected: it had claimed that no fact went to the recording unconfirmed.

## Not done
- Nothing on the list. Nobody has listened to the narration or watched the film through: see `PUBLISH.md`, sections 4 and 5.

 fast-forward to the remote head of the branch.
2. `bash tools/setup.sh` (about 2 minutes), then `. /tmp/hfenv.sh`.
3. Download from the Drive folder into `google_drive/` (never committed): `EP49_narration_*.zip`, `EP49_pictures_*.zip`, `EP49_clip_*.mp4`;
   `bash tools/restore.sh`.
4. `bash tools/restore.sh` also draws the three charts and fills `out/img` (`tools/sheet.py 1 23`).
5. `node film/gen.mjs N03` … ; `bash tools/render.sh N03 N04 …` (skips a clip whose mp4 exists).
