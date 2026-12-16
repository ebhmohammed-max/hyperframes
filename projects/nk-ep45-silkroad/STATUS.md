# EP45 — status

Film: "பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்". Topic as given: "The Real Impact of
the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
Form, types, the plan of the eight parts: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. Before publishing: `PUBLISH.md`.

## Where it stands (16 Dec 2026, 07:30 UTC, end of the fifth turn): IN PROGRESS — the film is NOT finished

| Part | Clips | Script | Fact sheet | Narration | Pictures | Composed | Rendered | On Drive |
|---|---|---|---|---|---|---|---|---|
| 1 the name | N01–N10 | written | written | **all ten recorded** | 39 rows, all made (12 generated, 23 maps, 4 reproductions) | all ten + title | **all eleven rendered, looked at, measured; joined** (`bash tools/join.sh part 1`) | recordings, pictures, sources: yes; **film: `EP45_SilkRoad_part1.mp4`** (see the table under Drive) |
| 2 the merchants | N11–N20 | written | written | **all ten recorded** | all made: 8 generated, 17 maps, 6 reproductions (87–92) | all ten | **all ten rendered and looked at (nine frames each; N11 and N12 rendered a second time after a plate mend); joined** (`bash tools/join.sh part 2`): 16 min 35 s, −14.7 LUFS, peak −3.2 dBFS | recordings, pictures, sources: yes; **film: `EP45_SilkRoad_part2.mp4`** |
| 3 one religion | N21–N30 | written | written | **all ten recorded** | all made: 12 generated, 12 maps, 1 reproduction (93); other reproductions not searched | all ten | **all ten rendered and looked at (seven to twelve frames each); joined** (`bash tools/join.sh part 3`): 16 min 21 s, −14.8 LUFS, peak −3.1 dBFS | recordings, pictures, 093: yes; **film: `EP45_SilkRoad_part3.mp4`** (see the table under "Drive") |
| 4 many beliefs | N31–N40 | written | written, from search snippets only; five items from memory | **all ten recorded** (N40 on 16 Dec) | all made: 8 generated, 15 maps, 1 reproduction (110) | all ten; every plate of N31–N38 looked at on stills (11 sheets); mended: N31 (load card font), N36 (four plates), map 111 | **all ten rendered and looked at on frames of the render (six to nine each; N31 and N36 are the mended renders); joined** (`bash tools/join.sh part 4`): 16 min 36 s, −14.9 LUFS, peak −3.1 dBFS | recordings N30–N40 and the pictures: yes; **film: `EP45_SilkRoad_part4.mp4`** (see the table under "Drive") |
| 5 paper and numbers | N41–N50 | written | written, from search snippets only; seven items from memory | **N41–N49 recorded (16 Dec); N50 not** | **all made**: ten generated (120–129, all looked at), 23 maps (160–182; 172 and 179 drawn again after a mend) | N41–N49 composed; **every plate looked at on stills (14 sheets); mended: N44, N45, N46, N49 plates, N41 load card**; plate times of N41–N50 set from the recording (`tools/fxdump.mjs`) | rendering in a queue (`bash tools/renderq.sh N41 … N49`; N41 done at 07:29, see `out/renders/`), **none looked at yet** | recordings N40–N49 and the ten pictures: yes; film: no |
| 6 crops and tools | N51–N60 | written | written, from search snippets only; four items from memory | no (text files ready) | ten generated-picture rows (130–139), **none made**; **18 maps made (183–200), looked at on two sheets** (186 drawn again, not looked at again; 200 is faint by design) | no; **plates of N51–N60 written (16 Dec) from the text, never seen on a frame**: after the recording check the cut points with `node tools/fxdump.mjs --cuts N51 … N60` | no | no |
| 7 an empire and a disease | N61–N70 | written (N69 line 7 mended: "அந்த வித்தியாசம் இதுதான்") | written, from search snippets only; the Ottoman paragraph and five other items from memory | no (text files ready) | ten generated-picture rows (140–149, set to new lines on 16 Dec), **none made**; **16 maps made (201–216), looked at on two sheets; drawn from memory** (`PUBLISH.md` section 12 item 9) | no; **plates of N61–N70 written (16 Dec) from the text, never seen on a frame** | no | no |
| 8 the sea, closing | N71–N80, END | **written** (ten clips, 1,380–1,498 characters each) | **written, from search snippets only; four items from memory** | no (text files ready: `narration/text/N71.txt`–`N80.txt`) | ten generated-picture rows in `shots/shots.txt` (150–159), **none made**; no maps | no | no | no |

Script: 80 clips, 654 lines, 116,145 spoken characters, about 125.7 minutes of voice (`node script/build.mjs`); the target of 120+ minutes is met on paper. **The script of all eight parts is written; 49 of 80 clips are recorded.**
Recorded so far: N01–N49, 4,768 s of voice (79.5 minutes), 407 lines. `script/align.py` flagged one line in all (N25 line 4;
set by hand in `script/align_manual.json`); N40–N49 (16 Dec): 82 lines, none flagged.
**Nobody has listened to any of it.** The spoken text of N01–N49 is frozen. N34 and N39 were recorded although
`PUBLISH.md` section 9 item 1 asked for a reading of them first. N50 is written and has its plates, but is not recorded:
the tool allows ten recordings and ten pictures in one turn of work.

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

16 Dec, morning: N30–N39 recorded; the last ten pictures of parts 3 and 4 generated (94–117); N29–N39 composed;
N27–N30 rendered and looked at; part 3 joined and uploaded. Mended: N30 line 5 (a pair label was wider than 620 px),
"சோக்டிய" → "சோக்திய" twice in `script/ch08.mjs` (N71, N75; not yet recorded). Part 5: 23 maps and the plates of N41–N50.
A render of N27 was killed by mistake (a `pkill` that matched its own shell) and done again.

16 Dec, fifth turn (to 07:00 UTC): N40–N49 recorded and aligned; pictures 120–129 generated; N40–N49 composed. New
tools: `tools/stills.py` (frames of a composed clip at every plate moment, before the render), `tools/fxdump.mjs` (the
times of every plate of a recorded clip; `--cuts` for the picture cuts), `tools/platetime.mjs` (hints of plates shorter
than their words need), `tools/renderq.sh` (a render queue that never runs more than two renders).
Mended after looking at the stills of parts 4 and 5 (25 sheets): the name on the load card was drawn in a font without
Tamil (`film/gen.mjs`; N31 and N41 composed again); plates that covered what they named or came before their words (N36
four plates, N44, N45, N46, N49); three maps (111 `alopen`, 172 `word2`, 179 `numsum`); "உ. வே. சாமிநாதையர்" written
without spaces so that the sentence splitter does not cut the name. Part 6: 18 maps, plates of N51–N60. Part 7: 16
maps, plates of N61–N70, one sentence of N69. Still open from this turn: N37 line 1 (the plate "ஜிங்ஜியாவ்" lies over the
left edge of the stele rubbing; left as it is); `tools/platetime.mjs` hints not acted on (N34 line 5; N38 lines 1, 7;
N40 line 4; N41 lines 0, 1; N44 line 6; N47 line 3; N49 lines 6, 7).

## What exists

- **Script:** `script/ch01.mjs`, `ch02.mjs`, `ch03.mjs` (ten clips each), `script/script.mjs` (title, marks, the eight
  loads), `script/fx_table.mjs` (plates of N01–N70), `SCRIPT_TA.md`.
- **Maps in code:** `film/maps.mjs` (towns, routes, rivers, deserts, ranges; no political borders; about 135 map
  specifications for parts 1–7), `film/land.json`, `tools/mapgen.mjs` (renders the maps; **measures every name against
  the part of the frame that is always seen**; all pass).
- **Film code:** `film/gen.mjs` (one composition per clip; marks F, W, H, O, E, T, C at the top left), `film/fx.mjs`
  (plates; `slip` is the load slip that closes each part), `film/title.mjs` (title card, 10 s), `shots/expand.py`,
  `tools/render.sh`, `tools/frames.sh`, `tools/join.sh` (`part <n>`, `full`), `tools/chapters.py`.
- **Pictures:** `shots/shots.txt` (216 rows for parts 1–8, maps to part 7; rows added later stand at the end so that no picture number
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
3. Part 3: finished as a part. Reproductions still to find (Kanishka's coin, a Gandhara Buddha, Bamiyan before 2001,
   the Diamond Sutra, the Nara Buddha). Open: nobody has watched it.
3a. Part 4: finished as a part. Reproductions still to find: a Turfan Manichaean leaf, the Dandan-Uiliq letter, Wirkak's
   bird-priest relief, the Qianling statues, the Cao'an statue. `altar` (a picture of part 2) stands in for the fire
   temple in N32, N33, N40. Open: N37 line 1 (plate over the edge of the stele rubbing); nobody has watched it.
3b. Part 5: record N50 and compose it; render N41–N50; look at one frame sheet a clip (mended moments: N41 4.5 s; N45
   5.5, 10.5; N46 46.8, 85.5; N49 19.9, 99.7); join; upload.
3c. Part 6: generate pictures 130–139; record N51–N59 (N60 with part 7); align; check the cuts and plate times; compose.
3d. Part 7: generate pictures 140–149; record; align; check; compose. Part 8: maps and plates not written; pictures
   150–159; N80 has no picture row; `ch08` refers back to N71, N77, N78 in places not read again.
4. The end card (`film/end.mjs`) is still the one of EP44.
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
| `EP45_part4_narration_N30-N39.zip` | `1XK0oSq8l1O2-jkrL6VoF4lYd3qEgkITb` | ten recordings N30–N39 (mp3), 7,875,134 bytes |
| `EP45_part4_pictures_gen.zip` | `1rikhO-RM7eXOqqsfj9Q5JL2etm39PSwy` | ten generated pictures: `strait`, `nara` (part 3), `turfan`, `closed`, `qianling`, `babylonia`, `orkhon`, `stelefind`, `dandan`, `talas` (part 4) |
| `EP45_narration_part5_N40-N49.zip` | `1rqnxDInOg8pZ9du3tNF7CSkZQ04Ul40G` | ten recordings N40–N49 (mp3) |
| `EP45_pictures_part5_120-129.zip` | `1Y8Qy7Bmn0OisAuMXIzM8oWrw6wlTz_l7` | ten generated pictures of part 5: `vat`, `cailun`, `slips`, `ragmill`, `baghdad`, `stationers`, `palmleaf`, `gwalior`, `rods`, `counting` |
| **`EP45_SilkRoad_part3.mp4`** | `13AcuHeBIt6zw3l7djQiYY8UNVsWcjqrN` | **part 3 of the film, 16 min 21 s**, 563,565,035 bytes, md5 `e3ef95d9cb6606c480f01de724ecce02` (size and md5 read back from Drive) |
| **`EP45_SilkRoad_part4.mp4`** | `1mgwtYSUdjPv5nyNnPGzRtrkXojIbE1md` | **part 4 of the film, 16 min 36 s**, 606,183,705 bytes, md5 `a17ab24601c6908c3013bcfae2d45355` (size and md5 read back from Drive) |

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
