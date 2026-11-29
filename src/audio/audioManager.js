// Web Audio: music (your mp3, or a built-in soft melody) + synthesized sound effects.
// Nothing starts until begin() is called from a user tap.
import content, { assetUrl } from '../config/content';
const AC = window.AudioContext || window.webkitAudioContext;
let ctx, master, musicEl, gen, enabled = true;
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);

function ensure() {
  if (!AC) return null;
  if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = enabled ? 0.9 : 0; master.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, { type = 'sine', vol = 0.12, attack = 0.01, dest } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || master); o.start(t0); o.stop(t0 + dur + 0.05);
}
// Built-in fallback melody: gentle C-G-Am-F pad + arpeggio
function startGenerative() {
  if (gen || !ensure()) return;
  const bus = ctx.createGain(); bus.gain.value = 0.55;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600;
  bus.connect(lp); lp.connect(master);
  const prog = [[48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 53, 60, 65]];
  let step = 0, next = ctx.currentTime + 0.1;
  const id = setInterval(() => {
    while (next < ctx.currentTime + 1) {
      const ch = prog[Math.floor(step / 8) % 4];
      if (step % 8 === 0) ch.forEach((m) => tone(N(m), next, 3.6, { type: 'triangle', vol: 0.05, attack: 0.7, dest: bus }));
      tone(N(ch[[0, 2, 3, 2, 1, 3, 2, 3][step % 8]] + 12), next, 1.4, { vol: 0.05, dest: bus });
      step++; next += 0.4;
    }
  }, 250);
  gen = { id };
}
function startMusic() {
  if (musicEl) return;
  let fell = false;
  const fallback = () => { if (fell) return; fell = true; musicEl = null; startGenerative(); };
  musicEl = new Audio(assetUrl(content.music));
  musicEl.loop = true; musicEl.volume = 0.55; musicEl.muted = !enabled;
  musicEl.addEventListener('error', fallback);
  const p = musicEl.play(); if (p && p.catch) p.catch(fallback);
}

export const audio = {
  begin(withMusic) { enabled = withMusic; ensure(); if (master) master.gain.value = enabled ? 0.9 : 0; startMusic(); },
  setEnabled(on) {
    enabled = on;
    if (master) master.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.08);
    if (musicEl) musicEl.muted = !on;
  },
  isEnabled: () => enabled,
};
export const sfx = {
  chime() { if (!ensure()) return; const t = ctx.currentTime; [76, 81, 84].forEach((m, i) => tone(N(m), t + i * 0.09, 1.3, { vol: 0.07 })); },
  pop() { if (!ensure()) return; const t = ctx.currentTime; tone(N(84), t, 0.18, { vol: 0.09 }); tone(N(91), t + 0.05, 0.2, { vol: 0.06 }); },
  whoosh() {
    if (!ensure()) return;
    const t = ctx.currentTime, len = Math.floor(ctx.sampleRate * 1.4), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(250, t); f.frequency.exponentialRampToValueAtTime(2200, t + 1.2);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  },
  celebrate() {
    if (!ensure()) return; const t = ctx.currentTime;
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(N(m), t + i * 0.12, 2.2, { type: 'triangle', vol: 0.09 }));
    [0, 0.5, 1.1, 1.8].forEach((d) => { // soft "fireworks" thumps
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t + d); o.frequency.exponentialRampToValueAtTime(40, t + d + 0.4);
      g.gain.setValueAtTime(0.18, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.45); o.connect(g); g.connect(master); o.start(t + d); o.stop(t + d + 0.5);
    });
  },
};
