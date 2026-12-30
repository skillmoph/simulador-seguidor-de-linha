// Peças criadas pelo aluno: formas somadas e furos, em milímetros. Daqui saem os cubinhos ocupados, os encaixes, o peso e os avisos.
// O desenho fica em pé na mesa: x para a frente, y para cima (0 é a mesa) e z para a direita. Os furos do kit ficam na malha de 8 mm.
// Um desenho é { v, n, tp, kit, c, mt, pr, f: [formas] }. A forma tem k (tipo), p (centro da base), e (eixo em que ela cresce: 0 x, 1 y, 2 z), a (giro nesse eixo) e as medidas.
import { PECAS, DIR } from '../oficina/pecas.js';
export const TIPOS = { garra: 'Garra', chassi: 'Chassi', suporte: 'Suporte', livre: 'Peça livre' };
/** Densidade em g/cm³. `ch`: chapa cortada a laser, sempre maciça. */
export const MATERIAIS = { pla: { n: 'PLA', d: 1.24 }, petg: { n: 'PETG', d: 1.27 }, acr: { n: 'Acrílico', d: 1.19, ch: 1 }, mdf: { n: 'MDF', d: .75, ch: 1 } };
/** Medidas de cada forma: [chave, nome, menor, maior, começo, passo]. */
export const FORMAS3 = {
  caixa: { n: 'Caixa', m: [['L', 'Comprimento', 2, 200, 40], ['W', 'Largura', 2, 200, 24], ['H', 'Altura', 1, 120, 8], ['q', 'Canto arredondado', 0, 60, 2]] },
  cil: { n: 'Cilindro', m: [['D', 'Diâmetro', 2, 200, 24], ['H', 'Altura', 1, 120, 8]] },
  tubo: { n: 'Tubo', m: [['D', 'Diâmetro', 6, 200, 32], ['E', 'Parede', 1, 40, 3], ['H', 'Altura', 1, 120, 16]] },
  arco: { n: 'Arco', m: [['D', 'Diâmetro', 10, 200, 60], ['E', 'Parede', 1, 40, 4], ['H', 'Altura', 1, 120, 40], ['A', 'Abertura do arco', 20, 340, 130, 1, '°']] },
  cunha: { n: 'Cunha', m: [['L', 'Comprimento', 2, 200, 32], ['W', 'Subida', 2, 200, 24], ['H', 'Largura', 1, 120, 16]] },
  eng: { n: 'Engrenagem', m: [['Z', 'Dentes', 8, 60, 16, 8, ''], ['H', 'Altura', 2, 40, 8]] },
  des: { n: 'Contorno', m: [['H', 'Altura', 1, 120, 8], ['q', 'Canto arredondado', 0, 40, 2]] },
  furo: { n: 'Furo do kit', m: [] },
};
/** Furos do kit. `prende` recebe pino ou parafuso; `gira` recebe o eixo do motor ou o braço do servo. */
export const FUROS = { lego: { prende: 'Pino', gira: 'Eixo em cruz' }, ard: { prende: 'Parafuso M3', gira: 'Braço do servo' } };
export const LIMITE = { formas: 40, x: 200, y: 120, z: 200, desenhos: 16, texto: 12000 };
const num = (v, a, b, d = a, p = 2) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(v * p) / p)) : d, malha = (v, y) => y ? Math.round((v - 4) / 8) * 8 + 4 : Math.round(v / 8) * 8;
function limpaForma(f, kit) {
  if (!f || !Object.hasOwn(FORMAS3, f.k) || !Array.isArray(f.p) || f.p.length !== 3) return null; const o = { k: f.k, p: [num(f.p[0], -160, 160, 0), num(f.p[1], -8, 120, 0), num(f.p[2], -160, 160, 0)], e: [0, 1, 2].includes(f.e) ? f.e : 1 }, a = ((Math.round(+f.a || 0) % 360) + 360) % 360; if (a) o.a = a;
  if (f.k === 'furo') { o.t = f.t === 'gira' ? 'gira' : 'prende'; o.p = o.p.map((v, i) => i === o.e ? v : malha(v, i === 1)); }
  else { for (const [k, , mi, ma, d, ps] of FORMAS3[f.k].m) { o[k] = num(f[k], mi, ma, d, ps === 8 || k === 'A' ? 1 : 2); if (k === 'Z') o.Z = Math.round(o.Z / 4) * 4; } if (f.o) o.o = 1; if (f.k === 'eng' && f.fa) o.fa = num(f.fa, 0, .75, 0, 4); }
  if (f.k === 'des') { if (!Array.isArray(f.pt) || f.pt.length < 3 || f.pt.length > 40) return null; o.pt = f.pt.map(p => [num(p?.[0], -160, 160, 0), num(p?.[1], -160, 160, 0)]); if (area(o.pt) < 0) o.pt.reverse(); if (Math.abs(area(o.pt)) < 4) return null; }
  if (f.m) o.m = 1; const rp = []; for (const r of (Array.isArray(f.rp) ? f.rp : []).slice(0, 2)) { const n = Math.round(num(r?.[0], 1, 24, 1)); if (n < 2) continue; if (r[1] === 'g') rp.push([n, 'g', num(r[2], -180, 180, 30, 1), num(r[3], -160, 160, 0), num(r[4], -160, 160, 0)]); else rp.push([n, ...[1, 2, 3].map(i => { const v = num(r[i], -100, 100, 0); return f.k === 'furo' && i - 1 !== o.e ? Math.round(v / 8) * 8 : v; })]); } if (rp.length) o.rp = rp; void kit; return o;
}
const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % p.length]; s += a * d - c * b; } return s / 2; };
/** O que vem de fora passa por aqui. Devolve o desenho limpo, ou null. */
export function limpaDesenho(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.f) || !d.f.length || d.f.length > LIMITE.formas) return null; const kit = d.kit === 'ard' ? 'ard' : 'lego', f = d.f.map(q => limpaForma(q, kit)); if (f.some(q => !q) || f.every(q => q.o || q.k === 'furo')) return null;
  const mt = Object.hasOwn(MATERIAIS, d.mt) ? d.mt : 'pla'; return { v: 1, n: String(d.n || 'Peça').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 24) || 'Peça', tp: Object.hasOwn(TIPOS, d.tp) ? d.tp : 'livre', kit, c: Number.isInteger(d.c) && d.c >= 0 && d.c < 10 ? d.c : 8, mt, pr: MATERIAIS[mt].ch ? 100 : [15, 20, 40, 100].includes(d.pr) ? d.pr : 20, f };
}
// ---------- onde há plástico ----------
const U0 = [[0, 1, 0], [1, 0, 0], [1, 0, 0]], V0 = [[0, 0, 1], [0, 0, -1], [0, 1, 0]], W0 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], esc = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], rad = Math.PI / 180;
/** Todas as cópias de uma forma: { p, U, V, W }, com a repetição e o espelho já feitos. */
export function copias(f) {
  const c = Math.cos((f.a || 0) * rad), s = Math.sin((f.a || 0) * rad), u = U0[f.e], v = V0[f.e]; let l = [{ p: [...f.p], U: u.map((x, i) => c * x + s * v[i]), V: v.map((x, i) => c * x - s * u[i]), W: [...W0[f.e]] }];
  for (const r of f.rp || []) l = l.flatMap(q => Array.from({ length: r[0] }, (_, i) => { if (r[1] !== 'g') return { ...q, p: q.p.map((x, k) => x + r[k + 1] * i) }; const g = r[2] * i * rad, C = Math.cos(g), S = Math.sin(g), G = ([x, y, z]) => [x * C + z * S, y, z * C - x * S], [a, y, b] = G([q.p[0] - r[3], q.p[1], q.p[2] - r[4]]); return { p: [a + r[3], y, b + r[4]], U: G(q.U), V: G(q.V), W: G(q.W) }; }));
  if (f.m) l = l.flatMap(q => Math.abs(q.p[2]) < .01 && f.k === 'furo' ? [q] : [q, vira(q)]); return l;
}
const vira = q => ({ p: [q.p[0], q.p[1], -q.p[2] + 0], U: [q.U[0], q.U[1], -q.U[2] + 0], V: [q.V[0], q.V[1], -q.V[2] + 0], W: [q.W[0], q.W[1], -q.W[2] + 0], esp: q.esp ? 0 : 1 });
/** As cópias de uma forma no desenho `d`, que pode estar no espelho. */
export const copiasDe = (d, f) => d.z ? copias(f).map(vira) : copias(f);
const noPoli = (P, x, y) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if ((b > y) !== (e > y) && x < (c - a) * (y - b) / (e - b) + a) d = !d; } return d; };
/** Teste de dentro ou fora de uma forma, nas medidas dela: u e v na base, w na altura. */
const TESTE = {
  caixa: f => { const a = f.L / 2, b = f.W / 2, q = Math.min(f.q || 0, a, b); return (u, v) => { u = Math.abs(u); v = Math.abs(v); if (u > a || v > b) return false; const x = u - a + q, y = v - b + q; return x <= 0 || y <= 0 || x * x + y * y <= q * q; }; },
  cil: f => { const r = f.D * f.D / 4; return (u, v) => u * u + v * v <= r; }, tubo: f => { const r = f.D * f.D / 4, i = Math.max(0, f.D / 2 - f.E) ** 2; return (u, v) => { const q = u * u + v * v; return q <= r && q >= i; }; },
  arco: f => { const r = f.D * f.D / 4, i = Math.max(0, f.D / 2 - f.E) ** 2, c = f.A / 2 * rad; return (u, v) => { const q = u * u + v * v; return q <= r && q >= i && Math.abs(Math.atan2(v, u)) <= c; }; },
  cunha: f => (u, v) => { const x = u / f.L + .5, y = v / f.W + .5; return x >= 0 && y >= 0 && x + y <= 1; }, eng: f => { const r = (f.Z / 2) ** 2; return (u, v) => u * u + v * v <= r; }, des: f => (u, v) => noPoli(f.pt, u, v),
};
/** Meia largura da forma na base, para saber até onde ela vai. */
const alcanceUV = f => f.k === 'caixa' || f.k === 'cunha' ? [f.L / 2, f.W / 2] : f.k === 'eng' ? [f.Z / 2 + 1, f.Z / 2 + 1] : f.k === 'des' ? [Math.max(...f.pt.map(p => Math.abs(p[0]))), Math.max(...f.pt.map(p => Math.abs(p[1])))] : f.k === 'furo' ? [2.5, 2.5] : [f.D / 2, f.D / 2];
export function limites(f, c) { const [a, b] = alcanceUV(f), H = f.k === 'furo' ? 0 : f.H; return [0, 1, 2].map(i => { const w = c.W[i] * H; let m0 = -Math.abs(c.U[i]) * a - Math.abs(c.V[i]) * b, m1 = -m0; if (f.k === 'des') { const v = f.pt.map(p => p[0] * c.U[i] + p[1] * c.V[i]); m0 = Math.min(...v); m1 = Math.max(...v); } else if (f.k === 'arco') { const v = Array.from({ length: 33 }, (_, k) => { const g = (k / 32 - .5) * f.A * rad; return [f.D / 2, f.D / 2 - f.E].map(r => r * (Math.cos(g) * c.U[i] + Math.sin(g) * c.V[i])); }).flat(); m0 = Math.min(...v) - .2; m1 = Math.max(...v) + .2; } return [c.p[i] + m0 + Math.min(0, w), c.p[i] + m1 + Math.max(0, w)]; }); }
const instancias = (d, l) => l.flatMap(f => copiasDe(d, f).map(c => ({ f, t: TESTE[f.k](f), H: f.H, bb: limites(f, c), pu: esc(c.p, c.U), pv: esc(c.p, c.V), pw: esc(c.p, c.W), ...c })));
const em = (q, x, y, z) => { const b = q.bb; if (x < b[0][0] || x > b[0][1] || y < b[1][0] || y > b[1][1] || z < b[2][0] || z > b[2][1]) return false; const w = x * q.W[0] + y * q.W[1] + z * q.W[2] - q.pw; return w >= 0 && w <= q.H && q.t(x * q.U[0] + y * q.U[1] + z * q.U[2] - q.pu, x * q.V[0] + y * q.V[1] + z * q.V[2] - q.pv); };
/** Prepara o desenho: sólidos, furos livres, furos do kit com o trecho de plástico que cada um atravessa, e a caixa que contém tudo. */
export function prepara(d) {
  const so = instancias(d, d.f.filter(f => !f.o && f.k !== 'furo')), fu = instancias(d, d.f.filter(f => f.o)), bb = [0, 1, 2].map(i => [Math.min(...so.map(q => q.bb[i][0])), Math.max(...so.map(q => q.bb[i][1]))]), solido = (x, y, z) => so.some(q => em(q, x, y, z)), cheio = (x, y, z) => solido(x, y, z) && !fu.some(q => em(q, x, y, z)), kit = [], vistos = new Set();
  d.f.forEach((f, i) => { if (f.k !== 'furo') return; for (const c of copiasDe(d, f)) { // na linha do furo, acha o pedaço de plástico mais perto do ponto
    const e = f.e, k = [e, ...c.p.map((v, j) => j === e ? '' : v)].join(), P = [...c.p]; let m = null, a = null; for (let t = Math.floor(bb[e][0]) - .5; t <= bb[e][1] + 1.5; t++) { P[e] = t; const s = cheio(...P); if (s && a == null) a = t - .5; if (!s && a != null) { const l = c.p[e] < a ? a - c.p[e] : c.p[e] > t - .5 ? c.p[e] - t + .5 : 0; if (!m || l < m.l) m = { a, b: t - .5, l }; a = null; } }
    if (!m || m.l > 12) { kit.push({ i, e, t: f.t, p: c.p, fora: 1 }); continue; } const id = k + '|' + m.a; if (vistos.has(id)) continue; vistos.add(id); const base = e === 1 ? 0 : -4, c0 = Math.floor((m.a + 1.5 - base) / 8), c1 = Math.max(c0, Math.ceil((m.b - 1.5 - base) / 8) - 1); kit.push({ i, e, t: f.t, p: c.p, a: f.a || 0, U: c.U, V: c.V, de: m.a, ate: m.b, c0, c1, ...(c.esp ? { esp: 1 } : {}) }); } });
  // no LEGO, o pino precisa de 8 mm: placa mais fina ganha um reforço redondo em volta do furo
  for (const h of kit) if (!h.fora) { const base = h.e === 1 ? 0 : -4, z0 = base + h.c0 * 8, z1 = base + (h.c1 + 1) * 8; h.z0 = z0; h.z1 = z1; if (d.kit === 'lego' && (h.de > z0 + .6 || h.ate < z1 - .6)) h.ref = 1; }
  return { so, fu, kit, bb, cheio };
}
// ---------- cubinhos, encaixes e peso ----------
const GIRO = { 0: ([x, y, z]) => [y, z, x], 1: ([x, y, z]) => [x, -z + 0, y], 2: v => v }; /** O eixo do motor precisa ficar em z na oficina: a peça deita conforme o furo que gira. */
export const eixoDe = d => (d.f.find(f => f.k === 'furo' && f.t === 'gira') || d.f.find(f => f.k === 'eng' && !f.o))?.e ?? 2;
/** Leva um ponto do desenho (mm) para as medidas da oficina (cubinhos). */
export const paraOficina = (d, [x, y, z]) => GIRO[eixoDe(d)]([x / 8, y / 8 - .5, z / 8]);
const P2 = 2; // passo da amostra, em mm
export function mede(d) {
  const { so, fu, kit, bb, cheio } = prepara(d), G = GIRO[eixoDe(d)], av = [], diz = (m, g = 0, i = null) => av.some(a => a.m === m) || av.push({ m, g, ...(i != null ? { i } : {}) }), i0 = bb.map((b, k) => Math.floor((b[0] + (k === 1 ? 0 : 4)) / 8)), i1 = bb.map((b, k) => Math.ceil((b[1] + (k === 1 ? 0 : 4)) / 8) - 1), n = i0.map((a, k) => (i1[k] - a + 1) * 4), o = i0.map((a, k) => a * 8 - (k === 1 ? 0 : 4) + P2 / 2), tam = n[0] * n[1] * n[2]; void so; void fu;
  const dim = bb.map(b => b[1] - b[0]); if (dim[0] > LIMITE.x + 8 || dim[1] > LIMITE.y + 8 || dim[2] > LIMITE.z + 8 || tam > 4e6) return { erro: `A peça ficou grande demais: o máximo é ${LIMITE.x} × ${LIMITE.z} mm, com ${LIMITE.y} mm de altura` };
  const g = new Uint8Array(tam), at = (a, b, c) => (a * n[1] + b) * n[2] + c, cil = kit.filter(h => !h.fora).map(h => ({ h, r: h.ref ? 3.9 : 0 })); const dentro = (x, y, z) => { let v = cheio(x, y, z); const q = [x, y, z]; for (const { h, r } of cil) { const w = q[h.e]; if (w < h.z0 || w > h.z1) continue; let s = 0; for (let k = 0; k < 3; k++) if (k !== h.e) s += (q[k] - h.p[k]) ** 2; if (s > 16) continue; if (r && s < r * r) v = true; if (s < 5.6) return false; } return v; };
  for (let a = 0; a < n[0]; a++) for (let b = 0; b < n[1]; b++) for (let c = 0; c < n[2]; c++) if (dentro(o[0] + a * P2, o[1] + b * P2, o[2] + c * P2)) g[at(a, b, c)] = 1;
  // peso: a casca é maciça e o miolo segue o preenchimento
  let vol = 0, cheias = 0, fina = 0, m = [0, 0, 0]; const viz = [at(1, 0, 0), at(0, 1, 0), at(0, 0, 1)], pr = d.pr / 100, D = MATERIAIS[d.mt].d; for (let a = 0; a < n[0]; a++) for (let b = 0; b < n[1]; b++) for (let c = 0; c < n[2]; c++) { const i = at(a, b, c), L = [[a, n[0]], [b, n[1]], [c, n[2]]].map(([q, N], k) => [q > 0 && g[i - viz[k]], q < N - 1 && g[i + viz[k]]]), bo = g[i] ? L.some(([p, q]) => !p || !q) : L.some(([p, q]) => p || q); if (!g[i] && !bo) continue; let fr = 1; if (bo) { fr = 0; for (let k = 0; k < 8; k++) if (dentro(o[0] + a * P2 + (k & 1 ? .5 : -.5), o[1] + b * P2 + (k & 2 ? .5 : -.5), o[2] + c * P2 + (k & 4 ? .5 : -.5))) fr += .125; } if (!fr) continue; const w = fr * (bo ? .62 + .38 * pr : pr); vol += fr; cheias += w; if (g[i]) L.forEach(([p, q], k) => { if (p || q) return; const v = [o[0] + a * P2, o[1] + b * P2, o[2] + c * P2]; let e = 0; for (const s of [1, -1]) for (let x = .2; x < 2.2; x += .2) { const y = [...v]; y[k] += s * x; if (!dentro(...y)) break; e += .2; } if (e < 1.5) fina++; }); m = [m[0] + (o[0] + a * P2) * w, m[1] + (o[1] + b * P2) * w, m[2] + (o[2] + c * P2) * w]; }
  const nv = vol; vol *= P2 ** 3; const peso = cheias * P2 ** 3 * D / 1000; if (!vol) return { erro: 'Os furos tiraram a peça inteira' };
  // pedaços soltos
  { const v = new Uint8Array(tam); let partes = 0, maior = 0; for (let i = 0; i < tam; i++) { if (!g[i] || v[i]) continue; let q = 0; const f = [i]; v[i] = 1; while (f.length) { const j = f.pop(); q++; const c = j % n[2], b = Math.floor(j / n[2]) % n[1], a = Math.floor(j / n[2] / n[1]); for (let x = Math.max(0, a - 1); x <= Math.min(n[0] - 1, a + 1); x++) for (let y = Math.max(0, b - 1); y <= Math.min(n[1] - 1, b + 1); y++) for (let z = Math.max(0, c - 1); z <= Math.min(n[2] - 1, c + 1); z++) { const k = at(x, y, z); if (g[k] && !v[k]) { v[k] = 1; f.push(k); } } } if (q > 3) partes++; maior = Math.max(maior, q); } if (partes > 1) diz(`A peça está em ${partes} pedaços separados: encoste uma forma na outra`, 1); }
  if (fina > nv * .06) diz('Há uma parede com menos de 2 mm: ela quebra fácil');
  // cubinhos com pelo menos um quarto de plástico
  const cel = [], tem = new Set(), K = (a, b, c) => a + ',' + b + ',' + c, poe = (a, b, c) => { const k = K(a, b, c); if (!tem.has(k)) { tem.add(k); cel.push([a, b, c]); } }; for (let a = 0; a < n[0]; a += 4) for (let b = 0; b < n[1]; b += 4) for (let c = 0; c < n[2]; c += 4) { let s = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) s += g[at(a + i, b + j, c + k)]; if (s >= 16) poe(i0[0] + a / 4, i0[1] + b / 4, i0[2] + c / 4); }
  const casa = (h, c) => { const q = [Math.round(h.p[0] / 8), Math.round((h.p[1] - 4) / 8), Math.round(h.p[2] / 8)]; q[h.e] = c; return q; }; for (const h of kit) if (!h.fora) for (let c = h.c0; c <= h.c1; c++) poe(...casa(h, c));
  // encaixes: nas duas pontas de cada furo do kit
  const enc = [], x = [], passa = [], dir = v => DIR.findIndex(q => q[0] === v[0] && q[1] === v[1] && q[2] === v[2]); let eixo = 0; for (const h of kit) { if (h.fora) { if (!kit.some(q => q.i === h.i && !q.fora)) diz('Há um furo do kit fora do plástico', 0, h.i); continue; } for (let c = h.c0; c <= h.c1; c++) { const q = G(casa(h, c)), a = dir(G([0, 1, 2].map(i => +(i === h.e)))) >> 1; if (h.t === 'gira') x.push([...q, a]); else passa.push([...q, a]); } if (h.t === 'gira' && d.kit === 'lego') continue; for (const s of [1, -1]) { const v = [0, 1, 2].map(i => i === h.e ? s : 0), q = casa(h, s > 0 ? h.c1 : h.c0); if (tem.has(K(q[0] + v[0], q[1] + v[1], q[2] + v[2]))) continue; enc.push([...G(q), dir(G(v)), h.t === 'gira' ? (eixo = 1, 'e') : 'p']); } }
  if (!kit.some(h => !h.fora)) diz('Sem um furo do kit, a peça não prende em nada'); for (const h of kit) if (!h.fora) { let f = 0; const R = d.kit === 'lego' ? 3.9 : h.t === 'gira' ? 5 : 3, q = [...h.p]; q[h.e] = (h.de + h.ate) / 2; const o2 = [0, 1, 2].filter(k => k !== h.e); for (let k = 0; k < 8; k++) { const r = [...q]; r[o2[0]] += Math.cos(k * Math.PI / 4) * R; r[o2[1]] += Math.sin(k * Math.PI / 4) * R; if (!cheio(...r)) f++; } if (f > 3 && !h.ref) diz('Há um furo na beirada: deixe mais plástico em volta dele', 0, h.i); }
  const E0 = d.f.find(f => f.k === 'eng' && !f.o && !f.rp), E = E0 && { ...E0, p: copiasDe(d, E0)[0].p, fa: ((E0.fa || 0) + (d.z ? .5 : 0)) % 1 }, engs = E && E.p.every((v, i) => i === E.e || Math.abs(v - malha(v, i === 1)) < .1); if (E && !engs) diz('A engrenagem está fora da malha: ponha o centro dela num furo do kit', 0, d.f.indexOf(E0)); const ec = engs && [0, 1, 2].map(i => i === E.e ? Math.floor((E.p[i] + E.H / 2 + (i === 1 ? 0 : 4)) / 8) : i === 1 ? Math.round((E.p[i] - 4) / 8) : Math.round(E.p[i] / 8));
  return { cel: cel.map(G), enc, x, passa, eixo, eng: engs && E.e === eixoDe(d) ? { z: E.Z, r: E.Z / 16, tp: 'reta', o: G(ec), fa: E.fa || 0 } : null, vol, peso, dim, cm: m.map(v => v / cheias), kit, av, bb };
}
// ---------- registro: a peça criada passa a existir na oficina ----------
function resumo(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
/** O mesmo desenho visto no espelho (z: 1 vira tudo de lado). Os dentes andam meio passo, para um dedo engrenar no outro. */
export const espelhado = d => ({ ...d, n: `${d.n} (espelho)`.slice(0, 34), z: d.z ? 0 : 1 });
export const idDe = d => '$' + resumo(JSON.stringify([d.n, d.tp, d.kit, d.mt, d.pr, d.f]));
/** Põe o desenho (já limpo) na lista de peças. Devolve o identificador, ou null se a peça não serve. */
export function registra(d) {
  const id = idDe(d); if (PECAS[id]) { for (const i of [id, id + 'm']) if (PECAS[i]) { PECAS[i].ds = d; PECAS[i].cp = d.c; } return id; } const A = mede(d); if (A.erro || A.av.some(a => a.g)) return null; const esp = espelhado(d), B = mede(esp), cz = l => l.map(String).sort().join('|'), igual = cz(A.cel) === cz(B.cel) && cz(A.enc) === cz(B.enc) && cz(A.x) === cz(B.x) && !A.eng, sim = eixoDe(d) === 2 ? 'z' : 'y';
  const faz = (i, m, n, e, outro) => { const dd = !!(m.eixo || m.x.length); PECAS[i] = { id: i, n, kit: d.kit === 'ard' ? ['ard'] : ['spike', 'ev3'], cat: 'minhas', cel: m.cel, enc: m.enc, tomba: [0, 1, 2, 3, 4, 5], sim, g: Math.max(.5, Math.round(m.peso * 10) / 10), meio: 0, cor: 1, tipo: 'criada', cria: 1, ds: d, cp: d.c, ...(m.x.length ? { x: m.x } : {}), ...(m.passa.length ? { passa: m.passa } : {}), ...(m.eixo ? { eixo: 1 } : {}), ...(m.eng ? { eng: m.eng } : {}), ...(dd || m.eng ? { dedo: 1 } : {}), ...(outro ? { outro } : {}), esp: e }; };
  faz(id, A, d.n, 0, igual ? null : id + 'm'); if (!igual) faz(id + 'm', B, `${d.n} (espelho)`, 1, id); return id;
}
export const base = id => id.endsWith('m') && PECAS[id]?.esp ? id.slice(0, -1) : id;
/** O desenho de uma peça criada, do jeito que ela aparece (o espelho já vem virado). */
export const desenhoDe = id => { const P = PECAS[id]; return P?.ds ? P.esp ? espelhado(P.ds) : P.ds : null; };
export const originalDe = id => PECAS[id]?.ds || null;
/** Os desenhos que uma montagem usa, para ir junto com o robô. */
export const usados = l => [...new Set(l.filter(q => q.t[0] === '$').map(q => base(q.t)))].map(i => PECAS[i]?.ds).filter(Boolean);
/** Registra os desenhos que vieram com um robô. */
export function recebe(cria) { if (!Array.isArray(cria)) return; for (const d of cria.slice(0, LIMITE.desenhos)) { if (JSON.stringify(d || 0).length > LIMITE.texto) continue; const q = limpaDesenho(d); if (q) registra(q); } }
/** Troca só os furos do kit: o desenho continua o mesmo. */
export const paraKit = (d, kit) => ({ ...d, kit: kit === 'ard' ? 'ard' : 'lego' });
/** Que forma o raio toca primeiro. `o` e `dir` em mm; devolve a posição dela na lista, ou -1. */
export function acerta(d, o, dir) {
  const { so, fu, kit, bb } = prepara(d); let t0 = 0, t1 = 4000; for (let i = 0; i < 3; i++) { const a = bb[i][0] - 3, b = bb[i][1] + 3; if (Math.abs(dir[i]) < 1e-9) { if (o[i] < a || o[i] > b) return -1; continue; } const p = (a - o[i]) / dir[i], q = (b - o[i]) / dir[i]; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); }
  for (let t = t0; t < t1; t += .7) { const p = o.map((v, i) => v + dir[i] * t); for (const h of kit) { let s = 0; for (let k = 0; k < 3; k++) if (k !== h.e) s += (p[k] - h.p[k]) ** 2; if (s < 17 && (h.fora ? Math.abs(p[h.e] - h.p[h.e]) < 5 : p[h.e] > h.de - 1.5 && p[h.e] < h.ate + 1.5)) return h.i; } if (!so.some(q => em(q, ...p))) continue; const f = fu.find(q => em(q, ...p)); if (f) return d.f.indexOf(f.f); const s = so.filter(q => em(q, ...p)); return d.f.indexOf(s.at(-1).f); } return -1;
}
