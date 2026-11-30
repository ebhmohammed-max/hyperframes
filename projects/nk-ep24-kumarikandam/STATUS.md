# EP24 குமரிக்கண்டம்: கதையா, வரலாறா? — status

Topic chosen by the user on 30 Nov 2026 (topic bank M6), length about 20–30 minutes. Code pattern: the EP23 long-film code
(widescreen bars, chapter cards, one script file per chapter, maps drawn in code). Read `OUTLINE.md` first.

## Where it stands (30 Nov 2026, first working turn)

| Step | State |
| --- | --- |
| Research | 22 web searches; `FACT_SHEET.md` written, with a "To check before publishing" list |
| Script | **Complete**: 22 clips (N01–N22), 147 lines, 22,156 characters, about 23.8 min. `script/ch00.mjs`–`ch07.mjs` → `node script/build.mjs` → `SCRIPT_TA.md`, `narration/text/` |
| Narration (voice-02) | **N01–N08 done** (7 min 37 s) and aligned (`narration/align.json`; one line flagged, N01 line 3, a slow list). **N09–N22 to do** (8 clips a turn) |
| Shot list | `shots/shots.txt` covers N01–N04 (27 pictures). N05–N22 to write. Budget about 110 pictures in all |
| Pictures | **001–010 made** and looked at (sheet `_sheet_E24B01`): all usable. 005–007 carry a thin paper edge, hidden by the film's zoom |
| Maps | None yet. See "Maps to draw" |
| Film code | Copied from EP23 and renamed; **still holds EP23 content**, see "Code still to change" |
| Render, parts, Drive film | Not started |

## Next steps, in order

1. Narration N09–N16, then N17–N22: `generate_speech` voice-02 with the text of `narration/text/Nxx.txt`, saved as `narration/Nxx.mp3`;
   then `$PY script/align.py N09 N10 …` (name the clips: with no arguments it stops at the first clip without an mp3).
   Zip each lot and upload it to the Drive folder (the mp3s are not in git).
2. Pictures, 10 a turn: `python3 tools/next.py 10` prints the next prompts; save to `google_drive/ep24_pics/raw/NNN.jpg`;
   `bash tools/restore.sh`; `$PY tools/batch.py <batch> <first> <last> [two big]`; look at the sheet; upload the zip to `images`.
3. Shot rows for N05–N22 in `shots/shots.txt`, then `python3 shots/expand.py`. Rows must be appended in film order: the running number is the row number.
4. Maps (below), the code changes (below), then render clip by clip, parts under 100 MB, upload, join.

## Shot plan already decided for N05–N08 (not yet in shots.txt)

- N05: line 0 reuse `commentator_teaching_by_lamp`; line 1 one painted bird's-eye view of many small lands (coconut, palmyra, hills, dry land) then reuse `legend_land_from_above`; line 2 a few villages among paddy fields from above; line 4 three palm-leaf manuscripts of different ages in a row (under the `line` graphic); line 5 a temple reciter of the 14th century; line 6 a London street in fog, 1860s.
- N06: a Victorian zoologist among specimens; a ring-tailed lemur; a slender loris at night; a hand on an antique globe (plus the Lemuria map); a bound journal with a lemur engraving.
- N07: a Victorian lecture with a wall map; a German naturalist drawing a branching tree; an antique world map with arrows from the Indian Ocean; an older woman writing at night among incense smoke; a white riverside mansion under banyans (Adyar).
- N08: line 0 reuse the mansion; a colonial classroom; a British official writing on a veranda; a Tamil scholar with a printed book on one side and a palm-leaf manuscript on the other.
- Reuse also planned: N03 line 0 `palmleaf_manuscript_lamp`; N03 line 4 second half `cape_dawn_wide`; N04 line 0 `stylus_on_palm_leaf_close`.
  Each needs `reuse: ["name"]` in the fx field of that script line.

## Maps to draw (in code, `film/maps/`, from real data)

The EP23 `film/maps/maps.mjs` is Europe only and must be rewritten for the Indian Ocean (simple equirectangular projection).
Data: coastlines from Natural Earth 1:50m (`cd /tmp/geo && npm i world-atlas topojson-client`); the 200 m depth line from
`nvkelso/natural-earth-vector`, file `10m_physical/ne_10m_bathymetry_K_200.shp`, fetched through the GitHub API
(`gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/10m_physical/<file>`), since the raw host is blocked.
The 200 m line stands in for the ice-age coast (true figure about 120 m; the shelf edge is close to both) and the map must say "approximate".

| Map | Clip | Shows |
| --- | --- | --- |
| `claim` | N02 line 0 | The continent of the popular maps over the Indian Ocean, hatched and labelled as a later claim |
| `lemur` | N06 lines 2–3 | Madagascar, India, Sri Lanka; the distance; Sclater's land bridge drawn in and named Lemuria |
| `drift` | N13 lines 2–4 | India leaving Madagascar and moving north to Asia (schematic positions at 88 and 50 million years) |
| `mauritia` | N14 | Mauritius, Madagascar, India; the buried fragment |
| `iceage` | N15 lines 4–6, N16 lines 0–1 | South India and Sri Lanka with the shelf exposed; Palk Strait dry; the land south of the Cape; Wadge Bank |
| `rise` | N16 lines 3–6 | The same map with the coast pulling back to today's line |
| `verdict` | N21 | The claimed continent struck out; the shelf land kept |

## Code still to change (EP23 content left in the copied files)

- `film/gen.mjs`: `HOOK_FX` (N01, N02), `CARD_BG` (one shot name per chapter opener: N03, N06, N09, N12, N15, N18, N21), `SHIFT`, `FRAME`,
  the `cid === "N02"` reuse exception (line 119: remove), the subscribe pop-up block (`cid === "N03"`, line 275: move to a later line or clip), header comment.
- `film/title.mjs`: title "குமரிக்கண்டம்", subtitle "கதையா, வரலாறா?", three shot names in `P`. `film/end.mjs`: timed to an old narration and `END.mp3`; EP24 has no END clip yet.
- `film/fx.mjs`: `FULL` and the map hook point at the EP23 map kinds.
- `script/build.mjs`: header mentions the EP23 book. `tools/chclips.py`: appends `END` when `k == 12` (EP24 has 7 chapters). `tools/stills.py`: prefix `E23S`, N03 special at line 22.
- `kit/` and `shared/` are copies of EP23's and are used as they are.

## Drive

Series folder `1WqhshH9XcvNUna4lzyS692eidgWQfeS1`.

| What | Id |
| --- | --- |
| Folder `EP24_Kumari_Kandam` | `12hoMFHPx4kAA2glGMkK0DPiytd2EhuxM` |
| Folder `images` | `1s36SmFJRPfAbt7kOZ27d1Cor0tAA5wzZ` |
| `EP24_narration_N01-N08.zip` | `16DeRQlxpsNIU_ldI81jAYQMYdtighDQE` |
| `EP24_B01_images_001-010.zip` | `1--5I_QL5AUC9FvYAoHxf2_MZLUsgaKil` |

## After a full wipe

`git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash projects/nk-ep23-hitler/tools/setup.sh` (tools);
download the narration zips into `narration/` and unzip; download the `EP24_B*_images_*.zip` files into `<repo>/google_drive/` and run `bash tools/restore.sh`.
