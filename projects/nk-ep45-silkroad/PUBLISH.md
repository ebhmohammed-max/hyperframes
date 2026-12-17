# EP45 publish sheet

**பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்** (The Silk Road · what really travelled? ·
one map · eight loads) · நிலவன் கதைகள் · 1920×1080, 30 fps · 2 h 11 min 33 s

> **State (17 Dec 2026, ninth turn): THE FILM IS MADE AS ONE FILE, `EP45_SilkRoad_FULL_1080p.mp4` (2 h 11 min 33 s,
> 5.11 GB), and its upload to Drive did NOT finish (the eight part files are on Drive). It is NOT CHECKED BY A PERSON: nobody has watched it running or listened to the voice;
> every clip was looked at on about nine still frames. No source was read in full. Before publishing: watch it, and go
> through sections 4 to 13 (the doubts) and the brackets of the description.** Where the work stands: `STATUS.md`.

Topic as given: "The Real Impact of the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
The form and the plan of the eight parts: `OUTLINE.md`. Facts and doubts: `FACT_SHEET.md`. Sources and how each was
read: `RESEARCH_NOTES.md`. The narration so far: `SCRIPT_TA.md`. Pictures: `SHOTLIST.md`, `shots/works.tsv`.

## 1. The film file

**The film to publish: `EP45_SilkRoad_FULL_1080p.mp4`** (`bash tools/join.sh full`, 17 Dec 2026): the opening, the title,
the eight loads and the end card; 80 clips; **2 h 11 min 33 s** (7,892.9 s); 5,111,401,493 bytes; 1920×1080, 30 fps,
H.264, AAC 192k, 48 kHz; **−14.8 LUFS**, loudness range 3.4, true peak −3.1 dBFS; md5
`ff6385f4b6646a84052b30466023e350`. **Not on Drive yet.** Its upload stopped at
2.2 of 5.1 GB on 17 Dec: after the first 2 GB Google answered "429, Sorry…" to the relay and kept doing so for thirty
minutes of spaced tries. The upload session stays open until 24 Dec and can be taken up again (`STATUS.md`, "Not done
yet", item 5).
**Until then the film exists on Drive as the eight part files below, and they are the whole film:** the picture of the
parts is the same stream, cut at the load cards. To make the one file from them without encoding again, download the
eight files into one folder and run:

```
printf "file '%s'\n" EP45_SilkRoad_part{1..8}.mp4 > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy EP45_SilkRoad_FULL_1080p.mp4
```

(This join of the parts was not tried here; the sound of each part was encoded on its own, so listen across the seven
joints for a click.) The measurements above are of the file joined from the clips on the work machine.
Looked at: one frame at each of the eight chapter times and one of the end card (`out/sheets/full_chapters.jpg`); each
chapter time lands on its load card. The picture of the clips is copied, not encoded again, so what was seen on the
frames of each clip holds for the film.

Drive folder `EP45_SilkRoad`: https://drive.google.com/drive/folders/1bknrBbCfMIFB7tTX2FmR3XVWNOR5jqE4

The same film in eight part files (for looking through a part at a time; **do not publish them as the film**: only
part 8 carries the end card). Parts 2, 3, 5 and 7 were joined again on 17 Dec after 13 clips were mended (section 5
item 12); the older files of the same names are in the Drive trash.

| Part | File | Length | Size | Loudness | Link |
|---|---|---|---|---|---|
| 1 the name | `EP45_SilkRoad_part1.mp4` | 16 min 19 s | 700,380,064 | −14.9 LUFS | https://drive.google.com/file/d/1i_Go9nW_kHsyaHNG2KuUhPSkcr7EeW1K/view |
| 2 the merchants | `EP45_SilkRoad_part2.mp4` | 16 min 35 s | 584,014,389 | −14.7 LUFS (measured on the join before the mend; the sound is the same) | https://drive.google.com/file/d/1phNJesb1Yn7vkd-hs-_ZEwcQzcw_wOOC/view |
| 3 one religion | `EP45_SilkRoad_part3.mp4` | 16 min 21 s | 555,966,496 | −14.8 LUFS (as for part 2) | https://drive.google.com/file/d/1wB1ojfXiUDH3mRr2VQ29H14iy_pfHf8a/view |
| 4 many beliefs | `EP45_SilkRoad_part4.mp4` | 16 min 36 s | 606,183,705 | −14.9 LUFS | https://drive.google.com/file/d/1mgwtYSUdjPv5nyNnPGzRtrkXojIbE1md/view |
| 5 paper and numbers | `EP45_SilkRoad_part5.mp4` | 16 min 50 s | 598,046,813 | −14.9 LUFS (as for part 2) | https://drive.google.com/file/d/12mV2kVt877OL65D6YvJOc4jSgqPo6YcD/view |
| 6 crops and tools | `EP45_SilkRoad_part6.mp4` | 16 min 2 s | 662,290,463 | −14.8 LUFS | https://drive.google.com/file/d/1GqAtttNvAx7MtcWU_L_7NkN2DOv-YhUZ/view |
| 7 an empire and a disease | `EP45_SilkRoad_part7.mp4` | 16 min 9 s | 744,487,319 | −14.7 LUFS (as for part 2) | https://drive.google.com/file/d/1oeZzKRpgjv8k6B_gMD-j-Stv0F_HYffj/view |
| 8 the sea, and the end card | `EP45_SilkRoad_part8.mp4` | 16 min 42 s | 658,201,168 | −14.8 LUFS | https://drive.google.com/file/d/1mCCug0PsJUQt5D1YUK0MoOe7J-KJuvEE/view |

The recordings (`EP45_narration_*.zip`, the last one `EP45_narration_N80_END.zip`), the generated pictures
(`EP45_pictures_*.zip`) and the reproductions are in the same folder; the list with their ids is in `STATUS.md`.

## 2. Upload settings

| Setting | Value | Why |
|---|---|---|
| Audience | **Not made for kids** | History for a general audience |
| Age restriction | Not asked for | The plague part (N66–N69) tells of deaths in numbers and shows gravestones; no body is shown |
| The "altered content" question on the upload form | **Yours to answer on the form** | 80 pictures of places and things are made-up views, not photographs of the past or of the sites, and the voice is not a person's recording (`../YOUTUBE_POLICY.md`) |
| Title | பட்டுப் பாதை: உண்மையில பயணம் செஞ்சது என்ன? ஒரு வரைபடம், எட்டு சுமைகள் | The title on the film |
| Thumbnail | The eight slips in a row (N80, 0:39 into that clip: **about 2:10:15 in the film**), or the whole map with the sea routes and "தமிழகம்" (N80, 1:36 into the clip: about 2:11:12 in the film) | No made-up face; the film's own evidence |
| Category | Education | |
| Comments | Open | Viewers will bring "Marco Polo", "the Ottomans closed the road", "the plague came from China": the film answers each (N65, N70, N67) |
| Uploads that day | This film only | `../YOUTUBE_POLICY.md`, section 14 |

## 3. Description (adapt it, and fill the brackets)

Chapter times are those of the joined file (`python3 tools/chapters.py`, run on 17 Dec with every clip rendered; one frame
at each time was looked at).

```
பட்டுப் பாதை. இந்தப் பேரைக் கேட்டதும் ஒரு படம் மனசுல வரும்: பாலைவனம், ஒட்டக வரிசை, பட்டு மூட்டை, சீனாவுல இருந்து ரோம் வரைக்கும் ஒரே சாலை. அந்தப் படத்துல மூணு தப்பு இருக்கு. அது ஒரு சாலை இல்ல. அந்தக் காலத்துல அதுக்கு அந்தப் பேரு இல்ல. அதுல போன முக்கியமான சுமை பட்டு இல்ல.

இந்தப் படம் சாலையைப் பின்தொடரல. ஒரே வரைபடத்தை வச்சுக்கிட்டு, அதுல போன எட்டுச் சுமைகளை ஒண்ணொண்ணா எடுக்குது: ஒரு பேரு, வணிகர்கள், ஒரு மதம், இன்னும் பல நம்பிக்கைகள், காகிதமும் எண்களும், பயிர்களும் கருவிகளும், ஒரு பேரரசும் ஒரு நோயும், கடல். ஒவ்வொரு சுமைக்கும் அதே மூணு கேள்வி: எங்க கிளம்புச்சு? யார் சுமந்தாங்க? எவ்வளவு காலம் ஆச்சு? கடைசியில எட்டுச் சீட்டையும் பக்கத்துல பக்கத்துல வச்சுப் பார்க்கறோம்.

திரையில ஒவ்வொரு வாக்கியத்துக்கும் மேல அது எந்த வகைன்னு ஒரு குறி இருக்கு: பதிவான உண்மை / அந்தக் காலத்து எழுத்து / சொல்லப்படுவது / மதிப்பீடு / ஆய்வாளர் விளக்கம் / எங்க விளக்கம்.

அத்தியாயங்கள்
0:00 தொடக்கம்
1:46 சுமை 1 · பேரு
16:18 சுமை 2 · வணிகர்கள்
32:53 சுமை 3 · ஒரு மதம்
49:14 சுமை 4 · இன்னும் பல நம்பிக்கைகள்
1:05:50 சுமை 5 · காகிதமும் எண்களும்
1:22:40 சுமை 6 · பயிர்களும் கருவிகளும்
1:38:41 சுமை 7 · ஒரு பேரரசும் ஒரு நோயும்
1:54:50 சுமை 8 · கடல்

படத்துல எளிமையா சொன்னது
- வரைபடங்கள்ல நாட்டு எல்லைகள் இல்ல; ஊர்கள் ஏறக்குறைய சரியான இடத்துல, பாதைகள் ஊர்களை இணைக்கிற மென்மையான கோடுகள்; அளந்த தடங்கள் அல்ல.
- பழைய நூல்கள், கல்வெட்டுகள், கடிதங்கள்ல இருந்து வர்ற வரிகள் எங்க தமிழாக்கம்; சொல்லுக்குச் சொல் அல்ல.
- "ஒரு ஒட்டகம் ஏறக்குறைய 150 கிலோ" ஒரு மதிப்பீடு; "ஒரு கப்பல் = 1600 ஒட்டகம்" கணக்கு அதை வச்சுப் போட்டது.
- முசிறி ஒப்பந்தத்துல (வியன்னா பாப்பிரஸ்) மிளகோட எடைக்கு ஆய்வாளர்கள் ரெண்டு கணக்கு சொல்றாங்க; படம் குறைஞ்ச கணக்கை வச்சுப் போகுது.
- பட்டணம்தான் முசிறின்னு எல்லா ஆய்வாளர்களும் ஒத்துக்கல.
- கருப்புச் சாவோட தொடக்கம் தியான் ஷான் பக்கம்ங்கறது 2022 ஆய்வோட முடிவு; விவாதம் முடியல.
- காகிதம் தலாஸ் போர்ல பிடிபட்ட கைதிகள் வழியா போச்சுங்கறது பின்னாடி எழுதின கதை; படம் அதை "சொல்லப்படுவது"ன்னு காட்டுது.
- 1025 சோழர் படையெடுப்புக்கான காரணம் ஆய்வாளர்களோட விளக்கம்; கல்வெட்டு காரணம் சொல்லல.
- காலி கல்லுல ஏன் தமிழ்ங்கறதுக்கு நாங்க சொன்னது எங்க விளக்கம்.
- இடங்களோட காட்சிப் படங்கள் விளக்கத்துக்காக உருவாக்கினவை; அந்த இடங்களோட புகைப்படங்கள் அல்ல.

ஆதாரங்கள்
[List a source only if you have opened it yourself. What the film really used is in the paragraph under this box.]
- Valerie Hansen, The Silk Road: A New History (2012)
- Étienne de la Vaissière, Sogdian Traders: A History (2005)
- Nicholas Sims-Williams, translations of the Sogdian Ancient Letters
- Berthold Laufer, Sino-Iranica (1919); Edward H. Schafer, The Golden Peaches of Samarkand (1963)
- Francesco Balducci Pegolotti, La pratica della mercatura (about 1340)
- Maria A. Spyrou and others, "The source of the Black Death in fourteenth-century central Eurasia", Nature (2022)
- Pliny, Natural History; Periplus of the Erythraean Sea; the Muziris papyrus (P. Vindob. G 40822)
- Iravatham Mahadevan on the Tamil-Brahmi sherds of the Red Sea coast
- The Thanjavur inscription of Rajendra Chola; the Takua Pa, Barus and Quanzhou Tamil inscriptions; the Galle trilingual stone

படங்கள் (படத்துல வர்ற வரிசையில)
- Ferdinand von Richthofen, portrait, about 1890s; his map of Central Asia, 1877
- Flora, wall painting from the Villa Arianna, Stabiae, 1st century CE. Museo Archeologico Nazionale di Napoli
- Tabula Peutingeriana, segment XI (after Konrad Miller's edition)
- M. A. Stein, watch-tower T. XII near Dunhuang, 1907 (Serindia, 1921)
- Sogdian Ancient Letter 1, about 313–314 CE. British Library
- Afrasiab, Hall of the Ambassadors, wall paintings, about 660 CE. Afrasiab Museum, Samarkand
- A Sogdian document from Mount Mugh, early 8th century
- M. A. Stein, cave temple at Dunhuang with the manuscript bundles, 1907
- The Xi'an stele of 781, ink rubbing

இந்த படம் எப்படி செய்யப்பட்டது
மேலே உள்ள ஆதாரங்களை வச்சு இந்த சேனலுக்காக எழுதப்பட்டது. [இங்கே உங்கள் பங்கு: எழுதியது / சரிபார்த்தது / தொகுத்தது]
```

**The source lines, as they were really used. None of these works was opened and read in full.** The script rests on
passages that web searches returned and on memory; `FACT_SHEET.md` marks every line READ, QUOTED or MEMORY, part by
part, and sections 4 to 13 below list the doubts. `RESEARCH_NOTES.md` describes the reading for part 1 only; for parts 2
to 8 the fact sheet is the only record. The list in the box is therefore a list of the works the film's statements go
back to, not of works consulted: **strike every line you have not opened yourself.** The rights of the reproductions
were judged by age, not read on the source pages (`shots/works.tsv`); the portrait's photographer is not identified.

## 4. Before pressing publish: open doubts so far (part 1)

1. **Nobody has watched or listened to any of it.** The narration of clips N01–N09 was generated and checked only by a
   timing program, not by ear.
2. **Sources were not read in full.** Part 1 rests on passages returned by web searches and on memory
   (`RESEARCH_NOTES.md`). The items from memory: Tacitus *Annals* 2.33; Seneca *De Beneficiis* 7.9; Pliny 6.54, 6.104 and
   the two money figures; *Akananuru* 149.
3. **"Almost no Roman coins of the early empire in China" (N08).** Hansen says none; Ball (2016) reports a hoard of 16 at
   Xi'an. The line says "a few dozen, three hundred years later". Check before publishing.
4. **The picture of the ship at the Malabar shore** (N07, N08, N09) shows a vessel that looks later and European. It is
   to be replaced.
5. **The picture of the coin hoard** (N07–N09) has a modern trowel in the frame. Acceptable as a find being dug; say if not.
6. **Rights of the four reproductions** were judged by age, not read on the source pages (`shots/works.tsv`). The
   photographer of Richthofen's portrait is not identified.
7. **Sven Hedin and the Mogao cave mural of Zhang Qian are not shown:** the copies found were stock-agency copies.
8. The maps carry no political borders. Routes are drawn as smooth lines through named towns.

## 5. Open doubts of part 2 (the merchants, N11–N20)

1. **Letter wrapped in brown silk** and **the boy in the will**: from one secondary essay.
2. **The list of goods in the letters** comes from secondary summaries that do not agree in every item.
3. **Afrasiab and Panjikent paintings (N16)** are described from memory of the standard literature; the readings of the walls are disputed among scholars and the film marks them as readings.
4. **Year 710 of the marriage contract**, **Samarkand 712**, **Dewashtich's death**, **An Lushan as a market broker**, **the census figures**, **the turn of the script to vertical**, **early Sogdian translators**: from memory.
5. **An Lushan's parentage** is uncertain in the sources; the film says so.
6. **Bugut inscription and al-Biruni**: one summary page of unknown authority (both are standard facts).
7. **4,500 km and five months** are our own rough estimate.
8. The slave contract is read in an English translation quoted on two web pages, not in de la Vaissière's book itself.
9. **Reproductions of part 2** (`shots/works.tsv`, numbers 87–92). The exact web pages were not recorded and the rights
   were judged by age only. Three identifications are mine, made from the pictures and not from a caption: which
   wall of the Afrasiab hall each painting is; that the writing on the white robe in picture 90 is the inscription the
   voice quotes; that picture 88 is the first of the Ancient Letters (Miwnay's to her mother). Picture 92 is a Mount
   Mugh document, but which one is not known: it is shown where the voice speaks of the archive, not of the marriage
   contract. The paintings of Panjikent (N16, lines 6 to 8) are not shown: the copies found were watermarked.
10. **The honey and the coins** (N11): the coins in the generated picture look modern.
11. **Xuanzang's Kanchipuram** (N27): the script said "hundreds of monasteries"; his text says about a hundred. Corrected
    on 15 Dec before the clip was recorded.
12. **Faults found in the part films after they were first delivered, all mended (16–17 Dec).** (a) The question on the
   load card of N11 reached both edges of the frame; a number card hid a town name for a few seconds in N13 line 7, N14
   line 4, N17 line 7 (part 2), N22 line 6, N26 line 2 (part 3) and N45 line 6 (part 5). (b) Found on 17 Dec with
   `tools/chipmap.mjs` and frames of the renders: a row of word boxes ("chips") lay on a town name or a faint region
   word of the map in N12 lines 1 and 8, N19 line 4 (part 2), N21 line 6, N22 line 1, N26 line 8 (part 3) and N70 line 1
   (part 7); in these seven places the map now goes dark under the boxes. All thirteen clips were rendered again and
   looked at; parts 2, 3, 5 and 7 were joined again. **Which files on Drive are the mended ones: section 1.**

## 6. Open doubts of part 3 (one religion, N21–N30)

1. **Bodhisena and Madurai.** Only Wikipedia names Madurai, without a source in the snippet; Japanese records say "south
   Indian brahmin". The film says "said to be", twice, under the tradition mark. If no better source is found, the last
   line of N29 leans on it more than it should.
2. Lines given from memory and to be checked against a text: the Kandahar edict's wording, the BODDO coin, Kumarajiva's
   "chewed rice", Faxian's "bones of the dead", Xuanzang's figures for Kanchipuram, the date of the Nagapattinam vihara.
3. Kumarajiva's dates differ between sources (born 343, 344 or 350; died 409 or 413; captured 382, 383 or 384). The film
   says "about" for birth and capture but gives 413 flat.
4. "A monastery in every oasis" is a generalisation.
5. The 65 CE mention rests on one summary page here, though it is the usual statement in the literature.
6. Japan: the film gives both 552 and 538. Guanyin's change of gender took many centuries and was never complete; the
   film compresses it.

## 7. Found after the join of part 1 (15 Dec, evening)

1. **N10's last sentence was cut out of the recording, not recorded again.** It named load 2 "the Sogdians"; the list of
   loads at the start and N11 call it "the merchants". The cut is at 95.40 s with a short fade
   (`tools/trim_n10.sh`); the full take is kept. Nobody has listened to the cut point: listen to the last five seconds
   of N10 (about 16:10 of part 1) before publishing.
2. Part 1 was checked as still frames of each clip and of the joined file, and by loudness measurement. Nobody has
   watched it running or listened to it.

## 8. Found while composing part 3 (N20–N28)

1. **N25, about 37–60 s: line times set by hand.** The automatic timing had slid by one or two sentences there (the
   captions and plates would have run ahead of the voice). The new times come from the pauses in the recording, not
   from listening (`script/align_manual.json`). Watch N25 from "ஆன் ஷிகாவ்" to "நடுவுல வாழ்ந்தவங்க" with the sound on:
   the three names பார்த்தியர், குஷாணர், சோக்தியர் must appear as they are said.
2. Generated pictures of part 3 to look at: `kucha` (the white stupa has a later, Tibetan look); `workshop` (the
   unfinished figure is seen from behind, as asked; the head is finished more than a roughed-out block would be);
   `woodblock` (the block's signs are not real characters); `storm` (a generic early ship; stands for Faxian's voyage).
3. Reproduction 093 (N28): Aurel Stein's photograph of the Dunhuang cave with the manuscript bundles, 1907 (published
   1912 and 1921; Stein died in 1943). Low resolution; the page it came from was not recorded. Source file on Drive:
   `EP45_work_093_dunhuang_cave_1907.jpg`.
4. Part 3 has no reproduction of the things it talks most about: Kanishka's Buddha coin, a Gandhara Buddha, the
   Bamiyan figures before 2001, the Diamond Sutra, the Nara Buddha. Generated places stand in for them.

## 9. Open doubts of part 4 (many beliefs, N31–N40): written, not recorded

1. **This part is about religions**: Zoroastrianism, Manichaeism, the Church of the East, Judaism, Islam. Each is told from
   outside, by finds and dated documents; no teaching is judged. Read these before the recording, while a change still
   costs nothing: N34 (what Mani claimed about the messengers before him, given as his claim), N39 (Talas 751, the
   conversion of the Turks, the fall of Buddhist Khotan), N40 (the closing table "what lasted": fire temples gone from
   China, Mani's religion gone everywhere, the Church of the East gone from China, Islam still there).
2. Given from memory, not confirmed by any page: the Sogdian prayer leaf from Dunhuang (N32), the bird-priest on Wirkak's
   tomb (N32), the Tang records of fire temples (N32), Mani's list of messengers (N34), Augustine's nine years (N34).
3. The whole fact sheet of this part rests on search snippets; no page was opened in full.
4. Peroz: the pages differ (arrival 673–675, death 677–679). The film says "the 670s" and "two years later".
5. The stele: 1,780 characters in one page, "about 2,000" in another; the film says "about 1,800" and "about three metres".
6. The monk who found one Christian left in China (986/987) comes from a summary page; "140 years later" is our sum.
7. "Gone from China" leaves out the return of the Church of the East under the Mongols (kept for part 7).
8. "Five more beliefs" leaves out Daoism and the rest: the load is what came from the west.
9. Pictures: the only reproduction is the rubbing of the stele (330 × 881; **its licence line was not read**). Nine
   generated pictures are not made yet. The headless statues of Qianling, the Cao'an statue, the Turfan leaf and the
   Dandan-Uiliq letter will be shown by generated scenes or maps unless a free copy is found; a generated picture of a
   real object would have to say so on screen.
10. The plates of this part (`script/fx_table.mjs`) were written before the recording and have not been seen on a frame.

## 10. Open doubts of part 5 (paper and numbers, N41–N50): recorded as written

1. The part opens on the word காகிதம்: Tamil ← Persian *kāghaz* ← Sogdian. The source is Wiktionary (which cites the Tamil
   Lexicon and Iranian dictionaries). Where the Sogdian word came from is unknown; the film says so.
2. The Talas story (prisoners of 751 teaching papermaking at Samarkand) is told under the "as it is told" mark and then
   argued against. "No earlier writing says it" is true of what survives: al-Tha'alibi cites an older book that is lost.
   Bloom's judgement is quoted from summaries, not from his book.
3. The oldest dated zero (Cambodia): 682, 683 or 685 depending on the page; the film says 683.
4. From memory, not confirmed by any page: the Barmakids' home town (Balkh); "three thousand years of papyrus";
   U. V. Swaminatha Iyer and the palm-leaf manuscripts; the round letters and the stylus (given as "it is said"); the Indian
   embassy to al-Mansur (given as "it is told"); al-Uqlidisi's "ink and paper, no dust board"; the chain śūnya, ṣifr, zero, cipher.
5. Florence 1299 (the ban on the new figures) rests on one weak page; it is given as "it is said".
6. "Paper took about a thousand years" (promised in part 1) is counted from Cai Lun's report, 105, to the mill of Xàtiva,
   1056: 951 years. Other end points give other sums.
7. "Palm leaf stood in the Tamil country until the 19th century" is about books; paper was in use in the south before that.
8. The whole fact sheet of this part rests on search snippets; no page was opened in full.
9. Chess, which the outline named for this part, is left out.

## 11. Open doubts of part 6 (crops and tools, N51–N60): recorded as written

1. The sugar mission of 647 (N54) rests on Wikipedia and on one self-published book that quotes the Tang history. "Two
   craftsmen and eight monks" comes from that book alone; another page dates the mission 643–645.
2. சீனி (N54): the film gives "white sugar that came from China" as a tradition and says some scholars deny it.
3. N53 says Kanishka's hostages were princes; Laufer's summary of Xuanzang says only "hostages".
4. N55: the *Liang shu* line on the cotton plant is quoted from a popular page, not from the history.
5. N58: some scholars read the *Wei shu* passage as glazed tile, not glass. The film does not say so.
6. N57: the figurine of 271 is an announcement of 2025, not a published find. The date of the *Strategikon* is disputed.
7. From memory, not from any page read: the sowing by the Han palaces, the forms *shakar* and *sukkar*, cavalry without
   stirrups in Alexander's and Rome's armies, the caravan time from Turfan to central China.
8. Against the old outline this part leaves out jade, lapis lazuli and the lute, and adds the Turfan karez (N59) as a
   warning that a thing on the Silk Road need not date from the Silk Road centuries.
9. The maps of this part (pictures 183–200, drawn 16 Dec before the recording) show lines that no source gives: the way of
   the Nepalese gifts of 647 and of the sugar envoys (drawn over Tibet), the hostages' way to Chinabhukti (a legend; drawn
   dashed), the stirrup's way over the steppe to Hungary, the cotton's sea way from south India to Shanghai, the glass
   merchants' way from the old Yuezhi land to the Northern Wei capital, the karez from Iran to Turfan (a claim the film
   doubts; drawn dashed), the princess's way to Khotan (a legend; dashed). "Serinda" stands with a question mark north of
   the Tarim; nobody knows where it was. Each is a sign of direction, not a surveyed road.
10. N56 line 2 describes the painted panel of Dandan-Uiliq (the "silk princess", British Museum) but shows only a list
   of what is on it: no free copy was looked for yet.
11. The plates of N51–N60 were written before the recording; their times and picture cuts have never been seen on a frame.

## 12. Open doubts of part 7 (an empire and a disease, N61–N70): recorded as written

1. N70 says the Ottomans did not "close" the Silk Road in 1453 and that Portuguese ships were already sailing south
   twenty to thirty years earlier. **This paragraph is written from memory; no page was read for it.** Please check it or
   cut it before recording.
2. N62: the figures for the post (about 1,400 stations in China; 40 against 300 km a day) come from one teaching text.
3. N68 follows Hannah Barker (2021): the plague crossed the Black Sea with the grain ships of 1347, not from the siege of
   Caffa. Messina "in October" is her date; another reconstruction (Benedictow) says June 1347. The film gives October only.
4. N69: the dates of the spread in Europe come from one popular page. "One in two" is the middle of a 40–60% range for
   Europe and western Asia; the film says no world total can be given.
5. N67: Spyrou's sentence ("we found the Black Death's source strain") is quoted at second hand, from a press release.
   Monica Green's objection (a 13th-century start) is given in one line.
6. N65 calls Rabban Sauma "a Turk"; the pages say Uyghur or Önggüd.
7. N61 opens with the massacres of 1219–21 and 1258 before the "Mongol peace". Say if this should be shorter.
8. From memory: the seizing of the Otrar goods, "from Korea to the Black Sea", the return of the Church of the East to
   China with steppe peoples, the break-up of the khanates and 1368.
9. The 16 maps of part 7 (pictures 201–216) were drawn on 16 Dec from memory, not from a published map: the line of the
   conquest of 1219–21, the two roads of the deported weavers, Pegolotti's road from Tana, Rabban Sauma's road, and the
   road of the plague from Kara-Djigach to Messina (map 216, a dotted line: the film says nobody knows how it went west,
   so the line must read as a guess). The place of Kara-Djigach is set beside Bishkek. Check each against an atlas.
10. Plates of N61–N70 were written before the recording. Not on a map yet: Baghdad in 1258 (N61 line 5, shown on the
   picture of Baghdad of part 5) and Aleppo (N69 line 2). The plate "1350-க்குப் பிறகு" (N69 line 1) writes the year in
   digits where the voice says it in words.

## 13. Open doubts of part 8 (the sea, N71–N80, and the end card): recorded as written

1. **Written from memory, no page read:** Hippalos and the older knowledge of the monsoon (N71); the later excavations at
   Arikamedu (N74); Marco Polo's voyage home by Sumatra, Ceylon and the Tamil coast (N78); the end of the Ming voyages
   and Vasco da Gama in 1498 (N79). **These four were recorded on 16 Dec without that check** (the user said "go on");
   a correction now means a new recording of the clip.
2. "A camel carries about 150 kilos" comes from one teaching text. The film's two counts ("one ship = over 1,600 camels",
   N72; "over 200 camels", N76) rest on it. N70 was changed from 200 to 150 kilos to agree.
3. N78: the Tamil inscription of 1281 at Quanzhou rests on one website, which cites a journal article of 1998. The
   reading "Sekasai Khan = Kublai Khan" is that author's.
4. N72: the pepper on the *Hermapollon* is 140 tonnes by one count and 544 by another; the film gives both and builds on
   the lower.
5. N74: the film says that not all scholars accept Pattanam as Muziris. N73 gives two dates for the Thai touchstone.
6. N77: the reason for the Chola raid of 1025 is given as historians' interpretation, not as fact.
7. N79: "why Tamil on the Galle stone" (a stone for merchants, not for the island's people) is the film's own reading.
8. Part 8 has ten clips (N71–N80), one more than the outline first planned; the film's voice now runs about 126 minutes.
9. N80 ends the film with a question to the viewer ("which load?"). There is no channel sign-off line; say if one is wanted.
10. Plates of part 8 after the stills (16 Dec): a number card no longer lies on a map name in N71 line 5, N72 line 2,
    N73 line 1, N75 lines 1 and 6, N77 line 3; in N79 line 7 the name கோழிக்கோடு now comes up when the voice says it.
    Still close: N73 line 6 (the card "8 சென்டிமீட்டர்" ends a few pixels from the names தாய்லாந்து and முசிறி).
11. Pictures of part 8 show people only from behind or far off (152, 154, 159) and one diver (156). They are made-up
    views, not photographs of the sites (section 2, the "altered content" row).
12. N80 and the end line were recorded on 17 Dec (ninth turn; 8 lines, none flagged by the timing program). In N80
    line 2 the sentence "காலத்தைத் தீர்மானிச்சது தூரம் இல்ல" was a row of boxes across both town names of the map; it
    is now a card on a dark ground. The list of the eight slips in N80 line 1 is set small (30 px, eight rows): it is
    readable on a 1080p frame, less so on a phone.
13. The end card (12 s): the eight slips with their times, the three phrases "ஒரு வரைபடம் · எட்டு சுமைகள் · எட்டு வேற வேற
    காலம்", the request to subscribe and a drawn subscribe button with the handle `@NilavanKadhaigal`. **Check the
    handle**: it is carried over from the earlier films' end cards. The three phrases were first set in three fixed
    columns and stood off centre; they now stand in one centred row (seen on a frame of the render).
14. The times on the end card and in N80 line 1 are the film's own summary of each load ("a hundred years", "five
    months", "a thousand years", "each its own count", "a thousand years; six hundred", "up to seven hundred years",
    "nine months; eight years", "forty days"). Each rests on the slip spoken at the end of its part; none is more
    exact than the doubts of that part allow.
