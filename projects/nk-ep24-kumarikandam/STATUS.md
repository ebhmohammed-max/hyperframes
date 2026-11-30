# EP24 குமரிக்கண்டம்: கதையா, வரலாறா? — status

Topic chosen by the user on 30 Nov 2026 (topic bank M6), length about 20–30 minutes. Code pattern: the EP23 long-film code
(widescreen bars, chapter cards, one script file per chapter, maps drawn in code). Read `OUTLINE.md` first.

## Where it stands (30 Nov 2026, after the second working turn)

| Step | State |
| --- | --- |
| Research | 22 web searches; `FACT_SHEET.md` written, with a "To check before publishing" list |
| Script | **Complete**: 22 clips (N01–N22), 147 lines, 22,156 characters, about 23.8 min. Spoken text of N01–N16 is frozen (narrated) |
| Narration (voice-02) | **N01–N16 done and aligned** (17 min 13 s; 110 lines, one flagged: N01 line 3, a slow list). **N17–N22 to do** |
| Shot list | `shots/shots.txt` covers **N01–N08 (47 pictures)**. N09–N22 to write. Budget about 110 pictures in all, so about 4 to 5 a clip from here |
| Pictures | **001–020 made** and looked at (sheets `_sheet_E24B01`, `_sheet_E24B02`): all usable. 005–007, 018, 019 carry a thin paper edge, hidden by the film's zoom |
| Maps | **Done and checked in stills**: ten maps in `film/maps/maps.mjs` on real coast and depth data. See "Maps" |
| Film code | `gen.mjs` builds EP24 clips (N02 built and looked at in stills: map, flashes, captions, tags all work). EP23 leftovers remain, see "Code still to change" |
| Render, parts, Drive film | Not started |

Narration lengths (s): N01 35.1, N02 50.1, N03 66.4, N04 56.0, N05 78.0, N06 53.4, N07 67.0, N08 51.3, N09 59.6, N10 72.8, N11 69.5,
N12 56.9, N13 83.7, N14 89.7, N15 71.2, N16 72.6.

## Next steps, in order

1. Before narrating N17–N22, fix the script: N22 must end on a question to the viewer (no summary); N20 says "40 கிலோமீட்டர்" where both fact
   sheets have 30–40 km. Then `generate_speech` voice-02 for N17–N22 (text in `narration/text/`), `$PY script/align.py N17 … N22`
   (name the clips: with no arguments it stops at the first clip without an mp3), zip, upload.
2. Pictures, 10 a turn: `python3 tools/next.py 10` prints the next prompts (021 onward); save to `google_drive/ep24_pics/raw/NNN.jpg`;
   `bash tools/restore.sh`; `$PY tools/batch.py <batch> <first> <last> [two big]`; look at the sheet; upload the zip to `images`.
3. Shot rows for N09–N22 in `shots/shots.txt`, then `python3 shots/expand.py`. Rows are appended in film order: the running number is the row number.
   Lines under a map need no picture (N06 line 3; N13 lines 3–4; N14 lines 3–4; N15 lines 4–6; N16 lines 0–1, 3–4, 6; N21 lines 1, 3). A line with no row keeps the picture before it.
4. The code changes below, then render clip by clip (`tools/render.sh`), parts under 100 MB, upload, join.

## Shots: what was decided

- N05–N08 rows are written (20 pictures, 028–047). Reuse is set in the script's fx fields: N03 line 0 `reuse: palmleaf_manuscript_lamp`,
  N03 line 4 `after: cape_dawn_wide`, N04 line 0 `reuse: stylus_on_palm_leaf_close`, N05 line 0 `reuse: commentator_teaching_by_lamp`,
  N05 line 1 `after: legend_land_from_above`. (`reuse` pictures come first, then the line's own, then `after`.)
- People of the past are invented figures described by age, build and dress, never by name (the zoologist, the German naturalist, the woman writing at night).

## Maps (done)

`film/maps/maps.mjs` (drawing code and the ten map specs), `proj.mjs` (plate carrée, 10 px per degree), `ocean.json` (data), `build_geo.mjs` (how the data was built).
Data: Natural Earth, public domain. Coasts: 1:50m for the ocean view (npm `world-atlas`), 1:10m for south India. Depth: the 200 m line,
`geojson/ne_10m_bathymetry_K_200.geojson` from `nvkelso/natural-earth-vector`, fetched with
`gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/geojson/<file>` (the raw host is blocked).
To rebuild: the commands are in the header of `build_geo.mjs` (work in `/tmp/geo`).

| Map | Script line (fx) | Shows |
| --- | --- | --- |
| `claim` | N02 line 0, `mapFrom: 1` | The continent of the popular maps, hatched, with a question mark; the line's tag was changed from F to C so that "recorded fact" does not sit over it |
| `lemur` | N06 lines 2–3, `mapLines: 2, mapFrom: 2` | Madagascar and India tinted, a dashed line and "4,000 கி.மீ கடல்", then Sclater's land hatched in and emptied to an outline |
| `drift` | N13 lines 3–4, `mapLines: 2` | India carried from beside Madagascar to Asia, the Himalaya line drawn at the end |
| `mauritia` | N14 lines 3–4, `mapLines: 2` | Mauritius, the buried fragment (dashed, about a quarter of Madagascar's area), Madagascar tinted for the comparison |
| `iceage` | N15 lines 4–6, `mapLines: 3` | The shelf comes out as land; the camera goes in to Palk Strait (Rameswaram to Mannar on foot), then to the Gulf of Mannar |
| `cape` | N16 lines 0–1, `mapLines: 2` | The Cape with the land south of it, Wadge Bank, an 80 km line |
| `rise` | N16 lines 3–4, `mapLines: 2` | The land shrinking back; the faster stretch at 14,600 years |
| `rise2` | N16 line 6 | 7,000 years: the last land goes, Palk Strait fills |
| `verdict1` | N21 line 1 | The claimed continent struck out with a red cross at "தப்புன்னு நிரூபிக்கப்பட்டது" |
| `verdict3` | N21 line 3 | The shelf land in gold |

What is exact and what is not (also stated on screen):
- Coasts and the 200 m line are measured data.
- **The ice-age land is drawn to the 200 m line; the real fall was about 120 m.** On this coast the shelf edge drops steeply, so the two lines lie close,
  but the map slightly overstates the land and says "தோராயம்" (approximate) in its legend.
- **The rising sea is not a depth-by-depth reconstruction.** No depth lines shallower than 200 m were available, so the land shrinks towards today's coast
  at an even pace from every shore, and Palk Bay (under about 15 m today) is held as land until the last step. It shows the idea, not the exact shore of any year.
- The claimed continent, Sclater's land, the Mauritia fragment and India's old position are hand-drawn shapes; those maps say "திட்ட வடிவம்" (schematic).
  The drift map holds Africa still and moves only India; India's start beside Madagascar's east coast, turned 35°, is drawn from memory of published reconstructions.

Checking maps without building a clip: `node tools/mapstill.mjs <out.jpg> kind@0.5,0.97 …` then `$PY tools/mapsheet.py` (sentences 3 s apart, lines 12 s apart).
In `page.evaluate`, never return the GSAP timeline (`tl.seek()` returns it and the call hangs); wrap it in braces.

Code added for the maps: `fx.mapLines` (a map stays up through k lines; `uu(j, i)` is sentence i of the j-th line), every other graphic sits above the map
(`.fxb { z-index: 5 }`), `flash` shows numbers above the words only with `count: 1` and dims the picture only from the first word to the last.

## Code still to change (EP23 content left in the copied files)

- `film/gen.mjs`: `HOOK_FX` (N01, N02), `CARD_BG` (one shot name per chapter opener: N03, N06, N09, N12, N15, N18, N21), `SHIFT`, `FRAME`,
  the subscribe pop-up block (`cid === "N03"`, line 275: move to a later line or clip), header comment.
- `film/title.mjs`: title "குமரிக்கண்டம்", subtitle "கதையா, வரலாறா?", three shot names in `P`. `film/end.mjs`: timed to an old narration and `END.mp3`; EP24 has no END clip yet.
- `film/fx.mjs`: `FULL` still names EP23 graphics (`tvm`, `vaults`, `mock`); harmless, EP24 uses none of them.
- `tools/chclips.py`: appends `END` when `k == 12` (EP24 has 7 chapters). `tools/stills.py`: prefix `E23S`, N03 special at line 22.
- `kit/` and `shared/` are copies of EP23's and are used as they are.

## Drive

Series folder `1WqhshH9XcvNUna4lzyS692eidgWQfeS1`.

| What | Id |
| --- | --- |
| Folder `EP24_Kumari_Kandam` | `12hoMFHPx4kAA2glGMkK0DPiytd2EhuxM` |
| Folder `images` | `1s36SmFJRPfAbt7kOZ27d1Cor0tAA5wzZ` |
| `EP24_narration_N01-N08.zip` | `16DeRQlxpsNIU_ldI81jAYQMYdtighDQE` |
| `EP24_B01_images_001-010.zip` | `1--5I_QL5AUC9FvYAoHxf2_MZLUsgaKil` |
| `EP24_narration_N09-N16.zip` | `1bIMn2RQHh2Y24f1xbUM_WcNhz5jb1xAQ` |
| `EP24_B02_images_011-020.zip` (in `images`) | `1PXHtEN9f2AUi16wmULiuJtVoJ2YHOJNA` |

## After a full wipe

`git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash projects/nk-ep23-hitler/tools/setup.sh` (tools);
download the narration zips into `narration/` and unzip; download the `EP24_B*_images_*.zip` files into `<repo>/google_drive/` and run `bash tools/restore.sh`.
