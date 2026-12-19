import React, { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/scroll";

// Photo inside a shape (arch | circle | diamond | blob | rect) with an entrance reveal and an inner parallax.
const SHAPES = {
  arch: { borderRadius: "999px 999px 12px 12px / 55% 55% 12px 12px" },
  circle: { borderRadius: "50%" },
  diamond: { clipPath: "polygon(50% 0,100% 50%,50% 100%,0 50%)" },
  blob: { borderRadius: "58% 42% 55% 45% / 48% 58% 42% 52%" },
  rect: { borderRadius: "14px" },
};
export default function MaskImage({ src, alt = "", shape = "arch", reveal = "scrub", className = "", ratio = "3/4", from = "bottom" }) {
  const wrap = useRef(), inner = useRef(), img = useRef();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hide = from === "left" ? "inset(0 100% 0 0)" : from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
      if (reveal === "scrub") gsap.fromTo(inner.current, { clipPath: "inset(26% 20% 26% 20%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 92%", end: "top 35%", scrub: true } });
      else gsap.fromTo(inner.current, { clipPath: hide }, { clipPath: "inset(0 0 0 0)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: wrap.current, start: "top 85%" } });
      gsap.fromTo(img.current, { yPercent: -9, scale: 1.18 }, { yPercent: 9, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, [reveal, from]);
  return (
    <div ref={wrap} className={`relative ${className}`} style={{ aspectRatio: ratio }}>
      <div className="absolute inset-[-6px]" style={{ ...SHAPES[shape], border: "1.5px solid var(--accent)", opacity: 0.8 }} />
      <div className="absolute inset-0 overflow-hidden" style={{ ...SHAPES[shape], boxShadow: "0 25px 50px -20px rgba(0,0,0,.5)" }}>
        <div ref={inner} className="h-full w-full"><img ref={img} src={src} alt={alt} loading="lazy" decoding="async" className="h-[118%] w-full object-cover" /></div>
      </div>
    </div>
  );
}
