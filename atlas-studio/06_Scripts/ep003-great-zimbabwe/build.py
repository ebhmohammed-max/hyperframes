# EP003 "The City They Erased" (Great Zimbabwe) — script source of truth, V2 schema.
# Writes ../10_Animation_Projects/ep003-great-zimbabwe/episode.json
# VO ~1,060 words ≈ 7:10 at 149 wpm + 7 chapter cards + title/end cards ≈ 8:10.
#
# REVISION 1 (16 Dec, after research + Bible rewrite pass; fixes vs pilot draft):
#   - "largest stone city south of the pyramids" → "largest stone structure south of
#     the Sahara" (Met/UNESCO phrasing; the pyramids claim is not sourced).
#   - "ten thousand people lived inside its walls" → "perhaps ten thousand people;
#     almost none inside the walls" (Chirikure 2017 dispute + elite-only occupation).
#   - "the lie took three centuries to die" → "the state refused for another
#     seventy-five years" (1905→1980; three centuries was false).
#   - New through-line: the soapstone bird (Posselt→Rhodes→Bent→flag→home).
#   - C04/C06 tightened; every quote marked VERBATIM is sourced in FACT_LEDGER.
# All facts flagged and verified in 05_Content_Research/ep003-great-zimbabwe/.
import json, os

T = "The Court on the Hill"
CLIPS = [
 dict(id="C01", sec="HOOK", lines=[
  dict(text="In southern Africa, a wall rises out of the savanna. Dry granite, laid without a drop of mortar. Great Zimbabwe.",
       img=["aerial-enclosure"]),
  dict(text="The largest ancient stone structure south of the Sahara. Eleven metres high, two hundred and fifty around. At its peak, perhaps ten thousand people. Almost none of them lived inside the walls.",
       img=["wall-detail", "conical-tower"],
       fx=dict(stat=dict(big="11 m", label="height of the Great Enclosure wall", source="Great Zimbabwe National Monument", at=0))),
  dict(text="Gold from this land reached the Swahili coast. Chinese porcelain and Persian glass came back the other way, and stayed in the ground.",
       img=["gold-beads", "celadon"]),
  dict(text="When the outside world finally examined the ruins, the answer to one simple question was refused. In print. By law.",
       img=["engraving-camp"],
       fx=dict(letter=dict(at=1, lines=4))),
  dict(text="Who built Great Zimbabwe?",
       img=["hill-complex"]),
  dict(text="The evidence answered in 1905. The state refused to accept it for another seventy-five years.",
       img=["museum-case"]),
  dict(text="This is the story of the city they erased, and the scholars who would not let it stay erased.",
       img=["savanna-dawn", "cattle-dawn"]),
 ]),
 dict(id="C02", sec="BODY", title=dict(eyebrow="CHAPTER ONE", main="The Court on the Hill", sub="Symbaoe, recorded 1531"), lines=[
  dict(text="Start with what the city actually was, because the truth was written down early. In 1531, Portuguese officers at Sofala recorded the local name for the ruins. Symbaoe. In the language of that coast: the court.",
       img=["sofala-coast", "portuguese-anchor"],
       fx=dict(doc=dict(k="Sofala, 1531", rows=[["Symbaoe — the court", 0], ["local name, recorded in Portuguese dispatches", None]], foot="Vicente Pegado, captain of Sofala"))),
  dict(text="It was one of more than five hundred walled towns raised by the ancestors of the Shona, and the greatest of them. A capital of cattle and gold.",
       img=["valley-walls", "cattle-herd-ancient"]),
  dict(text="The granite split off the hills in flat slabs. Fire, then water, then hands. A million dressed blocks, no mortar, courses so even they still stand six centuries on.",
       img=["quarry-fire", "masonry-courses"]),
  dict(text="Why build in stone at all? Everyone around lived in wood and clay. That was the point. A stone wall could be seen from a day's walk away, and it said: a king keeps his court here.",
       img=["enclosure-wide", "hill-throne"]),
  dict(text="On the hill, the spiritual seat. In the valley, the people. Inside the Great Enclosure, the inner circle of the court. A few hundred people, close to power.",
       img=["hill-complex", "enclosure-interior"]),
  dict(text="Eight carved soapstone birds stood on its walls and monoliths. Remember the birds. One of them is about to have a very strange afterlife.",
       img=["soapstone-birds", "bird-monolith"]),
 ]),
 dict(id="C03", sec="BODY", title=dict(eyebrow="CHAPTER TWO", main="Gold Roads", sub="Sofala · Kilwa · China"), lines=[
  dict(text="The wealth beneath the stone was gold. Dust and beads, weighed and carried east on paths that ran hundreds of kilometres to the coast.",
       img=["gold-working", "trade-path"]),
  dict(text="At Sofala and Kilwa, Swahili merchants loaded it onto dhows, and it sailed for Arabia, India, and China. In exchange, the world's goods came inland. Glass beads. Celadon porcelain. Persian faience.",
       img=["dhow-sea", "trade-goods"]),
  dict(text="Then, some time in the 1400s, the city emptied. No single cause is settled. Grazing and firewood may have run thin. Trade may have shifted north. A prince called Mutota led a new state to the Zambezi, and the court moved. The rest followed.",
       img=["empty-enclosure", "savanna-mist", "mutota-north"]),
  dict(text="For four hundred years, the stones kept quiet. The next people to take a serious interest in them arrived with a theory already packed.",
       img=["ruins-overtaken", "trail-silhouette"]),
 ]),
 dict(id="C04", sec="BODY", title=dict(eyebrow="CHAPTER THREE", main="The Theory Arrives", sub="1871 · Ophir"), lines=[
  dict(text="1871. A German geologist named Karl Mauch reached the ruins, guided in by a local hunter. He had been told they might be Ophir, the biblical land of King Solomon's gold.",
       img=["explorer-trail", "mauch-camp"]),
  dict(text="One piece of timber in a doorway looked to him like cedar. Cedar meant Lebanon. Lebanon meant Solomon's temple. He wrote it down as if it were settled.",
       img=["timber-doorway"]),
  dict(text="Understand what was at stake. Rhodes' company had just chartered the land. If a great civilisation had come and gone, the new arrivals were not taking anything. They were inheriting.",
       img=["pioneer-column", "charter-office"]),
  dict(text="1889. A hunter named Willi Posselt climbed the sacred hill, though the people of the valley warned him off. He found the soapstone birds standing around an altar, paid their keeper in blankets, and hacked the finest one off its pedestal.",
       img=["sacred-hill", "bird-altar", "keeper-bribe"],
       fx=dict(letter=dict(at=1, lines=4))),
  dict(text="He sold it to Cecil Rhodes. Rhodes put it in his library, and copied it in stone, three times life size, for the gates of his English estate.",
       img=["groote-schuur", "estate-gates"]),
  dict(text="Then he paid for a proper investigation. Theodore Bent dug in 1891, looked at the same birds, and decided they matched the art of the ancient Near East. The carvers were written out of their own city.",
       img=["bent-dig", "bent-birds"]),
 ]),
 dict(id="C05", sec="BODY", title=dict(eyebrow="CHAPTER FOUR", main="Digging for Phoenicians", sub="1902 · Richard Hall"), lines=[
  dict(text="1902. The new colony passed a law to protect the ruins, and appointed a curator. His name was Richard Hall, and he came from a company that had spent years mining ruins for gold.",
       img=["law-document", "hall-figure"]),
  dict(text="Hall's stated purpose was to clear the site of what he called the filth and decadence of the native occupation. He meant the traces of the people who actually lived there.",
       img=["debris-shovel", "ruin-stripped"]),
  dict(text="He dug out metres of layered soil, hunting the ancient builders underneath. There were no ancient builders underneath. The city's true age and its true people were in the layers he threw away.",
       img=["strata-layers", "trench-ruin"]),
  dict(text="A visiting archaeologist called it reckless blundering, worse than anything he had ever seen. Hall found nothing that was not African. He kept the Phoenicians anyway.",
       img=["trench-waste"],
       fx=dict(doc=dict(k="What the ground actually held", rows=[["Persian beads and glass", 0], ["Chinese porcelain", None], ["14th-century and later, every layer", None], ["Phoenicians", 2, "hi"]], foot="His finds, his conclusions apart"))),
 ]),
 dict(id="C06", sec="BODY", title=dict(eyebrow="CHAPTER FIVE", main="The Answer, Twice", sub="1905 · 1929"), lines=[
  dict(text="1905. The British Association sent a trained Egyptologist, David Randall-MacIver. He dug the deposits that remained, at seven related sites, and compared what came out.",
       img=["maciver-dig", "seven-sites"]),
  dict(text="Pottery, ironwork, houses. His verdict: African in every detail, and medieval in date. He published it. Settler opinion filed it under controversial, and moved on.",
       img=["finds-table", "mediaeval-book"]),
  dict(text="1929. They sent a second archaeologist, Gertrude Caton-Thompson, with an all-woman field team. In 1929, that was itself a statement. She had twelve days.",
       img=["field-team", "hill-pits"]),
  dict(text="She put her trenches in refuse heaps and untouched ground. Out came domestic ironwork, glass beads, and a gold bracelet. Nothing foreign. Nothing ancient.",
       img=["trench-finds", "gold-bracelet"]),
  dict(text="Her conclusion was one sentence, and it has held for a century. Examination of all the existing evidence, gathered from every quarter, still can produce not one single item that is not in accordance with the claim of Bantu origin and medieval date.",
       img=["report-cover"],
       fx=dict(quote=dict(t="Examination of all the existing evidence... can produce not one single item that is not in accordance with the claim of Bantu origin and medieval date.", src="Gertrude Caton-Thompson, 1929", at=0))),
  dict(text="The Rhodesian press reviewed her work with fury. And when the radio-carbon method arrived in the 1950s, it agreed with her, date after date after date.",
       img=["press-papers", "c14-lab"]),
 ]),
 dict(id="C07", sec="BODY", title=dict(eyebrow="CHAPTER SIX", main="Unsayable", sub="1965 · 1980"), lines=[
  dict(text="Here the story stops being about archaeology. In 1965, the white-minority government declared independence to keep power, and the authorship of Great Zimbabwe became a matter of state.",
       img=["parliament-dark", "control-room"]),
  dict(text="Guidebooks were edited. Museum displays were steered. A member of parliament demanded that official findings be corrected. By 1970, official publications were barred from stating the African origin as fact.",
       img=["guidebook-hands", "museum-steered"],
       fx=dict(doc=dict(k="The record, corrected", rows=[["1965 · a commission reports: indigenous origin", 0], ["1962 · an MP demands a guidebook be withdrawn", None], ["1970 · official publications barred from stating it as fact", 1]], foot="Censorship of guidebooks, museums, school books was daily occurrence"))),
  dict(text="Peter Garlake ran the monuments service. He had published the truth plainly, and was told to present the settler theory as its equal. He resigned in 1970 and left the country.",
       img=["garlake-office", "resign-door"],
       fx=dict(letter=dict(at=0, lines=3))),
  dict(text="Paul Sinclair, the archaeologist on site, was told to withhold the correct information. A trustee spelled it out. He could say the yellow people built it. He could not mention the radio-carbon dates.",
       img=["sinclair-office", "trustee-shadow"]),
  dict(text="You could say Phoenicians. You could say Sabaeans. You could not say dates. Dates are stubborn. Dates do not ask permission.",
       img=["redacted-doc", "c14-graph"]),
 ]),
 dict(id="C08", sec="BODY", title=dict(eyebrow="CHAPTER SEVEN", main="The Name Comes Home", sub="1980 · dzimba dza mabwe"), lines=[
  dict(text="The war ended in 1980, and the new country needed a name. It chose the city's own. Dzimba dza mabwe. Houses of stone. Zimbabwe.",
       img=["independence-crowd", "new-dawn-ruins"]),
  dict(text="The soapstone bird went onto the flag, onto the coins, onto everything the colony had put it on. Now it meant the people who carved it.",
       img=["bird-emblem", "coins-bird"]),
  dict(text="The birds came home too. In 1981, South Africa returned four of them, in exchange for a museum's collection of bees, wasps, and ants. That is not a joke. That was the price.",
       img=["exchange-crate", "insect-drawers"]),
  dict(text="The pedestal that reached Berlin in 1907 came back in the two-thousands, and a bird stood whole again. The last one, from Rhodes' own house, arrived home only in this decade.",
       img=["berlin-pedestal", "bird-reunited"]),
  dict(text="Who built Great Zimbabwe? The ancestors of the Shona. When? Twelfth to fifteenth century, and the dates still agree. And the refusal? Seventy-five years, in print, by law, until the law ran out of country.",
       img=["aerial-enclosure", "wall-detail"],
       fx=dict(stat=dict(big="75", label="years the settled answer was officially refused", source="1905 to 1980", at=0))),
 ]),
 dict(id="C09", sec="END", title=dict(eyebrow="EPILOGUE", main="Still Open", sub="what the stones keep"), lines=[
  dict(text="Some questions the ruins have honestly kept. Why the city emptied is still argued. The land, the trade, the politics, or a mix of all three.",
       img=["mist-ruins", "empty-tower"]),
  dict(text="What the conical tower meant to its builders, no one can say. What the birds watched over, on their walls, is likewise gone.",
       img=["tower-dusk", "bird-silhouette"]),
  dict(text="But the question that mattered was never open for long. It was answered twice by careful hands, closed by force, and reopened the day the force ran out of years.",
       img=["bird-close", "museum-light"]),
  dict(text="Before this city, there was another capital to the south, on a hill of gold, where a small golden rhino was buried with a king. That story is next. The evidence is patient. It can wait for you.",
       img=["golden-hill", "mapungubwe-dawn"]),
 ]),
]

words = sum(len(l["text"].split()) for c in CLIPS for l in c["lines"])
ep = dict(id="ep003-great-zimbabwe",
          title="The City They Erased",
          subtitle="Great Zimbabwe",
          clips=[dict(id=c["id"], sec=c.get("sec"), title=c.get("title"),
                      lines=[dict(q=i, **l) for i, l in enumerate(c["lines"])]) for c in CLIPS])
out = os.path.join(os.path.dirname(__file__), "..", "..", "10_Animation_Projects", "ep003-great-zimbabwe", "episode.json")
os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump(ep, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
imgs = sorted({n for c in CLIPS for l in c["lines"] for n in (l.get("img") or [])})
print(f"episode.json: {len(CLIPS)} clips, {sum(len(c['lines']) for c in CLIPS)} lines, {words} words "
      f"(~{words/149:.1f} min VO; film ≈ {words/149 + len([c for c in CLIPS if c.get('title')])*6.2/60 + 16/60:.1f} min), {len(imgs)} images")
