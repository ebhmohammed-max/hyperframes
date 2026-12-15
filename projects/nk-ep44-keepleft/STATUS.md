# EP44 — status

Film: "ஏன் இடது பக்கம்? · இந்தியாவோட சாலை விதி · பின்னோக்கி · நாலு மைல்கல்". Topic as given: "Why does India drive on the
left?", under 5 minutes asked; the film is 4 min 22 s.
Form, opening and closing type, what is new: `OUTLINE.md`. Sources and how each was read: `RESEARCH_NOTES.md`. Line by line
and doubts: `FACT_SHEET.md`. Pictures: `SHOTLIST.md`. What to do before publishing: `PUBLISH.md`.

## Where it stands (15 Dec 2026): FINISHED, joined, on Drive

Film `EP44_KeepLeft_FULL_1080p.mp4`: 262.09 s = 4 min 22 s, 129,509,699 bytes, md5 `1a2b70a408940b780e2f5035eff51533`,
−14.8 LUFS, range 4.4 LU, peak −3.2 dBFS. Drive id `1v0bsytIRcHX6LXK3rIE0rDcgvEfZU8Ww` (size and md5 agree).
**Not done by anyone: watching the film, listening to the narration.**

## What was done

- Topic and length from the channel owner (two questions, answered). **Research:** section 78 of the Highway Act 1835 as
  enacted, the 2017 and 1989 Indian regulations and the Federal Highway Administration article read in full; Kincaid, Lay,
  the London Bridge Act and the 1939 Act through quotations. `FACT_SHEET.md` says for every line which. **The fact sheet
  was written before the recording.**
- **Script:** 6 clips, 21 lines, 406 words (`script/ch00.mjs`). **Narration recorded: N01–N06 and END** (`voice-02`).
  **The spoken text is frozen.** `script/align.py`: 21 lines, none flagged.
- **Pictures (13):** 10 generated views, 3 reproductions on a mat (`shots/works.tsv`). All ten generated in one turn.
- **Film code written for this film:** `film/road.mjs` (the road with four milestones: title, the four cards, two plates,
  the end card), `film/world.mjs` with `tools/worldgen.mjs` (left/right world map from country data), `film/seat.mjs`
  (seat diagram, plan of London Bridge, Sweden's clock), the plate kinds `road` and `law2` in `film/fx.mjs`, plate options
  `over` and `track`, a new palette. `film/story.mjs` and `film/maps.mjs` of EP43 were removed.
- **Stills before rendering** (`out/sheets/still_E44S1…5`, and two close series). Corrected after them: the comparison of
  the two law sentences (the sentences were too long for one row at a readable size; they now stand side by side on two
  sheets, in short rows, the same rows marked in both); the clock (it stood too close to its road); the end card (place
  words ran into the phrases); the card "1989" (it came a moment late); the handover between the two world maps of the
  opening (checked frame by frame: no flash).
- **Rendered:** all eight parts once (about 5.5 s of work per film second). Frames looked at: N01 15, TITLE 9, N02 7,
  N03 6, N04 9, N05 15, N06 18, END 9 (640×360).
- **Joined** (`tools/join.sh`, gain +2.5 dB): loudness as above; no black stretch of 0.3 s or more; one silence over
  1.2 s, the tail of the end card.
- **Drive, folder `EP44_KeepLeft`** (`1pVyy5Nt-HJMfpwYPKG675VntBj4Ydjfz`):

| File | Drive id | Bytes |
|---|---|---|
| `EP44_KeepLeft_FULL_1080p.mp4` | `1v0bsytIRcHX6LXK3rIE0rDcgvEfZU8Ww` | 129,509,699 |
| `EP44_KeepLeft_narration.zip` | `1BIIXnTQpZsoorYkaNt5bjipc_AgIq9AM` | 1,567,912 |
| `EP44_KeepLeft_pictures.zip` | `11i-QBPs0rGbZr1DXqMmdR5h4Ps1d8b5u` | 3,510,470 |
| `EP44_works_src.zip` | `14OT4F2URJ26s0o8MAL_xkUZfa5Z55o9Z` | 480,598 |

  The film went up through the relay (`tools/relay/README.md`); the temporary pieces are off the branch and the edge
  function is deleted.

## Open

- Nobody has watched or heard the film (`PUBLISH.md`, section 4, lists what to listen for).
- Five doubts on the facts (`FACT_SHEET.md`, end; `PUBLISH.md`, section 4).
- Pictures 005 and 006 (the side of the road is not clear), 012 (rights outside Sweden not checked), 008 (which version).
- Small flaws left in: `PUBLISH.md`, section 4.
- The closing part (N06) uses hard cuts between pictures, as the opening does; the four milestone parts dissolve.

## After a wipe

`bash tools/setup.sh`, download the three zips into `<repo>/google_drive/`, `bash tools/restore.sh`, then
`bash tools/render.sh TITLE N01 N02 N03 N04 N05 N06 END` (about 25 minutes) and `bash tools/join.sh`.
`film/world.json` is in git; to make it again: `npm pack world-atlas@2 topojson-client@3` into a folder, untar, and
`node tools/worldgen.mjs <folder>`.
