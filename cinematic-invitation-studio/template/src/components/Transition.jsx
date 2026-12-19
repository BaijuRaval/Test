import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { scrub } from "../presets/animations";
import { audio } from "../lib/audio";

// Cinematic transitions between sections: wave (rising SVG tide) | line (drawing gold rule + diamond) | iris (circle wipe)
export default function Transition({ preset = "wave", from = "var(--deep)", to = "var(--paper)" }) {
  const root = useRef(), wave = useRef(), line = useRef(), dia = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (preset === "wave") gsap.fromTo(wave.current, { yPercent: 70 }, { yPercent: -5, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom 40%", scrub: true, onEnter: () => audio.sfx("whoosh") } });
      if (preset === "line") { scrub.drawPath(line.current, { trigger: root.current, start: "top 80%", end: "bottom 60%" }); gsap.from(dia.current, { scale: 0, rotate: 180, duration: 0.9, ease: "back.out(2)", scrollTrigger: { trigger: root.current, start: "top 60%" } }); }
      if (preset === "iris") gsap.fromTo(wave.current, { clipPath: "circle(0% at 50% 100%)" }, { clipPath: "circle(120% at 50% 100%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom 30%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [preset]);
  if (preset === "line") return (
    <div ref={root} className="relative grid h-40 place-items-center overflow-hidden" style={{ background: "var(--deep)" }}>
      <svg viewBox="0 0 600 20" className="w-[88%] max-w-3xl text-accent" aria-hidden="true"><path ref={line} d="M0 10 H270 M330 10 H600" stroke="currentColor" strokeWidth="1.5" fill="none" /><g ref={dia} style={{ transformOrigin: "300px 10px" }}><path d="M300 1 L309 10 L300 19 L291 10Z" fill="currentColor" /></g></svg>
    </div>
  );
  return (
    <div ref={root} className="relative h-28 overflow-hidden sm:h-40" style={{ background: "var(--deep)" }}>
      <div ref={wave} className="absolute inset-x-0 bottom-0 h-full" style={preset === "iris" ? { background: "var(--paper)" } : undefined}>
        {preset === "wave" && <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true"><path d="M0 70 C150 20 300 120 450 70 S750 20 900 70 1050 120 1200 70 V160 H0Z" fill="var(--paper)" /><path d="M0 85 C150 45 300 130 450 85 S750 45 900 85 1050 130 1200 85" fill="none" stroke="var(--accent)" strokeWidth="2" opacity=".7" /></svg>}
      </div>
    </div>
  );
}
