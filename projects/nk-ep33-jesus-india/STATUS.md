# EP33 status

**Film:** இயேசு இந்தியாவுக்கு வந்தாரா? (Jesus in India: the lost years), asked for at 25–35 minutes.
**State:** finished. The film is joined and on Drive: `EP33_Jesus_India_FULL_1080p.mp4`, 843,047,634 bytes, 2,036.3 s (33 min 56 s),
md5 `a462fc2c792474888433800aa5e8662c`, https://drive.google.com/file/d/10OE97iHhfmkgMxu0_7V7WJkUe2p80SkD/view
(25 clips of narration, 163 lines; 67 pictures; 27 rendered clips). What to do before publishing: `PUBLISH.md`.
Nobody has watched the film from beginning to end or listened to the narration.

## Done

Turn 1 (8 Dec 2026):
- Project made from EP32's code; script (`script/ch00.mjs`–`ch03.mjs`), form and tags in `script/script.mjs`, `OUTLINE.md`.
- Sources read: Notovitch's own text (chapters I–VII and the journey), Müller 1894, Douglas 1896 (`FACT_SHEET.md`).
- Narration N01–N10; pictures 001–010; row in `projects/SERIES_LOG.md`.

Turn 2 (8 Dec 2026):
- Narration N04 again (corrected sentence) and N11–N19: N01–N19 recorded, 1,473.6 s, aligned (125 lines, 0 flagged).
- Pictures 011–020 made, looked at (all usable; nobody shown as Jesus; people from behind or far away), uploaded.
- Second source check, N18–N25 (`FACT_SHEET.md`): three corrections (N19 one phrase, N21 two sentences).
- Film code is now this film's: `film/reg.mjs` (walnut and ochre; plates `shelf`, `book`, `qa`, `chain`, `name`, `dots`, `trail`,
  `map`, and the kept `line`, `cards`, `quote`, `list`, `bars`), `film/gen.mjs` (shelf card for each chapter), `film/title.mjs`.
- `script/fx_table.mjs` for N01–N12; every plate of N01–N12 checked on stills (`tools/platestill.mjs`) and corrected.
- Shot list extended to N12 (41 rows).
- Rendered and looked at on frame sheets: TITLE, N01, N02, N04, N05 (kept, on Drive) and N03 (to render again once picture 008 is remade).

Turn 3 (8 Dec 2026):
- Narration: N19 again (corrected phrase), N20–N25, END. All 25 clips and the end line recorded: 1,956 s of voice with END;
  `script/align.py` over all clips: 163 lines, 0 flagged. `narration/end.json` written from the pauses of `END.mp3`.
- Pictures 021–029 and the second 008 (a round-hulled Roman merchant ship; the first, with a dragon prow, is `out/old/008_first.jpg`).
- `script/fx_table.mjs` for N13–N25 (56 plates; `trail` and `bars` now used); every plate seen on stills and corrected
  (texts shortened, the Thomas map replaced by a list, the `trail` date column widened). `lint_empty.mjs`: no plate empty over 2 s.
- Shot rows for N13–N25: 26 new pictures (042–067) and 13 reuses of earlier pictures (`reuse`, `after` in the table). 67 rows.
- `film/end.mjs` rewritten for this film (the long shelf: empty from about AD 30 to 1894, then the six books); seen on stills.
- Rendered and looked at on frame sheets: N03 again (with the new 008), N06 (faulty picture, see below), N07, N08, END.

Turn 4 (8 Dec 2026):
- Picture 021 made again (the 1893 hall with drapery and garlands, no flags; a small orange-robed speaker far away on the stage,
  no face) and pictures 030–038 (objects, doors, streets, a village: no holy figure, no signboard). All ten looked at.
- Rendered and looked at on frame sheets: N06 again (with the new 021), N09, N10, N11. All four kept and on Drive.
- Third source check (`FACT_SHEET.md`, "Third check"): six points of N11, N19, N20, N22, N24 compared with reference pages; all hold,
  no change to the script.

Turn 5 (8 Dec 2026):
- Pictures 039–048 made and looked at (a palace gate with an empty cart, a camel caravan, a scriptorium desk, a writing table, a
  monk in ochre from behind before a Ladakh monastery, a pony caravan, a monk from behind at the book shelves, two piles of
  sheets, an easel on a roof, a camp of tents): nobody singled out as a holy figure, no face, nothing readable.
- Fourth source check (`FACT_SHEET.md`, "Fourth check"): the six points that were still open (N12, N15, N17, N19, N21, N23). All hold;
  one plate of N21 now says the Tibetan texts came "mainly" from Sanskrit. No change to the spoken script.
- N12's four plates seen again on stills before the render (the name chain, the dot, the six forms of the name, the two branches).
- Rendered and looked at on frame sheets: N12, N13, N14, N15. All four kept and on Drive.
- `tools/fs.sh <clip> <name>`: the frame sheet of a rendered clip in one command.

Turn 6 (8 Dec 2026):
- Pictures 049–058 made and looked at. In 049 (a monk holding out a wrapped book) two wall hangings showed a small seated figure;
  both were blurred to dark cloth (`out/old/049_first.jpg` is the first version; the zip B06 holds the corrected one).
- Rendered and looked at on frame sheets: N16–N21. Three were rendered a second time after their sheets:
  N16 (one caption stood on three lines and climbed into the plate; it is now set smaller: `SMALLCAP` in `film/gen.mjs`),
  N19 (the chapter card said "1981–1988"; the three studies are of 1983, 1985 and 1988, so it now says "1983–1988"),
  N20 (the head of the comparison table ran into the second column; shortened).
- `tools/caplines.mjs`: lists every caption that stands on more than two lines (one in 691; fixed).
- `PUBLISH.md` drafted (upload settings, description, what to check before publishing, the series-log table).

Turn 7 (8 Dec 2026):
- Pictures 059–067 made and looked at on one sheet (two oil lamps; three generated churches; a closed codex; a coin tray; copper
  plates; a Ladakh monastery from far away; Paris roofs). No figure, cross, statue or readable writing was made out. Zip B07.
- Plates of N23–N25 looked at as stills; N22–N25 rendered and looked at on frame sheets; none rendered twice.
- Joined with `tools/join.sh` (picture copied, not encoded again; sound +3.0 dB with the limiter: -14.0 LUFS, true peak -1.6 dBFS).
  The file decodes without an error (61,087 frames); twelve frames at the title and the chapter times show the title, the ten
  chapter cards in order and the end card.
- Sent to Drive through the relay (`tools/relay/README.md`): nine pieces, two pushes, four calls; Drive reports the same size and
  md5. The pieces were removed from the branch again and the edge function `ep33-relay` deleted.
- `PUBLISH.md` finished (section 1, final chapter times, the new pictures under "Known flaws").

## Not done

- Nobody has watched the whole film or listened to the narration (`PUBLISH.md`, section 4).
- Only Notovitch's text, Müller 1894 and Douglas 1896 were read themselves; everything else rests on reference pages
  (`FACT_SHEET.md`, third and fourth check).
- No thumbnail was made.

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. `bash projects/nk-ep23-hitler/tools/setup.sh` (toolchain; then `. /tmp/hfenv.sh`)
3. Download from Drive (table below) into `google_drive/`: the narration zip, the picture zips (B01 v2, B02, B03, B04, B05, B06, B07, R1) and
   the rendered clips. `bash tools/restore.sh` unpacks the `EP33_B*` zips and then the `EP33_R*` zips into
   `google_drive/ep33_pics/raw/` (so the remade 021 of R1 lands over the faulty one of B03), links `out/raw` and rebuilds `out/img`.
   Unzip the narration into `narration/`; move the clips to `out/renders/<clip>.mp4`.
4. `FX_STRICT=1 node script/build.mjs`, `python3 shots/expand.py`, `node film/gen.mjs <clip>` before a render
   (`node film/title.mjs`, `node film/end.mjs` only if those two are rendered again).

## Drive

| What | Id | Bytes |
|---|---|---|
| Folder `EP33_Jesus_India` | `11BQpO4im49YTC6AD6wcf-0fE-bNeEK1h` | |
| **`EP33_Jesus_India_FULL_1080p.mp4` (the film; md5 `a462fc2c792474888433800aa5e8662c`)** | `10OE97iHhfmkgMxu0_7V7WJkUe2p80SkD` | 843,047,634 |
| `EP33_narration_N01-N25_END.zip` (current: all clips, END, `align.json`, `end.json`) | `1Lpz_DhFABU1YFV_gqlHrH6fHIc6lgKnm` | 15,751,405 |
| `EP33_narration_N01-N19.zip` (superseded: old N19) | `1GVm0TRCBLedIfxAMYi2Tk8Z7kfdiZB3l` | 11,802,248 |
| `EP33_narration_N01-N10.zip` (superseded: old N04) | `1L0HtWzk-4cV9QS7-G8B_FxqUuNFMydRC` | 5,837,371 |
| `EP33_B01_images_001-010_v2.zip` (current: second 008) | `1Zjn15G_-yM_7083Z5Z9XZdJbgw6a4Imj` | 2,322,110 |
| `EP33_B01_images_001-010.zip` (superseded: first 008) | `1B-3YKI2J3_NF-XxssSaFGeh9AKPUhH73` | 2,376,935 |
| `EP33_B02_images_011-020.zip` | `1jnHyIUkM-b8SD0ShKz3TNqYx8yNdD_KR` | 2,411,924 |
| `EP33_B03_images_021-029.zip` (021 is the faulty first version) | `1h9rlva82uOeh3TUdMYJcVEhTYLkdSR_-` | 2,248,280 |
| `EP33_B04_images_030-038.zip` | `1nSfGvSZOAIRqpNhcQnOjg3ouUySFPyeb` | 1,840,898 |
| `EP33_B05_images_039-048.zip` | `13s16i0BdO6P0qtZTpwGTgknvB0aaUJa7` | 2,052,055 |
| `EP33_B06_images_049-058.zip` (049 with the wall hangings blurred) | `15sDmxnd06mKAaAB_4PTFOLoML0iSw_fT` | 1,945,635 |
| `EP33_B07_images_059-067.zip` | `1R5jZflCV_kg8WYVzyJXvbBhTG-KS2Bnw` | 1,780,401 |
| `EP33_R1_images_021.zip` (the second 021; unpack after B03) | `1AQJBAwvqFAHkMhnF4wabSJFDZvrwSOt3` | 196,790 |
| `EP33_clip_TITLE.mp4` (9.0 s) | `1xc226kWIfxUX8RpFlv2drWp61YeWIEBy` | 1,531,931 |
| `EP33_clip_N01.mp4` (69.1 s) | `17E-4F0WfqYtekOSdHOycFl0BSW7-tYnP` | 38,997,191 |
| `EP33_clip_N02.mp4` (84.2 s) | `1r0BSSwz7d3GD6ewy7MBxuT_SUhp3oIS7` | 64,200,219 |
| `EP33_clip_N03.mp4` (73.4 s; second render, new 008) | `1ED4GQGdtgvlP8Dz5Dy0FVbWwGDEEeD7w` | 64,722,337 |
| `EP33_clip_N04.mp4` (74.9 s) | `1LZn4gCOlJn34Mc-8FwGZHX-9ii7hEFgc` | 47,184,697 |
| `EP33_clip_N05.mp4` (76.7 s; second render) | `1FXBa6rE81zgCToBAT7YKPUzqLOpMCD6H` | 59,067,152 |
| `EP33_clip_N06_v2.mp4` (70.4 s; current: second 021) | `1fSLoklCWDIVm8GNYf6M2or9KAsw66iEF` | 47,606,543 |
| `EP33_clip_N06.mp4` (superseded: faulty picture 021) | `1Ip-6VOpNNMY-0Hj5WO-EC-JvvAwSyCb0` | 58,686,607 |
| `EP33_clip_N07.mp4` (83.7 s) | `1rKEdgLxppcOAT8BwjsIo7oAfd2FZDLBR` | 41,787,073 |
| `EP33_clip_N08.mp4` (59.5 s) | `1pnoISM53J4huk5znph_bBAOVjwbYCfW0` | 28,235,680 |
| `EP33_clip_N09.mp4` (80.4 s) | `1lCYXY9UgROcglLWQq53qT8upqsRb41Ix` | 19,477,356 |
| `EP33_clip_N10.mp4` (82.4 s) | `1iVpgHusaoHz6wH6XdhzM1YRgbvUJIp39` | 26,296,286 |
| `EP33_clip_N11.mp4` (78.8 s) | `1_LsbD_BKtEGjH6gSmzSZfOal2wlseuJH` | 48,163,194 |
| `EP33_clip_N12.mp4` (92.7 s) | `12zEnalXLnHkfZLc0nzrXbyHhjDovNfHL` | 30,873,342 |
| `EP33_clip_N13.mp4` (92.9 s) | `105GSgy-nK8SZPxoGNl76vU02YPNkdoHq` | 21,729,082 |
| `EP33_clip_N14.mp4` (83.7 s) | `1yC2Vx48k7iO6uAMfnXtLUm4UtVoP29Is` | 26,098,746 |
| `EP33_clip_N15.mp4` (86.1 s) | `1TcgaN2Y_UXY2yqoSpHyjB-sI_voAkOjO` | 14,880,001 |
| `EP33_clip_N16_v2.mp4` (79.2 s; second render) | `1kjcmodh8WF_5kjWg5z7jOtyMyx1DuNSS` | 22,781,788 |
| `EP33_clip_N17.mp4` (78.8 s) | `196GpCUkBTtAQuka8505EWi3FFa6yqjRd` | 31,176,556 |
| `EP33_clip_N18.mp4` (86.2 s) | `17ksE3oxhKRDYcMZFrKwYnx0vkzgeqsxL` | 18,578,909 |
| `EP33_clip_N19_v2.mp4` (94.8 s; second render) | `1QYN0ivooCp0R-wIRJ2HyTroo1XmMKn9B` | 19,348,881 |
| `EP33_clip_N20_v2.mp4` (57.3 s; second render) | `1W0dXmT1AQoEWQMGSXKQFWig6FXt6MYc7` | 20,416,937 |
| `EP33_clip_N21.mp4` (77.5 s) | `1cL6-XE1dqXHHXRFDXfCXhrEX3qzXzUND` | 14,683,610 |
| `EP33_clip_N22.mp4` (83.6 s) | `1Xl1W8pZuSedEW5nnsy5OuT8JhSpBUxaM` | 18,739,432 |
| `EP33_clip_N23.mp4` (90.7 s) | `1UJtg910SjG2LGMlNNSZkGeTxScy9ytk0` | 35,743,689 |
| `EP33_clip_N24.mp4` (88.8 s) | `1m610plzim0iqjan2NIygteipgzhMgwgT` | 34,783,610 |
| `EP33_clip_N25.mp4` (88.5 s) | `1onKEfbTXffRCFNKjAcBtRKBlk5T3hCHq` | 44,764,515 |
| `EP33_clip_END.mp4` (13.0 s) | `1QzpgrTZjuOlxKOC29BMIZXcaU3lINLfL` | 1,160,323 |

## Renders: what the frame sheets showed

- TITLE: the six books arrive in order, then the title over them. Kept.
- N01: pictures 001–003, the two number cards, the shelf plate, the three questions. Kept.
- N02: chapter card with the empty shelf, pictures 004–007, the age line, the Luke plate (marked "சுருக்கம்": a summary, not a
  quotation). Kept. Picture 004 reads as four very old books in the film: no remake.
- N03: the plates are right, but picture 008 shows a ship with a dragon prow (northern, not Roman). **Remake 008, then render N03
  again.** Picture 009 (dig with pottery and coins) is acceptable; the coins look silver where the line says gold.
- N04: chapter card with the first book, the title page plate, pictures 011–014, the list of what he brought. Kept.
- N05: first render opened with a title-page plate that stood for under two seconds; the plate was removed and the clip rendered
  again. Maps of the route "as the book tells it" (the zigzag through Punjab and Rajputana follows the book's order of places).
- N03 (second render): the new 008 reads as a Roman merchant ship; no black edge shows. Kept.
- N06: the shelf with one book, the 1890s reading room, the address list are right. **Picture 021 (the hall of 1893) is hung
  with flags of later times, India's of 1947 among them, and stands for about 25 s. Remake 021, then render N06 again.**
- N07: chapter card "போய் கேட்டவங்க", pictures 024–026, the Kanjur and Tanjur cards, Müller's two questions, the Leh letter. Kept.
- N08: pictures 027–029, the three Leh findings (came to Leh; treated at the hospital; for toothache), the date card, the list
  of how the statement was taken. Kept.
- END: the long shelf, empty from about AD 30 to 1894, the six books at its end, then the request to subscribe. Kept.
- N06 (second render): the hall of 1893 now has drapery and garlands and no flag; the speaker is a small orange figure far away.
  Reading room, the Vatican shelves, Hemis and the address list as before. Kept.
- N09: the lama's three answers (question and answer plate), the list of gifts, the "lies, lies, nothing but lies" quotation with
  its source line, the April 1896 card, pictures 030–031, and the first book's page filled in (seen by others: the lama's denial of
  1895; written before: nowhere before 1894). Kept.
- N10: chapter card with two books, the village (032), the second book's title page, the route map "as that book tells it", the
  three belief cards (Ahmadiyya, Muslims "the majority", Christians; note: the film does not say which is right), Srinagar (034). Kept.
- N11: the corner building (035), the signature book with the "500+" card marked as the Ahmadiyya books' figure, the name cards,
  the 1747 chronicle (marked summary), the line 1747 → 1890s, the caretakers' three statements, the door (038). Kept.
- N12: the palace gate and the empty cart (039; the prince is not shown), the caravan (040), Bodhisattva → Budasaf, the one dot
  and the two dots, the six forms of the name, the "Barlaam, Josaphat · in the list of Christian saints" card over the desk (041),
  the two branches of one story (Josaphat in Europe; Yuz Asaf at Srinagar), marked as the conclusion of the scholars. Kept.
- N13: chapter card with three books, the route map "as that book tells it" (Jagannath, Kashi, Nepal, Lhasa, then on), the list of
  what Dowling's book rests on (no monastery, no manuscript, read "in the Akashic records" by his own word), the third book's page,
  the table of towns in both books, "a book calls a book as witness", picture 043 with the Hemis card. Kept.
- N14: chapter card with five books (1922–1929), who Abhedananda was, the pony caravan (044), the fourth book put on the shelf,
  what his book says, the monk at the shelves (045, from behind), the title page, the "3 questions" card. Kept.
- N15: the three questions put to the swami's book (question and answer plate), 244 against 224 over picture 046, the two sides
  (doubters, believers) side by side, the two things that can be said for certain. Kept.
- N16: the fifth book on the shelf, what Roerich writes, his title page ("heard people talk; did not read the manuscript"; "at the
  monastery, at first a complete denial"), the line 1894 → 1925 with "30 years", the lama's words of 1895 from Douglas, picture 049
  with the "0" card (nobody says he read them). First render: one caption on three lines over the plate; rendered again.
- N17: chapter card with six books, the palm-leaf bundles (050), the king's ride (051, riders from behind), the passage (marked
  summary), what follows in the same part (Muhammad, the Mughal emperors, British rule: named only), the scholars' dating, the
  press (053) with the "Isa Masih" card, the two cards "a witness? when?". Kept.
- N18: the sixth book, the plate of three stories sewn into one, the two unrelated stories side by side, what came after 1983,
  the bookshop (055, plain covers), the whole shelf, the line AD 30 → 1894 "1,800 years: the shelf is empty". Kept.
- N19: chapter card "three tests", the three scholars, the list of tests, 40–70 years against 1,860, who wrote in the gap, Egypt
  against India, the silence on the Indian side. First render: the card said "1981–1988"; corrected and rendered again.
- N20: "test 2" card, the jar (057) with the 1945 card, where the Nag Hammadi books are today, the comparison table, who has to
  show the book. First render: the table head touched the second column; shortened and rendered again.
- N21: "test 3" card, the three things that do not fit (a "Jain god"; a Pali original at Lhasa, with "mainly from Sanskrit" on
  the plate; the style), the three tests failed, and what historians conclude. Kept.
- N22: the two lamps (059), the three sayings side by side, the two explanations, the chain "the story travelled, not the man",
  our reading in four lines. Kept.
- N23: "part 9" card with six books, the backwater church (060), the tradition in four lines (tagged belief · tradition), "not
  proven history", the Acts of Thomas, the codex (062), the Gondophares card, the three coin cards. Kept.
- N24: what the coins do and do not show, the ship (008 again), the Cosmas quotation (marked a summary), the copper plates (064),
  the comparison table of the two trails (the right column empty until "1894 · one French book"), pictures 065 and 066. Kept.
- N25: "part 10" card, the Paris street (reused), the two wishes, what the story really says of each, the count (2 sentences;
  1894), many searched, some wrote, 0 showed, Hemis from far away (066), Paris roofs (067) with "பாரிஸ் · 1894". Kept.
- Size: the 27 clips came to 843 MB (3.1 Mbit/s over the film), so the film was joined without encoding the picture again.
