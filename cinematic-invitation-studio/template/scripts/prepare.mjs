// Prints the resolved palette/title of the current config as JSON (used by new_invitation.py to make matching placeholder art + OG image).
import fs from "node:fs"; import path from "node:path";
const imp = async (f) => (await import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(f, "utf8")).toString("base64"))).default;
const cfg = await imp(path.resolve("src/config/invitation.config.js"));
const themesSrc = fs.readFileSync(path.resolve("src/config/themes.js"), "utf8");
const { THEMES } = await import("data:text/javascript;base64," + Buffer.from(themesSrc).toString("base64"));
const th = THEMES[cfg.theme] || THEMES.royal; const c = { ...th.colors, ...(cfg.colors || {}) }; const L = (v) => (v && typeof v === "object" ? v.en ?? Object.values(v)[0] : v);
const names = (cfg.event?.hosts || []).map((h) => L(h.name)).join(" & ");
const d = new Date(cfg.event?.dateISO || Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
console.log(JSON.stringify({ palette: [c.deep, c.accent, c.paper].join(","), title: names || L(cfg.event?.title), sub: `${d}  ·  ${L(cfg.venue?.name) || ""}`, kicker: String(L(cfg.event?.kicker) || "YOU ARE INVITED").toUpperCase(), initials: (cfg.event?.hosts || []).map((h) => (L(h.name) || "A")[0]).join(",") || "A,A" }));
