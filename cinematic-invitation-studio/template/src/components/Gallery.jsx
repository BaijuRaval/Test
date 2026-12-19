import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";

// Pinned horizontal gallery (scroll-driven) + swipeable lightbox.
export default function Gallery({ items, mode = "horizontalPin", labels, heading }) {
  const sec = useRef(), track = useRef(); const [open, setOpen] = useState(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (mode !== "horizontalPin") return;
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth + 48);
      gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec.current, pin: true, scrub: 0.8, start: "top top", end: () => "+=" + (dist() + window.innerHeight * 0.4), invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.utils.toArray(".g-img", track.current).forEach((img) => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: gsap.getTweensOf(track.current)[0], start: "left right", end: "right left", scrub: true } }));
    }, sec);
    return () => ctx.revert();
  }, [mode, items.length]);
  const go = useCallback((d) => { setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)); audio.sfx("page"); }, [items.length]);
  useEffect(() => { if (open === null) return; const k = (e) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [open, go]);
  return (
    <>
      <div ref={sec} className="relative flex h-[100dvh] items-center overflow-hidden">
        {heading && <div className="pointer-events-none absolute inset-x-0 top-[7dvh] z-10 px-6 text-center">{heading}</div>}
        <div ref={track} className="flex items-center gap-5 px-6 sm:gap-8 sm:px-12" style={{ willChange: "transform" }}>
          {items.map((it, i) => (
            <button key={i} onClick={() => { setOpen(i); audio.sfx("pop"); }} className="focus-ring relative shrink-0 overflow-hidden rounded-2xl border border-accent/60 shadow-2xl" style={{ width: "clamp(220px,62vw,420px)", height: i % 2 ? "58dvh" : "66dvh", marginTop: i % 2 ? "6dvh" : 0 }} aria-label={it.alt}>
              <img className="g-img h-full w-[125%] max-w-none object-cover" src={it.src} alt={it.alt} loading="lazy" decoding="async" draggable="false" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-sm tracking-widest text-white/90">{String(i + 1).padStart(2, "0")} — {it.alt}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/90 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true">
            <motion.img key={open} src={items[open].src} alt={items[open].alt} className="max-h-[82dvh] max-w-[92vw] rounded-xl object-contain shadow-2xl" initial={{ scale: 0.85, opacity: 0, x: 40 }} animate={{ scale: 1, opacity: 1, x: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5} onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1); }} onClick={(e) => e.stopPropagation()} />
            <button className="focus-ring absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm text-white" onClick={() => setOpen(null)}>{labels.close}</button>
            <button className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-white" aria-label={labels.prev} onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
            <button className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-white" aria-label={labels.next} onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
            <div className="absolute bottom-5 text-sm tracking-widest text-white/70">{open + 1} / {items.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
