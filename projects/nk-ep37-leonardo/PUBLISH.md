# EP37 publish sheet (DRAFT: the film is not finished)

**லியோனார்டோ டா வின்சி · ஏழாயிரம் தாள்கள் · அவர் கையால் எழுதிய பன்னிரண்டு வரிகள்** (Leonardo da Vinci · seven thousand pages ·
twelve lines written in his own hand) · நிலவன் கதைகள் · 1920×1080, 30 fps · about 70 min 40 s

> **State of this sheet (11 Dec 2026, Turn 10).** All 54 clips are rendered and the film is joined, but **the joined film
> and the clips N47, N48, N49 are not on Drive yet**: the upload tool refused uploads in that turn (rate limit). Until they
> are uploaded they exist only on the work machine, which can be emptied between turns; then they have to be made again. Where this sheet and `STATUS.md` disagree about what is rendered,
> `STATUS.md` is right.

Topic as given: "Leonardo da Vinci: The Genius Who Defined the Renaissance | Full Documentary", 60+ minutes. Leonardo left more
than 7,000 pages of notes and almost nothing in them about himself. In a few margins he wrote a dated line: a work begun, an
arrival, a death, a departure. The film reads the life through twelve such lines, in order of time. Each chapter opens on the
line itself, with its date and the manuscript that holds it, and then tells what stood round it: papers of the time, the
works, and what later writers added. The first line is his grandfather's, written on the night he was born; the film says so.
An afterword follows the papers after his death. Every statement carries a tag that says what kind of knowledge it is.

How the film was made, turn by turn, and every Drive id: `STATUS.md`. Facts, sources, what was read and what is known only at
second hand, and what the film does not do: `FACT_SHEET.md`. The form and the chapters: `OUTLINE.md`. The whole narration:
`SCRIPT_TA.md`.

## 1. The film file

**The film is joined but not yet on Drive** (see the note at the top).

| | |
|---|---|
| File | `EP37_Leonardo_FULL_1080p.mp4` |
| Length | 1:10:40 (4,240.5 s) |
| Size | 2,594,266,812 bytes (2.42 GiB) |
| md5 | `3fe15dcbbcd4f74b8686fa95322bdcf4` |
| Picture | H.264, 1920×1080, 30 fps, yuv420p, 127,215 frames |
| Sound | AAC 192 kbit/s, 48 kHz stereo; **−14.7 LUFS** integrated, true peak −2.9 dBFS, loudness range 3.3 LU |
| Drive link | not uploaded yet |

Checked on the joined file: the stream data above; picture and sound have the same length (4,240.50 s and 4,240.52 s); the
length equals the sum of the 54 clips; one still frame at the start of each of the 13 chapters (each chapter card is where
the chapter list in section 3 says), and four more (opening, title, last plate, end card). Loudness was measured over the
whole file. A first join measured −14.4 LUFS but a true peak of −0.2 dBFS, so the limiter was set lower and the film joined
again; it is 0.7 below the target of −14 LUFS, which YouTube plays as it is.

What exists: the narration (52 clips and the end card, 68 min 32 s of voice), the title card, the end card, and the clips
listed as rendered in `STATUS.md`, each uploaded to the Drive folder `EP37_Leonardo` as `EP37_clip_<name>.mp4`. Four clips
were rendered twice (N22, N24, N45, N51): the valid file is the one ending `_v2`; the older file of the same clip is out of date. The film
is the 54 clips joined in the order N01, TITLE, N02 … N52, END with `tools/join.sh` (H.264, 1920×1080, 30 fps,
4 to 6 Mbit/s; the picture is not encoded again in the join; the sound gets one gain for the whole film and a peak limiter).

**What was not done: nobody has watched any clip or the film from beginning to end, and nobody has listened to the
narration or to the joined sound.** Each rendered clip was checked on six still frames only, the joined film on seventeen.

## 2. Upload settings

| Setting | Value | Why |
|---|---|---|
| Altered or synthetic content ("AI use") | **Yes** | 98 of the 185 pictures are realistic generated scenes (Florence, Milan, workshops, a hand at a desk) that can be taken for photographs or period paintings; the narration is a synthetic voice |
| Audience | **Not made for kids** | A 70-minute biography for adults; it tells of a sodomy accusation (1476), a murder in a cathedral (1478), a hanging (1479) and the dissection of bodies |
| Age restriction | Not asked for, **but see the three points below the table** | Nothing violent is shown. The anatomy chapter shows Leonardo's own drawings (bones, muscles, the heart, the foetus in the womb) as museum reproductions. Three reproductions show unclothed figures: the Vitruvian Man, Michelangelo's David and the copy of his bathers cartoon. One shows a dead man: Leonardo's own pen sketch of the hanged Bernardo Baroncelli (1479), on screen for about 35 s in N09 |
| Title | லியோனார்டோ டா வின்சி: ஏழாயிரம் தாள்கள், அவர் கையால் எழுதிய பன்னிரண்டு வரிகள் | The title on the film. It says what the film does. It does not use the given topic's "the genius who defined the Renaissance": the film tests that word (what he made, and what he left unfinished and unpublished) and does not claim it |
| Thumbnail | The hand writing at the desk with the bowl of soup beside it, or the open notebook; **not** the Mona Lisa, **not** the Vitruvian Man, the David or any anatomy drawing, no generated face presented as Leonardo, no word such as "ரகசியம்" (secret) or "மர்மம்" | The film contains no secret and no code. A nude figure or a dissection drawing in a thumbnail can limit the video even where the same picture inside the film is fine. A generated "portrait of Leonardo" would be a made-up likeness of a real person |
| Comments | Default | Nothing in it calls for holding comments |
| Uploads that day | This film only | `YOUTUBE_POLICY.md`, section 14 |

Three points that only you can decide (they were put to you three times; the film was made with these defaults):

1. **Leonardo's works are shown as reproductions of the real thing, with the collection named on screen.** Nothing of his is
   imitated by a generated picture, and the Mona Lisa is never drawn.
2. **The accusation of 1476 is told plainly, from the court record** (N07): an unsigned note in one of the city's complaint
   boxes named four men and a youth of 17; the case came up twice and both times they were released on condition that no
   further complaint came. The film says that nobody knows whether the complaint was true or was aimed at the Medici
   family, and draws no conclusion about his life from it.
3. **The Vitruvian Man is shown whole, for a few seconds** (N15), as are the copy of Michelangelo's bathers (N31, and again in N34) and the David (N31, about 10 seconds). If you want
   none of the three in the film, say so before the join: N15, N31 and N34 can be rendered again with a crop.

## 3. Description (adapt it, and fill the brackets)

```
லியோனார்டோ டா வின்சி ஏழாயிரத்துக்கும் மேல தாள்கள் எழுதி வெச்சுட்டு போனார். பறக்கற இயந்திரம், இதய வால்வு, நீர்ச்சுழல், எல்லாம் அதுல இருக்கு. தன்னைப் பத்தி மட்டும் கிட்டத்தட்ட ஒண்ணுமே இல்ல.

ஆனா சில இடங்கள்ல, தாளோட ஓரத்துல, தேதி போட்டு ஒரு வரி எழுதியிருக்கார்: ஒரு வேலையைத் தொடங்கின நாள், ஒரு ஊருக்கு வந்த நாள், அப்பா இறந்த நாள். இந்த படம் அப்படிப்பட்ட பன்னிரண்டு வரிகளை வரிசையா படிக்குது. ஒவ்வொரு வரியையும் சுத்தி அன்னைக்கு என்ன நடந்ததுன்னு அந்தக் காலத்து ஒப்பந்தங்கள், வரிக் கணக்குகள், கடிதங்கள் சொல்றதை வெச்சு சொல்லுது. முதல் வரி அவரோடது இல்ல: அவர் பிறந்த இரவு தாத்தா எழுதினது.

திரையில ஒவ்வொரு வாக்கியத்துக்கும் மேல அது எந்த வகைன்னு ஒரு குறி இருக்கு: அவர் கையெழுத்தில் · ஆவணத்தில் உள்ளது · பதிவான உண்மை · பிற்கால எழுத்தாளர் சொல்வது · எங்க வாசிப்பு.

அத்தியாயங்கள்
0:00 தொடக்கம்: ஆறிப்போற சூப்
1:35 வரி 1 · எனக்கு ஒரு பேரன் பிறந்தான் (1452)
4:35 வரி 2 · பனி மாதா திருநாள், ஆகஸ்ட் அஞ்சு (1473)
8:42 வரி 3 · ரெண்டு கன்னி மரியாக்களைத் தொடங்கினேன் (1478)
13:42 வரி 4 · ஓவியத்திலும் என்னால் முடியும் (சுமார் 1482)
19:08 வரி 5 · இந்த புத்தகத்தைத் தொடங்கினேன்; குதிரையை மறுபடி தொடங்கினேன் (1490)
24:52 வரி 6 · குடிச்சுட்டு இருந்த ஒருத்தர் கோப்பையை வெச்சுட்டுத் திரும்பறார் (சுமார் 1494)
31:41 வரி 7 · டியூக் நாட்டை இழந்தார் (1499)
38:37 வரி 8 · அரண்மனையில் வரையத் தொடங்கினேன் (1505)
46:39 வரி 9 · பெரிய பறவை தன் முதல் பறப்பை எடுக்கும் (சுமார் 1505)
51:04 வரி 10 · இவ்வளவு இனிய மரணத்தின் காரணத்தைக் காண (1507–08)
57:21 வரி 11 · மிலானிலிருந்து ரோமுக்குப் புறப்பட்டேன் (1513)
1:01:54 வரி 12 · எட்செட்ரா. ஏனென்றால் சூப் ஆறிப்போகிறது (1518)
1:06:38 பிறகு: அந்தத் தாள்களுக்கு என்ன ஆச்சு

ஆதாரங்கள்
[List a source only if you have opened it yourself. What the film really used is in the paragraph under this box.]
- J. P. Richter, "The Notebooks of Leonardo da Vinci" (1888): அவர் குறிப்புகளோட ஆங்கில மொழிபெயர்ப்பு
- Charles Nicholl, "Leonardo da Vinci: The Flights of the Mind" (2004)
- Royal Collection Trust: வின்ட்சர் உடற்கூறு வரைபடங்கள் பத்தின பட்டியல் குறிப்புகள்
- British Library: Codex Arundel (Arundel MS 263)
- Giorgio Vasari, "Lives of the Artists" (1550, 1568): படத்துல "பிற்கால எழுத்தாளர் சொல்வது"ன்னு குறிச்ச இடங்கள்
- Wikipedia: "Leonardo da Vinci", "Virgin of the Rocks", "The Last Supper (Leonardo)", "The Battle of Anghiari" (2026 டிசம்பர் 10 அன்று படித்தது)

அவர் கையெழுத்து வரிகள் எல்லாம் வெளியான ஆங்கில, இத்தாலிய படியெடுப்புகள்ல இருந்து பேச்சுத் தமிழுக்கு மாத்தி, சுருக்கினது. மூலக் கையெழுத்துப் பிரதிகளை நாங்க படிக்கல.

ஓவியங்கள், வரைபடங்கள், குறிப்பேட்டுப் பக்கங்கள்
லியோனார்டோவோட படைப்புகள் எல்லாம் உண்மையான படைப்புகளோட மறுபதிப்புகள்; ஒவ்வொண்ணுக்கும் கீழ அது இருக்கற அருங்காட்சியகம் அல்லது நூலகத்தோட பேர் இருக்கு: Gallerie degli Uffizi (Florence); Musée du Louvre, Institut de France (Paris); National Gallery, British Library, British Museum, Victoria and Albert Museum, Royal Academy of Arts (London); Royal Collection Trust (Windsor); Biblioteca Ambrosiana, Biblioteca Trivulziana, Santa Maria delle Grazie (Milan); Biblioteca Reale (Turin); Gallerie dell'Accademia (Venice); Pinacoteca Vaticana; Biblioteca Nacional de España (Madrid); National Gallery of Art (Washington); State Hermitage Museum (St Petersburg); Czartoryski Museum (Kraków); Szépművészeti Múzeum (Budapest).
Michelangelo's David (photo): Commonists, CC BY-SA 4.0, via Wikimedia Commons
[after the files are replaced: one more line for each photograph that has a photographer and a licence, in the same form.]
பதிமூணு குறிப்பேட்டுப் பக்கங்களோட படம் எங்களுக்குக் கிடைக்கல. அந்த இடங்கள்ல பக்கத்தை வரைஞ்சு காட்டாம, அதோட வாசகத்தை மட்டும் திரையில போட்டிருக்கோம் ("வாசகம் மட்டும்").

இந்த படம் எப்படி செய்யப்பட்டது
மேலே உள்ள ஆதாரங்களை வச்சு இந்த சேனலுக்காக எழுதப்பட்டது. [இங்கே உங்கள் பங்கு: எழுதியது / சரிபார்த்தது யார்] ஊர்கள், பட்டறைகள், மேசை, கைகள் மாதிரியான காட்சிகள் AI வச்சு உருவாக்கின விளக்கப் படங்கள்; அவை அந்தக் காலத்து ஓவியங்களோ புகைப்படங்களோ இல்ல. எந்த உண்மையான மனிதரோட முகமும் உருவாக்கப்படல. லியோனார்டோவோட எந்தப் படைப்பும் AI வச்சு பின்பற்றி வரையப்படல. குரல் செயற்கைக் குரல்.
```

**The source lines, as they were really used.** No manuscript was read in the original. Wikipedia's article on Leonardo was
read whole. Richter was read for five numbered notes. Nicholl's book was read as extracts of about a dozen chapters on a
free-reading site, not as a whole. The Royal Collection Trust's and the British Library's pages were read for single
sheets. Vasari was not read as a text: his stories come through Wikipedia and Nicholl. Many dates and wordings were first
written from memory and then looked up; the rows that were never looked up are named in section 4. `FACT_SHEET.md` lists the
source and the doubt for every clip.

**The count of pages.** The film says "more than 7,000 pages survive" (N01, N50, end card). Sources differ, and
Wikipedia gives a higher figure, which counts sheets and fragments differently. "More than 7,000" is the cautious
form. The estimate that three quarters or more were lost is one scholar's and is said as such.

## 4. Before pressing publish

- **Nobody has watched the film, and nobody has listened to the narration.** Watch it once with the sound on; it takes 70
  minutes and nothing replaces it. A Tamil speaker should listen for the names: லியோனார்டோ, வின்சி, பியரோ, ஃபிரான்செஸ்கோ,
  வெரோக்கியோ, உஃபிட்சி, ஜினேவ்ரா, லுடோவிகோ ஸ்ஃபோர்ஸா, செசிலியா, சலாய், பண்டெல்லோ, மான்டுவா, வெனிஸ், போர்ஜியா, இமோலா,
  உர்பினோ, மாக்கியவெல்லி, பீசா, ஆர்னோ, மைக்கலாஞ்சலோ, தாந்தே, லிசா, லூவ்ர், வசாரி, ரஃபேல், ஜூலியானோ, மெல்சி, க்ளூ, அந்தோனியோ,
  வின்ட்சர், அருண்டெல், மாட்ரிட், ஃபெராரா; and for the numbers and dates, which are spoken in full.
- **Replace the reproduction files before publishing.** The 74 files came from an image search (print shops, blogs, news
  sites, Wikimedia Commons). The works are in the public domain; the files are not all free to use.
  - **068** (the Last Supper) and **073** (the convent after the bombing of 1943) were replaced on 11 Dec 2026 by
    public-domain files: 068 is the Wikipedia copy (960 px) of a plain reproduction of the painting, 073 is the Wikimedia
    Commons photograph "Santa Maria delle Grazie (Milan) - bombardamento del 1943.jpg" (photographer unknown; tagged public
    domain in Italy and in the United States). Both are small: 068 should be exchanged for the full Commons file. 073 shows
    the church, the cloister and the refectory side in ruins; the protected wall itself is not in the picture, although the
    voice speaks of the sandbags and the scaffold while it is on screen (N24, from about 0:20 to 0:40 of the clip).
  - 38 of the 74 rows in `shots/works.tsv` carry the word PLACEHOLDER, "low resolution" or "replace" in their note: 004, 017,
    023, 027, 034, 037, 044, 050, 053, 062, 068, 076, 079, 094, 103, 104, 108, 111, 112, 116, 124, 127, 131,
    137, 140, 142, 143, 151, 152, 153, 154, 161, 162, 164, 173, 180, 181, 183. The note says what to take instead.
  - Photographs of things that are not flat (the David 092, the Sistine ceiling 142, Clos Lucé 159, the tomb slab 183):
    only a Commons file with a licence that allows commercial use, with the photographer credited in the description.
    142 and 183 are still files from web articles. No Commons photograph of the tomb slab was found by search.
  - **The David (092, N31, about 10 seconds: seen in the frames at 12 s and 20 s of the clip).** The file is the Commons photograph by the user "Commonists", CC BY-SA 4.0 (read
    on its file page): the description must carry "Photo: Commonists, CC BY-SA 4.0, via Wikimedia Commons". Separately, and
    from memory, not looked up: Italian heritage law asks for permission and a fee for commercial use of images of the
    David, and the Galleria dell'Accademia has taken publishers to court over it. On a monetised channel the safer course
    is to leave this picture out (the line then holds the copy of the bathers).
  - Exchanged on 11 Dec 2026 for Commons or library files, nothing left to do: 091 (copy of Michelangelo's bathers,
    1689 px), 118 (Lilienthal, Library of Congress), 177 (title page of 1651, a university scan).
  - The Royal Collection Trust claims copyright in its photographs of the Windsor drawings (18 files). Wikimedia Commons
    hosts them as public domain. This is a known disagreement; the choice to use them is yours.
  - How to replace one: put the new file in `works/src/` under the same number, correct the row in `works.tsv`, run
    `$PY tools/mat.py <number>`, render the clips that show it again.
- **Fourteen pictures are not exactly what the shot list asked for.** The credit on screen says what the file really is
  (`shots/credits.json`). The ones a careful viewer could object to:
  - 137 (N43) and 140 (N44): the voice reads a dated note; the picture is another double page of the same notebook.
  - 053 (N18): a page of Codex Forster III, not the page with the note "Caterina came". 181 (N50): two pages of Codex Madrid I that do not
    face each other, from a facsimile seller.
  - 104 (N35): Vasari's title page of 1568, not of the first edition of 1550.
  - 108 and 116 (N36, N39): the same page of the Codex on the Flight of Birds; its folio number was not confirmed.
  - 122, 125, 136: Windsor sheets near the ones named, with their own numbers credited. 151, 152: Deluge drawings whose
    numbers were not confirmed. 112: the parachute detail only. 142: part of the Sistine ceiling.
- **Thirteen notebook pages have no picture.** Their lines show a plate with the words and a source line ending "வாசகம்
  மட்டும்" (text only): N18, N20, N25, N28, N33, N37, N45 (three), N46, N48 (two), N49. Nothing was drawn in place of a page.
  The source lines on these plates and on four others (Codex Atlanticus in N03 and N12, Paris Manuscript G in N04, Paris
  Manuscript C in N16) name the manuscript as the literature gives it; the folio was not checked against the page.
- **Doubts in the recorded text.** A wrong one means recording that clip again and rendering it again.
  1. **N30: "the full-size cartoon must be finished by the end of next February".** The resolution of 4 May 1504 allowed either the finished cartoon
     or painting begun on the wall by that date. The film gives the first half only.
  2. **N30: "the state secretary who signed the agreement: Niccolò Machiavelli".** He witnessed it as a secretary of the
     chancery; "signed" is close, "countersigned" would be exact.
  3. **N17: "since ancient Rome nobody in western Europe had cast a bronze so large".** A judgement, not looked up.
  4. **N11–N17: Ludovico is called "the duke"** from N13 on. He ruled Milan as regent for his nephew and became duke in 1494.
     N11 says "the one who runs it"; the later clips simplify.
  5. **N12: "no gold, no halos"** is true of the Louvre version of the Virgin of the Rocks; the London version has halos,
     thought to be later additions. The line is spoken over the Louvre panel.
  6. **N06: fingerprints in the paint of Ginevra de' Benci**: from memory, not looked up.
  7. **N05: the wording of the painters' company ledger of 1472**: from memory.
  8. **N04: the copper ball**, 27 May 1471, about 2.5 m: one source gives 1469, others give 2.3 m.
  9. **N38: the roof note** ("board up the upper room… they will not see you from the cathedral dome"): the wording was
     confirmed; the folio was not. **N38: Borelli (1680)** was not looked up.
  10. **N41: two Windsor wordings** (the reader put off by his stomach; "this winter of 1510 I expect to finish all this
      anatomy"), **N43** and **N14** (the city on two levels; the court festival): from memory, shortened.
  11. **N01: "not one line about the Mona Lisa" in the notebooks**: the standard statement, not checked against an index.
  12. **N49: the pen-trial phrase "tell me if anything was ever done"**: from one secondary source.
- **Lines "in his hand" are our Tamil, shortened**, from published English or Italian readings. Each plate says so. The
  "smoke" sentence in N36 is tagged "in his hand" although it comes from the treatise that Melzi compiled from his notes.
- **Two cross-references to watch for in the edit:** N08 says of the sheet of 1478 "'I began', and a paid job never begun";
  N51 answers it. N43 says "that 'later' never came". Both must still make sense when the film is watched in one sitting.
- **The pictures** (98 generated; rules: no face of a real person, no imitation of his works or of a manuscript page, no
  body for the anatomy chapter, no violence, no writing). All were looked at on reduced sheets, not one by one at full size.
  What a viewer may notice:
  - Figures stand for Leonardo, Verrocchio, Salaì and others and are seen from behind, far off, or as hands. None is a
    likeness.
  - Towns are "of the kind": Florence with its dome and Milan are recognisable; Vinci, Imola, Amboise and others are invented
    views in the right landscape. Italian houses were asked for in brick and plaster with low tile roofs; 084 was remade
    because it came out with northern timber houses.
  - Four short lines keep the picture of the line before on purpose (N03, N04, N33, N40; 37 s in all).
  - N16 (Salaì at supper) and N20 (the notes for the Last Supper): a tablecloth with spilt red wine. The pictures were
    asked for as spilt wine beside broken cruets (N16) and an overturned cup (N20, where the voice speaks of the cup being
    knocked over); on a small screen the stain can be taken for something else.
  - N19, last line ("in those same years the duke gives him a wall"): the Lady with an Ermine is shown again, as the
    duke's other commission of those years; the wall itself comes in N20.
  - N51 (the woodpecker): the film shows a cut-out window of the picture, because the full picture has two walkers with
    modern rucksacks on the path behind the tree. The zip on Drive holds the full picture; do not use it uncropped.
  - N45 (Roman ruins): two small figures with crossbows far off stand for the "bird-catchers" of the note; N46 (the
    feast): a gilded lion stands in the hall, a stage figure, not the automaton reconstructed.
  - N38 ("in 2000 someone built it at that size and jumped"): the picture of a pyramid parachute with a figure hanging
    under it is generated. It is not a photograph of the jump of 2000 and is not labelled as one; the label on screen
    says "established fact", which is true of the jump, not of the picture.
  - N47 (the old man's hands): the picture is mirrored, so that the left hand holds the chalk and the right hand lies
    still, as the line says. N49 (a young hand folding the letter): the picture came back with lines of handwriting on the
    inside of the sheet; they were wiped by hand, and that side of the paper now looks smoother than the rest. It can be
    generated again and N49 rendered again if it shows.
  - N48 (the feast of June 1518): the canopy with stars, sun and moon follows the description of the feast; the manor and
    its timber-framed wing are invented. N49 (the procession with tapers): the dark castle on the hill is invented and
    does not look like Amboise. N47 (the castle above the river): it looks much like Amboise, but it is a generated picture,
    not a photograph; the photograph of Clos Lucé that follows it is real.
- **Known flaws left in:**
  - A reproduction can stay on screen for a long time where several lines speak about one sheet (in N05 the drawing of
    1473 stands for about 50 s, with one plate over it).
  - A plate sometimes stands with its title alone for two or three seconds before its first row arrives.
  - The credit line under a reproduction is small (18 to 24 px). It can be read on a monitor, hardly on a phone.
  - The sound of each clip was levelled by measurement, not by ear.
  - On the joined file nothing new was found in the seventeen frames looked at. The cuts between clips were not watched.
- **Policy check** (`YOUTUBE_POLICY.md`, section 14): the form (twelve lines in his hand), the opening (a moment of life:
  the sum broken off for the soup) and the closing (a plain fact: where that page is today) differ from EP35 and EP36, and
  the row is in `SERIES_LOG.md`. What only you can do: read the script (`SCRIPT_TA.md`), watch the film, write your role into
  the description, decide the three points in section 2, have the files replaced, and keep this the only upload of its day.

## 5. What is different in this film (for the series log)

| | EP35, EP36 | EP37 |
|---|---|---|
| Form | A ledger of handovers; one map and five pins | Twelve dated lines in the subject's own hand, read in order of time; the unit is a sentence, and the years between are uneven |
| Opening | An event; direct address | A moment of life: an old man breaks off a sum because the soup is getting cold |
| Closing | A reflection; a question to the viewer | A plain fact that answers the opening: where that page is today, and that the sum on it still ends in "etcetera" |
| Chapter cards | Ledger card; map card | Line card: "வரி n / 12", the line in Tamil, its date, the manuscript that holds it |
| Pictures | Generated stills only | Three kinds: 87 reproductions of real works and pages on a dark mat with the collection named; 98 generated scenes; plates drawn in code (documents, quotations, pairs of figures) |
| Tags | Six; five | Five: in his hand (47 lines), in a document (39), recorded fact (86), what later writers say (15), our reading (41); 3 lines carry none |
| Length | 9 min 45 s; 11 min 1 s | About 70 min 40 s, as asked (60+) |
| New rule | — | A plate may show only words the voice says in that line or the line before, plus a source line; a page that could not be found is shown as text, never drawn |

Same as before: the narration voice, generated stills with slow moves, captions at the bottom.
