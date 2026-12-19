import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { useGsap, useCue } from "../lib/hooks";
import MaskImage from "../components/MaskImage";
import { Heading } from "./common";

export default function Hosts() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef(); const hosts = cfg.event.hosts;
  useCue(root, { sfx: "paper" });
  useGsap(root, () => { gsap.utils.toArray(".host-txt").forEach((el, i) => gsap.from(el, { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })); }, [lang]);
  return (
    <section id="hosts" ref={root} className="relative overflow-hidden bg-deep px-6 py-20 text-paper sm:py-28">
      <Heading kicker={t("hosts")}>{tx(cfg.event.title)}</Heading>
      <div className={`mx-auto mt-12 grid max-w-5xl items-start gap-12 ${hosts.length > 1 ? "sm:grid-cols-2" : "place-items-center"}`}>
        {hosts.map((h, i) => (
          <div key={i} className="mx-auto w-[72%] max-w-sm text-center sm:w-full">
            <MaskImage src={h.photo} alt={tx(h.name)} shape={cfg.maskShape} reveal="enter" from={i % 2 ? "right" : "left"} ratio="3/4" />
            <div className="host-txt mt-6"><div className="text-[11px] uppercase tracking-[0.35em] text-accent" style={{ fontFamily: "var(--font-display)" }}>{tx(h.role)}</div>
              <div className="gold-text mt-1 text-5xl" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{tx(h.name)}</div>
              <p className="mt-2 text-paper/75">{tx(h.parents)}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
