#!/usr/bin/env python3
"""Chapter times of the joined film, for PUBLISH.md.  python3 tools/chapters.py
Lengths come from out/renders/<id>.mp4 when the clip is rendered, otherwise from `node film/gen.mjs <id>` (a clip can be generated
before its pictures exist; the generated length is the rendered length to within a frame). TITLE is 9 s, END 12 s."""
import json, subprocess, re, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
C = json.load(open("script/clips.json", encoding="utf8")); ch = {c["id"]: c for c in C}
order = ["N01", "TITLE"] + [c["id"] for c in C if c["ch"] > 0] + ["END"]  # EP27: the title follows the opening claim
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg").replace("ffmpeg", "ffprobe")
def length(c):
    f = f"out/renders/{c}.mp4"
    if os.path.exists(f):
        try: return float(subprocess.run([FF, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout), "render"
        except Exception: pass
    if c == "TITLE": return 9.0, "fixed"
    if c == "END": return 12.0, "fixed"
    o = subprocess.run(["node", "film/gen.mjs", c], capture_output=True, text=True).stdout
    return float(re.search(r": ([0-9.]+)s", o).group(1)), "generated"
t = 0.0; n = 0
for c in order:
    d, how = length(c); n += how == "render"
    if c == "N01": print("0:00 (opening)")
    elif c in ch and ch[c]["ch"] > 0 and ch[c].get("title"): print(f"{int(t // 60)}:{int(t % 60):02d} {ch[c]['ch']} · {ch[c]['title']}")
    t += d
print(f"total {t:.1f} s = {int(t // 60)} min {int(t % 60)} s; {n} of {len(order)} lengths from renders")
