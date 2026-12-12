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

## D-018 — AU001 first full render QC cycle (2026-12-11)
- First render (360.0s) passed loudness/specs but `hyperframes check` FAILED: 16 layout content_overlap errors, 18 craft warnings (first_frame_empty, 7 dead_stretches up to 10.8s, text_below_floor ×7 groups, line_unread).
- Fixes (verified in render v2): manifest width 560→430px; allow-overlap markers on s6 card deck + s2 floating card; s5 slabtag repositioned; s8 l1 label faded before fin quote; data-layout-ignore on citation/texture text; type floor bumps to 28px; ambient x-drifts (s7 tablet, s8 map+labels); data-hold on s5 table/mig; s0 first frame shows tablet at 0.35 opacity; s6 c1 line shortened.
- Result: lint 0/0, check ALL GREEN (layout/motion/craft/audio 0, contrast 39/39 WCAG AA). Render v2: 360.0s, 1920×1080p30, −14.4 LUFS / −4.8 dBTP, md5 5a7af23c6271a80a11e4d8c1e4588e71.
- Tooling note: `hyperframes snapshot --at` / `check --at` are the frame-truth tools; contact-sheet eyeballing produced false "missing element" reads that ground-truth snapshots disproved.

## D-018 addendum — AU001 final gate results (2026-12-11)
- `hyperframes audio`: VO1 onset 0.767s (plan 0.6s), loudness −14.3 LUFS / −4.2 dBTP, silence only at tail 359.665–360.000 [VERIFIED].
- blackdetect palette-aware (pix_th=0.04): only 359.467–359.967 = intentional end fade; earlier flags at default threshold were dark-green palette, not black [VERIFIED].
- freezedetect flagged segments are intentional reading holds with ambient micro-motion; craft gate passed 0/0 [OBSERVED].
- Reference integrity: after.json taken; reference branches advanced by their own sessions; no writes from this session to reference branches [VERIFIED].
- Orchestrator note: modules/orchestrator.py exists but AU001 was executed stage-by-stage manually [OBSERVED].

## D-019 — Sandbox wipe + playbook adoption (2026-12-12)
- Sandbox reset wiped /tmp toolchain, workspace-root docs after 8a8d8ff, and the local project checkout. Recovery: root docs restored via `git fetch origin arena/72dc09cc-hyperframes` (8a8d8ff); project repo restored from Drive bundle h (md5 a89ee2d98889644da9e8600a8cafe45a verified, cloned OK); D-018 text re-applied from session context. Rule reaffirmed (playbook §18): commit AND push every turn.
- The user supplied the ANAWARANA Production Playbook (EP03 Nazca Lines method) and directed that all future films follow it. Adopted as the production standard: evidence-tagged captions timed to a forced alignment, AI-still image bed at 10–20 stills/min under the animation, room tone + per-event SFX, FACT_SHEET/STATUS/PUBLISH/SERIES_LOG doc set, decode/silence/black gates at playbook thresholds, one full-quality Drive file with md5 read-back.

## D-020 — Platform history rewrite + workspace reset recovery (2026-12-12)
- A platform operation rebuilt the repo: branch arena/72dc09cc-hyperframes was re-rooted onto upstream a04b45a with only the image-batch commits, and the workspace tree was reset to the upstream checkout — losing the project .git, all non-still project files, root docs, and s0–s3 stills (never bundled). Origin kept the original docs history (b210e23).
- Recovery [VERIFIED]: Drive bundle h (md5 a89ee2d98889644da9e8600a8cafe45a) re-fetched as ref bundle-h and its tree copied back; root docs restored from origin; script.mjs rebuilt verbatim from docs/script.md (char totals 315/634/568/822/757/621/435 match the original build exactly); align re-run — 0 failures, identical film times; caption chrome + caps.js re-applied; audio bed re-synthesized (mix 360.000000 s); lint 0/0; merged origin history (207f073) and pushed fast-forward.
- Lesson (playbook §18 tightened): bundle the project to Drive after EVERY turn, not only at milestones — post-d92211c work (script/, caps, beds) survived only via session context. s0–s3 stills (25 images) must be regenerated.

## D-021 — AU001 master render gates + split+relay delivery (2026-12-12)
- Full-quality render (`--quality looks --crf 18`, 43m21s): `renders/au001_2026-12-12_08-20-34.mp4`, 236.4 MB, 360.000000 s. Gates [VERIFIED] via `tools/gates.sh`: decode 0 error lines; ebur128 −14.4 LUFS / −2.5 dBTP (target −14 ±0.5, ≤ −1); `blackdetect d=0.4:pix_th=0.06` → 0 segments; `silencedetect n=-45dB:d=1.2` → no holes; ffprobe h264 1920×1080@30 + aac 48k stereo; md5 `97d14046462314b6e922fc86f6e56dca`. Contact sheet (22 s stamps, 4×4) reviewed: beds, captions, evidence tags, chrome, quote/date cards all present; chapter counter verified 07/07 at t=330 by snapshot (contact-sheet thumbnail read was misleading).
- Transport [VERIFIED BLOCKED] for single-file >100 MB: upload_file hard cap 100 MB (explicit rejection); resumable session URI = www.googleapis.com but egress from sandbox blocked (curl 000); arena.ai / api.arena.ai / upload.youtube.com also blocked. Supabase + GitHub releases already blocked (D-017).
- Delivery per playbook §16 (>100 MB = split + relay): `split -b 80m` → 3 byte-lossless parts (83,886,080 + 83,886,080 + 80,084,118), local re-cat md5 = master md5. Uploaded to `11_Rendered_Videos` (≥15 s spacing): part0 `1No3QuuT5nhz-FzQ_SVXCJowT9ejfaBG1` md5 85a84a22…, part1 `16B04a__7pSJXK2-ktATsyvYR54zEpend` md5 c3bdc083…, part2 `10UtUtUCDE0E4KWsss4bWGwGheOq8Ur9q` md5 fd5a23e8… — all read back from Drive via list_files and matching local [VERIFIED]. Reassembly recipe + md5s: `animator/au001/docs/REASSEMBLY.md`.
- Superseded: rejected pre-rebuild v2 (`1HYH0PHUtRi7YwRk8XD3B4TjakRLBfGWz`, md5 5a7af23c…) moved to Drive trash (recoverable). Quality was never reduced to solve delivery — transport changed only (constraint honoured).
- Bundle backup (playbook §18): `atlas-understory-studio_20261212a.bundle` (branch arena/72dc09cc-hyperframes @ 9f97ec4, 146,927,495 B, md5 66f22e03a80b2fa3eabad920f172cbab) split into 2 parts and uploaded to Drive root with md5 read-back matching: part0 1HkDEQ5Igic-hN1hiWXKkAzp85nh8UdC3 (3a6d823e…), part1 1TFjNuy2P8P5v5QIjSyfZueT7jwfOijlC (5fa0afeb…). Reassemble with `cat *.bundle.part*` then `git bundle verify`. REASSEMBLY.md also on Drive: 19eyIKSZVY0pHCliO-pnLVaZL-8Swsshv (md5 092ea53b…).
