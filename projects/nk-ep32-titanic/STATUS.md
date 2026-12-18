# EP32 status

**Film:** டைட்டானிக்: ஆறு எச்சரிக்கை · 1912 ஏப்ரல் 10–15 · விசாரணைப் பதிவுகளிலிருந்து, மணிக்கு மணி.
Topic from the user: "The Titanic, 1912", **8–12 minutes**, angle "four days from Southampton to the sinking, hour by hour from the
inquiry records". Started 7 Dec 2026. Plan: `OUTLINE.md`. Facts, sources and doubts: `FACT_SHEET.md`.

**The film is finished (8 Dec 2026): 30 pictures, 10 clips, joined, on Drive.** 672.5 s (11 min 12 s), 237,134,153 bytes,
md5 `a0562ebfb35572b169b342da6618e970`, -14.2 LUFS, true peak -2.0 dBFS:
https://drive.google.com/file/d/1ZbsbH9V0PFSbUdUBowZaOZhqjLf1iF7W/view · Publish sheet: `PUBLISH.md`.

## Done (turn 1, 7 Dec 2026)

- Research; the form (a wireless log read by the clock; six ice messages); `OUTLINE.md`; `FACT_SHEET.md` (the ice chapter, speed,
  weather, collision and finding of the British report re-read on the day; the rest listed as "from memory").
- Project made from EP31's code. **Script: 8 clips, 54 lines, 9,848 characters; frozen** (`script/ch00.mjs`, `script/ch01.mjs`).
- **Narration N01–N08 and END recorded** (voice-02) and aligned, 0 lines flagged: 56.8, 69.5, 63.6, 76.2, 87.0, 83.6, 86.6, 91.6 s
  (615 s) and END 7.2 s. `narration/end.json` written.
- Shot list: 30 rows (`shots/shots.txt` → `shots/prompts.json`, `SHOTLIST.md`). **Pictures 001–010 made** (N01, N02, N03 lines 0–3).
- **Film code for this film:**
  - `film/reg.mjs`: plates `msg` (message form, stamp, the paper's way to the bridge), `chart` (ice region), `atl` (North Atlantic
    from real coastlines), `hull` (16 compartments), `tally` (six slips and their marks), `line` (timeline; not used yet), `back`
    (clock turned back), `cards`, `quote`, `list`, `bars`. The header comment lists every argument.
  - `film/gen.mjs`: clock card (clock face, time, date, six slips, title, place); `CARD_BG` names the picture of each card.
  - `film/title.mjs` (9 s: the voyage on the map, six slips, the title); `film/end.mjs` (11 s: six slips, their marks, subscribe).
  - `script/fx_table.mjs`: **all eight clips filled** (plates, number cards, `reuse` for lines without a picture of their own).
  - Every plate checked on stills (`node tools/platestill.mjs <dir> [clips]`).
- Renders: see the table.

## Done (turn 2, 7 Dec 2026)

- Pictures 011–020 made, looked at on the sheet (all usable: figures from behind, no lettering), zipped, on Drive.
- N03, N04, N05 rendered and checked on frames; picture 009 cropped and N03 rendered again.
- Row 32 in `projects/SERIES_LOG.md` (opening NUM, closing REF; neither used by EP30 or EP31).
- Rendered clips uploaded to Drive (table below).

## Done (turn 3, 8 Dec 2026)

- Pictures 021–030 made, looked at on the sheet (all usable: figures from behind or far away; the sinking wide, nobody in the
  water; no lettering), zipped, on Drive.
- N06, N07, N08 rendered and checked on frames. The first render of N06 showed three faults that the plate stills had not: the
  reply label of message 6 lay on the "வயர்லெஸ் அறை" label, the damage label of the hull lay on the funnels, and the "about 37
  seconds" card said "from sighting to collision" (the report gives 37 s as the time of the turn in trials with the Olympic).
  Fixed in `film/reg.mjs` and `script/fx_table.mjs`; N06 rendered again and checked. The first render was never uploaded.
- `tools/chapters.py` corrected (clock-card clips N02–N08, END 11 s; lengths from the renders).
- Joined with `tools/join.sh` (+3.0 dB and limiter): -14.2 LUFS, true peak -2.0 dBFS; the whole file decodes without an error;
  24 frames across it looked at (joins, clock cards, end card).
- Film to Drive through the relay (`tools/relay/README.md`: three pieces in one temporary commit, one call; the commit was removed
  again and the edge function `ep32-relay` deleted). Drive reports the same size and md5.
- `PUBLISH.md` written.

## Renders and uploads

| Clip | Film s | Rendered | Frames checked | On Drive |
|---|---|---|---|---|
| TITLE | 9 | yes | yes | in `EP32_clips_N01_TITLE_END.zip` |
| N01 | 57.8 | yes | yes (16 frames) | in `EP32_clips_N01_TITLE_END.zip` |
| N02 | 74.7 | yes | yes (20 frames, then 4 after the second render) | `EP32_clip_N02.mp4` |
| N03 | 68.8 | yes (twice: picture 009 cropped, see below) | yes (16 frames of the first render, 4 of the second: no face on screen where the two operators are named) | `EP32_clip_N03.mp4` |
| N04 | 81.5 | yes | yes (22 frames) | `EP32_clip_N04.mp4` |
| N05 | 92.2 | yes | yes (25 frames) | `EP32_clip_N05.mp4` |
| N06 | 88.9 | yes (twice: three plate faults, see above) | yes (25 frames of the first render, 15 of the second) | `EP32_clip_N06.mp4` (the second render) |
| N07 | 91.8 | yes | yes (26 frames) | `EP32_clip_N07.mp4` |
| N08 | 96.8 | yes | yes (27 frames) | `EP32_clip_N08.mp4` |
| END | 11 | yes | yes | in `EP32_clips_N01_TITLE_END.zip` |

Film length: 672.5 s. A render takes about 6 s of work per film second on this machine.

**Picture 009 (the two operators, N03 line 1, where the narration names Phillips and Bride):** the generated picture showed the
standing man's face in clear profile. It is now cropped (70% of the width, lower part) so that only the seated operator from
behind and the other man's arm with a paper remain; the picture is a little soft from the enlargement. **The uncropped original
no longer exists** (it was only in the scratch folder, which was wiped before turn 3); the cropped one is in
`EP32_R1_images_009.zip` on Drive, which `tools/restore.sh` unpacks after the batch zips. The picture was not made again: the ten
pictures of turn 3 used up that turn's allowance.

## Not done, and open

- Nobody has watched the film from start to finish or listened to the narration (`PUBLISH.md`, section 4).
- The US Senate report and the 1992 MAIB reappraisal were not opened; the figures listed "from memory" in `FACT_SHEET.md` were not
  checked against the page.
- Picture 009 could be made again from behind (one picture, then N03 rendered again and the film joined and uploaded again).

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. Toolchain (about 2 min, in the background): `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1`, then `. /tmp/hfenv.sh`.
3. Narration: download `EP32_narration_N01-N08_END.zip` from Drive and unzip into `narration/`.
4. Pictures: download the `EP32_B0n_images_…zip` files into `<repo>/google_drive/`, then `bash tools/restore.sh` (unpacks them into
   `google_drive/ep32_pics/raw/` and fills `out/raw`, `out/img`).
5. Rendered clips are not in Git: download them from Drive into `out/renders/` (unzip `EP32_clips_N01_TITLE_END.zip`; rename
   `EP32_clip_Nxx.mp4` to `Nxx.mp4`).
6. `bash tools/join.sh` makes the film again from the clips (about 25 s); or download the film itself from Drive.

## Drive

Folder `EP32_Titanic`: https://drive.google.com/drive/folders/1rG2MN3vdRBmA-FUKUhzAeY1iQ4bvcKqJ (id `1rG2MN3vdRBmA-FUKUhzAeY1iQ4bvcKqJ`)

| File | Id |
|---|---|
| `EP32_narration_N01-N08_END.zip` | `1_2vPuBh9tQiMDwNMuhaSvS4hEXTkbP-D` |
| `EP32_B01_images_001-010.zip` | `1b98dqNeLG-EJWyFlKlCNeZfzlCguC535` |
| `EP32_B02_images_011-020.zip` | `1HbUTjstX-EVPg7OuhqsPvGaEHmSD9oS_` |
| `EP32_B03_images_021-030.zip` | `1GxO6lXS1kUO3YVU7Fd_5zZnOso4Aekmt` |
| `EP32_R1_images_009.zip` (009 cropped) | `1pO6nm8jb-v3PnrJ60aY6vN3-gNwrPIAQ` |
| `EP32_clips_N01_TITLE_END.zip` | `1q3ulA5pip5-4VtBICu7LiFXjrmu6Tbvk` |
| `EP32_clip_N02.mp4` | `1RA3rNhsdMwVNEnh2rgRDTewwIuj49oSZ` |
| `EP32_clip_N03.mp4` | `1Iu3o5cRIy3uarqe1W2fVHvLn8lduHHzo` |
| `EP32_clip_N04.mp4` | `1QcTvpGg5OGHvdMfW-n7_9TdxDJWVh7dX` |
| `EP32_clip_N05.mp4` | `11HjWnT9F89eNYIlgKDO4-SZoK9hnfsUu` |
| `EP32_clip_N06.mp4` | `1mA_JlNHOkpxC-kTQG5yfswaF_SuESfXL` |
| `EP32_clip_N07.mp4` | `19ko4_HPtJTyBAWO2UN4DgULbOD1Vz9ln` |
| `EP32_clip_N08.mp4` | `14GZhTjhrMjvtAhoWSJwRHd22K1sQ6QKD` |
| **`EP32_Titanic_FULL_1080p.mp4`** (the film) | `1ZbsbH9V0PFSbUdUBowZaOZhqjLf1iF7W` |
