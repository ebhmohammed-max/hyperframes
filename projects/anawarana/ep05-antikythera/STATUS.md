# EP05 — ඇන්ටිකිතෙරා: අහස ගණන් කළ යන්ත්‍රය (the Antikythera mechanism)

STATUS — overwritten every turn. Build history: `git log -p -- projects/anawarana/ep05-antikythera/STATUS.md`.

## DELIVERED — 14 Dec 2026

| | |
|---|---|
| Form | the object drawn in code — gears, dials, spirals and a sea section in bronze line on an abyss ground, over 27 AI stills of corroded bronze; one dated or measured fact per chapter, tagged on screen |
| Length | 476.4 s of chapters + title 13 + end 14 = **503.6 s (8:24)** |
| Narration | 9 clips, 68 lines, 5,983 characters, 988 words — `voice-04` (Sinhala); `narration/align.json` 9 entries, 68 lines, 0 flagged |
| Imagery | 27 AI stills (9 generated + 18 derived) in `shared/img/`, ≈3.2 per minute against the playbook's 10–20 — **the imagery pass is the thin part of this episode** |
| Master | `out/final/EP05_Antikythera_FULL_1080p.mp4` — 270,677,509 B (258 MB), 503.555 s (8:24), h264 1920×1080 30 fps + AAC 192k, **−14.2 LUFS, true peak −2.3 dBFS**, md5 `d5e4ae2d0726074d9801cc8a268b707a` |
| Drive | folder `1Yk_Ln1n5hkcJ1Ph1DiXoqzx1BGPx-AQ1` (series root) → `EP05_Antikythera_FULL_1080p.mp4` — see `PUBLISH.md` §1 for the file id and the md5 read back |
| QC | decode clean · −14.2 LUFS / TP −2.3 dBFS · LRA 3.7 LU · blackdetect: only END's own fade (503.09–503.52 s) · silencedetect −45 dB/1.2 s: none |

### What is finished

- `FACT_SHEET.md` — [S1]–[S14], every spoken number with its row and URL, plus a "deliberately not
  said" list (the mechanism's exact date, its maker, and the 2025 jamming result kept conditional).
- `script/script.mjs` (9 clips, 68 lines) + `script/lines.json` (the single source for speech, captions
  and tags) + `narration/text/N01–N09.txt`.
- `film/base.mjs` (design system: abyss `#0a0d12`, bronze `#d1a45a`, verdigris `#6fbdb0`,
  copper `#cf7a52`, ice `#9fc6e8`), `film/glyphs.mjs` (ship, amphora, diver, statue, lump, tablet,
  case, crank, boat), `film/machine.mjs` (the instrument: `gear`, `frontDial`, `backDial`,
  `calendarRing`, `starField`, `seaSection`, `L2`).
- 9 scene modules + `title.mjs` + `end.mjs`; all 11 lint clean (0 errors).
- `film/imgbed.mjs` wired into every chapter with a per-clip `dim` (0.30–0.47, set from each still's
  measured mean luminance) under the caption veil.
- `tools/imgnorm.py` (1376×768 → 1920×1080, Lanczos + unsharp), `tools/imgderive.py` (two details
  per still — the answer to the 10-images-per-turn cap), `tools/mksfx.py` (the score and 7 sfx).

### To finish (the imagery pass)

1. More stills — 10 generations per turn (hard cap), then `python3 tools/imgnorm.py` and
   `python3 tools/imgderive.py --all`; target ≈80–100 stills for 8:24. Every chapter whose stills
   change must be re-rendered (≈5 min each) and the film re-joined.
2. `bash tools/join.sh` (gain is already right at 2.3 dB: the master measures −14.2 LUFS), then
   `bash tools/qc.sh`.
3. Re-deliver through the relay if the master changes, and supersede the old Drive file.

### Rebuild after a reset

```sh
bash tools/bootstrap.sh                       # /tmp toolchain, ends BOOTSTRAP-DONE
cd projects/anawarana/ep05-antikythera && . /tmp/hfenv.sh
python3 script/align.py                       # needs the 9 mp3s
FRESH=1 node film/gen.mjs N01 N02 N03 N04 N05 N06 N07 N08 N09 TITLE END
hyperframes lint film/<ID>/index.html         # 0 errors on every clip
bash tools/render.sh all && bash tools/join.sh && bash tools/qc.sh
```

`narration/*.mp3` are in the repository; the stills are in `shared/img/` (the rendered
`film/*/assets/` copies are gitignored). If either is missing, regenerate before rendering:
`generate_speech` with `voice-04` per clip, `generate_image` per still (10 per turn).

### Numbers audited on screen

| line | spoken | on screen |
|---|---|---|
| N04 | 360° / 365 days | dial ring 360°, Egyptian ring 365, note "අවුරුදු 4කට වරක් වළල්ල දවසකින් ඉදිරියට" |
| N05 | 235 months / 223 months | Metonic 235, Saros 223, eclipse legend S/H/h |
| N06 | 1 part in 200 | `200 න් 1` (Carman & Evans 2010) |
| N07 | 462 / 442 years | two stat cards, Venus and Saturn highlighted in copper |
| N08 | 354 or 355 holes | counter runs 0 → 354, then "හෝ 355" |
| N09 | ≈1,500 years | timeline 212 BC → 1364 with a hatched gap labelled "අවුරුදු 1,500" |
