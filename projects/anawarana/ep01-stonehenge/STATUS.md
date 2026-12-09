# EP01 — ස්ටෝන්හෙන්ජ්: ඇවිදින ගල්

STATUS — this file is overwritten every turn. Previous turns: see git log for this file.

## Turn 2 — fact pass, script freeze, narration recorded

Done this turn (2026-12-08):
1. **Digit-key system** — `script/d.mjs` builds SAY→CAP maps so the voice reads number
   words in Sinhala (සිංහල අකුරින්) while on-screen captions show digits
   (numbers are rendered as-is in captions). Three caption fixes found by comparing
   say/cap output: 2014–2016 date connector, කි.මී. 700 grammar, and a 50-vs-51 sarsen
   count error corrected against source (50 of 52 sarsens = West Woods chemistry).
2. **Script written** — 9 clips (N01–N09), 51 lines, 5,994 spoken chars.
   `node script/build.mjs` passes clean: writes narration/text/*.txt, lines.json, clips.json.
   Estimated 7.7 min of speech at 13 chars/s.
3. **Fact-sheet pass two** — every number in the script re-checked against FACT_SHEET.md.
   Added checked rows: #23 bluestone counts (~80 → 43; NatGeo 2021), #24 Atkinson 1958
   guidebook (the-past.com), #25 bluestone weight range 2–4 t with caveat (sources vary 1–4 t).
   The script's numbers now all map to checked rows. 25 checked / 5 unchecked.
4. **Narration recorded** — all 9 clips via TTS voice **voice-00** (male Sinhala, auditioned
   pass '00'), `narration/N01.mp3` … `N09.mp3`. Measured durations:
   N01 40.2s, N02 39.2s, N03 49.8s, N04 63.1s, N05 52.6s, N06 65.3s, N07 56.6s,
   N08 68.4s, N09 48.4s — **total 483.5 s = 8.06 min**.
   With title (9s), 7 chapter-card leads (≈33s), 9 tails (≈13s), end (11s):
   ≈ **8 min 50 s** final runtime — inside the 8–12 min brief.

### Facts that are NOT in the film (kept honest)
- Glacial erratic paths on Salisbury Plain: absence-of-evidence argument, tagged F, not overclaimed.
- The 110 m Waun Mawn ↔ Stone 62 hole match: tagged F, with Darvill (2022) and
  Brian John (2024, The Holocene) criticisms stated on screen (tag C).
- All three suspects' verdicts come from evidence, not preference (film's stated rule).

### Files written this turn
- script/d.mjs, script/script.mjs, script/ch00.mjs, script/ch01.mjs, script/ch02.mjs,
  script/build.mjs — validated by build.mjs
- script/clips.json, script/lines.json, narration/text/N01..N09.txt — build outputs
- narration/N01..N09.mp3 — voice-00 recordings (git-ignored, see .gitignore)

## Next steps (turn 3)
1. **Syllable alignment** — port reference `align.py` to Sinhala (Sinhala block U+0D80–U+0DFF,
   virama U+0DCA, vowel signs; reference counts Tamil block U+0B80–U+0BFF). Outputs align/*.txt
   per-line boundaries + gain.txt for normalized loudness.
2. **Shots & pictures** — shots.txt (append-only) per clip → expand.py → prompts.json →
   generated stills, reviewed on stills.py before any video.
3. **Plates** — code-drawn evidence plates (plate stills first, checked before render).
4. **Render & QC** — render.sh, frame-sheet check, lint_empty, publish files.
