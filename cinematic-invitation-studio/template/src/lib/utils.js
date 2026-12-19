// Localise a value: plain string, or { en: "...", hi: "..." }.
export const L = (v, lang = "en") => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en ?? Object.values(v)[0] : v);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const coarse = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
export const waLink = (text, phone = "") => `https://wa.me/${String(phone).replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const mapsOpen = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapsDir = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
export const mapsEmbed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
export const query = (k) => new URLSearchParams(location.search).get(k);
const pad = (n) => String(n).padStart(2, "0");
const icsDate = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
export function downloadICS({ title, start, end, location, description }, filename = "invitation.ics") {
  const s = new Date(start), e = end ? new Date(end) : new Date(s.getTime() + 3 * 3600e3);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//EN", "BEGIN:VEVENT", `UID:${Date.now()}@invitation`, `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(s)}`, `DTEND:${icsDate(e)}`, `SUMMARY:${title}`, `LOCATION:${(location || "").replace(/,/g, "\\,")}`, `DESCRIPTION:${(description || "").replace(/\n/g, "\\n")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export function formatDate(iso, lang = "en", opts = { weekday: "long", day: "numeric", month: "long", year: "numeric" }) {
  try { return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : lang, opts).format(new Date(iso)); } catch { return iso; }
}
export const formatTime = (iso, lang = "en") => formatDate(iso, lang, { hour: "numeric", minute: "2-digit" });
