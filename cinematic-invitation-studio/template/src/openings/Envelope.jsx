import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Shell, TapHint, finish, start, Names } from "./shared";

function Seal({ text, half }) {
  const clip = half === "l" ? "polygon(0 0,54% 0,46% 22%,53% 48%,45% 74%,52% 100%,0 100%)" : half === "r" ? "polygon(54% 0,100% 0,100% 100%,52% 100%,45% 74%,53% 48%,46% 22%)" : undefined;
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ clipPath: clip, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.45))" }}>
      <defs><radialGradient id={"wx" + half} cx="35%" cy="30%"><stop offset="0" stopColor="#e0475f" /><stop offset=".6" stopColor="#a3122c" /><stop offset="1" stopColor="#6d0a1c" /></radialGradient></defs>
      <path d="M50 4c8 0 10 6 17 8s14 2 17 10-3 13-1 20 8 12 3 19-12 6-17 12-5 12-19 12-14-7-19-12-12-5-17-12 1-12 3-19-4-12-1-20 10-8 17-10 11-8 17-8z" fill={`url(#wx${half})`} />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#f4a3b0" strokeOpacity=".45" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="24" fill="#8f0f27" fillOpacity=".55" />
      <text x="50" y="58" textAnchor="middle" fontSize="22" fill="#ffd9df" fillOpacity=".92" style={{ fontFamily: "var(--font-script), serif" }}>{text}</text>
    </svg>
  );
}

export default function Envelope({ onTap, reveal, done }) {
  const { cfg, t, tx, names, dateText } = useInvite();
  const root = useRef(), env = useRef(), card = useRef(), flap = useRef(), sl = useRef(), sr = useRef(), body = useRef();
  const [busy, setBusy] = useState(false);
  const open = () => {
    if (busy) return; setBusy(true); start(onTap);
    gsap.killTweensOf(env.current);
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.add(() => audio.sfx("seal"), 0)
      .to(sl.current, { x: -34, y: 40, rotate: -24, opacity: 0, duration: 0.7 }, 0)
      .to(sr.current, { x: 34, y: 46, rotate: 24, opacity: 0, duration: 0.7 }, 0)
      .add(() => audio.sfx("paper"), 0.35)
      .to(flap.current, { rotationX: 180, duration: 1, ease: "power2.inOut" }, 0.35)
      .set(flap.current, { zIndex: 1 }, 0.85)
      .to(card.current, { yPercent: -64, duration: 1.1 }, 1.1)
      .add(() => audio.sfx("chime"), 1.6)
      .to(body.current, { opacity: 0, y: 70, duration: 0.9 }, 2.3)
      .to(card.current, { yPercent: -50, y: 0, scale: 2.1, duration: 1.2, ease: "power3.inOut", top: "50%" }, 2.3)
      .add(() => finish(root.current, { reveal, done }), 3.2);
  };
  return (
    <Shell ref={root} motif="floral">
      <div className="absolute inset-0 grid place-items-center">
        <div ref={env} className="relative" style={{ width: "min(84vw, 420px)", aspectRatio: "1.42", perspective: 1400, animation: "floaty 4s ease-in-out infinite" }} onClick={open}>
          <div ref={body} className="absolute inset-0">
            <div className="absolute inset-0 rounded-md" style={{ background: "linear-gradient(160deg, #a02a3f, #7a1428)", boxShadow: "0 30px 60px rgba(0,0,0,.55)" }} />
          </div>
          <div ref={card} className="absolute left-[7%] right-[7%] top-[9%] bottom-[9%] z-[2] rounded-sm bg-paper text-center text-ink shadow-lg grid place-content-center px-3" style={{ boxShadow: "0 2px 14px rgba(0,0,0,.3)", outline: "1px solid color-mix(in srgb, var(--accent) 60%, transparent)", outlineOffset: "-6px" }}>
            <div className="text-[10px] uppercase tracking-[0.3em] text-accent2" style={{ fontFamily: "var(--font-display)" }}>{tx(cfg.event.kicker)}</div>
            <Names names={names} className="text-[clamp(1.6rem,7vw,2.6rem)] mt-1" />
            <div className="text-[11px] tracking-widest mt-1 text-ink/70">{dateText}</div>
          </div>
          <div className="absolute inset-0 z-[3] pointer-events-none">
            <div className="absolute inset-0 rounded-md" style={{ clipPath: "polygon(0 0,52% 58%,0 100%)", background: "linear-gradient(90deg,#8d1b31,#a52b42)" }} />
            <div className="absolute inset-0 rounded-md" style={{ clipPath: "polygon(100% 0,48% 58%,100% 100%)", background: "linear-gradient(270deg,#8d1b31,#a52b42)" }} />
            <div className="absolute inset-0 rounded-md" style={{ clipPath: "polygon(0 100%,50% 50%,100% 100%)", background: "linear-gradient(0deg,#7a1428,#9a2439)" }} />
          </div>
          <div ref={flap} className="absolute left-0 top-0 z-[4] w-full h-[58%]" style={{ transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}>
            <div className="absolute inset-0" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", background: "linear-gradient(180deg,#b3354b,#8d1b31)", backfaceVisibility: "hidden" }} />
            <div className="absolute inset-0" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", background: "linear-gradient(0deg,#e9d7ba,#f7ecd6)", transform: "rotateY(180deg)", backfaceVisibility: "hidden" }} />
          </div>
          <div className="absolute left-1/2 top-[58%] z-[5] -translate-x-1/2 -translate-y-1/2" style={{ width: "22%", aspectRatio: "1" }}>
            <div ref={sl} className="absolute inset-0"><Seal text={cfg.opening.monogram || cfg.event.monogram} half="l" /></div>
            <div ref={sr} className="absolute inset-0"><Seal text={cfg.opening.monogram || cfg.event.monogram} half="r" /></div>
          </div>
        </div>
      </div>
      <TapHint label={t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
