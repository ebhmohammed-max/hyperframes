#!/usr/bin/env python3
"""Re-anchor timing.json scene boundaries to the FINAL narration audio.

Content mapping = scene -> ordered list of (piece, frac_start, frac_end).
pieces: "n:XX" chunk | "gap:XX" silence gap that FOLLOWS piece XX.
Runs after build_audio.py (probes narration_final + per-chunk durations).
atempo from build_audio is applied to the whole concat: final_t = raw_t / ATTEMPO.
"""
import json, os, subprocess, sys

BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE)
from build_audio import ORDER, ASSETS, FFPROBE, ATTEMPO  # noqa: E402

# scene id -> coverage list (piece, f0, f1) or ("gap:piece", 0, 1) for the silence AFTER piece
MAP = [
    ("s01_hook",    [("n:01", 0, 1)]),
    ("s02_title",   [("gap:n:01", 0, 1)]),
    ("s03_map",     [("n:02", 0, 0.40)]),
    ("s04_fields",  [("n:02", 0.40, 0.62)]),
    ("s05_dole",    [("n:02", 0.62, 1), ("B:B1", 0, 1)]),
    ("s06_masts",   [("n:03", 0, 1)]),
    ("s07_corbita", [("n:04", 0, 0.45)]),
    ("s08_hold",    [("n:04", 0.45, 1), ("B:B3", 0, 1)]),
    ("s09_isis",    [("n:05", 0, 0.32)]),
    ("s10_guild",   [("n:05", 0.32, 0.58)]),
    ("s11_deck",    [("n:05", 0.58, 1)]),
    ("s12_storm",   [("n:06", 0, 0.42)]),
    ("s13_lighters",[("n:06", 0.42, 1), ("gap:n:06", 0, 1)]),
    ("s14_works",   [("n:07", 0, 0.35)]),
    ("s15_light",   [("n:07", 0.35, 0.55)]),
    ("s16_hstorm",  [("n:07", 0.55, 0.72)]),
    ("s17_hex",     [("n:07", 0.72, 1), ("n:08", 0, 0.12)]),
    ("s18_tow",     [("n:08", 0.12, 0.32)]),
    ("s19_horrea",  [("n:08", 0.32, 0.52)]),
    ("s20_games",   [("n:08", 0.52, 1), ("B:B2", 0, 1)]),
    ("s21_mapturn", [("n:09", 0, 1), ("gap:n:09", 0, 1), ("n:10", 0, 1), ("B:B4", 0, 1)]),
    ("s22_quay",    [("B:B5", 0, 1), ("n:11a", 0, 1), ("gap:n:11a", 0, 1)]),
    ("s23_outro",   [("n:11b", 0, 1), ("gap:n:11b", 0, 1)]),
]

def dur(path):
    r = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    return float(r.stdout.strip())

def main():
    # piece durations (raw, pre-atempo)
    pd, gaps = {}, {}
    for kind, gap in ORDER:
        if kind == "sil":
            continue
        pd[kind] = dur(os.path.join(ASSETS, f"narration_{kind[2:]}.mp3"))
        gaps[kind] = gap
    # raw starts
    raw_start, t = {}, 0.0
    for kind, gap in ORDER:
        if kind == "sil":
            continue
        raw_start[kind] = t
        t += pd[kind] + gap
    raw_total = t

    def piece_span(piece):
        if piece.startswith("gap:"):
            k = piece[4:]
            a = raw_start[k] + pd[k]
            return a, a + gaps[k]
        s = raw_start[piece]
        return s, s + pd[piece]

    def fx(piece, f):
        a, b = piece_span(piece)
        return (a + (b - a) * f) / float(ATTEMPO)

    with open(os.path.join(BASE, "timing.json")) as f:
        T = json.load(f)
    by_id = {s["id"]: s for s in T["scenes"]}
    order_ids = [m[0] for m in MAP]
    assert set(order_ids) == set(by_id), f"scene mismatch: {set(order_ids) ^ set(by_id)}"
    for sid, cov in MAP:
        start = fx(cov[0][0], cov[0][1])
        end = fx(cov[-1][0], cov[-1][2])
        sc = by_id[sid]
        sc["start"] = round(start, 2)
        sc["dur"] = round(end - start, 2)
    # enforce tiling: scene i ends where i+1 begins (rounding drift fix)
    for i in range(len(MAP) - 1):
        cur, nxt = by_id[MAP[i][0]], by_id[MAP[i + 1][0]]
        nxt["start"] = round(cur["start"] + cur["dur"], 2)
    total = round(raw_total / float(ATTEMPO), 2)
    # last scene must end at total
    last = by_id[MAP[-1][0]]
    last["dur"] = round(total - last["start"], 2)
    T["total"] = total
    final_path = os.path.join(ASSETS, "narration_final.mp3")
    T["audio"] = {"src": "assets/narration_final.mp3", "dur": round(dur(final_path), 3)}
    # sanity: monotonic + no negative
    prev = 0.0
    for s in T["scenes"]:
        assert s["start"] >= prev - 0.01 and s["dur"] > 0, f"bad span {s['id']}"
        prev = s["start"] + s["dur"]
    assert abs(prev - total) < 1.0, f"tiling {prev} != total {total}"
    with open(os.path.join(BASE, "timing.json"), "w") as f:
        json.dump(T, f, indent=1)
    print(f"timing.json synced: total={total}s ({int(total//60)}:{int(total%60):02d}), "
          f"audio={T['audio']['dur']}s, atempo={ATTEMPO}")
    for s in T["scenes"]:
        print(f"  {s['id']:14s} {s['start']:8.2f} +{s['dur']:7.2f}")

if __name__ == "__main__":
    main()
