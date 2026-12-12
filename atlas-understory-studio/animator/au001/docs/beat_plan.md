# AU001 — Beat Plan (script → composition map)
Target: 360 s · scenes = HyperFrames compositions · lint-gated · narration-bound motion

## Freshness Ledger entries (style bible §7.10 — ≥1 new per film)
- **New transition: ASH-FALL** — ash/dust particles sweep top→bottom while the outgoing scene
  desaturates and the incoming scene rises 40 px through the fall. Used at midpoint (2:05) and
  as the coda entry (5:25). (Peel-back reserved: used ONCE as hero — Chapter 4 stress cards.)
- **New mockup: CUNEIFORM TABLET** — clay tablet with wedge rows (SVG paths), firelight key.
- **New camera: ORBITAL DRIFT** — slow rotateY oscillation ±6° + parallax on the tablet scenes
  (replaces push-in).
- **New sound motif: BRONZE-RUB DRONE** — bowed-metal pad (stacked sines + slow tremolo, darker
  voicing than reel score), enters at midpoint, returns in coda.

## Beat map (film clock)
| # | t (s) | Scene comp | Hero move | SFX / sound | Source credit |
|---|-------|-----------|-----------|-------------|---------------|
| 1 | 0–20 | `s0_cold` | orbital drift on tablet, ember flicker | fire crackle bed, low hit at 0.0 | Ugarit destruction layer |
| 2 | 20–26 | `s1_title` | wordmark + hairline draw (reel title pattern) | whoosh #1 (budget:1/90s) | — |
| 3 | 26–75 | `s2_world` | map route draw + cargo chips stagger | ship-wood creak, coin clinks | Uluburun; Karnak; Ugarit letters |
| 4 | 75–125 | `s3_cracks` | pollen chart bars + quake corridor pulses | quake rumble (restrained), pen scratch | pollen cores; Nur&Drews; Emar |
| 5 | 125–132 | `s4_ashmid` | **ASH-FALL transition** + silence beat | 2 s silence → bronze-rub motif in | — |
| 6 | 132–195 | `s5_seapeoples` | relief mockup pan + name-table rows | stone scrape, water lap | de Rougé; Medinet Habu; Dothan |
| 7 | 195–265 | `s6_storm` | **PEEL-BACK hero**: five stress cards peel to systems map; staggered destruction timeline | card shuffles, impact (low, short) | Tweini C14; Cline; RS 18.147 |
| 8 | 265–325 | `s7_letter` | typing Special Elite on tablet; date-anchor strip | typewriter ticks, fire bed returns | RS 19.011; eclipse; Bey |
| 9 | 325–355 | `s8_coda` | ash-fall clears to map; Onomasticon rows; motif return | bronze-rub motif, room tone | Onomasticon |
| 10 | 355–360 | `s9_end` | end card (overlaps coda) | motif tail, fade | — |

## Technical notes
- Hosts: single index, 10 composition hosts, z-order by scene; scenes may overlap ≤1.5 s at cuts
  (later z covers earlier) — same pattern as reel (proven).
- Audio: one `<audio>` clip of final mix (VO+score+SFX pre-mixed offline via ffmpeg, sidechain
  duck as in reel/tools_mix.sh) → keeps hyperframes lint simple and loudness deterministic.
- VO: voice-00; generate per-section (7 sections), place at beat times after measuring durations.
- Score: bronze-rub drone cue (new voicing) + reel-style pad; room tone −45 dB feel throughout.
- Whoosh budget: exactly 1 whoosh-type accent (title). Others: impacts/paper/stone.
- Anti-slop: no consecutive identical camera moves; every map from real data (routes = published
  Uluburun/Amarna trade context, uncertainty hatched); every quote in script.md has tier label;
  OCR gate: all on-screen text spell-checked against script.md.
- Render: segment per channel.config render.segment_seconds [60,180] if full pass exceeds
  practical single-run time; else single pass as reel (proven 5.8 s/s).

## Composition reuse map (from reel — reuse patterns, NOT visual copies)
- `s0/s7` ← page.html paper/light system (re-skin: clay + firelight)
- `s2` ← map.html route/instrument system (new geography: Uluburun→Ugarit→Hatti→Delta)
- `s3` ← data.html chart rows (pollen bars, quake timeline)
- `s6` ← NEW peel-back stack (first film use of signature transition)
- `s5` ← NEW relief panel (flat carved-stone relief style — not a photo, not a fake document)
