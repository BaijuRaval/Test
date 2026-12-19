import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

// Reads src/config/invitation.config.js (plain JS, no imports) and writes SEO + social-share tags into index.html.
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const pick = (v, lang = "en") => (v && typeof v === "object" ? v[lang] ?? v.en ?? Object.values(v)[0] : v);
function inviteHead() {
  return {
    name: "invite-head",
    async transformIndexHtml(html) {
      const src = fs.readFileSync(path.resolve("src/config/invitation.config.js"), "utf8");
      const cfg = (await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"))).default;
      const lang = cfg.language || "en";
      const m = cfg.meta || {};
      const title = esc(pick(m.title, lang)), desc = esc(pick(m.description, lang));
      const base = (m.url || "").replace(/\/$/, "");
      const img = m.ogImage ? (m.ogImage.startsWith("http") ? m.ogImage : base + m.ogImage) : "";
      const fonts = cfg.fontsUrl ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${esc(cfg.fontsUrl)}">` : "";
      const ld = { "@context": "https://schema.org", "@type": "Event", name: title, startDate: cfg.event?.dateISO, eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: pick(cfg.venue?.name, lang), address: pick(cfg.venue?.address, lang) }, description: desc, image: img || undefined };
      const tags = `
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="theme-color" content="${esc(cfg.colors?.deep || "#222")}" />
    <link rel="canonical" href="${esc(base)}/" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${esc(base)}/" />
    ${img ? `<meta property="og:image" content="${esc(img)}" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />` : ""}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    ${img ? `<meta name="twitter:image" content="${esc(img)}" />` : ""}
    <link rel="icon" href="${esc(m.favicon || "/img/favicon.svg")}" />
    ${fonts}
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
      return html.replace("<!-- INVITE_HEAD -->", tags).replace('<html lang="en">', `<html lang="${esc(lang)}">`);
    },
  };
}
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react(), tailwindcss(), inviteHead()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 700,
    rollupOptions: { output: { manualChunks(id) { if (id.includes("node_modules/three")) return "three"; if (id.includes("@rive-app")) return "rive"; } } },
  },
});
