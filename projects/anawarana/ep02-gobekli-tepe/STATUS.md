# EP02 — ගොබක්ලි තේපේ · STATUS

**Series:** අනාවරණය (@anawarana_doc) · Sinhala documentary · male narration
**Target:** 15+ min · 1080p30 · −14 LUFS
**Form:** two readings of one site, put to the same three questions — a case board the viewer reads himself.

## Turn log

| # | What happened | Result |
| --- | --- | --- |
| 1 | Research (Wikipedia, UNESCO, Archaeology Mag, BBC, DAI summaries) → `FACT_SHEET.md`; structure → `OUTLINE.md` | 9 sources, all facts sourced |
| 2 | EP02 workspace created; EP01 tools/film lib/script helpers copied across; `shared/` assets copied | `ep02-gobekli-tepe/` ready |
| 3 | Script written: 14 clips (N01–N14), 13 chapters, `script/d.mjs` AUTO table for Göbekli Tepe's numbers | `node script/build.mjs` clean, 126 lines |
| 4 | Voice registered (`voice-01`, si-LK masculine narration) | selected by user |
| 5 | Narration recorded N01–N10 | 9:24 of voice, 10 clips |
| 6 | ffmpeg restored at `/tmp/hfbin/ffmpeg` (imageio-ffmpeg via pip; `/tmp` is wiped between turns) | durations verified |

## Open

- N11–N14 narration pending (per-turn 10-clip cap).
- Script is ~13.5 min of voice; needs ~1.5 min more to clear 15+ — add two chapters (daily life / the craft) and expand the verdict.
- `film/reg.mjs` (case-board graphics), `film/fx.mjs`, `film/title.mjs`, `film/end.mjs` not yet written — these carry the EP02 look (not a clone of EP01).
- Loudness, plates QC, decode QC, Drive delivery all pending.
