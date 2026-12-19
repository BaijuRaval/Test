import React, { useEffect, useRef } from "react";

// Lottie player (lazy loaded). name -> /public/lottie/<name>.json. Drop any LottieFiles JSON there and use it by name.
export default function LottieIcon({ name, loop = false, className = "", autoplay = true, onComplete, speed = 1 }) {
  const ref = useRef();
  useEffect(() => {
    let anim, dead = false;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (dead || !ref.current) return;
      anim = lottie.loadAnimation({ container: ref.current, renderer: "svg", loop, autoplay, path: `/lottie/${name}.json`, rendererSettings: { preserveAspectRatio: "xMidYMid meet" } });
      anim.setSpeed(speed); if (onComplete) anim.addEventListener("complete", onComplete);
    }).catch(() => {});
    return () => { dead = true; anim?.destroy(); };
  }, [name, loop, autoplay]);
  return <div ref={ref} className={className} aria-hidden="true" />;
}
