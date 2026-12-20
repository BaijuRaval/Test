import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useCue } from "../lib/hooks";
import { formatDate, formatTime } from "../lib/utils";
import Timeline from "../components/Timeline";
import EventCards from "../components/EventCards";
import { Heading } from "./common";

export default function Events() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef(); useCue(root, { sfx: "page" });
  const items = cfg.schedule.map((e) => ({ ...e, title: tx(e.title), desc: tx(e.desc), venue: tx(e.venue) })); const cards = items.some((i) => i.image); const Comp = cards ? EventCards : Timeline;
  return (
    <section id="events" ref={root} className={`relative px-2 py-20 sm:py-28 ${cards ? "bg-deep text-paper" : "bg-paper text-ink"}`}>
      <Heading kicker={t("schedule")} light={!cards}>{t("schedule")}</Heading>
      <div className="mt-14"><Comp key={lang} items={items} fmtDay={(d) => formatDate(d, lang, { weekday: "short", day: "numeric", month: "short" })} fmtTime={(d) => formatTime(d, lang)} /></div>
    </section>
  );
}
