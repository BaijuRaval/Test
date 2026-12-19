import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";
import { Shell, TapHint, finish, start, Names } from "./shared";

const studs = (size, gap, col) => ({ backgroundImage: `radial-gradient(circle at 50% 50%, ${col} 0 ${size * 0.34}px, transparent ${size * 0.38}px)`, backgroundSize: `${gap}px ${gap}px` });

function PalacePanel({ side }) {
  const L = side === "l"; const edge = L ? "right" : "left";
  return (
    <div className="absolute inset-0" style={{ background: `linear-gradient(${L ? 90 : 270}deg, #4a0b18, #7d1830 55%, #5a0f21)`, boxShadow: "inset 0 0 60px rgba(0,0,0,.6)" }}>
      <div className="absolute inset-[10px] border-2 border-accent/80" /><div className="absolute inset-[22px] border border-accent/50" />
      <div className="absolute overflow-hidden border-2 border-accent/80" style={{ left: L ? 34 : 14, right: L ? 14 : 34, top: 44, height: "34%", [L ? "borderTopLeftRadius" : "borderTopRightRadius"]: "100%" }}>
        <Motif kind="mandala" className="absolute w-[190%] text-accent/70" style={{ left: L ? "30%" : "-90%", top: "-10%" }} />
      </div>
      {[0, 1, 2].map((i) => <div key={i} className="absolute border border-accent/60" style={{ left: L ? 34 : 14, right: L ? 14 : 34, top: `calc(44px + 34% + ${22 + i * 15.5}%)`, height: "13%" }}>
        <Motif kind="jali" className="w-full h-full text-accent/35" /></div>)}
      <div className="absolute top-[50%] -translate-y-1/2 grid place-items-center" style={{ [edge]: 22, width: 62, height: 62 }}>
        <div className="rounded-full border-[5px] border-accent" style={{ width: 54, height: 54, boxShadow: "0 3px 8px rgba(0,0,0,.6), inset 0 0 8px rgba(0,0,0,.5)", background: "radial-gradient(circle at 35% 30%, #ffe9a6, #a77b1d)" }} />
      </div>
      <div className="absolute inset-y-0" style={{ [edge]: 0, width: 14, ...studs(10, 36, "var(--accent)") }} />
    </div>
  );
}
function TemplePanel({ side }) {
  const L = side === "l"; const edge = L ? "right" : "left";
  return (
    <div className="absolute inset-0" style={{ background: `repeating-linear-gradient(${L ? 92 : 88}deg, #3c1807 0 14px, #4b210b 14px 28px, #35150a 28px 40px)`, boxShadow: "inset 0 0 70px rgba(0,0,0,.65)" }}>
      <div className="absolute inset-y-0 w-[7%]" style={{ [L ? "left" : "right"]: "14%", background: "linear-gradient(90deg,#8a6420,#e6bf5c,#8a6420)", opacity: 0.9 }} />
      <div className="absolute inset-y-0 w-[7%]" style={{ [L ? "left" : "right"]: "62%", background: "linear-gradient(90deg,#8a6420,#e6bf5c,#8a6420)", opacity: 0.9 }} />
      <div className="absolute inset-x-[6%] top-[14%] bottom-[8%]" style={studs(14, 52, "#f1c75b")} />
      <div className="absolute inset-x-0 top-[9%] h-[3%]" style={{ background: "linear-gradient(180deg,#e6bf5c,#8a6420)" }} />
      <div className="absolute inset-x-0 bottom-[6%] h-[3%]" style={{ background: "linear-gradient(180deg,#e6bf5c,#8a6420)" }} />
      <div className="absolute top-1/2 -translate-y-1/2" style={{ [edge]: "6%" }}>
        <div className="rounded-full border-[6px]" style={{ width: 64, height: 64, borderColor: "#e6bf5c", boxShadow: "0 4px 10px rgba(0,0,0,.7)" }} />
      </div>
      <div className="absolute left-1/2 top-[3%] -translate-x-1/2 w-3 h-[5%] rounded-full" style={{ background: "#c2410c" }} />
    </div>
  );
}
function Garland() {
  const dots = Array.from({ length: 26 }, (_, i) => { const x = (i / 25) * 100; const y = 4 + Math.sin(i * 0.9) * 1.2 + (i % 2) * 2.2; return <circle key={i} cx={x} cy={y + 2} r="1.35" fill={i % 3 ? "#ff9f1c" : "#ffcf5a"} />; });
  return <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[7vh] z-[6] pointer-events-none"><path d="M0 3 Q50 9 100 3" fill="none" stroke="#2f7a3a" strokeWidth=".6" />{dots}</svg>;
}

export default function Doors({ variant = "palace", onTap, reveal, done }) {
  const { cfg, t, tx, names, dateText } = useInvite();
  const root = useRef(), stage = useRef(), l = useRef(), r = useRef(), light = useRef(), msg = useRef(), flash = useRef();
  const [busy, setBusy] = useState(false);
  const temple = variant === "temple";
  const open = () => {
    if (busy) return; setBusy(true); start(onTap);
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    tl.add(() => { audio.sfx("creak"); }, 0)
      .to(light.current, { opacity: 1, scale: 1.2, duration: 2.4 }, 0.3)
      .to(l.current, { rotationY: 102, duration: 2.6 }, 0.2).to(r.current, { rotationY: -102, duration: 2.6 }, 0.2)
      .add(() => { audio.sfx("boom"); if (temple) audio.sfx("bell", 0.3); else audio.sfx("chime", 0.5); }, 0.2)
      .to(msg.current, { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" }, 1.2)
      .to(stage.current, { scale: 1.9, duration: 2.2, ease: "power2.in" }, 2.2)
      .to(flash.current, { opacity: 1, duration: 1.2, ease: "power1.in" }, 3)
      .add(() => finish(root.current, { reveal, done, scale: 1 }), 3.8);
  };
  const Panel = temple ? TemplePanel : PalacePanel;
  return (
    <Shell ref={root} motif={temple ? "jali" : "mandala"} glow={false}>
      <div ref={stage} className="absolute inset-0" style={{ perspective: 1500, perspectiveOrigin: "50% 45%" }}>
        <div ref={light} className="absolute inset-0 grid place-items-center" style={{ opacity: 0.55, background: "radial-gradient(55% 45% at 50% 48%, #fff3c4 0%, #ffcf6e 35%, color-mix(in srgb, var(--accent) 60%, var(--deep)) 70%, var(--deep) 100%)" }}>
          <div ref={msg} className="text-center px-6" style={{ opacity: 0, transform: "scale(.85)" }}>
            <div className="text-[11px] uppercase tracking-[0.4em] text-deep/80" style={{ fontFamily: "var(--font-display)" }}>{tx(cfg.event.kicker)}</div>
            <Names names={names} className="!text-deep text-[clamp(2.2rem,10vw,4.4rem)] mt-2" style={{ background: "none", WebkitTextFillColor: "var(--deep)", animation: "none" }} />
            <div className="mt-2 text-deep/80 tracking-widest text-sm">{dateText}</div>
          </div>
        </div>
        <div ref={l} className="absolute left-0 top-0 h-full w-1/2" style={{ transformOrigin: "0% 50%", transformStyle: "preserve-3d" }}><Panel side="l" /></div>
        <div ref={r} className="absolute right-0 top-0 h-full w-1/2" style={{ transformOrigin: "100% 50%", transformStyle: "preserve-3d" }}><Panel side="r" /></div>
        {temple && <Garland />}
        <button onClick={open} aria-label={t("tapToOpen")} className="absolute inset-0 z-10 cursor-pointer" style={{ background: "transparent", pointerEvents: busy ? "none" : "auto" }} />
      </div>
      <div ref={flash} className="absolute inset-0 z-30 pointer-events-none" style={{ opacity: 0, background: "radial-gradient(circle, #fff 0%, #fff4cf 60%, var(--paper) 100%)" }} />
      <TapHint label={t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
