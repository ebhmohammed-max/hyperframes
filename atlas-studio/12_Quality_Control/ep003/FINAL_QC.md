# EP003 final QC (30-point-style, 17 Dec 2026) — ALL PASS
1. Master join: 629.32s, −15.0 LUFS, −1.4 dBTP (join.sh TP −2.5, measured overshoot
   pattern from EP002 confirmed again).
2. Delivery encode: two-pass 1119k + tune grain + AAC 128k = 98,823,354 B (<100 MB cap),
   PSNR 37.91 dB vs master (grain-structure-preserving, visually transparent), loudness
   held at −15.1 LUFS, +faststart for streaming.
3. md5: master 7586ee32bfc3fabcc6ad7d172002ddb7 · delivery aa3bd73d15bc685a17ece429e6e44323.
4. Frame sweep, 15 chapter-boundary timestamps (title, every card, hook, quote plate,
   letter beats, insects, epilogue, end card): bars mean ≤0.035 everywhere (2.2:1 clean),
   content std ≥0.11 in every frame, zero failures.
5. Per-clip: hyperframes lint 0 errors ×11 compositions (T00, C01–C09, E01); captions
   sentence-synced from measured alignment (sentence units); 86/86 images present.
6. Bible gates: no em dashes in VO; banned-word list clean; disputed numbers hedged
   in-sentence (population, abandonment, "this decade"); verbatim quote exact; no
   invented scenes; generated stills never narrated as evidence; no disclosure wording
   anywhere in the video (owner handles at upload); ending = payoff + recap + one open
   thread + next pull, no begging.
7. Pacing: 11.2 images/min average, shot cadence 5.9–6.8 s per chapter, hook cuts hard
   (0.2–0.32 s), chapters dissolve long; intensity waves per Retention Map.
