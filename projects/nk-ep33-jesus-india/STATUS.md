# EP33 status

**Film:** இயேசு இந்தியாவுக்கு வந்தாரா? (Jesus in India: the lost years), asked for at 25–35 minutes.
**State:** in production. Script built (25 clips, 163 lines, about 32.5 min of voice). Not rendered, not joined.

## Done (turn 1, 8 Dec 2026)

- Project made from EP32's code; new script (`script/ch00.mjs`–`ch03.mjs`), form and tags in `script/script.mjs`, `OUTLINE.md`.
- Narration N01–N10 recorded (728.8 s) and aligned (66 lines, 0 flagged).
- Sources read: Notovitch's own text (chapters I–VII and the journey), Müller 1894, Douglas 1896 (`FACT_SHEET.md`).
- One correction from the reading: N04, the date of the English edition. **N04 must be recorded again**; the recording on Drive
  still has the old sentence.
- Picture code for this film (`shots/expand.py`), shot list for N01–N06 (23 pictures), pictures 001–010 made and uploaded.
- Row in `projects/SERIES_LOG.md`.

## Not done

- Narration N11–N25 (15 clips) and N04 again. N19–N25 are not yet compared with anything (`FACT_SHEET.md`): check, then record.
- `film/reg.mjs`, `gen.mjs`, `title.mjs`, `end.mjs`, `fx.mjs` are still EP32's: shelf card, book pages, chain, maps, name plate.
- `script/fx_table.mjs`; shot list for N07–N25; pictures from 011.
- Render, join, relay to Drive, `PUBLISH.md`, PR #1 section.
- Pictures to look at again: 004 (the four books read as wooden blocks), 008 (the ship's prow looks northern, not Roman).

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. `bash projects/nk-ep23-hitler/tools/setup.sh` (toolchain; then `. /tmp/hfenv.sh`)
3. Download the zips below from Drive; narration mp3 into `narration/`, pictures into `out/raw/` as `NNN.jpg`
   (the zip holds the long names of `shots/prompts.json`; `tools/restore.sh` renames them).

## Drive

| What | Id | Bytes |
|---|---|---|
| Folder `EP33_Jesus_India` | `11BQpO4im49YTC6AD6wcf-0fE-bNeEK1h` | |
| `EP33_narration_N01-N10.zip` (N04 is the old take) | `1L0HtWzk-4cV9QS7-G8B_FxqUuNFMydRC` | 5,837,371 |
| `EP33_B01_images_001-010.zip` | `1B-3YKI2J3_NF-XxssSaFGeh9AKPUhH73` | 2,376,935 |
