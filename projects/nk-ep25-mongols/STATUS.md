# EP25 மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை? — status

Topic given by the user on 2 Dec 2026 in their own words ("Why did the Mongols fail to conquer India? Genghis Khan, Alauddin Khalji, Lahore"),
length about 20–30 minutes. Code pattern: the EP24 long-film code (widescreen bars, chapter cards, one script file per chapter, maps drawn in
code). The project was made by copying the tracked files of `projects/nk-ep24-kumarikandam`. Read `OUTLINE.md` first.

## Where it stands (2 Dec 2026, after the second working turn)

| Step | State |
| --- | --- |
| Research | 26 web searches and two articles read in full. `FACT_SHEET.md`: every claim with a source and a status, "Second pass" and "Third pass" tables, and "To check before publishing". No chronicle and no scholarly book was read directly |
| Script | **Written in full: 22 clips (N01–N22), 144 lines, 21,961 characters, about 23.6 minutes.** `SCRIPT_TA.md` is the readable copy. **N01–N16 are frozen** (narration recorded). N17–N22 may still change until they are recorded |
| Narration (voice-02) | **N01–N16 done and aligned: 16 min 22 s** (105 lines; one flagged, N06 line 6, the single word "லாகூர்"). **N11 is to be recorded again** with Balban "past seventy" instead of "about eighty" (see `FACT_SHEET.md`, section 3). N17–N22 and `END.mp3` not made. Nobody has listened to the clips |
| Shot list | `shots/expand.py` rewritten for this film (looks G, D, L, P, X, O; cast tokens `{GK}`, `{JD}` …). `shots/shots.txt` covers **N01–N08: 50 pictures**. N09–N22 not written |
| Pictures | **10 of 50 made (001–010, batch B01, on Drive).** **003 must be made again** (`shots/redo.txt`): the rider who leaps came out dressed as a Mongol; the prompt is corrected. Next: 011–020 |
| Maps | Not started. `film/maps/maps.mjs` still holds EP24's ten maps; `film/maps/ocean.json` is EP24 data. Eight maps are listed in `OUTLINE.md`. The script has no `map:` fields yet |
| Film code | Hook sound cues, chapter card backgrounds (chapters 1 and 2 only) and per-picture framing tables in `film/gen.mjs` now belong to this film. `node film/gen.mjs N01` runs (42.2 s, 7 shots) and `tools/stills.py N01` gives correct stills. **Still EP24 content:** `film/title.mjs`, `film/end.mjs` (timings of EP24's `END.mp3`), `tools/join.sh` clip order, `tools/gain.txt` |
| Render, join, Drive film | Nothing yet |

Narration lengths (s): N01 41.2, N02 45.7, N03 59.8, N04 54.4, N05 77.6, N06 52.3, N07 63.6, N08 55.0, N09 60.0, N10 76.1, N11 74.8,
N12 68.8, N13 66.5, N14 74.1, N15 57.2, N16 55.0.

Seen on the first still sheet: the big word of a `flash` line sits across the face in picture 005 (N01 line 5). Decide at the first render
whether to frame that picture lower or move the word.

## Next turn, in order

1. If the workspace was wiped: restore (below).
2. Record N17–N22 and N11 again (change "கிட்டத்தட்ட எண்பது வயசு" in `script/ch03.mjs` to "எழுபதை தாண்டின வயசு" first, rebuild), then `END.mp3` if the limit
   of eight clips allows; align all clips; zip as `EP25_narration_N17-N22.zip` (with the new N11 inside); upload.
   Before recording, check the three from-memory items in N19, N20 and N22 ("To check before publishing", item 6).
3. Pictures 011–020 (`$PY tools/next.py 10` prints the prompts; save to `out/raw/NNN.jpg`; `$PY tools/batch.py 2 11 20`; upload the zip to `images`).
   Make 003 again in a later redo batch (`EP25_R01_images_…`).
4. Maps: rebuild the land data for Central Asia and north India with `film/maps/build_geo.mjs` (`world-atlas` from npm; rivers from Natural
   Earth on GitHub: Indus, Beas, Ravi, Yamuna, Ganga, Amu Darya), then write the eight map kinds in `film/maps/maps.mjs` and add `map:` fields to the script.
5. Shot rows for N09–N16; `film/title.mjs`, `film/end.mjs`, `tools/join.sh`; first render of N01 and N02.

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
| `images/EP25_B01_images_001-010.zip` (2,195,243 bytes) | `12aBdVGxwVSBo9PghEumLR3XtZIiBo3jb` |

## Restore after a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. As a background process: `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1; echo SETUP-END $? >> /tmp/setup.log`
   (2–3 minutes; expect `SETUP-END 0`; then `. /tmp/hfenv.sh` in every shell).
3. Download the narration zip(s) above from Drive (they land in `<repo>/google_drive/`), unzip into `narration/`.
   `narration/align.json` is tracked, so `gen.mjs` needs the audio only for rendering.
4. Pictures, once there are any: download the batch zips from `images`, then `bash tools/restore.sh`.
