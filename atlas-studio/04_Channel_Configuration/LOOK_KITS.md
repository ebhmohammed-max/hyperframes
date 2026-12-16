# Look kits — adaptive visual identity

Owner directive: "depends on the video — chooses whatever the best." So the channel does not
have one fixed look; each episode selects the kit that serves its story, and the choice is
justified in the episode's decision log before generation.

| Kit | Ground / Ink / Accent | Display | Mood | Use for |
| --- | --- | --- | --- | --- |
| `archive-ink` | paper `#ede4d0` / `#221d15` / oxblood `#8a3324` | Fraunces 600/700 | paper trails, engravings, 19th-c. investigation | forgeries, cold cases, provenance, document-led mysteries |
| `lantern-ember` | warm dark `#191310` / `#f0e3cf` / amber `#d08a2d` | Fraunces 600/700 | candlelit, intimate, night journeys | single lives, rediscovered places, quiet dramatic reveals |
| `museum-modern` | slate `#10171c` / `#e8ecef` / brass `#c9a86a` | Montserrat 700/800 | modern scholarship, precise, data-forward | evidence-and-numbers stories, technical histories |
| `dusk-cartography` | indigo `#0c1522` / `#d9e2ec` / silver-blue `#8fb3c9` | Inter 600 + IBM Plex Mono labels | night maps, sea lanes, distance | voyages, routes, migrations — map-spine stories |

Mechanics:

- An episode selects a kit by writing `{"look": "<kit>"}` in its `profile.json`
  (merged over `profiles/default.json`; deeper overrides allowed).
- `engine/gen-episode.mjs` resolves the name to `profiles/looks/<kit>.json` at generation
  time; nothing leaks between channels or episodes (SCENEWRIGHT profile rules).
- All kits obey the spec bans: no dark void, no glow/neon, no purple-blue gradients, no glass
  cards, no cream+serif+numbered-cards pattern, no three-card rows. Flat grounds, one accent.
- Kit choice is logged in the episode's decision log with its reason, and the series log
  tracks the rotation (no kit three times in a row).
