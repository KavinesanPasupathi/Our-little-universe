// Picks a performance budget once at startup. Most phones land on "low".
const ua = navigator.userAgent;
const mobile = /Android|iPhone|iPad|Mobile/i.test(ua) || window.innerWidth < 820;
const cores = navigator.hardwareConcurrency || 4;
const mem = navigator.deviceMemory || 4;
const low = (mobile && (cores < 8 || mem <= 4)) || cores <= 2;
export const tier = low
  ? { low: true, dpr: 1.5, petals: 40, sparkles: 35, confetti: 120, bursts: 3, burstN: 70, heartPts: 700, roses: 8, candles: 8, stars: 1200 }
  : { low: false, dpr: 2, petals: 120, sparkles: 90, confetti: 350, bursts: 6, burstN: 140, heartPts: 1800, roses: 16, candles: 14, stars: 3000 };
export const useDeviceTier = () => tier;
export function webglSupported() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
