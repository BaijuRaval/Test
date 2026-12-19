#!/usr/bin/env python3
"""Make the 1200x630 social-share image (WhatsApp / Facebook / Twitter preview).
usage: make_og.py OUT.jpg --title "Aarav & Ananya" --sub "14 February 2027 · Udaipur" --palette deep,accent,paper [--photo public/img/story.webp]"""
import argparse, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ap = argparse.ArgumentParser(); ap.add_argument("out"); ap.add_argument("--title", default="You are invited"); ap.add_argument("--sub", default=""); ap.add_argument("--kicker", default="TOGETHER WITH THEIR FAMILIES")
ap.add_argument("--palette", default="#3d0a17,#d4a537,#fff3dc"); ap.add_argument("--photo"); a = ap.parse_args()
h = lambda s: tuple(int(s.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)); deep, acc, paper = [h(x) for x in a.palette.split(",")]
W, H = 1200, 630; im = Image.new("RGB", (W, H), deep)
if a.photo and os.path.exists(a.photo):
    p = Image.open(a.photo).convert("RGB"); p = p.resize((W, int(p.height * W / p.width))); top = max(0, (p.height - H) // 2); im = p.crop((0, top, W, top + H)).filter(ImageFilter.GaussianBlur(4))
ov = Image.new("RGBA", (W, H), deep + (190,)); im = Image.alpha_composite(im.convert("RGBA"), ov); d = ImageDraw.Draw(im)
def f(n, s):
    for p in (f"/usr/share/fonts/truetype/freefont/{n}", f"/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p, s)
    return ImageFont.load_default()
def ctr(t, y, font, fill): w = d.textlength(t, font=font); d.text(((W - w) / 2, y), t, font=font, fill=fill)
d.rectangle((24, 24, W - 24, H - 24), outline=acc + (255,), width=3); d.rectangle((38, 38, W - 38, H - 38), outline=acc + (120,), width=1)
ctr(a.kicker, 120, f("FreeSerif.ttf", 28), acc); ctr(a.title, 200, f("FreeSerifItalic.ttf", 120), paper); ctr(a.sub, 400, f("FreeSerif.ttf", 38), acc)
d.line((W / 2 - 120, 370, W / 2 + 120, 370), fill=acc, width=2); im.convert("RGB").save(a.out, quality=88); print("og ->", a.out)
