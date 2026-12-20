import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { Icon } from "../presets/ornaments";
import { audio } from "../lib/audio";
// One big photo card per function. Cards stack (sticky) and the one underneath shrinks + dims as the next slides over it.
export default function EventCards({ items, fmtDay, fmtTime }) {
  const root = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".ec-card");
      cards.forEach((c, i) => {
        const img = c.querySelector(".ec-img");
        gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.04, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(c.querySelectorAll(".ec-in"), { y: 36, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 70%", onEnter: () => audio.sfx("page") } });
        if (i < cards.length - 1) gsap.to(c.querySelector(".ec-body"), { scale: 0.92, opacity: 0.35, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: "top 12%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, [items.length]);
  return (
    <div ref={root} className="mx-auto max-w-md px-4 pb-10 sm:max-w-3xl">
      {items.map((it, i) => (
        <div key={i} className="ec-card sticky mb-10" style={{ top: `calc(env(safe-area-inset-top, 0px) + ${3 + i * 0.6}rem)` }}>
          <div className="ec-body relative overflow-hidden rounded-[28px] border border-accent/50 bg-deep shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]" style={{ aspectRatio: "4 / 5.2" }}>
            {it.image && <img className="ec-img absolute inset-0 h-full w-full object-cover" src={it.image} alt={it.title} loading="lazy" decoding="async" />}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--deep) 96%, transparent) 0%, color-mix(in srgb, var(--deep) 70%, transparent) 32%, transparent 62%)" }} />
            <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-accent/70 bg-deep/70 text-accent backdrop-blur"><Icon name={it.icon} className="h-5 w-5" /></div>
            <div className="absolute right-4 top-4 rounded-full border border-accent/60 bg-deep/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-accent backdrop-blur">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</div>
            <div className="absolute inset-x-0 bottom-0 p-5 text-left text-paper sm:p-8">
              <div className="ec-in text-[11px] uppercase tracking-[0.3em] text-accent">{fmtDay(it.time)} · {fmtTime(it.time)}</div>
              <h3 className="ec-in gold-text mt-1 text-4xl leading-tight sm:text-5xl" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{it.title}</h3>
              {it.desc && <p className="ec-in mt-2 text-sm text-paper/85 sm:text-base">{it.desc}</p>}
              {it.venue && <div className="ec-in mt-3 inline-flex items-center gap-2 rounded-full border border-accent/50 px-3 py-1.5 text-xs text-paper/90"><Icon name="pin" className="h-4 w-4 text-accent" />{it.venue}</div>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
