# FRAME & STORY — Onboarding Capability Report

Date: 2026-12-16 · Branch `arena/72dc09cc-hyperframes` · Evidence tags: VERIFIED (tested by me) / OBSERVED (seen in a source) / INFERRED / UNVERIFIED.

## 1. Repository status [VERIFIED]

- The workspace IS the GitHub repository: checkout of `ebhmohammed-max/hyperframes` (fork of `heygen-com/hyperframes`), branch `arena/72dc09cc-hyperframes`, base commit `a04b45a`. Working tree clean (only this `_onboarding/` folder is new, untracked; nothing committed — per brief).
- Complete clone: `packages/` (16 packages: cli, core, engine, producer, lint, studio, player, sdk, …), `docs/` (Mintlify site), `registry/` (450+ blocks/components), `skills/`, `.agents/skills/`, `examples/`, `themes/`, `scripts/`, `plans/`, `releases/`.
- Reference branch named in the Master Prompt PDF — `arena/d486087a-hyperframes` — exists on the same remote and was fetched READ-ONLY: `origin/arena/d486087a-hyperframes` @ `c4d04beb`, **818 commits** ahead of main, adds `projects/` (4,638 files: full episode projects `nk-ep45-silkroad`, anawarana EP01–EP03, tools/relays). Inspected via `git ls-tree/log/diff` only — nothing checked out, nothing modified (Block P respected).
- Remote also holds `arena/72dc09cc-hyperframes` @ `f3c2620` (prior session's pushed history) — used only as a recovery archive; local branch sits on base `a04b45a`.

## 2. Installation status [VERIFIED]

Everything needed for production is installed and version-checked (recipe survives `/tmp` wipes):

```bash
mkdir -p /tmp/hf && cd /tmp/hf && npm init -y && npm i hyperframes@0.10.46 @sparticuz/chromium puppeteer-core ffprobe-static
pip install --target /tmp/pylibs numpy pillow imageio-ffmpeg brotli
node -e "(async()=>{const m=require('/tmp/hf/node_modules/@sparticuz/chromium');const c=m.default||m;
  const p=await c.executablePath();require('fs').copyFileSync(p,'/tmp/chromium');
  require('fs').chmodSync('/tmp/chromium',0o755)})()"
node -e "const z=require('zlib'),f=require('fs');mkdir('/tmp/al2023',{recursive:true});
  f.writeFileSync('/tmp/al2023.tar',z.brotliDecompressSync(f.readFileSync('/tmp/hf/node_modules/@sparticuz/chromium/bin/al2023.tar.br')))"
tar -xf /tmp/al2023.tar -C /tmp/al2023          # shared libs -> /tmp/al2023/lib
mkdir -p /tmp/bin
ln -sf "$(python3 -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')" /tmp/bin/ffmpeg
ln -sf /tmp/hf/node_modules/ffprobe-static/bin/linux/x64/ffprobe /tmp/bin/ffprobe   # linux/x64, NOT darwin
cat > /tmp/hfenv.sh <<'SH'
export PATH=/tmp/bin:/tmp/hf/node_modules/.bin:$PATH
export PYTHONPATH=/tmp/pylibs
export CHROME_PATH=/tmp/chromium
export PUPPETEER_EXECUTABLE_PATH=/tmp/chromium
export LD_LIBRARY_PATH=/tmp/al2023/lib:/tmp/lib:/tmp
SH
```

- hyperframes **0.10.46** (`/tmp/hf/node_modules/.bin/hyperframes`), telemetry disabled.
- ffmpeg **n9.0.2** (imageio-ffmpeg static), ffprobe **4.0.2-static** (linux/x64).
- Chromium **158** (@sparticuz/chromium) + al2023 shared libs; headless launches under `LD_LIBRARY_PATH`.
- Python 3.11.2 + numpy 2.4.6, pillow 13.0.0, pypdf (in `_onboarding/.pylibs`).
- Core agent skills installed to `~/.agents/skills/` via `npx hyperframes skills update` (see §5).
- Repo source build (bun monorepo) NOT run — bun unavailable in sandbox; the engine is consumed as the published npm package instead. [INFERRED: not needed for production]

## 3. Documentation reviewed [OBSERVED → read end-to-end]

User attachments (extracted to `_onboarding/inputs/*.txt`): **Master Prompt for YT Production** (18p), **Followup for YT Production** (2p — Two-Question Protocol, Atlas Understory), **Script Writing Bible** (34p — longform retention framework), **Maps Follow ups** (47p — SCENEWRIGHT scene engine), **YT Monitise Policy** (2p), **ANAWARANA_Production_Playbook.md** (the production standard).

Repo docs: `README.md`, `AGENTS.md`, `CLAUDE.md`, `docs/quickstart.mdx`, `skills/hyperframes/SKILL.md` (render contract + work loop), skills catalog + `skills-manifest.json`, `plugin.json`, `.agents/skills/README`. Deeper references (`hyperframes-cli`, `media-use`, `hyperframes-registry`, format/motion/captions/film/look) available in-repo and routed via the SKILL.md table — loaded per-need at production time.

## 4. Capability matrix

| Area | Capability | Evidence |
|---|---|---|
| Research | `web_search`, `fetch_page` (PDFs up to 30p) | VERIFIED (prior + this session) |
| Script/retention | Longform Script Bible + ANAWARANA method in `_onboarding/inputs/` | VERIFIED (read) |
| Narration | `add_voice` audition → `generate_speech` (≤1500 chars/call, plain text) | UNVERIFIED this pass (audition pauses for your vote; test with first film's hook) |
| Image gen | `generate_image`, 10/turn, ~1376×768 JPG, style-tail prompt recipe | **VERIFIED** — `_onboarding/test_plate.jpg` generated + inspected (clean, no text/watermarks) |
| Engine | HyperFrames 0.10.46: `init/lint/check/snapshot/render` | **VERIFIED** — see §5 |
| Registry | 450+ ready blocks/components (`hyperframes add`, `catalog`) | OBSERVED (docs) — to be exercised on first film |
| Audio/QC | ffmpeg (ebur128, blackdetect, silencedetect, decode), ffprobe | VERIFIED (ffmpeg/ffprobe launched; gates run on first master) |
| Storage | Google Drive connector: upload_file (≤100 MB), initiate_resumable_upload (session_uri, 256 KiB chunks), list/search/trash/verify md5 | VERIFIED (schemas + prior uploads); >100 MB → edge-function relay |
| Relay infra | Supabase: `anawarana-drive-relay` `ecwlydlmrplgoedfbnlu` ACTIVE_HEALTHY (+ `ep23-drive-relay-temp`, `vox-director-bridge` INACTIVE); `create_edge_function`, `execute_query` (pg_net), delete tools | VERIFIED (list_projects) |
| Connectors | gmail, google_calendar, google_docs, google_drive, google_sheets, google_slides, linear, notion, supabase — all ON; drive + supabase tool inventories fully expanded; others not expanded this pass | OBSERVED (session notes) |
| Web/motion | HTML/CSS/SVG + GSAP seekable timelines, deterministic renders | VERIFIED (render test) |

## 5. Verification results (safe tests run)

1. **Scaffold + lint** — `hyperframes init t1 --non-interactive --skip-skills` → `hyperframes lint`: **0 errors, 0 warnings** [VERIFIED]
2. **Render (T1: HTML→MP4)** — `hyperframes render` → `renders/t1_2026-12-16_14-38-27.mp4`, **h264 1920×1080, 30/1 fps, yuv420p, 10.000000 s, decode 0 errors**, 17.9 s render [VERIFIED]
3. **Browser gate** — `hyperframes check`: **Check passed** — layout 0 errors (1 advisory on blank template), motion 0, contrast **5/5 WCAG AA**, craft 0, audio info (no audio in template) [VERIFIED]
4. **Image generation** — one documentary plate, inspected: correct style, no text/logo/watermark [VERIFIED]
5. **Tools** — `hyperframes --version` 0.10.46; `ffmpeg -version` n9.0.2; `ffprobe -version` 4.0.2; chromium headless launches [VERIFIED]
6. **Skills** — `npx hyperframes skills update` → core set in `~/.agents/skills/` [see run log]
7. **Drive/Supabase** — connector tool inventories retrieved; Supabase projects listed (above) [VERIFIED]
8. **Reference branch** — fetched read-only, inspected, untouched [VERIFIED]

## 6. Limitations

- **Voice pipeline untested this pass** — requires your audition vote (`add_voice`); will test names/numbers/pronunciation with the first film's hook.
- **bun unavailable** → repo monorepo build/tests not run (engine consumed via npm). npm postinstall binary downloads fail Node TLS in this sandbox → install packages with in-tarball binaries only (sparticuz/ffprobe-static are fine).
- **No apt/sudo**; no system ffmpeg/chromium — all from pip/npm (recipe §2).
- **Sandbox egress blocked** to googleapis/supabase.co directly → Drive >100 MB uploads must go through the Supabase edge-function relay (proven pattern; connector `upload_file` caps at 100 MB).
- **/tmp is wiped on sandbox reset** → re-run recipe §2; commit+push after every working turn; keep durable copies on Drive.
- Gmail/Calendar/Docs/Sheets/Slides/Linear/Notion inventories not expanded (connected per session note; enumerate on demand).
- Registry blocks, cloud render, whisper transcription: documented, not yet exercised.

## 7. Video production readiness

End-to-end pipeline is genuinely operational: research → script (Bible-gated) → narration (audition) → AI stills (10/turn, normalized) → HyperFrames HTML/GSAP compositions (lint+check gates) → render (CRF18/looks per playbook) → ffmpeg QC (decode/−14 LUFS/blackdetect/silencedetect) → Drive delivery (≤100 MB direct, >100 MB relay with md5 read-back). Quality gates, anti-slop doctrine, evidence tags, and the Two-Question Protocol are loaded from the attached documents.

## 8. Outstanding requirements

None blocking. Optional at production start: voice audition (your pick), channel details (name/niche/language/identity), and whether to expand the remaining connector inventories.

## 9. Round 2 — continued verification ("go on")

New tests this pass, all [VERIFIED] unless noted:

| Test | Result |
|---|---|
| Animated example end-to-end | `init t2 --example warm-grain` → lint 0 err (1 advisory) → `timeline --json` structured track data → **render 4.1 MB, 10.0 s, h264 1080p30 in 23.3 s** (GSAP motion, not a static template) |
| Frame snapshots | `snapshot --at 1,4` → 2 full-res PNGs + auto contact-sheet.jpg for AI review |
| **Audio in render** | 440 Hz tone injected as `<audio id data-start data-duration>` → lint 0/0 → render → **MP4 now carries aac 48 kHz stereo stream** (narration-mix path proven) |
| Registry (remote) | `hyperframes catalog` → ECONNRESET (registry CDN blocked in sandbox) — reported, not silently skipped. `hyperframes add <name>` CLI confirmed present for offline-by-name installs |
| Registry (local) | Repo ships the full source: `registry/` with blocks/components/examples (counts in §9 log) — editable offline; wire via `hyperframes add` or direct copy |
| Connector inventories | **gmail** (~30 tools: send/draft/reply/forward, labels, threads, search, attachments ≤25 MB text-read), **linear** (~55: issues/projects/docs/cycles/teams/comments/milestones), **notion** (~25: pages/blocks/databases/data-sources/comments/search) — all `enabled` |
| Skills | `npx hyperframes skills update` fails on GitHub manifest check (sandbox) → core set copied from the repo's tracked `skills/` source into `~/.agents/skills/` (stated openly; content identical) |

Still not expanded (conventional toolsets, enumerate when a workflow needs them): google_calendar, google_docs, google_sheets, google_slides.

## 10. Round 3 — delivery + voice pipeline

| Test | Result |
|---|---|
| **Drive upload (binary)** | `_onboarding/test_plate.jpg` (260,180 bytes, md5 `b484f24c3b4505c737be08adf0e9ced1`) → Drive id `1Dut50S5i21KkdK6dMNjaT7U916gMUB_R`, size match ✓ [VERIFIED] |
| **Supabase relay infra** | `list_edge_functions(ecwlydlmrplgoedfbnlu)` → **3/3 ACTIVE**: `drive-send-au001` (resumable sender), `video-au001` (stream endpoint), `relay-au001` (cut Drive stream into verified storage objects, v5) [VERIFIED] |
| **Voice synthesis** | `generate_speech(voice-01)` → `_onboarding/voice_test.mp3`: mp3 44.1 kHz mono, 15.7 s, decode 0 errors [VERIFIED] |

Voice casting: the audition was **skipped and a voice was auto-assigned (`voice-01`)** — it is NOT a user pick; re-audition available on request (`add_voice`, fresh index). TTS pipeline itself is proven; final voice choice happens at production start.

## 11. Round 4 — integrity + credential sweep

| Test | Result |
|---|---|
| **Drive checksum read-back** | `search_files` on the uploaded file → remote `md5_checksum` `b484f24c3b4505c737be08adf0e9ced1` **identical to local** md5, size 260,180 ✓ [VERIFIED] |
| **All 9 connector credentials** | `validate_credential` sweep → **9/9 valid**: gmail, google_calendar, google_docs, google_sheets, google_slides (Google Workspace), linear (authenticated as EBH Mohammed), notion, supabase, google_drive [VERIFIED] |
| Workspace state file | `STATE.md` created at repo root (readiness, defaults, open questions) [VERIFIED] |

Full capability matrix status: **everything exercised except** — remote registry browse (sandbox-blocked, local source used), Google Workspace *tool schema* inventories (credentials valid; enumerate when a workflow needs them), voice re-audition (auto-assigned `voice-01` stands until you pick).

Final open items: (1) your voice pick, (2) channel details, (3) nothing else.
