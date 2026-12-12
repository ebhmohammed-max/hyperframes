# HyperFrames Mapping Table
Every technique the Atlas Understory kit needs → the HyperFrames feature that implements it → the test that proved it.
Evidence: all tests rendered in `animator/proof/` (v0.10.34, lint 0 errors, 15.0 s @1080p30; restored and re-verified 2026-12-11 13:16 after workspace reset, proof.mp4 md5 373c011d9a17b71aab8269c2bf687dad).

| # | Technique | HyperFrames implementation | Test evidence |
|---|---|---|---|
| 1 | Kinetic typography, beat-locked word hits | `<template>` composition + paused GSAP timeline in `window.__timelines[id]`; discrete `tl.to` per word at beat times | proof `type.html`: 4 words at 0.85/1.2/1.55/1.95 s |
| 2 | Typewriter text (seek-safe) | Pre-split char spans + per-char `tl.to(opacity)` — no callbacks | proof `doc.html`: 0.95–2.95 s |
| 3 | Redaction bar reveal | scaleX, origin 100% 50%, power4.inOut | frame 3.6 s |
| 4 | Stamp slam + paper shake | scale 2.4→1 power4.in + elastic paper settle; stamp.wav at 4.18 s | frame 4.35 s |
| 5 | Peel-back signature transition | Sheet yPercent:-118 over z-layered host + host opacity fade | 5.0–5.6 s handoff |
| 6 | Parallax camera (2.5D) | `.cam` wrapper tween + per-layer counter-tweens (bg ±8, mid ±18, fg ±34 px) | map scene layer drift |
| 7 | Route draw + travelling glow | strokeDashoffset tween + `tl.set(attr cx/cy)` from getPointAtLength (46 steps) | frame 6.8 s |
| 8 | Pin drop + ripple + label rise | power3.in drop, elastic settle, ripple scale/fade, label y+opacity | frame 7.9 s |
| 9 | Zoom-through transition | camera scale 1.35 + opacity 0, power3.in | map exit under whoosh |
| 10 | Whip-in with directional blur | x:1920→0 + filter blur 18→0, power4.inOut | type entry |
| 11 | Counter count-up | onUpdate snapped integer + toLocaleString (forward-seek deterministic) | 13.0 s: 2,400; 14.2 s: 7,000 |
| 12 | Pull-quote lift-out | expo.out y+opacity + underline scaleX draw | frame 14.2 s |
| 13 | Grain (atmosphere) | SVG feTurbulence data-URI, overlay blend, `tl.set` step at 12 fps | all frames |
| 14 | Vignette + final fade | radial-gradient layer + master fade at 14.6 s | tail frames |
| 15 | Audio sync (SFX) | `<audio class="clip" data-start data-duration data-volume>` hosts | stamp/hit/whoosh at 4.18/7.68/10.30 s; lint enforces lane non-overlap |
| 16 | Multi-scene timeline | host divs `data-composition-src/start/duration/track-index` + z-index | 3 scenes sequenced |
| 17 | Static project output | generators write plain HTML; nothing generated at render time | 4 hand-editable HTML files |
| 18 | Lint as a gate | `hyperframes lint` catches non-transform motion, tween overlap, audio collisions | 3 real defects found pre-render |

## Known limits
- BeginFrame path unavailable (chrome-headless-shell CDN blocked): screenshot capture runs ~6.4 s/s on the proof (3.14 s/s on the simple example). Mitigations: segment caching, lighter compositions.
- Not yet built (Phase 5 completion): Natural Earth map engine, document paper stocks/page turn, object engine with contact shadows, motion-path camera, rack focus, caption system, chapter cards, data-viz components.
