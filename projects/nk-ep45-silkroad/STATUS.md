# EP45 — status

Film: "பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்". Topic as given: "The Real Impact of
the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
Form, types, the plan of the eight parts: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. Before publishing: `PUBLISH.md`.

## Where it stands (15 Dec 2026, evening): IN PROGRESS — the film is NOT finished

| Part | Clips | Script | Fact sheet | Narration | Pictures | Composed | Rendered | On Drive |
|---|---|---|---|---|---|---|---|---|
| 1 the name | N01–N10 | written | written | **all ten recorded** | 39 rows, all made (12 generated, 23 maps, 4 reproductions) | all ten + title | **all eleven rendered, looked at, measured; joined** (`bash tools/join.sh part 1`) | recordings, pictures, sources: yes; **film: `EP45_SilkRoad_part1.mp4`** (see the table under Drive) |
| 2 the merchants | N11–N20 | written | written | **all ten recorded** | all made: 8 generated, 17 maps, 6 reproductions (87–92) | all ten | **all ten rendered and looked at (nine frames each; N11 and N12 rendered a second time after a plate mend); joined** (`bash tools/join.sh part 2`): 16 min 35 s, −14.7 LUFS, peak −3.2 dBFS | recordings, pictures, sources: yes; **film: `EP45_SilkRoad_part2.mp4`** |
| 3 one religion | N21–N30 | written | written | **N21–N29 recorded; N30 not** | 12 maps; 10 of 12 generated pictures made (`strait`, `nara` of N29 not); 1 reproduction (93); others not searched | N21–N28 composed and looked at (12 frames each); N29 waits for its two pictures | N21–N26 rendered (N21–N23 looked at); N27, N28 in the queue at 18:48 UTC; N29, N30 not | recordings, pictures, 093: yes; film: no |
| 4 many beliefs | N31–N40 | **written** (ten clips, 1,398–1,483 characters each) | **written, from search snippets only; five items from memory** | no (text files ready: `narration/text/N31.txt`–`N40.txt`) | rows 96–119 in `shots/shots.txt`: 15 maps made and looked at; 1 reproduction (110, the stele rubbing; licence line not read); **0 of 9 generated pictures made** | no (plates written in `script/fx_table.mjs`, never seen on a frame) | no | no |
| 5 paper and numbers | N41–N50 | **written** (ten clips, 1,387–1,491 characters each) | **written, from search snippets only; seven items from memory** | no (text files ready: `narration/text/N41.txt`–`N50.txt`) | no | no | no | no |
| 6 crops and tools | N51–N60 | **written** (ten clips, 1,394–1,495 characters each) | **written, from search snippets only; four items from memory** | no (text files ready: `narration/text/N51.txt`–`N60.txt`) | no | no | no | no |
| 7 an empire and a disease | N61–N70 | **written** (ten clips, 1,387–1,498 characters each) | **written, from search snippets only; the Ottoman paragraph and five other items from memory** | no (text files ready: `narration/text/N61.txt`–`N70.txt`) | no | no | no | no |
| 8 the sea, closing | N71–N80, END | **written** (ten clips, 1,380–1,498 characters each) | **written, from search snippets only; four items from memory** | no (text files ready: `narration/text/N71.txt`–`N80.txt`) | no | no | no | no |

Script: 80 clips, 654 lines, 116,153 spoken characters, about 125.7 minutes of voice (`node script/build.mjs`); the target of 120+ minutes is met on paper. **The script of all eight parts is written; 29 of 80 clips are recorded.**
Recorded so far: N01–N29, about 2,795 s of voice (46.6 minutes), 241 lines. `script/align.py` flagged one line (N25 line 4):
lines 2–6 of N25 had slid by a sentence or two; their times were set by hand from the pauses (`script/align_manual.json`).
**Nobody has listened to any of it.** The spoken text of N01–N29 is frozen. N30 is written and has its plates
(`script/fx_table.mjs`), but is not recorded: the tool allows ten recordings and ten pictures in one turn of work.

Rendered clips looked at and measured (integrated loudness, true peak): N01 −16.5 LUFS/−1.5; N02 −17.1/−1.6; N03
−16.4/−1.5; N05 −16.4/−1.5; N08 −17.2/−1.5; N09 −16.4/−1.3; title card (no voice). N04 −16.4/−1.6; N06 −17.3/−1.6; N07 −16.4/−1.2; N10 −17.4/−1.5; N11 −16.5/−1.4.
Part 1 joined: 16 min 19 s (978.6 s, 700,380,064 bytes), −14.9 LUFS after the one gain of +2.5 dB and the limiter (peak −3.3 dBFS).
Renders live in `out/renders/` (not in Git) and are lost if the machine is wiped; the recordings, the generated
pictures and the sources of the reproductions are on Drive.

Changes of 15 Dec, evening: a caption no longer ends on "கி.பி." or "கி.மு." alone (the era word goes with its year;
N04 and N06–N10 composed again); the title card stands on a plain dark ground (the town names of the map showed beside
the title); Xuanzang's figure for Kanchipuram in N27 corrected to "about a hundred monasteries" before recording;
`tools/platecheck.mjs` checks that every word on a plate is said in its line (only inflected forms differ).
Later the same evening: the ground under full-screen plates was made darker (`film/fx.mjs`, `.fx-dim` 0.9/0.95 → 0.975/0.985): on
maps the town names showed faintly under a title (N11 at 28 s, N12 at 28.5 s). N14–N19 were composed again before their
render; N11 and N12 are rendered again after the queue; N13 and part 1 keep the lighter ground (no title over a map name
was seen there). The platecheck leftovers of N12–N19 were read one by one: all are inflected forms, nothing to mend.

Next session of the same evening: N20–N29 recorded, ten pictures of part 3 generated, N20–N28 composed. Mended while
looking at the frames: plates that covered a town name on a map (N25 lines 0 and 8, N27 line 1, N28 line 1), a row that
ran off its page (N21 line 5), three chips wider than the safe zone (N26 line 8; the chip row is now 1,660 px wide and
wraps), N23's "1,400 years" shown over the empty niches (now over the valley), and captions left as one word before an
era word ("அங்க" / "கி.பி. 366…": `film/gen.mjs`). N13 −16.4 LUFS/−1.4; N14 −16.5/−1.4.

## What exists

- **Script:** `script/ch01.mjs`, `ch02.mjs`, `ch03.mjs` (ten clips each), `script/script.mjs` (title, marks, the eight
  loads), `script/fx_table.mjs` (plates of N01–N30), `SCRIPT_TA.md`.
- **Maps in code:** `film/maps.mjs` (towns, routes, rivers, deserts, ranges; no political borders; about fifty map
  specifications for parts 1–3), `film/land.json`, `tools/mapgen.mjs` (renders the maps; **measures every name against
  the part of the frame that is always seen**; all pass).
- **Film code:** `film/gen.mjs` (one composition per clip; marks F, W, H, O, E, T, C at the top left), `film/fx.mjs`
  (plates; `slip` is the load slip that closes each part), `film/title.mjs` (title card, 10 s), `shots/expand.py`,
  `tools/render.sh`, `tools/frames.sh`, `tools/join.sh` (`part <n>`, `full`), `tools/chapters.py`.
- **Pictures:** `shots/shots.txt` (95 rows for parts 1–3; rows added later stand at the end so that no picture number
  moves), `shots/works.tsv` (11 reproductions with source and the reason each is thought free to use).
- **Checks:** `tools/platecheck.mjs` (plate words against the spoken line), `tools/mapgen.mjs --check` (map names inside
  the visible frame), `script/align.py` (recording against text).

## Not done yet

1. Part 1: finished as a part (it will be joined again only if a clip changes). Open: the weak ship picture; nobody has
   watched it. N10 ended "second load: the Sogdians" while the list of loads and N11 say "merchants": the sentence was
   cut from the recording (`tools/trim_n10.sh`), not recorded again.
2. Part 2: N20 is recorded and composed. Renders: see the list in `out/renders/`; N11 and N12 are rendered again after
   N19. Then look at each, `bash tools/join.sh part 2`, upload. The wall paintings of Panjikent (N16) are not shown: the
   copies found were watermarked.
3. Part 3: N21–N29 recorded, N21–N28 composed and in the render queue. Still to do: record N30; generate `strait` (94)
   and `nara` (95); compose N29, N30; look, render, join, upload. Reproductions still to find (Kanishka's coin, a
   Gandhara Buddha, Bamiyan before 2001, the Diamond Sutra, the Nara Buddha).
3a. Part 4: script, fact sheet, plates, maps and shot rows exist. Still to do: record N31–N40; generate nine pictures
   (`turfan` 96, `closed` 98, `qianling` 101, `babylonia` 103, `orkhon` 105, `stelefind` 109, `dandan` 114, `talas` 117;
   plus the two of part 3); align; compose; **look at every plate on a frame** (none of part 4 has been seen); render;
   join; upload. Reproductions still to find: a Turfan Manichaean leaf, the Dandan-Uiliq letter (the copies found were
   thumbnails of 68–180 px), Wirkak's bird-priest relief (only drawings from scholarly papers were found: not used), the
   Qianling statues, the Cao'an statue. `altar` (a picture of part 2) stands in for the fire temple in N32, N33, N40.
3b. Parts 5, 6, 7 and 8: script and fact sheet exist; no plates, maps, shot rows, pictures or recording yet.
4. Part 8 (the sea): script and fact sheet exist; recording, pictures, maps, plates, render do not. The end card (`film/end.mjs`) is still the one of EP44.
5. End card (`film/end.mjs` is still the earlier film's and does not run): the eight slips.
6. Replace the weak ship picture of part 1 and the honey-and-coins picture of N11 (the coins look modern). Find free
   copies of Hedin's portrait and of the Mogao cave 323 mural.
7. `PUBLISH.md` description and chapter times; row 45 of `projects/SERIES_LOG.md` (when the script is finished).
8. Files of the earlier film still in the folder (`film/road.mjs`, `film/seat.mjs`, `film/world.mjs`, `film/world.json`,
   `tools/worldgen.mjs`); `film/fx.mjs` still imports three of them, so they stay until the plates are no longer changing.
9. The doubts listed in `PUBLISH.md` (sections 4 to 13), none of them answered.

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
| `EP45_part2_narration_N10-N19.zip` | `1hcYd3WmJTUKp-BLhC1vdR9CNBeNNP1g8` | ten recordings (mp3) |
| `EP45_part2_pictures_gen.zip` | `1ym4HBmgLw5v86I8yyx25WeMF4O3zPb_L` | ten generated pictures of N10 and part 2 (folder `gen/`) |
| `EP45_part2_works_src.zip` | `1UVK54E-NkPO_1hU-46xG89uqyuUZaSJb` | source files of reproductions 087–092 |
| `EP45_N10_cut.mp3` | `15eQxZfGwjkzkupnKD672xGo4qt6qbewq` | the N10 recording the film uses (last sentence cut; the full take is in the part 2 zip) |
| `EP45_part3_narration_N20-N29.zip` | `1026mWvGptrh_1yZuUj9hwfRfHgRYJJ0E` | ten recordings (mp3) |
| `EP45_part3_pictures_gen.zip` | `13MuaAHD3LVsVAAPy70UH4_fR7tyQHGeK` | ten generated pictures of part 3 (folder `gen/`) |
| `EP45_work_093_dunhuang_cave_1907.jpg` | `1_og-3NnmqCcbtUP8-XHnjkaNiMNAL7ea` | source file of reproduction 093 |
| `EP45_work_110_xian_stele_rubbing.jpg` | `1be7iCZMFwJnIQienp2gbIt4wI2x_XpaI` | source file of reproduction 110 (330×881; licence line not read) |
| **`EP45_SilkRoad_part1.mp4`** | `1i_Go9nW_kHsyaHNG2KuUhPSkcr7EeW1K` | **part 1 of the film, 16 min 19 s**, 700,380,064 bytes, md5 `415be6b57ef374a0ab46f0474c3ae5c8` (size and md5 read back from Drive) |
| **`EP45_SilkRoad_part2.mp4`** | `1iAoaHTkxOg68Uavcxv0xaHD0aAp_EjcO` | **part 2 of the film, 16 min 35 s**, 591,243,630 bytes, md5 `3056364463bda562ca795ba283a6f430` (size and md5 read back from Drive) |

## After a wipe of the machine

`bash tools/setup.sh`; fetch the branch; download the zips; unzip the narration into `narration/`, the pictures
into `out/` (gives `out/gen/`), the works into the project folder. Then:

```
python3 shots/expand.py
python3 - <<'EOF'      # generated pictures to their numbers
import json, shutil, os
for r in json.load(open("shots/prompts.json")):
    if r["look"] == "G" and os.path.exists(f"out/gen/{r['name']}.jpg"): shutil.copy(f"out/gen/{r['name']}.jpg", f"out/raw/{r['n']:03d}.jpg")
EOF
$PY tools/mat.py && node tools/mapgen.mjs && $PY tools/sheet.py 1 95
node script/build.mjs && for n in $(seq -w 1 28); do node film/gen.mjs N$n; done && node film/title.mjs
bash tools/render.sh N01 TITLE N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 N13 N14 N15 N16 N17 N18 N19 N20 N21 N22 N23 N24 N25 N26 N27 N28   # about 10 min a clip
```
