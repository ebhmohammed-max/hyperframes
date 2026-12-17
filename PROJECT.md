# PROJECT — Atlas Understory Ep.01 "The Fleet That Fed Rome"

Status dashboard · FRAME & STORY · Updated 2026-12-16 (late production)

## Phase status
| Phase | Status | Notes |
|---|---|---|
| A · receive topic | ✅ done | topic `t_rome_grain`, duration `d15` (user) |
| 1 · workspace | ✅ done | STATE/BRIEF/PROJECT/RESEARCH_PLAN |
| 2 · research | ✅ done | FACT_SHEET.md — 16 sources, tags A–G |
| 3 · script | ✅ done | gate PASSED: **91.7** (SCORECARD.md) |
| 4 · storyboard/visuals | 🔄 19/21 stills | V01–V20 generated (V01–V10 verified; V11–V20 eyeball pending); V21=V03 reuse; **V22 blocked on img cap** |
| 5 · narration/music | ✅ done | all chunks voice-01; narration_final **908.64 s = 15:08**; bed −26 LUFS mixed (verified) |
| 6 · composition/render | 🔄 composition done, render pending | timing.json final · index.html final · lint 0 err · **check PASSED** · render waits on V22 |
| 7 · QC/delivery | ⬜ | qc.sh + loudnorm −14 → SRT/VTT final → scorecard → Drive/relay + md5 |

## Gates
| Gate | Status | Evidence |
|---|---|---|
| Research complete (FACT_SHEET, load-bearing claims fetched) | ✅ | FACT_SHEET.md §1–16, tags A–G |
| Script ≥90 | ✅ | SCORECARD.md — 91.7 (hook 92/structure 91/accuracy 93/clarity 91/fit 94/delivery 89) |
| Visual pass ≥90 | ⬜ | needs V11–V20 eyeball pass + V22 |
| Audio pass ≥90 | ⬜ | artifacts done (15:08, bed verified) — QC numbers after final mix |
| Final scorecard ≥90 (each dim ≥80) | ⬜ | after render + QC |
| Delivery verified (md5 read-back) | ⬜ | >100 MB expected (~590 MB) → Supabase relay au001 |

## Next actions (updated 2026-12-16)
1. ✅ Research → FACT_SHEET · ✅ Script 91.7 · ✅ narration_complete · ✅ timing/captions/bed/index/lint/check
2. ⛔ **Blocked on image cap (resets with user's next message):** generate `V22_empty_quay.jpg`
3. Then: `build_index.py` (syncs V22) → lint → check → **full render as background process** → `production/qc.sh` + loudnorm to −14 LUFS → re-QC → scorecard evidence pass → deliver (Drive md5 or Supabase relay) → report

## Gate status detail
- Script gate **PASS (91.7)**; pipeline smoke PASS (60 s, h264+aac 1080p30, qc.sh validated)
- **d15 ACHIEVED**: narration_final 908.64 s ≥ 900 s (gaps: title 35, ch2→3 40, ch4→5 55, pre-outro 25, outro 45)
- Composition contract held: .clip data-start/duration, GSAP CDN, `window.__timelines["main"]`, opacity-only clip tweens
- Bug fixes this session: GSAP keyframes were strings (shake) → objects; overlays clamped to scene end (text_occluded); captions atempo-scaled; audio tag dur=0 → set by sync_timing
- Perf note (measured): capture ≈ **8.5–9.3 fps** software → full 908 s render ≈ **50–55 min** (better than earlier 2–2.5 h estimate); bedtest render 12 s in 42.4 s
