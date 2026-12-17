#!/usr/bin/env python3
"""Generate subs/narration.srt + narration.vtt from the exact TTS texts.

Run AFTER all chunks exist (narration_11b + B1-B5 pending speech cap).
Timing = per-chunk proportional by character count (uniform TTS rate), anchored
on ffprobe durations, with silence gaps from build_audio.ORDER excluded.
"""
import os, re, subprocess, sys

BASE = os.path.dirname(os.path.abspath(__file__))          # production/film
sys.path.insert(0, BASE)
from build_audio import ORDER, ASSETS, FFPROBE, ATTEMPO     # noqa: E402

# Exact texts sent to generate_speech (verbatim). n11b / B1-B5 filled after synthesis.
T = {}
T["n:01"] = ("In A.D. 51, the granaries of Rome had about fifteen days of grain left. "
 "A city of a million people, the largest city on Earth, with two weeks of bread. "
 "The emperor did the only thing he could think of: he ordered ships to sail in winter. "
 "The seas were closed. The winds were wrong. And somehow, the grain arrived. "
 "So how do you feed a million people who grow almost none of their own food? "
 "You build an invisible machine, a machine of ships, harbors, contracts, and fear. "
 "This is the story of the fleet that fed Rome.")
T["n:02"] = ("Start with the problem. Rome's countryside couldn't feed Rome. "
 "The soil around the city had been swallowed by villas and vineyards; grain was less profitable than wine. "
 "So the capital imported all of its bread wheat. Every loaf. Where did it come from? "
 "Three breadbaskets: Sicily and Sardinia close by, North Africa, modern Tunisia and Libya, "
 "and Egypt, which after thirty B.C. became the single largest source. "
 "The historian Josephus claimed Africa alone could have fed Rome for eight months a year, and Egypt for four. "
 "And then there were the recipients of the grain dole: roughly two hundred thousand adult male citizens, "
 "each entitled to about thirty-three kilograms of grain a month. "
 "Modern historians still argue whether that fed a family, or just the man at its head.")
T["n:03"] = ("Now the numbers that matter. To keep this city alive, early imperial Rome needed "
 "somewhere between eight hundred and three thousand sea voyages every year. "
 "Sources disagree on the exact count, depending on what you include, "
 "but even the low estimate means something close to five big merchant ships arriving every single navigable day. "
 "Grain, sacks, rope, hulls, harbors, tokens, warehouses: an entire civilization balanced on a sea road. "
 "It would be nearly two thousand years before any city matched that scale of supply. "
 "And every link in that chain could break. Let's start with the weakest one: the ships themselves.")
T["n:04"] = ("The Romans called them corbitae: broad, round-bottomed baskets of wood, built for volume, not speed. "
 "Most were small, seventy to a hundred and fifty tons. The big grain freighters pushed three hundred and fifty tons. "
 "Call it a modern shipping container's worth of wheat, hanging on wooden planks. "
 "And the cargo rules were brutal. Grain traveled in sacks, never loose, because wet grain swells. "
 "It germinates. It can split a ship's hull open from the inside. "
 "Every cargo had to be dried like timber, or weevils and mold would finish what the sea started. "
 "Then there was the Isis. The sophist Lucian saw her at Piraeus around A.D. 150: "
 "fifty-five meters long, a hold deep enough to stand in for four stories.")
T["n:05"] = ("Casson calculated she could carry twelve hundred tons of grain. "
 "Rickman thought the ancient figures were tall tales. "
 "Either way, ships that size were real enough to move empires. "
 "Who owned all this? Not the state. Private shipowners: the navicularii, "
 "guilds of merchants who contracted with the government, earned tax breaks and legal privileges, "
 "and carried the emperor's grain alongside their own. "
 "Lose a ship in a winter storm, and state insurance might cover you. "
 "And what a voyage it was. Eastbound with the wind, as little as ten days to Alexandria. "
 "Westbound, laden, fighting contrary winds: a month. On average, Casson counted nearly seventy days. "
 "The big Egypt ships made one round trip a year. "
 "And from mid-November to March, the sea was closed: the mare clausum, "
 "because the Mediterranean in winter did not forgive.")
T["n:06"] = ("The apostle Paul took one of these ships, late in the season, A.D. 62. "
 "Two hundred and seventy-six people aboard. Off Crete, the wind turned; the ship went down on Malta. "
 "Every winter, Rome gambled that its grain ships would beat the calendar. "
 "But suppose the ships survive the sea. Then a worse problem: "
 "getting a three-hundred-ton hull into a river that keeps filling with sand. "
 "Ostia, Rome's original port, was dying. The Tiber silted up its own mouth, year after year. "
 "Deep-draft freighters couldn't cross the sandbars, so lighter boats rowed out through the surf, "
 "hand-bauled the sacks, and ferried them ashore. Slow. Dangerous. "
 "A storm could destroy a season's supply at anchor.")
T["n:07"] = ("So in A.D. 42, Emperor Claudius dug an entirely new harbor: "
 "two hundred and fifty hectares of open sea, four kilometers north of Ostia. "
 "For its lighthouse, engineers took a giant ship, the very vessel that had once carried an obelisk from Egypt, "
 "filled it with concrete, sank it, and built their tower on top. "
 "A ship becomes the foundation of a harbor. That's Rome in one image. "
 "It opened in A.D. 64. And then, in A.D. 62, before the official opening, mind you, a storm hit. "
 "Grain ships sank. Inside the harbor built to protect them. "
 "Trajan's engineers got the message. In A.D. 103 they dug a second basin: "
 "a perfect hexagon of sheltered water, roughly a third of a square kilometer, "
 "lined with docks and warehouses, the Empire's largest storage complex.")
T["n:08"] = ("A ship could unload, store, and reload behind breakwaters that took the sea's worst out of play. "
 "Then the chain: sacks into lighters, lighters into ox-drawn barges, thirty kilometers up the Tiber, "
 "and then into the horrea, Rome's state granaries. "
 "Thick concrete walls, raised floors, vent shafts to keep the wheat cool and dry. "
 "Portus remained Rome's main port for over five hundred years. "
 "Engineering solved the sea and the river. But grain doesn't move for free, "
 "and in Rome, bread was never just food. It was a weapon. "
 "In 123 B.C., the reformer Gaius Gracchus passed a law: citizens could buy grain at a fixed, cheap price. "
 "Fifty-five years later, the tribune Clodius made it free. Five modii a month, "
 "paid for partly by annexing Cyprus. Once Rome's poor ate for free, no politician could ever take it back.")
T["n:09"] = ("In fifty-seven B.C., riots over shortages and prices paralyzed the city. "
 "The Senate handed one man, Pompey, a five-year command over the entire grain supply: "
 "armies, fleets, his own deputies, state cash. "
 "He'd already cleaned up Mediterranean piracy with five hundred ships a decade earlier. "
 "Grain prices fell. The streets went quiet. "
 "Emperors understood the stakes. In A.D. 22, Tiberius told the Senate that neglecting the grain supply meant, "
 "his words, the utter ruin of the state. "
 "Juvenal gave it a sneer that outlived the empire: bread and circuses. "
 "Here's the part that's usually left out. Rome's bread machine mostly ran on private money: "
 "speculators, loans, merchant capital, with the state as regulator, insurer, and distributor of last resort. "
 "For two hundred years, the machine held. Grain flowed, the dole landed, the games roared. "
 "Until the map changed.")
T["n:10"] = ("First, in A.D. 330, Egypt's grain was redirected to a new capital: Constantinople. "
 "Rome's biggest breadbasket was reassigned. "
 "Then Africa became the load-bearing wall: the province that had fed Rome since the Republic. "
 "Through a grain strike by the general Gildo in A.D. 397, "
 "Rome had already learned what African leverage looked like. "
 "In 429, the Vandals crossed into Africa. "
 "On October nineteenth, four thirty-nine, Genseric's forces took Carthage in a surprise attack: "
 "grain stores, naval yards, the whole apparatus. Rome lost the annona.")
T["n:11a"] = ("In four sixty-eight, East and West combined their last great fleet to take Africa back. "
 "It failed at Cape Bon. That was the end of the attempt. "
 "The consequences read like a census. "
 "Rome's population fell from about a million to seven or eight hundred thousand by the year four hundred, "
 "and to perhaps half a million by four fifty-two. "
 "The granaries, the barges, the guilds: no longer needed at scale. "
 "Some reduced form of the dole limped on for decades; no one ever passed a law ending it. "
 "It simply stopped mattering. "
 "This is the version of the fall of Rome that doesn't fit on a battle map. "
 "The empire didn't only fall at its gates; it fell at its supply lines. "
 "Africa went, and with it the bloodstream of the capital. "
 "The fleet that fed Rome for five hundred years was cut in one season, by one capture, of one city. "
 "And remember where this story began: fifteen days of grain, a winter sea, "
 "and a machine that only worked while every link held.")
# Exact texts sent to generate_speech (verbatim), appended after n:11a block.
T["n:11b"] = ("Rome's grain fleet is the biggest logistics system you've never heard of: "
 "the world beneath the obvious. If you want more of the hidden systems that shaped history, "
 "subscribe. New documentaries coming.")
T["B:B1"] = ("Picture the first day of the month. Every citizen head of household holds a wooden token, "
 "a tessera, stamped for his ration. At the Porticus Minucia, queues wound through the porticoes "
 "while clerks checked tokens and doled out unground grain, sack by sack. "
 "The dole was not a meal ticket; it was the city's calendar. "
 "Rome did not just eat this grain. It counted it, queued for it, and voted around it.")
T["B:B2"] = ("Then came the human machinery. Saccarii, the sack-porters, carried the grain ship to shore, "
 "sack by sack. Lighter crews rowed the surf. Ox-drivers walked the towpaths for thirty kilometers, "
 "step by step, hour by hour. None of them appear in the histories of emperors. "
 "But every loaf in Rome passed through their hands first. The fleet was not only wood and sail. "
 "It was a standing army of dockworkers, teamsters, and clerks, paid in tokens and time.")
T["B:B3"] = ("And a wreck could ruin a man. One foundered ship, heavy with grain and too big to moor safely "
 "in most ports, represented a loss no ordinary merchant could absorb. "
 "That is why the state offered insurance: guaranteed buyers, tax breaks, compensation for hulls lost at sea. "
 "The empire underwrote the wind. Shipowners did not sail for patriotism. "
 "They sailed because Rome made losing a ship survivable, and keeping the grain flowing, profitable.")
T["B:B4"] = ("The machine did not die everywhere at once. In the East, Constantinople kept its grain supply "
 "running in reduced form, all the way into the seventh century. "
 "The West lost its fleet. The East kept its ships, and outlived the West by centuries. "
 "Same system, different half of the empire: one kept feeding its capital, "
 "the other quietly stopped mattering.")
T["B:B5"] = ("For five hundred years, the arrival of the first fleet was the city's annual festival of relief: "
 "crowds on the quays, prices falling with the news. After four thirty-nine, the quays did not fill. "
 "The ships simply went somewhere else. A capital that had measured time by sailings "
 "learned to measure it by absence.")

def dur(path: str) -> float:
    r = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    return float(r.stdout.strip())

def sentences(text: str):
    parts = re.split(r"(?<=[.!?])\s+", text)
    return [p for p in parts if p.strip()]

def cues_for(text: str, t0: float, tdur: float):
    """Char-proportional timing, sentences grouped to <= ~6.5s or ~110 chars."""
    sents = sentences(text)
    groups, cur = [], ""
    for s in sents:
        cand = (cur + " " + s).strip()
        if cur and (len(cand) > 110):
            groups.append(cur); cur = s
        else:
            cur = cand
    if cur:
        groups.append(cur)
    total_chars = sum(len(g) for g in groups) or 1
    out, t = [], t0
    for g in groups:
        d = max(1.2, tdur * len(g) / total_chars)
        out.append((t, t + d, g))
        t += d
    return out

def fmt_srt(t: float) -> str:
    ms = int(round(t * 1000))
    return f"{ms//3600000:02d}:{(ms//60000)%60:02d}:{(ms//1000)%60:02d},{ms%1000:03d}"

def fmt_vtt(t: float) -> str:
    ms = int(round(t * 1000))
    return f"{ms//3600000:02d}:{(ms//60000)%60:02d}:{(ms//1000)%60:02d}.{ms%1000:03d}"

def main():
    missing = [k for k, _ in [(p, 0) for p, _ in ORDER if p != "sil"] if k not in T or not T.get(k)]
    if missing:
        print("MISSING texts (synthesize first):", ", ".join(missing)); sys.exit(1)
    all_cues, t = [], 0.0
    for kind, gap in ORDER:
        if kind == "sil":
            t += gap; continue
        path = os.path.join(ASSETS, f"narration_{kind[2:]}.mp3")
        if not os.path.exists(path):
            print("MISSING file:", path); sys.exit(1)
        d = dur(path)
        all_cues.extend(cues_for(T[kind], t, d))
        t += d + gap
    subs_dir = os.path.join(os.path.dirname(BASE), "subs")
    os.makedirs(subs_dir, exist_ok=True)
    srt, vtt = [], ["WEBVTT\n"]
    for i, (a, b, txt) in enumerate(all_cues, 1):
        # raw timeline -> final audio timeline (build_audio applies atempo to the whole concat)
        a, b = a / float(ATTEMPO), b / float(ATTEMPO)
        srt.append(f"{i}\n{fmt_srt(a)} --> {fmt_srt(b)}\n{txt}\n")
        vtt.append(f"{fmt_vtt(a)} --> {fmt_vtt(b)}\n{txt}\n")
    with open(os.path.join(subs_dir, "narration.srt"), "w") as f:
        f.write("\n".join(srt))
    with open(os.path.join(subs_dir, "narration.vtt"), "w") as f:
        f.write("\n".join(vtt))
    print(f"OK {len(all_cues)} cues, span {t:.1f}s -> production/subs/narration.srt|.vtt")

if __name__ == "__main__":
    main()
