# Reference project study — arena/d486087a-hyperframes (read-only)

Studied 16 Dec 2026 (owner directive: benchmark quality, learn, exceed; never modify).
Access: `git fetch origin arena/d486087a-hyperframes && git archive FETCH_HEAD | tar -x -C /tmp/ref`.

## What it is
The full HyperFrames platform monorepo + 45 finished episode productions (nk-ep11…45,
Tamil channel "நிலவன் கதைகள்") with SERIES_LOG, YOUTUBE_POLICY, per-episode FACT_SHEET /
RESEARCH_NOTES / SHOTLIST / STATUS / film+kit generators + a deep code-editing toolchain.

## Craft adopted into the Atlas engine (engine/photo.mjs + gen-film.mjs)
- **Shot language**: one picture per beat, cut at measured speech pauses (align `un`
  units), Ken Burns moves cycled by seeded shuffle; holds > 9.5 s become wide + punch-in
  crops; hook clips cut hard (0.2–0.32 s), chapters dissolve long (0.5–0.9 s).
- **Transition library (12)**: cut/fade/wipe/wipeUp/iris/push/zoomThrough/whip/blur/
  slideUp/diag/zoom — DOM+GSAP, render-safe.
- **Film look**: 2.2:1 letterbox (104 px bars), stepped grain 24 fps, projector flicker,
  vignette; captions as film subtitles just above the bottom bar.
- **Sound design**: peak-aligned SFX (riser, impacts, whooshes, pops, clicks) + room-tone
  bed (Pixabay licence, staged in engine/assets/sfx).
- **fx plates**: doc rows / quotes / stat cards timed to sentence starts, pictures dimmed
  behind them; every word on a plate is spoken in that line.
- **Image discipline** (from their SHOTLIST rules): documentary photographic realism,
  full-bleed 16:9 composed for 2.2:1 crop, no readable text, no logos, no flags, no real
  faces, no watermarks; illustration images are never presented as real evidence.
- **Title/end cards** as their own compositions with ambience + impacts.
- **Encoding**: CRF 18 in their render; Atlas adopts CRF 23 after a measured PSNR 41.4 dB
  A/B on grain-heavy content (half the bitrate, visually transparent).

## Atlas originals (not in the reference)
- The **hand-held letter prop** (photo.mjs `letterProp`): code-drawn hand + paper + wax
  seal entering frame, rows dimming in, paper SFX — for archival/document beats.
- Kit-driven palettes (looks profiles) instead of per-film hardcoded colors.

## Their pattern for >100 MB finals
Split parts on Drive + README (see their EP41 parts, README_EP002_MASTER_SPLIT). Atlas
plan: render at CRF 23; if a final still exceeds the 100 MB Drive cap, do a measured
final delivery encode (CRF 26, PSNR-verified) or split parts with a README.
