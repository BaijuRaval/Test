import React, { useRef, useState } from "react";
import { useInvite } from "../lib/context";
import { audio } from "../lib/audio";
import { Shell, TapHint, finish, start } from "./shared";

export default function VideoIntro({ onTap, reveal, done }) {
  const { cfg, t } = useInvite();
  const root = useRef(), vid = useRef(); const [state, setState] = useState("idle"); const ended = useRef(false);
  const v = cfg.opening.video || {};
  const end = () => { if (ended.current) return; ended.current = true; finish(root.current, { reveal, done }); };
  const play = () => {
    if (state !== "idle") return; setState("playing"); start(onTap); audio.sfx("whoosh");
    const el = vid.current; el.muted = false; el.play().catch(() => { el.muted = true; el.play().catch(end); });
  };
  return (
    <Shell ref={root} motif="geometric">
      <video ref={vid} poster={v.poster} playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" onEnded={end} style={{ opacity: state === "idle" ? 0.85 : 1 }}>
        {v.srcWebm && <source src={v.srcWebm} type="video/webm" />}<source src={v.src} type="video/mp4" onError={() => { if (!ended.current) { setState("playing"); setTimeout(end, 500); } }} />
      </video>
      {state === "idle" && <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.55))" }} />}
      <TapHint label={t("tapToOpen")} onClick={play} hidden={state !== "idle"} />
      {state === "playing" && <button onClick={end} className="focus-ring absolute right-4 top-4 z-30 rounded-full bg-black/40 px-4 py-2 text-xs uppercase tracking-widest text-white/90 backdrop-blur">{t("skip")}</button>}
    </Shell>
  );
}
