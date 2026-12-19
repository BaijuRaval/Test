import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";
import { Shell, TapHint, finish, start, Names } from "./shared";

const face = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
export default function Book({ onTap, reveal, done }) {
  const { cfg, t, tx, names, dateText } = useInvite();
  const root = useRef(), book = useRef(), cover = useRef(), leaf = useRef(), tilt = useRef();
  const [busy, setBusy] = useState(false);
  const open = () => {
    if (busy) return; setBusy(true); start(onTap);
    const w = book.current.offsetWidth;
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    tl.add(() => audio.sfx("page"), 0)
      .to(tilt.current, { rotateX: 0, rotateY: 0, duration: 1.2 }, 0)
      .to(cover.current, { rotationY: -172, duration: 1.8 }, 0.2)
      .to(book.current, { x: w / 2, duration: 1.8 }, 0.2)
      .add(() => audio.sfx("page"), 2.2)
      .to(leaf.current, { rotationY: -168, duration: 1.4 }, 2.3)
      .add(() => audio.sfx("chime"), 3)
      .to(book.current, { scale: 1.9, x: w / 2 + w * 0.5, duration: 1.8, ease: "power2.in" }, 3.4)
      .add(() => finish(root.current, { reveal, done }), 4.6);
  };
  const paper = { background: "linear-gradient(90deg,#f3e6c8,#fbf3de 12%,#fbf3de)", color: "var(--ink)" };
  return (
    <Shell ref={root} motif="geometric">
      <div className="absolute inset-0 grid place-items-center" style={{ perspective: 1600 }}>
        <div ref={tilt} style={{ transformStyle: "preserve-3d", transform: "rotateX(14deg) rotateY(-16deg)", animation: busy ? "none" : "floaty 4s ease-in-out infinite" }} onClick={open}>
          <div ref={book} className="relative" style={{ width: "min(66vw, 320px)", aspectRatio: "0.72", transformStyle: "preserve-3d" }}>
            <div className="absolute inset-0 rounded-r-md" style={{ background: "#3a0b17", boxShadow: "0 30px 60px rgba(0,0,0,.6)", transform: "translateZ(-6px)" }} />
            <div className="absolute inset-[3px] rounded-r-sm" style={{ ...paper, transform: "translateZ(-2px)" }}>
              <div className="h-full grid content-center justify-items-center text-center gap-3 px-4" style={{ border: "1px solid var(--accent)", margin: 10 }}>
                <div className="text-[10px] uppercase tracking-[0.3em] text-accent2" style={{ fontFamily: "var(--font-display)" }}>{t("saveTheDate")}</div>
                <Names names={names} className="text-[clamp(1.8rem,8vw,2.6rem)]" />
                <div className="text-xs tracking-widest">{dateText}</div>
              </div>
            </div>
            <div ref={leaf} className="absolute inset-[3px] rounded-r-sm" style={{ transformOrigin: "0% 50%", transformStyle: "preserve-3d", transform: "translateZ(1px)" }}>
              <div style={{ ...face, ...paper }} className="rounded-r-sm grid place-items-center"><Motif kind="floral" className="w-24 text-accent" /></div>
              <div style={{ ...face, ...paper, transform: "rotateY(180deg)" }} className="rounded-l-sm grid place-items-center p-5 text-center text-sm italic">{tx(cfg.event.tagline)}</div>
            </div>
            <div ref={cover} className="absolute inset-0" style={{ transformOrigin: "0% 50%", transformStyle: "preserve-3d", transform: "translateZ(4px)" }}>
              <div style={{ ...face, background: "linear-gradient(135deg,#6b1328,#3d0a17)", border: "3px solid var(--accent)", boxShadow: "inset 0 0 30px rgba(0,0,0,.5)" }} className="rounded-r-md grid place-items-center">
                <Motif kind="geometric" className="absolute inset-3 text-accent/35" />
                <div className="relative text-center"><div className="gold-text text-[clamp(2rem,9vw,3rem)]" style={{ fontFamily: "var(--font-display)" }}>{cfg.opening.monogram || cfg.event.monogram}</div>
                  <div className="text-[10px] tracking-[0.4em] uppercase text-accent mt-2">{t("youAreInvited")}</div></div>
              </div>
              <div style={{ ...face, ...paper, transform: "rotateY(180deg)" }} className="rounded-l-md grid place-items-center"><Motif kind="mandala" className="w-4/5 text-accent2/70" /></div>
            </div>
          </div>
        </div>
      </div>
      <TapHint label={t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
