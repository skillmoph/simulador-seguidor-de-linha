// Tudo que vem da galeria ou de arquivo passa por aqui antes de ser usado.
import { TILES, MAXRED } from './tiles.js';
import { mapa } from './traco.js';
import { eleva, inRoom } from './engine.js';
import { analisa, limpaPecas } from './oficina/monta.js';
const bad = () => { throw new Error('Essa publicação está com defeito e não pode ser aberta.'); };
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b ? v : bad(), num = (v, a, b) => typeof v === 'number' && v >= a && v <= b ? Math.round(v) : bad();
const dec = (v, a, b) => typeof v === 'number' && v >= a && v <= b ? Math.round(v * 10) / 10 : bad(), lista = (l, n) => { const q = l == null ? [] : l; if (!Array.isArray(q) || q.length > n) bad(); return q; };
const cleanRed = l => lista(l, MAXRED).map(q => [num(q?.[0], 0, 300), num(q?.[1], 0, 300), num(q?.[2], -180, 180), num(q?.[3], 20, 300), num(q?.[4], 3, 10)]);
export function cleanTile(t) {
  if (t?.lin) { // desenhado à mão, com quantas linhas a pessoa quiser
    if (!/^u[a-z0-9]{4,20}$/.test(t.id)) bad(); let n = 0; const lin = lista(t.lin, 24).map(q => { const p = lista(q?.p, 160).map(a => [dec(a?.[0], 0, 300), dec(a?.[1], 0, 300)]).filter((a, i, l) => !i || a[0] !== l[i - 1][0] || a[1] !== l[i - 1][1]); n += p.length; if (p.length < 2) bad(); return { p, k: ['r', 'c', 'l', 'o'].includes(q.k) ? q.k : 'l' }; }); if (!lin.length || n > 900) bad();
    const d = { id: t.id, n: String(t.n || 'Ladrilho').slice(0, 40), pts: [], lin, gaps: lista(t.gaps, 20).map(g => [int(g?.[0], 0, lin.length - 1), dec(g?.[1], 0, 3000), dec(g?.[2], 0, 3000)]), marks: lista(t.marks, 24).map(m => [dec(m?.[0], 0, 300), dec(m?.[1], 0, 300), ...(m[2] ? [num(m[2], -90, 90)] : [])]), bumps: cleanRed(t.bumps) }; if (mapa(d).portas.length < 1) bad(); return d;
  }
  if (!Array.isArray(t?.pts) || t.pts.length < 2 || t.pts.length > 40 || !/^u[a-z0-9]{4,20}$/.test(t.id)) bad(); const a = int(t.a, 0, 3), b = int(t.b, 0, 3), g = Array.isArray(t.gaps) ? t.gaps : []; if (a === b || g.length > 20) bad();
  return { id: t.id, n: String(t.n || 'Ladrilho').slice(0, 40), a, b, pts: t.pts.map(p => [num(p?.[0], 0, 300), num(p?.[1], 0, 300)]), gaps: g.map(q => [num(q?.[0], 0, 5000), num(q?.[1], 0, 5000)]) };
}
export function cleanTrack(t) {
  const cols = int(t?.cols, 3, 14), rows = int(t.rows, 3, 14), cells = {}, custom = {}; for (const d of Object.values(t.custom || {}).slice(0, 30)) { const c = cleanTile(d); custom[c.id] = c; }
  const en = Object.entries(t.cells || {}); if (!en.length || en.length > 392) bad();
  for (const [k, c] of en) { const m = /^(\d{1,2}),(\d{1,2})(,1)?$/.exec(k); if (!m || +m[1] >= cols || +m[2] >= rows || typeof c?.t !== 'string' || !(Object.hasOwn(TILES, c.t) || Object.hasOwn(custom, c.t))) bad(); const o = { t: c.t, r: int(c.r, 0, 3), m: c.m ? 1 : 0 }; if (c.c) o.c = 1; if (c.b) o.b = cleanRed(c.b); if (['obst', 'lomb', 'rampa', 'gang', 'pass'].includes(c.e)) o.e = c.e; if (c.e === 'lad') { if (m[3] || c.t === 'inicio') bad(); o.e = 'lad'; if (c.s != null && int(c.s, 0, 3) !== o.r) o.s = c.s; } cells[+m[1] + ',' + +m[2] + (m[3] || '')] = o; }
  for (const k in cells) if (cells[k].e === 'lad' && cells[k + ',1']) bad(); // a ladeira ocupa os dois níveis
  let room = null; if (t.room) { const r = t.room; room = { x: int(r.x, 0, 13), y: int(r.y, 0, 13), w: int(r.w, 3, 4), h: int(r.h, 3, 4), k: int(r.k || 0, 0, 11), ...(r.n === 2 ? { n: 2 } : {}) }; if (room.x + room.w > cols || room.y + room.h > rows) bad(); for (const k in cells) { const [x, y, z] = k.split(',').map(Number); if (z && inRoom({ room }, x, y)) bad(); } }
  return eleva({ v: 1, cols, rows, cells, room, custom });
}
const umWs = w => typeof w?.texto === 'string' ? { texto: w.texto.slice(0, 24000) } : w && typeof w === 'object' && !Array.isArray(w) ? w : { blocks: { languageVersion: 0, blocks: [] } };
const cleanWs = w => Array.isArray(w?.dois) ? { dois: [umWs(w.dois[0]), umWs(w.dois[1])] } : umWs(w); // programa escrito ou em blocos; com dois blocos no robô, um programa para cada
export function cleanBot(p) {
  if (p?.bot?.kit) { const l = limpaPecas(p.bot.pecas, p.bot.kit, p.bot.cria); if (!l || !p.ws || typeof p.ws !== 'object') bad(); return { ws: cleanWs(p.ws), bot: analisa(l, p.bot.kit).bot }; } // robô da oficina: as medidas são sempre recalculadas
  if (!Array.isArray(p?.bot?.cor) || !p.ws || typeof p.ws !== 'object') bad(); const n = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d, tx = s => String(s ?? 'sensor').slice(0, 14), B = p.bot;
  return { ws: p.ws, bot: { base: n(B.base, 90, 200, 130), roda: n(B.roda, 40, 90, 56), corpo: n(B.corpo, 100, 200, 130), cor: B.cor.slice(0, 6).map((s, i) => ({ id: /^c\d+$/.test(s?.id) ? s.id : 'c' + (i + 1), n: tx(s?.n), x: n(s?.x, -40, 150, 70), y: n(s?.y, -100, 100, 0) })), dist: (Array.isArray(B.dist) ? B.dist : []).slice(0, 3).map((s, i) => ({ id: /^d\d+$/.test(s?.id) ? s.id : 'd' + (i + 1), n: tx(s?.n), a: [0, 90, -90].includes(s?.a) ? s.a : 0 })) } };
}
export const cleanItem = o => ({ ...o, data: o.kind === 'pista' ? cleanTrack(o.data) : o.kind === 'ladrilho' ? cleanTile(o.data) : cleanBot(o.data) });
