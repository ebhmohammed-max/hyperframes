# EP45 — status

Film: "பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்". Topic as given: "The Real Impact of
the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
Form, types, the plan of the eight parts: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. Before publishing: `PUBLISH.md`.

## Where it stands (15 Dec 2026): IN PROGRESS — part 1 of 8 is being rendered; the film is NOT finished

| Part | Clips | Script | Fact sheet | Narration | Pictures | Rendered | On Drive |
|---|---|---|---|---|---|---|---|
| 1 the name | N01–N10 | written | written | **N01–N09 recorded; N10 not** | 39 rows (12 generated of which 2 not yet made, 23 maps, 4 reproductions) | N01, N03, N05 rendered and looked at; N06–N09, N02, title, N04 in the queue; N10 not | sources only |
| 2 the merchants | N11–N20 | written | written | no | rows written (8 pictures to generate, 17 maps made); reproductions found, not looked at; none for N16 yet | no | no |
| 3 one religion | N21–N30 | written | written | no | rows written (10 pictures to generate, 12 maps made); reproductions not searched | no | no |
| 4 many beliefs | N31–N40 | no | no | no | no | no | no |
| 5 paper and numbers | N41–N50 | no | no | no | no | no | no |
| 6 crops and tools | N51–N60 | no | no | no | no | no | no |
| 7 an empire and a disease | N61–N70 | no | no | no | no | no | no |
| 8 the sea, closing | N71–N79, END | no | no | no | no | no | no |

Script so far: 30 clips, 250 lines, 43,890 spoken characters, about 47.5 minutes of voice (`node script/build.mjs`).
Recorded so far: 858 s of voice (N01–N09), 66 lines, `script/align.py`: none flagged. **Nobody has listened to it.**
The spoken text of N01–N09 is frozen. N10 is written and has its plates (`script/fx_table.mjs`), but is not recorded:
the tool allows ten recordings in one turn of work and refused the tenth clip twice.

Rendered clips looked at (twelve frames each) and measured: N01 (−16.5 LUFS, peak −1.5 dBFS), N03, N05 (−16.4, −1.5).
N04 was rendered before the mark for "writing of the time" got its own shape and is rendered again. Renders live in
`out/renders/` (not in Git) and are lost if the machine is wiped; the recordings and generated pictures are on Drive.

## What exists

- **Script:** `script/ch01.mjs`, `ch02.mjs`, `ch03.mjs` (ten clips each), `script/script.mjs` (title, marks, the eight
  loads), `script/fx_table.mjs` (plates of N01–N10), `SCRIPT_TA.md`.
- **Maps in code:** `film/maps.mjs` (towns, routes, rivers, deserts, ranges; no political borders; about fifty map
  specifications for parts 1–3), `film/land.json`, `tools/mapgen.mjs` (renders the maps; **measures every name against
  the part of the frame that is always seen**; all pass).
- **Film code:** `film/gen.mjs` (one composition per clip; marks F, W, H, O, E, T, C at the top left), `film/fx.mjs`
  (plates; `slip` is the load slip that closes each part), `film/title.mjs` (title card, 10 s), `shots/expand.py`,
  `tools/render.sh`, `tools/frames.sh`, `tools/join.sh` (`part <n>`, `full`), `tools/chapters.py`.
- **Pictures:** `shots/shots.txt` (86 rows for parts 1–3), `shots/works.tsv` (4 reproductions with source and the reason
  each is thought free to use).

## Not done yet

1. Record N10 (first thing in the next turn of work); align; compose; render. Look at the rendered N02, N04, N06–N09 and
   the title; measure loudness; `bash tools/join.sh part 1`; upload part 1.
2. Part 2: nine or ten recordings a turn; ten pictures to generate (`astana`, `seven` of N10 and eight of part 2); look at
   the sixteen found reproductions, check their rights, mat them, enter them in `shots/works.tsv`; picture rows of N16;
   plates of N11–N20.
3. Part 3: recordings, ten pictures, reproductions (Kanishka's coin, a Gandhara Buddha, Bamiyan before 2001, the Diamond
   Sutra, the Nara Buddha), plates.
4. Parts 4 to 8: for each, the fact-sheet section first, then script, recording, pictures, plates, render.
5. End card (`film/end.mjs` is still the earlier film's and does not run): the eight slips.
6. Replace the weak ship picture of part 1. Find free copies of Hedin's portrait and of the Mogao cave 323 mural.
7. `PUBLISH.md` description and chapter times; row 45 of `projects/SERIES_LOG.md` (when the script is finished).
8. Files of the earlier film still in the folder (`film/road.mjs`, `film/seat.mjs`, `film/world.mjs`, `film/world.json`,
   `tools/worldgen.mjs`); `film/fx.mjs` still imports three of them, so they stay until the plates are no longer changing.
9. The doubts listed at the end of each part of `FACT_SHEET.md` (part 3: Bodhisena's birthplace rests on Wikipedia alone;
   six lines are given from memory and must be checked against a text).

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
node script/build.mjs && for c in N01 N02 N03 N04 N05 N06 N07 N08 N09; do node film/gen.mjs $c; done && node film/title.mjs
bash tools/render.sh N01 TITLE N02 N03 N04 N05 N06 N07 N08 N09
```
