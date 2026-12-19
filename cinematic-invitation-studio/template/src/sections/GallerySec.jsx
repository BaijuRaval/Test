import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useCue } from "../lib/hooks";
import Gallery from "../components/Gallery";
import { Heading } from "./common";

export default function GallerySec({ s }) {
  const { cfg, t } = useInvite(); const root = useRef(); useCue(root, { sfx: "page" });
  return (
    <section id="gallery" ref={root} className="relative bg-deep text-paper" style={{ background: "linear-gradient(180deg, var(--deep), color-mix(in srgb, var(--deep) 75%, var(--accent2)))" }}>
      <Gallery items={cfg.gallery} mode={s.anim === "none" ? "none" : "horizontalPin"} labels={{ close: t("close"), prev: t("prev"), next: t("next") }} heading={<Heading kicker={t("gallery")} className="!px-0"><span className="drop-shadow">{t("gallery")}</span></Heading>} />
    </section>
  );
}
