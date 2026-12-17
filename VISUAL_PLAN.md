# VISUAL_PLAN — "The Fleet That Fed Rome"

Phase 4 artifact · Status: plan locked, style test in progress · Style consistency enforced across all shots.

## Style bible (applies to every prompt)
- **Look:** cinematic documentary still — painterly-photographic, natural dramatic light, volumetric dust/haze, fine film grain, shallow-to-medium depth of field
- **Palette:** deep navy shadows, warm terracotta/bone highlights, muted teal accents (channel identity: navy/gold/teal strata)
- **Aspect:** 16:9, generate at tool max (~1376×768); in-composition Ken Burns ≤1.35× scale (recorded default: mild upscale acceptable for slow documentary moves)
- **Forbidden:** text, watermarks, logos, modern objects, anachronisms, recognizable modern people, grid/collage prompts
- **Historical figures:** never claim likeness — officials/senators shown distant, in shadow, from behind, or as busts/statues/coin profiles (all ancient sources are coins/statues anyway)

## Shot list (22 shots · script timecodes)

| ID | TC | Shot | Prompt core (full prompt written at generation time) | Motion |
|---|---|---|---|---|
| V01 | 0:00 | Granary shaft of light | dark Roman granary interior, single god-ray, stacked sacks, dust motes | slow push-in |
| V02 | 0:40 | Sea + single square sail (title bg) | lone Roman grain ship silhouette, dusk sea, wide horizon | slow drift |
| V03 | 0:55 | Empire map base | stylized antique map parchment, Mediterranean basin, no labels | static + SVG overlays |
| V04 | 1:40 | Breadbaskets | aerial patchwork fields Egypt/North Africa, harvest light | slow pan |
| V05 | 2:20 | Dole line | Roman citizens queuing at a portico, distant/backs, grain sacks | slow push |
| V06 | 3:10 | Fleet arithmetic | harbor crowd of masts at Ostia, high angle, morning haze | slow pan |
| V07 | 3:35 | Corbita anatomy | cutaway-style side view of broad round merchant hull on stocks | static + diagram SVG |
| V08 | 4:05 | Sacks in the hold | interior hold, stacked grain sacks, lantern light, damp texture | slow push |
| V09 | 4:40 | The Isis at Piraeus | colossal merchant ship dwarfing harbor buildings, awe on quay | tilt up |
| V10 | 5:10 | Navicularii | merchant guild office, wax tablets/scrolls, scales and coins, hands only | slow pan |
| V11 | 5:40 | The voyage route | open sea from ship's deck, sun low, wake of square sails | drift + SVG route |
| V12 | 6:20 | Winter storm / Paul wreck | late-season storm, grain ship heeling, Crete coast, dark spray | shake + lightning |
| V13 | 6:50 | Silt & lighters | small boats offloading through surf at a silting river mouth, sandbars | slow pan |
| V14 | 7:20 | Claudius' harbor works | massive Roman harbor construction, cranes, caissons, the obelisk-ship being sunk | crane move |
| V15 | 7:55 | Lighthouse on the ship-stone | tower on a concrete-reinforced hulk at harbor mouth, dawn | push-in |
| V16 | 8:15 | The AD 62 storm | ships foundering INSIDE a new harbor, broken masonry, panic distant | shake |
| V17 | 8:35 | Trajan's hexagon | aerial perfect hexagonal basin, quays, warehouses, morning | rotate-slow |
| V18 | 9:00 | Ox-tow on the Tiber | barge line towed by oxen along towpath, willows, dusty light | lateral track |
| V19 | 9:35 | Inside the horrea | vast warehouse interior, vent shafts of light, sack rows to vanishing point | push-in |
| V20 | 10:10 | Bread & circuses | games crowd distant + bread handout foreground, deliberately out of focus pair | slow rack |
| V21 | 11:35 | Map turns | same map base, arrows shifting Egypt→Constantinople, Africa dimming | static + SVG |
| V22 | 13:00 | The line broke / outro | empty quay at Carthage, mooring bollards, overcast, single abandoned amphora | slow pull-out |

Extra key frames if budget allows: V05b coin-of-Annona macro (Ch4), V19b Rome skyline w/ aqueducts at population-peak golden hour (Ch5 contrast).

## Generation discipline
- 10 images/turn max; generate against this table only; each saved `production/stills/V##_*.jpg`
- Verify each by eye before composition use (prompt-contract check: no text, right palette, era-correct)
- Motion/composition via HyperFrames GSAP: never tween `.clip` display/visibility/autoAlpha; deterministic only
- Maps/charts/diagrams = SVG overlays in HTML (not baked into images) — text legibility + localization-safe

## Delivery defaults (from BRIEF)
1920×1080 30fps H.264+AAC · −14 LUFS · SRT+VTT · scorecard ≥90 each dim ≥80 · Drive md5 read-back
