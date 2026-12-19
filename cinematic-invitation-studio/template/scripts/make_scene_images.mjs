// Renders illustrated placeholder photos from the Scene component. usage: node scripts/make_scene_images.mjs http://localhost:PORT public/img
// Requires playwright (global/preinstalled). Real photos: just overwrite the files.
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright"); const [base, out] = [process.argv[2], process.argv[3] || "public/img"];
const T = [ // name, w, h, query
  ["groom", 800, 1066, "mood=dusk&zoom=2.4&x=50&y=66&person=groom&lanterns=0"], ["bride", 800, 1066, "mood=night&zoom=2.4&x=50&y=66&person=bride&lanterns=0"],
  ["story", 900, 1200, "mood=dusk&zoom=1.6&x=50&y=62"], ["venue", 1200, 800, "mood=dawn&zoom=1.4&x=50&y=64"],
  ["g1", 800, 1000, "mood=dusk&zoom=2.2&x=50&y=62"], ["g2", 800, 800, "mood=night&zoom=1.8&x=30&y=58"], ["g3", 800, 1000, "mood=dawn&zoom=2.6&x=62&y=64"],
  ["g4", 800, 800, "mood=night&zoom=3&x=50&y=40"], ["g5", 800, 1000, "mood=dusk&zoom=1.3&x=50&y=60"], ["g6", 800, 800, "mood=dawn&zoom=2.4&x=40&y=66"], ["video-poster", 1280, 720, "mood=dusk&zoom=1.2&x=50&y=62"],
];
const b = await chromium.launch(); const kind = process.argv[4] ? `&art=${process.argv[4]}` : "";
for (const [name, w, h, q] of T) { const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); await p.goto(`${base}/?art=${process.argv[4] || "x"}&${q}`.replace("art=x&", "art=auto&")); await p.waitForTimeout(900); await p.screenshot({ path: path.join(out, name + ".png") }); await p.close(); console.log("ok", name); }
await b.close();
