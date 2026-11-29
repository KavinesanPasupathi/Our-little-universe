// Canvas-drawn textures: photos (auto-shrunk), placeholders, labels, cards, painted "dream" scenes.
import * as THREE from 'three';
import { assetUrl } from '../config/content';

export const ensureFonts = () =>
  Promise.race([
    Promise.all([document.fonts?.load('italic 600 40px "Cormorant Garamond"'), document.fonts?.load('700 40px "Playfair Display"')]).catch(() => {}),
    new Promise((r) => setTimeout(r, 2500)),
  ]);

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const SERIF = '"Cormorant Garamond", Georgia, serif';
const DISPLAY = '"Playfair Display", Georgia, serif';

function heartPath(ctx, cx, cy, s) {
  ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.35);
  ctx.bezierCurveTo(cx - s, cy - s * 0.3, cx - s * 0.5, cy - s * 0.95, cx, cy - s * 0.4);
  ctx.bezierCurveTo(cx + s * 0.5, cy - s * 0.95, cx + s, cy - s * 0.3, cx, cy + s * 0.35); ctx.closePath();
}
function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }

export function placeholderCanvas(label = '') {
  const [c, x] = mk(600, 780);
  const g = x.createLinearGradient(0, 0, 600, 780); g.addColorStop(0, '#f6b4cc'); g.addColorStop(1, '#a98bd8');
  x.fillStyle = g; x.fillRect(0, 0, 600, 780);
  x.fillStyle = 'rgba(255,255,255,.85)'; heartPath(x, 300, 330, 120); x.fill();
  x.fillStyle = '#7a2350'; x.textAlign = 'center'; x.font = `600 44px ${SERIF}`; x.fillText('Add your photo here', 300, 530);
  x.font = `500 28px ${SERIF}`; x.fillText(String(label).split('/').pop(), 300, 580);
  return c;
}

const photoCache = new Map();
export function loadPhoto(src) {
  if (photoCache.has(src)) return photoCache.get(src);
  const p = new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 1024 / Math.max(img.width, img.height)); // keep phone memory low
      const [c, x] = mk(Math.round(img.width * s), Math.round(img.height * s));
      x.drawImage(img, 0, 0, c.width, c.height); res(c);
    };
    img.onerror = () => res(placeholderCanvas(src));
    img.src = assetUrl(src);
  });
  photoCache.set(src, p); return p;
}

export function coverTexture(tex, planeAspect) { // crop-to-fill like CSS object-fit: cover
  const a = tex.image.width / tex.image.height;
  if (a > planeAspect) { tex.repeat.set(planeAspect / a, 1); tex.offset.set((1 - planeAspect / a) / 2, 0); }
  else { tex.repeat.set(1, a / planeAspect); tex.offset.set(0, (1 - a / planeAspect) / 2); }
}

export function labelCanvas(text) {
  const [c, x] = mk(1600, 200);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 84px ${DISPLAY}`;
  x.shadowColor = 'rgba(255,190,90,.9)'; x.shadowBlur = 28; x.fillStyle = '#ffe2a6'; x.fillText(text, 800, 104);
  x.shadowBlur = 0; x.fillText(text, 800, 104); return c;
}

export function cardCanvas(text) {
  const [c, x] = mk(800, 460);
  const g = x.createLinearGradient(0, 0, 800, 460); g.addColorStop(0, '#6a1d4c'); g.addColorStop(1, '#2d0b2a');
  roundRect(x, 8, 8, 784, 444, 36); x.fillStyle = g; x.fill(); x.lineWidth = 7; x.strokeStyle = '#e3b963'; x.stroke();
  x.fillStyle = '#ff8fb3'; heartPath(x, 400, 78, 26); x.fill();
  x.textAlign = 'center'; x.fillStyle = '#fff3ea';
  let size = 58, lines;
  do { x.font = `italic 600 ${size}px ${SERIF}`; lines = wrap(x, text, 640); size -= 3; } while (lines.length * size * 1.22 > 290 && size > 24);
  const lh = size * 1.22, y0 = 255 - ((lines.length - 1) * lh) / 2 + 20;
  lines.forEach((l, i) => x.fillText(l, 400, y0 + i * lh)); return c;
}

export function dreamCanvas(item) {
  const [c, x] = mk(600, 780); const k = item.kind;
  const sky = { beach: ['#ff9a8b', '#ffd6a5'], mountains: ['#3b2a6b', '#e98fb0'], city: ['#1b1040', '#c0508f'], stars: ['#0a0a2e', '#5b2a86'] }[k] || ['#3b2a6b', '#e98fb0'];
  const g = x.createLinearGradient(0, 0, 0, 780); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); x.fillStyle = g; x.fillRect(0, 0, 600, 780);
  const star = (n) => { x.fillStyle = '#fff'; for (let i = 0; i < n; i++) { x.globalAlpha = 0.4 + Math.random() * 0.6; x.beginPath(); x.arc(Math.random() * 600, Math.random() * 450, Math.random() * 2 + 0.6, 0, 7); x.fill(); } x.globalAlpha = 1; };
  if (k === 'beach') {
    x.fillStyle = '#fff1c9'; x.beginPath(); x.arc(300, 400, 90, 0, 7); x.fill();
    x.fillStyle = '#3d8fb0'; x.fillRect(0, 420, 600, 200);
    x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; for (let r = 0; r < 5; r++) { x.beginPath(); for (let i = 0; i <= 600; i += 10) x.lineTo(i, 450 + r * 30 + Math.sin(i / 25 + r) * 6); x.stroke(); }
    x.fillStyle = '#f3d9a4'; x.beginPath(); x.moveTo(0, 620); x.quadraticCurveTo(300, 560, 600, 640); x.lineTo(600, 780); x.lineTo(0, 780); x.fill();
  } else if (k === 'mountains') {
    star(60);
    [['#4a2f7a', 150, 560, 340, 330], ['#2f1d57', 410, 600, 360, 300]].forEach(([col, cx, base, w, h]) => { x.fillStyle = col; x.beginPath(); x.moveTo(cx - w / 2, base + 120); x.lineTo(cx, base - h + 120); x.lineTo(cx + w / 2, base + 120); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(cx - 40, base - h + 190); x.lineTo(cx, base - h + 120); x.lineTo(cx + 40, base - h + 190); x.fill(); });
    x.fillStyle = '#1c1038'; x.fillRect(0, 640, 600, 140);
  } else if (k === 'city') {
    star(40); x.fillStyle = '#ffe9b8'; x.beginPath(); x.arc(450, 170, 50, 0, 7); x.fill();
    for (let i = 0; i < 12; i++) { const w = 50, h = 140 + ((i * 97) % 240), px = i * 50; x.fillStyle = i % 2 ? '#1a0d35' : '#26124a'; x.fillRect(px, 700 - h, w, h + 80); x.fillStyle = '#ffd98a'; for (let wy = 700 - h + 14; wy < 690; wy += 26) for (let wx = px + 8; wx < px + 40; wx += 16) if ((wx * wy) % 3) x.fillRect(wx, wy, 7, 10); }
  } else {
    star(160); x.fillStyle = '#ff8fb3'; heartPath(x, 300, 330, 90); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(90, 120); x.quadraticCurveTo(200, 160, 330, 90); x.stroke();
    x.fillStyle = '#12102a'; x.beginPath(); x.moveTo(0, 700); x.quadraticCurveTo(300, 620, 600, 700); x.lineTo(600, 780); x.lineTo(0, 780); x.fill();
  }
  x.fillStyle = 'rgba(20,5,25,.62)'; x.fillRect(0, 640, 600, 140);
  x.fillStyle = '#ffe2a6'; x.textAlign = 'center'; x.font = `700 38px ${DISPLAY}`;
  wrap(x, item.title || '', 520).slice(0, 2).forEach((l, i) => x.fillText(l, 300, 705 + i * 44)); return c;
}

let glow;
export function glowTexture() {
  if (glow) return glow;
  const [c, x] = mk(128, 128); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); glow = new THREE.CanvasTexture(c); return glow;
}
