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

**Turn 3 (6 Dec 2026):**
- **Narration N21–N30 recorded** (voice-02) and aligned (80 lines, none flagged), 957.8 s. Recorded so far: N01–N30, 2,818.0 s
  (**47.0 of about 71.8 minutes**). **The text of N01–N30 is frozen** (`script/ch00.mjs`–`ch02.mjs`), with one exception:
  **N25 must be recorded again.** The recording says "as Arrian says" of the pack animals eaten raw; the detail is Strabo's
  (15.2.10). `ch02.mjs` already holds the corrected words ("ஸ்ட்ராபோ எழுதறார்"); `narration/N25.mp3` does not. Record
  `narration/text/N25.txt` again, `$PY script/align.py N25`, `node film/gen.mjs N25`, new narration zip. Do not render N25 before.
- **Pictures 021–030 made and checked** (N09 complete; N10, N11, N12 in part). An eleventh picture was refused (ten a turn).
- **Shot rows 067–087 written (N21–N30)**: 87 rows, pictures 001–030 made, 031–087 to make.
- `FACT_SHEET.md` 5c and 5d read through; three searches (Arrian 3.21, the Sogdian Rock, the Hindu Kush). Two lines of N40 changed.
- **`script/fx_table.mjs` N17–N30 written; every plate seen on a still.** New map views in `film/reg.mjs`: `assyria` (Tyre to
  Gaugamela and Babylon, 331) and `sogdia` (Kabul to the Jaxartes, 329–327). `CARD_BG` in `film/gen.mjs` now holds N18, N22, N25,
  N27, N29.
- **Map labels made to match the narration** (`film/route.mjs`): பெர்சிபோலிஸ், எக்பதானா, சமர்கண்ட், பாரசீக வாசல், கடைசி
  அலெக்சாண்ட்ரியா, சொக்டியானா பாறை. The rendered clips N01–N08 and the title do not show any of these labels; N09 was rendered
  after the change.
- **Renders:** N06, N07, N08 (again, after the route line fix) and N09: frames checked, uploaded.
- **Render processes freeze between turns and wake up in the next one.** Before starting a queue: `ps -eo pid,etime,args | grep
  render`; stop the old queue; never let two queues render the same clip.

**Turn 4 (6 Dec 2026):**
- **Pictures 031–040 made and checked** (N10–N13 complete; 040 is the first of N14).
- **Narration N31–N40 recorded** (voice-02) and aligned (71 lines, none flagged), 944.4 s. Recorded so far: N01–N40, 3,762.4 s
  (**62.7 of about 71.8 minutes**). **The text of N01–N40 is frozen** (`ch00.mjs`–`ch03.mjs`); N25 is still to be recorded again.
- One search before the recording: the "city wall with towers" comparison of Porus's line is Diodorus's, not Arrian's; N34 corrected
  before it was recorded (`FACT_SHEET.md` 5d). Two searches for N41–N46 (5e): the 23,000 settlers (Diodorus 18.7) and the death of
  Sisygambis (Curtius 10.5) hold; one line of N43 changed to match Curtius.
- **Shot rows 088–126 written (N31–N46): the shot list is complete, 126 pictures; 001–040 made, 041–126 to make** (nine more
  turns at ten a turn; see "Next" for a way to shorten this).
- **`script/fx_table.mjs` N31–N40 written, every plate seen on a still** (new map view `punjab`; view `india` moved a little north;
  the Jhelum battle plan; year cards 10, 11, 12 in `CARD_BG`). **N41–N46 written before the recording, from the sentence count of
  the text: not seen on a still yet.** `CARD_BG` holds N41 and N44.
- `film/fx.mjs`: a number card now leaves when a plate starts later in the same line (seen on N10: the card "300" lay on the quote).
  N10 was rendered again for this.
- **`film/end.mjs` rewritten for this film** (the route drawn once more on the title map, then fading; subscribe button). The end
  line is in `narration/text/END.txt`; `narration/end.json` holds **estimated** times (`"estimate": true`) until `END.mp3` exists.
- Map labels made to match the narration: மசாகா, ஆர்னோஸ், மாளவர் கோட்டை, மக்ரான் பாலைவனம்.
- **Renders:** N10 (second render), N11, N12, N13: see the table.
- All `reuse` names and `CARD_BG` names of N01–N46 checked against `shots/shots.txt` by script: none missing.

**Turn 5 (6 Dec 2026, after a wipe of the sandbox; restored from the branch and Drive as described below):**
- **Narration N41–N46, the end line (`END.mp3`) and N25 (again, now naming Strabo) recorded** (voice-02) and aligned. **All 46 clips
  are recorded: 4,297.7 s (71.6 minutes) of narration; every script file is frozen.** `narration/end.json` holds the measured times.
- **Pictures 041–050 made and checked** (N14, N15 complete; 049, 050 of N16).
- **Plates of N41–N46 seen on stills** (`platestill.mjs`, `stills.py`): one fault (the map of the divided empire in N44: the three
  names now sit as labels at Pella, Memphis and Babylon); the number cards of N42 and N45 seen.
- **End card rendered** (14 s). Renders N14, N15: see the table.

**Turn 6 (6 Dec 2026):** pictures 051–059 made and checked (N16, N17, N18 complete); **picture 033 made again** (flat roofs,
no red tiles; the old one is in the B04 zip, the new one in the B06 zip, which `restore.sh` unpacks later, so it wins).
Render queue: N16, N17, N18 and N11 again (for 033): see the table.

**Turn 7 (6 Dec 2026):** `N18.mp4` uploaded (`19i0YotYJBFgWJRDW0MrPgwStaRkC_wxt`). Pictures 060–069 made and checked (N19, N20, N21
complete; 069 of N22). New lint `node tools/lint_empty.mjs [seconds]`: lists card, list and quotation plates that stand empty before
their first item; six plates (N21, N24, N35, N38, N41, N45) opened three to six seconds early and now open later (`regFrom` takes a
fraction of a sentence). Run it after every change of `fx_table.mjs`. Render queue: N19, N20, N21.

**Turn 8 (6 Dec 2026):** `N20.mp4` and `N21.mp4` uploaded. Pictures 070–079 made and checked (N22, N23, N25, N26 complete).
Picture 073 came out with a modern-looking hat (made again in turn 9). Render queue: N22, N23, N25, N26.

**Turn 9 (6 Dec 2026):** picture 073 made again (a flat felt cap now; it is in the B09 zip, which wins over B08) and pictures
080–088 made and checked (N24, N27, N28, N29, N30 complete; 088 of N31). Render queue: N24, N27, N28, N29, N30.
All five rendered and checked on frames. `N24.mp4` uploaded. The upload of `N27.mp4` was refused by the rate limit (the third
upload in 15 minutes: B09 zip 16:35, N24 16:43, N27 16:50 UTC), so N27, N28, N29, N30 are **not on Drive yet**. N28 was rendered a
second time: its line 2 quotation plate stood empty for 2.7 s (`regFrom` 1 → 1.6); N42 line 2 got `regFrom: 0.6` for the same reason.

**Turn 10 (7 Dec 2026):** the workspace had been wiped: N27–N30 (not yet on Drive) were lost and are rendered again. Everything else
restored from the branch and Drive. Pictures 089–098 made and checked (N31–N35 complete; 098 of N36); B10 zip uploaded.
New `tools/pl.py <clips>`: line times in the rendered clip, fx kinds, reuse pictures and a list of frame times for `tools/frames.py`.
Render queue: N27, N28, N29, N30, then N31–N35.
All nine rendered, checked on frames and uploaded, each right after its check (no upload refused: they were 8 to 10 minutes apart).
N33 rendered twice: the note of the first plan read as if Porus had piled up grain; it now names Alexander.
`tools/join.sh` and `tools/chapters.py` left out N02–N06 (they took only clips of chapter 1 onward; in this film the prologue is
chapter 0): both now take every clip. `chapters.py` no longer runs `film/gen.mjs`. Estimated film length: 73 min 51 s.

**Turn 11 (7 Dec 2026):** pictures 099–108 made and checked (N36–N40 complete); B11 zip uploaded. Picture 107 (Ecbatana) shows the
stadium as a round arena of a later kind (left in; remake only if there is a spare picture). Render queue: N36–N40.
All five rendered, checked and uploaded. N36 and N39 rendered twice for a picture each: N36 line 4 showed a Greek coastal town for the
Malli town (now the fortress of line 1); N39 line 2 kept the oracle doorway while the text was at Opis (now it cuts to the platform
after the first sentence: `reuse` with two pictures and `cuts: [1]`).

**Turn 12 (7 Dec 2026):** the workspace had been wiped again; nothing was lost (every clip was on Drive). Restored from the branch and
Drive. Pictures 109–118 made and checked (N41, N42, N43 complete; 117, 118 of N44); B12 zip uploaded. N41, N42, N43 rendered and checked (N42 twice: its first picture, five bound books, stood for a diary of
323 BC; now the papyrus fragments stand for the diary and the books come in with "Arrian and Plutarch"). Written for the join:
`tools/clip_ids.tsv` (clip, Drive name, id; kept by `setid.py`) and `tools/place_clips.sh`. Pictures 119–126 could not be made:
the limit of ten pictures a turn was used by 109–118.

**Turn 13 (7 Dec 2026):** no wipe this time. Pictures 119–126 made and checked (all 126 pictures are done); B13 zip uploaded.
All 45 finished clips downloaded from `clips_work` into `out/renders/`; loudness of the 45 with +3.0 dB and the limiter:
-14.1 LUFS, true peak -2.3 dBFS (gain stays 3.0). N44, N45, N46 rendered and checked (N45 twice: the Memphis card stood on the
picture of Alexandria; line 2 now opens on the Memphis picture of N17). **All 48 clips are in `clips_work`.**
**The film is joined and on Drive:** `EP31_Alexander_FULL_1080p.mp4`, 2,619,056,285 bytes, 4,431.3 s (73 min 51 s), md5
`82ed16250642993ceb99b3bf227f4108`, Drive id `1Ka7jaFwaQYUbeYKRCsa54TEgC49w9bPl` (size and md5 confirmed by Drive `list_files`).
Loudness -14.1 LUFS, true peak -1.9 dBFS; the whole file decodes without an error. It went up through the relay
(`tools/relay/README.md`): 27 pieces in six pushes, ten `execute_query` calls of about 309 MB each, about eight minutes in all; the
relay may start while the later pieces are still being pushed (give each call the newest pushed sha as `base`). The pieces are
removed from the branch again (`git reset` to the commit before them, force push) and the edge function `ep31-relay` is deleted.
`PUBLISH.md` is complete (file, chapter times from the joined film, known flaws). **EP31 is finished.**

## Next

Nothing is left to make. If something is to be changed later: restore as under "After a wipe"; change `script/fx_table.mjs`
(never the recorded text); `node script/build.mjs`, `node tools/lint_empty.mjs 2.5`, `python3 tools/pl.py <clip>` (read each reuse
picture against its line), `node film/gen.mjs <clip>`, `bash tools/render.sh <clip>`; frame check; upload as `<clip>_v2.mp4`;
`python3 tools/setid.py <clip> <id> "" <clip>_v2.mp4`. Then the join again: Drive `download_file` for every id of
`tools/clip_ids.tsv`, `bash tools/place_clips.sh`, `bash tools/join.sh`, `python3 tools/chapters.py`, the relay, `PUBLISH.md`.
Uploads through `upload_file`: eight to ten minutes apart (all 29 uploads of turns 10–13 went through at that spacing).

Left as they are (listed in `PUBLISH.md`, section 4): pictures 047 and 107; the note on the map of N17 line 6; the fast caption of
N04; the source references of the N41–N46 plates, written from memory.

## Clips

| Clip | Length s | State |
| --- | --- | --- |
| TITLE, N01–N09 | 9.0, 86.4, 91.9, 100.4, 84.9, 90.1, 94.3, 91.7, 89.7, 93.4 | **rendered, frames checked, in `clips_work`** |
| N10–N13 | 96.2, 97.1, 101.1, 98.9 | **rendered, frames checked, in `clips_work`** (all 48 clips rendered and on Drive) |
| N14, END | 105.3, 14.0 | **rendered, frames checked, in `clips_work`** (`N14.mp4` `1MwM-9xhcu-wLs8JNJsmasIaxioTF8-el`; `END.mp4` `1IYh4OAk8-PTzwkSfXDj-t0rUO9ClqUey`) |
| N15 | 89.6 | **rendered (second render, card label corrected), frames checked, in `clips_work`** (`N15.mp4` `1QXtKtoAH-goyu5jxSOAPzOhSCPU6uFSr`) |
| N16, N17 | 92.0, 101.5 | **rendered, frames checked, in `clips_work`** (`N16.mp4` `1SyehrQWE_-EH7jKf-glOojwkgUqYX4uq`; `N17.mp4` `1J_lWLskirVQF967SZr_xG4QPPCzm966X`) |
| N18 | 104.0 | **rendered (second render), frames checked, in `clips_work`** (`N18.mp4` `19i0YotYJBFgWJRDW0MrPgwStaRkC_wxt`) |
| N19 | 99.3 | **rendered, frames checked, in `clips_work`** (`N19.mp4` `11IovOv1EJDA5ChW9QX2HLSPXgvEgzmE_`) |
| N20, N21 | 97.3, 97.7 | **rendered, frames checked, in `clips_work`** (`N20.mp4` `12OfULwTEwJNFP5MImBwqa11W_7rdodxy`; `N21.mp4` `1ghMWbybfmleAh3RGIp3NO6tP9ASfrdgI`) |
| N23 | 97.0 | **rendered, frames checked, in `clips_work`** (`N23.mp4` `1tnes04D2Z6UB_-0hEzoxRb0iEge4045O`) |
| N22 | 103.9 | **rendered (second render), frames checked, in `clips_work`** (`N22.mp4` `1DSNfw3OgGSF74Qk4O0ACR8ktfKVqsBvw`) |
| N26 | 94.9 | **rendered, frames checked, in `clips_work`** (`N26.mp4` `1VVdx8LcOAP-cnxTiVsmNfL0MidcmGRz-`) |
| N25 | 97.9 | **rendered (second render), frames checked, in `clips_work`** (`N25.mp4` `15Y3DxzCzw9hOi-7CKRWcm59BOzBdVscH`) |
| N24 | 97.0 | **rendered, frames checked, in `clips_work`** (`N24.mp4` `1CGrOtK2BC3lL0o7Wg4O-cK1vHePvEBrM`) |
| N27 | 102.4 | **rendered, frames checked, in `clips_work`** (`N27.mp4` `1BnYUFlqIRT1y7x1j5crE5FX1Ku0D84Q3`) (rendered again in turn 10) |
| N28 | 93.5 | **rendered, frames checked, in `clips_work`** (`N28.mp4` `17Z8UEvyEWdj1zaPsUTPWtOqCyOXSaIUZ`) (second version, rendered again in turn 10) |
| N29 | 102.3 | **rendered, frames checked, in `clips_work`** (`N29.mp4` `1O7wxYnndQH_EsrzXIkwIUahRhL9nftl-`) (rendered again in turn 10) |
| N30 | 94.9 | **rendered, frames checked, in `clips_work`** (`N30.mp4` `1l7k69GMXrNJvfxsdSKJk-Ig9_35F2CVK`) (rendered again in turn 10) |
| N31 | 88.5 | **rendered, frames checked, in `clips_work`** (`N31.mp4` `1irQ9knmn_UsehLGphQ4cCUAa7bTEfT3I`) |
| N32 | 105.3 | **rendered, frames checked, in `clips_work`** (`N32.mp4` `1IkHoR6dtIhibO0tg4-6E-AWrNWsoOwbi`) |
| N33 | 95.5 | **rendered (second render), frames checked, in `clips_work`** (`N33_v2.mp4` `15tDaRxMto1UapeH92JPbI9ZtOVtuQvQY`; save it as `N33.mp4` for the join; the first `N33.mp4` `1hICnYyxD9L6Y0IeuQheItgcCTs3RPGRn` is superseded) |
| N34 | 95.7 | **rendered, frames checked, in `clips_work`** (`N34.mp4` `1pJuoOgu7rfwa3362k6LcbnaE18FEvo_S`) |
| N35 | 99.5 | **rendered, frames checked, in `clips_work`** (`N35.mp4` `1ScaJix7_C6mP625BdVV7LPtrFF92fcis`) |
| N36 | 101.9 | **rendered (second render), frames checked, in `clips_work`** (`N36_v2.mp4` `17b-mpyww7_8FvM65QevgoOsm6IeBBRIU`; save it as `N36.mp4` for the join; the first `N36.mp4` `1_vxH8MXtITOmW8FOaYl2cvHV8CdN2MPZ` is superseded) |
| N37 | 94.8 | **rendered, frames checked, in `clips_work`** (`N37.mp4` `1zZvvbBl8KZZUqu0ynEP6dEtDM4uCZgZx`) |
| N38 | 104.0 | **rendered, frames checked, in `clips_work`** (`N38.mp4` `1K5U9vG6kuNlNeUVgMGipC6gYTrQEz2-r`) |
| N39 | 90.2 | **rendered (second render), frames checked, in `clips_work`** (`N39_v2.mp4` `1uzhIvXducpmZJaUHtec0G--WBx6AUpns`; save it as `N39.mp4` for the join; the first `N39.mp4` `1tIb59FeDR90nUS5uuS1R9OfkMg4G9M29` is superseded) |
| N40 | 92.9 | **rendered, frames checked, in `clips_work`** (`N40.mp4` `12K45TyQwEGfwHBqNiHewk6HlU2OOxYR8`) |
| N41 | 98.6 | **rendered, frames checked, in `clips_work`** (`N41.mp4` `1U2iHtx0zarG0QX_sgoj2_9Gnrdk01Xyr`) |
| N43 | 92.6 | **rendered, frames checked, in `clips_work`** (`N43.mp4` `15-vYtd_IxW27LPpbAJuXGGtajcsejdCE`) |
| N42 | 91.0 | **rendered, frames checked, in `clips_work`** (`N42.mp4` `1CNmTUBkD59uoB5wag2pkZQTC765Si76_`)(second render: papyrus fragments first, then the books; the first render was not uploaded) |
| N44 | 88.7 | **rendered, frames checked, in `clips_work`** (`N44.mp4` `1XBfuiK-6_4U7hbkZmFneS4gUrpLKWRc_`) |
| N46 | 97.7 | **rendered, frames checked, in `clips_work`** (`N46.mp4` `1ZE-vaRqPUl4h3TCYeKSZlmqOu5cEFKdy`) |
| N45 | 84.2 | **rendered, frames checked, in `clips_work`** (`N45.mp4` `1cpQqXSDEFuhdtA1hLic0R_8YrP868SDw`)(second render: line 2 opens on the Memphis picture; the first render was not uploaded) |

## Drive

- Folder `EP31_Alexander`: `1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o` (https://drive.google.com/drive/folders/1cj4aC4yfeJaYrlKcuT0iJ5BIMo9GfZ9o)
- `clips_work` (rendered clips): `1nCvffCq7aH6z9wGu6ADUVknKrLSAY1l_`
- Narration: `EP31_narration_part1_N01-N10.zip` `1LOEE83fKSnVtff6lDzMsAdISLaKavKC3`; `…part2_N11-N20.zip`
  `1dMQa3bCOveB6Hsu2OrHMosfFzjqM9HTf`; `…part3_N21-N30.zip` `1Bpy_MOa1A-44TDr_RBpdDRsyKfAQgAbI` (its N25 will be superseded);
  `…part4_N31-N40.zip` `1xUdA_A141rukLGSxq4jHUBUutZqsJT_h`;
  `EP31_narration_part5_N41-N46_END_N25.zip` `1DExIkFd4_dQ2-keByuwC0sHTvBwUonYn` (**unzip this one last: it holds the valid N25**)
- Pictures: `EP31_B01_images_001-010.zip` `1UhVw59ftmPJXaQ4eoFg6kyt0QQtXdYYw`; `EP31_B02_images_011-020.zip`
  `1VLapa4JhO9H2hQQk34CV4YahTWMcJ2vF`; `EP31_B03_images_021-030.zip` `1HHmkKmOt0CWkpyu22D2AlBDG1oan1A0a`; `EP31_B04_images_031-040.zip`
  `1IAwtWzHIYziqi2mHOYfA65Gk8wBjjBJc`; `EP31_B05_images_041-050.zip` `1NTwHs6J3wIuAEac3Rfq-_ROxqcO_9emN`;
  `EP31_B06_images_051-059_and_033_again.zip` `1SK22PwOe_PDTxj-IWtcjAqsCt938fHX1`;
  `EP31_B07_images_060-069.zip` `1X162LwFyHDHdNXGdDqeM5DxRb1T6h_f7`; `EP31_B08_images_070-079.zip` `1bpX5mPYJQInfMFhiHUZHRhbtWoERjmQy`;
  `EP31_B09_images_080-088_and_073_again.zip` `1135IcdDqpHC-gEkkLeFlHowdhA7FjCc5`;
  `EP31_B10_images_089-098.zip` `1Mpo9a8ZTDKTNbTJfuAijx31FHfwK_hul`;
  `EP31_B11_images_099-108.zip` `1sNK0exw8LNhgifwuaKBq8M9Oo3tdM66B`;
  `EP31_B12_images_109-118.zip` `14s4ZdtvaF0pidNZFeSsVL7BFTb_ZFwVJ`;
  `EP31_B13_images_119-126.zip` `10523Q1noIyN2TdAmkUGbNFA1c1XPLKLY`
- **`clips_work`, valid, use these in the join** (save `<clip>_v3.mp4` as `<clip>.mp4` in `out/renders/`):
  - `TITLE_v3.mp4` `1aFKnOtR71VAb3XgJx8__cckfKO4sXouV`
  - `N01_v3.mp4` `1wUy4qy2Nin7AS1za3vlfEExRQsbY_E26`
  - `N02.mp4` `1t6iiqQiUAUh5vezGqweMY__ZKCud6hS8`
  - `N03.mp4` `1w3TQ7lcwr0eW8m5eD_kKgr8YxeB-pEue`
  - `N04.mp4` `1MWo-frLESHLZv6XgikuvoW9adOnDip_I`
  - `N05.mp4` `1Ierr9U1NKmVhMcPhUtlE91uy-2g3Sx7g`
  - `N06_v3.mp4` `1hUpI2Gm2mxc37AWAdVMVI2PXAjOGS4vW`
  - `N07_v3.mp4` `1GWowFykqcBAtUrwlw9YA8blqpBBDIyhK`
  - `N08_v3.mp4` `1ZB81ucez3woajDyVhO3lUHB8ywnivzcp`
  - `N09.mp4` `11oB5rZM-A8wT3839xD02rBdIo7kyvHrO`
  - `N10.mp4` `1dFiXqwBIaW4nkvmQcyPkmks1zFriVdLT` (the second render)
  - `N11_v2.mp4` `1fdrROLO1W5wNbbpNYV-j3WCIcz2S_tGD` (with the new picture 033; **the older `N11.mp4` `1Cw2ek-PSNOtGYPm5htI74X8EJEirY-MC` is superseded**)
  - `N12.mp4` `1NrJylaFxvLzDD2ZWQYQ0-3zSbpH-d3F1`
  - `N13.mp4` `1_2jDH3FhLxFKohpUZhkvQJl6vQbqjxzQ`
- `clips_work`, **superseded, do not use** (the route line appears at the half-way moment; they can be deleted by hand):
  `N06.mp4` `1n7jGtW7EmGaFKnK9AlVftH8iMvGne3LH`, `N07.mp4` `1CQukqYVYn1_yiTar9KmXX0grv9V1zHo_`, `N08.mp4`
  `1VW7hpSkhlpw5ICCChprYDXQz8NDXT-sJ`, `TITLE.mp4` `1kajSBHsixg_BvsdPW7A9PAHMbHqxIk5W`

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`; toolchain: `bash projects/nk-ep23-hitler/tools/setup.sh` (about 2 minutes, as a background process).
2. Download the narration zips and the picture zips from Drive (`download_file` with `file_id` only; they land in `google_drive/`). Unzip the mp3 into `narration/` (part 5 last, or `unzip -o` it: its N25 is the valid one). `bash tools/restore.sh` unpacks the picture zips found in `google_drive/` and rebuilds `out/img`.
3. `node script/build.mjs`, `$PY script/align.py <the clips that have an mp3>` (it needs the clip names), `python3 shots/expand.py`.
4. Rendered clips: download from `clips_work` into `out/renders/` under the plain clip name.
