// O mecanismo da montagem: eixos que atravessam furos, engrenagens que se encontram e o que cada motor move.
// Tudo aqui sai da posição das peças: quem monta não precisa dizer o que é garra, dedo ou redução.
import { PECAS, DIR, MM } from './pecas.js';
import { forma, chave, cubos, roda3, GIROS, alinha } from './monta.js';
import { esteiras, volta, raioE, RELO } from './esteira.js';
const E3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ponto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], FOLGA = .04;
const vira = (r, v) => { const m = GIROS[r]; return [0, 1, 2].map(i => m[i][0] * v[0] + m[i][1] * v[1] + m[i][2] * v[2]); }, col3 = (r, j) => [0, 1, 2].map(i => GIROS[r][i][j]);
/** Dados de uma engrenagem na montagem: centro, direção do eixo, dentes, raio e tipo. */
export function engDe(q) { const P = PECAS[q.t], f = forma(q.t, q.r); if (!P.eng) return null; const m = P.eng.o ? vira(q.r, P.eng.o) : P.dedo ? [0, 0, 0] : [0, 1, 2].map(i => (f.lim[i][0] + f.lim[i][1]) / 2), c = m.map((v, i) => v + q.p[i] + (q.ex?.[i] || 0)); return { c, a: f.eixo, f: f.dirZ & 1 ? -1 : 1, ...P.eng }; }
/** Como duas engrenagens se encontram. Devolve quanto a segunda gira quando a primeira gira 1 (com sinal, em volta das direções positivas), ou null.
 * Paralelas: a distância é a soma dos raios. A 90°: cônicas no canto certo. Rosca sem fim: um dente por volta. */
export function engrena(p, q) {
  const A = engDe(p), B = engDe(q); if (!A || !B || A.tp === 'est' || B.tp === 'est') return null; if (A.tp === 'crem' || B.tp === 'crem') return noTrilho(p, q, A, B); const d = [0, 1, 2].map(i => B.c[i] - A.c[i]), no = (A.tp === 'no') + (B.tp === 'no'), fim = (A.tp === 'fim') + (B.tp === 'fim'); if (no === 1 || fim === 2 || (no && fim)) return null;
  const con = p_ => p_.tp === 'conica'; if (A.a === B.a) { if (con(A) || con(B)) return null; if (fim || Math.abs(d[A.a]) > .1) return null; return Math.abs(Math.hypot(...d) - A.r - B.r) <= FOLGA ? { k: -A.z / B.z, tp: 'par' } : null; }
  if (fim) { // a rosca fica no plano da engrenagem, encostada nela
    const [R, G] = A.tp === 'fim' ? [A, B] : [B, A], v = [0, 1, 2].map(i => R.c[i] - G.c[i]), n = [...v]; n[R.a] = 0; if (Math.abs(v[G.a]) > .1 || Math.abs(v[R.a]) > 1.1 || Math.abs(Math.hypot(...n) - G.r - .5) > FOLGA) return null;
    const m = Math.hypot(...n), k = -ponto(cruz(E3[G.a], n.map(x => x / m)), E3[R.a]) / G.z; return { k: R === A ? k : 1 / k, tp: 'fim', trava: R === A ? 1 : 2 };
  }
  const chanfro = p_ => p_.tp === 'dupla' || con(p_); if (!(no === 2 || (chanfro(A) && chanfro(B)))) return null; const o = 3 - A.a - B.a; if (Math.abs(d[o]) > .1) return null; // os eixos precisam se cruzar
  if ((con(A) && d[A.a] * A.f < 0) || (con(B) && -d[B.a] * B.f < 0)) return null; // a cônica só tem dentes de um lado
  const sA = -d[A.a], sB = d[B.a], bom = no === 2 ? Math.abs(Math.abs(sA) - 1) < .1 && Math.abs(Math.abs(sB) - 1) < .1 : Math.abs(Math.abs(sA) - B.r - .25) <= FOLGA && Math.abs(Math.abs(sB) - A.r - .25) <= FOLGA; return bom ? { k: -A.z / B.z * Math.sign(sA) * Math.sign(sB), tp: 'cone' } : null;
}
/** Engrenagem na cremalheira: em vez de girar, ela anda. k: milímetros para cada grau da engrenagem. */
function noTrilho(p, q, A, B) {
  if (A.tp === B.tp) return null; const cr = A.tp === 'crem', [R, G, w] = cr ? [A, B, p] : [B, A, q]; if (!['reta', 'dupla'].includes(G.tp) || G.a !== R.a) return null; const X = col3(w.r, 0), Y = col3(w.r, 1), d = [0, 1, 2].map(i => G.c[i] - R.c[i]), x = ponto(d, X);
  if (Math.abs(d[R.a]) > .1 || Math.abs(ponto(d, Y) - G.r) > FOLGA || x < R.i || x > R.f) return null; const k = ponto(cruz(E3[G.a], Y.map(v => -v * G.r)), X.map(Math.abs)) * MM * Math.PI / 180; return { k: cr ? 1 / k : k, tp: 'crem' };
}
/** Quantos furos faltam ou sobram para duas engrenagens paralelas se encontrarem; null quando não estão no mesmo plano. */
export function quase(p, q) { const A = engDe(p), B = engDe(q); if (!A || !B || A.tp === 'crem' || B.tp === 'crem' || A.tp === 'est' || B.tp === 'est' || A.a !== B.a || A.tp === 'conica' || B.tp === 'conica' || A.tp === 'fim' || B.tp === 'fim' || (A.tp === 'no') !== (B.tp === 'no')) return null; const d = [0, 1, 2].map(i => B.c[i] - A.c[i]); return Math.abs(d[A.a]) > .1 ? null : Math.hypot(...d) - A.r - B.r; }
/** Onde os eixos passam: [{ e: eixo, j: peça, a: direção, o: ponto, x: furo em cruz }], um por eixo e peça. */
export function passagens(l, oc) {
  const o = []; l.forEach((q, e) => { const f = forma(q.t, q.r); if (!f.fio) return; const v = new Map(); for (const c of cubos(q)) for (const j of oc.get(chave(...c)) || []) { if (j === e) continue; const h = forma(l[j].t, l[j].r).furo(c[0] - l[j].p[0], c[1] - l[j].p[1], c[2] - l[j].p[2], f.eixo); if (!h || !alinha(q, l[j], f.eixo)) continue; const w = v.get(j); if (w) w.x ||= h.x; else v.set(j, { e, j, a: f.eixo, o: c, x: h.x }); } o.push(...v.values()); }); return o;
}
/** O cubinho está dentro do disco dentado? */
export const noDisco = (q, x, y, z) => { const g = engDe(q); if (g.tp === 'crem') return Math.abs(ponto([x - q.p[0], y - q.p[1], z - q.p[2]], col3(q.r, 1)) - 1) < .1; if (g.o && Math.abs([x, y, z][g.a] - g.c[g.a]) > .5) return false; const d = [x, y, z].map((v, i) => i === g.a ? 0 : v - g.c[i]); return Math.max(...d.map(Math.abs)) < g.r + .3; };
const MEC = q => { const P = PECAS[q.t]; return !P.dedo && !!(P.fio || P.eng || P.tipo === 'bucha' || P.tipo === 'roda'); };
/** Corpos rígidos, quem gira em volta de quem e quanto cada motor move cada um.
 * pinos: contatos de furo com furo; fora: contatos com o eixo de um motor. Devolve também os pinos que existem mesmo. */
export function mecanismo(l, { passa, pinos, eixos, cer, giro, juntas = [], cola = [] }) {
  const n = l.length, pai = Array.from({ length: 2 * n }, (_, i) => i), acha = x => { while (pai[x] !== x) x = pai[x] = pai[pai[x]]; return x; }, une = (a, b) => { a = acha(a); b = acha(b); if (a !== b) pai[Math.max(a, b)] = Math.min(a, b); }, mot = i => { const p = PECAS[l[i].t].porta; return p === 'm' || p === 's'; }, rot = i => n + i;
  const dentro = new Set(), ocupado = p => { const d = DIR[p.d], c = [0, 1, 2].map(i => Math.round(p.p[i] - d[i] / 2)); return dentro.has(chave(...c) * 3 + (p.d >> 1)) || dentro.has(chave(c[0] + d[0], c[1] + d[1], c[2] + d[2]) * 3 + (p.d >> 1)); }; for (const p of passa) for (const c of cubos(l[p.e])) dentro.add(chave(...c) * 3 + p.a);
  // o que gira junto: furo em cruz com eixo, e o que está encaixado direto no eixo de um motor
  const solto = [], tem = new Set(), contra = [], fraco = []; for (const c of cola) { if (c.rot) { une(rot(c.j), c.i); tem.add(c.j); } else une(c.i, c.j); } /* o que o arquivo do Studio diz que está preso */ for (const p of passa) if (p.x) { if (mot(p.j)) { une(rot(p.j), p.e); tem.add(p.j); } else une(p.e, p.j); } else contra.push([p.e, p.j]);
  eixos.forEach((es, i) => { if (mot(i)) for (const e of es) { if (e.a !== 'e') continue; if (e.b === 'e') { if (!forma(l[e.i].t, l[e.i].r).fio || PECAS[l[e.i].t].kit.includes('ard')) { une(rot(i), e.i); tem.add(i); } } else if (!ocupado(e)) fraco.push([i, e.i]); } }); l.forEach((_, i) => { if (mot(i)) contra.push([rot(i), i]); }); for (const j of juntas) contra.push([j.i, j.j]);
  // pinos: um furo com eixo dentro não leva pino, e ninguém põe pino entre a peça que gira com o eixo e a que segura o eixo
  const par = new Map(), junta = new Map(); for (const p of passa) { (junta.get(p.e) || junta.set(p.e, []).get(p.e)).push(p); }
  const roca = new Set(); for (const v of junta.values()) for (const a of v) for (const b of v) if (a.x && !b.x && !mot(a.j)) { roca.add(a.j * 1e4 + b.j); roca.add(b.j * 1e4 + a.j); }
  for (const [i, k] of fraco) { roca.add(i * 1e4 + k); roca.add(k * 1e4 + i); } // quem está no eixo não leva pino na carcaça do motor
  for (const p of pinos) { if (ocupado(p) || roca.has(p.i * 1e4 + p.de)) continue; const k = p.i * 1e4 + p.de; (par.get(k) || par.set(k, []).get(k)).push(p); }
  const cabe = (a, b) => { a = acha(a); b = acha(b); return a === b || !contra.some(([x, y]) => { x = acha(x); y = acha(y); return (x === a && y === b) || (x === b && y === a); }); };
  const certos = [], G = [...par.values()].map(v => ({ a: v[0].i, b: v[0].de, n: v.length, v })); for (const [i, k] of fraco) G.push({ a: rot(i), b: k, n: 1, m: i }); G.sort((x, y) => y.n - x.n);
  for (const g of G) { if (!cabe(g.a, g.b)) { if (g.v) solto.push([g.a, g.b]); else g.nao = 1; continue; } une(g.a, g.b); if (g.v) certos.push(...g.v); else tem.add(g.m); }
  const de = l.map((_, i) => acha(i)), B = new Map(); de.forEach((b, i) => (B.get(b) || B.set(b, []).get(b)).push(i)); for (let i = 0; i < n; i++) if (tem.has(i)) { const b = acha(rot(i)); if (!B.has(b)) tem.delete(i); }
  // o chão do mecanismo: onde está a central; sem ela, o maior corpo que tem motor
  let base = cer >= 0 ? de[cer] : -1; if (base < 0) for (const [b, v] of B) if (v.some(mot) && (base < 0 || v.length > B.get(base).length)) base = b; if (base < 0) return { de, base, corpos: new Map(), motores: [], pinos: certos, solto, malhas: [], dono: de };
  // juntas que giram e a árvore de quem carrega quem
  const J = []; for (const p of passa) if (!p.x && de[p.e] !== de[p.j]) J.push({ A: de[p.e], B: de[p.j], a: p.a, o: p.o }); for (const i of tem) { const R = acha(rot(i)), H = de[i], w = l[i].p; if (R !== H) J.push({ A: R, B: H, a: forma(l[i].t, l[i].r).dirZ >> 1, o: w, m: i }); }
  for (const j of juntas) if (de[j.i] !== de[j.j]) J.push({ A: de[j.i], B: de[j.j], a: j.a, o: j.o, ...(j.lin ? { lin: 1, cur: j.cur, x: j.i } : {}) });
  const linha = (x, y) => x.a === y.a && !x.lin === !y.lin && (!!x.lin || [0, 1, 2].every(i => i === x.a || x.o[i] === y.o[i])), C = new Map([[base, { pai: null }]]), f = [base]; while (f.length) { const P = f.shift(); for (const j of J) { const Q = j.A === P ? j.B : j.B === P ? j.A : null; if (Q == null || C.has(Q)) continue; C.set(Q, { pai: P, a: j.a, o: j.o, ...(j.lin ? { lin: 1, cur: j.A === Q ? j.cur : [-j.cur[1], -j.cur[0]] } : {}) }); f.push(Q); } }
  for (const j of J) { const x = C.get(j.A), y = C.get(j.B); if (!x || !y) continue; if ((x.pai === j.B && linha(x, j)) || (y.pai === j.A && linha(y, j)) || (x.pai != null && x.pai === y.pai && linha(x, j) && linha(y, j))) continue; for (const b of [x, y]) if (b.pai != null) b.duro = 1; }
  // engrenagens que se encontram
  const E = l.map((_, i) => i).filter(i => PECAS[l[i].t].eng), malhas = []; for (let i = 0; i < E.length; i++) for (let j = 0; j < i; j++) { const a = E[j], b = E[i], m = de[a] !== de[b] && engrena(l[a], l[b]); if (m) malhas.push({ a, b, ...m }); } for (const e of esteiras(l)) if (e.ok) for (let i = 1; i < e.is.length; i++) if (de[e.is[i]] !== de[e.is[0]]) malhas.push({ a: e.is[0], b: e.is[i], k: raioE(l[e.is[0]].t) / raioE(l[e.is[i]].t), tp: 'est' }); // a esteira faz as rodas girarem juntas; na de borracha, a menor gira mais
  // o eixo que gira dentro do atuador empurra a haste
  for (const p of passa) { const F = PECAS[l[p.j].t].fuso, j = F && juntas.find(j => j.lin && (j.i === p.j || j.j === p.j)); if (!j || p.a !== j.a) continue; const h = j.i === p.j ? j.j : j.i; if (de[p.e] !== de[h] && de[p.e] !== de[p.j]) malhas.push({ a: p.e, b: h, k: F.p / 360, tp: 'fuso', trava: 1 }); }
  const noEixo = i => { const c = C.get(de[i]); if (!c || c.pai == null) return false; const g = engDe(l[i]); if (!g) return true; if (g.tp === 'crem') return !!c.lin; if (c.lin) return false; return g.a === c.a && [0, 1, 2].every(k => k === g.a || Math.abs(g.c[k] - (l[i].ex?.[k] || 0) - c.o[k]) < .1); };
  const motores = []; for (const m of tem) {
    const R = acha(rot(m)), H = de[m], K = new Map(), M = { m, K, malhas: [], ef: new Map(), via: new Map() }; motores.push(M); if (R === H) { M.trava = 'preso'; continue; } const u = DIR[forma(l[m].t, l[m].r).dirZ], s = giro(m) * (u[0] + u[1] + u[2]), cr = C.get(R), ch = C.get(H); if (!cr || !ch) { M.trava = 'solto'; continue; } const b0 = cr.pai === H ? R : ch.pai === R ? H : null; if (b0 == null) { M.trava = 'eixos'; continue; } K.set(b0, b0 === R ? s : -s); M.ef.set(b0, 1); M.via.set(b0, []); const passa_ = (x, y, g, a, b) => { M.ef.set(y, (M.ef.get(x) ?? 1) * (g.tp === 'fim' || g.tp === 'fuso' ? .35 : .9)); M.via.set(y, [...(M.via.get(x) || []), [a, b, g.tp]]); };
    const rel = (x, c) => x === c ? 0 : C.get(x)?.pai === c ? K.get(x) : C.get(c)?.pai === x && K.has(c) ? -K.get(c) : undefined, poe = (x, c, v) => { if (x === c) { if (Math.abs(v) > 1e-9) M.trava = 'dentes'; return false; } if (C.get(x).pai !== c) return false; if (K.has(x)) { if (Math.abs(K.get(x) - v) > 1e-9) M.trava = 'dentes'; return false; } K.set(x, v); return true; };
    for (let mexe = true; mexe && !M.trava;) { mexe = false; for (const g of malhas) { const a = de[g.a], b = de[g.b], x = C.get(a), y = C.get(b); if (!x || !y) continue; const c = x.pai === b ? b : y.pai === a ? a : x.pai === y.pai ? x.pai : C.get(y.pai)?.pai === a ? y.pai : C.get(x.pai)?.pai === b ? x.pai : null; if (c == null) { if (K.has(a) || K.has(b)) M.trava = 'dentes'; continue; } const ka = rel(a, c), kb = rel(b, c); if (ka === undefined && kb === undefined) continue; if ((a !== c && x.pai === c && !noEixo(g.a)) || (b !== c && y.pai === c && !noEixo(g.b))) { if (ka || kb) M.trava = 'dentes'; continue; }
      if (ka !== undefined) { if ((kb === undefined || Math.abs(kb - ka * g.k) > 1e-9) && poe(b, c, ka * g.k)) { mexe = true; passa_(a, b, g, g.a, g.b); } if (kb !== undefined && Math.abs(kb - ka * g.k) > 1e-9) M.trava = 'dentes'; } else if (poe(a, c, kb / g.k)) { mexe = true; passa_(b, a, g, g.b, g.a); } if (g.trava === 2 && ka !== undefined && kb === undefined && ka) M.trava = 'fim'; if (g.trava === 1 && ka === undefined && kb) M.trava = 'fim'; if (!M.malhas.includes(g)) M.malhas.push(g); } }
    if (!M.trava && [...K.keys()].some(b => C.get(b).duro)) M.trava = 'eixos';
  }
  // cada corpo tem um motor só; o que ninguém move acompanha quem o carrega
  const dir = new Map(); for (const M of motores) { if (M.trava) continue; for (const b of M.K.keys()) if (dir.has(b)) { M.trava = 'dois'; M.com = dir.get(b).m; } if (!M.trava) for (const b of M.K.keys()) dir.set(b, M); }
  const dono = de.map(b => { let k = 60; while (k-- && C.has(b) && !dir.has(b) && C.get(b).pai != null) { const c = C.get(b), P = C.get(c.pai); b = c.pai; if (dir.has(b) && P.pai != null && linha(c, P)) b = P.pai; /* solta no mesmo eixo: não gira com ele */ } return b; }); return { de, base, corpos: C, motores, pinos: certos, solto, malhas, dono, dir };
}
/** Os corpos que o motor `M` move, prontos para o robô. Medidas em cubinhos, ainda sem deslocar para o centro do robô. */
export function corposDe(l, me, M) { return [...M.K].map(([b, k]) => { const c = me.corpos.get(b), is = l.map((_, i) => i).filter(i => me.dono[i] === b); return { b, k, ef: M.ef.get(b), via: M.via.get(b), a: c.a, o: c.o, pai: c.pai, is, ...(c.lin ? { lin: 1, cur: c.cur } : {}), fixo: c.lin ? [] : is.filter(i => MEC(l[i]) && noCentro(l[i], c)), dedo: is.some(i => !MEC(l[i])) }; }); }
// peça redonda no próprio eixo de giro: girando, ela não ocupa lugar novo
const noCentro = (q, c) => { const f = forma(q.t, q.r); if ((f.eixo ?? -1) !== c.a) return false; return [0, 1, 2].every(k => k === c.a || Math.abs((f.lim[k][0] + f.lim[k][1]) / 2 + q.p[k] - c.o[k]) < .1); };
/** Move o ponto com o corpo `c`: gira `g` graus em volta do eixo dele ou, se ele desliza, anda `g` milímetros. */
export const move = (c, g, v) => { if (c.lin) return v.map((x, i) => x + c.u[i] * g); const w = roda3(c.u, g, [v[0] - c.o[0], v[1] - c.o[1], v[2] - c.o[2]]); return [w[0] + c.o[0], w[1] + c.o[1], w[2] + c.o[2]]; };
/** Quanto o corpo anda para cada grau do motor, em graus de giro. Os que deslizam contam como um braço de 38 mm. */
export const passoDe = c => Math.abs(c.k) * (c.lin ? 1.5 : 1);
/** Posição de um ponto do corpo `j` do braço `i`: gira no próprio eixo e depois acompanha quem o carrega. `gs`: graus de cada motor. Medidas em mm, a partir do robô. */
export function leva(bs, i, j, gs, v) { for (let n = 0; n < 9; n++) { const c = bs[i].cp[j]; v = move(c, c.k * (gs[i] || 0), v); if (!c.pai) return v; [i, j] = c.pai; } return v; }
/** O contrário de `leva`: de onde o ponto veio, no corpo `j` do braço `i`. */
export function desleva(bs, i, j, gs, v) { const cs = []; for (let n = 0; n < 9; n++) { const c = bs[i].cp[j]; cs.push([c, c.k * (gs[i] || 0)]); if (!c.pai) break; [i, j] = c.pai; } for (const [c, g] of cs.reverse()) v = move(c, -g, v); return v; }
/** Faz o motor andar até bater: devolve [mínimo, máximo] em graus do motor. */
export function limites(l, oc, me, M, cs, { chao, sv }) {
  const E = cs.map(c => ({ c, u: E3[c.a], cel: [] })), pos = new Map(cs.map((c, i) => [c.b, i])), sobe = b => { const o = []; for (let k = 0; b != null && k < 60; k++) { if (pos.has(b)) o.push(pos.get(b)); b = me.corpos.get(b)?.pai; } return o; }, meu = new Set(), anda = cs.some(c => c.lin) ? cs.filter(c => c.lin || c.is.some(i => !c.fixo.includes(i))) : cs, kM = Math.max(...anda.map(passoDe)), kn = Math.min(...anda.map(passoDe)), curso = cs.filter(c => c.lin).map(c => { let [a, b] = c.cur; for (const g of me.malhas) { if (g.tp !== 'crem') continue; const r = [g.a, g.b].find(i => PECAS[l[i].t].eng.tp === 'crem'), e = r === g.a ? g.b : g.a; if (!c.is.includes(r)) continue; const R = engDe(l[r]), G = engDe(l[e]), X = col3(l[r].r, 0), x = ponto([0, 1, 2].map(i => G.c[i] - R.c[i]), X), s = X[c.a]; const v = [(x - R.f) * MM * s, (x - R.i) * MM * s].sort((p, q) => p - q); a = Math.max(a, v[0]); b = Math.min(b, v[1]); } return [c, a - 1e-6, b + 1e-6]; });
  l.forEach((q, i) => { const cd = sobe(me.dono[i]); if (!cd.length) return; meu.add(i); const c = E[cd[0]].c, so = c.b === me.dono[i] && c.fixo.includes(i), v = so ? cd.slice(1) : cd; if (!v.length) return; const cl = q.ex ? [] : PECAS[q.t].dedo && PECAS[q.t].eng ? cubos(q).filter(p => !noDisco(q, ...p)) : cubos(q); (E[cd[0]].cad ||= new Map()).set(v.join(), [...(E[cd[0]].cad.get(v.join()) || []), ...cl]); });
  const G = []; for (const e of E) for (const [k, cel] of e.cad || []) G.push({ ch: k.split(',').map(Number), cel }); if (!G.length) return [-1e6, 1e6];
  const pose = (ch, g, v) => { for (const i of ch) { const { c, u } = E[i]; v = move({ u, o: c.o, lin: c.lin }, c.k * g / (c.lin ? MM : 1), v); } return v; };
  const livre = g => { if (curso.some(([c, a, b]) => c.k * g < a || c.k * g > b)) return false; const P = G.map(({ ch, cel }) => cel.map(c => pose(ch, g, c))); for (const p of P) for (const [x, y, z] of p) { if ((y + .5) * MM - chao < 3.5) return false; if (oc.get(chave(Math.round(x), Math.round(y), Math.round(z)))?.some(i => !meu.has(i) && !l[i].ex)) return false; }
    for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) for (const a of P[i]) for (const b of P[j]) { const x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; if (x > -.8 && x < .8 && y > -.8 && y < .8 && x * x + y * y + z * z < .64) return false; } return true; };
  const ps = 3 / kM, T = sv ? 90 : Math.min(360 / kn, ps * 1500), fino = cs.length > 1 || kM !== 1, ate = s => { for (let g = ps; g <= T + 1e-9; g += ps) if (!livre(g * s)) { let a = g - ps; if (fino) for (let k = ps / 2; k > ps / 16; k /= 2) if (livre((a + k) * s)) a += k; return a * s; } return sv ? 90 * s : 1e6 * s; }; return [ate(-1), ate(1)];
}

// ---------- a bola entre os dedos ----------
const LADO_ = MM / 2;
/** Cubinhos de cada corpo do braço `i` com os motores em `gs`: [{ j, l: [[x, h, y]] }]. */
export const ondeEsta = (bs, i, gs, so) => bs[i].cp.map((c, j) => ({ j, dedo: c.dedo, l: (so ? c.cel.slice(0, c.nd) : c.cel).map(v => leva(bs, i, j, gs, v)) }));
/** Empurra a bola para fora dos cubinhos. Devolve { x: posição, preso, dedos } — preso: apertada de dois lados opostos. */
export function empurraBola(gr, x, R, eixo = 1) {
  x = [...x]; const N = new Map(); for (let k = 0; k < 14; k++) { let mexeu = false; for (const { j, l } of gr) for (const c of l) { const d = [x[0] - c[0], x[1] - c[1], x[2] - c[2]]; d[eixo] *= .35; const q = Math.hypot(...d), f = R + LADO_ - q; if (f <= .05 || q < 1) continue; const n = d.map(v => v / q); n[eixo] = 0; N.set(j, n); x = x.map((v, i) => v + n[i] * f * .7); mexeu = true; } if (!mexeu) return { x, preso: false, dedos: [...N.keys()] }; }
  // não coube: vê quem aperta de cada lado
  let pior = 0; const ns = []; for (const { j, l } of gr) for (const c of l) { const d = [x[0] - c[0], x[1] - c[1], x[2] - c[2]]; d[eixo] *= .35; const q = Math.hypot(...d), f = R + LADO_ - q; if (f > -.6) { pior = Math.max(pior, f); ns.push([j, d.map(v => v / q)]); } } let op = false; for (const [a, u] of ns) for (const [b, v] of ns) if (a !== b && u[0] * v[0] + u[1] * v[1] + u[2] * v[2] < -.35) op = true;
  return { x, preso: pior > .6, firme: op, dedos: [...new Set(ns.map(n => n[0]))] };
}
/** Tudo o que a bancada mostra de um braço: relação, força, abertura e o ponto em que os dedos se fecham. */
export function dadosDe(bs, i, l) {
  const b = bs[i], ds = b.cp.map((c, j) => ({ c, j })).filter(x => x.c.dedo), ZE = i => PECAS[l[i].t].eng.z, um = v => +v.toFixed(2), fim = x => { if (x.lin) { const r = Math.abs(x.k); return { lin: 1, r: 1, z: (x.via || []).filter(v => v[2] !== 'fuso').map(([a, c, tp]) => [ZE(a), ZE(c), tp]), rpm: b.rpm, mm: r * 360, mms: b.rpm * 6 * r, braco: 1 }; } const r = Math.abs(x.k), o = x.o, cel = x.cel.slice(0, x.nd); return { r: 1 / r, z: (x.via || []).map(([a, c, tp]) => [ZE(a), ZE(c), tp]), rpm: b.rpm * r, braco: Math.max(MM, ...cel.map(c => { const d = c.map((v, k) => (v - o[k]) * (1 - x.u[k])); return Math.hypot(...d); })) }; };
  const ps = ds.map(({ c, j }) => { const f = fim(c); return { j, ...f, T: b.T / Math.abs(c.k) * (c.ef ?? 1), F: Math.min(c.lin ? 50 : 1e9, b.T * 10 / Math.abs(c.k) * (c.ef ?? 1) / (c.lin ? 180 / Math.PI : f.braco)) }; }), trava = b.malhas.some(g => g.trava), gs = bs.map(() => 0), lim = [Math.max(b.min, -720 / Math.min(...b.cp.map(passoDe))), Math.min(b.max, 720 / Math.min(...b.cp.map(passoDe)))]; let garra = null;
  if (ds.length > 1) { // dois dedos: acha onde eles se encontram e para que lado o motor fecha
    const vao = g => { const e = [...gs]; e[i] = g; const P = ondeEsta(bs, i, e, true).filter(p => p.dedo); let m = null; for (let a = 0; a < P.length; a++) for (let c = 0; c < a; c++) for (const u of P[a].l) for (const v of P[c].l) { const d = Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]); if (!m || d < m.d) m = { d, u, v, a: P[a].j, c: P[c].j }; } return m; }, ponta = g => { const e = [...gs]; e[i] = g; const P = ds.map(({ c, j }) => { let m = null; for (const v of c.cel.slice(0, c.nd)) { const r = Math.hypot(...v.map((q, k) => (q - c.o[k]) * (1 - c.u[k]))); if (!m || r > m.r) m = { r, v }; } return leva(bs, i, j, e, m.v); }); return Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1], P[0][2] - P[1][2]); };
    const opostos = ds[0].c.k * ds[1].c.k * (ds[0].c.u.join() === ds[1].c.u.join() ? 1 : -1) < 0, s = ponta(lim[0]) < ponta(lim[1]) ? -1 : 1, gf = s < 0 ? lim[0] : lim[1]; let ga = 0, ma = -1; for (let k = 0; k <= 24; k++) { const g = lim[0] + (lim[1] - lim[0]) * k / 24; if (Math.sign(g - gf) !== -s && g !== gf) continue; const d = ponta(g); if (d > ma) { ma = d; ga = g; } } const f = vao(gf); garra = { s, fecha: gf, abre: ga, vao: Math.max(0, Math.round(ma - MM)), folga: Math.max(0, um(f.d - MM)), x: f.u.map((v, k) => (v + f.v[k]) / 2), opostos, eixo: ds[0].c.u.indexOf(1) };
  }
  return { ps, trava, garra, lim, tempo: garra ? Math.abs(garra.fecha - garra.abre) / (b.rpm * 6) : null };
}
/** Um lugar para a bola em que os dois dedos conseguem apertá-la. `fixos`: cubinhos que não se mexem. */
export function lugarDaBola(bs, i, d, R, fixos = []) {
  const b = bs[i], G = d.garra; if (!G) return null; const ds = b.cp.filter(c => c.dedo), M = [0, 1, 2].map(k => (ds[0].o[k] + ds[1].o[k]) / 2), v = M.map((m, k) => k === G.eixo ? 0 : m - G.x[k]), n = Math.hypot(...v) || 1, livre = x => fixos.every(c => Math.hypot(x[0] - c[0], x[1] - c[1], x[2] - c[2]) > R + LADO_ - 1); let bom = null, dois = null;
  // com a garra na horizontal, a bola pode ficar um pouco mais para baixo, como no chão
  for (const y of G.eixo === 1 ? [0, -4, -8, -12] : [0]) for (const t of [.6, .8, .4, 1, 1.2, .2, 1.5, 0, -.3, -.6, -.9, -1.2]) { const x0 = G.x.map((q, k) => q + v[k] / n * R * t + (k === 1 ? y : 0)); if (!livre(x0)) continue; bom ||= { x: x0 }; const r = fechaNaBola(bs, i, d, x0, R, fixos); if (r.preso && r.firme) { if (!r.dedos.includes(-1)) return { x: x0, ...r, x0 }; dois ||= { x: x0, ...r, x0 }; } } return dois || bom;
}
/** Fecha os dedos com a bola em `x` e diz onde pararam. */
export function fechaNaBola(bs, i, d, x, R, fixos = []) {
  const G = d.garra, k = Math.max(...bs[i].cp.map(passoDe)), ps = 1.5 / k, gs = bs.map(() => 0), F = fixos.length ? [{ j: -1, l: fixos.filter(c => Math.hypot(c[0] - x[0], c[1] - x[1], c[2] - x[2]) < 90 && Math.abs(c[G.eixo] - x[G.eixo]) < R + LADO_ - 1) }] : []; let g = G.abre; for (let n = 0; n < 4000; n++) { const p = g + ps * G.s; if ((G.fecha - p) * G.s < 0) return { g: G.fecha, x, preso: false }; gs[i] = p; const r = empurraBola([...ondeEsta(bs, i, gs), ...F], x, R, G.eixo); if (r.preso) return { g, x, preso: true, firme: r.firme, dedos: r.dedos }; x = r.x; g = p; } return { g, x, preso: false };
}
/** Quanto girar cada engrenagem no próprio eixo, em radianos, para os dentes entrarem nos vãos da vizinha. Só muda o desenho. */
export function fases(l) {
  const o = new Map(), E = l.map((_, i) => i).filter(i => PECAS[l[i].t].eng && !PECAS[l[i].t].dente && PECAS[l[i].t].eng.tp !== 'crem'); for (const e of esteiras(l)) if (e.ok && !e.tira) { const v = volta(e); for (const i of e.is) { const p = l[i].p, a = v.map(q => [q[0] - p[0], q[1] - p[1]]).find(d => Math.abs(Math.hypot(...d) - RELO) < .06); if (a) { const m = GIROS[l[i].r], t = Math.atan2(m[0][1] * a[0] + m[1][1] * a[1], m[0][0] * a[0] + m[1][0] * a[1]), p36 = Math.PI / 5; o.set(i, (t % p36 + p36) % p36 || 1e-6); } } } // a roda dentada para com o elo no meio de dois dentes
  const fixa = i => { const e = PECAS[l[i].t].eng; return PECAS[l[i].t].cria ? (e.fa || 0) * 2 * Math.PI / e.z : null; }; // o dente da peça criada já nasce no lugar
  if (E.length < 2) return o; const V = new Map(E.map(i => [i, []])); for (const i of E) for (const j of E) if (i !== j && engDe(l[i]).a === engDe(l[j]).a && engrena(l[i], l[j])) V.get(i).push(j);
  const loc = (q, d) => { const m = GIROS[q.r], x = m[0][0] * d[0] + m[1][0] * d[1] + m[2][0] * d[2], y = m[0][1] * d[0] + m[1][1] * d[1] + m[2][1] * d[2]; return Math.atan2(y, x); }, fr = v => v - Math.floor(v), sin = q => { const m = GIROS[q.r]; return m[0][2] + m[1][2] + m[2][2]; };
  for (const s of [...E].sort((a, b) => (PECAS[l[b].t].dedo || 0) - (PECAS[l[a].t].dedo || 0))) { if (o.has(s) || !V.get(s).length) continue; o.set(s, fixa(s) ?? 0); const f = [s]; while (f.length) { const i = f.shift(); for (const j of V.get(i)) { if (o.has(j)) continue; const A = engDe(l[i]), B = engDe(l[j]), d = B.c.map((v, k) => v - A.c[k]), pA = 2 * Math.PI / A.z, pB = 2 * Math.PI / B.z, tA = fr((loc(l[i], d) - o.get(i)) / pA), aB = loc(l[j], d.map(v => -v)), tB = fr(sin(l[j]) * (.5 - tA * sin(l[i]))); let t = aB - pB * tB; t -= Math.round(t / pB) * pB; o.set(j, fixa(j) ?? (Math.abs(t) < 1e-6 ? 0 : t)); f.push(j); } } } return o;
}
