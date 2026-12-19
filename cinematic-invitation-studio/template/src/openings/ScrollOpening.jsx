import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";
import { Shell, TapHint, finish, start, Names } from "./shared";

const Roller = React.forwardRef(function Roller(_, ref) {
  return <div ref={ref} className="relative z-10 h-9 w-[110%] -mx-[5%] rounded-full" style={{ background: "linear-gradient(180deg,#f2d38a,#a97a1f 45%,#6e4a0e)", boxShadow: "0 8px 14px rgba(0,0,0,.45)" }}>
    <span className="absolute -left-1 top-1/2 -translate-y-1/2 h-12 w-5 rounded-md" style={{ background: "linear-gradient(90deg,#8a5d12,#f2d38a,#8a5d12)" }} /><span className="absolute -right-1 top-1/2 -translate-y-1/2 h-12 w-5 rounded-md" style={{ background: "linear-gradient(90deg,#8a5d12,#f2d38a,#8a5d12)" }} /></div>;
});

export default function ScrollOpening({ onTap, reveal, done }) {
  const { cfg, t, tx, names, dateText } = useInvite();
  const root = useRef(), paper = useRef(), inner = useRef(), ribbon = useRef(), wrap = useRef();
  const [busy, setBusy] = useState(false);
  const open = () => {
    if (busy) return; setBusy(true); start(onTap);
    const H = Math.min(window.innerHeight * 0.62, 540);
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.add(() => audio.sfx("paper"), 0)
      .to(ribbon.current, { scaleX: 0, opacity: 0, y: 40, rotate: 8, duration: 0.8 }, 0)
      .add(() => { audio.sfx("page"); audio.sfx("paper", 0.6); }, 0.7)
      .to(paper.current, { height: H, duration: 2.4, ease: "power2.inOut" }, 0.7)
      .fromTo(inner.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.25, duration: 0.9, ease: "power2.out" }, 1.8)
      .add(() => audio.sfx("chime"), 2.6)
      .to(wrap.current, { scale: 1.12, duration: 1.4 }, 3.4)
      .add(() => finish(root.current, { reveal, done }), 4.4);
  };
  return (
    <Shell ref={root} motif="mandala">
      <div className="absolute inset-0 grid place-items-center">
        <div ref={wrap} className="relative flex flex-col items-stretch" style={{ width: "min(80vw, 400px)", animation: busy ? "none" : "floaty 4s ease-in-out infinite" }} onClick={open}>
          <Roller />
          <div ref={paper} className="relative overflow-hidden" style={{ height: 0, margin: "0 2%", background: "linear-gradient(90deg,#e6cf9d,#fbf0d2 15%,#fbf0d2 85%,#e6cf9d)", boxShadow: "inset 0 0 40px rgba(120,80,20,.35)" }}>
            <div ref={inner} className="absolute inset-0 grid content-center justify-items-center text-center px-6 gap-3 text-ink" style={{ border: "2px double var(--accent)", margin: 10 }}>
              <Motif kind="mandala" className="w-16 text-accent2" />
              <div className="text-[11px] uppercase tracking-[0.3em] text-accent2" style={{ fontFamily: "var(--font-display)" }}>{t("youAreInvited")}</div>
              <Names names={names} className="text-[clamp(2.2rem,10vw,3.4rem)]" />
              <div className="text-sm tracking-widest text-ink/80">{dateText}</div>
            </div>
          </div>
          <Roller />
          <div ref={ribbon} className="absolute left-[-4%] top-1/2 z-20 h-8 w-[108%] -translate-y-1/2 pointer-events-none" style={{ background: "linear-gradient(180deg,#c4243f,#8c0f27)", boxShadow: "0 4px 10px rgba(0,0,0,.5)" }}>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #ff6b81, #8c0f27)" }} />
          </div>
        </div>
      </div>
      <TapHint label={t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
