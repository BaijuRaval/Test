import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "./scroll";
import { audio } from "./audio";

// Run GSAP code scoped to a ref; everything is reverted on unmount.
export function useGsap(ref, fn, deps = []) {
  useLayoutEffect(() => { const ctx = gsap.context(() => fn(ref.current), ref); return () => ctx.revert(); }, deps); // eslint-disable-line
}
// When a section scrolls in: crossfade the music to `music` and play `sfx`.
export function useCue(ref, { music, sfx } = {}) {
  useLayoutEffect(() => {
    const cue = () => { if (music) audio.play(music, 2.5); if (sfx) audio.sfx(sfx); };
    const st = ScrollTrigger.create({ trigger: ref.current, start: "top 60%", end: "bottom 40%", onEnter: cue, onEnterBack: cue });
    return () => st.kill();
  }, [music, sfx]); // eslint-disable-line
}
