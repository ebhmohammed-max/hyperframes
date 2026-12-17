# EP46 status (Nabonidus): FILM MADE AND DELIVERED

Written 17 Dec 2026, at the end of the fifth working turn after the reset.

## The film
- `EP46_Nabonidus_FULL_1080p.mp4`: 769,712,139 bytes, 23 min 15 s (1,395.3 s), md5 `1b4b629aafc04cf8b504a931a7afde46`,
  -14.8 LUFS, peak -3.2 dBFS (join gain +2.5 dB, unchanged).
- On Drive: folder `EP46_Nabonidus` (id `1c-301-TwuF5l7weSeBXhB_xTyrzyLtv7`), file id `1wetIGj3rICv_hoLRNKQWnEJGj2Dx4tQt`;
  size and md5 on Drive equal the local file.
- Also in the folder: the 17 pieces (`EP46_clip_<id>.mp4`), `EP46_narration_a.zip`, `_b.zip` (16 recordings),
  `EP46_pictures_a.zip`, `_b.zip`, `_c.zip` (25 pictures; 016 in `_c` replaces 016 in `_b`). `tools/restore.sh` puts
  them back after a reset; unpack `_c` last.
- Upload sheet: `PUBLISH.md` (settings, description, chapters, 13 doubts, what was and was not checked).

## The pieces
- Script: 15 clips, 120 lines, 2,424 words. Recordings: 16 (voice-02). Pictures: 25 generated. Maps: 11.
- Clip lengths (s): N01 81.8, TITLE 10.0, N02 98.9, N03 86.9, N04 93.2, N05 93.5, N06 92.8, N07 97.6, N08 99.5,
  N09 106.6, N10 87.7, N11 92.6, N12 89.7, N13 91.4, N14 86.6, N15 74.3, END 12.0.
- Loudness of the clips before the gain: -16.4 to -17.2 LUFS, peaks -1.2 to -1.6 dBFS.

## Pictures that needed repair
- 016 came back as a modern dig and was made again (`shots/redo.md`); the second is the one in the film.
- 012 and 019 are windows of the first result (`CROP` in `tools/sheet.py`), a little soft.
- 016, 028 and 030 came back with black bars of exactly 12 px; `tools/sheet.py` now trims from 10 px (it was "over 12").

## Not checked (also in PUBLISH.md, section 5)
- Nobody listened to the narration. No clip was watched from start to end: two or three frames of each were looked at.
- No specialist has read the script; the translations were read in parts and through search extracts.

## How the film went to Drive (734 MB; the connector's upload stops at 100 MB)
The way of `../nk-ep45-silkroad/tools/relay/README.md`, with these figures:
- 12 pieces of 67,108,864 bytes (`split -b 67108864`), two temporary commits of six pieces, about 70 s a push.
- Edge function `ep46-relay` in the Supabase project `kprkrrqnjzladixmyzcp`.
- **A request of 64 MiB (`ch` = 67108864) failed at once: status 546, `WORKER_RESOURCE_LIMIT`.** The EP45 note that 64 MiB
  "worked" does not hold for a fresh function; with `ch` = 16777216 the film went in two calls (336 MB, then the rest,
  13 to 16 s each), no 429. Nothing was lost by the failed call: the function asks Google for the offset every time.
- Afterwards: function deleted, branch reset to the commit before the pieces and force-pushed, `relay_tmp/` removed,
  local objects pruned.
