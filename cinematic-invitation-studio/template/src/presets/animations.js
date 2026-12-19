// ANIMATION PRESET LIBRARY. Every preset: (el, opts) => void. Call inside gsap.context() so it is cleaned up.
// Reference them by name from invitation.config.js (sections[].anim) or call from your own components.
import { gsap, ScrollTrigger, SplitText } from "../lib/scroll";

const st = (el, o = {}) => ({ trigger: o.trigger || el, start: o.start || "top 85%", end: o.end, toggleActions: o.once === false ? "play reverse play reverse" : "play none none none", scrub: o.scrub, ...(o.st || {}) });

/* ---------- ENTRANCES (play once when scrolled into view) ---------- */
export const reveal = {
  fadeUp: (el, o = {}) => gsap.from(el, { y: o.y ?? 50, opacity: 0, duration: 1, ease: "power3.out", delay: o.delay || 0, scrollTrigger: st(el, o) }),
  fadeIn: (el, o = {}) => gsap.from(el, { opacity: 0, duration: 1.2, ease: "power1.out", scrollTrigger: st(el, o) }),
  slideLeft: (el, o = {}) => gsap.from(el, { x: o.x ?? -120, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st(el, o) }),
  slideRight: (el, o = {}) => gsap.from(el, { x: o.x ?? 120, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st(el, o) }),
  zoomIn: (el, o = {}) => gsap.from(el, { scale: 0.7, opacity: 0, duration: 1.1, ease: "back.out(1.5)", scrollTrigger: st(el, o) }),
  flipX: (el, o = {}) => gsap.from(el, { rotationX: -80, transformPerspective: 900, transformOrigin: "50% 0%", opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st(el, o) }),
  rotateIn: (el, o = {}) => gsap.from(el, { rotate: o.deg ?? -8, y: 60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st(el, o) }),
  blurIn: (el, o = {}) => gsap.from(el, { filter: "blur(18px)", opacity: 0, scale: 1.08, duration: 1.4, ease: "power2.out", scrollTrigger: st(el, o) }),
  maskUp: (el, o = {}) => gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: st(el, o) }),
  maskSide: (el, o = {}) => gsap.fromTo(el, { clipPath: o.from === "right" ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0%)", duration: 1.3, ease: "power4.inOut", scrollTrigger: st(el, o) }),
  circle: (el, o = {}) => gsap.fromTo(el, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.5, ease: "power3.inOut", scrollTrigger: st(el, o) }),
  stagger: (els, o = {}) => gsap.from(els, { y: 40, opacity: 0, duration: 0.9, stagger: o.stagger ?? 0.12, ease: "power3.out", scrollTrigger: st(els[0] || els, o) }),
};

/* ---------- TEXT SPLITTING ---------- */
// type: "chars" (Latin) | "words" (use for Hindi / complex scripts, so letters never break) | "lines"
export function splitReveal(el, { type = "chars", from = "up", stagger = 0.04, scroll = false, delay = 0, lang = "en", duration = 1, cls = "" } = {}) {
  const t = lang !== "en" && type === "chars" ? "words" : type;
  const sp = new SplitText(el, { type: t === "lines" ? "lines" : t === "words" ? "words" : "chars,words", mask: t === "lines" ? "lines" : undefined, charsClass: cls || undefined, wordsClass: t === "words" ? cls || undefined : undefined });
  const targets = t === "lines" ? sp.lines : t === "words" ? sp.words : sp.chars;
  const fromVars = { up: { yPercent: 110, opacity: 0 }, rotate: { yPercent: 80, rotate: 12, opacity: 0 }, blur: { filter: "blur(14px)", opacity: 0, scale: 1.3 }, scale: { scale: 0, opacity: 0 }, flip: { rotationX: -90, transformOrigin: "50% 100%", opacity: 0 } }[from];
  gsap.set(el, { visibility: "visible" });
  return gsap.from(targets, { ...fromVars, duration, stagger, delay, ease: "power4.out", scrollTrigger: scroll ? { trigger: el, start: "top 85%" } : undefined });
}
// Words light up one by one while scrolling (pinned or not).
export function wordScrub(el, { start = "top 75%", end = "bottom 45%", lang = "en" } = {}) {
  const sp = new SplitText(el, { type: "words" });
  gsap.set(sp.words, { opacity: 0.14 });
  return gsap.to(sp.words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start, end, scrub: 0.6 } });
}

/* ---------- SCROLL-CONTROLLED (scrub) ---------- */
export const scrub = {
  parallax: (el, { y = 80, trigger } = {}) => gsap.fromTo(el, { y: -y }, { y, ease: "none", scrollTrigger: { trigger: trigger || el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true } }),
  zoomOut: (el, { from = 1.35, trigger } = {}) => gsap.fromTo(el, { scale: from }, { scale: 1, ease: "none", scrollTrigger: { trigger: trigger || el, start: "top bottom", end: "top 20%", scrub: true } }),
  fadeAway: (el, { trigger, end = "bottom 30%" } = {}) => gsap.to(el, { opacity: 0, y: -80, scale: 1.08, ease: "none", scrollTrigger: { trigger: trigger || el, start: "top top", end, scrub: true } }),
  spin: (el, { deg = 120, trigger } = {}) => gsap.to(el, { rotate: deg, ease: "none", scrollTrigger: { trigger: trigger || el, start: "top bottom", end: "bottom top", scrub: true } }),
  drawPath: (path, { trigger, start = "top 70%", end = "bottom 60%" } = {}) => {
    const len = path.getTotalLength?.() || 1000; gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    return gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger, start, end, scrub: 0.5 } });
  },
  irisOpen: (el, { trigger, start = "top 85%", end = "top 20%" } = {}) => gsap.fromTo(el, { clipPath: "circle(8% at 50% 50%)" }, { clipPath: "circle(80% at 50% 50%)", ease: "none", scrollTrigger: { trigger: trigger || el, start, end, scrub: true } }),
  maskGrow: (el, { shape = "arch", trigger } = {}) => gsap.fromTo(el, { clipPath: "inset(30% 22% 30% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: trigger || el, start: "top 90%", end: "top 25%", scrub: true } }),
  pinScene: (el, { length = "+=150%", onUpdate } = {}) => ScrollTrigger.create({ trigger: el, pin: true, start: "top top", end: length, scrub: true, onUpdate }),
};

export const ANIM_NAMES = { reveal: Object.keys(reveal), scrub: Object.keys(scrub), text: ["splitReveal (chars|words|lines; up|rotate|blur|scale|flip)", "wordScrub"] };
