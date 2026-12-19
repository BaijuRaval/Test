#!/usr/bin/env python3
"""Make on-brand placeholder photos (so the site looks finished before real photos arrive).
usage: make_placeholders.py OUT_DIR --palette deep,accent,paper [--initials "A,A"] [--seed 3]
Replace the files with real photos (same names or update invitation.config.js). Use scripts/optimize_images.py after."""
import sys, math, random, argparse, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument("out"); ap.add_argument("--palette", default="#3d0a17,#d4a537,#fff3dc"); ap.add_argument("--initials", default="A,A"); ap.add_argument("--seed", type=int, default=3)
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
hexc = lambda h: tuple(int(h.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
deep, acc, paper = [hexc(x) for x in a.palette.split(",")]; ini = a.initials.split(",")
def mix(c1, c2, t): return tuple(int(c1[i] * (1 - t) + c2[i] * t) for i in range(3))
def font(sz):
    for p in ("/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()
def base(w, h, c1, c2, rnd):
    im = Image.new("RGB", (w, h)); px = im.load(); cx, cy = w * rnd.uniform(.3, .7), h * rnd.uniform(.2, .5); mx = math.hypot(w, h) * .75
    for y in range(h):
        for x in range(w): px[x, y] = mix(c1, c2, min(1, math.hypot(x - cx, y - cy) / mx))
    return im
def petals(im, rnd, col, n=14, scale=1.0):
    w, h = im.size; S = 2; L = Image.new("RGBA", (w * S, h * S), (0, 0, 0, 0))
    for _ in range(n):
        pl = Image.new("RGBA", (w * S, h * S), (0, 0, 0, 0)); d = ImageDraw.Draw(pl); cx, cy = rnd.uniform(0, w) * S, rnd.uniform(0, h) * S
        r = rnd.uniform(.08, .26) * min(w, h) * S * scale; c = mix(col, (255, 255, 255), rnd.uniform(0, .45))
        d.ellipse((cx - r * .45, cy - r, cx + r * .45, cy + r), fill=c + (int(rnd.uniform(40, 120)),)); pl = pl.rotate(rnd.uniform(0, 360), center=(cx, cy)); L = Image.alpha_composite(L, pl)
    L = L.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)); im.paste(L, (0, 0), L)
def bokeh(im, rnd, col, n=22):
    w, h = im.size; L = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for _ in range(n): r = rnd.uniform(.015, .06) * w; x, y = rnd.uniform(0, w), rnd.uniform(0, h); d.ellipse((x - r, y - r, x + r, y + r), fill=col + (int(rnd.uniform(25, 80)),))
    L = L.filter(ImageFilter.GaussianBlur(3)); im.paste(L, (0, 0), L)
def vignette(im):
    w, h = im.size; m = Image.new("L", (w, h), 0); d = ImageDraw.Draw(m); d.ellipse((-w * .2, -h * .1, w * 1.2, h * 1.1), fill=255); m = m.filter(ImageFilter.GaussianBlur(w * .12)); dark = Image.new("RGB", (w, h), (0, 0, 0)); return Image.composite(im, dark, m.point(lambda v: int(120 + v * 135 / 255)))
def portrait(i, name):
    rnd = random.Random(a.seed * 31 + i); w, h = 800, 1066; im = base(w, h, mix(deep, acc, .35), deep, rnd); petals(im, rnd, acc, 12); bokeh(im, rnd, mix(acc, paper, .4)); d = ImageDraw.Draw(im, "RGBA")
    sk = mix(paper, acc, .25); d.ellipse((w / 2 - 130, h * .30, w / 2 + 130, h * .30 + 280), fill=sk + (255,)); d.rounded_rectangle((w / 2 - 260, h * .30 + 300, w / 2 + 260, h + 200), radius=220, fill=mix(acc, deep, .45 + i * .15) + (255,))
    f = font(150); t = ini[i % len(ini)]; tw = d.textlength(t, font=f); d.text((w / 2 - tw / 2, h * .30 + 70), t, font=f, fill=mix(deep, acc, .3) + (230,)); vignette(im).save(os.path.join(a.out, name + ".webp"), quality=80)
def scene(name, w, h, seed, kind):
    rnd = random.Random(seed); c1 = [mix(deep, acc, .55), mix(deep, paper, .25), mix(acc, deep, .3), mix(paper, acc, .5), deep, mix(deep, acc, .2)][seed % 6]; c2 = [deep, mix(deep, acc, .3), deep, mix(deep, acc, .6)][seed % 4]
    im = base(w, h, c1, c2, rnd); petals(im, rnd, [acc, paper, mix(acc, deep, .5)][seed % 3], 16 + seed % 5, 1.2); bokeh(im, rnd, mix(paper, acc, .3)); d = ImageDraw.Draw(im, "RGBA")
    if kind == "ring": r = min(w, h) * .2; d.ellipse((w / 2 - r, h * .45 - r, w / 2 + r, h * .45 + r), outline=acc + (230,), width=int(r * .12)); d.ellipse((w / 2 - r * .5 + r * .9, h * .45 - r * .5, w / 2 + r * .5 + r * .9, h * .45 + r * .5), outline=mix(acc, paper, .4) + (200,), width=int(r * .08))
    elif kind == "sun": r = min(w, h) * .16; d.ellipse((w * .5 - r, h * .55 - r, w * .5 + r, h * .55 + r), fill=mix(acc, paper, .5) + (255,)); d.rectangle((0, h * .7, w, h), fill=deep + (255,))
    elif kind == "arch": d.rounded_rectangle((w * .25, h * .2, w * .75, h * .95), radius=int(w * .25), outline=acc + (230,), width=8)
    vignette(im).save(os.path.join(a.out, name + ".webp"), quality=78)
portrait(0, "groom"); portrait(1, "bride")
scene("story", 800, 1066, 5, "arch"); scene("venue", 1200, 800, 2, "sun")
for i, k in enumerate(["ring", "arch", "sun", "ring", "sun", "arch"], 1): scene(f"g{i}", 900, 1200 if i % 2 else 1100, 10 + i, k)
scene("video-poster", 720, 1280, 7, "ring")
print("placeholders written to", a.out)
