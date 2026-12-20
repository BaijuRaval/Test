import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { gsap, scrollToId } from "../lib/scroll";
import { useGsap, useCue } from "../lib/hooks";
import { scrub, splitReveal } from "../presets/animations";
import { Motif } from "../presets/ornaments";
import Backdrop from "../components/Backdrop";

export default function Hero({ s, opened }) {
  const { cfg, lang, t, tx, hostNames, dateText } = useInvite();
  const root = useRef(), content = useRef(), motif = useRef(), tl = useRef();
  useCue(root, { music: s.music });
  useGsap(root, () => {
    gsap.set(".h-in", { autoAlpha: 0 }); gsap.set(".h-name", { visibility: "hidden" });
    scrub.parallax(motif.current, { y: 120, trigger: root.current });
    gsap.to(motif.current.firstChild, { rotate: 360, duration: 180, ease: "none", repeat: -1 });
    scrub.fadeAway(content.current, { trigger: root.current, end: "bottom 35%" });
  }, [lang]);
  useGsap(root, () => {
    if (!opened) return;
    const names = gsap.utils.toArray(".h-name"); const from = s.anim === "splitWords" ? "blur" : s.anim === "splitFlip" ? "flip" : "rotate";
    const t0 = gsap.timeline({ delay: 0.25 }); tl.current = t0;
    t0.to(".h-kick", { autoAlpha: 1, y: 0, duration: 1 }, 0)
      .add(() => names.forEach((n, i) => splitReveal(n, { type: "chars", from, stagger: 0.055, delay: i * 0.5, lang, cls: "gold-text" })), 0.3)
      .fromTo(".h-amp", { scale: 0, rotate: -90, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1, ease: "back.out(2)" }, 1.0)
      .to(".h-tag", { autoAlpha: 1, y: 0, duration: 1 }, 1.6).to(".h-date", { autoAlpha: 1, y: 0, duration: 1 }, 1.9).to(".h-cue", { autoAlpha: 1, duration: 1 }, 2.4);
  }, [opened, lang]);
  return (
    <section id="hero" ref={root} className={`relative grid min-h-[100dvh] justify-items-center overflow-hidden px-5 text-center text-paper ${cfg.photos?.heroCouple ? "items-start pt-[9dvh]" : cfg.photos?.hero ? "items-end pb-[12dvh] sm:items-start sm:pb-0 sm:pt-[8dvh]" : "items-center"}`} style={{ background: "var(--deep)" }}>
      <Backdrop name="hero" kind={cfg.scene} mood={cfg.mood || "dusk"} trigger={root} pos="50% 55%" shade={0.55} />
      <div ref={motif} className="pointer-events-none absolute left-1/2 top-[34%] w-[110vmax] max-w-none -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.07]"><Motif kind={cfg.motif} className="w-full" /></div>
      <div ref={content} className={`relative z-10 flex flex-col items-center drop-shadow-[0_4px_30px_rgba(0,0,0,.55)] ${cfg.photos?.hero || cfg.photos?.heroCouple ? "" : "mt-[-9dvh] sm:mt-[-30dvh]"}`}>
        <div className="pointer-events-none absolute -inset-x-16 -inset-y-10 -z-10 rounded-[50%]" style={{ background: "radial-gradient(closest-side, rgba(0,0,0,.5), rgba(0,0,0,.25) 60%, transparent)" }} />
        <div className="h-in h-kick mb-4 translate-y-4 text-[11px] uppercase tracking-[0.45em] text-accent sm:text-sm" style={{ fontFamily: "var(--font-display)" }}>{tx(cfg.event.kicker)}</div>
        <h1 className="flex flex-col items-center gap-0 leading-[1.05]" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>
          {hostNames.map((n, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="h-in h-amp my-1 text-[clamp(1.6rem,6vw,3rem)] text-accent" style={{ fontFamily: "var(--font-display)" }}>{cfg.event.joiner || "&"}</span>}
              <span className="h-name block overflow-hidden py-2 text-[clamp(2.8rem,14vw,6rem)]">{n}</span>
            </React.Fragment>
          ))}
        </h1>
        <p className="h-in h-tag mt-4 max-w-md translate-y-4 text-base italic text-paper/85 sm:text-xl">{tx(cfg.event.tagline)}</p>
        <div className="h-in h-date mt-5 translate-y-4 border-y border-accent/60 bg-deep/50 px-6 py-2 backdrop-blur-[2px] text-xs uppercase tracking-[0.3em] text-accent sm:text-sm" style={{ fontFamily: "var(--font-display)" }}>{dateText} · {tx(cfg.venue.name)}</div>
      </div>
      <button onClick={() => scrollToId("story")} className="h-in h-cue focus-ring absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-paper/70" aria-label={t("scroll")}>
        {t("scroll")}<span className="mx-auto mt-2 block h-9 w-px bg-gradient-to-b from-accent to-transparent" style={{ animation: "floaty 1.6s ease-in-out infinite" }} />
      </button>
    </section>
  );
}
