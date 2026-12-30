# EP47 status (கோடை வராத வருஷம், 1816): FILM MADE AND DELIVERED

Written 18 Dec 2026, at the end of the fourth working turn.

## The film
- `EP47_Tambora_FULL_1080p.mp4`: 300,027,784 bytes, 10 min 13 s (613.1 s), md5 `952495c4ce0321157b442f0a38645bd0`,
  -14.8 LUFS, peak -3.3 dBFS (join gain +2.5 dB, `tools/gain.txt`, measured and left unchanged).
- On Drive: folder `EP47_Tambora` (id `1PSV-omjDW8qpKRNEpMLtadXW8E_gvlTJ`), file id `1fb7QYMbohjW3rtYw6ylOL93oCvbl0fN_`;
  size and md5 on Drive equal the local file.
- Also in the folder: the 9 pieces (`EP47_clip_<id>.mp4`), `EP47_narration_a.zip` (8 recordings),
  `EP47_pictures_a.zip`, `_b.zip`, `_c.zip` (29 pictures; 011 in `_b` replaces 011 in `_a`). `tools/restore.sh` puts
  them back after a reset.
- Upload sheet: `PUBLISH.md` (settings, description, chapters, 15 doubts, what was and was not checked).

## The pieces
- Script: 7 clips, 57 lines, 1,042 words (frozen on 17 Dec). Recordings: 8 (voice-02). Pictures: 29 generated. Charts: 11.
- Clip lengths (s): N01 59.3, TITLE 10.0, N02 76.9, N03 80.5, N04 87.0, N05 95.1, N06 93.1, N07 100.0, END 11.0.
- Look: "the weather register" (`film/look.mjs`): a paper page, a picture window, a case sheet on the part cards, captions
  in the bottom margin. Kept by the user's choice (17 Dec).
- **Picture style (the user, 17 Dec 2026): the series style, realistic documentary stills as in EP46.** A first set of
  hand-coloured aquatints was refused and made again; those files are not used and are in the Drive trash.

## Pictures that needed repair
- 011 (rain gauge): came back as a modern lamp post; made again with a sentence of exclusions.
- 018 (sunspots): came back as an old film frame. The gate is cut off (`CROP` in `tools/sheet.py`) and the sky is carried
  140 px further up (`PADTOP`) so that the sun stays whole while the camera drifts. It keeps a film grain and one faint
  vertical scratch that the other pictures do not have.
- 023 (Java, April 1815): a Dutch flag over the fort; cut below the flag.
- 035 (Madras sea front): asked for with "a bare flagstaff with no flag"; came back so.

## Faults found in frames of the renders on 18 Dec, and mended
| Clip | Fault | Mend |
|---|---|---|
| N05 | The label of the `peak` drawing ("மூணுல ஒரு பங்கு காணாம போச்சு") ran out of the picture window | Two lines (a `\|` in the table breaks the label) |
| N06 | `veil` drawing: the ash label ran out of the window, and the sulfur label lay over it | The ash label stands on three short lines and leaves with the ash before the sulfur label comes; the sulfur label stands right of the rays |
| N06 | The pair plate of the 2019 study was small and high in the window (long words as the "number") | The numbers are "100×" and "1.5 – 3×"; the words stand under them |
| N07 | The freezing line of the thermometer struck through the reading "33 புதன்" | The line stops at the tube |
| N07 | The name வங்காளம் on the chart lay half under the number card | The name stands to the right of the card |

N05, N06 and N07 were rendered again and the mended moments were looked at in the new renders.

## Checks run
- `script/align.py`: 0 of 57 lines flagged.
- `tools/caplines.mjs`: 0 of 181 captions over two lines. `tools/lint_empty.mjs`: no plate stands empty over 2 s.
- `tools/statwidth.mjs`: 0 number cards too wide; 4 chips too wide for one slip, cut in two by the generator and looked at.
- `tools/platecheck.mjs`: 51 words flagged, none a fault (separators, units, source labels, other grammatical forms of a
  spoken word, and since 18 Dec the line-break marks and "100×", "3×", "முதல்" of the mended plates).
- `tools/overlap.mjs` is EP46's tool (it reads a file this film does not have) and was not run.
- Frames looked at: N01 15; N02 9; N03 15; N04 15, then 12 after the mend of 018; N05 19, then 6; N06 17, then 9;
  N07 19, then 9; title and end card; 18 of the joined film (the joints, the first seconds of the parts, the end card).
- The joined film was decoded from start to end: no error.

## Not checked (also in PUBLISH.md, section 5)
- Nobody listened to the narration. The text sent for N02 was not compared word for word with the script. Years were
  sent with a hyphen before the suffix; how that sounds is unheard.
- No clip was watched from start to end.
- No specialist has read the script; the facts come from search extracts (`FACT_SHEET.md`).
- The frost at Madras: Goldingham's register was not seen; the film says so and pictures no frost.

## How the film went to Drive (286 MB; the connector's upload stops at 100 MB)
The relay of `../nk-ep45-silkroad/tools/relay/README.md`: 4 pieces of 97,517,568 bytes in one temporary commit, one push
(about 45 s), edge function `ep47-relay` on the Supabase project `ep23-drive-relay-temp`, one `execute_query` call with
`ch` = 16777216 (9.9 s in the function, no 429). Afterwards the function was deleted and the branch put back to the
commit before the pieces.

## After a workspace reset
The workspace was reset before this turn (only the pushed branch and Drive survived). Recovery: fetch and fast-forward
the branch, `bash tools/setup.sh`, download the zips and clips of the Drive folder with the connector (they land in
`<repo>/google_drive/`, which is not committed), `bash tools/restore.sh`.
