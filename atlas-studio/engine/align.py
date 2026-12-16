# Atlas Studio engine — narration alignment from audio (no speech model).
# Method (validated against the reference's approach, implemented independently):
#   1. ffmpeg silencedetect -> speech segments between pauses
#   2. each segment gets a syllable estimate: peaks of the 300-3400 Hz energy envelope
#   3. a dynamic programme assigns consecutive segments to script lines so that
#      syllable estimates match the text's syllable counts, with line ends on pauses
#   Lines whose measured speaking rate is far from the clip's rate are flagged.
# Usage: python3 align.py <episode-dir>   ->  <episode-dir>/narration/align.json
import json, re, subprocess, os, sys
import numpy as np

FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg")

def syl(text):
    """English syllable estimate: vowel groups per word, min 1."""
    n = 0
    for w in re.sub(r"[^a-z0-9\s]", "", text.lower()).split():
        m = re.findall(r"[aeiouy]+", w)
        n += max(1, len(m) if m else 1)
    return max(n, 1.0)

def pcm(path, sr=8000):
    raw = subprocess.run(
        [FF, "-v", "error", "-i", path, "-af", "highpass=f=300,lowpass=f=3400", "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"],
        capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0, sr

def envelope(x, sr, hop=0.005, win=0.03):
    h, w = int(sr * hop), int(sr * win)
    n = max(0, (len(x) - w) // h)
    e = np.sqrt(np.array([np.mean(x[i * h:i * h + w] ** 2) for i in range(n)]))
    k = np.hanning(9); k /= k.sum()
    return np.convolve(e, k, mode="same"), hop

def peaks(e, hop, thr):
    out, last = [], -99
    for i in range(1, len(e) - 1):
        if e[i] > e[i - 1] and e[i] >= e[i + 1] and e[i] > thr:
            if out and (i - last) * hop < 0.075:
                if e[i] > e[out[-1]]: out[-1] = i; last = i
                continue
            if out and e[i] < 0.12 * e[out[-1]]: continue
            out.append(i); last = i
    return len(out)

def speech_segments(path, silence_db=-32, min_dur=0.09, min_gap=0.11):
    """[start, end] of speech, merged across short gaps, from ffmpeg silencedetect."""
    res = subprocess.run(
        [FF, "-v", "info", "-i", path, "-af", f"silencedetect=noise={silence_db}dB:d={min_gap}", "-f", "null", "-"],
        capture_output=True).stderr.decode(errors="ignore")
    sil = [(float(a), float(b)) for a, b in
           re.findall(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", res, re.S)]
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", res)
    total = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    segs, t = [], 0.0
    for a, b in sil:
        if a - t >= min_dur: segs.append([t, a])
        t = max(t, b)
    if total - t >= min_dur: segs.append([t, total])
    # drop silence that is only a whisper of noise at the edges
    return [s for s in segs if s[1] - s[0] >= min_dur]

def align_clip(path, lines):
    x, sr = pcm(path)
    e, hop = envelope(x, sr)
    if not len(e): return None
    segs = speech_segments(path)
    if not segs: return None
    peak_thr = max(0.02, float(np.percentile(e, 90) * 0.06))
    counts = [peaks(e[int(a / hop):int(b / hop)], hop, peak_thr) for a, b in segs]
    want = [syl(l["text"]) for l in lines]
    # Viterbi: which segments belong to line k. cost = squared mismatch of syllable totals,
    # plus a bonus when a line boundary falls on a strong pause (gap after a segment).
    gap = [segs[i + 1][0] - segs[i][1] if i + 1 < len(segs) else 1.0 for i in range(len(segs))]
    S, K = len(segs), len(lines)
    gap_w = 0.8
    INF = 1e18
    dp = [[INF] * (K + 1) for _ in range(S + 1)]
    bk = [[-1] * (K + 1) for _ in range(S + 1)]
    dp[0][0] = 0.0
    for i in range(S):                    # segments consumed
        for k in range(K):                # lines completed
            if dp[i][k] == INF: continue
            c = 0.0
            for j in range(i, S):         # segments i..j -> line k
                c += counts[j]
                end_gap = gap[j] if j + 1 < S else 1.0
                cost = dp[i][k] + (c - want[k]) ** 2 - gap_w * min(end_gap, 0.6)
                if j + 1 <= S and k + 1 <= K and cost < dp[j + 1][k + 1]:
                    dp[j + 1][k + 1] = cost; bk[j + 1][k + 1] = i
    if dp[S][K] == INF:                   # could not cover all lines: fall back to even split
        return None
    # walk back
    bounds, k = [], K
    i = S
    while k > 0:
        i = bk[i][k]; bounds.append(i); k -= 1
    bounds.reverse()
    out, flags = [], []
    clip_dur = segs[-1][1]
    tot_syl = sum(counts)
    for li, l in enumerate(lines):
        a = segs[bounds[li]][0]
        b = segs[bounds[li + 1] - 1][1] if li + 1 < K else segs[-1][1]
        seg_list = [[round(segs[j][0], 3), round(segs[j][1], 3)] for j in range(bounds[li], bounds[li + 1] if li + 1 < K else S)]
        n = sum(counts[bounds[li]:(bounds[li + 1] if li + 1 < K else S)]) or 1
        rate = n / max(b - a, 0.1)
        out.append({"q": l["q"], "a0": round(a, 3), "a1": round(b, 3), "un": seg_list, "syl": n})
        if n < 0.55 * syl(l["text"]) or n > 1.8 * syl(l["text"]):
            flags.append({"q": l["q"], "measured": n, "text": syl(l["text"]), "rate": round(rate, 2)})
    return {"dur": round(clip_dur, 3), "totalSyl": tot_syl, "lines": out, "flags": flags}

def main():
    ep_dir = sys.argv[1]
    ep = json.load(open(os.path.join(ep_dir, "episode.json"), encoding="utf8"))
    align, report = {}, []
    for clip in ep["clips"]:
        cid = clip["id"]
        path = os.path.join(ep_dir, "narration", f"{cid}.mp3")
        if not os.path.exists(path):
            report.append(f"{cid}: NO AUDIO"); continue
        lines = [{"q": i, "text": l["text"]} for i, l in enumerate(clip["lines"])]
        a = align_clip(path, lines)
        if a is None:
            report.append(f"{cid}: ALIGN FAILED"); continue
        align[cid] = a
        report.append(f"{cid}: dur {a['dur']}s, {len(a['lines'])} lines, {a['totalSyl']} syll"
                      + (f", FLAGGED {[f['q'] for f in a['flags']]}" if a["flags"] else ""))
    with open(os.path.join(ep_dir, "narration", "align.json"), "w", encoding="utf8") as f:
        json.dump(align, f, ensure_ascii=False, indent=1)
    with open(os.path.join(ep_dir, "narration", "align_report.txt"), "w", encoding="utf8") as f:
        f.write("\n".join(report) + "\n")
    print("\n".join(report))

if __name__ == "__main__":
    main()
