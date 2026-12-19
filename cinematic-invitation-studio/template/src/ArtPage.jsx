import React from "react";
import Scene from "./components/Scene";
// Hidden route used by scripts/make_scene_images.mjs to render illustrated placeholder photos.
// /?art=palace&mood=dusk&zoom=2.2&x=50&y=60&person=groom|bride
export default function ArtPage({ q, cfg }) {
  const zoom = parseFloat(q.zoom || 1), x = q.x || 50, y = q.y || 60;
  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--deep)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `${x}% ${y}%` }}><Scene kind={q.art === "auto" || !q.art ? cfg.scene : q.art} mood={q.mood || "dusk"} parallax={false} lanterns={q.lanterns !== "0"} zoom={false} /></div>
      {q.person && <Person kind={q.person} />}
    </div>
  );
}
function Person({ kind }) {
  const bride = kind === "bride";
  return (
    <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "88%", width: "100%" }}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="38%" r="55%"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient>
        <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: bride ? "var(--accent2)" : "var(--accent)" }} /><stop offset="1" style={{ stopColor: "color-mix(in srgb, var(--deep) 70%, #000)" }} /></linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9b88f" /><stop offset="1" stopColor="#b97c55" /></linearGradient>
      </defs>
      <circle cx="300" cy="300" r="300" fill="url(#glow)" />
      <path d="M40 800C40 640 130 560 300 548C470 560 560 640 560 800Z" fill="url(#cloth)" />
      <path d="M210 560C240 640 360 640 390 560L380 800H220Z" fill="color-mix(in srgb, var(--deep) 50%, var(--accent))" opacity=".55" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={210 + i * 30} cy={585 + Math.sin(i * 0.9 + 1) * 26 + (i % 2) * 6} r="9" fill="var(--accent)" />)}
      <rect x="262" y="440" width="76" height="130" rx="30" fill="url(#skin)" />
      <ellipse cx="300" cy="350" rx="96" ry="116" fill="url(#skin)" />
      <ellipse cx="262" cy="350" rx="8" ry="4.5" fill="#2b1a14" /><ellipse cx="338" cy="350" rx="8" ry="4.5" fill="#2b1a14" />
      <path d="M270 410Q300 428 330 410" stroke="#7b3a2b" strokeWidth="5" fill="none" strokeLinecap="round" />
      {bride ? (<g>
        <path d="M185 330C185 190 415 190 415 330C405 270 360 235 300 235C240 235 195 270 185 330Z" fill="#1d0f12" />
        <path d="M150 800C130 500 150 260 300 190C450 260 470 500 450 800L420 800C430 520 410 300 300 222C190 300 170 520 180 800Z" fill="var(--accent2)" opacity=".92" />
        <path d="M300 237v34" stroke="var(--accent)" strokeWidth="4" /><circle cx="300" cy="278" r="8" fill="var(--accent)" />
        <circle cx="300" cy="372" r="4" fill="var(--accent)" /><circle cx="204" cy="388" r="9" fill="var(--accent)" /><circle cx="396" cy="388" r="9" fill="var(--accent)" />
      </g>) : (<g>
        <path d="M200 300C200 190 400 190 400 300Z" fill="var(--accent2)" />
        <path d="M190 305C190 170 410 170 410 305C400 262 350 240 300 240C250 240 200 262 190 305Z" fill="var(--accent2)" />
        <path d="M205 290Q300 240 395 290" stroke="var(--accent)" strokeWidth="8" fill="none" />
        <path d="M300 170C285 135 315 120 300 100C330 130 318 150 300 170Z" fill="var(--accent)" /><circle cx="300" cy="215" r="10" fill="#fff" opacity=".9" />
        <path d="M250 438Q300 470 350 438Q300 458 250 438Z" fill="#241410" opacity=".85" />
      </g>)}
    </svg>
  );
}
