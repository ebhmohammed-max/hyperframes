# Atlas Understory Studio

Independent, cinematic, production-house-grade historical documentary production system for the
YouTube channel **Atlas Understory**. One agent runs the full pipeline: research → script →
scene planning → assets → animation (HyperFrames) → audio → segmented render → QC → verified
Drive delivery.

This repository is fully independent: no fork, no sync, no shared history with any other
repository. Study of reference systems is read-only and documented in `docs/reference/`.

## Layout

```
config/        channel.config.json (Atlas Understory identity) + per-film project.config template
modules/       pipeline modules (python) — orchestrator, research, script, planner, asset,
               audio, render, qc, drive, reporting
animator/      HyperFrames scene compiler + component library (node) — the animation kit
tools/         environment bootstrap (ffmpeg, chromium, fonts) and helper scripts
state/         production_state.json per film (stage machine, hashes, checksums)
logs/          structured production logs
docs/          architecture, HyperFrames mapping table, style bible source
```

## Principles

1. Quality over automation and speed. Every scene must teach, prove, reveal or make the viewer feel.
2. Evidence labels everywhere: [VERIFIED] / [OBSERVED] / [INFERRED] / [UNVERIFIED].
3. Idempotent, resumable stages: content-hash caching, stage gates, no silent corruption.
4. Nothing enters the repo without passing the pre-commit secret scan.
5. HyperFrames is the composition and render engine; gaps are built as components, never by
   silently switching tools.

## Environment bootstrap

```bash
bash tools/bootstrap.sh   # ffmpeg/ffprobe (npm static), chromium + libs, fonts, env.sh
source tools/env.sh       # HF / LD_LIBRARY_PATH / paths
```
