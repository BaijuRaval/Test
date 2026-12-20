import React, { useEffect, useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import Scene from "./Scene";

// Full-bleed background for a section. Uses your real photo (and optional looping video) when
// cfg.photos[name] is set, otherwise the illustrated Scene. Photos get a slow Ken Burns zoom + scroll parallax.
// cfg.photos = { hero: "./img/hero.webp", heroDesktop: "./img/hero-wide.webp", heroVideo: "./video/hero.mp4", heroVideoDesktop: "./video/hero-wide.mp4", countdown: "...", footer: "...", story: "..." }
export default function Backdrop({ name, trigger, parallax = true, shade = 0.35, pos = "50% 40%", ...sceneProps }) {
  const { cfg } = useInvite(); const P = cfg.photos || {}; const ref = useRef(); const vid = useRef();
  const [wide, setWide] = useState(() => typeof window !== "undefined" && innerWidth / innerHeight > 1.1);
  useEffect(() => { const f = () => setWide(innerWidth / innerHeight > 1.1); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  const src = (wide && P[name + "Desktop"]) || P[name]; const video = wide ? P[name + "VideoDesktop"] : P[name + "Video"];
  useEffect(() => {
    if (!src || !ref.current) return; const el = ref.current; const host = trigger?.current || el.parentElement;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelector(".bd-media"), { scale: 1.08 }, { scale: 1.0, duration: 14, ease: "power1.out" });
      if (parallax) gsap.to(el.querySelector(".bd-par"), { y: "12%", ease: "none", scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, [src, parallax, trigger]);
  const layered = name === "hero" && P.heroBg && P.heroCouple;
  if (layered) return <Layered P={P} trigger={trigger} />;
  if (!src) return <Scene {...sceneProps} trigger={trigger} parallax={parallax} />;
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="bd-par absolute -inset-[3%]">
        <img className="bd-media absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} src={src} alt="" decoding="async" fetchpriority={name === "hero" ? "high" : "auto"} />
        {video && !reduce && <video ref={vid} key={video} className="bd-media absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000" style={{ objectPosition: pos }} poster={src} muted loop autoPlay playsInline preload="auto" onCanPlay={(e) => (e.currentTarget.style.opacity = 1)}><source src={video.replace(/\.mp4$/, ".webm")} type="video/webm" /><source src={video} type="video/mp4" /></video>}
      </div>
      <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, rgba(0,0,0,${shade + 0.15}) 0%, rgba(0,0,0,${shade * 0.3}) 35%, rgba(0,0,0,${shade * 0.5}) 65%, color-mix(in srgb, var(--deep) 92%, transparent) 100%)` }} />
    </div>
  );
}

// Hero with separate background + couple cut-out (transparent PNG/webp): the couple floats forward, the background drifts slower.
function Layered({ P, trigger }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current; const host = trigger?.current || el.parentElement;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ly-bg", { scale: 1.22 }, { scale: 1.04, duration: 14, ease: "power1.out" });
      gsap.fromTo(".ly-couple", { y: 90, opacity: 0, scale: 1.08 }, { y: 0, opacity: 1, scale: 1, duration: 2.2, ease: "power3.out", delay: 0.3 });
      gsap.to(".ly-bg-wrap", { y: "8%", ease: "none", scrollTrigger: { trigger: host, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".ly-couple-wrap", { y: "-6%", scale: 1.06, ease: "none", scrollTrigger: { trigger: host, start: "top top", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="ly-bg-wrap absolute -inset-[6%]"><img className="ly-bg h-full w-full object-cover" src={P.heroBg} alt="" fetchpriority="high" /></div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,.45), rgba(0,0,0,.05) 35%, rgba(0,0,0,.25) 100%)" }} />
      <div className="ly-couple-wrap absolute inset-x-0 bottom-0 flex justify-center"><img className="ly-couple h-[66dvh] w-auto max-w-none object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,.55)]" src={P.heroCouple} alt="" /></div>
      <div className="absolute inset-x-0 bottom-0 h-1/4" style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--deep) 95%, transparent), transparent)" }} />
    </div>
  );
}
