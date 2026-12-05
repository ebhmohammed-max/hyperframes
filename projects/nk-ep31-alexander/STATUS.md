# EP31 status

**Film:** மாவீரன் அலெக்சாண்டர் · 13 வருஷம், வருஷத்துக்கு ஒரு அத்தியாயம். Topic from the user: "Alexander The Great", **60–75 minutes**.
Started 5 Dec 2026. Plan and clip table: `OUTLINE.md`. Facts and doubts: `FACT_SHEET.md`.

The tools allow **ten narration clips and ten pictures a turn**, and a render takes about 4 s of work per film second, so this film
is built over about ten turns.

## Done (turn 1, 5 Dec 2026)

- Research (search extracts), the form (annals), `OUTLINE.md` with the plan for all 46 clips, `FACT_SHEET.md`.
- Project made from EP30's code (`script/`, `film/`, `tools/`, `shots/`, `shared/`, `kit/`). **`film/gen.mjs`, `film/reg.mjs`,
  `film/title.mjs`, `film/end.mjs` and `tools/geo.py` are still EP30's and must be reworked** (year cards in place of place cards;
  route maps of Greece–India and battle plans in place of the Pacific plates; title and end card).
- Script N01–N10 (`script/ch00.mjs`): 73 lines, 14,029 characters. `script/d.mjs` turns "கிமு <number words>" into "கி.மு. <digits>" in captions.
- **Narration N01–N10 recorded** (voice-02, one call per clip): 85.5, 91.0, 95.2, 83.9, 89.2, 93.3, 86.5, 88.7, 88.2, 95.2 s
  = 896.6 s (14 min 57 s). Aligned (`narration/align.json`); one line flagged for a look (N04 line 6). **The text of N01–N10 is frozen.**
- Shot list rows 001–015 (`shots/shots.txt`); **pictures 001–010 made**, checked on a contact sheet, all usable; 011–015 are written
  but not made yet.

## Next

1. **Script N11–N20 is written** (`script/ch01.mjs`, 79 lines, 14,714 characters, every clip under 1,500) **but not recorded**: record
   ten clips from `narration/text/N11.txt` … `N20.txt`, `$PY script/align.py`, zip and upload as `EP31_narration_part2_N11-N20.zip`.
   After recording, the text of N11–N20 is frozen. Keep N21–N46 near 1,400 characters a clip: at the present pace 46 clips give about 72 minutes.
2. Pictures 011–020 (`python3 shots/expand.py` after adding rows; only append rows to `shots/shots.txt`, the numbers follow the row order).
3. Film code: year card, route map (flat map from `film/land50.json`, about 15°E–80°E, 20°N–46°N), battle plan plate, list and
   quotation plates; `script/fx_table.mjs`; title; then `node film/gen.mjs N01 …`, stills, `bash tools/render.sh N01 …`, upload to `clips_work`.
4. Then turn by turn: ten clips of script and narration, ten pictures, and as many renders as fit, until N46; end card; join; relay;
   `PUBLISH.md`.

## Clips

| Clip | Length s | State |
| --- | --- | --- |
| N01–N10 | 85.5, 91.0, 95.2, 83.9, 89.2, 93.3, 86.5, 88.7, 88.2, 95.2 | narration recorded; not built, not rendered |
| N11–N20 | | written, not recorded |
| N21–N46 | | planned (`OUTLINE.md`) |

## Drive

- Folder `EP31_Alexander`: `1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o` (https://drive.google.com/drive/folders/1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o)
- `clips_work` (rendered clips): `1nCvffCq7aH6z9wGu6ADUVknKrLSAY1l_`
- `EP31_narration_part1_N01-N10.zip` (ten mp3): `1LOEE83fKSnVtff6lDzMsAdISLaKavKC3`
- `EP31_B01_images_001-010.zip`: `1UhVw59ftmPJXaQ4eoFg6kyt0QQtXdYYw`

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`; toolchain: `bash projects/nk-ep23-hitler/tools/setup.sh`.
2. Download the narration zips and the picture zips from Drive into `google_drive/`; unzip the mp3 into `narration/`; `bash tools/restore.sh` for the pictures.
3. `node script/build.mjs`, `$PY script/align.py`, `python3 shots/expand.py`; then the film code steps above.
4. Rendered clips: download from `clips_work` into `out/renders/`.
