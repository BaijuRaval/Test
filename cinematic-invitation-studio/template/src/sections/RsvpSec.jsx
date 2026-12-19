import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useGsap, useCue } from "../lib/hooks";
import { reveal } from "../presets/animations";
import { formatDate } from "../lib/utils";
import Rsvp from "../components/Rsvp";
import { Heading } from "./common";

export default function RsvpSec() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef(); useCue(root, { sfx: "chime" });
  useGsap(root, () => { reveal.fadeUp(".rs-form", { start: "top 88%" }); }, [lang]);
  return (
    <section id="rsvp" ref={root} className="relative overflow-hidden bg-deep px-4 py-20 text-paper sm:py-28" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--deep) 100%, #000), var(--deep))" }}>
      <Heading kicker={t("rsvpSub")}>{t("rsvp")}</Heading>
      {cfg.rsvp.deadlineISO && <p className="mt-2 text-center text-sm text-paper/60">{formatDate(cfg.rsvp.deadlineISO, lang, { day: "numeric", month: "long", year: "numeric" })}</p>}
      <div className="rs-form mt-10"><Rsvp cfg={cfg} t={(k) => t(k)} title={tx(cfg.event.title)} whatsappText={`${tx(cfg.event.title)} — RSVP`} /></div>
    </section>
  );
}
