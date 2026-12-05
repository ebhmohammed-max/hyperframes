# EP30 outline: பசிபிக் மேல விமானம் பறக்காதா? · லாஸ் ஏஞ்சலஸ் → டோக்கியோ · ஒரு பயணம், அஞ்சு இடம்

Topic as given by the user: "Why Commercial Airplanes Never Fly Directly Over the Pacific Ocean". Length asked: about 8–10 minutes.

## The premise is only half true, and the film says so

Planes do cross the Pacific every day (Los Angeles–Sydney, California–Hawaii, Sydney–Santiago), and a Los Angeles–Tokyo flight is over
the North Pacific for most of its time in the air. What is true: such a flight does not follow the straight line of a flat map, and for
decades the distance to the nearest runway decided where twin-engine aircraft could go. The film therefore puts the sentence to the test
instead of repeating it. The title asks a question; the narration marks the sentence itself with the tag "பரவலான நம்பிக்கை" (popular belief).

## Form: one flight, followed from gate to gate

An illustrative Los Angeles → Tokyo (Narita) flight is followed along its shortest path. The film pauses at five places on that path, and
at each place explains the one thing that matters there. A route is the natural shape for a film about a route: the viewer sees the arc
grow on the globe while its reasons are given in the order a passenger would meet them.

| Not repeated | EP28 | EP29 | EP30 |
| --- | --- | --- | --- |
| Form | object register | hearing of three claims | **one flight, gate to gate, five places** |
| Opening | NUM | YOU | **LIFE** (a passenger opens the seat-back map) |
| Closing | Q | REF | **FACT** (planes do cross; what they avoid is the flat map's straight line) |
| Tags | fact, Carter wrote, study, not certain, opinion | recorded fact, in the documents, not certain, opinion | recorded fact · our calculation · popular belief · opinion |

What is ours: the choice to test the sentence and not repeat it; the single flight as the thread; the distances computed for the film
(`tools/geo.py`) where the published figures disagree; the Midway runway and the Air India route as the two examples; the code-drawn
globe, flat map, range circles and wind band; the sorting of every line by tag.

The flight is a composite, not a named service: positions are computed on the great circle between the two airports. Real flights are
moved north or south of it each day by the wind (said in place 4). No airline is named for it and no person is shown.

## Clips (9; 44 lines; 8,262 characters; about 9 minutes)

| Clip | Place | Card | Content |
| --- | --- | --- | --- |
| N01 | opening | | the passenger, the seat-back map, the plane turns north; the popular answer; half true, half wrong |
| TITLE | | | title, no voice |
| N02 | 1 | லாஸ் ஏஞ்சலஸ் · 0 கி.மீ. | Mercator 1569; the string on a globe; 9,236 against 8,754 km; 483 km |
| N03 | 2 | 2,190 கி.மீ. · கரையை விட்டு கடலுக்குள்ள | two engines; the 60-minute rule of 1953; three and four engines |
| N04 | 2 | | 120 minutes in 1985 (Boston–Paris), 180 in 1989 (Hawaii), 370 today; what was true in the fear |
| N05 | 3 | 4,380 கி.மீ. · வழியோட வடக்கு உச்சி | Shemya 660 km, Cold Bay 860 km; on the flat-map line Midway 1,000 km, Honolulu 1,900 km; Midway kept for emergencies; the 2026 notice |
| N06 | 4 | 5,780 கி.மீ. · தேதிக் கோட்டை தாண்டி | the jet stream; Ooishi in the 1920s; Pan Am 1952 |
| N07 | 4 | | west against the wind, east with it; 11 h 50 against 9 h 45; tracks drawn daily; Air India 2016 |
| N08 | 5 | 7,880 கி.மீ. · ஜப்பான் கரை நெருங்குது | the sentence again; North Pacific is Pacific; Los Angeles–Sydney, Hawaii, Sydney–Santiago; Auckland–Buenos Aires 2015 |
| N09 | 5 | | the size of the Pacific; three things a route looks at; landing; the closing fact |
| END | | | one line and the channel line |

## Graphics drawn in code (planned)

- a globe (orthographic projection of real coastlines) with the great-circle arc growing along it, and the plane's position at each place;
- the flat (Mercator) map of the same ocean with the straight line and the same arc bowed north;
- range circles round the diversion airports: 60, 120, 180 minutes;
- the nearest-runway plate: Shemya and Cold Bay against Midway and Honolulu;
- the jet stream band, westbound and eastbound tracks, the two flight times as bars;
- the Air India plate: two ways round from Delhi to San Francisco;
- the three Pacific crossings of place 5;
- place cards ("இடம் n / 5", distance flown, position), own title card and end card.
