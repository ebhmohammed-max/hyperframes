#!/usr/bin/env python3
"""Chapter times of the joined film, for PUBLISH.md.  python3 tools/chapters.py
Lengths come from out/renders/<id>.mp4 when the clip is rendered, otherwise from the narration length plus lead and tail
(it does not run film/gen.mjs, so it is safe while a render runs). TITLE is 9 s, END 11 s."""
import json, subprocess, re, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
C = json.load(open("script/clips.json", encoding="utf8")); ch = {c["id"]: c for c in C}
order = ["N01", "TITLE"] + [c["id"] for c in C if c["id"] != "N01"] + ["END"]  # the title follows the opening (N01)
YEAR = [c["id"] for c in C if c.get("title")]  # clips that open with a chapter card (film/gen.mjs)
A = json.load(open("narration/align.json", encoding="utf8"))
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg").replace("ffmpeg", "ffprobe")
def length(c):
    f = f"out/renders/{c}.mp4"
    if os.path.exists(f):
        try: return float(subprocess.run([FF, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout), "render"
        except Exception: pass
    if c == "TITLE": return 9.0, "fixed"
    if c == "END": return 11.0, "fixed"
    return A[c]["dur"] + (5.45 if c in YEAR else 0.4) + 0.6, "estimated"  # narration + lead + tail; within 0.1 s of the render
t = 0.0; n = 0
for c in order:
    d, how = length(c); n += how == "render"
    if c == "N01": print("0:00 (opening)")
    elif c in ch and ch[c].get("title"):
        h, m, sec = int(t // 3600), int(t % 3600 // 60), int(t % 60)  # YouTube wants h:mm:ss after the first hour
        stamp = f"{h}:{m:02d}:{sec:02d}" if h else f"{m}:{sec:02d}"
        lab = f"மைல்கல் {ch[c]['ch']} · {ch[c]['title']} · {ch[c]['stamp']}"
        print(f"{stamp} {lab}")
    elif c == "N06": print(f"{int(t // 60)}:{int(t % 60):02d} (closing)")
    t += d
print(f"total {t:.1f} s = {int(t // 60)} min {int(t % 60)} s; {n} of {len(order)} lengths from renders")
