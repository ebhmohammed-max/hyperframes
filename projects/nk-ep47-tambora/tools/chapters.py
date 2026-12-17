#!/usr/bin/env python3
"""Chapter times of the joined film, for PUBLISH.md.  python3 tools/chapters.py
Lengths come from out/renders/<id>.mp4 when the clip is rendered, otherwise from the narration length plus lead and tail
(it does not run film/gen.mjs, so it is safe while a render runs); a clip without narration yet is counted as 96 s and the
total is then marked as a forecast. TITLE is 10 s, END 12 s."""
import json, subprocess, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
C = json.load(open("script/clips.json", encoding="utf8")); ch = {c["id"]: c for c in C}
order = ["N01", "TITLE"] + [c["id"] for c in C if c["id"] != "N01"] + ["END"]  # the title follows the opening (N01)
CARD = [c["id"] for c in C if c.get("title")]  # clips that open with a load card (film/gen.mjs)
A = json.load(open("narration/align.json", encoding="utf8"))
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg").replace("ffmpeg", "ffprobe")
def length(c):
    f = f"out/renders/{c}.mp4"
    if os.path.exists(f):
        try: return float(subprocess.run([FF, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout), "render"
        except Exception: pass
    if c == "TITLE": return 10.0, "fixed"
    if c == "END": return 12.0, "fixed"
    if c not in A: return 96.0, "guess"
    return A[c]["dur"] + (5.45 if c in CARD else 0.4) + 0.6, "estimated"  # narration + lead + tail; within 0.1 s of the render
t = 0.0; n = 0; g = 0
for c in order:
    d, how = length(c); n += how == "render"; g += how == "guess"
    if c == "N01": print("0:00 தொடக்கம்")
    elif c in ch and ch[c].get("title"):
        h, m, sec = int(t // 3600), int(t % 3600 // 60), int(t % 60)  # YouTube wants h:mm:ss after the first hour
        stamp = f"{h}:{m:02d}:{sec:02d}" if h else f"{m}:{sec:02d}"
        print(f"{stamp} பதிவு {ch[c]['sec']} · {ch[c]['title']}")
    t += d
print(f"total {t:.1f} s = {int(t // 60)} min {int(t % 60)} s; {n} of {len(order)} lengths from renders; {g} clips not yet recorded (counted as 96 s)"
      + ("" if len(C) >= 15 else f"; SCRIPT INCOMPLETE: {len(C)} of 15 clips written"))
