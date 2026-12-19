import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { reduced } from "./utils";

gsap.registerPlugin(ScrollTrigger, SplitText);
let lenis = null;
export function initScroll() {
  if (lenis) return lenis;
  if (reduced()) { return null; }
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export const lockScroll = () => { lenis ? lenis.stop() : (document.documentElement.style.overflow = "hidden"); };
export const unlockScroll = () => { lenis ? lenis.start() : (document.documentElement.style.overflow = ""); setTimeout(() => ScrollTrigger.refresh(), 60); };
export const scrollToId = (id) => { const el = document.getElementById(id); if (!el) return; lenis ? lenis.scrollTo(el, { offset: 0 }) : el.scrollIntoView({ behavior: "smooth" }); };
export { gsap, ScrollTrigger, SplitText };
