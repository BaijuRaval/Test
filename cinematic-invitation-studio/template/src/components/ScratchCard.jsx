import React, { useEffect, useRef, useState } from "react";
import { audio } from "../lib/audio";
import { gsap } from "../lib/scroll";

// Scratch-to-reveal: foil canvas over hidden content. Auto-reveals after ~45% is scratched.
export default function ScratchCard({ children, label = "Scratch to reveal", onReveal }) {
  const box = useRef(), cv = useRef(); const [done, setDone] = useState(false); const state = useRef({ down: false, last: null, t: 0 });
  useEffect(() => {
    const c = cv.current, b = box.current; const dpr = Math.min(devicePixelRatio || 1, 2); let ctx;
    const paint = () => {
      const w = b.clientWidth, h = b.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#b98a2c"); g.addColorStop(0.35, "#f6e3a1"); g.addColorStop(0.55, "#c99a36"); g.addColorStop(1, "#8f6a1b"); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 0.18; for (let i = 0; i < 260; i++) { ctx.fillStyle = Math.random() > 0.5 ? "#fff" : "#6b4a10"; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); } ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(60,35,5,.75)"; ctx.font = `600 ${Math.max(14, w / 16)}px var(--font-display), serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✦ " + label + " ✦", w / 2, h / 2);
    };
    paint(); const ro = new ResizeObserver(() => { if (!state.current.revealed) paint(); }); ro.observe(b);
    const pos = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const scratch = (e) => { if (!state.current.down || done) return; const [x, y] = pos(e); ctx.globalCompositeOperation = "destination-out"; ctx.lineWidth = Math.max(34, b.clientWidth / 9); ctx.lineCap = "round"; ctx.beginPath(); const l = state.current.last || [x, y]; ctx.moveTo(l[0], l[1]); ctx.lineTo(x, y); ctx.stroke(); state.current.last = [x, y];
      const now = performance.now(); if (now - state.current.t > 90) { audio.sfx("scratch"); state.current.t = now; } };
    const check = () => { const w = c.width, h = c.height; const d = ctx.getImageData(0, 0, w, h).data; let clear = 0, n = 0; for (let i = 3; i < d.length; i += 4 * 40) { n++; if (d[i] < 20) clear++; } if (clear / n > 0.45 && !state.current.revealed) { state.current.revealed = true; gsap.to(c, { opacity: 0, duration: 0.9, onComplete: () => setDone(true) }); audio.sfx("sparkle"); onReveal?.(); } };
    const down = (e) => { state.current.down = true; state.current.last = null; c.setPointerCapture?.(e.pointerId); scratch(e); };
    const up = () => { state.current.down = false; state.current.last = null; check(); };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", scratch); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return () => { ro.disconnect(); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", scratch); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); };
  }, [label]);
  return (
    <div ref={box} className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-accent/60 bg-paper text-ink shadow-2xl" style={{ minHeight: 190 }}>
      <div className="grid h-full min-h-[190px] place-items-center p-6 text-center text-lg sm:text-xl">{children}</div>
      {!done && <canvas ref={cv} className="absolute inset-0 h-full w-full touch-none cursor-crosshair" aria-label={label} role="img" />}
    </div>
  );
}
