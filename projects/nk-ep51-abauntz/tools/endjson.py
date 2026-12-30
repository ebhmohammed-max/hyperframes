#!/usr/bin/env python3
"""narration/end.json for film/end.mjs: { dur, s: [[sentence, start, end], …] } from the pauses of narration/END.mp3.
   $PY tools/endjson.py     (three short sentences, then the request: the three longest pauses of the first 60 % split them)"""
import subprocess, re, json, os
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg")
txt = open("narration/text/END.txt", encoding="utf8").read().strip()
sents = [x.strip() for x in re.split(r"(?<=[.?!])\s+", txt) if x.strip()]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "narration/END.mp3"], capture_output=True, text=True).stdout)
gaps = []
for nd, d in ((-30, 0.25), (-30, 0.18), (-35, 0.18), (-27, 0.12)):
    e = subprocess.run([FF, "-i", "narration/END.mp3", "-af", f"silencedetect=noise={nd}dB:d={d}", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", e)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", e)]
    gaps = [(a, b) for a, b in zip(st, en) if a > 0.2 and b < dur - 0.2]
    if len(gaps) >= len(sents) - 1: break
first = sorted([x for x in gaps if x[0] < dur * 0.6], key=lambda x: -(x[1] - x[0]))[: len(sents) - 1]; first.sort()
b = [0.0] + [x for g in first for x in g] + [dur]
s = [[sents[i], round(b[2 * i], 2), round(b[2 * i + 1], 2)] for i in range(len(sents))]
json.dump({"dur": round(dur, 2), "s": s}, open("narration/end.json", "w", encoding="utf8"), ensure_ascii=False, indent=1); print(s)
