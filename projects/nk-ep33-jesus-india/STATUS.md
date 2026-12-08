# EP33 status

**Film:** இயேசு இந்தியாவுக்கு வந்தாரா? (Jesus in India: the lost years), asked for at 25–35 minutes.
**State:** in production. Script built (25 clips, 163 lines, about 32.6 min of voice). N01–N19 recorded; title and N01–N05 rendered; not joined.

## Done

Turn 1 (8 Dec 2026):
- Project made from EP32's code; script (`script/ch00.mjs`–`ch03.mjs`), form and tags in `script/script.mjs`, `OUTLINE.md`.
- Sources read: Notovitch's own text (chapters I–VII and the journey), Müller 1894, Douglas 1896 (`FACT_SHEET.md`).
- Narration N01–N10; pictures 001–010; row in `projects/SERIES_LOG.md`.

Turn 2 (8 Dec 2026):
- Narration N04 again (corrected sentence) and N11–N19: N01–N19 recorded, 1,473.6 s, aligned (125 lines, 0 flagged).
- Pictures 011–020 made, looked at (all usable; nobody shown as Jesus; people from behind or far away), uploaded.
- Second source check, N18–N25 (`FACT_SHEET.md`): three corrections (N19 one phrase, N21 two sentences).
- Film code is now this film's: `film/reg.mjs` (walnut and ochre; plates `shelf`, `book`, `qa`, `chain`, `name`, `dots`, `trail`,
  `map`, and the kept `line`, `cards`, `quote`, `list`, `bars`), `film/gen.mjs` (shelf card for each chapter), `film/title.mjs`.
- `script/fx_table.mjs` for N01–N09; plates checked on stills (`tools/platestill.mjs`) and corrected.
- Shot list extended to N12 (41 rows).
- Rendered: TITLE, N01–N05 (see "Renders" below for what was looked at).

## Not done

- **Record N19 again** (one phrase corrected after it was recorded) and N20–N25, END (`narration/text/`). The speech tool allows
  ten clips a turn; the ten of turn 2 were N04, N11–N19.
- `script/fx_table.mjs` for N10–N25; plates `chain`, `name`, `dots`, `trail` are written but not yet used or seen on a still.
- `film/end.mjs` is still EP32's (imports names that no longer exist); `narration/end.json` for this film.
- Shot rows for N13–N25; pictures from 021 (ten a turn). To look at again: 004 (the four books read as wooden blocks),
  008 (the ship's prow looks northern, not Roman), 009 (coins look new).
- Render N06–N25, END; join; relay to Drive; `PUBLISH.md`; PR #1 section; `SERIES_LOG.md` row revised.

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. `bash projects/nk-ep23-hitler/tools/setup.sh` (toolchain; then `. /tmp/hfenv.sh`)
3. Download the zips below from Drive; narration mp3 into `narration/`, pictures into `out/raw/` as `NNN.jpg`
   (the zip holds the long names of `shots/prompts.json`; `tools/restore.sh` renames them); rendered clips into `out/renders/`.
4. `node script/build.mjs`, `$PY script/align.py N01 … N19`, `$PY tools/batch.py 1 1 10`, `$PY tools/batch.py 2 11 20`.

## Drive

| What | Id | Bytes |
|---|---|---|
| Folder `EP33_Jesus_India` | `11BQpO4im49YTC6AD6wcf-0fE-bNeEK1h` | |
| `EP33_narration_N01-N19.zip` (current; N04 new take; **N19 has the old phrase**) | `1GVm0TRCBLedIfxAMYi2Tk8Z7kfdiZB3l` | 11,802,248 |
| `EP33_narration_N01-N10.zip` (superseded: old N04) | `1L0HtWzk-4cV9QS7-G8B_FxqUuNFMydRC` | 5,837,371 |
| `EP33_B01_images_001-010.zip` | `1B-3YKI2J3_NF-XxssSaFGeh9AKPUhH73` | 2,376,935 |
| `EP33_B02_images_011-020.zip` | `1jnHyIUkM-b8SD0ShKz3TNqYx8yNdD_KR` | 2,411,924 |
