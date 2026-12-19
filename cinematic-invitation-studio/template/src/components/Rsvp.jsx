import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { audio } from "../lib/audio";
import { waLink } from "../lib/utils";
import LottieIcon from "./LottieIcon";

const field = "w-full rounded-xl border border-accent/40 bg-black/20 px-4 py-3 text-paper placeholder:text-paper/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/40";
export default function Rsvp({ cfg, t, title, whatsappText }) {
  const r = cfg.rsvp; const [f, setF] = useState({ name: "", phone: "", attending: "yes", guests: 1, meal: r.meals?.[0] || "", message: "" });
  const [state, setState] = useState("idle"); const [err, setErr] = useState("");
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const submit = async (e) => {
    e.preventDefault(); if (!f.name.trim()) { setErr(t("required")); audio.sfx("click"); return; } setErr(""); setState("sending"); audio.sfx("click");
    const payload = { ...f, event: title, at: new Date().toISOString() };
    try { localStorage.setItem("inv-rsvp", JSON.stringify(payload)); } catch { /* ignore */ }
    if (r.endpoint) { try { await fetch(r.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload) }); } catch { /* still continue with WhatsApp */ } }
    setState("done"); audio.sfx("success");
    if (r.whatsapp) { const txt = `${whatsappText}\n\n${t("name")}: ${f.name}\n${t("attending")}: ${t(f.attending)}\n${t("guests")}: ${f.attending === "no" ? 0 : f.guests}${f.meal && f.attending !== "no" ? `\n${t("meal")}: ${f.meal}` : ""}${f.message ? `\n${f.message}` : ""}`; window.open(waLink(txt, r.whatsapp), "_blank", "noopener"); }
  };
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center gap-3 rounded-3xl border border-accent/50 bg-black/25 p-10 text-center text-paper backdrop-blur">
            <LottieIcon name="heart" className="h-32 w-32" loop /><p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{t("thanks")}</p>
          </motion.div>
        ) : (
          <motion.form key="f" onSubmit={submit} noValidate className="grid gap-4 rounded-3xl border border-accent/40 bg-black/25 p-5 text-left backdrop-blur sm:p-8" initial={false}>
            <input className={field} placeholder={t("name")} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" aria-label={t("name")} />
            <input className={field} placeholder={t("phone")} value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" autoComplete="tel" aria-label={t("phone")} />
            <div role="radiogroup" aria-label={t("attending")} className="grid grid-cols-3 gap-2">
              {["yes", "maybe", "no"].map((k) => <button type="button" key={k} role="radio" aria-checked={f.attending === k} onClick={() => { set("attending", k); audio.sfx("pop"); }} className={`focus-ring rounded-xl border px-2 py-3 text-xs leading-tight transition sm:text-sm ${f.attending === k ? "border-accent bg-accent text-deep" : "border-accent/40 text-paper/80"}`}>{t(k)}</button>)}
            </div>
            {f.attending !== "no" && <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-accent/40 px-4 py-2 text-paper"><span>{t("guests")}</span>
                <span className="flex items-center gap-3"><button type="button" className="focus-ring h-8 w-8 rounded-full border border-accent/60" aria-label="-" onClick={() => set("guests", Math.max(1, f.guests - 1))}>−</button><b className="w-4 text-center">{f.guests}</b><button type="button" className="focus-ring h-8 w-8 rounded-full border border-accent/60" aria-label="+" onClick={() => set("guests", Math.min(r.maxGuests || 6, f.guests + 1))}>+</button></span></div>
              {r.meals?.length > 0 && <select className={field + " appearance-none"} value={f.meal} onChange={(e) => set("meal", e.target.value)} aria-label={t("meal")}>{r.meals.map((m) => <option key={m} className="text-black">{m}</option>)}</select>}
            </div>}
            <textarea className={field} rows={3} placeholder={t("message")} value={f.message} onChange={(e) => set("message", e.target.value)} aria-label={t("message")} />
            {err && <p role="alert" className="text-sm text-red-300">{err}</p>}
            <button className="focus-ring rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-deep transition hover:brightness-110 active:scale-95" disabled={state === "sending"}>{state === "sending" ? t("sending") : t("send")}</button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
