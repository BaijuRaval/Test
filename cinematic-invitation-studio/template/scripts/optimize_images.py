#!/usr/bin/env python3
"""Optimise your real photos: resize (max 1600px) and convert to WebP into public/img.
usage: optimize_images.py SRC_DIR OUT_DIR [--max 1600] [--quality 78]   (names are kept, extension becomes .webp)"""
import sys, os, argparse
from PIL import Image, ImageOps
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("out"); ap.add_argument("--max", type=int, default=1600); ap.add_argument("--quality", type=int, default=78); a = ap.parse_args()
os.makedirs(a.out, exist_ok=True); tot_a = tot_b = 0
for f in sorted(os.listdir(a.src)):
    if f.lower().rsplit(".", 1)[-1] not in ("jpg", "jpeg", "png", "webp", "heic"): continue
    p = os.path.join(a.src, f); im = ImageOps.exif_transpose(Image.open(p)).convert("RGB"); im.thumbnail((a.max, a.max))
    o = os.path.join(a.out, f.rsplit(".", 1)[0] + ".webp"); im.save(o, quality=a.quality, method=6); tot_a += os.path.getsize(p); tot_b += os.path.getsize(o); print(f"{f}: {os.path.getsize(p)//1024} KB -> {os.path.getsize(o)//1024} KB")
print(f"total {tot_a//1024} KB -> {tot_b//1024} KB")
