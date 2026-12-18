# EP45 outline

**பட்டுப் பாதை · உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்**
(The Silk Road · what really travelled? · one map · eight loads)
Topic as given: "The Real Impact of the Silk Road | Extra Long Historical Documentary", "120+ Minutes".
Planned: about 7,300 s of film (2 h 2 min) in eight parts of about 16 minutes; 79 narration clips and an end card.

## The form: a caravan's load list

The usual film on this subject follows a road from east to west. This one keeps the map still and follows what moved on it.
There is one network of routes on one map, and eight loads. Each load is asked the same three questions:

1. Where did it set out?
2. Who carried it?
3. How long did it take to arrive?

Each load ends with a consignment slip, spoken and shown: the load, the place it set out from, its carriers, the time it
took. The end card lays the eight slips side by side, and the answer to the title question is the difference between
them: a disease crossed the continent in about eight years, the craft of paper took about a thousand.

Why this form for this subject: the phrase "Silk Road" names a road and a cargo, and both halves mislead. There was no
single road, and silk was not the cargo that changed the most. A load list takes the cargo one item at a time and lets
the times be compared.

Types (rule of `projects/SERIES_LOG.md`): opening **CLAIM**, closing **REF**. The two films before were NUM / OPEN (EP43)
and LIFE / FACT (EP44), so both types are free. EP42 used the same pair three films ago.
Form of the two films before: four sentences of a story checked one by one (EP43); a rule followed upstream over four
milestones (EP44). Neither is a list of cargoes on a fixed map.

## Evidence marks

Every statement carries one mark at the top of the screen.

| Mark | Tamil | Meaning |
|---|---|---|
| F | பதிவான உண்மை | on record: a find, a document, a dated event |
| W | அந்தக் காலத்து எழுத்து | a writer of the time says so (the writer may be wrong) |
| T | சொல்லப்படுவது | tradition: told later, no document of the time |
| E | மதிப்பீடு | an estimate |
| H | ஆய்வாளர் விளக்கம் | a historian's reading |
| O | எங்க விளக்கம் | our own reading |

## The maps

Land, sea, deserts, mountains, towns and routes only. **No political borders**, ancient or modern.
Every map is a specification in `film/maps.mjs`, drawn in code and rendered to a still by `tools/mapgen.mjs`.
A name stands on a map only once the voice has said it, in that clip or an earlier one.
Accuracy: towns are placed to about 0.1 degree. Routes are smooth lines through named towns, not surveyed tracks.
Mountain ranges and deserts are signs, placed by hand.

## The eight parts

Part 1 is written and recorded (N10 excepted). Parts 2 to 8 are a plan: every item is checked in that part's section of
`FACT_SHEET.md` before the part is recorded, and items that fail are dropped or marked.

| Part | Clips | Load | Set out | Carriers | Time | Main matter |
|---|---|---|---|---|---|---|
| 1 | N01–N10 | **பேரு** the name | Germany | geographers and a traveller | 100 years (1838–1938) | The claim and the three errors. Richthofen 1877, Ritter 1838, Hedin 1936/38. The route map: Chang'an, the Hexi corridor, Dunhuang, the two edges of the Taklamakan, Kashgar, the Pamir, Samarkand, Merv, Persia, Antioch. Zhang Qian 138–126 BCE. The war for the horses 104–101 BCE. Silk as army pay. Rome: Palmyra, the Senate, Seneca, Pliny. Gan Ying 97, the embassy of 166: the two empires never met. The Roman gold in Tamil Nadu. The lawsuit of about 670: two camels, four cattle, one donkey |
| 2 | N11–N20 | **வணிகர்கள்** the merchants | Samarkand | the Sogdians | about 500 years (4th–9th c.) | Sogdiana. The "Ancient Letters" of 313–314 found in a watchtower near Dunhuang, among them a wife's letter. The slave contract of 639 from Turfan. The colonies along the route and the office of *sabao*. The house paintings of Afrasiab and Panjikent. The Sogdian tombs of Xi'an (579–580). The Mount Mugh papers of 722. An Lushan, 755. What is left: a language spoken in one valley |
| 3 | N21–N30 | **ஒரு மதம்** one religion | the Ganges plain | monks, translators, donors | about 500 years to take root in China | The Kushans and Gandhara. An Shigao at Luoyang, 148. Kumarajiva of Kucha. Faxian 399–412, Xuanzang 629–645. Bamiyan. The caves of Dunhuang from 366. The printed Diamond Sutra of 868. The tradition of Bodhidharma from Kanchipuram (mark T) |
| 4 | N31–N40 | **பல நம்பிக்கைகள்** many beliefs | Persia, Mesopotamia, Arabia | refugees, envoys, merchants, armies | each its own | Zoroastrians. Mani and the Uyghur court, 762. The Church of the East: Alopen 635, the stele of 781. A Jewish merchant's letter from Dandan-Uiliq. Islam: Talas 751, the Karakhanids about 960. The edict of 845 |
| 5 | N41–N50 | **காகிதமும் எண்களும்** paper and numbers | China; India | clerks, merchants, monks (not prisoners: that is the story); astronomers and merchants' reckoners | paper about 950 years (105 to Xàtiva 1056); the numerals 574 (628 to 1202) | The word காகிதம். Paper before and after Cai Lun, 105 (Fangmatan, Xuanquanzhi). Strips to paper inside China (404). The story of Talas, marked as a story. Baghdad 794–795, Egypt, Xàtiva 1056. Paper and the palm leaf in India. The zero: Brahmagupta 628, Cambodia 683, Gwalior 876, Bakhshali redated. The numerals refused in Tang China (718). Al-Khwarizmi about 825, Fibonacci 1202. Chess left out |
| 6 | N51–N60 | **பயிர்களும் கருவிகளும்** crops and tools | every direction | mostly nameless: envoys, hostages, craftsmen, monks, steppe riders | from one journey (sugar, 647) to seven hundred years (cotton) | N51 names that lie (Persian apple, Persian vegetable). N52 grape and alfalfa; Laufer against the Zhang Qian legend; spinach 647. N53 peach and apricot west; Xuanzang's hostages at Cīnabhukti (T). N54 sugar boiling, Magadha 647; சீனி. N55 cotton: Turfan 477, the tax offices of 1289. N56 the silkworm: the Khotan princess and the panel; Procopius's monks. N57 the stirrup: 302, 415, the Avars, the *Strategikon*. N58 glass: the Yuezhi traders at the Northern Wei capital. N59 the Turfan karez: old-looking, recent. N60 slip 6; hand-over to load 7 (an empire and a disease) |
| 7 | N61–N70 | **ஒரு பேரரசும் ஒரு நோயும்** an empire and a disease | the Mongolian steppe; the Tian Shan | horsemen; grain ships (rats, fleas) | nine months for a merchant; about eight years for the plague | N61 the conquest first (Otrar 1218, 1219–21, Baghdad 1258). N62 the yam and the paiza; Marco Polo. N63 craftsmen moved by force (Herat to Beshbalik 1221; Boucher's silver tree, 1254). N64 Pegolotti's handbook, about 1340: 280 days, "perfectly safe", and he never went. N65 Rabban Sauma, Beijing to Paris, 1287. N66 the gravestones of Kara-Djigach, 1338–1339. N67 the DNA study of 2022 and Green's objection. N68 Caffa (T) against Barker's grain ships; Messina 1347. N69 the spread, Ibn al-Wardi, the toll; eight years. N70 slip 7; 1368; the "Ottomans closed the road" story; hand-over to the sea |
| 8 | N71–N80 | **கடல்** the sea | every port | the monsoon; merchant guilds | forty days | N71 the monsoon; a camel carries 150 kg. N72 the Muziris papyrus: one ship = over 1,600 camels = a seventh of Pliny's yearly sum. N73 Tamil names on potsherds at the Red Sea, in Oman, in Thailand. N74 Arikamedu and Pattanam. N75 the guilds: Takuapa (9th century), Barus (1088). N76 the Belitung wreck (826): 60,000 bowls; heavy and cheap goods go by sea. N77 the Cholas: embassies to the Song, the raid of 1025. N78 Quanzhou, the Tamil inscription of 1281 in Kublai's name; Marco Polo goes home by sea. N79 Zheng He and the Galle stone (1409); 1498. N80 slip 8, the eight slips read out, the three mistakes answered, the close |

## Promises made in the recorded part 1 that later parts must keep

- The film is "two hours".
- A mark for every statement.
- "A disease crossed a continent in about eight years": part 7 (Issyk-Kul 1338–39 to Messina 1347).
- "The craft of paper took about a thousand years": part 5 (Cai Lun 105 to Europe in the 12th–13th centuries).
- The camel's pace: thirty kilometres a day.
- The sea route with Tamilakam at its centre is load 8.
- Load 2 is the Sogdians of Samarkand.

## Picture language

- **Maps drawn in code** carry the argument: 22 specifications so far.
- **Generated pictures** (look G) show places and things as they might have looked: no close face, no writing. They are
  never offered as proof.
- **Reproductions** (look W) are shown whole on a dark mat with a credit line; `shots/works.tsv` records the source.
- **Plates**: year, number card, pair, list, quotation, term, page, chips, and two new ones made for this film: the load
  list (`loads`, eight numbered bales) and the consignment slip (`slip`, to be written with N10).
- Colours: lamp-lit paper white, saffron for land routes and accents, teal for sea routes, cinnabar red for the error and
  the enemy.

## Delivery

Eight part files of about 16 minutes and one joined film. Each part is rendered, checked and uploaded when it is ready,
so that the work survives a reset of the machine. The joined film will be about 3.5 GB at the bitrate of the earlier
films; it goes to Drive in pieces through the relay (`tools/relay/README.md`).
