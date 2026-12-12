#!/usr/bin/env python3
"""align.py — forced alignment without a speech model (Anawarana playbook §8).
RMS envelope of the 300-3400 Hz band -> speech segments (pauses >= 0.13 s) ->
syllable nuclei as envelope peaks -> dynamic programme assigning consecutive
segments to script lines so estimated syllable counts match, with sentence ends
preferring long pauses.

Run:  PYTHONPATH=/tmp/pylibs python3 script/align.py
In:   script/lines.json, script/clips.json, <clip.audio>
Out:  narration/align.json, narration/align_report.txt
"""
import json, re, subprocess, sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
HOP = 0.025          # s
WIN = 0.050          # s
PAUSE_MIN = 0.13     # s — segment split
LONG_PAUSE = 0.30    # s — preferred line boundary
VLONG_PAUSE = 0.45   # s — strong boundary


def syll_word(w: str) -> int:
    w = re.sub(r"[^a-z']", "", w.lower())
    if not w:
        return 0
    groups = re.findall(r"[aeiouy]+", w)
    n = len(groups)
    if w.endswith("e") and n > 1 and not w.endswith(("le", "ee", "ye")):
        n -= 1
    if w.endswith("ed") and n > 1 and not re.search(r"[td]ed$", w):
        n -= 1
    if w.endswith("es") and n > 1 and re.search(r"[sxzch]es$", w):
        n -= 1
    return max(1, n)


def syll_line(text: str) -> int:
    return sum(syll_word(w) for w in re.findall(r"[A-Za-z']+", text))


def load_audio(path: str) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path,
         "-af", "highpass=f=300,lowpass=f=3400,aresample=16000",
         "-ac", "1", "-f", "f32le", "-"],
        capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def envelope(x: np.ndarray, sr: int = 16000):
    hop, win = int(HOP * sr), int(WIN * sr)
    n = max(1, (len(x) - win) // hop + 1)
    env = np.zeros(n)
    for i in range(n):
        seg = x[i * hop: i * hop + win]
        env[i] = np.sqrt(np.mean(seg ** 2)) if len(seg) else 0.0
    k = np.ones(5) / 5
    env = np.convolve(env, k, mode="same")
    return env


def segments(env: np.ndarray):
    """speech runs; split where pause >= PAUSE_MIN"""
    thr = max(env.max() * 0.06, np.percentile(env, 60) * 0.5, 1e-5)
    speech = env > thr
    segs, start = [], None
    gap = 0
    for i, s in enumerate(speech):
        if s and start is None:
            start = i
        if not s and start is not None:
            gap += 1
            if gap * HOP >= PAUSE_MIN:
                segs.append((start, i - gap + 1))
                start = None
                gap = 0
        elif s:
            gap = 0
    if start is not None:
        segs.append((start, len(speech)))
    return [(a * HOP, b * HOP) for a, b in segs if (b - a) * HOP > 0.05]


def nuclei(env: np.ndarray, segs):
    """count envelope peaks inside segments as syllable nuclei (min separation 70 ms)"""
    counts = []
    for a, b in segs:
        i0, i1 = int(a / HOP), int(b / HOP)
        w = env[i0:i1]
        if len(w) < 3:
            counts.append(max(1, int(round((b - a) / 0.20))))
            continue
        idx = [i for i in range(1, len(w) - 1)
               if w[i] >= w[i - 1] and w[i] > w[i + 1] and w[i] > w.max() * 0.18]
        kept = []
        for i in idx:
            if not kept or (i - kept[-1]) * HOP >= 0.07:
                kept.append(i)
        counts.append(max(1, len(kept)))
    return counts


def align_clip(lines, audio_path):
    x = load_audio(audio_path)
    dur = len(x) / 16000
    env = envelope(x)
    segs = segments(env)
    nuc = nuclei(env, segs)
    M, N = len(segs), len(lines)
    if M == 0:
        return None, f"no speech segments in {audio_path}"
    targets = [max(1, syll_line(l["say"])) for l in lines]
    total_n, total_t = sum(nuc), sum(targets)
    scale = total_n / total_t if total_t else 1.0
    tgt = [t * scale for t in targets]

    # dp[i][j] = best cost of assigning segs[0..j] to lines[0..i]
    INF = float("inf")
    dp = [[INF] * M for _ in range(N)]
    back = [[None] * M for _ in range(N)]
    for j in range(M):
        c = abs(nuc[0] - tgt[0]) / tgt[0]
        pause = segs[1][0] - segs[0][1] if M > 1 else VLONG_PAUSE
        if j == M - 1 or pause >= LONG_PAUSE:
            c -= 0.12 * min(pause, 1.0)
        dp[0][j] = c
        back[0][j] = -1
    for i in range(1, N):
        for j in range(i, M - (N - 1 - i)):
            best, bsk = INF, None
            for k in range(i, j + 1):          # line i takes segs[k..j]
                if dp[i - 1][k - 1] == INF:
                    continue
                s = sum(nuc[k:j + 1])
                c = dp[i - 1][k - 1] + abs(s - tgt[i]) / tgt[i]
                nxt = segs[j + 1][0] - segs[j][1] if j + 1 < M else VLONG_PAUSE
                if j == M - 1 or nxt >= LONG_PAUSE:
                    c -= 0.12 * min(nxt, 1.0)
                if k > i:
                    if c < best:
                        best, bsk = c, k
            dp[i][j], back[i][j] = best, bsk
    j = M - 1
    if dp[N - 1][j] == INF:
        return None, f"DP infeasible ({M} segs, {N} lines)"
    groups = [[] for _ in range(N)]
    i = N - 1
    while i >= 0:
        k = back[i][j]
        if k is None:
            return None, f"DP back-pointer missing at line {i}"
        if i == 0:
            groups[0] = list(range(0, j + 1))   # back[0][j] == -1 sentinel
        else:
            if k < 1 or k > j:
                return None, f"bad split k={k} at line {i} j={j}"
            groups[i] = list(range(k, j + 1))
            j = k - 1
        i -= 1
    if any(not g for g in groups):
        return None, "empty line group"

    out, sps_list, report = [], [], []
    for i, l in enumerate(lines):
        g = groups[i]
        a0, a1 = segs[g[0]][0], segs[g[-1]][1]
        syl = targets[i] / scale
        sps = syl / max(0.2, a1 - a0)
        sps_list.append(sps)
        ph = len(g)
        un = 1
        for a in range(len(g) - 1):
            if segs[g[a + 1]][0] - segs[g[a]][1] >= VLONG_PAUSE:
                un += 1
        out.append({"a0": round(a0, 3), "a1": round(a1, 3),
                    "sps": round(sps, 2), "ph": ph, "un": un,
                    "say": l["say"], "tag": l["tag"], "cap": l["cap"]})
        report.append((i, l["say"], a0, a1, sps, syl))
    med = float(np.median(sps_list))
    flags = [r for r in report if abs(r[4] - med) / med > 0.35]
    return {"dur": round(dur, 3), "median_sps": round(med, 2),
            "segments": M, "lines": out}, flags


def main():
    clips = json.loads((ROOT / "script/clips.json").read_text())
    lines = json.loads((ROOT / "script/lines.json").read_text())
    align, rep_lines = {}, []
    bad = 0
    for c in clips:
        ls = [l for l in lines if l["clip"] == c["id"]]
        res, flags = align_clip(ls, str(ROOT / c["audio"]))
        if res is None:
            print(f"{c['id']} FAILED: {flags}", file=sys.stderr)
            rep_lines.append(f"{c['id']} <<< check: {flags}")
            bad += 1
            continue
        for r, l in zip(res["lines"], ls):
            r["film0"] = round(c["filmStart"] + r["a0"], 3)
            r["film1"] = round(c["filmStart"] + r["a1"], 3)
        align[c["id"]] = res
        note = ""
        if flags:
            note = "  " + " ; ".join(
                f"line {i+1} sps {s:.2f} (med {res['median_sps']}) — {t[:40]}"
                for i, t, a0, a1, s, y in flags)
            rep_lines.append(f"{c['id']} <<< check:{note}")
        rep_lines.append(
            f"{c['id']}: dur {res['dur']} med_sps {res['median_sps']} "
            f"segs {res['segments']} lines {len(res['lines'])}"
            + (f" first {res['lines'][0]['film0']:.2f} last {res['lines'][-1]['film1']:.2f}" if res["lines"] else "")
        )
    (ROOT / "narration/align.json").write_text(json.dumps(align, indent=1))
    (ROOT / "narration/align_report.txt").write_text("\n".join(rep_lines) + "\n")
    print("\n".join(rep_lines))
    print(f"\nalign.json written; {bad} clip failures")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
