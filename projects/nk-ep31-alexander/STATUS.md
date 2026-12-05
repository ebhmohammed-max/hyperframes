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

**Turn 2, later:**
- **The whole script is written: 46 clips, 343 lines, 66,285 characters, about 72 minutes.** `script/ch03.mjs` (N31–N40: India, the
  Hydaspes, the Hyphasis, the Malli town, Gedrosia, Susa, Opis, Hephaestion) and `script/ch04.mjs` (N41–N46: Babylon, the fever day
  by day, the death, the successors, the tomb, the close). Every clip is under 1,500 characters. Sources: `FACT_SHEET.md` 5d, 5e
  (**written from the standard accounts as remembered; check the listed figures before recording**).
- `script/fx_table.mjs` N09, N10 (maps of the crossing in the new view `north`, the Persian empire, army bars, the Granicus plan,
  quotes), N11, N12 (coast maps, the harbour plan, the two stories of the knot, Memnon) , N13 (Issus: map in the new view `cilicia`, the battle plan), N14, N15 (Tyre: view `coast`, number cards) and N16 (the letter, Gaza); plates checked on stills. Shot rows
  031–035 added (N10 lines 4, 5; N11 lines 3, 6; N12 line 4) and **rows 036–066 for N13–N20**: 66 rows, pictures 001–020 made.
- **Route line fix (`film/reg.mjs`, `o.draw`):** the line was animated with a dash offset from 1 to 0; values under 1 were rounded,
  so the line stayed hidden for the first half of its time and then appeared whole, while the marker moved evenly. Now 10000 units.
  Seen on the TITLE frames; checked on stills. **The same code is in `nk-ep29-andaman/film/reg.mjs` and `nk-ep30-pacific/film/reg.mjs`**
  (both films are delivered; their drawn route lines very probably show the same fault; not checked on the films).
- `tools/stills.py` knows this film's year card (lead 4.65 s). The sarissa plate text moved inside the frame.

## Next

1. **Pictures:** rows 021–030 next (N09, N10 in part, N11 and N12 in part), then 031–035 with the first rows of N13 onward. Ten a
   turn. `$PY tools/batch.py <n> <from> <to>`, look at the sheet, upload the zip. N09 can be rendered after 021–023; N10, N11, N12
   need 031–035 as well.
2. **Record N21–N30** (ten calls, `narration/text/N21.txt` … `N30.txt`), `$PY script/align.py`, zip and upload as
   `EP31_narration_part3_N21-N30.zip`. Check `FACT_SHEET.md` 5c first; after the recording the text is frozen. Then N31–N40 (check
   5d), then N41–N46 (check 5e).
3. Render N09, N10 when their pictures exist (`bash tools/render.sh N09 N10` through a background process), frame check, upload to
   `clips_work`.
4. `script/fx_table.mjs` N17 onward (lines without a picture row need a plate, a number card or `reuse`), shot rows N21 onward, chapter by chapter; add each chapter's card picture to `CARD_BG` in `film/gen.mjs`.
5. `film/end.mjs` (still EP30's: the closing card must be rewritten for N46: "nobody knows where he lies"), join, relay,
   `PUBLISH.md`, PR title.

## Clips

| Clip | Length s | State |
| --- | --- | --- |
| N02, N03, N04, N05 | 91.9, 100.4, 84.9, 90.1 | **rendered, frames checked, in `clips_work`** (no route line in them) |
| TITLE, N01, N06, N07, N08 | 9.0, 86.4, 94.3, 91.7, 89.6 | rendered once and checked, then **rendered again** after the route line fix (queue 3, `/tmp/q31c.log`); TITLE and N01: checked, in `clips_work` as `…_v3.mp4`. N06: rendered again, **not uploaded**. N07, N08: queue 3 was still rendering them when the turn ended (see Drive below) |
| N09–N16 | 93.4, 96.2, 97.1, 101.1, 98.9, 105.3, 89.6, 92.0 | recorded; fx done; pictures 021–051 to make |
| N17–N20 | 100.5 … 96.3 (audio) | recorded; shot rows 052–066 written; pictures to make; no fx yet |
| N21–N30 | | written, not recorded |
| N31–N46 | | written, not recorded |

## Drive

- Folder `EP31_Alexander`: `1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o` (https://drive.google.com/drive/folders/1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o)
- `clips_work` (rendered clips): `1nCvffCq7aH6z9wGu6ADUVknKrLSAY1l_`
- `EP31_narration_part1_N01-N10.zip` (ten mp3): `1LOEE83fKSnVtff6lDzMsAdISLaKavKC3`
- `EP31_narration_part2_N11-N20.zip`: `1dMQa3bCOveB6Hsu2OrHMosfFzjqM9HTf`
- `EP31_B01_images_001-010.zip`: `1UhVw59ftmPJXaQ4eoFg6kyt0QQtXdYYw`
- `EP31_B02_images_011-020.zip`: `1VLapa4JhO9H2hQQk34CV4YahTWMcJ2vF`
- `clips_work`, valid: `N02.mp4` `1t6iiqQiUAUh5vezGqweMY__ZKCud6hS8`, `N03.mp4` `1w3TQ7lcwr0eW8m5eD_kKgr8YxeB-pEue`, `N04.mp4` `1MWo-frLESHLZv6XgikuvoW9adOnDip_I`, `N05.mp4` `1Ierr9U1NKmVhMcPhUtlE91uy-2g3Sx7g`
- `clips_work`, **superseded, do not use** (route line appears at the half-way moment): `N06.mp4` `1n7jGtW7EmGaFKnK9AlVftH8iMvGne3LH`, `N07.mp4` `1CQukqYVYn1_yiTar9KmXX0grv9V1zHo_`, `N08.mp4` `1VW7hpSkhlpw5ICCChprYDXQz8NDXT-sJ`, `TITLE.mp4` `1kajSBHsixg_BvsdPW7A9PAHMbHqxIk5W`
- `clips_work`, valid, after the route line fix: `TITLE_v3.mp4` `1aFKnOtR71VAb3XgJx8__cckfKO4sXouV`, `N01_v3.mp4` `1wUy4qy2Nin7AS1za3vlfEExRQsbY_E26` (save them as `TITLE.mp4`, `N01.mp4` in `out/renders/`)
- **Not uploaded yet:** `N06`, `N07`, `N08` of queue 3 (the upload limit of the turn was reached at 12:13 UTC on 5 Dec). If `out/renders/N06.mp4`, `N07.mp4`, `N08.mp4` exist and are newer than 12:07 UTC, upload them as `N06_v3.mp4` …; if not, `bash tools/render.sh N06 N07 N08`.

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`; toolchain: `bash projects/nk-ep23-hitler/tools/setup.sh`.
2. Download the narration zips and the picture zips from Drive into `google_drive/`; unzip the mp3 into `narration/`; `bash tools/restore.sh` for the pictures.
3. `node script/build.mjs`, `$PY script/align.py`, `python3 shots/expand.py`; then the film code steps above.
4. Rendered clips: download from `clips_work` into `out/renders/`.
