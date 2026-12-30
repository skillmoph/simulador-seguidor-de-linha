// Esteira: fecha sozinha em volta de duas ou mais rodas na mesma linha. São dois tipos:
// a de elos, em volta de rodas dentadas, em que a pessoa muda o número de elos; e a de borracha, uma peça só, em volta de aros sem pneu.
// Medidas em furos (8 mm), tiradas dos modelos: passo do elo, raio em que o elo corre e raio até a borracha.
import { PECAS, MM } from './pecas.js';
import { forma, chave } from './monta.js';
export const PASSO = 1.7, RELO = 2.75, RFORA = 3.9, LARG = 2; // LARG: cubinhos para cada lado do meio
/** Esteira de borracha: 36 dentes, um a cada 8 mm, e 3,2 mm de grossura. O comprimento é sempre o mesmo; ela só estica um pouco. */
export const TIRA = 36, GROSSA = .4, ESTICA = [-.035, .06], SEGURA = -.06, PESO_TIRA = 11;
/** Raio em que a esteira corre em volta da roda `t` e raio de fora, até onde ela encosta no chão. Em furos. */
export const raioE = t => PECAS[t].aro ? PECAS[t].aro / 2 / MM : RELO, foraE = t => PECAS[t].aro ? raioE(t) + GROSSA : RFORA;
const casco = p => { const s = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]), v = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), m = l => { const h = []; for (const q of l) { while (h.length > 1 && v(h.at(-2), h.at(-1), q) <= 0) h.pop(); h.push(q); } h.pop(); return h; }; return [...m(s), ...m([...s].reverse())]; };
const arcosDe = c => c.map((b, i) => { const n = c.length, a = c[(i + n - 1) % n], d = c[(i + 1) % n], a0 = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2; let da = Math.atan2(d[1] - b[1], d[0] - b[0]) - Math.PI / 2 - a0; while (da <= 1e-9) da += 2 * Math.PI; return { p: b, r: RELO, a0, da }; });
/** A volta em torno de rodas de tamanhos diferentes: em cada direção, quem manda é a roda que chega mais longe. `R`: [x, y, raio]. */
function contorno(R) {
  const T = 2 * Math.PI, m = v => (v % T + T) % T, cs = []; for (let i = 0; i < R.length; i++) for (let j = 0; j < i; j++) { const dx = R[i][0] - R[j][0], dy = R[i][1] - R[j][1], d = Math.hypot(dx, dy), k = (R[j][2] - R[i][2]) / d, f = Math.atan2(dy, dx); if (Math.abs(k) < 1) for (const s of [-1, 1]) cs.push(m(f + s * Math.acos(k))); }
  cs.sort((a, b) => a - b); const o = []; cs.forEach((a, i) => { const b = i + 1 < cs.length ? cs[i + 1] : cs[0] + T; if (b - a < 1e-9) return; const u = [Math.cos((a + b) / 2), Math.sin((a + b) / 2)]; let q = null, h = -1e9; for (const r of R) { const v = r[0] * u[0] + r[1] * u[1] + r[2]; if (v > h + 1e-9) { h = v; q = r; } } const w = o.at(-1); if (w && w.q === q) w.da += b - a; else o.push({ q, p: [q[0], q[1]], r: q[2], a0: a, da: b - a }); });
  if (o.length > 1 && o[0].q === o.at(-1).q) { const w = o.pop(); o[0].a0 = w.a0; o[0].da += w.da; } return o;
}
const pontoE = (w, a) => [w.p[0] + Math.cos(a) * w.r, w.p[1] + Math.sin(a) * w.r], total = A => A.reduce((s, w, i) => { const v = A[(i + 1) % A.length], a = pontoE(w, w.a0 + w.da), b = pontoE(v, v.a0); return s + w.r * w.da + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0);
/** Quanto o ponto está para fora (ou para dentro, negativo) da linha por onde a esteira de borracha corre. */
const fora = (R, x, y) => { let s = -1e9; for (let k = 0; k < 96; k++) { const c = Math.cos(k * Math.PI / 48), n = Math.sin(k * Math.PI / 48); let h = -1e9; for (const r of R) h = Math.max(h, r[0] * c + r[1] * n + r[2]); s = Math.max(s, x * c + y * n - h); } return s; };
/** Onde, para a frente e para trás, a esteira encosta no chão: só as rodas de baixo contam. */
export const noChaoE = e => (e.tira ? e.R.map(r => [r[0], r[1] - r[2] - GROSSA]) : e.c.map(c => [c[0], c[1] - RFORA])).filter(q => q[1] - e.baixo <= 7 / MM).map(q => q[0]);
// a de borracha: `por` diz o que falta. `longe`: não alcança; `solta`: sobra tanto que ela cai
function borracha(l, is, z) {
  const R = is.map(i => [l[i].p[0], l[i].p[1], raioE(l[i].t)]), perto = R.some((a, i) => R.some((b, j) => j < i && Math.hypot(a[0] - b[0], a[1] - b[1]) < a[2] + b[2] + .25)), arcos = perto ? [] : contorno(R), comp = perto ? 0 : total(arcos), puxa = comp / TIRA - 1, por = perto ? 'perto' : puxa > ESTICA[1] ? 'longe' : puxa < SEGURA ? 'solta' : null;
  return { is, z, tira: 1, R, c: R.map(r => [r[0], r[1]]), arcos, comp, auto: TIRA, el: TIRA, puxa, folga: 0, ok: !por, por, baixo: Math.min(...R.map(r => r[1] - r[2] - GROSSA)) };
}
/** Grupos de rodas dentadas do mesmo lado: { is: peças, z, c: centros da volta, el: elos, auto, comp, folga, ok, por, sb, arcos, baixo }. Na de borracha, `tira: 1` e `puxa`: quanto ela estica. */
export function esteiras(l) {
  const g = new Map(), A = new Map(); l.forEach((q, i) => { if (PECAS[q.t].aro && forma(q.t, q.r).eixo === 2) (A.get(q.p[2]) || A.set(q.p[2], []).get(q.p[2])).push(i); if (PECAS[q.t].dente && forma(q.t, q.r).eixo === 2) (g.get(q.p[2]) || g.set(q.p[2], []).get(q.p[2])).push(i); }); const o = [];
  for (const [z, is] of g) { if (is.length < 2 || is.some(i => l[i].se)) continue; const P = is.map(i => [l[i].p[0], l[i].p[1]]), c = casco(P), comp = c.reduce((s, q, i) => s + Math.hypot(q[0] - c[(i + 1) % c.length][0], q[1] - c[(i + 1) % c.length][1]), 0) + 2 * Math.PI * RELO, auto = Math.ceil(comp / PASSO - .3), el = l[is[0]].el ?? auto, perto = P.some((a, i) => P.some((b, j) => j < i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 5.6)), folga = el * PASSO - comp; o.push({ is, z, c, comp, auto, el, folga, sb: !!l[is[0]].sb, ok: !perto && el >= auto, por: perto ? 'perto' : el < auto ? 'curta' : null, arcos: arcosDe(c), baixo: Math.min(...c.map(q => q[1])) - RFORA }); }
  for (const [z, is] of A) if (is.length > 1 && !is.some(i => l[i].se)) o.push(borracha(l, is, z));
  return o;
}
/** Os `el` pontos onde os elos se prendem, seguindo a volta. `fase`: quantos furos a esteira já andou. `por`: em quantos pedaços cada passo se divide. */
export function volta({ arcos: A, comp, el }, fase = 0, por = 1) {
  const n = A.length, tr = []; for (let i = 0; i < n; i++) { const w = A[i], v = A[(i + 1) % n]; tr.push({ w, L: w.da * w.r }); const a = pontoE(w, w.a0 + w.da), b = pontoE(v, v.a0), L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > 1e-9) tr.push({ de: a, v: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], L }); }
  const o = [], N = el * por; for (let k = 0; k < N; k++) { let s = ((k * comp / N + fase) % comp + comp) % comp, t = 0; while (s > tr[t].L && t < tr.length - 1) s -= tr[t++].L; const q = tr[t]; o.push(q.w ? pontoE(q.w, q.w.a0 + s / q.w.r) : [q.de[0] + q.v[0] * s, q.de[1] + q.v[1] * s]); } return o;
}
/** Cubinhos por onde a esteira passa. */
export function espaco(e) {
  if (e.tira) { const v = [], X = e.R.map(r => r[0]), Y = e.R.map(r => r[1]), m = Math.max(...e.R.map(r => r[2])) + 2; for (let i = Math.floor(Math.min(...X) - m); i <= Math.max(...X) + m; i++) for (let j = Math.floor(Math.min(...Y) - m); j <= Math.max(...Y) + m; j++) { const d = fora(e.R, i, j); if (d > -.25 && d < .65) for (let z = e.z - 1; z <= e.z + 1; z++) v.push(chave(i, j, z)); } return v; }
  const o = [], x = e.c.map(q => q[0]), y = e.c.map(q => q[1]), n = e.c.length; for (let i = Math.min(...x) - 4; i <= Math.max(...x) + 4; i++) for (let j = Math.min(...y) - 4; j <= Math.max(...y) + 4; j++) { let d = 1e9, fora = false; for (let k = 0; k < n; k++) { const a = e.c[k], b = e.c[(k + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((i - a[0]) * dx + (j - a[1]) * dy) / (dx * dx + dy * dy))); d = Math.min(d, Math.hypot(i - a[0] - dx * t, j - a[1] - dy * t)); if ((i - a[0]) * dy - (j - a[1]) * dx > .01) fora = true; } if (d > 2.4 && d < 3.7 && (fora || n < 3)) for (let z = e.z - LARG; z <= e.z + LARG; z++) o.push(chave(i, j, z)); } return o;
}
