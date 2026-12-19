import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";
import { Shell, TapHint, finish, start, Names } from "./shared";

const face = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
export default function CardUnfold({ onTap, reveal, done }) {
  const { cfg, t, tx, names, dateText } = useInvite();
  const root = useRef(), tilt = useRef(), L = useRef(), R = useRef(), card = useRef(), shine = useRef();
  const [busy, setBusy] = useState(false);
  const open = () => {
    if (busy) return; setBusy(true); start(onTap);
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    tl.add(() => audio.sfx("whoosh"), 0)
      .to(tilt.current, { rotateX: 6, rotateY: 0, duration: 1.4 }, 0)
      .to(card.current, { x: 0, duration: 1.2 }, 0)
      .to(L.current, { rotationY: 0, duration: 1.8 }, 0.5).to(R.current, { rotationY: 0, duration: 1.8 }, 0.9)
      .add(() => audio.sfx("paper"), 0.6).add(() => audio.sfx("chime"), 2.2)
      .fromTo(shine.current, { xPercent: -120 }, { xPercent: 220, duration: 1.4, ease: "power2.inOut" }, 2.1)
      .to(card.current, { scale: 1.7, duration: 1.6, ease: "power2.in" }, 3.1)
      .add(() => finish(root.current, { reveal, done }), 4.2);
  };
  const outer = { background: "linear-gradient(135deg, color-mix(in srgb, var(--accent2) 85%, #000), var(--deep))", border: "2px solid var(--accent)" };
  const inner = { background: "var(--paper)", color: "var(--ink)" };
  return (
    <Shell ref={root} motif={cfg.motif || "floral"}>
      <div className="absolute inset-0 grid place-items-center" style={{ perspective: 1500 }}>
        <div ref={tilt} style={{ transformStyle: "preserve-3d", transform: "rotateX(16deg) rotateY(-18deg)" }} onClick={open}>
          <div ref={card} className="relative" style={{ width: "min(46vw, 230px)", aspectRatio: "0.62", transformStyle: "preserve-3d", transform: "translateX(0)", animation: busy ? "none" : "floaty 4s ease-in-out infinite" }}>
            <div className="absolute inset-0 overflow-hidden" style={{ ...inner, outline: "1px solid color-mix(in srgb, var(--accent) 60%, transparent)", outlineOffset: -7 }}>
              <div className="h-full grid content-center justify-items-center text-center gap-2 px-2">
                <Motif kind="floral" className="w-14 text-accent2" />
                <div className="text-[8px] uppercase tracking-[0.25em] text-accent2" style={{ fontFamily: "var(--font-display)" }}>{tx(cfg.event.kicker)}</div>
                <Names names={names} className="text-[clamp(1.4rem,6vw,2rem)]" /><div className="text-[10px] tracking-widest">{dateText}</div>
              </div>
              <div ref={shine} className="absolute inset-y-0 w-1/3 pointer-events-none" style={{ background: "linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)", transform: "translateX(-120%) skewX(-12deg)" }} />
            </div>
            <div ref={L} className="absolute top-0 h-full w-full" style={{ right: "100%", transformOrigin: "100% 50%", transformStyle: "preserve-3d", transform: "rotateY(180deg)" }}>
              <div style={{ ...face, ...inner }} className="grid place-items-center"><Motif kind="mandala" className="w-4/5 text-accent/80" /></div>
              <div style={{ ...face, ...outer, transform: "rotateY(180deg)" }} className="grid place-items-center"><div className="gold-text text-3xl" style={{ fontFamily: "var(--font-display)" }}>{(cfg.opening.monogram || cfg.event.monogram || "").slice(0, 3)}</div></div>
            </div>
            <div ref={R} className="absolute top-0 h-full w-full" style={{ left: "100%", transformOrigin: "0% 50%", transformStyle: "preserve-3d", transform: "rotateY(-180deg)" }}>
              <div style={{ ...face, ...inner }} className="grid place-items-center text-center px-4 text-xs italic">{tx(cfg.event.tagline)}</div>
              <div style={{ ...face, ...outer, transform: "rotateY(180deg)" }} className="grid place-items-center"><Motif kind="geometric" className="w-4/5 text-accent/60" /></div>
            </div>
          </div>
        </div>
      </div>
      <TapHint label={t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
