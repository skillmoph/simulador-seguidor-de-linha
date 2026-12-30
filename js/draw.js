import { tileOf, MID, redutores } from './tiles.js';
import { mapa, trecho } from './traco.js';
import { roomIn } from './porta.js';
import { inRoom, roomDoors, roomCorners, plen, trace, lerK, fila, alto } from './engine.js';
const INK = '#14181d';
const path = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); };
export function cut(pts, a, b) {
  const out = []; let l = 0;
  for (let i = 1; i < pts.length; i++) { const [p, q] = [pts[i - 1], pts[i]], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d) { const s = Math.max(a, l), e = Math.min(b, l + d); if (s < e) { const f = t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; if (!out.length) out.push(f((s - l) / d)); out.push(f((e - l) / d)); } } l += d; }
  return out;
}
const stroke = (g, r) => { let a = 0; const L = plen(r.pts); for (const [p, q] of [...(r.gaps || []), [L, L]]) { const c = cut(r.pts, a, p); if (c.length > 1) { path(g, c); g.stroke(); } a = q; } };
export function tileArt(g, t) {
  g.strokeStyle = INK; g.lineWidth = 20; g.lineJoin = 'miter'; g.lineCap = 'butt';
  if (t.arms) { for (const s of t.arms) { path(g, [MID[s], [150, 150]]); g.stroke(); } g.fillStyle = INK; g.fillRect(140, 140, 20, 20); }
  else if (t.end != null) { path(g, [MID[t.end], [150, 150]]); g.stroke(); g.fillStyle = t.bar; t.end === 2 ? g.fillRect(0, 137.5, 300, 25) : g.fillRect(75, 138, 150, 24); }
  else if (t.lin) {
    t.lin.forEach((q, i) => { g.lineJoin = q.k === 'r' ? 'miter' : 'round'; let a = 0; const L = plen(q.p); for (const [, b, d] of [...t.gaps.filter(e => e[0] === i).sort((e, f) => e[1] - f[1]), [i, L, L]]) { const c = trecho(q.p, a, b); if (c.length > 1) { path(g, c); g.stroke(); } a = Math.max(a, d); } });
    g.fillStyle = INK; for (const o of mapa(t).nos) if (o.lado == null && o.r.length > 1 && !o.vazio) { g.beginPath(); g.arc(o.x, o.y, 10, 0, 7); g.fill(); }
  } else {
    (t.extra || []).forEach(p => { path(g, p); g.stroke(); });
    t.routes.forEach((r, i) => { if (t.bridge && i === 1) { g.fillStyle = '#dfe4e8'; g.fillRect(85, 0, 130, 300); g.fillStyle = '#8b97a3'; g.fillRect(85, 0, 7, 300); g.fillRect(208, 0, 7, 300); } stroke(g, r); });
  }
  g.fillStyle = '#12a150';
  for (const q of t.q || []) { const [x, y] = [[175, 125], [175, 175], [125, 175], [125, 125]][q]; g.fillRect(x - 13, y - 13, 26, 26); }
  for (const [x, y, a] of t.marks || []) if (!a) g.fillRect(x - 13, y - 13, 26, 26); else { g.save(); g.translate(x, y); g.rotate(a * Math.PI / 180); g.fillRect(-13, -13, 26, 26); g.restore(); }
}
export function elemArt(g, e, f = null) {
  if (e === 'obst') { g.fillStyle = 'rgba(20,24,29,.18)'; g.fillRect(113, 118, 86, 78); g.fillStyle = '#a8622d'; g.fillRect(108, 110, 84, 78); g.fillStyle = '#c98449'; g.fillRect(108, 110, 84, 56); g.strokeStyle = '#7d4520'; g.lineWidth = 4; g.strokeRect(110, 112, 80, 74); }
  if (e === 'lad') { // clareia para cima; setas apontam a subida; a linha continua visível
    const q = g.createLinearGradient(0, 300, 0, 0); const k = v => `rgba(20,24,29,${(.34 * (1 - v / (f?.n || 1))).toFixed(3)})`; q.addColorStop(0, k(f?.i || 0)); q.addColorStop(1, k((f?.i || 0) + 1)); g.fillStyle = q; g.fillRect(0, 0, 300, 300); g.strokeStyle = '#ff5b14'; g.lineWidth = 12; for (const x of [48, 252]) for (const y of f?.n > 1 ? [150] : [205, 150, 95]) { path(g, [[x - 24, y + 16], [x, y - 10], [x + 24, y + 16]]); g.stroke(); } }
  if (e === 'rampa') { for (const [a, b] of [[300, 150], [0, 150]]) { const q = g.createLinearGradient(0, a, 0, b); q.addColorStop(0, 'rgba(20,24,29,.3)'); q.addColorStop(1, 'rgba(20,24,29,0)'); g.fillStyle = q; g.fillRect(0, Math.min(a, b), 300, 150); } g.strokeStyle = '#8b97a3'; g.lineWidth = 5; path(g, [[0, 150], [118, 150]]); g.stroke(); path(g, [[182, 150], [300, 150]]); g.stroke(); }
  if (e === 'gang') { g.fillStyle = 'rgba(122,74,190,.15)'; g.fillRect(8, 8, 284, 284); g.fillStyle = '#7a4abe'; g.fillRect(15, 142, 105, 16); g.fillRect(180, 142, 105, 16); for (const x of [15, 269]) { g.beginPath(); g.arc(x + 8, 150, 17, 0, 7); g.fill(); } }
  if (e === 'pass') { g.fillStyle = '#c9491a'; g.fillRect(12, 128, 24, 44); g.fillRect(264, 128, 24, 44); g.fillStyle = 'rgba(232,98,38,.7)'; g.fillRect(12, 141, 276, 18); }
}
// Redutores vistos de cima: barras brancas com sombra, e a linha aparecendo por baixo.
export function redArt(g, l, on = -1) { l.forEach(([x, y, a, L, h], i) => { const e = largura(h); g.save(); g.translate(x, y); g.rotate(a * Math.PI / 180); g.fillStyle = 'rgba(20,24,29,.2)'; g.fillRect(-L / 2 + 2, e / 2 - 4, L, 8); g.fillStyle = 'rgba(255,255,255,.38)'; g.fillRect(-L / 2, -e / 2, L, e / 2); g.strokeStyle = i === on ? '#ff5b14' : '#8b97a3'; g.lineWidth = i === on ? 5 : 3.5; g.strokeRect(-L / 2, -e / 2, L, e); g.restore(); }); }
export const largura = h => 2 * Math.sqrt(169 - (13 - h) ** 2);
export function cellArt(g, track, c, floor = true, f = null) {
  const t = tileOf(track, c.t); if (floor) { g.fillStyle = '#fff'; g.fillRect(0, 0, 300, 300); }
  g.save(); g.beginPath(); g.rect(0, 0, 300, 300); g.clip(); g.translate(150, 150); g.rotate(c.r * Math.PI / 2); if (c.m) g.scale(-1, 1); g.translate(-150, -150);
  if (t) tileArt(g, t); if (c.e && c.e !== 'lad') elemArt(g, c.e); redArt(g, redutores(track, c)); g.restore();
  if (c.e === 'lad') { g.save(); g.beginPath(); g.rect(0, 0, 300, 300); g.clip(); g.translate(150, 150); g.rotate(alto(c) * Math.PI / 2); g.translate(-150, -150); elemArt(g, 'lad', f); g.restore(); }
  if (c.c) { g.fillStyle = '#f2700d'; g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(48, 48, 27, 0, 7); g.fill(); g.stroke(); }
}
export function roomArt(g, track, tr, victims) {
  const r = track.room, X = r.x * 300, Y = r.y * 300, w = r.w * 300, h = r.h * 300; g.fillStyle = '#eef3f7'; g.fillRect(X, Y, w, h);
  const c = roomCorners(track), tri = ([x, y, k], col) => { const px = X + (k === 1 || k === 2 ? w : 0), py = Y + (k >= 2 ? h : 0), sx = k === 1 || k === 2 ? -1 : 1, sy = k >= 2 ? -1 : 1; g.fillStyle = col; g.beginPath(); g.moveTo(px, py); g.lineTo(px + sx * 300, py); g.lineTo(px, py + sy * 300); g.fill(); };
  tri(c.green, '#12a150'); tri(c.red, '#d3262e'); if (r.n === 2) for (const [x, y, k] of [c.green, c.red]) { const a = k === 1 || k === 2, b = k >= 2, px = X + (a ? w - 36 : 36), py = Y + (b ? h - 36 : 36), sx = a ? -1 : 1, sy = b ? -1 : 1; g.fillStyle = '#eef3f7'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + sx * 196, py); g.lineTo(px, py + sy * 196); g.fill(); } // nível 2: caixa vazada
  g.strokeStyle = '#46525e'; g.lineWidth = 22; g.strokeRect(X + 11, Y + 11, w - 22, h - 22);
  const en = roomIn(track, tr), doors = roomDoors(track);
  for (const d of doors) {
    const isIn = en && en.x === d.x && en.y === d.y && en.s === d.s;
    g.save(); g.translate(d.x * 300 + 150, d.y * 300 + 150); g.rotate(d.s * Math.PI / 2); g.fillStyle = '#eef3f7'; g.fillRect(-125, -150, 250, 26); g.fillStyle = isIn ? '#a9b4be' : INK; g.fillRect(-125, -150, 250, 25); g.restore();
  }
  const vs = victims || [[.5, .36, 1], [.36, .6, 1], [.66, .62, 0]].map(([a, b, live]) => ({ x: X + a * w, y: Y + b * h, live, st: 'chao' }));
  for (const v of vs) if (v.st !== 'garra') ball(g, v.x, v.y, v.live);
}
const ball = (g, x, y, live) => { g.fillStyle = live ? '#c2ccd5' : INK; g.strokeStyle = live ? '#75828e' : '#000'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = live ? '#fff' : '#5a6570'; g.beginPath(); g.arc(x - 7, y - 8, 7, 0, 7); g.fill(); };
export function robotArt(g, sim) {
  g.save(); g.translate(sim.x, sim.y); g.rotate(sim.th); g.scale(1, 1);
  g.fillStyle = 'rgba(20,24,29,.2)'; g.beginPath(); g.roundRect(-52, -44, 104, 100, 18); g.fill();
  g.fillStyle = INK; for (const y of [-64, 46]) { g.beginPath(); g.roundRect(-34, y, 68, 18, 6); g.fill(); }
  g.fillStyle = '#ff5b14'; g.beginPath(); g.roundRect(-52, -48, 96, 96, 18); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-30, -24, 40, 48, 8); g.fill(); g.fillStyle = '#ff5b14'; g.fillRect(-20, -12, 20, 6); g.fillRect(-20, 6, 20, 6);
  g.fillStyle = '#26303a'; g.fillRect(52, -52, 16, 104); (sim.see || []).forEach((b, i) => { g.fillStyle = b && sim.mode === 'line' ? '#ffcf33' : '#6d7a86'; g.beginPath(); g.arc(60, -45 + i * 11.25, 4.5, 0, 7); g.fill(); });
  if (sim.carry) ball(g, 86, 0, sim.carry.live); g.restore();
}
export function board(g, track, tr, o = {}) {
  const W = track.cols * 300, H = track.rows * 300; g.fillStyle = o.floor || '#1b1e22'; g.fillRect(0, 0, W, H);
  if (!o.bare) { g.fillStyle = '#454c54'; for (let x = 0; x < track.cols; x++) for (let y = 0; y < track.rows; y++) { g.beginPath(); g.arc(x * 300 + 150, y * 300 + 150, 9, 0, 7); g.fill(); } }
  const cas = Object.entries(track.cells).map(([k, c]) => ({ ...lerK(k), c })).filter(q => !inRoom(track, q.x, q.y)), poe = q => { g.save(); g.translate(q.x * 300, q.y * 300); cellArt(g, track, q.c, true, q.c.e === 'lad' ? fila(track, q.x, q.y, q.c) : null); g.restore(); };
  cas.filter(q => !q.z).forEach(poe);
  g.strokeStyle = 'rgba(120,130,140,.22)'; g.lineWidth = 4; for (let x = 0; x <= track.cols; x++) { path(g, [[x * 300, 0], [x * 300, H]]); g.stroke(); } for (let y = 0; y <= track.rows; y++) { path(g, [[0, y * 300], [W, y * 300]]); g.stroke(); }
  if (track.room) roomArt(g, track, tr, o.victims); o.entre?.();
  const em = cas.filter(q => q.z); if (o.nivel && !o.bare) { g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 5; g.setLineDash([22, 18]); for (let x = 0; x < track.cols; x++) for (let y = 0; y < track.rows; y++) if (!inRoom(track, x, y)) g.strokeRect(x * 300 + 12, y * 300 + 12, 276, 276); g.setLineDash([]); }
  if (!em.length) return; g.save(); if (o.vidro) g.globalAlpha = .3; // nível 2: por cima, com sombra e borda
  else { g.fillStyle = 'rgba(0,0,0,.4)'; for (const q of em) g.fillRect(q.x * 300 + 16, q.y * 300 + 20, 300, 300); }
  em.forEach(poe); g.strokeStyle = '#ff5b14'; g.lineWidth = 9; for (const q of em) for (let s = 0; s < 4; s++) { if (em.some(p => p.x === q.x + [0, 1, 0, -1][s] && p.y === q.y + [-1, 0, 1, 0][s])) continue; const X = q.x * 300, Y = q.y * 300; path(g, [[[X, Y], [X + 300, Y]], [[X + 300, Y], [X + 300, Y + 300]], [[X, Y + 300], [X + 300, Y + 300]], [[X, Y], [X, Y + 300]]][s]); g.stroke(); }
  g.restore();
}
export function thumb(cv, track, w_, h_ = Math.round(w_ * .72)) {
  const ks = Object.keys(track.cells).map(k => k.split(',').map(Number)); if (track.room) { const r = track.room; ks.push([r.x, r.y], [r.x + r.w - 1, r.y + r.h - 1]); }
  const x0 = Math.min(...ks.map(k => k[0])), y0 = Math.min(...ks.map(k => k[1])), w = Math.max(...ks.map(k => k[0])) - x0 + 1, h = Math.max(...ks.map(k => k[1])) - y0 + 1;
  cv.width = w_; cv.height = h_; const g = cv.getContext('2d'), s = Math.min(cv.width / (w * 300 + 120), cv.height / (h * 300 + 120));
  g.fillStyle = '#16181b'; g.fillRect(0, 0, cv.width, cv.height); g.translate((cv.width - w * 300 * s) / 2, (cv.height - h * 300 * s) / 2); g.scale(s, s); g.translate(-x0 * 300, -y0 * 300); board(g, track, trace(track), { bare: true, floor: '#16181b' });
}
export function tileThumb(cv, track, cell, px = 128) { cv.width = cv.height = px; const g = cv.getContext('2d'); g.scale(px / 300, px / 300); cellArt(g, track, cell); }
