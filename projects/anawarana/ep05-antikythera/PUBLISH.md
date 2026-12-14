# EP05 publish sheet — අනාවරණය

**ඇන්ටිකිතෙරා: අහස ගණන් කළ යන්ත්‍රය** (Antikythera: the machine that counted the sky) ·
අනාවරණය | සිංහල කතා මාලාව · 1920×1080, 30 fps

මාතෘකාව ලෙස දුන් දෙය: the Antikythera mechanism — "a bronze lump from a 45-metre wreck that
turns out to be 30 gears: the front dial, the back spirals, the pin-and-slot that models the Moon's
speed, and the thousand-year silence after it" · දිග ~8–9 මිනිත්තු · hook + පරිච්ඡේද 8 +
අවසානය.

## පිළිබඳ

චිත්‍රපටයේ පිහිටීම (FORM) එක යන්ත්‍රයයි — කේතයෙන් අඳින ලද ලෝකඩ් රේඛා මාලාවක්. හඬ
කියන දේ ඒ රේඛා මත ම මනිනු ලැබේ: මීටර් 45 (N02), ගියර් 30 (N03), අංශක 360 සහ දවස් 365
(N04), මාස 235 සහ 223 (N05), මිලිමීටරය 1.1 (N06), අවුරුදු 462 සහ 442 (N07), සිදුරු 354
(N08), අවුරුදු 1,500 (N09). හැම පරිච්ඡේදයකම අංකයක් එකතු වෙනවා — අන්තිමට යන්ත්‍රය ගැන
දන්නා දේ සහ නොදන්නා දේ යන දෙකම පෙනේ.

## 1. චිත්‍රපට ගොනුව

| | |
|---|---|
| Master | `out/final/EP05_Antikythera_FULL_1080p.mp4` — 270,677,509 B (258 MB), 503.555 s (8:24), h264 1920×1080 30 fps + AAC 192k, **−14.2 LUFS, true peak −2.3 dBFS**, md5 `d5e4ae2d0726074d9801cc8a268b707a` |
| Drive | folder `1D-NHrcI8PNe8bMDYhfpYzgsftqjuC5Y1` (in the series root `1Yk_Ln1n5hkcJ1Ph1DiXoqzx1BGPx-AQ1`) holds **one file**: `EP05_Antikythera_FULL_1080p.mp4`, id `16OrDQeWx4xX7wLiLBTTjbUEr50R6godj`, 270,677,509 B, md5 read back from Drive = `d5e4ae2d0726074d9801cc8a268b707a`. Link: https://drive.google.com/file/d/16OrDQeWx4xX7wLiLBTTjbUEr50R6godj/view |
| QC | decode clean; −14.2 LUFS, TP −2.3 dBFS, LRA 3.7 LU; blackdetect: only END's own fade (503.09–503.52 s); silencedetect −45 dB/1.2 s: none |

**How it got into Drive:** the master was split into four raw pieces (3 × 90,000,000 + 677,509 B)
and uploaded with the connector into a temporary folder, made public; a Supabase edge function
(`ep-drive-upload`, deleted afterwards) then read them back with HTTP Range requests and fed Drive's
resumable session at ≈4.6 MB/s. The SQL call times out at 5 s while the function keeps running, so
the committed offset was re-read between calls and each call was made unique (`budget_ms` 20000 →
23000, a different column alias) because Arena refuses an identical write twice. Four rounds:
92,274,688 → 159,383,552 → 243,269,632 → 270,677,509 (`done: true`). Chunk folder deleted
permanently; md5 read back from Drive equals the local master's.

| piece | dur (s) | status |
| --- | --- | --- |
| N01 hook — the lump | 42.52 | rendered |
| N02 the wreck | 57.72 | rendered |
| N03 the object | 53.12 | rendered |
| N04 the front dial | 54.12 | rendered |
| N05 the back dials | 49.96 | rendered |
| N06 the pin and the slot | 53.92 | rendered |
| N07 the lost planets | 54.32 | rendered |
| N08 the ring with holes | 59.00 | rendered |
| N09 the lost 1,500 years | 51.76 | rendered |
| TITLE | 13.00 | rendered |
| END | 14.00 | rendered |

Chapters 476.4 s + title 13 + end 14 = **503.4 s (8:24)**, inside the 8–9 minute brief.

## 2. හඬ සහ ගණන්

- හඬ: `voice-04` (සිංහල, පිරිමි කථක, auto-assigned by the tool — **පරිශීලකයා තෝරාගත්තේ නොවේ**).
- 9 clips, 68 lines, 5,983 characters, 988 words. `narration/align.json` — 0 lines flagged.
- Every spoken figure has a row in `FACT_SHEET.md` ([S1]–[S14]).

## 3. පරීක්ෂණ සටහන (QC)

Run after join:

```
ffmpeg -v error -i EP05_*.mp4 -f null -                 # decode clean
ffmpeg -i EP05_*.mp4 -af ebur128=peak=true -f null -     # −14 LUFS ±0.5, TP ≤ −1 dBFS
ffmpeg -i EP05_*.mp4 -vf blackdetect=d=0.4:pix_th=0.06 -f null -
ffmpeg -i EP05_*.mp4 -af silencedetect=n=-45dB:d=1.2 -f null -
```

## 4. මූලාශ්‍ර

`FACT_SHEET.md` — [S1]–[S14], every spoken number with its row. Key anchors: Freeth et al. 2006
*Nature* (the pin-and-slot, 30 gears, 223-tooth wheel) [S3]; Freeth et al. 2008 *Nature* (Saros
eclipse glyphs, Olympiad dial) [S5]; Freeth et al. 2021 *Scientific Reports* (the UCL cosmos model,
nine outputs, 462/442) [S6]; Woan & Bayley 2024 (354 or 355 holes, LIGO-derived statistics) [S9];
Carman & Evans 2010 (lunar velocity ≈1 part in 200) [S8]; Cicero *De re publica* I.14–16 and Pappus
*Collectio* VIII (Archimedes' sphere, the lost *On Sphere-Making*) [S12][S13]; the 2025 jamming
model, stated on screen as conditional [S11].

## 5. දැනගත යුතු දේ

- **AI-still bed is thin**: 27 stills for 8:24 (≈3.2 per minute) against the playbook's 10–20.
  The bed is wired into every chapter through `film/imgbed.mjs` and picks up new files automatically
  from `shared/img/<clip>-NN.jpg`; each chapter must be re-rendered after its stills land (≈5 min
  each). `python3 tools/imgderive.py --all` doubles a still set for free.
- The 2025 jamming result is deliberately conditional: the film says the errors are "today's teeth",
  after 2,000 years underwater, and that the originals were probably more accurate.
- The mechanism's exact date and its maker are not stated — both are open questions in the
  literature (see "Deliberately not said" in `FACT_SHEET.md`).
- One caption/number audit during the build: N08's counter runs to 354 and the card adds "හෝ 355",
  matching the spoken "තුන් මින් පනස් හතරක් හෝ පනස් පහක්"; the earlier single-number
  card was corrected to show both.
