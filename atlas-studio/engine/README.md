# Atlas Studio engine v1

Channel-independent production engine (SCENEWRIGHT Laws applied: plates + code,
live text, profile-driven, deterministic timeline, read-only reference).

## Files

| File | What it does |
| --- | --- |
| `lib.mjs` | Composition primitives: `scene()` (`<template>` + paused GSAP timeline), `index()` (root + hosts + audio), `writeProject()`, seeded `rng`, `syl`/`chunks` (English caption weights) |
| `gen-episode.mjs` | Episode generator: `episode.json` + `profile.json` + `narration/align.json` → `film/<clip>/` HyperFrames projects. Cue builders: `type` (kinetic typography), `number` (stat card), `map` (SVG route draw + places), `plate` (still + camera move). Title card, captions, room tone, per-clip asset staging |
| `align.py` | Narration line timing from audio: silencedetect → syllable-nuclei envelope → Viterbi assignment to script lines. Flags rate outliers. **Validated: 5 ms worst error against synthetic ground truth** |
| `mknarr.py` | SYNTHETIC narration for pipeline tests only (real episodes use recorded voice) |
| `qc/platecheck.mjs` | Every on-screen word must be spoken in its line (inflection-folded) |
| `qc/stills.py` | Programmatic frame check: not blank, captions in band, moments distinct. **Does not replace human review** |
| `tools/render.sh` | Per-clip render (beginframe + GPU, `--quality looks --crf 18`), skip-if-done, timing printed |
| `tools/join.sh` | Stream-copy concat + one measured gain (`tools/gain.txt`) + limiter + md5 + ebur128 |

## Episode workflow (engine v1)

```
1. write episode.json (clips → lines → cues) and narration/text (frozen before recording)
2. record narration per clip (≤10 per turn) into narration/<clip>.mp3
3. python3 engine/align.py <episode-dir>            → narration/align.json (+ report)
4. node engine/gen-episode.mjs <episode-dir>        → film/<clip>/ projects
5. node engine/qc/platecheck.mjs <episode-dir>      → on-screen-word discipline
6. hf lint && hf check (per project) && hf snapshot → qc/stills.py
7. bash engine/tools/render.sh <dir> <clips…>
8. bash engine/tools/join.sh <dir> <clips…>         → out/final/<id>_1080p.mp4 (+ md5, LUFS)
```

Profile: `profiles/default.json` (DRAFT — placeholder look; swap per channel, nothing leaks
between channels). Registry: local bridge `https://localhost:8788` (restart via setup script).

## Known limitations (v1)

- Caption scene holds all of a clip's captions in one file → `timeline_track_too_dense`
  warning above ~7 captions (P2; split per-line sub-compositions when clips grow).
- No per-cue camera-move overrides yet; no SFX hooks yet; no music lane (no source).
- Assets are copied per clip project (compositor does not follow symlinks) — fine at episode
  scale, revisit if plate count grows large.
- QC by measurement only; visual and listening review remain human steps.
