# EP32 status

**Film:** டைட்டானிக்: ஆறு எச்சரிக்கை · 1912 ஏப்ரல் 10–15 · விசாரணைப் பதிவுகளிலிருந்து, மணிக்கு மணி.
Topic from the user: "The Titanic, 1912", **8–12 minutes**, angle "four days from Southampton to the sinking, hour by hour from the
inquiry records". Started 7 Dec 2026. Plan: `OUTLINE.md`. Facts, sources and doubts: `FACT_SHEET.md`.

The tools allow **ten pictures a turn**, so the 30 pictures take three turns; everything else is done or waits only for them.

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

## Renders and uploads

| Clip | Film s | Rendered | Frames checked | On Drive |
|---|---|---|---|---|
| TITLE | 9 | yes | yes | no |
| N01 | 57.8 | yes | yes (16 frames) | no |
| N02 | 74.7 | yes (twice: map labels and a larger clock on the card) | yes (20 frames, then 4 after the second render) | no |
| N03 | 68.8 | no: picture 011 missing | – | – |
| N04 | 81.4 | no: 012–015 missing | – | – |
| N05 | 92.2 | no: 016–019 missing | – | – |
| N06 | 88.9 | no: 020–023 missing | – | – |
| N07 | 91.8 | no: 024–027 missing | – | – |
| N08 | 96.8 | no: 028–030 missing | – | – |
| END | 11 | yes | yes | no |

Film length as generated: 672 s (11.2 min). A render takes about 6 s of work per film second on this machine.

**The rendered clips are not on Drive:** the upload of `EP32_clips_N01_TITLE_END.zip` (26.6 MB) was refused by the Drive connector's
rate limit on 7 Dec at about 11:27 UTC. They exist only in `out/renders/` (not in Git). If the machine is wiped before the next
turn, render them again (about 15 minutes for all four); otherwise upload them first thing.

## Next (in this order)

0. Upload the rendered clips (see above), or render TITLE, END, N01, N02 again after a wipe.
1. **Pictures 011–020**, then **021–030**, with the prompts of `shots/prompts.json`, into `google_drive/ep32_pics/raw/NNN.jpg`;
   `$PY tools/batch.py 2 11 20` (then `3 21 30`; arguments: batch number, first, last, then pictures to show large); look at the sheet once; upload the zip to the Drive folder.
2. After 011–020: `node film/gen.mjs N03 N04 N05` and `bash tools/render.sh N03 N04 N05` (N05 needs 016–019; N06 needs 020–023).
   After 021–030: N06, N07, N08.
3. Check frames of every rendered clip (`$PY tools/frames.py out/renders/Nxx.mp4 <out.jpg> t…`; times from `python3 tools/pl.py Nxx`).
   Things to look at in particular:
   - **Picture 009 (two operators) and 001:** a figure in partial profile. The narration names Phillips and Bride over 009 (N03
     line 1). If a face reads clearly on the frame, regenerate 009 from behind.
   - N07 line 1: the chart of the Titanic and the Carpathia; N05 line 4: the ice chart with the Mesaba box.
   - The name "கலிஃபோர்னியன்" on the small slips is set in 20 px: legible or not at full size.
4. Upload the clips to Drive, `bash tools/join.sh`, the film to Drive (`upload_file` if under 100 MB, else `tools/relay/README.md`).
5. `PUBLISH.md` (title, description from `projects/YOUTUBE_POLICY.md` 13.3, chapters with `tools/chapters.py`, upload check 14),
   the row in `projects/SERIES_LOG.md` (long table), PR #1 title "…EP11–EP32" and a "State of EP32" section.

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. Toolchain (about 2 min, in the background): `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1`, then `. /tmp/hfenv.sh`.
3. Narration: download `EP32_narration_N01-N08_END.zip` from Drive and unzip into `narration/`.
4. Pictures: download the `EP32_B0n_images_…zip` files into `<repo>/google_drive/`, then `bash tools/restore.sh` (unpacks them into
   `google_drive/ep32_pics/raw/` and fills `out/raw`, `out/img`).
5. Rendered clips are not in Git: download them from Drive into `out/renders/` once they are uploaded; until then render again.

## Drive

Folder `EP32_Titanic`: https://drive.google.com/drive/folders/1rG2MN3vdRBmA-FUKUhzAeY1iQ4bvcKqJ (id `1rG2MN3vdRBmA-FUKUhzAeY1iQ4bvcKqJ`)

| File | Id |
|---|---|
| `EP32_narration_N01-N08_END.zip` | `1_2vPuBh9tQiMDwNMuhaSvS4hEXTkbP-D` |
| `EP32_B01_images_001-010.zip` | `1b98dqNeLG-EJWyFlKlCNeZfzlCguC535` |
