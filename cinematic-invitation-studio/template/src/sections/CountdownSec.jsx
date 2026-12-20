import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { ScrollTrigger } from "../lib/scroll";
import { useGsap, useCue } from "../lib/hooks";
import { audio } from "../lib/audio";
import { downloadICS } from "../lib/utils";
import Backdrop from "../components/Backdrop";
import Countdown from "../components/Countdown";
import LottieIcon from "../components/LottieIcon";
import { Heading, Pill } from "./common";

export default function CountdownSec({ s }) {
  const { cfg, t, tx, dateText } = useInvite(); const root = useRef(); const [burst, setBurst] = useState(0);
  useCue(root, { music: s.music, sfx: "sparkle" });
  useGsap(root, () => { ScrollTrigger.create({ trigger: root.current, start: "top 55%", once: true, onEnter: () => { setBurst(1); setTimeout(() => setBurst(0), 3600); audio.sfx("success"); } }); }, []);
  const cal = () => downloadICS({ title: tx(cfg.event.title), start: cfg.event.dateISO, end: cfg.event.endISO, location: `${tx(cfg.venue.name)}, ${tx(cfg.venue.address)}`, description: tx(cfg.event.tagline) });
  return (
    <section id="countdown" ref={root} className="relative overflow-hidden px-4 py-24 text-center text-paper sm:py-32" style={{ background: "var(--deep)" }}>
      <Backdrop name="countdown" kind={cfg.scene} mood="night" trigger={root} lanterns={false} zoom={false} />
      <div className="absolute inset-0 bg-deep/55" />
      {burst ? <div className="pointer-events-none absolute inset-0 z-10"><LottieIcon name="confetti" className="h-full w-full" /></div> : null}
      <div className="relative z-10"><Heading kicker={t("countdown")}>{dateText}</Heading>
      <div className="mt-10"><Countdown target={cfg.event.dateISO} labels={{ days: t("days"), hours: t("hours"), minutes: t("minutes"), seconds: t("seconds") }} doneText={t("celebrating")} /></div>
      <div className="mt-10"><Pill solid onClick={cal}>{t("addCal")}</Pill></div></div>
    </section>
  );
}
