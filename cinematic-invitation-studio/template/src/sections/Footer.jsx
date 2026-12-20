import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { useGsap } from "../lib/hooks";
import { reveal } from "../presets/animations";
import { audio } from "../lib/audio";
import { downloadICS, waLink } from "../lib/utils";
import Backdrop from "../components/Backdrop";
import { Pill } from "./common";

export default function Footer() {
  const { cfg, t, tx, names } = useInvite(); const root = useRef(); const [copied, setCopied] = useState(false);
  useGsap(root, () => { reveal.fadeUp(".ft-in", { start: "top 90%" }); }, []);
  const url = typeof location !== "undefined" ? location.href.split("#")[0] : ""; const text = `${tx(cfg.share.text)}\n${url}`;
  const copy = async () => { try { await navigator.clipboard.writeText(url); } catch { /* ignore */ } setCopied(true); audio.sfx("pop"); setTimeout(() => setCopied(false), 2000); };
  const cal = () => downloadICS({ title: tx(cfg.event.title), start: cfg.event.dateISO, end: cfg.event.endISO, location: tx(cfg.venue.address) });
  return (
    <footer id="footer" ref={root} className="relative overflow-hidden bg-deep px-5 pb-28 pt-28 text-center text-paper">
      <Backdrop name="footer" kind={cfg.scene} mood="dawn" trigger={root} zoom={false} />
      <div className="absolute inset-0 bg-deep/45" />
      <div className="ft-in relative z-10">
        <p className="text-sm uppercase tracking-[0.4em] text-accent" style={{ fontFamily: "var(--font-display)" }}>{t("withLove")}</p>
        <div className="mt-2 text-[clamp(2.6rem,11vw,5rem)] leading-tight gold-text" style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{names}</div>
        {cfg.event.hashtag && <p className="mt-1 tracking-widest text-paper/80">{cfg.event.hashtag}</p>}
        <div className="mx-auto my-8 h-px w-40 bg-accent" />
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-paper/70">{t("share")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Pill solid href={waLink(text)}>{t("whatsapp")}</Pill>
          <Pill onClick={copy}>{copied ? t("copied") : t("copyLink")}</Pill>
          <Pill onClick={cal}>{t("addCal")}</Pill>
          {typeof navigator !== "undefined" && navigator.share && <Pill onClick={() => navigator.share({ title: tx(cfg.event.title), text: tx(cfg.share.text), url }).catch(() => {})}>{t("shareNative")}</Pill>}
        </div>
      </div>
    </footer>
  );
}
