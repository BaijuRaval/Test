import React, { useEffect, useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { gsap } from "../lib/scroll";
import { audio } from "../lib/audio";
import { Motif } from "../presets/ornaments";
import LottieIcon from "../components/LottieIcon";
import { Shell, TapHint, finish, start, Names } from "./shared";

// Interactive Rive opening. Put your .riv file at cfg.opening.rive.src. A state-machine trigger input (default "open") is fired on tap.
// If the .riv file is missing or fails, a built-in Lottie + GSAP fallback plays instead, so the invitation never breaks.
export default function RiveIntro({ onTap, reveal, done }) {
  const { cfg, t, names, dateText } = useInvite();
  const cfgR = cfg.opening.rive || {};
  const root = useRef(), canvas = useRef(), fb = useRef(), riveRef = useRef(), trig = useRef(null);
  const [mode, setMode] = useState("loading"); // loading | rive | fallback
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const head = await fetch(cfgR.src, { method: "HEAD" }); const ct = head.headers.get("content-type") || "";
        if (!head.ok || ct.includes("text/html")) throw new Error("no riv");
        const { Rive } = await import("@rive-app/canvas");
        const r = new Rive({ src: cfgR.src, canvas: canvas.current, autoplay: true, stateMachines: cfgR.stateMachine, onLoad: () => { if (dead) return; r.resizeDrawingSurfaceToCanvas(); setMode("rive");
          const inputs = r.stateMachineInputs(cfgR.stateMachine) || []; trig.current = inputs.find((i) => i.name === (cfgR.trigger || "open")) || null; }, onLoadError: () => !dead && setMode("fallback") });
        riveRef.current = r;
      } catch { if (!dead) setMode("fallback"); }
    })();
    return () => { dead = true; riveRef.current?.cleanup?.(); };
  }, []);

  const open = () => {
    if (busy || mode === "loading") return; setBusy(true); start(onTap);
    if (mode === "rive") {
      audio.sfx("whoosh"); trig.current?.fire?.();
      setTimeout(() => audio.sfx("chime"), 1200);
      setTimeout(() => finish(root.current, { reveal, done }), cfgR.duration || 4500); return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.add(() => audio.sfx("sparkle"), 0).to(".rv-ring", { scale: 1.6, opacity: 0, duration: 1.4, stagger: 0.18 }, 0)
      .fromTo(".rv-text", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.2 }, 0.3)
      .add(() => audio.sfx("chime"), 0.9).to(fb.current, { scale: 1.15, duration: 1.6, ease: "power1.inOut" }, 1.6)
      .add(() => finish(root.current, { reveal, done }), 3.1);
  };
  return (
    <Shell ref={root} motif="mandala">
      <canvas ref={canvas} width={1080} height={1920} className="absolute inset-0 h-full w-full" style={{ display: mode === "rive" ? "block" : "none" }} onClick={open} />
      {mode === "fallback" && (
        <div ref={fb} className="absolute inset-0 grid place-items-center text-center" onClick={open}>
          <div className="relative grid place-items-center">
            {[0, 1, 2].map((i) => <div key={i} className="rv-ring absolute rounded-full border border-accent/70" style={{ width: 150 + i * 70, height: 150 + i * 70 }} />)}
            <LottieIcon name="sparkle" className="absolute w-72 h-72 pointer-events-none" loop />
            <Motif kind="mandala" className="w-44 text-accent" style={{ animation: "spin2 30s linear infinite" }} />
            <style>{"@keyframes spin2{to{transform:rotate(360deg)}}"}</style>
          </div>
          <div className="absolute inset-x-0 top-[62%] px-6">
            <div className="rv-text text-[11px] uppercase tracking-[0.4em] text-accent" style={{ fontFamily: "var(--font-display)", opacity: 0.0 }}>{t("youAreInvited")}</div>
            <Names names={names} className="rv-text text-[clamp(2.4rem,11vw,4.4rem)]" style={{ opacity: 0 }} /><div className="rv-text text-accent/90 tracking-widest text-sm" style={{ opacity: 0 }}>{dateText}</div>
          </div>
        </div>
      )}
      <TapHint label={mode === "loading" ? t("opening") : t("tapToOpen")} onClick={open} hidden={busy} />
    </Shell>
  );
}
