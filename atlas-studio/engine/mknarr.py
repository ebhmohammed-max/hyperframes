# SYNTHETIC narration for PIPELINE VALIDATION ONLY.
# Real episodes use recorded voice clips; this synthesizes syllable-count bursts
# (tone + envelope) so align.py can be validated against known ground truth.
# Usage: python3 mknarr.py <episode-dir>
# Writes narration/<clip>.mp3 and narration/ground-truth.json (true line windows).
import json, os, sys, subprocess, math
import numpy as np

SR = 24000
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg")

def syl(text):
    n = 0
    for w in text.lower().replace(",", "").replace(".", "").split():
        import re
        m = re.findall(r"[aeiouy]+", w)
        n += max(1, len(m) if m else 1)
    return max(n, 1)

def synth_line(text):
    """One 'spoken' line: n syllable bursts of ~170 ms, 90 ms gaps, slight jitter."""
    n = syl(text)
    out = []
    for i in range(n):
        dur = 0.15 + 0.04 * ((i * 7) % 3) / 3.0
        t = np.arange(int(SR * dur)) / SR
        f = 170 + 25 * math.sin(i * 1.7)
        tone = 0.5 * np.sin(2 * math.pi * f * t) * (0.6 + 0.4 * np.sin(2 * math.pi * 6 * t))
        env = np.minimum(1, np.minimum(np.arange(len(t)) / (SR * 0.02), np.arange(len(t))[::-1] / (SR * 0.03)))
        out.append(tone * env)
        out.append(np.zeros(int(SR * 0.09)))
    return np.concatenate(out)

def main():
    ep_dir = sys.argv[1]
    ep = json.load(open(os.path.join(ep_dir, "episode.json"), encoding="utf8"))
    os.makedirs(os.path.join(ep_dir, "narration"), exist_ok=True)
    truth = {}
    for clip in ep["clips"]:
        cid = clip["id"]
        parts, marks = [], []
        parts.append(np.zeros(int(SR * 0.35)))  # lead-in silence
        t = 0.35
        for l in clip["lines"]:
            a = synth_line(l["text"])
            speech = len(a) - int(SR * 0.09)  # the last inter-burst gap is not speech
            marks.append({"q": l.get("q", len(marks)), "a0": round(t, 3), "a1": round(t + speech / SR, 3)})
            parts.append(a)
            parts.append(np.zeros(int(SR * 0.55)))  # inter-line pause
            t += len(a) / SR + 0.55
        x = np.concatenate(parts + [np.zeros(int(SR * 0.25))])
        tmp = os.path.join(ep_dir, "narration", f"{cid}.raw.wav")
        import wave
        with wave.open(tmp, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
        out = os.path.join(ep_dir, "narration", f"{cid}.mp3")
        subprocess.run([FF, "-v", "error", "-y", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "128k", out], check=True)
        os.remove(tmp)
        truth[cid] = {"lines": marks}
        print(f"{cid}: {t + 0.25:.2f}s, {len(marks)} lines, {sum(m['a1']-m['a0'] for m in marks):.1f}s voiced")
    with open(os.path.join(ep_dir, "narration", "ground-truth.json"), "w") as f:
        json.dump(truth, f, indent=1)

if __name__ == "__main__":
    main()
