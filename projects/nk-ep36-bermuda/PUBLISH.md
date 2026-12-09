# EP36 publish sheet

**பெர்முடா முக்கோணம் · ஒரு வரைபடம், அஞ்சு ஊசி · கதை சொன்னது, பதிவு சொன்னது** (The Bermuda Triangle · one map, five pins · what the
story said, what the record said) · நிலவன் கதைகள் · 1920×1080, 30 fps · 11 min 1 s

Topic as given: "The Bermuda Triangle", 8–12 minutes. The film draws the triangle as its writers drew it (Miami, Bermuda, San
Juan) and sets five pins on it, one for each of five famous cases: Flight 19 (1945), USS Cyclops (1918), Star Tiger (1948), the
DC-3 of 1948 and SS Cotopaxi (1925). Each pin is asked two questions: what does the story say, and what does the paper written
at the time say. Then it takes one of two marks: "the record has an explanation" or "the record itself has no answer". The
film's count is two explained and three open. It does not say the open cases are solved. Every statement carries a tag that
says what kind of knowledge it is.

How the film was made, turn by turn, and every Drive id: `STATUS.md`. Facts, sources, what was read and what is known only at
second hand, and what the film does not do: `FACT_SHEET.md`. The form and the chapters: `OUTLINE.md`.

## 1. The film file

`EP36_Bermuda_FULL_1080p.mp4`: 216 MB (216,050,780 bytes), 661.0 s (11 min 1 s), md5 `2e1bf79acd19b93ea32ac1200d70b22d`.
**The film is NOT on Drive yet.** It exists only in the working sandbox (`out/final/`), which is not kept safely between
turns. On 9 Dec 2026 the Drive connector refused further uploads for that reply ("rate-limiting file uploads … do not upload
more files in this reply"), and the film's way to Drive (the relay, `tools/relay/README.md`) starts with a Drive upload call,
so it was not started. Next turn: upload it, compare size and md5 with the line above, and put the link here. If the sandbox
was emptied in between, the film is made again from the clips (`bash tools/join.sh`, 20 s); the md5 may then differ, so take the md5 of the file that is uploaded.

It is the ten rendered clips joined in film order (N01, TITLE, N02 … N08, END) with `tools/join.sh`. The picture is not encoded
again (H.264, 1920×1080, 30 fps, about 2.4 Mbit/s, 19,829 frames). The sound has one gain for the whole film (+3.0 dB) and a peak limiter,
AAC, and measures -14.0 LUFS, true peak -2.1 dBFS.

What was checked on the joined file: it decodes from the first frame to the last without an error; picture and sound have the same length (19,829 frames = 660.97 s; sound 660.99 s); twelve frames taken at the opening, the title, two seconds after each of the seven chapter times below, two places in the last chapter and the end card show the seven map cards in order (each card has the pins read so far with their marks, and the chapter's pin lit), and the end card. What was checked before the join: every clip on a sheet of twelve frames (N05 and N08 on further frames as well), and every one of the 35 plates on a still.
**What was not done: nobody has watched the film from beginning to end, and nobody has listened to the narration.**

The ten clips as single files (`EP36_clip_<name>.mp4`): TITLE, END, N01, N02 and N03 are in the Drive folder `EP36_Bermuda`
(for N03 the valid file is `EP36_clip_N03_v3.mp4`; `EP36_clip_N03.mp4` and `_v2` are earlier renders with faults and can be
deleted). **N04, N05, N06, N07 and N08 are not on Drive** (same upload limit); they lie in `out/up/`. The 19 pictures are on
Drive in two zips (B01: 001–010, B02: 011–018 and 020), the narration in one.

## 2. Upload settings

| Setting | Value | Why |
|---|---|---|
| Altered or synthetic content ("AI use") | **Yes** | The pictures are realistic generated scenes (navy aircraft on an apron, a collier at sea, an airliner in the rain, a wreck on the seabed) that can be taken for photographs of the real aircraft and ships; the narration is a synthetic voice |
| Audience | **Not made for kids** | A film about accidents in which 428 people were lost, for adults |
| Age restriction | Not asked for | No crash, no body and no explosion at close range is shown; the losses are said in plain sentences |
| Title | பெர்முடா முக்கோணம்: ஒரு வரைபடம், அஞ்சு ஊசி | The title on the film. It says what the film does (five cases, checked one by one) and promises neither a mystery nor "the truth finally revealed" |
| Thumbnail | The map with the triangle and the five pins, or the blank chart with the dividers; no glowing triangle, no vortex, no sinking ship, no word such as "மர்மம் தீர்ந்தது" (mystery solved) | The film leaves three of five cases open; a thumbnail that says "solved" would promise more than the film, and one that shows a vortex would sell the legend the film takes apart |
| Comments | Default | The subject draws believers in the legend; nothing in it calls for holding comments |
| Uploads that day | This film only | `YOUTUBE_POLICY.md`, section 14 |

## 3. Description (adapt it, and fill the brackets)

```
ஒரு வரைபடத்தை எடுங்க. மயாமி, பெர்முடா, சான் ஹுவான்: மூணு புள்ளி, மூணு கோடு. நீங்க வரைஞ்சதுதான் பெர்முடா முக்கோணம். இந்த கோடு எந்த அரசாங்க வரைபடத்துலயும் இல்ல.

இந்த படம் அந்த வரைபடத்துல அஞ்சு ஊசி குத்துது. அஞ்சு பிரபலமான சம்பவம்: ஃப்ளைட் 19 (1945), சைக்ளாப்ஸ் கப்பல் (1918), ஸ்டார் டைகர் விமானம் (1948), DC-3 விமானம் (1948), கோட்டோபாக்ஸி கப்பல் (1925). ஒவ்வொரு ஊசிக்கும் ரெண்டே கேள்வி: கதை என்ன சொல்லுது? அன்னைக்கு எழுதின பதிவு என்ன சொல்லுது? கடைசியில ஒவ்வொரு ஊசிக்கும் ஒரு குறி: "பதிவில் விளக்கம் உண்டு" அல்லது "பதிவிலும் விடை இல்லை". எங்க கணக்கு: ரெண்டுக்கு விளக்கம் இருக்கு; மூணுக்கு அன்றைய விசாரணையே காரணம் சொல்லல. அந்த மூணையும் இந்த படம் தீர்த்துட்டதா சொல்லல.

திரையில ஒவ்வொரு வாக்கியத்துக்கும் மேல அது எந்த வகைன்னு ஒரு குறி இருக்கு: ஆவணத்தில் உள்ளது · பதிவான உண்மை · கதை சொல்வது · சரிபார்த்தவர் கண்டது · எங்க வாசிப்பு.

அத்தியாயங்கள்
0:00 தொடக்கம்: ஒரு வரைபடம், மூணு புள்ளி
1:19 1 · இந்த கோட்டை வரைஞ்சது யார்? (1950–1974)
2:34 2 · ஃப்ளைட் 19 (1945)
3:48 3 · தேடப் போன விமானம் (அன்று இரவு)
5:16 4 · சைக்ளாப்ஸ் (1918)
6:40 5 · ரெண்டு பயணி விமானங்கள் (1948)
8:08 6 · கிடைச்ச கப்பல் (1925 → 2020)
9:28 7 · மொத்த கணக்கு

ஆதாரங்கள்
- NOAA (அமெரிக்க தேசிய கடல் சேவை), "What is the Bermuda Triangle?" (2010 ஜனவரி 4)
- Wikipedia: "Bermuda Triangle", "Flight 19", "USS Cyclops (AC-4)", "BSAA Star Tiger disappearance", "1948 Airborne Transport DC-3 (DST) disappearance", "SS Cotopaxi", "Larry Kusche" (2026 டிசம்பர் 9 அன்று படித்தது)
- Lawrence David Kusche, "The Bermuda Triangle Mystery: Solved" (1975). [இந்தப் புத்தகத்தை நீங்கள் படித்திருந்தால் மட்டும் இந்த வரியை வைத்திருங்கள்; படம் இதை Wikipedia வழியாகத்தான் பயன்படுத்தியது]
- வரைபடத்துல கடற்கரைக் கோடுகள்: Natural Earth (public domain). ஊசிகள் பதிவுல உள்ள கடைசி இடத்தைக் காட்டுது; சைக்ளாப்ஸுக்கு அப்படி ஒரு இடம் தெரியாது. புள்ளிக் கோடுகள் "இங்கிருந்து அங்கே" என்ற அடையாளம் மட்டும்; பறந்த பாதை இல்ல.

இந்த படம் எப்படி செய்யப்பட்டது
மேலே உள்ள ஆதாரங்களை வச்சு இந்த சேனலுக்காக எழுதப்பட்டது. [இங்கே உங்கள் பங்கு: எழுதியது / சரிபார்த்தது யார்] படங்கள் AI வச்சு உருவாக்கின விளக்கப் படங்கள்; உண்மையான விமானங்களோ கப்பல்களோ புகைப்படங்களோ இல்ல. குரல் செயற்கைக் குரல். வரைபடம், ஊசி, எண்கள் எல்லாம் இந்த படத்துக்காக வரைஞ்சது. ரேடியோ உரையாடல்களும் விசாரணை வரிகளும் ஆங்கிலத்துல இருந்து சுருக்கி தமிழாக்கினது.
```

The chapter times are those of the joined file (`. /tmp/hfenv.sh && python3 tools/chapters.py`, all ten lengths from the renders).

**The source lines, as they were really used.** The NOAA page and the Wikipedia articles were opened and read on 9 Dec 2026.
Wikipedia is a secondary source and carries almost the whole film. **Not read:** Kusche's book, the Navy board's report on
Flight 19, the British Court of Investigation's report on Star Tiger, the Civil Aeronautics Board's report on the DC-3, the
Navy's statement on the Cyclops. The film tags five lines "in a document": the tag says that the words stand in a document of
the time, as the secondary source reports them. List a source only if you have opened it yourself.

## 4. Before pressing publish

- **Nobody has watched the film from start to finish, and nobody has listened to the narration.** Watch it once with the sound
  on. A Tamil speaker should listen for: மயாமி, பெர்முடா, சான் ஹுவான், போர்ட்டோ ரிக்கோ, லாரி கூஷி, அரிசோனா, மயாமி ஹெரால்டு, ஃபேட்,
  ஜார்ஜ் சாண்ட், வின்சென்ட் காடிஸ், ஆர்கஸி, சார்ல்ஸ் பெர்லிட்ஸ், ஃபோர்ட் லாடர்டேல், அவெஞ்சர், டெய்லர், ஃப்ளோரிடா கீஸ், பஹாமாஸ், மரைனர்,
  சைக்ளாப்ஸ், மாங்கனீஸ், பார்படாஸ், பால்டிமோர், வர்ஜீனியா, ஸ்டார் டைகர், அசோர்ஸ், டிசி த்ரீ, கோட்டோபாக்ஸி, சார்ல்ஸ்டன், ஹவானா, லாய்ட்ஸ்,
  and the numbers (the years are spoken in full; 13 and 39 lakh; 10,800; 306).
- **Five doubts in the recorded text** (`FACT_SHEET.md`, "Doubts"). A wrong one means recording that clip again:
  1. N06: Star Tiger "more than 500 km north-east of Bermuda" at last contact. **This distance is my own estimate** from a
     radio bearing and an arrival time that I remember from the article and did not note down. Check it against the article
     or the court's report before publishing. The direction is safe; the figure is not.
  2. N07: the wreck "found in the 1980s" (the source says it was known to divers for about 35 years before 2020).
  3. N02: the 1950 article "by a Miami Herald reporter" (E. V. W. Jones; it went out through the Associated Press, and some
     call him an AP writer; the number card names both).
  4. N08: Lloyd's "no extra premium": reported at second hand; I have not seen Lloyd's own words.
  5. N05: 306 people on the Cyclops; sources give 306 to 309.
- **The map says more than the narration.** Pins 1, 4 and 5 (Flight 19, the DC-3, Cotopaxi) stand where the record puts them,
  and that is on or just outside the drawn line near Miami. The narration says only of pin 3 (Star Tiger) that it is outside
  the triangle, and counts "one of them outside". A viewer who looks closely can object. The two plates that count the pins
  carry the note "ஊசி 1, 4, 5: கோட்டின் ஓரத்தில் · ஊசி 3: வெகு தூரம் வெளியே". Pin 2 (Cyclops) has no known position; it stands
  half-way along her intended course with a question mark.
- **The count is the film's own reading** (tag "எங்க வாசிப்பு", 5 lines). "Two explained": Flight 19 (the Navy board's first
  finding, later changed to "cause unknown" at the family's request; the film says both) and Cotopaxi (distress call in a
  storm, wreck identified in 2020). Someone can fairly say Flight 19 is officially "cause unknown". The film's ground is in N04:
  night, a rough sea and empty tanks are enough to explain that no aircraft was found.
- **Lt Charles Taylor** is named (N03, N04). He died in 1945; the film says what the board found and that his mother had the
  finding changed. It passes no judgement of its own on him. No other person of the five cases is named.
- **The choice of five cases is ours.** A different five would give a different count. Star Ariel (1949), the KC-135s (1963)
  and others are left out; the film does not say that it covers everything.
- **The Tamil of the radio talk and of the inquiries' sentences is our shortened rendering** of the English, as Wikipedia quotes
  it. Each plate says "தமிழாக்கம்" or "தமிழாக்கம், சுருக்கம்".
- **The pictures** (19, generated; rules: no real person's face, no crash, nothing supernatural, no writing, no map, no
  markings). All were looked at on reduced sheets, not one by one at full size. What a viewer may notice:
  - The aircraft and ships are of the right kind but are **not** exact: the Avengers (006–008), the flying boat (013), the
    collier with its coaling derricks (011), the four-engine airliner (014, 015) and the twin-engine airliner (016) are
    invented machines "of the type", without markings.
  - 007 (N03): five aircraft in the picture, four in the film's crop.
  - 003 (N01): a man at a microfilm reader, seen from behind and the side; he stands for Larry Kusche and is not him.
  - 012 (N05): dock workers from behind. 020 (N08): a hand opening a bound volume; no text can be read.
  - **Picture 019 does not exist.** The picture tool failed once on it and the allowance of the turn was used up. The fourth
    line of N08 ("this is not a tame sea either"; q03 in the shot list) shows the storm picture of N07 (017) again. The second
    and third lines of N08 never had pictures of their own; they show the empty sea of N01 (002) and the chart table of N01 (001) again.
- **Known flaws left in:**
  - The colours (deep sea blue, lamp amber) are close to those of EP34. Form, opening and closing differ; the palette does not.
  - Pins 1 and 5 lie so close together that they touch on the map; pin 4 covers the dot of Miami.
  - A plate sometimes stands with its title alone for two to three seconds before its first item arrives (N01: the two
    questions; N03: Taylor at about 3:40; N05: the Navy's last line; N06: the British court, and the list of what the story
    left out; N07: Kusche's list and his conclusion). In each case the title says what the narrator is saying
    at that moment. In N08 two plates stood empty for 3 s and 6 s in the first render; they now arrive later and N08 was rendered again.
  - Where a number card fades in or out over a picture, one or two frames show it half transparent.
  - The sound was levelled by measurement, not by ear.
- **Policy check** (`YOUTUBE_POLICY.md`, section 14): the form (one map and five pins), the opening (direct address: draw the
  triangle) and the closing (a question to the viewer; then one request to subscribe on the end card) differ from EP34 and
  EP35, and the row is in `SERIES_LOG.md`. What only you can do: read the script (`SCRIPT_TA.md`), watch the film, write your
  role into the description, check the five doubts, and keep this the only upload of its day.

## 5. What is different in this film (for the series log)

| | EP34, EP35 | EP36 |
|---|---|---|
| Form | An agreement read article by article; a ledger of handovers | One map and five pins: the legend's own triangle, five cases pinned on it, the same two questions for each, one of two marks at the end of each chapter |
| Opening | A moment of life; an event | Direct address: the viewer draws the triangle, and is told that no official chart has the line |
| Closing | Two open questions; a reflection | A question to the viewer: will you look up that day's newspaper before you believe the next "mystery"? |
| Chapter cards | Sheet card; ledger card | Map card: the triangle, the pins read so far carrying their marks, the chapter's pin lit and unmarked |
| Code graphics | The sheet, the Palk Strait; the ledger, a route map | The map with pins that drop and take their marks (13 of the 35 plates); a close view of Flight 19 (4 plates: planned course, where the leader thought he was, where the board placed him, the 17:50 fix, the search aircraft and the fire a tanker saw); a line of years; bars for the two areas and for the load of the Cyclops; quotations of the radio record and the inquiries; 14 number cards |
| Tags | Five; six | Five: in a document (5 lines), recorded fact (23), what the story says (3), what the checker found (4), our reading (5); 3 lines carry none |
| Colours | Deep sea blue and lamp amber; velvet plum and champagne gold | Deep sea blue and lamp amber again (as EP34): a repetition |
| Length | 10 min 32 s; 9 min 45 s | 11 min 1 s, as asked (8–12) |

Same as before: the narration voice, the picture style (AI stills with slow moves), captions at the bottom.
