import React, { useEffect, useState } from "react";
import { audio } from "../lib/audio";

export default function AudioControl({ label }) {
  const [s, setS] = useState({ muted: audio.muted, vol: audio.vol, playing: audio.playing }); const [open, setOpen] = useState(false);
  useEffect(() => audio.sub(setS), []);
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 safe-b" onMouseLeave={() => setOpen(false)}>
      {open && <input type="range" min="0" max="1" step="0.05" value={s.vol} onChange={(e) => audio.setVolume(+e.target.value)} aria-label={label} className="w-24 accent-[var(--accent)]" />}
      <button onClick={() => audio.toggle()} onMouseEnter={() => setOpen(true)} onFocus={() => setOpen(true)} aria-label={label} aria-pressed={!s.muted} className="focus-ring grid h-12 w-12 place-items-center rounded-full border border-accent/60 bg-deep/80 text-accent shadow-xl backdrop-blur">
        <span className={`eq flex h-5 items-end gap-[3px] ${s.muted ? "off" : ""}`}><span /><span /><span /><span /></span>
      </button>
    </div>
  );
}
