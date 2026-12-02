# EP25 மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை? — status

Topic given by the user on 2 Dec 2026 in their own words ("Why did the Mongols fail to conquer India? Genghis Khan, Alauddin Khalji, Lahore"),
length about 20–30 minutes. Code pattern: the EP24 long-film code (widescreen bars, chapter cards, one script file per chapter, maps drawn in
code). The project was made by copying the tracked files of `projects/nk-ep24-kumarikandam`. Read `OUTLINE.md` first.

## Where it stands (2 Dec 2026, after the first working turn)

| Step | State |
| --- | --- |
| Research | 24 web searches and two articles read in full. `FACT_SHEET.md`: every claim with a source and a status, a "second pass" table, and "To check before publishing". No chronicle and no scholarly book was read directly |
| Script | **Written in full: 22 clips (N01–N22), 144 lines, 21,917 characters, about 23.6 minutes.** `SCRIPT_TA.md` is the readable copy. **N01–N08 are frozen** (narration recorded). N09–N22 may still change until they are recorded |
| Narration (voice-02) | **N01–N08 done and aligned: 7 min 29 s** (52 lines; one flagged, N06 line 6, the single word "லாகூர்"). N09–N22 and `END.mp3` not made |
| Shot list | Not started. `shots/expand.py` still carries EP24's looks and palette and must be rewritten (see "Picture code" in `OUTLINE.md`) |
| Pictures | None |
| Maps | Not started. `film/maps/maps.mjs` still holds EP24's ten maps; `film/maps/ocean.json` is EP24 data. Eight maps are listed in `OUTLINE.md` |
| Film code | Copied from EP24 with the episode number changed. **Still EP24 content inside:** the hook sound cues in `film/gen.mjs` (near line 62), chapter card backgrounds, `film/title.mjs`, `film/end.mjs` (timings of EP24's `END.mp3`), `tools/join.sh` clip order and `tools/gain.txt` (3.0, EP24's) |
| Render, join, Drive film | Nothing yet |

Narration lengths (s): N01 41.2, N02 45.7, N03 59.8, N04 54.4, N05 77.6, N06 52.3, N07 63.6, N08 55.0.

## Next turn, in order

1. If the workspace was wiped: restore (below).
2. Record N09–N16 (eight clips a turn is the limit), align, zip, upload. Before recording, read "To check before publishing" in `FACT_SHEET.md`.
3. Rewrite `shots/expand.py` for this film (looks, palette, rules) and write `shots/shots.txt` for N01–N08; make the first ten pictures.
4. Maps: rebuild the land data for Central Asia and north India with `film/maps/build_geo.mjs` (`world-atlas` from npm; rivers from Natural
   Earth on GitHub: Indus, Beas, Ravi, Yamuna, Ganga, Amu Darya), then write the eight map kinds in `film/maps/maps.mjs` and add `map:` fields to the script.
5. Remove the EP24 leftovers listed under "Film code"; then `node film/gen.mjs N01`, a still, and the first render.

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

## Restore after a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. As a background process: `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1; echo SETUP-END $? >> /tmp/setup.log`
   (2–3 minutes; expect `SETUP-END 0`; then `. /tmp/hfenv.sh` in every shell).
3. Download the narration zip(s) above from Drive (they land in `<repo>/google_drive/`), unzip into `narration/`.
   `narration/align.json` is tracked, so `gen.mjs` needs the audio only for rendering.
4. Pictures, once there are any: download the batch zips from `images`, then `bash tools/restore.sh`.
