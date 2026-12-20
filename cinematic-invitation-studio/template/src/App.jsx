import Loader from "./components/Loader";
import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import base from "./config/invitation.config.js";
import { THEMES } from "./config/themes.js";
import { DICT, LANG_NAMES } from "./config/i18n.js";
import { Ctx } from "./lib/context";
import { L, formatDate, query, store } from "./lib/utils";
import { audio } from "./lib/audio";
import { initScroll, lockScroll, unlockScroll, ScrollTrigger } from "./lib/scroll";
import { OPENING_COMPONENTS } from "./openings";
import { SECTIONS } from "./sections";
import AudioControl from "./components/AudioControl";

const Stage3D = lazy(() => import("./components/Stage3D"));

// Merge theme defaults + config + URL previews (?opening=book&lang=hi&theme=temple&hero3d=heart&particles=snow)
const SCENE_BY_THEME = { royal: "palace", temple: "temple", garden: "garden", midnight: "night", festival: "palace", playful: "jungle", pastel: "garden", corporate: "night" };
function resolve() {
  const q = (k) => query(k);
  const themeName = q("theme") || base.theme || "royal"; const th = THEMES[themeName] || THEMES.royal;
  const opening = { ...(base.opening || {}), preset: q("opening") || base.opening?.preset || th.opening };
  const fromQuery = !!q("theme");
  return {
    ...base, opening, themeName, th, scene: q("scene") || base.scene || SCENE_BY_THEME[themeName] || "palace",
    colors: { ...th.colors, ...(fromQuery ? {} : base.colors) },
    fonts: { ...th.fonts, ...(fromQuery ? {} : base.fonts) },
    hero3d: q("hero3d") || (fromQuery ? th.hero3d : base.hero3d ?? th.hero3d),
    particles: q("particles") || (fromQuery ? th.particles : base.particles ?? th.particles),
    motif: fromQuery ? th.motif : base.motif ?? th.motif, maskShape: fromQuery ? th.mask : base.maskShape ?? th.mask,
  };
}
export function applyThemeFor() { const c = resolve(); applyTheme(c, !c.fontsUrl || !!query("theme")); return c; }
function applyTheme(cfg, injectFonts) {
  const r = document.documentElement.style, c = cfg.colors, f = cfg.fonts;
  Object.entries({ paper: c.paper, ink: c.ink, accent: c.accent, accent2: c.accent2, deep: c.deep }).forEach(([k, v]) => r.setProperty("--" + k, v));
  r.setProperty("--font-display", `"${f.display}", "Noto Serif Devanagari", "Noto Sans Devanagari", serif`);
  r.setProperty("--font-body", `"${f.body}", "Noto Serif Devanagari", "Noto Sans Devanagari", serif`);
  r.setProperty("--font-script", `"${f.script}", "Noto Serif Devanagari", "Noto Sans Devanagari", cursive`);
  if (injectFonts && cfg.th.gf) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = `https://fonts.googleapis.com/css2?${cfg.th.gf}&display=swap`; document.head.appendChild(l); }
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = c.deep;
}

export default function App() {
  const cfg = useMemo(resolve, []);
  const [lang, setLangS] = useState(() => { const q = query("lang") || store.get("inv-lang") || cfg.language || "en"; return (cfg.languages || ["en"]).includes(q) ? q : cfg.language || "en"; });
  const [hideLang, setHideLang] = useState(false);
  useEffect(() => { let y = 0; const f = () => { const n = scrollY; setHideLang(n > 300 && n > y); y = n; }; addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  const [opened, setOpened] = useState(false); const [overlay, setOverlay] = useState(true); const [stage, setStage] = useState(false); const [loaded, setLoaded] = useState(false);
  const setLang = (l) => { setLangS(l); store.set("inv-lang", l); };

  useMemo(() => applyTheme(cfg, !cfg.fontsUrl || !!query("theme")), [cfg]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    initScroll(); lockScroll(); audio.setup(cfg.music?.tracks, cfg.music?.volume);
    const i = ("requestIdleCallback" in window ? requestIdleCallback : (f) => setTimeout(f, 600))(() => setStage(true)); return () => ("cancelIdleCallback" in window ? cancelIdleCallback(i) : clearTimeout(i));
  }, [cfg]);
  useEffect(() => { document.fonts?.ready.then(() => ScrollTrigger.refresh()); addEventListener("load", () => ScrollTrigger.refresh()); }, []);

  const ctx = useMemo(() => {
    const t = (k) => cfg.strings?.[lang]?.[k] ?? DICT[lang]?.[k] ?? DICT.en[k] ?? k; const tx = (v) => L(v, lang);
    const hostNames = cfg.event.hosts.map((h) => tx(h.name));
    return { cfg, lang, setLang, t, tx, hostNames, names: hostNames.join(` ${cfg.event.joiner || "&"} `), dateText: formatDate(cfg.event.dateISO, lang, { day: "numeric", month: "long", year: "numeric" }) };
  }, [cfg, lang]);

  const onTap = useCallback(() => { audio.unlock(); audio.play("opening", 1.2); }, []);
  const reveal = useCallback(() => { audio.play("main", 3); setOpened(true); unlockScroll(); }, []);
  const done = useCallback(() => setOverlay(false), []);
  const Opening = OPENING_COMPONENTS[cfg.opening.preset] || OPENING_COMPONENTS.envelope;

  return (
    <Ctx.Provider value={ctx}>
      {stage && <Suspense fallback={null}><Stage3D hero3d={cfg.hero3d} particles={cfg.particles} /></Suspense>}
      <main className="relative z-10" aria-hidden={overlay}>
        {cfg.sections.map((s, i) => { const C = SECTIONS[s.type]; return C ? <C key={i} s={s} opened={opened} {...(s.type === "transition" ? { preset: s.preset } : {})} /> : null; })}
      </main>
      <AudioControl label={ctx.t("music")} />
      {cfg.languages?.length > 1 && opened && (
        <div className={`fixed left-3 top-3 z-[60] flex overflow-hidden rounded-full border border-accent/60 bg-deep/80 text-xs backdrop-blur safe-b transition duration-500 ${hideLang ? "-translate-y-16 opacity-0" : ""}`}>
          {cfg.languages.map((l) => <button key={l} onClick={() => setLang(l)} className={`focus-ring px-3 py-2 ${l === lang ? "bg-accent text-deep" : "text-accent"}`} aria-pressed={l === lang}>{LANG_NAMES[l] || l}</button>)}
        </div>
      )}
      {!loaded && <Loader cfg={cfg} onDone={() => setLoaded(true)} />}
      {overlay && loaded && <Suspense fallback={<div className="fixed inset-0 z-[100]" style={{ background: "var(--deep)" }} />}><Opening onTap={onTap} reveal={reveal} done={done} /></Suspense>}
    </Ctx.Provider>
  );
}
