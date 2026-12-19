// Decorative SVG motifs + icon set. Colour comes from CSS variables (theme), so they re-colour automatically.
import React from "react";

export function Motif({ kind = "mandala", className = "", style }) {
  const c = "currentColor";
  if (kind === "mandala") {
    const petals = Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 -170 C 18 -140, 18 -110, 0 -80 C -18 -110, -18 -140, 0 -170Z" transform={`rotate(${i * 22.5})`} />);
    const petals2 = Array.from({ length: 24 }, (_, i) => <circle key={i} cx="0" cy="-205" r="7" transform={`rotate(${i * 15})`} />);
    return <svg viewBox="-250 -250 500 500" className={className} style={style} fill="none" stroke={c} strokeWidth="1.6" aria-hidden="true">
      <circle r="240" /><circle r="228" strokeDasharray="2 6" />{petals2}<circle r="180" />{petals}<circle r="70" /><circle r="52" strokeDasharray="4 5" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -50 L10 -25 L0 -5 L-10 -25Z" transform={`rotate(${i * 45})`} />)}</svg>;
  }
  if (kind === "jali") {
    return <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true"><defs><pattern id="jl" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 0 Q30 10 20 20 Q10 10 20 0Z M20 20 Q30 30 20 40 Q10 30 20 20Z M0 20 Q10 10 20 20 Q10 30 0 20Z M20 20 Q30 10 40 20 Q30 30 20 20Z" fill="none" stroke={c} strokeWidth="1.3" /><circle cx="20" cy="20" r="2.4" fill={c} /></pattern></defs><rect width="200" height="200" fill="url(#jl)" /></svg>;
  }
  if (kind === "floral") {
    const leaf = Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="0" cy="-60" rx="22" ry="52" transform={`rotate(${i * 45})`} />);
    return <svg viewBox="-150 -150 300 300" className={className} style={style} fill="none" stroke={c} strokeWidth="1.5" aria-hidden="true">{leaf}<circle r="16" fill={c} fillOpacity=".4" /><g transform="rotate(22.5) scale(.62)">{leaf}</g></svg>;
  }
  if (kind === "geometric") {
    return <svg viewBox="-200 -200 400 400" className={className} style={style} fill="none" stroke={c} strokeWidth="1.2" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <rect key={i} x="-120" y="-120" width="240" height="240" transform={`rotate(${i * 7.5})`} />)}<circle r="170" /><circle r="120" /></svg>;
  }
  const bits = Array.from({ length: 22 }, (_, i) => { const a = (i * 137.5) % 360, r = 60 + ((i * 53) % 170); const x = Math.cos((a * Math.PI) / 180) * r, y = Math.sin((a * Math.PI) / 180) * r; return i % 3 === 0 ? <circle key={i} cx={x} cy={y} r="7" /> : i % 3 === 1 ? <rect key={i} x={x} y={y} width="14" height="14" transform={`rotate(${a} ${x} ${y})`} /> : <path key={i} d={`M${x} ${y} l9 16 h-18z`} />; });
  return <svg viewBox="-250 -250 500 500" className={className} style={style} fill={c} aria-hidden="true">{bits}</svg>;
}

export function Icon({ name, className = "w-7 h-7" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    ring: <><circle cx="12" cy="15" r="6" {...p} /><path d="M9 5l3-3 3 3-3 4z" {...p} /></>,
    flower: <><circle cx="12" cy="12" r="2.5" {...p} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="12" cy="6" rx="2.6" ry="3.6" transform={`rotate(${a} 12 12)`} {...p} />)}</>,
    music: <><path d="M9 18V6l10-2v12" {...p} /><circle cx="6.5" cy="18" r="2.5" {...p} /><circle cx="16.5" cy="16" r="2.5" {...p} /></>,
    dinner: <><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7M8 3v7M17 21V3c-2 1-3 4-3 8h3" {...p} /></>,
    fire: <><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" {...p} /></>,
    cake: <><path d="M4 20h16v-7H4zM4 16c3 2 5-2 8 0s5-2 8 0M12 13V8M12 3c1 1.5 1 2.5 0 3.5-1-1-1-2 0-3.5z" {...p} /></>,
    star: <path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z" {...p} />,
    camera: <><rect x="3" y="7" width="18" height="13" rx="2" {...p} /><circle cx="12" cy="13.5" r="3.5" {...p} /><path d="M8 7l1.5-3h5L16 7" {...p} /></>,
    car: <><path d="M4 16v-4l2-5h12l2 5v4zM4 16v2h3v-2M17 16v2h3v-2" {...p} /><circle cx="8" cy="13" r="1" {...p} /><circle cx="16" cy="13" r="1" {...p} /></>,
    heart: <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" {...p} />,
    gift: <><rect x="3" y="9" width="18" height="12" rx="1" {...p} /><path d="M3 13h18M12 9v12M12 9c-3-1-4-5-1-5 2 0 1 3 1 5zm0 0c3-1 4-5 1-5-2 0-1 3-1 5z" {...p} /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" {...p} /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" {...p} /></>,
    pin: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" {...p} /><circle cx="12" cy="10" r="2.5" {...p} /></>,
  };
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true">{paths[name] || paths.star}</svg>;
}
