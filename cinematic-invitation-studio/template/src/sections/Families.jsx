import React, { useRef } from "react";
import { useInvite } from "../lib/context";
import { useCue, useGsap } from "../lib/hooks";
import { gsap } from "../lib/scroll";
import { Heading } from "./common";
// cfg.families = { title, groom: { title, lines: [] }, bride: { title, lines: [] }, note }
export default function Families() {
  const { cfg, tx, t } = useInvite(); const root = useRef(); const F = cfg.families || {}; useCue(root, { sfx: "chime" });
  useGsap(root, () => { gsap.from(".fm-col", { y: 50, opacity: 0, stagger: 0.25, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 70%" } }); }, []);
  const Col = ({ c }) => c && (<div className="fm-col rounded-3xl border border-accent/40 bg-deep/60 p-6 text-center backdrop-blur"><div className="mb-3 text-[11px] uppercase tracking-[0.35em] text-accent">{tx(c.title)}</div>{(c.lines || []).map((l, i) => <div key={i} className="py-1 text-lg text-paper" style={{ fontFamily: "var(--font-display)" }}>{tx(l)}</div>)}</div>);
  return (
    <section id="families" ref={root} className="relative overflow-hidden bg-deep px-5 py-20 text-paper sm:py-28">
      <Heading kicker={tx(F.kicker) || "With blessings of"}>{tx(F.title) || "Our Families"}</Heading>
      <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2"><Col c={F.groom} /><Col c={F.bride} /></div>
      {F.note && <p className="mx-auto mt-8 max-w-md text-center italic text-paper/75">{tx(F.note)}</p>}
    </section>
  );
}
