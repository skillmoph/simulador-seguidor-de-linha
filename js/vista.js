// Escolhe entre o palco 3D e o desenho 2D (modo leve) e cuida das fotos da galeria e da paleta.
import { tileArt, thumb, tileThumb } from './draw.js';
import { tileOf, redutores } from './tiles.js';
import { roomIn } from './porta.js';
import { inRoom, roomDoors, roomCorners, trace, alto, fila as filaLad } from './engine.js';
import { front, riscos } from './robot.js';
import { Relevo, PIVO } from './relevo.js';
let palco = null, prom = null; const ouvem = new Set();
const pref = () => { try { return localStorage.getItem('obr.vista') || 'auto'; } catch { return 'auto'; } };
export const vista = {
  get p() { return palco; }, get leve() { return pref() === '2d'; }, get fixa() { return pref() === '3d'; }, ouve(f) { ouvem.add(f); },
  liga() { // devolve o palco, ou null no modo leve ou sem 3D no aparelho
    if (pref() === '2d') return Promise.resolve(null);
    return prom ||= import('../vendor/palco.js').then(m => palco = m.criaPalco({ tileArt, tileOf, inRoom, roomDoors, roomIn, roomCorners, front, Relevo, riscos, alto, fila: filaLad, PIVO, redutores })).catch(e => { console.info('Sem 3D neste aparelho:', e?.message); return palco = null; });
  },
  async troca(m) { try { localStorage.setItem('obr.vista', m); } catch { } if (m === '2d') { palco?.solta(); palco?.tela.remove(); palco = null; prom = null; } else { prom = null; await vista.liga(); } ouvem.forEach(f => f()); },
};
// ---------- fotos, uma de cada vez, sem travar a tela ----------
const fila = [], guarda = new Map(); let rodando = false;
async function anda() {
  if (rodando) return; rodando = true; await vista.liga();
  while (fila.length) { const ini = performance.now(); while (fila.length && performance.now() - ini < 24) { const f = fila.shift(); if (f.kit && palco) await palco.pegaPecas(f.kit, f.l); if (f.cv.isConnected || f.sempre) try { f.faz(palco); } catch (e) { console.warn(e); f.faz(null); } } await new Promise(ok => setTimeout(ok, 16)); }
  rodando = false;
}
const poe = f => { fila.push(f); anda(); };
export function fotoPista(cv, track, w = 640, h = 440, claro = false) { cv.width = w; cv.height = h; poe({ cv, faz: p => p ? p.fotoPista(cv, track, trace(track), { w, h, am: [8, 6, 4, 3][p.lento], vaos: claro ? 6 : 26, claro }) : thumb(cv, track, w, h) }); }
export function fotoPeca(cv, track, c) {
  const k = JSON.stringify([c.t, c.e, c.c, c.b, track.custom?.[c.t]]), copia = o => { cv.width = o.width; cv.height = o.height; cv.getContext('2d').drawImage(o, 0, 0); }; if (guarda.has(k)) return copia(guarda.get(k));
  poe({ cv, faz: p => { if (!p) { tileThumb(cv, track, c); return; } const o = document.createElement('canvas'); p.fotoPeca(o, track, c, { am: [6, 5, 3, 2][p.lento] }); guarda.set(k, o); copia(o); } });
}
// peças e robôs da oficina
export function fotoItem(cv, t, c, kit) { const k = `peca|${t}|${c}`, copia = o => { cv.width = o.width; cv.height = o.height; cv.getContext('2d').drawImage(o, 0, 0); }; if (guarda.has(k)) return copia(guarda.get(k)); poe({ cv, kit, l: [{ t }], faz: p => { if (!p) return; const o = document.createElement('canvas'); p.fotoItem(o, t, c, { am: [6, 5, 3, 2][p.lento] }); guarda.set(k, o); copia(o); } }); }
export function fotoRobo(cv, l, kit, o = {}) { cv.width = o.w || 640; cv.height = o.h || 440; poe({ cv, kit, l, faz: p => p ? p.fotoRobo(cv, l, kit, { am: [8, 6, 4, 3][p.lento], ...o }) : o.sem?.() }); }
/** Só o robô, com o fundo transparente. Devolve o desenho, ou null no modo leve. */
export const retrato = (l, kit, o = {}) => new Promise(ok => { const cv = document.createElement('canvas'); cv.width = cv.height = o.w || 640; poe({ cv, kit, l, sempre: true, faz: p => { if (!p) return ok(null); p.fotoRobo(cv, l, kit, { am: [10, 8, 6, 4][p.lento], claro: true, az: 38, el: 16, olho: { alvo: [.1, .6, 0], dist: 7.4 }, ...o, w: cv.width, h: cv.height }); ok(cv); } }); });
export const limpaFotos = () => guarda.clear();
