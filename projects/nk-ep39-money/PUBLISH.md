# EP39 publish sheet

**பணம் எப்படி உருவாகுது? · அச்சகத்தில் அல்ல · ஒரு கணக்குப் புத்தகத்தில்** (How is money created? · Not in the press · In a
book of accounts) · நிலவன் கதைகள் · 1920×1080, 30 fps · 23 min 51 s

> **State of this sheet (14 Dec 2026, Turn 5): the film is joined and on Drive.** Not done by anyone: watching it,
> listening to it. Open before upload: your role in the description, and the doubts of section 4.

Topic as given: "How is Money Created? – Everything You Need to Know", 20–30 minutes. The film answers with the Bank of
England's account of 2014 (a bank creates a deposit when it lends) and sets it in India: the rupee, the Reserve Bank of
India, Indian law and the Reserve Bank's own figures of November and December 2026. It is told as six transactions, each
written on both sides of a balance sheet (a note, a loan, the three limits on that loan, the Reserve Bank's own money, the
government, the place where money is destroyed); then the three books are read together. One invented borrower, Selvi,
is carried through three of the six. Every statement carries a tag that says what kind of knowledge it is.

How the film was made, turn by turn, and every Drive name: `STATUS.md`. Facts, sources and doubts line by line:
`FACT_SHEET.md`. Sources as they were read: `RESEARCH_NOTES.md`. The form: `OUTLINE.md`. The whole narration: `SCRIPT_TA.md`.

**What is ours in this film, in one line:** the account book as the way of telling (six double entries, two sides that must
stay equal, each drawn on screen as it is said), the Indian setting with the Reserve Bank's own numbers, and the worked
example of Selvi's loan from the day it is written to the day it is repaid.

## 1. The film file

| | |
|---|---|
| File | `EP39_Money_FULL_1080p.mp4` |
| Drive | folder `EP39_Money`; https://drive.google.com/file/d/1WQY7huD2KqA_M_PX_SzLuBn1MPS6Dh4F/view |
| Length | 23 min 51 s (1431.2 s) |
| Size | 620,794,611 bytes (0.62 GB) |
| md5 | `8aee473187b21e7dff36a12b2d580617` (the same on Drive as on the machine that made it) |
| Picture | H.264, 1920×1080, 30 fps, about 3.3 Mbit/s; the picture of the parts is copied, not encoded again |
| Sound | AAC, 48 kHz, stereo, about 192 kbit/s |
| Loudness | −14.7 LUFS integrated, loudness range 3.4 LU, true peak −3.2 dBFS (measured on the joined file; one gain of +2.5 dB and a peak limiter for the whole film, the same as EP37 and EP38) |
| Silence | none longer than 3 s except the last 3.1 s of the end card, which has no voice by design |
| Looked at in the joined file | 14 still frames: the opening figures (0:30), a picture (0:55), the first balance sheet (1:30), all seven chapter cards, two pictures of the last chapter, the end card twice. Chapter cards sit at the times listed in section 3 |

The film is 20 parts joined in the order N01, TITLE, N02 … N18, END with `tools/join.sh`. Each part is also on Drive in the
folder `EP39_Money` as `EP39_<part>.mp4`; ids in `tools/clip_ids.tsv`. Where a part was rendered twice, the valid file ends
`_v2` and the table says which file is out of date.

**What was not done: nobody has watched any part or the film from beginning to end, and nobody has listened to the
narration or to the joined sound.** Each rendered part was checked on six to twelve still frames only. The joined film was checked on
fourteen still frames, by its length, its md5 and its measured loudness.

## 2. Upload settings

| Setting | Value | Why |
|---|---|---|
| Altered or synthetic content ("AI use") | **Yes** | All 49 pictures are realistic generated scenes (bank branches, a note press, a vault, markets, offices) that can be taken for photographs; the narration is a synthetic voice |
| Audience | **Not made for kids** | A 24-minute explanation of banking for adults |
| Age restriction | Not asked for | Nothing violent or disturbing is shown or told |
| Title | பணம் எப்படி உருவாகுது? அச்சகத்தில் அல்ல, ஒரு கணக்குப் புத்தகத்தில் | The title on the film. It says what the film shows |
| Thumbnail | The open ledger (picture 006) or the hand holding a blank slip to the light (picture 007), with "100-ல் 13" | **Not** a real banknote, **not** a real bank's building or logo, **not** a generated face, no word such as "ரகசியம்", "மோசடி" or "உண்மை மறைக்கப்பட்டது": the film says banks create money under rules, not that anyone is cheated |
| Category and tags | Education | Not "News": the film is not a report on the rate decision of December 2026 |
| Comments | Default | Nothing in it calls for holding comments |
| Uploads that day | This film only | `YOUTUBE_POLICY.md`, section 14 |

**About "Everything You Need to Know".** The film does not hold everything, and the title on the film does not promise it.
Left out on purpose: quantitative easing in detail, the history of goldsmiths' receipts, Germany 1923, named bank
failures in India, and cryptocurrencies. A viewer who asks "what about crypto?" is not answered.

**About money topics.** The narrator gives no advice: not where to keep money, what to buy, whether to borrow or how to
vote. The one passage that comes near (N06: a deposit is insured up to Rs 5 lakh) states a rule and draws no conclusion
for the viewer. Keep the description and the pinned comment the same way.

## 3. Description (adapt it, and fill the brackets)

```
நூறு ரூபாய் பணத்துல அச்சடிச்ச நோட்டு எவ்வளவு? ரிசர்வ் வங்கி 2026 நவம்பர் கடைசிக்கு வெளியிட்ட கணக்குப்படி, சுமார் பதிமூணு ரூபாய்தான். மீதி எண்பத்தேழு ரூபாய் வங்கிக் கணக்குல இருக்கற எண். அந்த எண்ணுல பெரும்பகுதியை எழுதினது அரசும் இல்ல, ரிசர்வ் வங்கியும் இல்ல. சாதாரண வங்கிகள், கடன் கொடுக்கும்போது எழுதினது.

இந்தப் படம் ஆறு கணக்குகளா போகுது. ஒவ்வொரு கணக்கும் ஒரு புத்தகத்தோட ரெண்டு பக்கம்: ஒரு பக்கம் சொத்து, மறுபக்கம் தர வேண்டியது. ஒரு நோட்டு. ஒரு கடன். அந்தக் கடனைச் சுத்தி இருக்கற மூணு வேலி. ரிசர்வ் வங்கியோட சொந்தப் பணம். அரசு. கடைசியா, பணம் அழியற இடம். அப்புறம் மூணு புத்தகத்தையும் சேர்த்துப் படிக்கறோம்.

செல்வி, முருகன், அவங்க வங்கி: இவை விளக்கத்துக்காக நாங்க உருவாக்கின எடுத்துக்காட்டு; உண்மையான நபர்கள் இல்ல. திரையில ஒவ்வொரு வாக்கியத்துக்கும் மேல அது எந்த வகைன்னு ஒரு குறி இருக்கு: சட்டம் · விதி / மத்திய வங்கி சொல்வது / வெளியான எண் / பதிவான உண்மை / எங்க விளக்கம்.

இது ஒரு விளக்கப் படம்; பண ஆலோசனை இல்ல. ரெப்போ விகிதம், கையிருப்பு விகிதம், மொத்தப் பணம் மாதிரி எண்கள் 2026 நவம்பர், டிசம்பர் நிலவரம். அவை மாறும்.

அத்தியாயங்கள்
0:00 தொடக்கம்: நூறில் பதிமூணு
1:35 கணக்கு 1 · ஒரு நோட்டு
4:35 கணக்கு 2 · ஒரு கடன்
8:18 கணக்கு 3 · மூன்று வேலிகள்
11:39 கணக்கு 4 · வங்கிகளின் வங்கி
14:40 கணக்கு 5 · அரசு அச்சடித்தால்
18:35 கணக்கு 6 · பணம் அழியும் இடம்
21:08 மூன்று வாக்குறுதிகள்

படத்துல எளிமையா சொன்னது
- "மொத்தப் பணம்"னு சொல்றது ரிசர்வ் வங்கியோட M3 அளவு. வேற அளவுகள்ல நோட்டோட பங்கு வேற மாதிரி வரும்.
- வங்கி அரசுப் பத்திரம் வாங்கும்போதும், ரிசர்வ் வங்கி டாலர் வாங்கும்போதும் வைப்புத் தொகை உருவாகும். அதனாலதான் "பெரும்பகுதி"ன்னு சொல்றோம்; "எல்லாம்"னு இல்ல.
- கையிருப்பு விகிதங்கள் (CRR, SLR) கணக்கிடப்படறது வங்கியோட நிகர பொறுப்புகள் மேல; படத்துல "வைப்புத் தொகையில"ன்னு சொல்றோம். மூலதன விதி 9 சதவீதம்ங்கறது இடர் கணக்கிட்ட சொத்துகள் மேல.
- "வங்கிக் கடன் 244 லட்சம் கோடி"ங்கறது ரிசர்வ் வங்கியோட "வணிகத் துறைக்கான வங்கிக் கடன்" வரி; அதுல வங்கிகள் நிறுவனப் பத்திரங்கள்ல போட்ட முதலீடும் அடங்கும்.
- இங்கிலாந்து மத்திய வங்கி எழுதினது பிரிட்டனைப் பத்தி. அந்த முறை இந்தியாவுலயும் அதேதான்; இந்திய விதிகளும் எண்களும் ரிசர்வ் வங்கியோடவை.
- ஜிம்பாப்வே விலை உயர்வு எண் ஒரு பொருளாதார அறிஞரோட மதிப்பீடு; அரசு வெளியிட்ட எண் இல்ல.
- வட்டி எங்க இருந்து வருதுங்கற கேள்விக்கு படம் ஒரு வரிதான் சொல்லுது. அது பொருளாதார அறிஞர்களுக்குள்ள இன்னும் விவாதிக்கப்படற விஷயம்.
- கிரிப்டோ நாணயங்கள், 1923 ஜெர்மனி, QE: இந்தப் படத்துல இல்ல.

ஆதாரங்கள்
[List a source only if you have opened it yourself. What the film really used is in the paragraph under this box.]
- Bank of England, Quarterly Bulletin 2014 Q1: "Money in the modern economy: an introduction", "Money creation in the modern economy" (McLeay, Radia, Thomas)
- Reserve Bank of India: "Reserve Money and Money Supply for the fortnight ended November 30, 2026" (press release, 9 December 2026)
- Reserve Bank of India: FAQ on Indian currency; RBI Act 1934, sections 22, 25, 26, 33
- Reserve Bank of India: Master Circular, Basel III Capital Regulations
- Press Information Bureau, 9 July 2009: "Govt clarifies on OMO support from RBI"; Fiscal Responsibility and Budget Management Act 2003
- RBI Bulletin, November 2017: "Impact of Demonetisation on the Financial Sector"
- S. Hanke, A. Kwok, "On the Measurement of Zimbabwe's Hyperinflation", Cato Journal 29(2), 2009
- Library of Congress, Global Legal Monitor, 12 June 2018 (Swiss sovereign money vote)

படங்கள்
இந்தப் படத்துல வர்ற காட்சிகள் எல்லாம் (வங்கிக் கிளை, அச்சகம், பெட்டகம், சந்தை, அலுவலகங்கள்) இந்தப் படத்துக்காக உருவாக்கின விளக்கப் படங்கள்; புகைப்படங்கள் இல்ல. அவை எந்த உண்மையான வங்கியையோ, கட்டடத்தையோ, நபரையோ காட்டல. நோட்டுகள் வேணும்னே எழுத்து இல்லாத வெறும் காகிதமா காட்டப்பட்டிருக்கு. கணக்குகள், எண்கள், சட்ட வரிகள் எல்லாம் நாங்க வரைஞ்சவை.

இந்த படம் எப்படி செய்யப்பட்டது
மேலே உள்ள ஆதாரங்களை வச்சு இந்த சேனலுக்காக எழுதப்பட்டது. [இங்கே உங்கள் பங்கு: எழுதியது / சரிபார்த்தது யார்] காட்சிப் படங்கள் AI கருவியால உருவாக்கப்பட்டவை; குரல் செயற்கைக் குரல்.
```

**The source lines, as they were really used.** Read at the source: the Reserve Bank's money supply statement of 30 November
2026 (the spreadsheet), the Basel III master circular (one paragraph), the Press Information Bureau release of 2009, the
RBI Bulletin of November 2017, the Library of Congress note on the Swiss vote. **The Bank of England article, the film's
core source, was read in extracts of its text, not as the whole document.** Everything else (the RBI's currency FAQ and the
Act, the Annual Report 2025-26, the rate decision of 4 December 2026, the weekly reserves figure, the UPI count, Hanke and
Kwok, the poll of British MPs) came through newspapers, summaries or search extracts. `FACT_SHEET.md` gives the source and
its status for every line.

## 4. Before pressing publish

- **Nobody has watched the film, and nobody has listened to the narration.** Watch it once with the script (`SCRIPT_TA.md`)
  open. Listen for: the names (ரிசர்வ் வங்கி, இங்கிலாந்து மத்திய வங்கி, நிக்சன், ஜிம்பாப்வே, ஸ்டீவ் ஹான்கி, ஸ்விட்சர்லாந்து,
  செல்வி, முருகன், கோயம்புத்தூர்); the words ரெப்போ, கையிருப்பு, மூலதனம், வைப்புத் தொகை, இ-ரூபாய், யூபிஐ; and the figures
  (339 லட்சம் கோடி, 43 லட்சம் கோடி, 244 லட்சம் கோடி, 15.41 லட்சம் கோடி, 100 லட்சம் கோடி டாலர், 5.5 and 6 per cent,
  2,470 கோடி). A synthetic voice can misread a figure with a decimal point or the word "கோடி" after it.
- **The figures of November and December 2026 will be out of date soon**, and three of them were never seen at the source.
  The narration dates them, so they stay true as history, but look them up on the day of upload:
  1. **N09: repo rate raised from 5.5% to 6% on 4 December 2026; retail inflation above 6% in October.** From press reports
     of the Monetary Policy Committee, not from the Reserve Bank's own release.
  2. **N07: cash reserve ratio 3 in 100, statutory liquidity ratio 18 in 100 (December 2026).** The same press reports.
  3. **N10: foreign exchange reserves about Rs 65 lakh crore in early December 2026.** From an automated summary of the
     Weekly Statistical Supplement.
  4. **N11: UPI about 2,470 crore transactions in November 2026; e-rupee about Rs 772 crore in circulation on 31 March
     2026.** Through newspapers.
  5. **N14: surplus transferred to the Centre about Rs 2.87 lakh crore for 2025-26; N02: printing cost about Rs 4,875
     crore.** RBI Annual Report 2025-26 through newspapers.
- **Doubts in the recorded text.** The narration is recorded; a wrong one means recording that clip again and rendering it
  again.
  6. **N06: deposit insurance of Rs 5 lakh per depositor per bank "since 2020", by a subsidiary of the Reserve Bank.** Not
     looked up for this film. If the limit has been raised since, the sentence is wrong as a statement about today.
  7. **N02: "a Rs 500 note costs a few rupees to print".** Not looked up.
  8. **N02: the promise on the note.** The Tamil sentence on the plate is our translation of the English promise clause; a
     real note carries it in English and Hindi only.
  9. **N01, N05, N15: the Bank of England's sentences** are our translations from extracts of the article. Compare them
     with the article before quoting them anywhere else.
  10. **N05: "15 in 100 British MPs knew".** A poll of 2017 paid for by a campaign group (Positive Money); the film says who
      asked.
  11. **N13: prices in Zimbabwe doubling "about every 25 hours" in mid-November 2008.** An economist's estimate (Hanke and
      Kwok: 24.7 hours); the film says it is an estimate.
  12. **N16: the notes withdrawn on 8 November 2016.** The film uses the Reserve Bank's own figures (Rs 15.41 lakh crore
      withdrawn, over 99 in 100 returned) for one point only: a note that stops being legal tender is not money
      destroyed. It gives no judgement on the decision. This is a political subject in India; read the passage yourself
      (`SCRIPT_TA.md`, N16) and decide whether it stays.
  13. **N18: the closing question** (should private banks hold the power to create money?) is left open, with the Swiss
      vote of 2018 and both sides' arguments. The film does not take a side and asks nothing of the viewer.
- **The pictures** (49, all generated; rules: no face of a real person, no writing, no legible note or coin, no real
  bank's logo or building). All were looked at on reduced sheets and a few enlarged, none at full size. What a viewer may
  notice:
  - Every bank branch, office, vault and press is invented. The "central bank" (pictures 008, 028, 029) is a generic
    stone building with columns and is **not** the Reserve Bank's building in Mumbai. The government building (034) is a
    generic red sandstone block, not a real ministry.
  - Notes are shown as blank lilac and grey-green slips on purpose. In 038 and 039 (Zimbabwe) some slips carry a faint
    printed pattern; nothing on them can be read and no real note is imitated.
  - 020: a faint plaque on a wall, not legible. 022: an empty yellow signboard band on one building, and a man in the
    foreground seen small from the front. 023: blurred notices behind a counter. 027: a vendor's face in deep shadow.
    031: blurred shop signs at the left edge and passers-by at dusk whose faces are dark. 032: a woman at a stall seen in
    profile, small.
  - 025: the boardroom is a modern glass room, more corporate than an Indian bank's.
  - 037–039 stand for Zimbabwe in 2008: an invented shop, street and road, not photographs of that time.
  - 042, 043: Selvi's workshop and her last instalment are told over women seen from behind and over hands; in 043
    blurred figures sit in the background of the bank, no face can be made out.
  - 046 (N16, the queue outside a bank): an invented street and invented people, **not a photograph of November 2016**.
    Most stand with their backs to the camera; three men at the far end of the queue face it, small. The description
    says that every scene is an illustration; the film itself does not.
  - 048 (N18): an invented Swiss village square with a wooden box on a table. Swiss votes are mostly cast by post; the
    picture stands for "a vote", not for how that vote was held. A small notice board on the wall carries faint lines
    that cannot be read.
- **Known flaws left in:**
  - Where a line has no picture of its own, a picture from earlier in the film comes back (the table is in
    `script/fx_table.mjs`, `REUSE`).
  - Selvi's story is told over hands and figures seen from behind; the same woman is not recognisable from one picture
    to the next.
  - The sound of each clip was levelled by measurement, not by ear.
  - N17, last line ("a signature someone put in a bank branch"): the first render ended on the market street; it was
    rendered again to end on the hand that signs (picture 028 of N08, used a second time). `EP39_N17_v2.mp4` is the valid
    part and the one in the film.
  - Plates were timed to the measured start of each sentence; a row can still come in a fraction of a second before or
    after its word.
- **Policy check** (`YOUTUBE_POLICY.md`, section 14): the form (six double entries), the opening (a claim: of a hundred
  rupees thirteen are printed) and the closing (an open dispute) differ from EP37 and EP38, and the row is in
  `SERIES_LOG.md`. No advice on money in the narrator's voice. No real person's face or voice. Nothing that reads as a
  current event: the rate rise of 4 December 2026 is told as a dated example. What only you can do: read the script, watch
  the film, write your role into the description, and keep this the only upload of its day.

## 5. What is different in this film (for the series log)

| | EP37, EP38 | EP39 |
|---|---|---|
| Form | Twelve dated lines in the subject's own hand; one trench read from the top down | Six transactions, each written on both sides of a balance sheet; then the three books read together |
| Opening | A moment of life; a number | A claim: of Rs 100, 13 are printed and 87 are written |
| Closing | A plain fact; a look back at the source | An open dispute, left open: should banks hold the power to create money? |
| Chapter cards | Line card; layer card | Account card: "கணக்கு n / 6", whose book it is, one entry on the asset side and one on the liability side, six boxes |
| Pictures | Reproductions, generated scenes and plates | 49 generated scenes, no reproductions; the two-sided account drawn in code as the film's own picture (entries are written in and struck out as the voice says them), with lists, pairs of figures and three quotations |
| Tags | Five; five | Five: law or rule (9 lines), what a central bank says (20), published number (10), recorded fact (17), our explanation (36) |
| Length | 70 min 40 s; 23 min 59 s | 23 min 51 s, as asked (20–30) |
| New rule | Paper against ground in every layer | Asset side mint, liability side blue, everywhere; a plate shows only words the voice says; no advice |

Same as before: the narration voice, generated stills with slow moves, captions at the bottom.
