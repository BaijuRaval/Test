import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { scrub } from "../presets/animations";
import { Icon } from "../presets/ornaments";
import { audio } from "../lib/audio";

// Animated event timeline: a golden line draws while you scroll, cards enter alternately, icons pop, a tick sounds.
export default function Timeline({ items, fmtDay, fmtTime }) {
  const root = useRef(), path = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      scrub.drawPath(path.current, { trigger: root.current, start: "top 60%", end: "bottom 70%" });
      gsap.utils.toArray(".tl-item").forEach((el, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.from(el.querySelector(".tl-card"), { x: dir * 90, opacity: 0, rotate: dir * 2, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%", onEnter: () => audio.sfx("pop") } });
        gsap.from(el.querySelector(".tl-dot"), { scale: 0, duration: 0.6, ease: "back.out(2.5)", scrollTrigger: { trigger: el, start: "top 82%" } });
      });
    }, root);
    return () => ctx.revert();
  }, [items.length]);
  return (
    <div ref={root} className="relative mx-auto max-w-3xl px-4">
      <svg className="absolute left-[2.1rem] top-0 h-full w-6 -translate-x-1/2 text-accent sm:left-1/2" preserveAspectRatio="none" viewBox="0 0 10 100" aria-hidden="true"><line x1="5" y1="0" x2="5" y2="100" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /><path ref={path} d="M5 0 V100" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg>
      <ol className="relative space-y-14">
        {items.map((it, i) => (
          <li key={i} className="tl-item relative flex items-center">
            <div className="tl-dot absolute left-[2.1rem] z-10 grid h-12 w-12 -translate-x-1/2 sm:left-1/2 place-items-center rounded-full border-2 border-accent bg-deep text-accent"><Icon name={it.icon} className="h-6 w-6" /></div>
            <div className={`tl-card ml-[4.6rem] w-[calc(100%-4.6rem)] rounded-2xl border border-accent/40 bg-paper/95 p-4 text-ink shadow-xl sm:ml-0 sm:w-[calc(50%-40px)] sm:p-5 ${i % 2 ? "sm:mr-auto" : "sm:ml-auto"}`}>
              <div className="text-[10px] uppercase tracking-[0.25em] text-accent2 sm:text-xs">{fmtDay(it.time)} · {fmtTime(it.time)}</div>
              <h3 className="mt-1 text-lg leading-tight sm:text-2xl" style={{ fontFamily: "var(--font-display)" }}>{it.title}</h3>
              <p className="mt-1 text-sm text-ink/75 sm:text-base">{it.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
