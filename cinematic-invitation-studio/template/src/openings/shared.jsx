import React, { forwardRef } from "react";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";

export const Shell = forwardRef(function Shell({ children, motif = "mandala", glow = true }, ref) {
  return (
    <div ref={ref} className="fixed inset-0 z-[100] overflow-hidden no-select" style={{ background: "radial-gradient(120% 90% at 50% 40%, color-mix(in srgb, var(--deep) 70%, var(--accent2)) 0%, var(--deep) 70%)", height: "100dvh" }}>
      <Motif kind={motif} className="absolute left-1/2 top-1/2 w-[160vmax] -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.07]" style={{ animation: "spin 240s linear infinite" }} />
      {glow && <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(60% 40% at 50% 50%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%)" }} />}
      <style>{"@keyframes spin{to{transform:translate(-50%,-50%) rotate(360deg)}}"}</style>
      {children}
    </div>
  );
});

export function TapHint({ label, onClick, hidden }) {
  return (
    <button onClick={onClick} aria-label={label} className="focus-ring absolute left-1/2 -translate-x-1/2 bottom-[9vh] safe-b z-20 rounded-full border border-accent/70 bg-black/20 px-7 py-3 text-sm uppercase tracking-[0.35em] text-accent backdrop-blur pulse-ring"
      style={{ fontFamily: "var(--font-display), var(--font-body)", opacity: hidden ? 0 : 1, pointerEvents: hidden ? "none" : "auto", transition: "opacity .4s" }}>{label}</button>
  );
}

// Fade the overlay away; call reveal() as it starts so the site animates in underneath.
export function finish(root, { reveal, done, scale = 1.06 }) {
  const tl = gsap.timeline({ onComplete: done });
  tl.add(() => reveal?.(), 0.1).to(root, { opacity: 0, scale, duration: 1, ease: "power2.inOut", transformOrigin: "50% 50%" }, 0);
  return tl;
}
export const start = (onTap) => { audio.unlock(); onTap?.(); };
export const Names = ({ names, className = "", style }) => <div className={`font-script gold-text leading-tight ${className}`} style={{ fontFamily: "var(--font-script)", ...style }}>{names}</div>;
