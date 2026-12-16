# Pipeline test — status

**Phase 6 (quality validation) run of the independent engine. This is NOT channel content:**
synthetic tone narration (beeps), placeholder visuals, DRAFT profile. It exists to prove the
machine, and it is discarded once the channel system is built.

Date: 16 Dec 2026. Episode dir: `10_Animation_Projects/pipeline-test/`.

## What ran, and the honest result

| Step | Command | Result |
| --- | --- | --- |
| Synthetic narration | `engine/mknarr.py` | 2 clips, 3 lines each, ground truth recorded |
| Narration alignment | `engine/align.py` | **worst line-boundary error 5 ms vs ground truth; 0 lines flagged** |
| Generation | `node engine/gen-episode.mjs` | 2 HyperFrames projects; 4 cue types (type, number, map, plate); 13 captions |
| Plate discipline QC | `engine/qc/platecheck.mjs` | clean after it caught 7 real violations in the first draft (worked as designed) |
| Lint | `hf lint` | **0 errors**, 1 warning (caption density in one file — P2, known) |
| Check | `hf check --json` | ok: true, browser checks all pass |
| Pre-render stills | `hf snapshot` + `qc/stills.py` | PASS: frames distinct, captions in band, no blank frames |
| Render | `engine/tools/render.sh` | C01 40 s → 22.7 s clip; C02 38 s → 18.5 s (beginframe + GPU, ≈1.8 s of work per film second) |
| Join | `engine/tools/join.sh` | `pipeline-test_1080p.mp4` 5.6 MB, 41.25 s, h264+aac 30 fps, md5 `d625087a…` |
| Loudness | ebur128 | integrated **−13.8 LUFS** (target −14, within the 0.5 dB rule → gain stays 0), peak −6.4 dBFS |
| Final-film frames | `qc/stills.py` on 6 frames | PASS (plate frame 99% lit; all moments distinct) |

## What was NOT verified (do not claim otherwise)

- **Nobody has watched or listened to the test film.** Frame evidence is programmatic
  (luminance/variance/caption-band/inter-frame diff), and I have no vision this session.
  Visual review by the owner is still open; the stills are in `12_Quality_Control/pipeline-test/`.
- No real voice, no real visuals, no Drive upload, no loudness correction needed (gain 0).

## Engine facts learned (kept for production)

- The render compositor serves sub-composition scripts from its own server root and does NOT
  follow a project `assets` symlink → assets are copied as real files into each clip project
  (only that clip's narration; fonts/vendor/sfx/plates shared per episode).
- ffmpeg n9: `-vsync` is gone — use `-fps_mode vfr` for frame extraction.
- Lint rule `gsap_non_transform_motion` correctly rejects letterSpacing tweens — transforms only.
- beginframe+GPU capture ≈ 1.8 s per film second on this 2-core box (reference's screenshot
  path measured 6–7 s/s).
