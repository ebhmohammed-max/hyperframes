#!/usr/bin/env python3
"""Hand corrections to narration/align.json where the syllable aligner put a line end on the wrong pause.
   Run after script/align.py. Each fix was read from the pause list of the clip (ffmpeg silencedetect) against the text."""
import json
p = "narration/align.json"; a = json.load(open(p, encoding="utf8"))
def setl(cid, q, ph, un):
    l = a[cid]["lines"][q]; assert l["q"] == q
    l["a0"], l["a1"], l["ph"], l["un"] = ph[0][0], ph[-1][1], ph, un
# N01: line 1 ends at 11.87 (after "… வருஷம் ஆச்சு"), not at 15.78; line 2 runs 12.47–20.51.
setl("N01", 1, [[5.202, 6.707], [7.122, 8.447], [8.872, 11.872]], [[5.202, 5.95], [5.95, 6.707], [7.122, 8.447], [8.872, 11.872]])
setl("N01", 2, [[12.467, 13.317], [13.947, 15.777], [16.192, 16.962], [17.267, 17.762], [18.077, 18.392], [18.592, 19.312], [19.522, 20.512]],
     [[12.467, 13.317], [13.947, 15.777], [16.192, 19.312], [19.522, 20.512]])
json.dump(a, open(p, "w", encoding="utf8"), ensure_ascii=False); print("align fixes applied")
