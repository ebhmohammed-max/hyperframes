# EP31 status

**Film:** மாவீரன் அலெக்சாண்டர் · 13 வருஷம், வருஷத்துக்கு ஒரு அத்தியாயம். Topic from the user: "Alexander The Great", **60–75 minutes**.
Started 5 Dec 2026. Plan and clip table: `OUTLINE.md`. Facts and doubts: `FACT_SHEET.md`.

The tools allow **ten narration clips and ten pictures a turn**, and a render takes about 4 s of work per film second, so this film
is built over about ten turns.

## Done

**Turn 1 (5 Dec 2026):** research, the form (annals), `OUTLINE.md`, `FACT_SHEET.md`; the project made from EP30's code; script
N01–N20; narration N01–N10; pictures 001–010.

**Turn 2 (5 Dec 2026):**
- **Narration N11–N20 recorded** (voice-02) and aligned: 96.1, 95.8, 98.0, 100.1, 88.6, 91.1, 100.5, 98.8, 98.4, 96.3 s. With
  N01–N10 that is 1,860.2 s (31.0 min). **The text of N01–N20 is frozen** (`script/ch00.mjs`, `script/ch01.mjs`).
- Pictures 011–020 made and checked (N05–N08); shot rows 021–030 written (N09–N12), not made yet.
- **Script N21–N30 written** (`script/ch02.mjs`, years 5 end to 9, 80 lines, 14,705 characters, every clip under 1,500); sources in
  `FACT_SHEET.md` 5c. **Not recorded.**
- **Film code reworked for this film** (EP30's Pacific plates are gone):
  - `film/route.mjs`: the march as 87 way points with the year of each; distances per year (`node film/route.mjs`), rivers.
  - `film/reg.mjs`: plates `map` (nine views in `VIEWS`, the route grows with a round white marker, battles as red crosses), `plan`
    (battle plans as moving blocks), `sarissa` (the phalanx from the side), `cards`, `quote`, `list`, `bars`.
  - `film/gen.mjs`: year card (வருஷம் n / 13, thirteen pips, title, year BC and age, distance so far from `route.mjs`); `CARD_BG`
    names the picture of each card (add a clip when its chapter gets pictures); `HOOK_FX` for N01.
  - `film/title.mjs`: the whole route drawn on the map, thirteen bars, the title (9 s).
  - `film/end.mjs` is **still EP30's** (colours only); rewrite it when N46 is written.
  - `script/fx_table.mjs`: N01–N08 done (maps, plans, cards, quotes, number cards). In `map`, `plan` and `sarissa` a time is
    [sentence, seconds after it]; in the other plates a fractional sentence number.
- Plates checked on stills (`node tools/platestill.mjs <dir> [clips]`; `AT=0.55,0.97` for two moments).
- Renders: see the table. About 4 s of work per film second on this machine.

## Next

1. **Record N21–N30** (ten calls, `narration/text/N21.txt` … `N30.txt`), `$PY script/align.py`, zip and upload as
   `EP31_narration_part3_N21-N30.zip`. After that the text of N21–N30 is frozen.
2. **Pictures 021–030** (`shots/prompts.json`, rows 21–30), `$PY tools/batch.py 3 21 30`, look at the sheet, upload the zip.
3. `script/fx_table.mjs` for N09–N12 (map `aegean`: `amphipolis` → `granicus` → `perge`; plan of the Granicus; number cards for the
   army and the money), `node script/build.mjs`, `node film/gen.mjs N09 …`, plate stills, render, upload to `clips_work`.
   Add `N12: "<shot name>"` to `CARD_BG` in `film/gen.mjs`.
4. Script N31–N40 (`script/ch03.mjs`: India, the Hydaspes, the Hyphasis, the Malli town, Gedrosia, Susa, Opis, Hephaestion), then
   N41–N46. Keep each clip under 1,500 characters; at the present pace 46 clips give about 72 minutes.
5. Then turn by turn until N46; `film/end.mjs`; join; relay; `PUBLISH.md`; PR title.

## Clips

| Clip | Length s | State |
| --- | --- | --- |
| TITLE | 9.0 | RENDERSTATE_TITLE |
| N01–N08 | 86.4, 91.9, 100.4, 84.9, 90.1, 94.3, 91.7, 89.6 (film seconds) | RENDERSTATE_A |
| N09–N10 | 88.2, 95.2 (audio) | recorded; pictures 021–026 to make; no fx yet |
| N11–N20 | 96.1 … 96.3 (audio) | recorded; pictures to make (N11, N12: rows 027–030) |
| N21–N30 | | written, not recorded |
| N31–N46 | | planned (`OUTLINE.md`) |

## Drive

- Folder `EP31_Alexander`: `1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o` (https://drive.google.com/drive/folders/1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o)
- `clips_work` (rendered clips): `1nCvffCq7aH6z9wGu6ADUVknKrLSAY1l_`
- `EP31_narration_part1_N01-N10.zip` (ten mp3): `1LOEE83fKSnVtff6lDzMsAdISLaKavKC3`
- `EP31_narration_part2_N11-N20.zip`: `1dMQa3bCOveB6Hsu2OrHMosfFzjqM9HTf`
- `EP31_B01_images_001-010.zip`: `1UhVw59ftmPJXaQ4eoFg6kyt0QQtXdYYw`
- `EP31_B02_images_011-020.zip`: `1VLapa4JhO9H2hQQk34CV4YahTWMcJ2vF`

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`; toolchain: `bash projects/nk-ep23-hitler/tools/setup.sh`.
2. Download the narration zips and the picture zips from Drive into `google_drive/`; unzip the mp3 into `narration/`; `bash tools/restore.sh` for the pictures.
3. `node script/build.mjs`, `$PY script/align.py`, `python3 shots/expand.py`; then the film code steps above.
4. Rendered clips: download from `clips_work` into `out/renders/`.
