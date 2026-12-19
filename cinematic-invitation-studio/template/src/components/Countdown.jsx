import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { audio } from "../lib/audio";

const parts = (target) => { const d = Math.max(0, new Date(target).getTime() - Date.now()); return { done: d === 0, days: Math.floor(d / 864e5), hours: Math.floor(d / 36e5) % 24, minutes: Math.floor(d / 6e4) % 60, seconds: Math.floor(d / 1e3) % 60 }; };
function Flip({ value, label }) {
  const v = String(value).padStart(2, "0");
  return (
    <div className="text-center">
      <div className="relative grid place-items-center overflow-hidden rounded-xl border border-accent/50 bg-black/25 backdrop-blur" style={{ width: "clamp(64px,19vw,120px)", height: "clamp(80px,24vw,150px)", perspective: 600, boxShadow: "inset 0 -20px 30px rgba(0,0,0,.25)" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={v} initial={{ rotateX: -90, opacity: 0, y: -10 }} animate={{ rotateX: 0, opacity: 1, y: 0 }} exit={{ rotateX: 90, opacity: 0, y: 10 }} transition={{ duration: 0.45, ease: "easeOut" }}
            className="gold-text absolute text-[clamp(2.2rem,9vw,4.6rem)] leading-none tabular-nums" style={{ fontFamily: "var(--font-display)", transformOrigin: "50% 50%" }}>{v}</motion.span>
        </AnimatePresence>
        <span className="absolute inset-x-0 top-1/2 h-px bg-accent/30" />
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-paper/70 sm:text-xs">{label}</div>
    </div>
  );
}
export default function Countdown({ target, labels, doneText, tick = true }) {
  const [p, setP] = useState(() => parts(target));
  useEffect(() => { const i = setInterval(() => { setP(parts(target)); if (tick) audio.sfx("tick"); }, 1000); return () => clearInterval(i); }, [target, tick]);
  if (p.done) return <div className="gold-text text-center text-3xl sm:text-5xl" style={{ fontFamily: "var(--font-script)" }}>{doneText}</div>;
  return (
    <div className="flex items-start justify-center gap-2 sm:gap-5" role="timer" aria-live="off">
      <Flip value={p.days} label={labels.days} /><Flip value={p.hours} label={labels.hours} /><Flip value={p.minutes} label={labels.minutes} /><Flip value={p.seconds} label={labels.seconds} />
    </div>
  );
}
