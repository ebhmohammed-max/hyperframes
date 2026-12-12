# System Architecture — Atlas Understory Studio

Pipeline (one film = one state file, one folder per stage):

```
research ─▶ script ─▶ planner ─▶ assets ─▶ animation ─▶ audio ─▶ render ─▶ qc ─▶ drive_upload ─▶ report
   │          │         │          │          │           │        │        │          │
Fact Ledger  Hook lab  Scene Cards asset     component   VO/mus   segments PQI gate   ≤100MB parts
Open Loops   Retention Shot Map    manifest  compiler    align    concat    or Mars   + md5 verify
Sources      Anti-slop Template    Licence   timeline    stems    encode    Loop      + relay
             ledger    Ledger      log                  mixer
```

- **Orchestrator** (`modules/orchestrator.py`): fixed stage order, stage gates, retries,
  content-hash idempotency, atomic state writes, structured JSONL logs.
- **State** (`state/…/production_state.json`): per-stage `pending/running/passed/failed/blocked`,
  input hash, outputs, checksums, timestamps. Crash → rerun skips passed stages.
- **Animation** (`animator/`): Node scene compiler that emits static HyperFrames projects
  (index.html + compositions/*.html, paused GSAP timelines registered in `window.__timelines`).
  Component library versioned under `animator/components/`.
- **Audio**: TTS per sentence with direction → forced alignment (word timestamps) → stems
  (VO / music / SFX / ambience) → mix to −14 LUFS, true peak ≤ −1 dBTP.
- **Render**: chapter-sized segments (60–180 s), hash-cached, lossless concat, H.264 High
  ~15 Mbps + AAC 320k + faststart, ffprobe-verified.
- **QC**: automated gates (integrity, loudness, black/freeze, motion energy, cadence, OCR,
  narration sync, cartographic, compliance) + human-style frame review + PQI scorecard.
- **Drive**: parts ≤100 MB (connector hard cap, tested) with md5 verification; large masters
  via Supabase relay into a resumable session (Phase 6 build); dedupe by name+parent+checksum.

## Config
- `config/channel.config.json` — everything channel-specific (spec, voice, palette, motion,
  loudness, legal). Modules read config; no hard-coded channel values.
- `config/project.config.template.json` — per-film: code, topic, duration tier, word budget.

## Recovery
Every stage is idempotent; `python3 modules/orchestrator.py <film>` resumes from the last
non-passed stage. Intermediates are kept until Drive verification passes, then cleaned.
