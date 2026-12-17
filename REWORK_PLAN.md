# REWORK PLAN — Ep.01 v2 (Bible · density · animation)

Updated 2026-12-17 · supersedes the v1 composition approach (v1 render stopped at 51%, rejected by user)

## A. Directives (user, 2026-12-17) — binding
1. **Script Writing Bible = primary creative guideline** (read A–Z, 34 pp). Rebuild any longform script written without it (Bible READY STATE). Score ≥88/110, 30-point QC all pass, Hook Scorecard ≥21/25.
2. **Visual density: 10–20 relevant visuals per minute**, matched to narration/emotion — never a slideshow; variety + motion + intentional transitions.
3. **Master code-based animation**: study reference `arena/d486087a-hyperframes` READ-ONLY (extracted at `/tmp/ref7a`, never modify), learn, then exceed it. Study GitHub repos provided + find more. Best-in-class production quality; no shortcuts, no templates.
4. **NO AI disclosures anywhere in the video** (wording like "AI Illustrated/Generated" banned on-screen, in captions, overlays, sequences). User handles YouTube disclosure. Bible's type-labels stay in production docs ONLY.
5. **Originality**: user especially liked the **hand-held letter-cover** device — reintroduce and expand (prop-POV shots).
6. Do not sacrifice storytelling for VFX or quality for speed.

## B. Reference learnings to adopt (OBSERVED — /tmp/ref7a, EP45)
- **Sub-composition architecture**: `index.html` hosts `pic | gfx | ovl | cap` via `data-composition-src` (kills our nested-structure warnings; `data-track-kind="captions"` for subs).
- **buildShots picture engine**: 13 transitions (cut/fade/wipe/wipeUp/iris/push/zoomThrough/whip/blur/slideUp/diag/zoom), cuts crossfade-centered on the cut point, per-shot transform-origin Ken Burns, seeded move shuffle so neighbours differ.
- **HOLD > 9.5 s → split** into wide + closer punch crops at speech pauses (biggest density multiplier).
- **2.2:1 bars** (104 px): evidence tag in top bar, captions just above bottom bar (film-subtitle style).
- **Film look**: grain (0.15, 24 fps) + projector flicker (black layer, opacity jitter ×12/s) + vignette.
- **Per-look camera sets**: G pictures free moves; M maps slow drift (names stay in frame); W reproductions breathe ≤4 %; D details no punch.
- **Line-level alignment** from waveform pauses → picture cuts at pauses (≥1.3 s apart); hook cuts 0.2–0.32 s, chapter dissolves 0.5–0.9 s.
- **gfx plate vocabulary** (each statement type has its own look): `year` outlined numerals · `stat` number card · `pair` weighed side-by-side · `page` period-written sheet · `quote` large serif · `term` word-alone + meaning · `doc` point-by-point rule · `chips` lifted words in boxes · bespoke animated plates (road/world/clock…). **PLATE RULE: every word on a plate is spoken in that line.** Pictures run ON under a dimmed plate (never replaced).
- **Chapter card device** (their "load card"): 5.2 s silent, serif title + question + animated progress row (8 bales, current lit) → our version: **fleet/ship-row progress**.
- **Evidence-tag pills**: colored dot per type top-left, shared across consecutive same-tag lines.
- **Subscribe pop-up**: 5 s silent micro-animation once in ch.1 (card slide, cursor, click, bell).
- **Captions**: word-weighted chunks ≤76 chars, comma-first, glue <12 ch, 0.16 s pop-in; measure wraps (no 3-liners).
- **SFX peak-aligned** (peak lands 1 frame after the picture event); room-tone bed under everything.
- **Render**: per-clip/per-part renders → stream-copy concat + ONE global gain + alimiter → AAC 192k, faststart, md5. ~0.46 MB/s.
- **QC**: stills.json moments + ~9 eyeballed frames per clip render + measured card widths (browser statwidth) + mend-and-rerender loop. "Never claim looked-at without looking."
- **Shot naming**: `AU01_007_N03q02_m_route.jpg` (ep_seq_clip-line_shortname); looks G/M/W/D; no writing in generated images; no real-person faces; maps no political borders.

## C. Our v2 system (build in `production/v2/`)
```
production/v2/
  kit/lib.mjs        # port: scene() index() buildShots() rng() esc() sfx() FONTS() + moves/grain/flicker/caps/tags
  kit/build.mjs      # orchestrator: timing+align+shots → compositions
  film/gen.mjs       # one clip → compositions/pic|gfx|ovl|cap.html (per-part grouping)
  film/fx.mjs        # plates: year/stat/pair/page/quote/term/doc/chips + OUR devices (letter-hand, fleet-card, map-morph)
  film/maps.mjs      # code-drawn maps (SVG/canvas): annona routes, hexagon, empire morphs
  script/            # lines.json (from rebuilt script), fx_table (per-line plates), clips.json
  narration/         # align.json (silencedetect pauses + char-weight within chunks)
  shots/             # prompts.json (generated plates + hand-props), credits
  shared/            # brand, fonts, sfx (copy from skills/media-use ✓ same Pixabay set), tex, vendor(gsap)
  tools/             # stills.py, sheet.py, statwidth, join.sh, gain.txt, render part.sh
```
- Node generators (node ✓ available); output = static HTML hyperframes projects (engine = npm hyperframes 0.10.46).
- **Parts**: render in 3 parts (~5 min each) → QC part → next (fast iteration vs 2 h monolith).
- Alignment: per-chunk `silencedetect` pauses + char-weight distribution (English) → sentence windows; cuts at pauses.
- Fonts: repo has EB Garamond + Inter + JetBrains Mono (woff2); add Oswald via npm @fontsource if needed (registry.npmjs.org ✓).
- SFX: `skills/media-use/audio/assets/sfx/` (whoosh, whoosh-cinematic, riser, impact-bass-1/2, pop, click-soft, key-press) + CREDITS.md ✓ same set reference cites.
- **Letter-hand device**: generate hand-holding-BLANK paper plates (POV, no faces, no writing in image) → composite text in HTML (crisp, per-line timed). Variants: tessera token, dole notice, shipping manifest, imperial decree, Porticus queue ticket.
- **Fleet card** (our chapter device): ship-row progress (galley silhouettes, current lit) — mirrors bale-row.
- No AI wording anywhere in outputs (directive A4).

## D. Density budget (15:08 → target 180–225 visual changes ≈ 12–15/min)
| Source | Count | Notes |
|---|---|---|
| Generated stills (G) | 55–65 plates → **130–180 shots** | 22 exist + ~35–40 new (4 turns × 10); HOLD-split ×2–3 + punch crops |
| Code maps (M) | 16–20 | routes, hexagon zoom, AD62 storm map, empire morphs, Portus plan |
| Doc/page plates | 10–12 | edict, tessera rubric, grain law, insurance terms, Vopiscus quote |
| Data viz | 8–10 | voyages/yr, capacities, sailing times, price index, timeline |
| Letter-hand props | 6 | signature device (above) |
| Chapter cards | 5 | fleet-progress device |
| Kinetic term/year/chips | 14–18 | |
| Pair/stat cards | 6–8 | |
**≈ 200+ changes ✓** every 5–8 s (Bible §10) within user's 10–20/min.

## E. Script rebuild (Bible §11) — before new visuals lock
1. `STORY_ARCHITECTURE.md`: Script Card · Question Ladder (Master ≤15 words) · Act/Chapter Map (7-part; 15 min = Long tier) · Character Sheets (the fleet, the dockworkers, the senatorial grain dole — sourced wants/obstacles/doubts) · Stakes Escalation · Head Fake plan (Master + Midpoint at 45–55 % + chapter fakes + False Solution if honest) · Novelty plan · Double Tap plan (~6–8 for 15 min) · Rehook checkpoints (0:45, 2:00, 5:00, 10:00, 15:00) · Retention Map → **save to Drive**.
2. **10 hooks** → Hook Scorecard (winner ≥21/25).
3. Rebuild SCRIPT to **2,100–2,300 words** (current narration ≈ 1,600 → +500–700; gaps 200 s → 8–12 % ≈ 80–100 s), chapter cards ≤6 words, no banned words, no em dashes in VO, Double Taps, recaps at act breaks, payoff + one honest thread + next-video pull.
4. Ledgers: Open Loop (2–5 open), Metaphor Register, Phrase Watchlist, Fact Ledger (from FACT_SHEET §1–16).
5. **Script Scorecard ≥88/110 + 30-point QC** (fix every failure) → rewrite ≥1×.
6. **Visual Handoff Sheet** (per-beat shot list with Bible type-labels: [G]/[MAP]/[DOC]/[DATA]/[TEXT]/[DOUBLE TAP]/[CHAPTER CARD]) → our SHOTLIST v2.

## F. Execution order (caps: 10 img + 10 speech per user turn)
1. Story Architecture + hooks + script rebuild + scorecards (writing; 1–2 turns; Drive-save architecture doc)
2. Kit port + 10 s smoke render (prove sub-comps, transitions, grain, bars, captions)
3. Narration v2 synthesis (voice-01, ~2–3 turns) + align.json + bed
4. Assets: ~40 images (4 turns) + maps/viz/doc plates in code + sfx/fonts/brand
5. SHOTLIST v2 → gen → lint 0 err → check pass
6. Part renders → 9-frame eyeball QC per clip → mends → join → loudnorm −14 → re-QC
7. Final scorecard (Bible + FRAME&STORY) → delivery (>100 MB → Supabase relay, md5 read-back)

## G. Keep from v1 (reusable as-is)
FACT_SHEET.md (Fact Ledger base) · SCORECARD.md methodology · qc.sh · delivery pipeline (Drive/relay) · voice-01 · bed recipe · style bible (navy/terracotta/bone — refine per v2 look) · build/sync/caption tooling ideas.
