import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useGsap } from "../lib/hooks";
import { reveal } from "../presets/animations";
import ScratchCard from "../components/ScratchCard";
import { Heading } from "./common";

export default function Scratch() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef();
  useGsap(root, () => { reveal.zoomIn(".sc-card", { start: "top 85%" }); }, [lang]);
  return (
    <section id="scratch" ref={root} className="relative bg-paper px-5 py-20 text-ink sm:py-28">
      <Heading kicker={t("scratch")} light>{tx(cfg.scratch.prompt)}</Heading>
      <div className="sc-card mt-10"><ScratchCard key={lang} label={t("scratch")}><p style={{ fontFamily: "var(--font-script), var(--font-display)" }} className="text-[clamp(1.6rem,6vw,2.4rem)] text-accent2">{tx(cfg.scratch.reveal)}</p></ScratchCard></div>
    </section>
  );
}
