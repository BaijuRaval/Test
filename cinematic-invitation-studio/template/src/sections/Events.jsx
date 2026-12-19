import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useCue } from "../lib/hooks";
import { formatDate, formatTime } from "../lib/utils";
import Timeline from "../components/Timeline";
import { Heading } from "./common";

export default function Events() {
  const { cfg, t, tx, lang } = useInvite(); const root = useRef(); useCue(root, { sfx: "page" });
  const items = cfg.schedule.map((e) => ({ ...e, title: tx(e.title), desc: tx(e.desc) }));
  return (
    <section id="events" ref={root} className="relative bg-paper px-2 py-20 text-ink sm:py-28">
      <Heading kicker={t("schedule")} light>{t("schedule")}</Heading>
      <div className="mt-14"><Timeline key={lang} items={items} fmtDay={(d) => formatDate(d, lang, { weekday: "short", day: "numeric", month: "short" })} fmtTime={(d) => formatTime(d, lang)} /></div>
    </section>
  );
}
