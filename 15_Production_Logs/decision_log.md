# DECISION LOG — Atlas Understory Studio
One line per decision + reason. Newest at bottom.

| # | Phase | Decision | Reason |
|---|---|---|---|
| D-001 | 0 | Study reference via local bare mirror with push disabled | Protects reference repo; history is research material |
| D-002 | 0 | Record integrity snapshot with `git ls-remote` (8 refs, 0 tags) | Read-only proof of reference state before any work |
| D-003 | 0 | ffmpeg/ffprobe from npm static builds instead of apt | apt mirrors blocked by sandbox allowlist |
| D-004 | 0 | Browser = @sparticuz/chromium 158 + al2023 libs via HYPERFRAMES_BROWSER_PATH | Chrome CDN blocked; verified with puppeteer-core and a full HyperFrames render |
| D-005 | 0 | Render spec locked to 1080p30 H.264 | 3.14 s/s benchmark on 2 cores; 4K impractical |
| D-006 | 0 | Drive >100 MB = verified parts + assembly script, relay to build | Connector hard-cap tested; resumable chunk PUT blocked from sandbox |
| D-007 | 0 | Root Drive folder shared anyone-with-link view | User email unknown; stated plainly |
| D-008 | 0 | Reference Arena page [UNVERIFIED] (login wall) | View-only access unavailable |
| D-009 | 4 | GitHub repo creation unavailable (403 integration scope) → local git + Drive bundle mirrors | gh token cannot create repos; documented fallback |
| D-010 | 5 | Python for pipeline modules, Node for scene compiler/animator | Python suits QC/alignment/manifests; HyperFrames contract is JS |
| D-011 | 5 | Proof composition hand-written static HTML (3 scenes) | Establishes the exact engine contract before building the compiler |
| D-012 | 5 | Seek-safe animations only (discrete tl.set/to, no callbacks for text) | Frame renderers seek both directions; callbacks break determinism |
| D-013 | 6 | Workspace reset 13:08 recovered from Drive bundle + reports | Sandbox was re-provisioned; Drive artifacts survived — lesson: bundle after every milestone |
| D-014 | 6 | Supabase relay for >100 MB uploads to be built and tested (Phase 6) | Same class of solution as reference's, built independently from my own findings |
- D-015 (2026-12-11): Audio sources tracked in git despite *.wav ignore rule — VO takes, SFX and final mixes are re-derivable only approximately; exceptions added for animator/reel/audio and animator/proof/assets/audio. Renders (*.mp4) remain ignored (re-rendable).
- D-016 (2026-12-11): Phase 6 capability reel COMPLETE — 71.0s, 6 scenes, VO×6 + synthesized score/SFX, -14.5 LUFS/-3.0 dBTP, lint 0/0, frame-verified QC (select-filter extraction only; ffmpeg output -ss proven unreliable in this build). Two defects found and fixed in QC: page turn invisible (clipped by overflow:hidden + identical gradient + filter risk) and map label clipped past frame edge (re-anchored left of pin, Source Sans 3 per style bible). Uploaded: reel id 1tY8KzuKdLxtKg4vlNj5uvGZlzQmocq37 (md5 fedbf45f25c56ef23a91b569db7d87f7), bundle d id 1qMxYLPzcK4O-KCk1TRIYAUbBqqxcNNB0 (md5 2687bb18cdc8e4bf5aebc6ad26cabbf8).
- D-017 (2026-12-11): D-014 relay test COMPLETE with three channels measured. [VERIFIED] Chunked-Drive path works end-to-end for >100 MB: 150 MiB payload (md5 471509fe12d5224016fde463ea4da493) split into 2x75 MiB parts, both uploaded to 14_Google_Drive_Uploads with Drive-side md5Checksum matching local (d599a6ea... / befaa8c9...), concat integrity confirmed, parts then trashed (test evidence = this log; payload retained server-side only transiently). [VERIFIED BLOCKED] Supabase relay: free-plan limit reached for ebhmohammed-max (2 active free projects; ep23-drive-relay-temp + anawarana-drive-relay belong to other pipelines and were NOT touched); design (relay project + chunk table + edge function) ready to deploy when a slot frees. [VERIFIED BLOCKED] GitHub Releases channel: uploads.github.com egress blocked from sandbox (SSL_ERROR_SYSCALL); draft release created then deleted, no tags remain. Conclusion: >100 MB artifacts persist via D-006 chunked Drive parts (MD5 per part); single-channel alternatives all measured and documented.
