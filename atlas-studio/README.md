# Atlas Studio — independent YouTube production system

Workspace for the **Atlas Understory** YouTube channel (cinematic historical
documentaries), built on the HyperFrames rendering engine. Completely
independent of the reference agent (Nilavan 1 / `arena/d486087a-hyperframes`),
which is strictly read-only.

## Workspace layout

| Directory | Purpose |
| --- | --- |
| `setup/` | `setup-video-env.sh` — rebuilds the whole render toolchain (idempotent, ~3 min fresh) |
| `docs/` | Onboarding report, reference study, and the owner's production briefs (PDF + text) |
| `02_Reference_Research/` | Study of the reference agent's architecture (read-only research) |
| `03_Agent_Instructions/` | Production agent instructions (written after channel details arrive) |
| `04_Channel_Configuration/` | Channel profile: brand, language, voice, look, publish rules |
| `05_Content_Research/` | Per-episode research notes, fact sheets, sources |
| `06_Scripts/` | Scripts, script tables, loop ledgers, fact ledgers |
| `07_Storyboards/` | Storyboards and shot lists |
| `08_Visual_Assets/` | Image plates, maps, documents, textures (gitignored where heavy) |
| `09_Audio_Assets/` | Voiceover, music, sound effects |
| `10_Animation_Projects/` | HyperFrames composition projects per episode |
| `11_Rendered_Videos/` | Render output (gitignored — durable copies go to Drive) |
| `12_Quality_Control/` | QC sheets, frame checks, loudness measurements |
| `13_Final_Exports/` | Delivery files (gitignored — Drive is the store) |
| `14_Google_Drive_Uploads/` | Upload ledger: file, size, md5, Drive id, verified link |
| `15_Production_Logs/` | Per-episode STATUS.md and the series log |
| `16_Backups/` | Snapshots of critical state |

## Daily use (sandbox may reset between sessions)

```bash
bash atlas-studio/setup/setup-video-env.sh   # rebuild toolchain if needed (~3 min)
hf doctor                                    # verify: FFmpeg ✓ Chrome ✓ Node ✓
```

Render a project:

```bash
cd 10_Animation_Projects/<project>
hf lint && hf check --json                   # structure + browser gate
hf snapshot                                  # look at frames before rendering
hf render --quality looks --output out.mp4 --browser-gpu --no-low-memory-mode
```

In each project's `hyperframes.json`, keep `"registry": "https://localhost:8788"`
(the local bridge over the repo's own registry — the sandbox cannot reach
raw.githubusercontent.com).

Google Drive: uploads ≤ 100 MB go direct via the Drive connector's `upload_file`.
Larger files use the relay (GitHub-hosted pieces + Supabase edge function +
Drive resumable session; see `02_Reference_Research/REFERENCE_STUDY.md` §6),
verified afterwards with size + md5 read-back through `list_files`.
