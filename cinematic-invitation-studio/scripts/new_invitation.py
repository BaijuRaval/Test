#!/usr/bin/env python3
"""Create a new invitation website from the template.
usage: new_invitation.py PROJECT_DIR [--example royal-wedding|birthday-jungle] [--theme royal|temple|garden|midnight|festival|playful|pastel|corporate]
                         [--opening envelope|palaceDoors|templeDoors|scroll|book|cardUnfold|video|rive] [--link-deps DIR] [--no-install]
Then edit PROJECT_DIR/src/config/invitation.config.js (the only file with event data), replace /public/img photos, run `npm run dev`."""
import argparse, os, re, shutil, subprocess, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); TPL = os.path.join(os.path.dirname(HERE), "template")
ap = argparse.ArgumentParser(); ap.add_argument("dir"); ap.add_argument("--example"); ap.add_argument("--theme"); ap.add_argument("--opening"); ap.add_argument("--link-deps"); ap.add_argument("--no-install", action="store_true"); a = ap.parse_args()
if os.path.exists(a.dir) and os.listdir(a.dir): sys.exit(f"{a.dir} is not empty. Pick a new folder.")
shutil.copytree(TPL, a.dir, dirs_exist_ok=True, ignore=shutil.ignore_patterns("node_modules", "dist", "test-output"))
cfgp = os.path.join(a.dir, "src/config/invitation.config.js")
if a.example:
    ex = os.path.join(a.dir, "examples", a.example + ".config.js")
    if not os.path.exists(ex): sys.exit("unknown example. available: " + ", ".join(f[:-10] for f in os.listdir(os.path.join(a.dir, "examples"))))
    shutil.copy(ex, cfgp)
s = open(cfgp, encoding="utf8").read()
if a.theme: s = re.sub(r'theme:\s*"[^"]*"', f'theme: "{a.theme}"', s, count=1)
if a.opening: s = re.sub(r'preset:\s*"[a-zA-Z]+"', f'preset: "{a.opening}"', s, count=1)
open(cfgp, "w", encoding="utf8").write(s)
# deps first (scene art needs a build)
if a.link_deps: os.symlink(os.path.abspath(a.link_deps), os.path.join(a.dir, "node_modules"))
elif not a.no_install: subprocess.run(["npm", "install", "--no-audit", "--no-fund", "--prefer-offline"], cwd=a.dir, check=True)
if os.path.exists(os.path.join(a.dir, "node_modules")):
    # illustrated placeholder photos rendered from the theme's own Scene (replace with real photos later)
    import socket, time, glob
    sk = socket.socket(); sk.bind(("", 0)); port = sk.getsockname()[1]; sk.close()
    subprocess.run(["npx", "vite", "build"], cwd=a.dir, check=True, capture_output=True)
    srv = subprocess.Popen(["npx", "vite", "preview", "--port", str(port), "--strictPort"], cwd=a.dir, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(3)
    try: subprocess.run(["node", "scripts/make_scene_images.mjs", f"http://localhost:{port}", "public/img"], cwd=a.dir, check=True)
    finally: srv.terminate()
    from PIL import Image
    for f in glob.glob(os.path.join(a.dir, "public/img/*.png")): Image.open(f).convert("RGB").save(f[:-4] + ".webp", quality=82); os.remove(f)
info = json.loads(subprocess.run(["node", "scripts/prepare.mjs"], cwd=a.dir, capture_output=True, text=True, check=True).stdout)
subprocess.run([sys.executable, "scripts/make_og.py", "public/img/og.jpg", "--title", info["title"], "--sub", info["sub"], "--kicker", info["kicker"], "--palette", info["palette"], "--photo", "public/img/story.webp"], cwd=a.dir, check=True)
print(f"\nReady: {a.dir}\n  1. edit src/config/invitation.config.js\n  2. npm run dev   (preview: add ?opening=book&lang=hi&theme=temple to the URL)\n  3. npm run build -> dist/  (see references/DEPLOY.md)")
