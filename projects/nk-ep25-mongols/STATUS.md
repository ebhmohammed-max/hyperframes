# EP25 மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை? — status

Topic given by the user on 2 Dec 2026 in their own words ("Why did the Mongols fail to conquer India? Genghis Khan, Alauddin Khalji, Lahore"),
length about 20–30 minutes. Code pattern: the EP24 long-film code (widescreen bars, chapter cards, one script file per chapter, maps drawn in
code). The project was made by copying the tracked files of `projects/nk-ep24-kumarikandam`. Read `OUTLINE.md` first.

## Where it stands (2 Dec 2026, after the twelfth working turn)

| Step | State |
| --- | --- |
| Research | 36 web searches and two articles read in full. `FACT_SHEET.md`: every claim with a source and a status, second to fifth "pass" tables, a "Maps" section, and "To check before publishing" (seven items). No chronicle and no scholarly book was read directly |
| Script | **Final and frozen: 22 clips (N01–N22), 145 lines, 21,999 characters.** `SCRIPT_TA.md` is the readable copy. Only the `fx` fields (graphics, maps) may still change |
| Narration (voice-02) | **All 22 clips and `END.mp3` done and aligned: 23 min 43 s** (145 lines; two flagged, both single short lines: N06 line 6 "லாகூர்", N19 line 3 "மாலிக் கஃபூர்"). N11 is the second take ("past seventy"). Nobody has listened to the clips |
| Shot list | **Complete: 111 pictures for the whole film** (`shots/shots.txt`; 001–050 for N01–N08, 051–111 for N09–N22). `shots/expand.py` holds the looks (G, M, D, L, P, X, O) and fifteen invented cast figures. 24 script lines show an earlier picture again (`reuse:`); 15 are carried by maps. Every clip builds with `node film/gen.mjs <clip>` and reports which pictures are still missing |
| Pictures | **107 of 111 made (001–107; batches B01–B11 and R01, on Drive).** **102 (Malik Kafur's portrait) must be made again**: the face came out as a pale, light-eyed European; the cast text `MK` in `shots/expand.py` now asks for an Indian commander from Gujarat with brown skin and dark eyes (`python3 tools/next.py 4 102` prints the new prompt; save over `out/raw/102.jpg`, zip as `EP25_R02_images_102.zip`). 106 (the deserted quarter) had a figure lying on the ground in the middle distance; it was painted over with sand by hand (the copy in B11 is the corrected one). 088 (painted plate) had a paper margin, cropped with `tools/trim.py`. 080 came back 1536×688 (wider than 16:9); it is stored as its middle 16:9 part, which is what the film would show anyway. `tools/trim.py` finds and crops a paper margin. In B08: 073 and 074 (painted plates) came with a paper margin and were cropped; the wording against it in `shots/expand.py` did not help, so expect to crop every plate. In B07: 063 came with a painted paper border and was cropped; 065 (the settlers' quarter) was cropped to lose two modern-looking lanterns and an animal lying on the ground (one very small lantern beside a tent is still there); 062 (the poet among the riders) was reworded before it was tried, no rope. 044 was made at the second try with a quieter wording (the first was blocked by the image tool's filter); 050 (the boy in the market) was reworded before it was tried: no ropes, a caravan market. The image tool allows 10 calls a turn, blocked ones included. 046 (the column leaving the ruined city) shows riders in turbans, who read as townspeople rather than Mongols; usable, make again if a call is spare. Next: 102 again, then 108–111 |
| Maps | **Fifteen map kinds, all checked as stills after their last change** except the Dipalpur label on `forts`, moved down afterwards (`film/maps/maps.mjs`, data in `film/maps/geo.json` built by `build_geo.mjs` from Natural Earth): `falls`, `khwarezm`, `chase`, `multan`, `frontier`, `forts`, `four`, `four2`, `march`, `empty`, `foothills`, `raids`, `south`, `timur`, `babur`. Each is attached to its script line (`map:` in `script/chNN.mjs`); every sentence index a map uses exists in the recorded line. Seen in rendered clips: `falls` (N02), `khwarezm` and `chase` (N03), `multan` (N04), `frontier` (N08), `forts` and `four` (N10), `march` (N12), `empty` (N15). Stills: `node tools/mapstill.mjs <sheet.jpg> kind@0.97 …; $PY tools/mapsheet.py` (do not run `film/gen.mjs` on a clip while it renders) |
| Film code | Hook sound cues, chapter card backgrounds for all seven chapters (`CARD_BG` in `film/gen.mjs`; a card whose picture is not made yet stays plain), title (`film/title.mjs`: pictures 001, 006, 009) and end card (`film/end.mjs`, timed to this `END.mp3`) belong to this film. `flashTop` (fx field) lowers a flashed word that would land on a face (N01 line 5, N04 line 7). `tools/gain.txt` is still EP24's 3.0 dB; N01, N02 and N04 measure −17.3, −17.8 and −16.4 LUFS: measure all clips before the join. `python3 tools/chapters.py` prints the chapter times (film length now 24 min 49 s) |
| Render, join, Drive film | **Nineteen of 24 clips final and on Drive in `clips_work`: N01 (`EP25_N01_v2.mp4`), N02, TITLE, N03–N10, N11 (`EP25_N11_v2.mp4`), N12, N13 (`EP25_N13_v2.mp4`), N14–N17, END** (sampled frames of each looked at before upload; nobody has played one through). N11 and N13 were rendered a second time in the tenth turn: the first renders used the film copies (`out/img`) made before 063, 065, 073 and 074 were cropped by hand. `tools/batch.py` now rebuilds the copies of its batch itself. N03 (picture 020, also cropped by hand, in the fifth turn) was fetched back and checked: no margin shows. N16 and N17 were rendered in the eleventh turn (N17: 88 MB for 92 s, uploaded whole). Not rendered: N18–N22. Render times: about 5 to 9 s of work per film second. Sizes run from 0.6 to 1.3 MB per film second (N13: 87 MB for 67 s), so **N21 (76 s) and N22 (75 s) may need splitting** for the 100 MB upload limit (`ffmpeg -c copy` at a cut between two pictures). Loudness of N01–N15: −16.4 to −17.8 LUFS (N07–N15 all −16.4 or −16.5). Joined film: not started |

Narration lengths (s): N01 41.2, N02 45.7, N03 59.8, N04 54.4, N05 77.6, N06 52.3, N07 63.6, N08 55.0, N09 60.0, N10 76.1, N11 76.6,
N12 68.8, N13 66.5, N14 74.1, N15 57.2, N16 55.0, N17 90.9, N18 63.9, N19 70.1, N20 64.7, N21 76.0, N22 74.7, END 12.5.

Open points: The hook picture 012
("a commander charging", N02) was made before the cast figure `{ZK}` existed; when 076–078 are made, see that Zafar Khan looks like the same man.

## Next turn, in order

1. If the workspace was wiped: restore (below). Narration: three zips; unzip in the order N01-N08, N09-N16, N17-N22 (the last one carries the second take of N11 and must overwrite). Pictures: the B zips (B01–B10), then R01. Before `bash tools/restore.sh` there must be at least one picture, or it stops. The clips already rendered are needed only for the join: leave them on Drive until then (N01, N11 and N13 are the `_v2` files).
2. Pictures 098–107 (`python3 tools/next.py 10`; save to `out/raw/NNN.jpg`; `bash tools/restore.sh`; `$PY tools/batch.py 11 98 107`; upload the zip to `images`). **Look at the sheet before anything else.** The sheet has two red lines on every picture: what lies above the upper or below the lower one is hidden by the film's bars. A subject likely to be refused by the image tool (captives, fighting in a street) is reworded before the first try, since a refused call counts against the ten.
3. **The film reads `out/img`, not `out/raw`.** After any change to a raw file (`$PY tools/trim.py NNN` for a paper margin on a painted plate, a crop by hand) run `$PY tools/batch.py …` again: it rebuilds the film copies of its batch and the zip. Cropping a margin moves heads up: check them on the snapshot.
4. A head above the upper red line: add the shot name to `SHIFT` in `film/gen.mjs` (pixels down; 40–80). Then `node film/gen.mjs <clip>` and a snapshot of that line before rendering (in `film/<clip>/`: `hyperframes snapshot --at t1,t2 --no-end -o /tmp/stills/x`; line times are `0.4 + a0` from `narration/align.json`, or `2.55 + a0` in a clip that opens a chapter).
5. `node film/gen.mjs N18 N19 N20`; snapshot, then render N18 (096–100), N19 (101–103) and N20 (104–106) through a background process; **look at frames before uploading, and upload in a later step** (`$PY tools/frames.py out/renders/N18.mp4 <sheet.jpg> t1 t2 …`); upload to `clips_work` as `EP25_<id>.mp4`; a file over 100 MB is split first with `ffmpeg -c copy` at a picture cut (`EP25_N21a.mp4`, `EP25_N21b.mp4`). Do not run `film/gen.mjs` on a clip while it renders. These three clips show maps not yet seen in a clip (`foothills`, `raids`, `south`): look at those frames. N21 needs 107 (in this batch); N22 needs 108–111 (the turn after).
6. A line that holds one picture for more than about 15 s can be given earlier pictures with `reuse: [names…]` and `cuts: [sentence numbers]` in its `fx` (done for N12 line 2); then `node script/build.mjs` (the spoken text does not change). Done in the eleventh turn for N16 line 7 (the trench camp, 017, under Barani's sentence instead of the messenger at the tent). Line still to look at: N22 line 5.
7. Alauddin: 067, 070, 081 and 084 agree (dark turban with a red jewel, black beard, crimson robe); 089 agrees with them (seen in N17 next to 067); compare 103 with 067. Zafar Khan: 012, 069 and 077 agree.
8. If a call is spare: 046 again (the riders leaving the ruined city wear turbans and read as townspeople, not Mongols); N08 would then be rendered again.
9. One more turn of ten pictures (098–107) and a short one (108–111), then `tools/gain.txt` (every clip measures about −16.5 LUFS; N01 −17.3, N02 −17.8; target −14), the join, the relay upload and `PUBLISH.md`. The end card's captions assume `END.mp3` speaks the series' usual five sentences; nobody has listened to it.

## Script conventions of this episode

- Lines are written with `L(say, tag, digits, fx)` from `script/d.mjs`. `digits` maps number words to digits for the caption and fails loudly
  if a key is not in the spoken text. `node script/build.mjs` writes `narration/text/Nxx.txt`, `script/lines.json`, `script/clips.json`, `SCRIPT_TA.md`.
- Tags: **F** பதிவான உண்மை · **K** பழைய நூல் சொல்வது · **E** இன்றைய ஆய்வாளர் பார்வை · **S** பிற்கால கதை · **O** கருத்து.
  Every army size from a chronicle is tagged K and is followed by a line saying how far to trust it.
- Three things are set up early and paid off later: the fight over the succession when a khan dies (N08 → N10 → N19), the feigned retreat
  (N10 → N14), and the Mongol settlers in Delhi (N11 → N20).
- Violence: the fall of Lahore, the captives after Amroha and the 1311 killing are told in one or two sentences each and will not be pictured.

## Drive

| What | Id |
| --- | --- |
| Series folder | `1WqhshH9XcvNUna4lzyS692eidgWQfeS1` |
| `EP25_Mongols_India` (episode folder) | `1qJ3AcX1Nptf7m2YFU2mvNSnjd7KF8jBX` |
| `images` | `1_eq0F_qJTnb1bYFkWVbVXKkhQTFblt9H` |
| `clips_work` | `1PRwIpWbn-qwq9R8P0wvSuIshoekA7xlA` |
| `EP25_narration_N01-N08.zip` (3,598,883 bytes, md5 `f1b0333eda3aa512a534bd748398dbf1`) | `1jIv15WEjA-XsKmRSDXXr8JZu2iDCgtaI` |
| `EP25_narration_N09-N16.zip` (4,262,812 bytes, md5 `8087f0601cdf709b675d8f612a390976`) | `1Lf-9xO9VefNbR9gONElVpzVtoMOybyfL` |
| `EP25_narration_N17-N22_END_N11v2.zip` (4,238,779 bytes, md5 `365d5e763a47298f2555017be55cd1c6`; N17–N22, END and the second take of N11) | `1B5cj31kf2ss5ag05QiKiMArKWBJ-hlx4` |
| `images/EP25_B01_images_001-010.zip` (2,195,243 bytes) | `12aBdVGxwVSBo9PghEumLR3XtZIiBo3jb` |
| `images/EP25_B02_images_011-020.zip` (2,544,277 bytes) | `1EI7-dLxXq-OyPj62XPIaNgTajXei88Ff` |
| `images/EP25_B03_images_021-030.zip` (2,751,378 bytes) | `1gu0hUaERKIkPt0o0QnrE6_yLfUUs0jc-` |
| `images/EP25_B04_images_031-038.zip` (2,043,771 bytes) | `1HOFagWNsAEp2Lcx3aYNTusUPXRGhCXfe` |
| `images/EP25_B05_images_039-048.zip` (2,072,041 bytes; nine pictures, no 044) | `1UjVS5j5o2g9x3mFVKRZ5Q8wQlZsl3nmO` |
| `images/EP25_B06_images_044_049-057.zip` (2,683,117 bytes; ten pictures: 044 and 049–057) | `1AvyOL5wQOAIU-lcWZxVpuC2xQtHvavEH` |
| `images/EP25_B07_images_058-067.zip` (2,379,509 bytes, md5 `44aace821b2fd9569376719432d0546a`) | `1OpPQw-igSHrRch_2NqVm67DLkQx8N-qG` |
| `images/EP25_B08_images_068-077.zip` (3,058,384 bytes, md5 `78b589d3a62608100117ebbb352f4566`) | `1oIx_p98FOoiMESf6yKAPzggeDt4gto13` |
| `images/EP25_B09_images_078-087.zip` (3,000,175 bytes, md5 `6ad89a4edcab4678a3def43b1cc2f067`) | `1znRCUgh2oOS-avcU2qaJ9GyAnm7z7atJ` |
| `images/EP25_B10_images_088-097.zip` (2,552,410 bytes, md5 `8f3f395fe04d633f370a9fc439b2ed28`) | `1EPpsDWhs0_kZY9AiEpnl12Qwbovn0uPj` |
| `images/EP25_B11_images_098-107.zip` (2,557,260 bytes, md5 `d16c19294498a5eaba9ced734a7b0fbd`) | `1e8cnd2Ect-uZxGTWz894cfymLNtjbu-z` |
| `images/EP25_R01_images_003_020.zip` (771,599 bytes; the two pictures made again) | `1LOkKN4tJRm0-KoaI7pPC9CIqfUNJDUe4` |
| `clips_work/EP25_N02.mp4` (35,331,331 bytes, md5 `282ba200754084a72a1fc45b5e51983c`) | `1jpIMwz1EnG2Omne3mKI4I5tsoioI5G6g` |
| `clips_work/EP25_TITLE.mp4` (12,649,356 bytes, md5 `582746b81788fbe5f3bd5591d0640ded`) | `1-c4YA3IExTZU7xTm2nZWsotKz-LhK0eZ` |
| `clips_work/EP25_N04.mp4` (63,975,911 bytes, md5 `d6704c1833796821ccd609e5d792b08a`) | `1mMxuiYZZWGBA5xcozTFkPJNItdDCXPmK` |
| `clips_work/EP25_N03.mp4` (67,128,055 bytes, md5 `b248fe610ab2fb17c466270232ea0898`) | `1JlicUq2Efra0sPB_MMtWNctxP1SrbXTm` |
| `clips_work/EP25_N01.mp4` (41,621,842 bytes) **superseded, do not use**: the rider's head is cut by the top bar in the leap | `19cwVtgMFDJL6keo5I9EtlyqLfVuofXcR` |
| `clips_work/EP25_N01_v2.mp4` (41,353,541 bytes, md5 `97ca91c7b0f01b9b52a2d05f6364cc66`) **the N01 to use** | `1JTdTejomY-u1ytAPt_bthL6nhUJdWuD6` |
| `clips_work/EP25_N05.mp4` (85,589,606 bytes, md5 `e942f5f5441b11c19df6ddeefef630ca`) | `13P0oJW25DC1diag5Li3Rubmz4TgmfkR9` |
| `clips_work/EP25_N06.mp4` (49,140,466 bytes, md5 `7bb61e4d8d50bb00301ad9a88b884fb6`) | `117-gG9BCzPQ4fjGrAvnq5JLkjRDAbcdX` |
| `clips_work/EP25_END.mp4` (10,013,170 bytes, md5 `8ade7c39cbd2f5b8c7c0e597c59a1644`) | `1Rh_aKFAzDBzYNoPif6h7619ng3N1gKLI` |
| `clips_work/EP25_N07.mp4` (53,224,661 bytes, md5 `6d5c6c8d2f28eb2f3fb19c63ff0c8919`) | `1cjDZJEYCITm_7E9VGQ_2jL2mflmd3ViC` |
| `clips_work/EP25_N08.mp4` (60,834,036 bytes, md5 `5a7c8b68e9387f93e0f3877ab45ff03f`) | `1D53opiv3WdJyuf9sQTjjX_knVXoZhM5h` |
| `clips_work/EP25_N09.mp4` (58,530,793 bytes, md5 `e4e1876b363c5d8f15bdbdaf6699ca3e`) | `1d8M7fgsdM4mtgSGZiGmHcXTpGJ2F550X` |
| `clips_work/EP25_N10.mp4` (67,858,144 bytes, md5 `ee1e89ade9e14aa41798b1c96585c193`) | `1wpQLbWr3OquNizNfC8DQb0FNfsqPgzF-` |
| `clips_work/EP25_N11.mp4` (74,772,355 bytes) **superseded, do not use**: it shows 063 and 065 as they came back, before the hand crops | `1WfQb6cWNSPUKH27ORDR9azD81nN6p77a` |
| `clips_work/EP25_N11_v2.mp4` (71,162,496 bytes, md5 `45f93337266eceb668d52998bfa7f0f8`) **the N11 to use** | `1ApjsXfe5DBXr8juoODCZsp9KrJp7x3Ft` |
| `clips_work/EP25_N12.mp4` (45,717,590 bytes, md5 `6a9cfb0f66cd70590bef7756b1c91e80`) | `1b4NGvvWrYPi4PyiISlLAyYDWge4X3NK9` |
| `clips_work/EP25_N13.mp4` (93,703,399 bytes) **superseded, do not use**: it shows 073 and 074 with their paper margins | `19ILUOsJPUhuqR1xHchlMFj9YzkGlhiKe` |
| `clips_work/EP25_N13_v2.mp4` (87,067,987 bytes, md5 `2b29d97782f10c125559853137e59f81`) **the N13 to use** | `1Ok9Re9Vhu5idG_7FnetzoBcySWABehqy` |
| `clips_work/EP25_N14.mp4` (80,020,944 bytes, md5 `982609c02bafddde9cafd6a9433fe11f`) | `1lmSvX8CMuW3eCFNwIiYY1SYpZ3V3HC0x` |
| `clips_work/EP25_N15.mp4` (45,252,274 bytes, md5 `ff059b27c10fc091fd2a8d1886cb7f53`) | `1su75gYCloYhCfV-lxA5Y9ZhEmDGg_jlf` |
| `clips_work/EP25_N16.mp4` (53,058,711 bytes, md5 `40b997d19a7f16c0bec36d8070df4cfa`) | `1UYYawY3tEBsMVatjgJrGN3JkOXJ62lH2` |
| `clips_work/EP25_N17.mp4` (88,032,051 bytes, md5 `c2dedf1119ea4a39d720f665eac58f14`) | `1_fuekguNYQoc0g8rz1JtLLv75w2BB2SD` |
| `clips_work/EP25_N18.mp4` (51,801,885 bytes, md5 `c7d5489f0c26ede701dce38a4bbf900c`) | `1IXX0sdG2YGVMgSK6eYqf6wuYw09gJDeK` |
| `clips_work/EP25_N20.mp4` (56,121,556 bytes, md5 `06f3f0241ce90099eab3121dda7389ec`) | `1TMu6rgAcaDMyhC2hwX5S3wICa0ltka2g` |

## Restore after a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. As a background process: `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1; echo SETUP-END $? >> /tmp/setup.log`
   (2–3 minutes; expect `SETUP-END 0`; then `. /tmp/hfenv.sh` in every shell).
3. Download the narration zip(s) above from Drive (they land in `<repo>/google_drive/`), unzip into `narration/`.
   `narration/align.json` is tracked, so `gen.mjs` needs the audio only for rendering.
4. Pictures, once there are any: download the batch zips from `images`, then `bash tools/restore.sh`.
