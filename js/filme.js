// O filme da rodada oficial, para o VAR do Desafio: por onde o robô passou e o que aconteceu. O programa não vai junto.
// Na sala de resgate, vão também o lugar das áreas e o caminho de cada vítima (altura zero: já resgatada).
// Quem grava é o servidor, enquanto confere o envio. O site só toca. São 20 quadros por segundo.
import { calc } from './score.js';
export const PASSO = 6, QPS = 120 / PASSO;
const AB = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).filter(c => c !== '"' && c !== '\\'), VAL = new Map(AB.map((c, i) => [c, i]));
// Números em texto: guarda o quanto cada passo mudou em relação ao anterior. Andando reto quase tudo é zero, e zeros seguidos viram uma conta só.
const num = u => u < 62 ? AB[u] : AB[62 + (u - 62) % 31] + num(Math.floor((u - 62) / 31));
export function aperta(l) {
  let t = '', a = 0, b = 0, z = 0; const fecha = () => { if (z) { t += num(0) + num(z); z = 0; } };
  for (const v of l) { const d = v - (2 * a - b); b = a; a = v; if (!d) { z++; continue; } fecha(); t += num(d > 0 ? 2 * d - 1 : -2 * d); } fecha(); return t;
}
export function solta(t, max) {
  let i = 0, a = 0, b = 0; const o = [], le = () => { const c = VAL.get(t[i++]); if (c === undefined) throw Error('filme'); return c < 62 ? c : 62 + (c - 62) + 31 * le(); }, poe = d => { const v = 2 * a - b + d; b = a; a = v; if (o.length >= max || Math.abs(v) > 1e7) throw Error('filme'); o.push(v); };
  while (i < t.length) { const u = le(); if (!u) { let n = le(); if (n > max) throw Error('filme'); while (n--) poe(0); } else poe(u % 2 ? (u + 1) / 2 : -u / 2); } return o;
}
// Só entram no filme as frases do próprio juiz. O que o programa escreve ou diz fica de fora.
const FRASE = /^(Largada|Ladrilho de início|Obstáculo|Gangorra|Gap|Redutor|Rampa|Interseção|Beco sem saída|Checkpoint|Falha de progresso|Três tentativas|Avança para|Chegada|Tempo esgotado|A roda gira|O motor não tem força|Bateu|Entrou na sala|Saiu da sala|Sala de resgate|Vítima)/;
export class Filme {
  constructor(s) { this.s = s; this.k = 0; this.c = [[], [], [], []]; this.g = Object.keys(s.rel.gang); this.G = this.g.map(() => []); this.B = s.gs.map(() => []); this.V = s.sala ? s.victims.map(() => [[], [], []]) : null; this.e = []; this.l = 0; this.poe(); }
  // Chame depois de cada passo da simulação.
  tick() {
    const s = this.s; this.k++; for (; this.l < s.log.length; this.l++) { const q = s.log[this.l]; if (FRASE.test(q.m) && this.e.length < 300) this.e.push([this.k, q.k === 'ok' ? 1 : q.k === 'bad' ? 2 : 0, q.m, calc(s.score).total, s.score.falhas]); }
    if (this.k % PASSO === 0 || s.over) this.poe();
  }
  poe() { const s = this.s, r = Math.round; [s.x * 2, s.y * 2, s.th * 200, s.sf?.k ? s.sf.z : 2].forEach((v, i) => this.c[i].push(r(v))); this.g.forEach((k, i) => this.G[i].push(r(s.rel.gang[k].a * 500))); s.gs.forEach((v, i) => this.B[i].push(r(v))); this.V?.forEach((l, i) => { const v = s.victims[i]; l[0].push(r(v.x)); l[1].push(r(v.y)); l[2].push(v.st === 'salva' ? 0 : r(v.h ?? 22)); }); }
  get dados() { return { v: 1, k: this.k, c: this.c.map(aperta), g: Object.fromEntries(this.g.map((k, i) => [k, aperta(this.G[i])])), b: this.B.map(aperta), ...(this.V ? { s: { k: this.s.track.room.k || 0, v: this.V.map(l => l.map(aperta)) } } : {}), e: this.e }; }
}
// Abre um filme que veio da internet. Devolve null se ele estiver estragado.
export function abre(o) {
  try {
    const inteiro = v => Number.isInteger(v) && v >= 0 && v < 1e5; if (o?.v !== 1 || !inteiro(o.k) || o.c.length !== 4) return null; const max = Math.ceil(o.k / PASSO) + 1, le = t => { const l = solta(String(t), max); if (l.length !== max) throw Error('filme'); return l; }, [x, y, a, z] = o.c.map(le);
    const g = {}; for (const k of Object.keys(o.g || {}).slice(0, 40)) if (/^\d+,\d+(,1)?$/.test(k)) g[k] = le(o.g[k]).map(v => v / 500);
    const sala = o.s && Array.isArray(o.s.v) ? { k: Math.max(0, Math.min(11, Math.trunc(+o.s.k) || 0)), v: o.s.v.slice(0, 3).map(l => l.slice(0, 3).map(le)) } : null;
    return { sala, n: max, dur: o.k / 120, x: x.map(v => v / 2), y: y.map(v => v / 2), th: a.map(v => v / 200), z, gang: g, b: (o.b || []).slice(0, 8).map(le), e: (o.e || []).slice(0, 300).map(q => ({ t: Math.max(0, Math.min(o.k, +q[0] || 0)) / 120, k: ['', 'ok', 'bad'][q[1]] || '', m: String(q[2]).slice(0, 120), p: +q[3] || 0, f: +q[4] || 0 })) };
  } catch { return null; }
}
