# EP45 — status

Film: "பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்". Topic as given: "The Real Impact of
the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
Form, types, the plan of the eight parts: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. Before publishing: `PUBLISH.md`.

## Where it stands (15 Dec 2026): IN PROGRESS — part 1 of 8

| Part | Clips | Script | Fact sheet | Narration | Pictures | Rendered | On Drive |
|---|---|---|---|---|---|---|---|
| 1 the name | N01–N10 | written | written | **N01–N09 recorded; N10 not** | 36 (10 generated, 22 maps, 4 reproductions) | N01–N09 started; see below | sources only |
| 2 the merchants | N11–N20 | no | no | no | no | no | no |
| 3 one religion | N21–N30 | no | no | no | no | no | no |
| 4 many beliefs | N31–N40 | no | no | no | no | no | no |
| 5 paper and numbers | N41–N50 | no | no | no | no | no | no |
| 6 crops and tools | N51–N60 | no | no | no | no | no | no |
| 7 an empire and a disease | N61–N70 | no | no | no | no | no | no |
| 8 the sea, closing | N71–N79, END | no | no | no | no | no | no |

Recorded so far: 858 s of voice (N01–N09), 66 lines, `script/align.py`: none flagged. **Nobody has listened to it.**
The spoken text of N01–N09 is frozen. N10 (the lawsuit of about 670, the "trickle", slip 1) is written, not recorded.

## What exists

- **Script:** `script/ch01.mjs` (N01–N10), `script/script.mjs` (title, marks, the eight loads), `script/fx_table.mjs`
  (plates of N01–N09), `SCRIPT_TA.md`.
- **Maps in code:** `film/maps.mjs` (22 map specifications: towns, routes, deserts, ranges; no political borders),
  `film/land.json` (coastlines, made by `tools/landgen.mjs` from the public `world-atlas` land outline),
  `tools/mapgen.mjs` (renders the maps to stills; **measures every name against the safe zone and reports any that the
  bars, the caption band or the camera drift could cut**).
- **Film code changed for this film:** `film/gen.mjs` (load card with eight bales; look `M` for maps, shown with a slow
  drift and never cut closer), `film/fx.mjs` (new colours; year plate with a Tamil era word; number cards may stand at
  the right; new plate `loads`), `shots/expand.py` (look `M`), `tools/stills.py`.
- **Pictures:** `shots/shots.txt` (36 rows), `shots/works.tsv` (4 reproductions with source and the reason each is
  thought free to use). Ten pictures were generated in one turn.
- **Stills of every plate of N01–N09** were made twice and looked at; the faults found (names cut at the frame edge,
  cards over map names, an unreadable year plate, the Tamil era word shown as boxes, an overflowing list) were corrected.

## Not done yet

1. Record N10; write the `slip` plate; plates of N10; title card and end card (`film/title.mjs` and `film/end.mjs` are
   still the earlier film's and do not run).
2. Render and check part 1; measure loudness; join; upload.
3. Parts 2 to 8: for each, the fact-sheet section first, then script, recording, pictures, plates, render.
4. Replace the weak ship picture. Find free copies of Hedin's portrait and of the Mogao cave 323 mural.
5. `PUBLISH.md` description and chapter times; row 45 of `projects/SERIES_LOG.md` (when the script is finished).
6. Files of the earlier film still in the folder, to be removed when the title and end card are rewritten:
   `film/road.mjs`, `film/seat.mjs`, `film/world.mjs`, `film/world.json`, `tools/worldgen.mjs`.

## Limits met

- At most ten generated pictures and ten voice recordings in one turn of work. A film of this length therefore takes many
  turns: about eight for the voice alone.
- Rendering takes about five to six seconds of work for every second of film: about 80 minutes for one part, about
  eleven hours for the whole film.

## Drive

Folder `EP45_SilkRoad`, id `1bknrBbCfMIFB7tTX2FmR3XVWNOR5jqE4`.

| File | Drive id | What |
|---|---|---|
| `EP45_part1_narration_N01-N09.zip` | `1gh8v8SnQYQEeSP8yhmSdH9L7Rp1AR8Ln` | the nine recordings (mp3) |
| `EP45_part1_pictures_gen.zip` | `1a7B-3_FVo0LZco0t7mhXphSs08_gl3Ua` | the ten generated pictures (folder `gen/`, named by subject) |
| `EP45_part1_works_src.zip` | `1_lGygjsrjywoXat6pVgEmLxHpiH_YtE9` | source files of the four reproductions (`works/src/`) |

## After a wipe of the machine

`bash tools/setup.sh`; fetch the branch; download the three zips; unzip the narration into `narration/`, the pictures
into `out/` (gives `out/gen/`), the works into the project folder. Then:

```
python3 shots/expand.py
python3 - <<'EOF'      # generated pictures to their numbers
import json, shutil
for r in json.load(open("shots/prompts.json")):
    if r["look"] == "G": shutil.copy(f"out/gen/{r['name']}.jpg", f"out/raw/{r['n']:03d}.jpg")
EOF
$PY tools/mat.py && node tools/mapgen.mjs && $PY tools/sheet.py 1 36
node script/build.mjs && for c in N01 N02 N03 N04 N05 N06 N07 N08 N09; do node film/gen.mjs $c; done
bash tools/render.sh N01 N02 N03 N04 N05 N06 N07 N08 N09
```
