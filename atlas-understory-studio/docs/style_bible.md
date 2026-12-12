# ATLAS UNDERSTORY — STYLE BIBLE (v1)
Channel: cinematic historical documentaries, English, global audience.
Signature idea: **layers** — "the story beneath the story." Surfaces peel, lift, and slide to reveal
what the official record hides. Used sparingly (max once per film as a full transition, plus motif echoes).

## 1. Palette (the "deep atlas" look)
| Role | Hex | Use |
|---|---|---|
| Canopy black-green (base) | `#0B1410` | Scene grounds, letterbox of the mind, end cards |
| Understory moss | `#1E3A2F` | Secondary surfaces, map land, panel fills |
| Parchment | `#F0E8D8` | Documents, primary text on dark, paper stocks |
| Brass | `#C9A227` | Routes, pins, rules, key data — the "survey instrument" accent |
| Ember | `#D96C3F` | Single-emphasis accent (max one element per frame) |
| Fog | `#A9B5AE` | Secondary text, captions, grid lines |
| Ink | `#12100C` | Text on paper |

Grade: gentle S-curve, slightly lifted blacks toward green, warm highlights (brass), no teal-orange
Hollywood push. One master LUT across archival/generated/graphic elements. Vignette subtle (≤0.38).

## 2. Type system (all fetched, OFL/Apache, in `assets/fonts/`)
- **Display**: Playfair Display (700/900) — titles, chapter cards, big numbers; tight tracking (−1%).
- **Text/UI**: Source Sans 3 (400/600) — labels, kickers, captions, lowercase UI.
- **Documents**: EB Garamond (400/500 + italic) — treaties, letters, ledger rows, quotes in body copy.
- **Typewriter/telegram**: Special Elite — evidence slips, wanted posters, dispatches.
- **Data/credits**: IBM Plex Mono (500) — timestamps, coordinates, source credits, footnotes.
Rules: min on-screen size 26 px @1080p (captions ≥34 px); safe margin 96 px; no letterspaced
Tamil-style tracking on body text; numbers use tabular feel (Plex Mono for tables).

## 3. Motion language
- **Signature easing**: arrivals `expo.out` / `power3.out`; camera `power1–2.inOut`; impacts
  `power4.in`; elastic only for physical settle (stamps, dropped objects). **No linear** except
  machine-like motion (tickers, mechanical counters).
- **Signature transition: PEEL-BACK** — the top layer lifts (yPercent + slight rotate + shadow
  growth) to reveal the layer beneath. Max once per film as hero transition.
- Depth: every composition has ≥3 layers moving at different rates (bg/mid/fg).
- One hero element per beat; secondary motion settles after the hero (follow-through).
- Motion binds to narration timestamps (word-level where available; phrase otherwise).
- Stagger: 60–120 ms between siblings; never all-at-once, never slower than 400 ms.

## 4. Texture and atmosphere
Film grain (SVG turbulence, 12 fps step, overlay, ≤0.13), vignette, dust motes on light shots,
paper grain on documents, gate weave only in "archival" passages. Nothing glows without a source.

## 5. Sound palette
- VO: dry-ish with light warmth; room tone always present (−45 dB-ish feel).
- Ambience beds per location; Foley for every on-screen object (paper slide, page turn, pen,
  stamp thud, metal clink, wood knock).
- Music: sparse low drone → harmonic pad per chapter; motif returns at the midpoint and the
  ending; ducked 12–18 dB under VO; silence used deliberately at reveals.
- Impacts: restrained, low, short. No stock whoosh on every cut (max 1 whoosh-type transition
  accent per 90 s).

## 6. Title / chapter / lower-third designs
- **Title card**: Parchment wordmark "ATLAS UNDERSTORY" (Source Sans 3, 0.4em tracking) above
  Playfair film title; brass hairline draws beneath; ≤3.5 s total, no long intro.
- **Location-date stamp**: Source Sans 600 caps + brass rule — "ALEXANDRIA · 48 BCE".
- **Chapter card**: number in Plex Mono, chapter title in Playfair, thin brass rule, on moss panel.
- **Lower third**: name (Playfair 700) + role (Source Sans 400, fog), brass left edge, slides 24 px.
- **Source credit**: Plex Mono 22 px, fog, lower-left, 3 s.

## 7. What this channel NEVER does (anti-slop hard list)
1. No lens flares, neon glows, or "epic" light everywhere.
2. No identical transition twice within any 3-minute window (Template Ledger enforces).
3. No decorative nonsense maps — every map from real data, uncertainty hatched.
4. No floating pseudo-text; every glyph spell-checked (OCR gate).
5. No static slideshow: plates live inside moving compositions with depth.
6. No unsourced quotes; no fake documents presented as real (Tier B/C labels).
7. No same camera move on consecutive shots; no push-in as the only move.
8. No music wallpaper; no whoosh-on-every-cut.
9. No anachronisms (clothing, tools, flags, scripts) — checked per asset batch.
10. No template repeat across films: Freshness Ledger adds ≥1 new transition, mockup type,
    camera/composition idea and sound motif per film.

## 8. Differentiation from the reference (summary)
Full-frame 16:9 (no persistent 2.2:1 letterbox), green-black/brass/parchment identity instead of
warm-paper/red-chalk, Playfair+Garamond type instead of Noto Tamil serif, layered parallax camera
instead of linear Ken Burns, peel-back + motivated transitions instead of fade/zoom, music score +
Foley stacks instead of voice-only, objects/documents composited into scene depth instead of a dim
overlay layer.
