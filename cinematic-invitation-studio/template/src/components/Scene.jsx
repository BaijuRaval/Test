import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../lib/scroll";

// Layered illustrated scenes (pure SVG, theme-coloured, no image files).
// <Scene kind="palace|temple|garden|jungle|night" mood="dusk|night|dawn" />
// Layers carry data-depth: they drift at different speeds on scroll (parallax) and the camera slowly pushes in.
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const mix = (a, b, p) => `color-mix(in srgb, ${a} ${p}%, ${b})`;
const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
const dome = (cx, y, w, h) => `M${cx - w / 2} ${y}C${cx - w / 2} ${y - h * 0.55} ${cx - w * 0.2} ${y - h * 0.7} ${cx} ${y - h}C${cx + w * 0.2} ${y - h * 0.7} ${cx + w / 2} ${y - h * 0.55} ${cx + w / 2} ${y}Z`;

function Chhatri({ cx, y, w, fill }) { // small pavilion: slab + 4 pillars + dome + finial
  const h = w * 0.55;
  return (<g fill={fill}>
    <rect x={cx - w / 2} y={y - 3} width={w} height={5} />
    {[-0.42, -0.14, 0.14, 0.42].map((p, i) => <rect key={i} x={cx + p * w - 1.2} y={y - h * 0.55} width={2.4} height={h * 0.55 - 3} />)}
    <rect x={cx - w * 0.5} y={y - h * 0.6} width={w} height={4} />
    <path d={dome(cx, y - h * 0.6, w * 0.8, h * 0.62)} />
    <rect x={cx - 0.8} y={y - h * 1.5} width={1.6} height={h * 0.3} /><circle cx={cx} cy={y - h * 1.52} r={2} />
  </g>);
}

function Palace({ cx, base, pw, near, lit }) {
  const fill = near ? "var(--sil-near)" : "var(--sil-far)";
  const ph = pw * 0.3, bw = pw * 0.34, wing = pw * 0.3;
  const wins = [];
  const addWins = (x0, w, y0, h, n, rows) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const ww = w / n * 0.42; wins.push(<path key={`${x0}${r}${i}`} d={arch(x0 + (i + 0.5) * (w / n) - ww / 2, y0 + r * (h / rows), ww, (h / rows) * 0.55)} className="win" style={{ animationDelay: `${((i * 7 + r * 3 + Math.round(x0)) % 11) * 0.37}s` }} />); } };
  if (lit) { addWins(cx - bw / 2, bw, base - ph * 0.9, ph * 0.8, 6, 2); addWins(cx - bw / 2 - wing, wing, base - ph * 0.6, ph * 0.5, 4, 2); addWins(cx + bw / 2, wing, base - ph * 0.6, ph * 0.5, 4, 2); }
  return (<g>
    <g fill={fill}>
      <rect x={cx - bw / 2} y={base - ph} width={bw} height={ph} />
      <rect x={cx - bw / 2 - wing} y={base - ph * 0.7} width={wing} height={ph * 0.7} />
      <rect x={cx + bw / 2} y={base - ph * 0.7} width={wing} height={ph * 0.7} />
      {/* crenellations */}
      {Array.from({ length: Math.floor(bw / 14) }).map((_, i) => <rect key={"c" + i} x={cx - bw / 2 + i * 14 + 2} y={base - ph - 6} width={8} height={6} />)}
      {/* central grand dome + drum */}
      <rect x={cx - bw * 0.16} y={base - ph - bw * 0.12} width={bw * 0.32} height={bw * 0.12} />
      <path d={dome(cx, base - ph - bw * 0.12, bw * 0.34, bw * 0.3)} />
      <rect x={cx - 1} y={base - ph - bw * 0.12 - bw * 0.42} width={2} height={bw * 0.12} /><circle cx={cx} cy={base - ph - bw * 0.12 - bw * 0.43} r={3} />
      {/* corner towers */}
      {[-1, 1].map((d) => <g key={d}>
        <rect x={cx + d * (bw / 2 + wing) - (d > 0 ? 18 : 0) - (d < 0 ? 0 : 0)} y={base - ph * 1.15} width={18} height={ph * 1.15} />
        <path d={dome(cx + d * (bw / 2 + wing) + (d > 0 ? -9 : 9), base - ph * 1.15, 26, 26)} />
      </g>)}
      {/* ridge of chhatris */}
      {[-0.36, -0.2, 0.2, 0.36].map((p, i) => <Chhatri key={i} cx={cx + p * bw * 1.05} y={base - ph - 6} w={bw * 0.12} fill={fill} />)}
      {[-1, 1].map((d) => [0.25, 0.6].map((p, i) => <Chhatri key={d + "w" + i} cx={cx + d * (bw / 2 + wing * p)} y={base - ph * 0.7} w={wing * 0.17} fill={fill} />))}
      {/* big central gate arch (cut-out lit) */}
    </g>
    {lit && <path d={arch(cx - bw * 0.09, base - ph * 0.55, bw * 0.18, ph * 0.55)} className="win" style={{ filter: "drop-shadow(0 0 10px var(--accent))" }} />}
    {wins}
  </g>);
}

function Gopuram({ cx, base, pw, near, lit }) {
  const fill = near ? "var(--sil-near)" : "var(--sil-far)"; const tiers = 7; const out = [];
  let y = base, w = pw * 0.42; const th = pw * 0.07;
  out.push(<rect key="b" x={cx - pw * 0.34} y={base - th * 0.9} width={pw * 0.68} height={th * 0.9} fill={fill} />);
  y -= th * 0.9;
  for (let i = 0; i < tiers; i++) {
    out.push(<rect key={"t" + i} x={cx - w / 2} y={y - th} width={w} height={th} fill={fill} />);
    out.push(<rect key={"l" + i} x={cx - w / 2 - 4} y={y - 5} width={w + 8} height={5} fill={fill} />);
    for (let k = 0; k < Math.floor(w / 18); k++) out.push(lit ? <path key={`w${i}-${k}`} d={arch(cx - w / 2 + 9 + k * 18, y - th * 0.8, 7, th * 0.6)} className="win" style={{ animationDelay: `${(k + i) * 0.4}s` }} /> : null);
    for (let k = 0; k < 5; k++) out.push(<path key={`s${i}-${k}`} d={dome(cx - w / 2 + (k + 0.5) * (w / 5), y - th, 10, 9)} fill={fill} />);
    y -= th; w *= 0.8;
  }
  out.push(<path key="top" d={dome(cx, y, w * 1.1, th * 1.2)} fill={fill} />);
  [-1, 0, 1].forEach((p) => out.push(<rect key={"k" + p} x={cx + p * 9 - 1} y={y - th * 2} width={2} height={th * 0.8} fill={fill} />));
  // side mandapams
  [-1, 1].forEach((d) => { out.push(<rect key={"m" + d} x={cx + d * pw * 0.28 - pw * 0.1} y={base - th * 2.6} width={pw * 0.2} height={th * 2.6} fill={fill} />); out.push(<path key={"md" + d} d={dome(cx + d * pw * 0.28, base - th * 2.6, pw * 0.14, th * 1.8)} fill={fill} />); });
  return <g>{out}</g>;
}

const Hills = ({ W, y, amp, seed, fill, n = 7 }) => {
  const r = rnd(seed); let d = `M0 ${y}`; const step = W / n;
  for (let i = 0; i <= n; i++) d += `L${i * step} ${y - r() * amp - amp * 0.3}`;
  // smooth
  const pts = []; const r2 = rnd(seed); for (let i = 0; i <= n; i++) pts.push([i * step, y - r2() * amp - amp * 0.3]);
  d = `M0 ${y + 400}L0 ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += `C${x0 + step / 2} ${y0} ${x1 - step / 2} ${y1} ${x1} ${y1}`; }
  return <path d={`${d}L${W} ${y + 400}Z`} fill={fill} />;
};

function build(kind, W, H) {
  const hy = H * (W > H ? 0.8 : 0.74); // horizon
  const pw = Math.min(W * 1.0, H * 1.05);
  const cx = W / 2;
  const r = rnd(7);
  const stars = Array.from({ length: Math.round(W * H / 5200) }, (_, i) => ({ x: r() * W, y: r() * hy * 0.8, s: 0.6 + r() * 1.6, d: r() * 5 }));
  const lanterns = Array.from({ length: W > H ? 16 : 11 }, (_, i) => ({ x: r() * W, y: hy * 0.45 + r() * (H - hy * 0.45), s: 7 + r() * 10, d: r() * 14, t: 18 + r() * 14 }));
  return { hy, pw, cx, stars, lanterns };
}

export default function Scene({ kind = "palace", mood = "dusk", className = "", parallax = true, trigger, lanterns = true, zoom = true }) {
  const ref = useRef(); const [size, setSize] = useState({ W: 1000, H: 1600 });
  useEffect(() => { const el = ref.current; const fit = () => { const b = el.getBoundingClientRect(); const W = b.width > b.height ? 1600 : 1000; setSize({ W, H: Math.round(W * (b.height / Math.max(b.width, 1))) || 1600 }); }; fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect(); }, []);
  const { W, H } = size; const g = useMemo(() => build(kind, W, H), [kind, W, H]);
  useEffect(() => {
    if (!parallax) return; const el = ref.current; const host = trigger?.current || el.parentElement;
    const ctx = gsap.context(() => {
      el.querySelectorAll("[data-depth]").forEach((l) => gsap.to(l, { y: () => -parseFloat(l.dataset.depth) * H * 0.16, ease: "none", scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: true } }));
      if (zoom) gsap.fromTo(el.querySelector(".cam"), { scale: 1.12, transformOrigin: "50% 62%" }, { scale: 1, duration: 9, ease: "power2.out" });
    }, el);
    return () => ctx.revert();
  }, [H, W, parallax, trigger, zoom, kind]);
  const night = mood === "night", dawn = mood === "dawn";
  const skyTop = night ? "var(--deep)" : mix("var(--deep)", "#000", 100);
  const skyMid = night ? mix("var(--deep)", "var(--accent2)", 78) : mix("var(--deep)", "var(--accent2)", 45);
  const skyLow = night ? mix("var(--accent2)", "var(--deep)", 38) : dawn ? mix("var(--accent)", "#fff", 70) : mix("var(--accent)", "var(--accent2)", 62);
  const sunY = g.hy - H * (night ? 0.34 : 0.07), sunR = W * (night ? 0.05 : 0.11);
  const id = `sc${kind}${mood}`;
  const Landmark = kind === "temple" ? Gopuram : Palace;
  const PW = g.pw * (W > H ? 0.45 : 1);
  return (
    <div ref={ref} className={`scene pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true"
      style={{ "--sil-far": mix("var(--deep)", skyLow, 62), "--sil-near": mix("var(--deep)", "#000", 82) }}>
      <svg className="cam absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: skyTop }} /><stop offset=".45" style={{ stopColor: skyMid }} /><stop offset="1" style={{ stopColor: skyLow }} /></linearGradient>
          <radialGradient id={`${id}-sun`}><stop offset="0" stopColor="#fff6d8" stopOpacity="1" /><stop offset=".25" style={{ stopColor: "var(--accent)" }} stopOpacity=".85" /><stop offset="1" style={{ stopColor: "var(--accent)" }} stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: mix(skyLow, "var(--deep)", 70) }} /><stop offset="1" style={{ stopColor: "var(--deep)" }} /></linearGradient>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id={`${id}-m`}><rect width={W} height={H} fill={`url(#${id}-fade)`} /></mask>
          <filter id={`${id}-b`}><feGaussianBlur stdDeviation="2.4" /></filter>
          <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}-sky)`} />
        <g data-depth="0.15">
          {(night || mood === "dusk") && g.stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" className="star" style={{ animationDelay: `${s.d}s`, opacity: night ? 0.9 : 0.55 }} />)}
          <circle cx={g.cx} cy={sunY} r={sunR * 4.2} fill={`url(#${id}-sun)`} className="sunpulse" />
          <circle cx={g.cx} cy={sunY} r={sunR} fill={night ? "#fff7de" : "#ffe9b0"} opacity={night ? 0.95 : 0.9} />
          {/* thin clouds */}
          {[0.18, 0.3, 0.42].map((p, i) => <ellipse key={i} cx={W * (0.2 + i * 0.3)} cy={H * p * 0.9} rx={W * 0.2} ry={H * 0.012} fill="#fff" opacity=".07" className="cloud" style={{ animationDelay: `${i * -9}s` }} />)}
        </g>
        <g data-depth="0.35"><Hills W={W} y={g.hy - H * 0.02} amp={H * 0.05} seed={3} fill="var(--sil-far)" /></g>
        {(kind === "palace" || kind === "temple") && <g data-depth="0.55" opacity=".92"><Landmark cx={g.cx} base={g.hy} pw={PW} near={false} lit /></g>}
        {kind === "palace" && W > H && <g data-depth="0.45" opacity=".8"><Landmark cx={g.cx - PW * 0.85} base={g.hy} pw={PW * 0.5} near={false} /><Landmark cx={g.cx + PW * 0.85} base={g.hy} pw={PW * 0.5} near={false} /></g>}
        {kind === "garden" && <Garden g={g} W={W} H={H} />}
        {kind === "jungle" && <Jungle g={g} W={W} H={H} />}
        {kind === "night" && <Night g={g} W={W} H={H} />}
        {/* water + reflection */}
        <g data-depth="0.7">
          <rect x="0" y={g.hy} width={W} height={H - g.hy + 400} fill={`url(#${id}-water)`} />
          {(kind === "palace" || kind === "temple") && <g transform={`translate(0 ${g.hy * 2}) scale(1 -1)`} opacity=".55" mask={`url(#${id}-m)`} filter={`url(#${id}-b)`} className="reflect"><Landmark cx={g.cx} base={g.hy} pw={PW} near={false} lit /></g>}
          <ellipse cx={g.cx} cy={g.hy + H * 0.12} rx={sunR * 1.4} ry={H * 0.1} fill="var(--accent)" opacity=".22" filter={`url(#${id}-b)`} />
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={g.cx - sunR * (1.6 - (i % 5) * 0.2) * (1 + i * 0.03)} y={g.hy + 8 + i * H * 0.016} width={sunR * (2.2 - (i % 5) * 0.3) * (1 + i * 0.03)} height={1.6} rx={1} fill="#ffe9b0" opacity={0.5 - i * 0.025} className="ripple" style={{ animationDelay: `${i * 0.25}s` }} />)}
        </g>
        {/* foreground framing arches + garlands */}
        <g data-depth="1.0">
          <path d={`M-40 ${H + 50}V${H * 0.34}Q${W * 0.18} ${H * 0.12} ${W * 0.46} ${H * 0.24}L${W * 0.46} ${H * 0.2}Q${W * 0.14} ${H * 0.04} -40 ${H * 0.2}Z`} fill="var(--sil-near)" opacity="0" />
          <Garlands W={W} H={H} />
        </g>
        {lanterns && <g data-depth="0.8" filter={`url(#${id}-glow)`}>{g.lanterns.map((l, i) => <g key={i} className="lantern" style={{ animationDuration: `${l.t}s`, animationDelay: `-${l.d}s`, transformBox: "fill-box" }}><g transform={`translate(${l.x} ${l.y})`}><rect x={-l.s * 0.5} y={-l.s * 0.7} width={l.s} height={l.s * 1.3} rx={l.s * 0.3} fill="var(--accent)" opacity=".95" /><rect x={-l.s * 0.28} y={-l.s * 0.5} width={l.s * 0.56} height={l.s * 0.9} rx={l.s * 0.2} fill="#fff1c4" opacity=".9" /></g></g>)}</g>}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--deep) 85%, transparent), transparent)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(0,0,0,.45))" }} />
    </div>
  );
}

function Garlands({ W, H }) { // hanging marigold strings from the top corners
  const strings = [[0, 0.0, 0.2], [W, 0.0, -0.2], [W * 0.28, 0, 0.1], [W * 0.72, 0, -0.1]];
  return (<g>
    {strings.map(([x, , dir], si) => { const len = H * (0.16 + si * 0.025); return (<g key={si} className="sway" style={{ transformOrigin: `${x}px 0`, animationDelay: `${si * 0.7}s`, transformBox: "view-box" }}>
      <line x1={x} y1={0} x2={x} y2={len} stroke="var(--accent)" strokeWidth="1.2" opacity=".6" />
      {Array.from({ length: Math.floor(len / 13) }).map((_, i) => <circle key={i} cx={x + Math.sin(i * 0.9) * 2} cy={8 + i * 13} r={5.4} fill={i % 3 === 2 ? "var(--accent2)" : "var(--accent)"} opacity=".95" />)}
    </g>); })}
  </g>);
}

function Garden({ g, W, H }) {
  const r = rnd(11);
  return (<g>
    <g data-depth="0.5">{Array.from({ length: 9 }).map((_, i) => { const x = (i + 0.3) * W / 8, h = H * (0.14 + r() * 0.1); return <g key={i} fill="var(--sil-far)"><rect x={x - 3} y={g.hy - h} width={6} height={h} /><ellipse cx={x} cy={g.hy - h} rx={W * 0.06} ry={h * 0.7} /></g>; })}</g>
    <g data-depth="0.65">
      <g fill="none" stroke="var(--sil-near)" strokeWidth={W * 0.03}><path d={`M${g.cx - W * 0.26} ${g.hy}V${g.hy - H * 0.2}A${W * 0.26} ${W * 0.26} 0 0 1 ${g.cx + W * 0.26} ${g.hy - H * 0.2}V${g.hy}`} /></g>
      {Array.from({ length: 70 }).map((_, i) => { const a = Math.PI * (i / 69), R = W * 0.26 + (r() - 0.5) * W * 0.04; const x = g.cx - Math.cos(a) * R, y = g.hy - H * 0.2 - Math.sin(a) * R; return <circle key={i} cx={x} cy={y} r={5 + r() * 8} fill={["var(--accent)", "var(--accent2)", "#fff"][i % 3]} opacity={0.9} className="star" style={{ animationDelay: `${r() * 4}s` }} />; })}
      {Array.from({ length: 30 }).map((_, i) => <circle key={"p" + i} cx={g.cx + (r() - 0.5) * W * 0.5} cy={g.hy - r() * H * 0.2} r={1.6} fill="#fff4c9" className="star" style={{ animationDelay: `${r() * 3}s` }} />)}
    </g>
  </g>);
}
function Jungle({ g, W, H }) {
  const r = rnd(5);
  return (<g>
    <g data-depth="0.4"><Hills W={W} y={g.hy - H * 0.01} amp={H * 0.07} seed={9} fill="color-mix(in srgb, var(--accent2) 45%, var(--deep))" /></g>
    <g data-depth="0.6"><Hills W={W} y={g.hy + H * 0.02} amp={H * 0.05} seed={21} fill="color-mix(in srgb, var(--accent2) 25%, var(--deep))" n={9} /></g>
    <g data-depth="0.9">{[0.06, 0.94].map((p, k) => <g key={k} transform={`translate(${W * p} ${H * 0.5})${k ? " scale(-1 1) translate(" + -W * p * 2 + " 0)" : ""}`} fill="var(--sil-near)">{Array.from({ length: 7 }).map((_, i) => <path key={i} transform={`rotate(${-60 + i * 22} 0 0)`} d={`M0 0Q${W * 0.12} ${-H * 0.07} ${W * 0.26} ${H * 0.02}Q${W * 0.12} ${-H * 0.03} 0 ${H * 0.012}Z`} className="sway" style={{ transformOrigin: "0 0", animationDelay: `${i * 0.3}s` }} />)}</g>)}</g>
    <g data-depth="0.8">{Array.from({ length: 7 }).map((_, i) => { const x = W * (0.12 + i * 0.13), y = H * (0.2 + r() * 0.22), c = ["#ff6b4a", "#ffd23f", "#3ec1d3", "#9b7bff", "#ff9f1c"][i % 5]; return <g key={i} className="lantern" style={{ animationDuration: `${14 + i * 2}s`, animationDelay: `-${i * 3}s`, transformBox: "fill-box" }}><ellipse cx={x} cy={y} rx={26} ry={32} fill={c} /><ellipse cx={x - 8} cy={y - 10} rx={6} ry={10} fill="#fff" opacity=".45" /><path d={`M${x} ${y + 32}q-6 40 6 90`} stroke="#fff" strokeOpacity=".6" fill="none" /></g>; })}</g>
  </g>);
}
function Night({ g, W, H }) {
  const r = rnd(13);
  return (<g>
    <g data-depth="0.5">{Array.from({ length: 22 }).map((_, i) => { const w = W * (0.035 + r() * 0.05), x = i * (W / 21) - w / 2, h = H * (0.1 + r() * 0.26); return <g key={i}><rect x={x} y={g.hy - h} width={w} height={h} fill={i % 2 ? "var(--sil-near)" : "var(--sil-far)"} />{Array.from({ length: Math.floor(h / 22) }).map((_, k) => r() > 0.5 ? <rect key={k} x={x + 4 + (k % 2) * (w / 2 - 2)} y={g.hy - h + 8 + k * 22} width={w / 2 - 8} height={7} fill="var(--accent)" opacity=".8" className="win" style={{ animationDelay: `${r() * 6}s` }} /> : null)}</g>; })}</g>
    <g data-depth="0.6">{[0.25, 0.72, 0.5].map((p, k) => <g key={k} className="burst" style={{ transformOrigin: `${W * p}px ${H * (0.18 + k * 0.05)}px`, animationDelay: `${k * 1.3}s`, transformBox: "view-box" }}>{Array.from({ length: 18 }).map((_, i) => { const a = (i / 18) * Math.PI * 2; return <line key={i} x1={W * p + Math.cos(a) * 14} y1={H * (0.18 + k * 0.05) + Math.sin(a) * 14} x2={W * p + Math.cos(a) * 70} y2={H * (0.18 + k * 0.05) + Math.sin(a) * 70} stroke={["var(--accent)", "#fff", "var(--accent2)"][k]} strokeWidth="2.4" strokeLinecap="round" />; })}</g>)}</g>
  </g>);
}
