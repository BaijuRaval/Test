import React from "react";
export const Heading = ({ kicker, children, light, className = "" }) => (
  <div className={`mx-auto max-w-3xl px-6 text-center ${className}`}>
    {kicker && <div className={`mb-3 text-[11px] uppercase tracking-[0.4em] sm:text-xs ${light ? "text-accent2" : "text-accent"}`} style={{ fontFamily: "var(--font-display)" }}>{kicker}</div>}
    <h2 className={`text-[clamp(2rem,7vw,3.6rem)] leading-[1.1] ${light ? "text-ink" : "gold-text"}`} style={{ fontFamily: "var(--font-script), var(--font-display)" }}>{children}</h2>
  </div>
);
export const Pill = ({ href, onClick, children, solid }) => {
  const cls = `focus-ring inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition active:scale-95 sm:text-sm ${solid ? "bg-accent text-deep hover:brightness-110" : "border border-accent/70 text-accent hover:bg-accent/10"}`;
  return href ? <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a> : <button className={cls} onClick={onClick}>{children}</button>;
};
