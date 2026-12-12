import json
from PIL import Image, ImageDraw
J = json.load(open("/tmp/mapstill/list.json")); S = J["shots"]; cols = 2 if len(S) > 1 else 1; rows = (len(S) + cols - 1) // cols
W = 960 if cols == 2 else 1600; H = W * 9 // 16
im = Image.new("RGB", (W * cols, H * rows), (20, 20, 20)); d = ImageDraw.Draw(im)
for k, (f, t) in enumerate(S):
    x, y = (k % cols) * W, (k // cols) * H; im.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (x, y)); d.rectangle([x, y, x + 10 + 7 * len(t), y + 16], fill=(0, 0, 0)); d.text((x + 4, y + 2), t, fill=(255, 255, 255))
im.save(J["out"], quality=88); print(J["out"], im.size)
