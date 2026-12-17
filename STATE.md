# STATE — FRAME & STORY

Updated: 2026-12-17 (**Ep.01 v2 DELIVERED** — master QC-passed, uploaded to Drive with md5 read-back 22/22)

## v2 DELIVERY (2026-12-17)
- **Master `production/v2/out/ep01_v2.mp4`**: 909.02 s (15:09) · h264 1080p30 CRF16 + aac 48k · −14.4 LUFS / −1.5 dBTP · md5 `4203cffb46604f9143d9586c2d9ec18b` — qc.sh all gates PASS (report: `out/qc_report.txt`)
- 9 clips N01–N09 (semantic plate matching; sheets eyeballed 9/9 PASS) → `tools/join.sh`
- Drive: folder `EP01_v2_MASTER_parts` (17 × ≤95 MB parts, read-back md5 17/17) + narration.srt/vtt + QC report + DELIVERY_README (all md5-verified) in channel folder `1bO9gJ0b1R4fhd5K4g24l13osiammT1A-`; reassembly `cat parts/*` verified locally
- Deviation: Supabase relay skipped (connector has no storage tool) — split-to-Drive used instead; integrity equivalent
- Scorecard: `SCORECARD_v2.md` (98/110 + executed QC section)
- YouTube package complete: thumbnail `production/v2/thumbnail_au01.jpg` (1280x720, Drive md5 11a0ffb9...) + metadata draft `production/v2/YOUTUBE_METADATA_DRAFT.md` (Drive) + Bible Stage-0 package in SCRIPT_v2.md (commit 37b63b9)


## Readiness
- [x] Repository fully assessed — `AGENT_READINESS.md`, `_onboarding/CAPABILITY_REPORT.md` (§1–11)
- [x] Toolchain installed & tested (hyperframes 0.10.46, ffmpeg n9.0.2, ffprobe 4.0.2, Chromium 158) — rebuild recipe in CAPABILITY_REPORT §2
- [x] Engine verified end-to-end: lint/check/timeline/render/snapshot/audio (aac 48 kHz)
- [x] Delivery verified: Drive upload + **md5 read-back**; Supabase relay `ecwlydlmrplgoedfbnlu` (3/3 edge functions ACTIVE)
- [x] Connectors: 9/9 credential-validated
- [x] **Channel:** Atlas Understory (@AtlasUnderstory) — "The world beneath the obvious." · GEOGRAPHY/ENGINEERING/HIDDEN SYSTEMS · history documentaries · English (INFERRED) · conflict resolved: Atlas Understory > "Mythic Archive"
- [x] **Ep.01 topic (user pick): "The Fleet That Fed Rome"** — hidden grain logistics that kept the empire alive
- [x] **Ep.01 duration (user pick): 15+ minutes** — **ACHIEVED: narration_final = 908.64 s = 15:08**
- [ ] Voice cast: `voice-01` auto-assigned (NOT user-picked; re-audition on request)

## Decisions & Defaults
- Delivery: 1920×1080 30 fps H.264+AAC, ≈−14 LUFS / ≤−1 dBTP, SRT+VTT, scorecard ≥90 (each dim ≥80)
- Evidence tags on every claim: VERIFIED/OBSERVED/INFERRED/UNVERIFIED; FACT_SHEET citations (title/author/org/URL/date/accessed/claim)
- >100 MB → Supabase edge-function relay; ≤100 MB → Drive upload; checksum read-back on remote copies
- No publishing/monetization/account actions without explicit permission; no view promises; no fabricated real-person likeness/voice
- Working docs at repo root (untracked); media under `production/`
- Skills installed from repo source (GitHub manifest blocked in sandbox)
- Ambient bed: ffmpeg brown noise (lp 320) + 55/82.41 Hz sines, −26 LUFS (default decision, replaceable)

## Last Completed (2026-12-16, production)
- FACT_SHEET (16 sources, tags A–G) → SCRIPT v1 **91.7 PASS** → VISUAL_PLAN (V01–V22)
- **Narration COMPLETE** (voice-01): chunks n:01–n:11b + B1–B5; `build_audio.py` → `assets/narration_final.mp3` **908.64 s (15:08)** atempo 0.94, gaps 35/40/55/25/45 (=200 s, rebalanced so title card = 37 s not 58 s)
- **Stills V01–V20 generated** (V01–V10 eyeball-verified; V11–V20 need eyeball pass); V21 reuses V03; **V22 pending (image cap)**
- **timing.json FINAL**: 23 scenes audio-synced, tiled monotonic, total 908.46 s (sync_timing.py)
- **captions**: `production/subs/narration.srt|.vtt` — 114 cues, atempo-scaled (last cue 14:31, outro gap uncaptioned)
- **bed.mp3** 909 s @ −26 LUFS; **bed-mix VERIFIED** (12 s test render of silent-VO window → −23…−26 LUFS present = second audio track renders)
- **index.html final**: 2 audio clips (vo+bed), overlays clamped to scene bounds (fixed `text_occluded`), shake keyframes as objects (fixed GSAP TypeError)
- Gates: lint **0 err**/27 warn (nested-structure advisories) · **check PASSED**

## Blocked until next user message (per-turn caps: 10 img / 10 speech)
- images: still **V22_empty_quay** (1 remaining; cap hit at 10 this turn: V11+V12–V16+V17–V20)
- then: generate V22 → build_index → lint/check → **full render bg ≈53 min** (measured 8.5–9.3 fps → 27.3k frames) → qc.sh + loudnorm −14 → scorecard → SRT/VTT final → Drive+md5 (>100 MB → Supabase relay)

## Open Questions
- Preferred voice for narration? (later — `voice-01` stands meanwhile)
- V11–V20 eyeball verification pass still owed (contact sheet)
