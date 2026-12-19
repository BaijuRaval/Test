import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { useGsap, useCue } from "../lib/hooks";
import { scrub } from "../presets/animations";
import { mapsDir, mapsEmbed, mapsOpen, waLink } from "../lib/utils";
import { Heading, Pill } from "./common";
import { Icon } from "../presets/ornaments";

export default function Venue() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef(), map = useRef(); const q = cfg.venue.mapsQuery;
  useCue(root, { sfx: "whoosh" });
  useGsap(root, () => { scrub.irisOpen(map.current, { trigger: map.current, start: "top 95%", end: "top 35%" }); gsap.from(".v-txt > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: ".v-txt", start: "top 85%" } }); }, [lang]);
  return (
    <section id="venue" ref={root} className="relative overflow-hidden bg-deep px-5 py-20 text-paper sm:py-28">
      <Heading kicker={t("venue")}>{tx(cfg.venue.name)}</Heading>
      <div className="v-txt mx-auto mt-4 max-w-xl text-center"><p className="flex items-center justify-center gap-2 text-paper/80"><Icon name="pin" className="h-5 w-5 shrink-0 text-accent" />{tx(cfg.venue.address)}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Pill solid href={mapsOpen(q)}>{t("openMaps")}</Pill><Pill href={mapsDir(q)}>{t("directions")}</Pill>
          <Pill href={waLink(`${tx(cfg.venue.name)}\n${mapsOpen(q)}`)}>{t("shareLocation")}</Pill></div></div>
      <div ref={map} className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-accent/60 shadow-2xl" style={{ aspectRatio: "16/10", minHeight: 260, background: "linear-gradient(135deg, color-mix(in srgb, var(--deep) 70%, var(--accent)), var(--deep))" }}>
        <iframe title={tx(cfg.venue.name)} src={mapsEmbed(q)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" allowFullScreen />
      </div>
    </section>
  );
}
