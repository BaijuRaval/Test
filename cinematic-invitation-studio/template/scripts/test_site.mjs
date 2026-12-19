// End-to-end + performance test. usage: node scripts/test_site.mjs [baseUrl] [outDir] [--openings a,b,c]
// Needs Playwright (npm i -D playwright && npx playwright install chromium) — or any machine that already has it.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";
const args = process.argv.slice(2); const base = args[0] || "http://localhost:4173"; const out = args[1] || "test-output"; fs.mkdirSync(out, { recursive: true });
const oi = args.indexOf("--openings"); const OPEN = oi > -1 ? args[oi + 1].split(",") : ["envelope", "palaceDoors", "templeDoors", "scroll", "book", "cardUnfold", "video", "rive"];
const extra = (args.find((a) => a.startsWith("--query=")) || "").slice(8);
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"], ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const results = [];
async function run(name, vp, mobile) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile }); const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push("pageerror: " + e.message)); page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.g|net::ERR|google\.com\/maps|favicon/.test(m.text())) errors.push("console: " + m.text()); });
  const reqs = []; page.on("response", (r) => reqs.push({ url: r.url(), size: Number(r.headers()["content-length"] || 0) }));
  await page.route(/googleapis|gstatic|google\.com\/maps/, (r) => r.abort());
  const t0 = Date.now(); await page.goto(`${base}/?opening=${name}&lang=en${extra ? "&" + extra : ""}`, { waitUntil: "load" });
  const tag = `${name}-${mobile ? "mobile" : "desktop"}`; const ov = '.fixed.inset-0.z-\\[100\\]';
  await page.waitForSelector(ov); await page.waitForTimeout(name === "rive" ? 1500 : 900); const loadMs = Date.now() - t0;
  await page.screenshot({ path: `${out}/${tag}-1-closed.png` });
  await page.getByRole("button", { name: /tap to open/i }).first().click({ force: true }); await page.waitForTimeout(1700); await page.screenshot({ path: `${out}/${tag}-2-opening.png` });
  const t1 = Date.now(); let ok = true; try { await page.waitForSelector(ov, { state: "detached", timeout: 20000 }); } catch { ok = false; } const openMs = Date.now() - t1 + 1700;
  await page.waitForTimeout(3500); await page.screenshot({ path: `${out}/${tag}-3-hero.png` });
  const heroText = await page.locator("#hero h1").innerText().catch(() => ""); const gl = await page.evaluate(() => { const c = document.querySelector("canvas.fixed"); return !!c && !!(c.getContext("webgl2") || c.getContext("webgl")); }).catch(() => false);
  // scroll through the page, capture shots, measure fps + overflow
  const H = await page.evaluate(() => document.documentElement.scrollHeight); const shots = 8; const fps = [];
  await page.evaluate(() => { window.__f = []; let l = performance.now(); const t = (n) => { window.__f.push(n - l); l = n; requestAnimationFrame(t); }; requestAnimationFrame(t); });
  for (let i = 1; i <= shots; i++) { const y = Math.floor((H - vp.height) * (i / shots)); await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(1300); if (name === "palaceDoors" || mobile === false && name === "envelope" || i % 2 === 0) await page.screenshot({ path: `${out}/${tag}-s${i}.png` }); }
  const frames = await page.evaluate(() => window.__f.slice(5)); const avg = frames.reduce((a, b) => a + b, 0) / frames.length; const p95 = frames.sort((a, b) => a - b)[Math.floor(frames.length * 0.95)];
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  const mem = await page.evaluate(() => performance.memory?.usedJSHeapSize || 0); const bytes = reqs.reduce((a, r) => a + r.size, 0);
  const sections = await page.evaluate(() => [...document.querySelectorAll("main > section, main > footer")].map((s) => s.id));
  results.push({ tag, opened: ok, loadMs, openMs, heroText: heroText.replace(/\n/g, " "), webgl: gl, avgFrameMs: +avg.toFixed(1), p95FrameMs: +p95.toFixed(1), overflowX: overflow, jsHeapMB: +(mem / 1048576).toFixed(0), transferKB: Math.round(bytes / 1024), sections: sections.length, errors });
  await ctx.close();
}
for (const o of OPEN) await run(o, { width: 390, height: 844 }, true);
await run(OPEN[0], { width: 1366, height: 768 }, false);
fs.writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 2)); console.table(results.map(({ errors, sections, heroText, ...r }) => ({ ...r, errs: errors.length, sections }))); results.forEach((r) => r.errors.length && console.log(r.tag, r.errors.slice(0, 4)));
await browser.close();
