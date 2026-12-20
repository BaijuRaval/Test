import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { gsap, SplitText } from "../lib/scroll";
import { useGsap, useCue } from "../lib/hooks";
import { Motif } from "../presets/ornaments";
import Backdrop from "../components/Backdrop";
import MaskImage from "../components/MaskImage";

// Pinned cinematic scene: words of the story light up while the photo grows out of its mask and the motif turns.
export default function Story({ s }) {
  const { cfg, lang, t, tx } = useInvite(); const root = useRef(), txt = useRef(), img = useRef(), mt = useRef();
  useCue(root, { sfx: "chime" });
  useGsap(root, () => {
    const sp = new SplitText(txt.current, { type: "words" }); gsap.set(sp.words, { opacity: 0.12 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=170%", pin: true, scrub: 0.7, anticipatePin: 1 } });
    tl.from(".st-head", { y: 40, opacity: 0, duration: 0.15 }, 0)
      .fromTo(img.current, { clipPath: "inset(30% 24% 30% 24%)", scale: 0.9 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.45, ease: "none" }, 0)
      .to(sp.words, { opacity: 1, stagger: 0.05, duration: 0.25, ease: "none" }, 0.12)
      .to(mt.current, { rotate: 160, scale: 1.2, duration: 1, ease: "none" }, 0);
  }, [lang]);
  return (
    <section id="story" ref={root} className="relative flex min-h-[100dvh] items-center overflow-hidden bg-deep text-paper">
      <Backdrop name="story" kind={cfg.scene} mood="dawn" trigger={root} lanterns={false} zoom={false} parallax={false} />
      <div className="absolute inset-0 bg-deep/70" />
      <div ref={mt} className="pointer-events-none absolute -right-[20%] top-1/2 w-[90vmin] -translate-y-1/2 text-accent opacity-[0.10]"><Motif kind={cfg.motif} className="w-full" /></div>
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-6 py-10 md:grid-cols-2 md:gap-14">
        <div ref={img} className="mx-auto w-[58%] max-w-[22rem] md:order-2 md:w-full"><MaskImage src={cfg.story.image} alt="" shape={cfg.maskShape} reveal="enter" ratio="3/4" /></div>
        <div className="text-center md:text-left">
          <div className="st-head"><div className="mb-2 text-[11px] uppercase tracking-[0.4em] text-accent" style={{ fontFamily: "var(--font-display)" }}>{t("story")}</div>
            <h2 className="mb-4 text-[clamp(2rem,7vw,3.4rem)] leading-tight gold-text" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{tx(cfg.story.heading)}</h2></div>
          <p ref={txt} className="text-[clamp(1.05rem,3.7vw,1.6rem)] leading-relaxed">{tx(cfg.story.text)}</p>
        </div>
      </div>
    </section>
  );
}
