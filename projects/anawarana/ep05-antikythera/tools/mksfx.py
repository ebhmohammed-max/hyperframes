#!/usr/bin/env python3
"""EP05 sound: the score and the mechanical effects, synthesised here (numpy + ffmpeg).

  . /tmp/hfenv.sh && python3 tools/mksfx.py            # writes shared/music/score.mp3 + shared/sfx/*.mp3

Why synthesised: the only licence-clean music this sandbox can reach is what it makes itself.
The score is written for this film — a low D-minor drone (the sea), a noise bed that breathes,
sparse bronze bells in a D-minor pentatonic, a slow pulse — so it has no sharp transients and the
clip joins cannot be heard. The effects are the machine's own sounds: a tooth ticking, a ratchet,
a bronze chime, bubbles, wood, a deep boom, a wash of water. Every file is released with the film
(CC0) and listed in PUBLISH.md. Peak times (s) are printed for lib.mjs's SFX table.
"""
import numpy as np, subprocess, os, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SR = 48000
rng = np.random.default_rng(20261214)

def env_adsr(n, a, d, s_level, r, total_len):
    e = np.zeros(total_len)
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    s_n = max(0, total_len - a_n - d_n - r_n)
    i = 0
    e[i:i + a_n] = np.linspace(0, 1, a_n, endpoint=False); i += a_n
    e[i:i + d_n] = np.linspace(1, s_level, d_n, endpoint=False); i += d_n
    e[i:i + s_n] = s_level; i += s_n
    e[i:i + r_n] = np.linspace(s_level, 0, r_n)
    return e[:total_len]

def write_mp3(name, x, gain_db=-3.0, stereo=None):
    """x: float mono or (n,2). Writes 48k mp3 and prints the peak time for the SFX table."""
    x = np.asarray(x)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    peak = np.max(np.abs(x)) or 1.0
    x = x / peak * (10 ** (gain_db / 20))
    # peak position (mono energy) for the SFX table
    m = np.abs(x).mean(1)
    pk = float(np.argmax(m) / SR)
    wav = ROOT / "shared" / "sfx" / f"_{name}.wav"
    out = ROOT / "shared" / "sfx" / f"{name}.mp3"
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    wav.write_bytes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", str(wav),
                    "-codec:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
    wav.unlink()
    print(f"{name:14s} dur {len(x) / SR:6.2f}s  peak {pk:6.3f}s  -> {out.relative_to(ROOT)}")

# ── effects ────────────────────────────────────────────────────────────────────
def fx_tick():
    n = int(0.16 * SR); t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * 2300 * t) * 0.6 + np.sin(2 * np.pi * 3150 * t) * 0.4 + np.sin(2 * np.pi * 1200 * t) * 0.3) * np.exp(-t * 70)
    x += rng.standard_normal(n) * np.exp(-t * 400) * 0.5
    return x

def fx_ratchet():
    n = int(1.1 * SR); x = np.zeros(n); t0 = 0.0
    while t0 < 1.0:
        k = fx_tick(); i = int(t0 * SR); x[i:i + len(k)] += k[: n - i] * 0.8
        t0 += 0.085 - 0.03 * (t0 / 1.0)
    return x

def fx_chime():
    n = int(2.6 * SR); t = np.arange(n) / SR
    x = np.zeros(n)
    for f, a, d in [(587.3, 1.0, 1.6), (1620, 0.5, 2.6), (3170, 0.3, 4.0), (5230, 0.15, 6.0)]:
        x += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t * d)
    x *= np.minimum(1, t / 0.004)
    return x * 0.5

def fx_bubbles():
    n = int(1.8 * SR); x = np.zeros(n)
    for _ in range(14):
        L = rng.uniform(0.05, 0.11); m = int(L * SR); t = np.arange(m) / SR
        f0 = rng.uniform(500, 1500); b = np.sin(2 * np.pi * (f0 * t + 900 * t * t)) * np.exp(-t * 28) * rng.uniform(0.4, 1.0)
        i = int(rng.uniform(0, 1.6) * SR); x[i:i + m] += b[: n - i]
    return x

def fx_creak():
    n = int(1.2 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    N = np.fft.rfft(noise); f = np.fft.rfftfreq(n, 1 / SR)
    band = np.exp(-((np.log(f + 1) - np.log(900)) ** 2) / 0.5) * (1 + 0.6 * np.sin(2 * np.pi * 7 * f / 1000))
    x = np.fft.irfft(N * band, n)
    wob = 0.55 + 0.45 * np.sin(2 * np.pi * 11 * t + np.sin(2 * np.pi * 1.3 * t) * 2)
    x = x / np.max(np.abs(x)) * wob * env_adsr(n, 0.08, 0.2, 0.7, 0.5, n)
    return x

def fx_boom():
    n = int(2.8 * SR); t = np.arange(n) / SR
    f = 46 * np.exp(-t * 0.9) + 28
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t * 1.4) * np.minimum(1, t / 0.05)
    x += rng.standard_normal(n) * np.exp(-t * 9) * 0.25
    return x

def fx_wash():
    n = int(2.4 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal((n, 2))
    out = np.zeros((n, 2))
    for ch in range(2):
        N = np.fft.rfft(noise[:, ch]); f = np.fft.rfftfreq(n, 1 / SR)
        band = np.exp(-((np.log(f + 1) - np.log(700)) ** 2) / 1.6)
        out[:, ch] = np.fft.irfft(N * band, n)
    e = np.sin(np.pi * np.clip(t / 2.4, 0, 1)) ** 2
    return out / np.max(np.abs(out)) * e[:, None]

# ── the score ─────────────────────────────────────────────────────────────────
def score(dur=520.0):
    n = int(dur * SR); t = np.arange(n) / SR
    L = np.zeros(n); R = np.zeros(n)
    # 1. the drone: D2 A2 D3 F3, detuned pairs, slow breathing
    for f, a, wob in [(73.42, 0.50, 0.031), (110.0, 0.34, 0.047), (146.83, 0.28, 0.023), (174.61, 0.16, 0.059), (73.42 * 2.0, 0.10, 0.041)]:
        for det, ch in [(-0.0025, 0), (0.0025, 1)]:
            v = np.sin(2 * np.pi * f * (1 + det) * t + rng.uniform(0, 6))
            v += 0.25 * np.sin(2 * np.pi * f * 2 * (1 + det) * t + rng.uniform(0, 6))
            v += 0.08 * np.sin(2 * np.pi * f * 3 * (1 + det) * t)
            lfo = 0.65 + 0.35 * np.sin(2 * np.pi * wob * t + rng.uniform(0, 6))
            if ch == 0: L += a * v * lfo
            else: R += a * v * lfo
    # 2. the sea bed: band-limited noise, decorrelated, swells every ~20 s
    noise = rng.standard_normal((n, 2))
    f = np.fft.rfftfreq(n, 1 / SR)
    band = np.exp(-((np.log(f + 1) - np.log(420)) ** 2) / 2.2)
    for ch, acc in ((0, L), (1, R)):
        bed = np.fft.irfft(np.fft.rfft(noise[:, ch]) * band, n)
        bed /= np.max(np.abs(bed))
        acc += bed * (0.10 + 0.06 * np.sin(2 * np.pi * 0.047 * t + ch)) * 0.8
    # 3. bells: D-minor pentatonic, sparse; density grows through the film then thins
    scale = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99]
    t0 = 8.0; k = 0
    while t0 < dur - 6:
        prog = t0 / dur
        gap = np.interp(prog, [0, 0.15, 0.5, 0.8, 1.0], [14, 10, 7, 6.5, 16]) * rng.uniform(0.7, 1.3)
        f = scale[rng.integers(0, len(scale))] * (2 if rng.uniform() < 0.15 else 1)
        Ln = int(5.5 * SR); tt = np.arange(Ln) / SR
        bell = (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 0.9) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 1.8)
                + 0.15 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 3.2))
        bell *= np.minimum(1, tt / 0.006) * 0.22
        pan = rng.uniform(0.2, 0.8); i = int(t0 * SR); m = min(Ln, n - i)
        L[i:i + m] += bell[:m] * (1 - pan); R[i:i + m] += bell[:m] * pan
        t0 += gap; k += 1
    # 4. the pulse: a soft low thump every 4 s, barely there, from 0:40 on
    t0 = 40.0
    while t0 < dur - 3:
        Ln = int(0.9 * SR); tt = np.arange(Ln) / SR
        th = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 6) * np.minimum(1, tt / 0.02) * 0.22
        i = int(t0 * SR); m = min(Ln, n - i); L[i:i + m] += th[:m]; R[i:i + m] += th[:m]
        t0 += 4.0
    # 5. the film's shape: fade in, a slow swell in the middle (the lost chapters), fade out
    shape = np.interp(t, [0, 6, 60, 300, 420, 500, dur], [0, 1, 0.9, 1.15, 1.25, 0.8, 0.0])
    L *= shape; R *= shape
    st = np.stack([L, R], 1)
    st /= np.max(np.abs(st)) / 0.7
    return st

if __name__ == "__main__":
    (ROOT / "shared" / "sfx").mkdir(parents=True, exist_ok=True)
    (ROOT / "shared" / "music").mkdir(parents=True, exist_ok=True)
    write_mp3("tick", fx_tick(), -6)
    write_mp3("ratchet", fx_ratchet(), -8)
    write_mp3("chime", fx_chime(), -6)
    write_mp3("bubbles", fx_bubbles(), -10)
    write_mp3("creak", fx_creak(), -8)
    write_mp3("boom", fx_boom(), -4)
    write_mp3("wash", fx_wash(), -9)
    sc = score()
    peak = np.max(np.abs(sc)); sc = sc / peak * 0.6
    pcm = (np.clip(sc, -1, 1) * 32767).astype("<i2")
    wav = ROOT / "shared" / "music" / "_score.wav"
    wav.write_bytes(pcm.tobytes())
    out = ROOT / "shared" / "music" / "score.mp3"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", str(wav),
                    "-codec:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
    wav.unlink()
    print("score", len(sc) / SR, "s ->", out.relative_to(ROOT), out.stat().st_size, "bytes")
