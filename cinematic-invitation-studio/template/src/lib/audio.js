// Audio engine: crossfading music (HTMLAudio -> WebAudio gain, works on iOS) + synthesised SFX (no files needed).
import { gsap } from "gsap";
import { store } from "./utils";

const noiseBuf = (ctx, dur) => { const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
const env = (g, t, a, peak, d) => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
const noise = (ctx, out, t, dur, { type = "bandpass", f0 = 1000, f1 = f0, q = 1, peak = 0.3, a = 0.01 } = {}) => {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, dur + 0.1); const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = ctx.createGain(); env(g, t, a, peak, dur - a); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.1);
};
const tone = (ctx, out, t, { f0 = 440, f1 = f0, dur = 0.5, type = "sine", peak = 0.2, a = 0.005 } = {}) => {
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain(); env(g, t, a, peak, dur - a); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
};
const SFX = {
  whoosh: (c, o, t) => noise(c, o, t, 0.9, { f0: 250, f1: 4200, q: 0.8, peak: 0.35, a: 0.35 }),
  seal: (c, o, t) => { noise(c, o, t, 0.12, { type: "highpass", f0: 2500, peak: 0.5 }); tone(c, o, t, { f0: 140, f1: 60, dur: 0.25, peak: 0.4 }); },
  creak: (c, o, t) => { const op = c.createOscillator(); op.type = "sawtooth"; op.frequency.setValueAtTime(70, t); op.frequency.linearRampToValueAtTime(130, t + 1.2); op.frequency.linearRampToValueAtTime(85, t + 2);
    const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500; const g = c.createGain(); env(g, t, 0.3, 0.12, 1.8); op.connect(f); f.connect(g); g.connect(o); op.start(t); op.stop(t + 2.2);
    noise(c, o, t, 2, { f0: 600, f1: 300, q: 4, peak: 0.1, a: 0.5 }); },
  boom: (c, o, t) => { tone(c, o, t, { f0: 80, f1: 32, dur: 1.6, peak: 0.7 }); noise(c, o, t, 0.8, { type: "lowpass", f0: 600, f1: 80, peak: 0.5 }); },
  paper: (c, o, t) => { for (let i = 0; i < 5; i++) noise(c, o, t + i * 0.07, 0.12, { f0: 2500 + Math.random() * 2000, q: 0.7, peak: 0.12 + Math.random() * 0.1 }); },
  page: (c, o, t) => { noise(c, o, t, 0.5, { f0: 1500, f1: 5000, q: 0.5, peak: 0.25, a: 0.2 }); },
  chime: (c, o, t) => [[880, 0], [1318.5, 0.08], [1760, 0.16], [2637, 0.26]].forEach(([f, d], i) => tone(c, o, t + d, { f0: f, dur: 1.8, peak: 0.12 / (i * 0.5 + 1) })),
  bell: (c, o, t) => [520, 1040, 1563, 2331, 3100].forEach((f, i) => tone(c, o, t, { f0: f, dur: 3.2 - i * 0.4, peak: 0.16 / (i + 1) })),
  tick: (c, o, t) => tone(c, o, t, { f0: 1800, f1: 1200, dur: 0.05, type: "square", peak: 0.04 }),
  pop: (c, o, t) => tone(c, o, t, { f0: 300, f1: 900, dur: 0.12, peak: 0.25 }),
  scratch: (c, o, t) => noise(c, o, t, 0.12, { f0: 3500, q: 1.5, peak: 0.1 }),
  sparkle: (c, o, t) => { for (let i = 0; i < 7; i++) tone(c, o, t + i * 0.06 + Math.random() * 0.03, { f0: 1800 + Math.random() * 2600, dur: 0.35, peak: 0.07 }); },
  success: (c, o, t) => [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(c, o, t + i * 0.1, { f0: f, dur: 0.6, peak: 0.16, type: "triangle" })),
  click: (c, o, t) => tone(c, o, t, { f0: 2200, f1: 1500, dur: 0.04, peak: 0.1 }),
};

class AudioEngine {
  constructor() { this.muted = store.get("inv-muted") === "1"; this.vol = 0.55; this.srcs = {}; this.els = {}; this.current = null; this.ctx = null; this.subs = new Set(); this.playing = false; }
  setup(tracks = {}, volume = 0.55) { this.srcs = tracks; this.vol = volume; }
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 1; this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    if (this.pending) { const [n, f] = this.pending; this.pending = null; this.play(n, f); }
  }
  _track(name) {
    if (this.els[name]) return this.els[name]; if (!this.srcs[name] || !this.ctx) return null;
    const el = new Audio(this.srcs[name]); el.loop = true; el.preload = "auto"; el.crossOrigin = "anonymous";
    const src = this.ctx.createMediaElementSource(el); const gain = this.ctx.createGain(); gain.gain.value = 0; src.connect(gain); gain.connect(this.master);
    el.addEventListener("error", () => { this.els[name] = null; });
    return (this.els[name] = { el, gain });
  }
  play(name, fade = 2) {
    if (!this.ctx) { this.pending = [name, fade]; return; } if (this.current === name) return; const prev = this.els[this.current]; const next = this._track(name);
    if (prev) this._fade(prev, 0, fade, () => prev.el.pause());
    this.current = name; if (!next) return; next.el.play().then(() => { this.playing = true; this._emit(); }).catch(() => {}); this._fade(next, this.vol, fade);
  }
  _fade(t, to, dur, done) { const g = t.gain.gain, now = this.ctx.currentTime; g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(to, now + dur); if (done) setTimeout(done, dur * 1000 + 50); }
  setMuted(m) { this.muted = m; store.set("inv-muted", m ? "1" : "0"); if (this.master) { const n = this.ctx.currentTime; this.master.gain.cancelScheduledValues(n); this.master.gain.setValueAtTime(this.master.gain.value, n); this.master.gain.linearRampToValueAtTime(m ? 0 : 1, n + 0.4); } this._emit(); }
  setVolume(v) { this.vol = v; const t = this.els[this.current]; if (t) this._fade(t, v, 0.2); this._emit(); }
  toggle() { this.unlock(); this.setMuted(!this.muted); }
  sfx(name, delay = 0) { if (!this.ctx || this.muted || !SFX[name]) return; try { SFX[name](this.ctx, this.master, this.ctx.currentTime + delay); } catch { /* ignore */ } }
  sub(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
  _emit() { this.subs.forEach((f) => f({ muted: this.muted, vol: this.vol, playing: this.playing })); }
}
export const audio = new AudioEngine();
export const SFX_NAMES = Object.keys(SFX);
void gsap;
