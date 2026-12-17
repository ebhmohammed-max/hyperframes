#!/usr/bin/env python3
"""Generate production/film/index.html from timing.json (FRAME & STORY Phase 6).

Contract (skills/hyperframes/SKILL.md): root data-composition-id + data-duration;
timed elements = class="clip" with data-start/data-duration/data-track-index;
timeline on window.__timelines["main"]; NEVER tween display/visibility/autoAlpha
on .clip (engine owns clip visibility); assets inside the project (assets/stills/);
deterministic motion only.

Stills source of truth = production/stills/. This script syncs them into
assets/stills/ and creates clearly-marked navy placeholders for any not yet
generated (V11–V22 pending per-turn image cap) so lint/check/render can run.
"""
import json, os, shutil, sys

BASE = os.path.dirname(os.path.abspath(__file__))
STILLS_SRC = os.path.normpath(os.path.join(BASE, "..", "stills"))
STILLS_DST = os.path.join(BASE, "assets", "stills")

def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def ensure_still(name: str) -> str:
    """Sync/generate assets/stills/<name>; return ref path."""
    os.makedirs(STILLS_DST, exist_ok=True)
    src = os.path.join(STILLS_SRC, name)
    dst = os.path.join(STILLS_DST, name)
    if os.path.exists(src):
        if not os.path.exists(dst) or os.path.getmtime(src) > os.path.getmtime(dst):
            shutil.copy2(src, dst)
    elif not os.path.exists(dst):
        try:
            from PIL import Image, ImageDraw
            W, H = 1376, 768
            img = Image.new("RGB", (W, H), (10, 15, 26))
            d = ImageDraw.Draw(img)
            d.rectangle([0, 0, W - 1, H - 1], outline=(217, 164, 65), width=6)
            label = "PLACEHOLDER — " + name.replace(".jpg", "")
            d.text((W // 2 - 220, H // 2 - 18), label, fill=(243, 234, 217))
            img.save(dst, quality=85)
            print(f"  placeholder created: {name}")
        except Exception as e:
            print(f"  ERROR no still and placeholder failed ({name}): {e}", file=sys.stderr)
            sys.exit(1)
    return f"assets/stills/{name}"

def motion_tween(scene_id: str, motion: str, kb, dur: int, start: float) -> str:
    sel = f"#{scene_id} img"
    a, b = kb
    if motion in ("push", "pull", "rack"):
        return f'  tl.fromTo("{sel}", {{scale:{a}}}, {{scale:{b}, duration:{dur}, ease:"none"}}, {start});\n'
    if motion == "drift":
        return (f'  tl.fromTo("{sel}", {{scale:{a}, x:0}}, '
                f'{{scale:{b}, x:-40, duration:{dur}, ease:"none"}}, {start});\n')
    if motion == "panL":
        return (f'  tl.fromTo("{sel}", {{scale:{b}, x:50}}, '
                f'{{scale:{b}, x:-50, duration:{dur}, ease:"none"}}, {start});\n')
    if motion == "panR":
        return (f'  tl.fromTo("{sel}", {{scale:{b}, x:-50}}, '
                f'{{scale:{b}, x:50, duration:{dur}, ease:"none"}}, {start});\n')
    if motion == "track":
        return (f'  tl.fromTo("{sel}", {{scale:{b}, x:60}}, '
                f'{{scale:{b}, x:-60, duration:{dur}, ease:"none"}}, {start});\n')
    if motion == "tiltU":
        return (f'  tl.fromTo("{sel}", {{scale:{a}, y:30}}, '
                f'{{scale:{b}, y:-30, duration:{dur}, ease:"none"}}, {start});\n')
    if motion == "shake":
        kfs, amp = [], 6
        for i in range(9):
            dx = amp if i % 2 == 0 else -amp
            dy = -amp // 2 if i % 3 == 0 else amp // 3
            kfs.append(f'{{x:{dx}, y:{dy}, scale:{round(a + (b - a) * i / 8, 3)}}}')
        kf = ", ".join(kfs)
        return (f'  tl.to("{sel}", {{keyframes:[{kf}], duration:{dur}, ease:"steps(8)"}}, {start});\n')
    if motion == "rot":
        return (f'  tl.fromTo("{sel}", {{scale:{a}, rotation:-1.5}}, '
                f'{{scale:{b}, rotation:1.5, duration:{dur}, ease:"none"}}, {start});\n')
    return f'  tl.fromTo("{sel}", {{scale:{a}}}, {{scale:{b}, duration:{dur}, ease:"none"}}, {start});\n'

def overlay_block(scene, ov):
    start = scene["start"] + ov.get("at", 2)
    dur = ov.get("dur", 10)
    scene_end = scene["start"] + scene["dur"]
    # clamp so an overlay never outlives its scene (else it rides under the NEXT
    # scene's img and check flags text_occluded)
    if start + dur > scene_end - 0.2:
        dur = max(1.6, scene_end - 0.2 - start)
    if start + dur > scene_end - 0.2:
        start = max(scene["start"] + 0.2, scene_end - 0.2 - dur)
    kind = ov.get("kind")
    tid = f'{scene["id"]}_ov{abs(hash((kind, ov.get("text", ""), ov.get("at")))) % 100000}'
    common = (f'class="clip ov ov-{kind}" id="{tid}" data-start="{start}" '
              f'data-duration="{dur}" data-track-index="2"')
    tween = (f'  tl.fromTo("#{tid}", {{opacity:0}}, {{opacity:1, duration:0.6, ease:"power2.out"}}, {start});\n'
             f'  tl.to("#{tid}", {{opacity:0, duration:0.5, ease:"power2.in"}}, {start + dur - 0.5});\n')
    if kind == "title":
        html = f'    <div {common}><span class="t-main">{esc(ov["text"])}</span></div>\n'
    elif kind == "sub":
        html = f'    <div {common}><span class="t-sub">{esc(ov["text"])}</span></div>\n'
    elif kind == "stat":
        html = f'    <div {common}><span class="t-stat">{esc(ov["text"])}</span></div>\n'
    elif kind == "quote":
        html = f'    <div {common}><span class="t-quote">{esc(ov["text"])}</span></div>\n'
    elif kind == "outro":
        html = (f'    <div {common}><span class="t-outro">{esc(ov["text"])}</span>\n'
                f'      <svg width="120" height="72" viewBox="0 0 120 72" class="strata">'
                f'<path d="M60 8 L96 30 L60 52 L24 30 Z" fill="none" stroke="#d9a441" stroke-width="4"/>'
                f'<path d="M30 44 L60 60 L90 44" fill="none" stroke="#5fb3b8" stroke-width="4"/>'
                f'<path d="M36 56 L60 68 L84 56" fill="none" stroke="#5fb3b8" stroke-width="4"/></svg></div>\n')
    elif kind == "labels":
        html = f'    <div {common}><span class="t-labels">{esc(" · ".join(ov["items"]))}</span></div>\n'
    elif kind == "route":
        html = f'    <div {common}><span class="t-banner">{esc(ov["text"])}</span></div>\n'
    elif kind == "dim":
        html = (f'    <div {common} style="background:rgba(120,20,20,0.28)">'
                f'<span class="t-banner">{esc(ov["text"])}</span></div>\n')
    else:
        html = f'    <div {common}><span class="t-stat">{esc(ov.get("text",""))}</span></div>\n'
    return html, tween

def main():
    with open(os.path.join(BASE, "timing.json")) as f:
        T = json.load(f)
    total = T["total"]
    scenes = T["scenes"]
    audio = T.get("audio", {})
    scene_html, tween_js = [], []
    print("syncing stills…")
    for sc in scenes:
        sid, st, du = sc["id"], sc["start"], sc["dur"]
        still = ensure_still(os.path.basename(sc["still"]))
        scene_html.append(
            f'    <div class="clip scene" id="{sid}" data-start="{st}" data-duration="{du}" data-track-index="0">\n'
            f'      <img src="{still}" alt="">\n'
            f'    </div>\n')
        tween_js.append(motion_tween(sid, sc["motion"], sc.get("kb", [1.05, 1.15]), du, st))
        for ov in sc.get("overlays", []):
            h, t = overlay_block(sc, ov)
            scene_html.append(h)
            tween_js.append(t)
    audio_tag = ""
    if audio.get("src") and audio.get("dur"):
        bed_dur = T.get("total", audio["dur"])
        audio_tag = (f'    <audio id="vo" src="{audio["src"]}" data-start="0" '
                     f'data-duration="{audio["dur"]}"></audio>\n'
                     f'    <audio id="bed" src="assets/bed.mp3" data-start="0" '
                     f'data-duration="{bed_dur}"></audio>\n')
    html = f'''<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      :root {{
        --ground: #0a0f1a;
        --ink: #f3ead9;
        --gold: #d9a441;
        --teal: #5fb3b8;
        --font-display: Georgia, "Times New Roman", serif;
      }}
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1920px; height: 1080px; overflow: hidden; background: var(--ground); }}
      #root {{ width: 100%; height: 100%; position: relative; font-family: var(--font-display); }}
      .scene {{ position: absolute; inset: 0; overflow: hidden; }}
      .scene img {{ position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: cover; transform-origin: center center; will-change: transform; }}
      .ov {{ position: absolute; inset: 0; display: flex; align-items: center;
        justify-content: center; pointer-events: none; opacity: 0; }}
      .t-main {{ color: var(--ink); font-size: 104px; font-weight: 700; letter-spacing: 0.04em;
        text-align: center; text-shadow: 0 6px 40px rgba(0,0,0,0.8); }}
      .t-sub {{ position: absolute; bottom: 120px; color: var(--gold); font-size: 34px;
        letter-spacing: 0.5em; text-transform: uppercase; }}
      .t-stat {{ position: absolute; left: 90px; bottom: 90px; background: rgba(10,15,26,0.82);
        border-left: 6px solid var(--gold); color: var(--ink); font-size: 40px;
        padding: 22px 34px; letter-spacing: 0.02em; }}
      .t-quote {{ color: var(--ink); font-style: italic; font-size: 56px; max-width: 1500px;
        text-align: center; line-height: 1.35; text-shadow: 0 4px 30px rgba(0,0,0,0.85); }}
      .t-labels {{ position: absolute; right: 90px; bottom: 90px; background: rgba(10,15,26,0.82);
        border-left: 6px solid var(--teal); color: var(--ink); font-size: 36px;
        letter-spacing: 0.18em; padding: 18px 30px; }}
      .t-banner {{ position: absolute; top: 90px; left: 50%; transform: translateX(-50%);
        background: rgba(10,15,26,0.88); border: 2px solid var(--gold); color: var(--ink);
        font-size: 40px; letter-spacing: 0.1em; padding: 18px 40px; white-space: nowrap; }}
      .t-outro {{ display: flex; flex-direction: column; align-items: center; gap: 34px;
        color: var(--ink); font-size: 46px; letter-spacing: 0.34em; }}
      .strata {{ display: block; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}"
         data-width="1920" data-height="1080">
{"".join(scene_html)}    </div>
{audio_tag}    <script>
      const tl = gsap.timeline({{ paused: true }});
{"".join(tween_js)}      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
'''
    out = os.path.join(BASE, "index.html")
    with open(out, "w") as f:
        f.write(html)
    print(f"wrote {out}  scenes={len(scenes)}  total={total}s")

if __name__ == "__main__":
    main()
