#!/usr/bin/env python3
"""Build final narration: ordered chunks + silence gaps + atempo -> narration_final.mp3

Run AFTER all chunks exist (narration_11a/11b + expansion B1-B5 — blocked on the
per-turn speech cap until the user's next message). See SCRIPT.md EXPANSION v1.1.
"""
import os, subprocess, sys, json

BASE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(BASE, "assets")
FFMPEG = "/tmp/bin/ffmpeg"
FFPROBE = "/tmp/hf/node_modules/ffprobe-static/bin/linux/x64/ffprobe"
ATTEMPO = "0.94"          # +~4% duration toward the 15:00 target (logged default)
OUT = os.path.join(ASSETS, "narration_final.mp3")

# (piece, gap_after_seconds)  — piece: "n:XX" chunk file | "B:XX" expansion | "sil:<sec>"
ORDER = [
    ("n:01", 35),   # title breathing (d15 rebalanced: 35+40+55+25+45 = 200)
    ("n:02", 0),
    ("B:B1", 0),    # tesserae distribution day
    ("n:03", 0),
    ("n:04", 0),
    ("B:B3", 0),    # what a wreck cost
    ("n:05", 0),
    ("n:06", 40),   # ch2->ch3 transition
    ("n:07", 0),
    ("n:08", 0),
    ("B:B2", 0),    # men of the docks
    ("n:09", 55),   # ch4->ch5 turn ("until the map changed") (d15)
    ("n:10", 0),
    ("B:B4", 0),    # 468 hedged
    ("B:B5", 0),    # first-fleet contrast
    ("n:11a", 25),  # payoff hold
    ("n:11b", 45),  # outro card (d15)
]

def dur(path):
    r = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    return float(r.stdout.strip())

def main():
    pieces, missing = [], []
    for kind, gap in ORDER:
        if kind == "sil":
            pieces.append(("sil", gap)); continue
        if kind.startswith("n:"):
            path = os.path.join(ASSETS, f"narration_{kind[2:]}.mp3")
        else:
            path = os.path.join(ASSETS, f"narration_{kind[2:]}.mp3")
        if not os.path.exists(path):
            missing.append(os.path.basename(path)); continue
        pieces.append((path, 0))
        if gap:
            pieces.append(("sil", gap))
    if missing:
        print("MISSING (synthesize first):", ", ".join(missing)); sys.exit(1)
    # generate silence files
    sil_cache = {}
    for p, g in pieces:
        if p == "sil" and g not in sil_cache:
            out = os.path.join(ASSETS, f"_sil_{g}.mp3")
            subprocess.run([FFMPEG, "-v", "error", "-y", "-f", "lavfi",
                            "-i", "anullsrc=r=44100:cl=mono", "-t", str(g),
                            "-c:a", "libmp3lame", "-q:a", "9", out], check=True)
            sil_cache[g] = out
    lines = []
    for p, g in pieces:
        f = sil_cache[g] if p == "sil" else p
        lines.append(f"file '{f}'")
    lst = os.path.join(ASSETS, "_final_list.txt")
    with open(lst, "w") as f:
        f.write("\n".join(lines) + "\n")
    raw = os.path.join(ASSETS, "_final_raw.mp3")
    subprocess.run([FFMPEG, "-v", "error", "-y", "-f", "concat", "-safe", "0",
                    "-i", lst, "-c", "copy", raw], check=True)
    subprocess.run([FFMPEG, "-v", "error", "-y", "-i", raw,
                    "-filter:a", f"atempo={ATTEMPO}", "-c:a", "libmp3lame",
                    "-q:a", "2", OUT], check=True)
    d = dur(OUT)
    print(f"OK {OUT}  {d:.2f}s = {int(d//60)}:{int(d%60):02d}  (atempo {ATTEMPO})")

if __name__ == "__main__":
    main()
