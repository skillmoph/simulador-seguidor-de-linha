// O projeto da equipe em pedaços pequenos: só o que mudou viaja pela internet.
// Cada parte (robo, programa, pista) vira um mapa de chave para texto. A diferença entre dois mapas é uma lista curta.
const J = JSON.stringify;
export const PARTES = ['robo', 'programa', 'pista'], NOMES = { robo: 'Montagem', programa: 'Programa', pista: 'Pista' };
export function achata(parte, d) {
  const m = new Map(); if (!d) return m;
  if (parte === 'robo') { m.set('k', J(d.kit)); d.pecas.forEach((p, i) => m.set('p' + i, J(p))); (d.cria || []).forEach((p, i) => m.set('c' + i, J(p))); /* desenhos das peças criadas */ }
  if (parte === 'programa') {
    m.set('f', J(d.f || {})); for (const k in d.t || {}) if (d.t[k] != null) m.set('t.' + k, d.t[k]);
    for (const k in d.w || {}) { const { blocks: B = {}, ...r } = d.w[k] || {}, { blocks: l = [], ...b } = B, ids = l.map((q, i) => q.id || '#' + i); l.forEach((q, i) => m.set(`w.${k}.${ids[i]}`, J(q))); m.set('w.' + k, J({ r, b, ids })); }
  }
  if (parte === 'pista') { const { cells = {}, custom = {}, ...r } = d; m.set('m', J(r)); for (const k in cells) m.set('c.' + k, J(cells[k])); for (const k in custom) m.set('u.' + k, J(custom[k])); }
  return m;
}
export function remonta(parte, m) {
  if (!m?.size) return null;
  if (parte === 'robo') { const pecas = []; for (let i = 0; m.has('p' + i); i++) pecas.push(JSON.parse(m.get('p' + i))); const cria = []; for (let i = 0; m.has('c' + i); i++) cria.push(JSON.parse(m.get('c' + i))); return { kit: JSON.parse(m.get('k')), pecas, ...(cria.length ? { cria } : {}) }; }
  if (parte === 'programa') { const d = { f: JSON.parse(m.get('f') || '{}'), t: {}, w: {} }; for (const [k, v] of m) { if (k.startsWith('t.')) d.t[k.slice(2)] = v; const q = /^w\.([a-z0-9]+)$/.exec(k); if (q) { const { r, b, ids } = JSON.parse(v); d.w[q[1]] = { ...r, blocks: { ...b, blocks: ids.map(i => m.get(`w.${q[1]}.${i}`)).filter(Boolean).map(x => JSON.parse(x)) } }; } } return d; }
  const d = { ...JSON.parse(m.get('m') || '{}'), cells: {}, custom: {} }; for (const [k, v] of m) { if (k.startsWith('c.')) d.cells[k.slice(2)] = JSON.parse(v); if (k.startsWith('u.')) d.custom[k.slice(2)] = JSON.parse(v); } return d;
}
/** O que muda de `a` para `b`: [chave] apaga; [chave, começo igual, fim igual, texto do meio, tamanho antigo] troca. */
export function diferenca(a, b) {
  const l = []; for (const k of a.keys()) if (!b.has(k)) l.push([k]);
  for (const [k, n] of b) { const v = a.get(k) ?? ''; if (v === n && a.has(k)) continue; const mx = Math.min(v.length, n.length); let i = 0, f = 0; while (i < mx && v[i] === n[i]) i++; while (f < mx - i && v[v.length - 1 - f] === n[n.length - 1 - f]) f++; l.push([k, i, f, n.slice(i, n.length - f), v.length]); }
  return l;
}
/** Aplica a diferença. Devolve null se ela não foi feita em cima deste mapa. */
export function aplica(m, l) {
  const n = new Map(m); for (const [k, i, f, t, len] of l) { if (i === undefined) { n.delete(k); continue; } const v = n.get(k) ?? ''; if (v.length !== len) return null; n.set(k, v.slice(0, i) + t + (f ? v.slice(v.length - f) : '')); } return n;
}
