import React, { useEffect, useState } from "react";
// Preloader with a % counter. Preloads cfg.photos + every image path found in the config, then calls onDone.
export default function Loader({ cfg, onDone }) {
  const [p, setP] = useState(0); const [gone, setGone] = useState(false);
  useEffect(() => {
    const urls = [...new Set(JSON.stringify(cfg).match(/(?:\.{1,2}\/|\/)[\w./-]+\.(?:webp|jpg|jpeg|png)/gi) || [])].filter((u) => !/og\./.test(u)).slice(0, 40);
    let n = 0, fin = false; const total = urls.length || 1;
    const finish = () => { if (fin) return; fin = true; setP(100); setTimeout(() => { setGone(true); setTimeout(onDone, 700); }, 350); };
    const tick = () => { n++; setP(Math.round((n / total) * 100)); if (n >= total) finish(); };
    urls.forEach((u) => { const i = new Image(); i.onload = i.onerror = tick; i.src = u; }); if (!urls.length) finish();
    const t = setTimeout(finish, 7000); return () => clearTimeout(t);
  }, []);
  const names = cfg.event.hosts.map((h) => (typeof h.name === "object" ? h.name.en : h.name)).join(` ${cfg.event.joiner || "&"} `);
  return (
    <div className={`fixed inset-0 z-[200] grid place-items-center text-center transition-opacity duration-700 ${gone ? "pointer-events-none opacity-0" : ""}`} style={{ background: "radial-gradient(90% 70% at 50% 40%, color-mix(in srgb, var(--deep) 80%, var(--accent2)), var(--deep))" }}>
      <div>
        <div className="mx-auto mb-5 text-5xl text-accent" style={{ animation: "spin 6s linear infinite" }}>✿</div>
        <div className="gold-text text-3xl" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{names}</div>
        <div className="mx-auto mt-6 h-[2px] w-48 overflow-hidden rounded bg-accent/20"><div className="h-full bg-accent transition-[width] duration-300" style={{ width: p + "%" }} /></div>
        <div className="mt-3 text-xs uppercase tracking-[0.35em] text-accent/80">Loading assets… {p}%</div>
      </div>
    </div>
  );
}
