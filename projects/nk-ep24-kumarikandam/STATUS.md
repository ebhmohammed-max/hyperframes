# EP24 குமரிக்கண்டம்: கதையா, வரலாறா? — status

Topic chosen by the user on 30 Nov 2026 (topic bank M6), length about 20–30 minutes. Code pattern: the EP23 long-film code
(widescreen bars, chapter cards, one script file per chapter, maps drawn in code). Read `OUTLINE.md` first.

## DELIVERED (1 Dec 2026, twelfth working turn)

**The joined film is on Drive:** `EP24_Kumari_Kandam_FULL_1080p.mp4`, id `1giB3XhwYdj2ZL-OE2jEIanJXuD3JrptH`, in the folder `EP24_Kumari_Kandam`:
https://drive.google.com/file/d/1giB3XhwYdj2ZL-OE2jEIanJXuD3JrptH/view . 1,261,345,075 bytes, 1,491.9 s (24 min 52 s), md5 `fe6b8cbfc0f9523e417f219ce3eea295`;
Drive reports the same size and md5. Made with `tools/join.sh` (picture stream-copied, sound +3.0 dB and limiter: -14.0 LUFS); it decodes without an error.
It went up through the relay described in `tools/relay/README.md` (13 pieces pushed to the branch in three temporary commits, then the branch was
force-pushed back to `1a727d1`; the edge function `ep24-relay` was deleted; the Supabase project `ep23-drive-relay-temp` is still there, empty).
Chapters, checks still open and the known small flaws: `PUBLISH.md`. No compressed parts were made: the single full-quality file replaces them.
`tools/gain.txt` is now 3.0 (it held EP23's 5.46, which gives -12.5 LUFS on this film).

## Where it stands (30 Nov 2026, after the twelfth working turn)

| Step | State |
| --- | --- |
| Research | 22 web searches, then 24 more on 1 Dec that confirmed most of the "from memory" items; `FACT_SHEET.md` has both, and a short "To check before publishing" list |
| Script | **Complete and frozen**: 22 clips (N01–N22), 147 lines, 22,168 characters. Only `fx` fields, tags and captions may still change |
| Narration (voice-02) | **All 22 clips done and aligned: 23 min 46 s** (147 lines, one flagged: N01 line 3, a slow list). `END.mp3` (13.3 s, end card) also made |
| Shot list | **Complete: 109 pictures** in `shots/shots.txt` (N01–N22; N21 uses only maps and reused pictures). `python3 shots/expand.py` → 0 problems |
| Pictures | **All 109 made** and looked at (sheets `_sheet_E24B01`–`B11`): all usable (057 was made again, redo zip R1) |
| Maps | **Done and checked in stills**: ten maps in `film/maps/maps.mjs` on real coast and depth data. See "Maps" |
| Film code | **EP24 content is in**: hook sounds, chapter card backgrounds, title, end card, chapter tools. All 22 clips, TITLE and END build with `gen.mjs` / `title.mjs` / `end.mjs`. Stills looked at: N02, N04, TITLE |
| Render, parts, Drive film | **Rendered and on Drive (`clips_work`): all 24 clips** (TITLE, N01–N22, END; use `N06_v2` and `N13_v2`). Film order: N01, N02, TITLE, N03 … N22, END. About 5–6 s of work per film second. Joined film delivered (top of this file); no compressed parts |

Narration lengths (s): N01 35.1, N02 50.1, N03 66.4, N04 56.0, N05 78.0, N06 53.4, N07 67.0, N08 51.3, N09 59.6, N10 72.8, N11 69.5,
N12 56.9, N13 83.7, N14 89.7, N15 71.2, N16 72.6, N17 76.8, N18 62.2, N19 65.9, N20 64.0, N21 59.2, N22 64.8.

Script changes made in the third turn, before N17–N22 were narrated: N20 now says "முப்பது நாப்பது கிலோமீட்டர்" (both fact sheets have 30–40 km);
N22 ends on a question to the viewer and no longer sums up (hook playbook, rule 9).

## Next steps, in order

1. The workspace was wiped between the third and fourth turns before `EP24_B03_images_021-030.zip` and `END.mp3` had reached Drive, so
   pictures 021–030 and `END.mp3` were **made again** in the fourth turn (same prompts, same text) and are now on Drive. `film/end.mjs` is timed to the new `END.mp3`.
   Rule from this: a picture batch or audio file that is not on Drive does not exist. If an upload fails, say so and upload first thing next turn.
2. Pictures, 10 a turn: `python3 tools/next.py 10` prints the next prompts (031 onward); save to `google_drive/ep24_pics/raw/NNN.jpg`;
   `bash tools/restore.sh`; `$PY tools/batch.py <batch> <first> <last> [two big]`; look at the sheet; upload the zip to `images`.
   Which clip misses which pictures: `node film/gen.mjs N05` prints `MISSING …` at the end of its line.
3. Render as pictures arrive, clip by clip (`tools/render.sh`), starting with TITLE, N01–N04. Look at stills of each clip before rendering
   (`cd film/N05 && timeout 150 hyperframes snapshot --at … --no-end -o /tmp/st24`). Then parts under 100 MB (`tools/part.sh`), upload, join.
4. Looked at in stills and fine: TITLE, N01, N02, N03 (chapter card, subscribe pop-up), N04, N05, N06 (chapter card, `lemur` map), END. Still to look at: every later clip, and every map inside its clip.
5. Picture 057 (the 1977 wall chart, N10): the first take showed India under a readable heading; made again in the eighth turn as an
   imaginary land with no writing. The new take came out as a literal leaf with a stalk; the stalk was painted out with PIL
   (sea texture cloned over it) before zipping, so the copy in `EP24_R1_images_057.zip` is the corrected one.
   060: the blackboard has small chalk scribbles that cannot be read at film size; kept.
6. Nothing is left to make. Pictures 100–109, N20 and N22 were done in the twelfth turn, then the join (see the top of this file).
   N21 needs no new picture (maps `verdict1`, `verdict3` and reused pictures); built, checked, rendered and uploaded in the eleventh turn.
   Maps seen in the clip, with captions and stat cards, needed changes the map-only stills had not shown (ninth and tenth turns):
   `mauritia` centre moved 4° south; `drift` note shortened; `iceage` and `rise` headings and legends now fade out when a stat card
   takes the top-left corner (`out:` on a head or legend item in `maps.mjs`); labels moved in `iceage`, `rise` and `cape`.
   Eleventh turn, N21: `verdict1` was fine as it stood. `verdict3`: the verdict is spoken in the last sentence, so its card showed for under 2 s;
   a stat now takes a fifth value, `hold` (seconds the card stays into the next line; `fx.mjs`), set to 3.4 there. The legend row fades before the card,
   sits on a dark plate (`bg: true`, it ran onto the gold land) and the "தமிழ்நாடு" label moved below the card.
   After a wipe only what the turn needs has to come back: the picture zips, and the narration zip that holds the clips to be rendered (`gen.mjs` itself needs only the tracked `align.json`).
5a. A clip of 80 s or more at this quality can pass 100 MB (N03, 69.5 s, is 85 MB): the Drive upload limit. Split such a clip in two with `-c copy` for `clips_work`.
6. Rendered clips go to Drive folder `clips_work` as `EP24_clip_<id>.mp4` straight after rendering.

## Shots: what was decided

- 109 rows. Per clip: N01 7, N02 8, N03 7, N04 5, N05 5, N06 5, N07 6, N08 4, N09 6, N10 6, N11 5, N12 5, N13 5, N14 4, N15 4, N16 2, N17 6, N18 4, N19 5, N20 6, N21 0, N22 4.
- Rows are in film order: the running number is the row number. Never insert a row in the middle once its pictures exist; append or change the subject only.
- Lines under a map have no picture (N06 line 3; N13 lines 3–4; N14 lines 3–4; N15 lines 4–6; N16 lines 0–1, 3–4, 6; N21 lines 1, 3). A line with no row keeps the picture before it.
- Reuse is set in the script's `fx` fields (`reuse` pictures come first, then the line's own, then `after`). `tools/addfx.mjs` adds such fields
  without touching the spoken text: `node tools/addfx.mjs '[["N09",5,"reuse: [\"name\"]"]]'`, then `node script/build.mjs`.
  Reused: the legendary land (N09), the dark water (N10, N20), the legendary port (N11, N17), the survey screen (N11), the wall chart and the
  Jurassic forest (N14), the drowned steps (N14, N19), the ice-age band (N17, N20), the poet (N18), the academy and the city of doors (N21),
  the man on the rocks and the Cape at dawn (N22, so the film ends where it began).
- People of the past are invented figures described by age, build and dress, never by name (the zoologist, the German naturalist, the woman
  writing at night, the scholar who hunted manuscripts, the young professor of 1903, the scientist with the paper continents). No likeness of any real person.
- Sensitive pictures: the 2004 tsunami (N19) shows damage and people at a distance, no bodies. The 1981 conference shows no flags or party symbols.
- N21 verdict cards now appear on the sentence that states the verdict (sentence 3, 4, 4 of lines 1, 2, 3); the red cross on the `verdict1` map falls on the same sentence.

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

## Code: what was changed for EP24, and what is left

- Done: `film/gen.mjs` `HOOK_FX` (N01, N02 sounds tied to EP24 sentences), `CARD_BG` (N03 the sea in the palm grove, N06 the hand on the globe,
  N09 the Madras street, N12 the shelf edge, N15 the ice wall, N18 the elder by the fire, N21 the drowned steps), `SHIFT` and `FRAME` emptied;
  `film/title.mjs` (Cape at dawn → the land from above → the wave, title "குமரிக்கண்டம்", "கதையா, வரலாறா?"); `film/end.mjs` (sentence times of the
  EP24 `END.mp3`, measured from its pauses); `tools/chclips.py` (END after chapter 7); `tools/stills.py` (prefix `E24S`).
- Done in the fifth turn: in `gen.mjs`, the line that follows a map takes its first picture 1 s early (`afterMap`), so the dissolve happens under the map
  and the map fades out onto the new picture. Found in the first N06 render; N06 was rendered again. Applies to every later map (N13–N16, N21); not in the hook.
- Left: the subscribe pop-up block in `gen.mjs` (`cid === "N03"`, on line 2 of N03, about 2 minutes into the film): works, not yet looked at.
  `film/fx.mjs` `FULL` still names EP23 graphics (`tvm`, `vaults`, `mock`); harmless. `tools/stills.py` has an N03 special case from EP23 (line 22): check before use.
- `SHIFT` (move a picture down behind the top bar) and `FRAME` (own framing for a picture whose subject sits low) are there for pictures that need it once seen in stills.
  In use: `SHIFT` for the German naturalist (N07, head under the bar) and the young professor (N09); `FRAME` also for the 1977 wall chart (N10, moved up clear of the captions); and for the geologist on the basalt shore (N14: the line quotes the man who led the Mauritius study, the picture came out as a woman, so it is framed on the hands, hammer and rock, no face); `FRAME` for the scholar with two books (N08, the books were under the captions).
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
| `EP24_narration_N17-N22.zip` | `1RYACy_Pq4JHHt2jK0F8p6UPIITDs7moc` |
| `EP24_B03_images_021-030.zip` (in `images`) | `1NeVCLLjgqQHV8PLCWRWzYPat9RFf_a-w` |
| `EP24_B04_images_031-040.zip` (in `images`) | `1Lau8ibinulV7pF4OkKQabAuDrOHcX8pP` |
| `EP24_B05_images_041-050.zip` (in `images`) | `1kJ_jM_qf7z5YypOBadV3ktP_IbIa3P-c` |
| `EP24_B06_images_051-060.zip` (in `images`; its 057 is wrong, R1 replaces it) | `1h8H3N6bZvSFvFwT3jkuSW6rqxD4BgZk5` |
| `EP24_R1_images_057.zip` (in `images`; redo of 057, unpacked after the batch zips) | `1Vn-xk9XNeFI3b0drNCTVL6RJ9-B8TWaE` |
| `EP24_B07_images_061-069.zip` (in `images`) | `1U-28yF7OGN7BDfmOHJz01YDGUhGSwnSy` |
| `EP24_B08_images_070-079.zip` (in `images`) | `1J5kNiH6LNPe72yXCIyTZdNaieQRjSI2M` |
| `EP24_B09_images_080-089.zip` (in `images`) | `1pOcyXMWINccuMXbRWbcENPWCo97ia4b7` |
| `EP24_B10_images_090-099.zip` (in `images`) | `1NJwa5Hy3Tjlz2CNVAxe-RPQiFlwkKhMS` |
| `EP24_B11_images_100-109.zip` (in `images`) | `1KIHzyGWsKazzLsngcVb9WX6S_Wu5qOGx` |
| `EP24_narration_END.mp3` (put it in `narration/END.mp3`) | `19BaKgBg13nBej7ZtpIKOckHVOfncWP7T` |
| Folder `clips_work` (rendered clips, so a wipe does not cost a render) | `1iisxolIwmWYLAjAJY7foO3VxAfPL4dw7` |
| `EP24_clip_TITLE.mp4` (12.0 s) | `1A2MeM_U7yyaypKP7EacAl4l-I3-Vyj6H` |
| `EP24_clip_N01.mp4` (36.0 s) | `1s_VcVeIZ8oJKCw2CKxJB-DFbDZDSGolL` |
| `EP24_clip_N02.mp4` (51.1 s) | `1rdczUPC7X-j4-F2YlVF3VZZIFz46saY6` |
| `EP24_clip_N03.mp4` (69.5 s) | `1CRr3pVyg_Y8GZgG-nbKeYZ93h6UWcbcF` |
| `EP24_clip_N04.mp4` (57.0 s) | `1exPftk2YVliCxb2hTZ4x82PSZd0s6PU4` |
| `EP24_clip_N05.mp4` (79.0 s) | `1xHfhr20y8ovmRq-9jkEl8lRvyXl2NnIz` |
| `EP24_clip_N06.mp4` (56.5 s) | **old take, do not use** (`1aJxP5xTSUN6VdNg90eRgRQ2aUaiEF_78`): the loris showed again for a second after the map |
| `EP24_clip_N06_v2.mp4` (56.5 s) | `1KTq9hTAjJPeT_nEWCGEURALZ2CF7U4Hh` |
| `EP24_clip_N07.mp4` (67.9 s, 51.5 MB) | `1cjHjk0OHvhmbyLiiVD8FPwIpPuIs08sC` |
| `EP24_clip_N08.mp4` (52.3 s, 35.5 MB) | `14-eRMMSo-2zdWflDQfeeB2lX7boK1cok` |
| `EP24_clip_N09.mp4` (62.7 s, 57.7 MB) | `1UJ9_vubbKt_svOvw4mvTZAhIQs9qhoJc` |
| `EP24_clip_N10.mp4` (73.8 s, 83.6 MB) | `15A8ZaRA2Hln4YWQ7m-SX5hyYHy7pC2Ic` |
| `EP24_clip_N11.mp4` (70.5 s, 56.0 MB) | `1BGrMvhA5oAQwpr3QUP1peBmzsqO3sIbT` |
| `EP24_clip_N12.mp4` (60.1 s, 42.4 MB) | `18nScvthdjCO3l87d5MdXdS_4OMSdDYcl` |
| `EP24_clip_N13.mp4`: **old take, do not use** (the map note ran under the இமயமலை label) | `1foLeVRFkmJRAy-CLgZRz8FbCkWWfnA_w` |
| `EP24_clip_N13_v2.mp4` (84.7 s, 61.1 MB): **the take to use** | `1RpT7136n2kIKCOq93wp0l95ZxVMq16hD` |
| `EP24_clip_N14.mp4` (90.7 s, 62.0 MB) | `1JQJbPPUvLZpVraW8dFn6_5NK0GtmS8Br` |
| `EP24_clip_N15.mp4` (74.3 s, 46.5 MB) | `1Snes7NnUsHS7986f8nflC_pEv_dkSvtO` |
| `EP24_clip_N16.mp4` (73.6 s, 31.6 MB) | `1pJRJikAYVfLjkjVHWatuyB0eFynCaGDi` |
| `EP24_clip_N17.mp4` (77.8 s, 75.5 MB) | `18EYfI7AYntRctM6fsUV14ApTNkFpCGTk` |
| `EP24_clip_N18.mp4` (65.4 s, 49.0 MB) | `1gHx5Pb4Q71iGt71k9j0P3SbCdNrEk9HW` |
| `EP24_clip_N19.mp4` (66.9 s, 57.4 MB) | `1u5pw2nySUC0LCD5fbidCF1XRTu4AwcEZ` |
| `EP24_clip_N20.mp4` (65.0 s, 47.8 MB) | `1DM0yJFuGwrIvosKKPWa6Wd7J2vB2bX3n` |
| `EP24_clip_N21.mp4` (62.3 s, 58.1 MB) | `1MkAQOBjUL6wzdcU_4icHdb8HY660jllk` |
| `EP24_clip_N22.mp4` (65.8 s, 59.0 MB) | `1n6_NITMjbOT3HOAtwu5hEJKM2pY9H5iY` |
| `EP24_clip_END.mp4` (17.0 s) | `1BUEwUBBQusgTxTyqJmINevf3FM5cTwYa` |
| **`EP24_Kumari_Kandam_FULL_1080p.mp4` (the film, 24 min 52 s, 1.26 GB)** | `1giB3XhwYdj2ZL-OE2jEIanJXuD3JrptH` |
| `EP24_preview_opening_720p.mp4` (N01, N02, TITLE, N03, N04; 3 min 46 s, 34 MB; a preview for the user, not a delivery part) | `1yowy02NlOVmo828EkRsdMev3k8yD2JQF` |

## After a full wipe

`git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash projects/nk-ep23-hitler/tools/setup.sh` (tools);
download the narration zips into `narration/` and unzip, and `EP24_narration_END.mp3` as `narration/END.mp3`; download the `EP24_clip_*.mp4` files into `out/renders/` as `<id>.mp4` (render.sh skips clips that are there); download the `EP24_B*_images_*.zip` files into `<repo>/google_drive/` and run `bash tools/restore.sh`.
