// Regras da OBR 2026 para ladrilhos: o que vale em cada etapa e nível, e onde cada peça pode ficar.
// Manuais: regional e estadual v1.2 (julho) e nacional v1.0 (outubro). Medidas em mm.
import { TILES, ELEMS, tileOf, redutores, MID } from './tiles.js';
import { mapa, percurso, trecho, verdes } from './traco.js';
import { DX, DY, key, lerK, inRoom, ports, plen, lad, alto } from './engine.js';
export const GAPMAX = { estadual: [100, 150], nacional: [150, 200] }, BEIRA = { estadual: 115, nacional: 100 }, NOMEP = { estadual: 'regional', nacional: 'nacional' };
const cm = v => String(Math.round(v) / 10).replace('.', ','), P0 = { etapa: 'estadual', nivel: 1 };
const reta = p => { const a = p[0], b = p.at(-1), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return p.every(q => Math.abs((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / L <= 2); };
/** Linhas do ladrilho com os gaps de cada uma, qualquer que seja o jeito em que ele foi feito. */
export const linhas = t => t.lin ? t.lin.map((q, i) => ({ p: q.p, i, g: t.gaps.filter(g => g[0] === i).map(g => [g[1], g[2]]).sort((a, b) => a[0] - b[0]) })) : t.arms ? t.arms.map(a => ({ p: [MID[a], [150, 150]], g: [] })) : t.end != null ? [{ p: [MID[t.end], [150, 150]], g: [] }] : [...t.routes.map((r, i) => ({ p: r.pts, i, g: r.gaps || [] })), ...(t.extra || []).map(p => ({ p, g: [] }))];
/** O que está fora da regra neste ladrilho. Cada item: { k, t: título, p: explicação, i, g: gap }. Lista vazia: vale na prova. */
export function foraDaRegra(t, prova = P0) {
  const o = [], max = GAPMAX[prova.etapa][prova.nivel - 1]; if (t.livre) o.push({ k: 'livre', t: 'Fora dos exemplos do manual', p: t.bridge ? 'No manual, uma linha só passa por cima da outra em ladrilhos elevados, com pilares.' : 'O manual só mostra um ou dois verdes por interseção.' });
  for (const q of linhas(t)) { const L = plen(q.p); q.g.forEach(([a, b], n) => {
    if (b - a > max + .5) o.push({ k: 'tam', t: `Gap de ${cm(b - a)} cm`, p: `O limite é ${cm(max)} cm no ${NOMEP[prova.etapa]}, nível ${prova.nivel}.`, i: q.i, n });
    const ini = n ? q.g[n - 1][1] : 0, fim = q.g[n + 1]?.[0] ?? L, a0 = Math.max(ini, a - 50), b0 = Math.min(fim, b + 50), c = trecho(q.p, a0, b0); if (c.length > 1 && !reta(c)) o.push({ k: 'curva', t: 'Gap em curva', p: 'O manual só aceita gap em linha reta, com 5 cm de reta antes dele.', i: q.i, n });
    else if (n && a - ini < 49.5) o.push({ k: 'junto', t: 'Gaps muito perto', p: `Sobram ${cm(a - ini)} cm de linha entre os dois. O manual pede 5 cm.`, i: q.i, n });
    else for (const [e, f] of [[a - ini, ini === 0 && q.p[0]], [fim - b, fim === L && q.p.at(-1)]]) if (f && e < 49.5 && !MID.some(m => Math.hypot(m[0] - f[0], m[1] - f[1]) < 9)) { o.push({ k: 'pouco', t: 'Pouca linha antes do gap', p: `São ${cm(e)} cm. O manual pede pelo menos 5 cm de reta.`, i: q.i, n }); break; }
  }); }
  if (t.lin) for (const s of mapa(t).portas) for (const [a, b] of percurso(t, s).saltos || []) { if (b - a > max + .5 && !o.some(q => q.k === 'tam' && q.b === Math.round(b - a))) o.push({ k: 'tam', b: Math.round(b - a), t: `Gap de ${cm(b - a)} cm`, p: `O limite é ${cm(max)} cm no ${NOMEP[prova.etapa]}, nível ${prova.nivel}. Aproxime as pontas das linhas.` }); else if (a < 49.5 && !o.some(q => q.k === 'pouco')) o.push({ k: 'pouco', t: 'Pouca linha antes do gap', p: `São ${cm(a)} cm. O manual pede pelo menos 5 cm de reta.` }); } // espaço em branco entre duas pontas soltas
  if (t.lin) { const G = mapa(t); for (const n of G.cruz) { const c = G.nos[n], v = (t.marks || []).filter(m => Math.hypot(m[0] - c.x, m[1] - c.y) < 55 && c.r.some(r => verdes({ marks: [m] }, c, r).some(Boolean))).length; if (v > 2) o.push({ k: 'verdes', t: `Interseção com ${v} verdes`, p: 'O manual só mostra um ou dois verdes por interseção.', no: n }); if (c.r.length > 4) o.push({ k: 'ramos', t: `Interseção com ${c.r.length} caminhos`, p: 'O manual fala em 3 ou 4 caminhos.', no: n }); } }
  return o;
}
/** O que impede o ladrilho de funcionar no simulador. */
export function defeitos(t) {
  if (!t.lin?.length) return [{ k: 'vazio', t: 'O ladrilho está em branco', p: 'Desenhe a linha até a bolinha de um dos lados.' }]; const G = mapa(t), o = []; if (!G.portas.length) return [{ k: 'porta', t: 'A linha não chega a nenhum lado', p: 'Leve a linha até a bolinha do meio de um lado do ladrilho.' }];
  for (const s of G.portas) if (G.nos.find(n => n.lado === s && n.r.length).r.length > 1) o.push({ k: 'duas', t: 'Duas linhas no mesmo lado', p: `Só uma linha pode sair ${LADO[s]}.`, lado: s });
  if (!o.length && !G.portas.some(s => !percurso(t, s).err)) { const e = percurso(t, G.portas[0]); o.push({ k: 'saida', t: 'O robô não consegue atravessar', p: e.err + '.', no: e.no }); } return o;
}
export const LADO = ['por cima', 'pela direita', 'por baixo', 'pela esquerda'];
/** Menor distância da linha até cada lado do ladrilho (0 cima, 1 direita, 2 baixo, 3 esquerda), já contando a largura da linha. */
const folgas = new WeakMap(); export const folga = t => { let f = folgas.get(t); if (!f) { const p = linhas(t).flatMap(q => q.p); f = [Math.min(...p.map(q => q[1])), 300 - Math.max(...p.map(q => q[0])), 300 - Math.max(...p.map(q => q[1])), Math.min(...p.map(q => q[0]))].map(v => v - 10); folgas.set(t, f); } return f; };
const local = (s, c) => { const l = (s - c.r + 4) % 4; return c.m ? (4 - l) % 4 : l; };
/** Avisos de lugar: linha perto da beirada da arena e obstáculo na beirada. Devolve [{ cell, k, t, p }]. */
export function avisosLugar(track, prova = P0) {
  const o = [], min = BEIRA[prova.etapa], tem = (x, y, z) => track.cells[key(x, y, z)] || lad(track.cells[key(x, y)]) || inRoom(track, x, y);
  for (const [k, c] of Object.entries(track.cells)) {
    const { x, y, z } = lerK(k), t = tileOf(track, c.t); if (!t || t.end != null || lad(c)) continue; // no chão, a beirada é o fim da arena; no andar de cima, é onde não há outro ladrilho
    const L = [0, 1, 2, 3].filter(s => { const X = x + DX[s], Y = y + DY[s]; return z ? !tem(X, Y, z) : X < 0 || Y < 0 || X >= track.cols || Y >= track.rows; }), P = ports(track, c), solta = P.length > 2 || t.bridge || t.extra?.length; // braço de interseção que vai até a beirada também conta
    if (c.e === 'obst') { if (L.some(s => !P.includes(s))) o.push({ cell: k, k: 'obst', lados: L.filter(s => !P.includes(s)), t: 'Obstáculo na beirada', p: 'Ele precisa ficar a 25 cm da beirada da arena. Leve para um ladrilho mais para dentro.' }); }
    const f = folga(t), m = Math.min(...L.filter(s => solta || !P.includes(s)).map(s => f[local(s, c)])); if (m < min - .5) o.push({ cell: k, k: 'beira', lados: L.filter(s => (solta || !P.includes(s)) && f[local(s, c)] < min - .5), t: `${t.n} perto da beirada`, p: `A linha fica a ${cm(Math.max(0, m))} cm da beirada da arena. No ${NOMEP[prova.etapa]}, o mínimo é ${cm(min)} cm.` });
  } return o;
}
/** A mesma pista com uma faixa livre a mais nos lados em que a linha ou o obstáculo estão perto da beirada da arena. */
export function folgar(track, prova = P0) {
  const l = new Set(avisosLugar(track, prova).filter(a => !/,.+,1$/.test(a.cell)).flatMap(a => a.lados)), dx = l.has(3) ? 1 : 0, dy = l.has(0) ? 1 : 0, cols = track.cols + dx + (l.has(1) ? 1 : 0), rows = track.rows + dy + (l.has(2) ? 1 : 0); if (!l.size || cols > 14 || rows > 14) return track;
  return { ...track, cols, rows, cells: Object.fromEntries(Object.entries(track.cells).map(([k, c]) => { const { x, y, z } = lerK(k); return [key(x + dx, y + dy, z), c]; })), room: track.room ? { ...track.room, x: track.room.x + dx, y: track.room.y + dy } : track.room };
}
/** Ladrilhos e elementos da pista que não valem na prova escolhida. */
export function foraDaPista(track, prova = P0) {
  const o = []; for (const [k, c] of Object.entries(track.cells)) { const t = tileOf(track, c.t); if (!t) continue; const f = foraDaRegra(t, prova); if (f.length) o.push({ cell: k, k: 'regra', t: f[0].k === 'livre' ? `${t.n}: só para treinar` : f[0].k === 'tam' && !t.custom ? `${t.n} passa do limite` : `${t.n}: ${f[0].t[0].toLowerCase() + f[0].t.slice(1)}`, p: f[0].p, livre: f[0].k === 'livre' }); if (c.e && ELEMS[c.e].livre) o.push({ cell: k, k: 'regra', t: `${ELEMS[c.e].n}: só para treinar`, p: 'O manual proíbe subir e descer no mesmo ladrilho. Use subida, trecho plano e descida.', livre: true }); if (lad(c)) { const { x, y } = lerK(k), a = alto(c); for (const [s, n] of [[a, 'Subida e descida coladas'], [(a + 2) % 4, 'Descida e subida coladas']]) if (s < 2) { const v = track.cells[key(x + DX[s], y + DY[s])]; if (lad(v) && alto(v) === (a + 2) % 4) o.push({ cell: k, k: 'regra', t: n, p: 'O manual não aceita pico nem vale na rampa. Ponha um ladrilho plano entre as duas.' }); } } if (redutores(track, c).some(r => r[4] > 10)) o.push({ cell: k, k: 'regra', t: 'Redutor alto demais', p: 'O redutor pode ter até 1 cm.' }); } return o;
}
export const livreP = (t, prova) => foraDaRegra(t, prova).length > 0;
