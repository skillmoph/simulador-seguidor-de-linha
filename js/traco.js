// Ladrilho desenhado à mão: as linhas viram um mapa de trechos e interseções, e daí sai o caminho do robô pela regra da OBR.
// Uma linha é { p: [[x, y], ...], k }: k = 'r' tem quinas vivas; os outros tipos são lisos. Medidas em mm, dentro do ladrilho de 300.
export const LADOS = [[150, 0], [300, 150], [150, 300], [0, 150]], VERDE = 25; // lado do quadradinho verde e distância dele ao meio da interseção
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), comp = p => { let l = 0; for (let i = 1; i < p.length; i++) l += D(p[i - 1], p[i]); return l; };
export function trecho(p, a, b) { // pedaço da linha entre duas distâncias
  const o = []; let l = 0; for (let i = 1; i < p.length; i++) { const d = D(p[i - 1], p[i]); if (!d) continue; const s = Math.max(a, l), e = Math.min(b, l + d); if (s < e - 1e-6) { const f = t => [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; if (!o.length) o.push(f((s - l) / d)); o.push(f((e - l) / d)); } l += d; } return o;
}
export const ponto = (p, a) => { let l = 0; for (let i = 1; i < p.length; i++) { const d = D(p[i - 1], p[i]); if (a <= l + d || i === p.length - 1) { const t = d ? Math.max(0, Math.min(1, (a - l) / d)) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; } l += d; } return p[0]; };
export function perto(p, q) { // ponto da linha mais perto de q: [distância, posição na linha, x, y]
  let m = [1e9, 0, 0, 0], l = 0; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], dx = b[0] - a[0], dy = b[1] - a[1], n = dx * dx + dy * dy; if (!n) continue; const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / n)), x = a[0] + dx * t, y = a[1] + dy * t, d = Math.hypot(x - q[0], y - q[1]), L = Math.sqrt(n); if (d < m[0]) m = [d, l + L * t, x, y]; l += L; } return m;
}
const cruza = (a, b, c, d) => { const rx = b[0] - a[0], ry = b[1] - a[1], sx = d[0] - c[0], sy = d[1] - c[1], k = rx * sy - ry * sx; if (Math.abs(k) < 1e-6) return null; const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / k, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / k; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [t, u] : null; };
const guarda = new WeakMap();
/** Mapa do ladrilho: `nos` (posição, ramos, porta) e `lig` (trechos entre dois nós, com os gaps). */
export function mapa(t) {
  let G = guarda.get(t); if (G) return G; const L = t.lin.map(q => ({ p: q.p, n: comp(q.p), f: D(q.p[0], q.p.at(-1)) < 1 && q.p.length > 3 })), M = []; // M: marcos [linha, posição, x, y]
  const poe = (i, s) => { const q = ponto(L[i].p, s); M.push([i, s, q[0], q[1]]); };
  L.forEach((q, i) => { if (!q.f) { poe(i, 0); poe(i, q.n); } });
  for (let i = 0; i < L.length; i++) for (let j = i; j < L.length; j++) { let la = 0; const A = L[i].p, B = L[j].p; for (let k = 1; k < A.length; k++) { const da = D(A[k - 1], A[k]); let lb = 0; for (let m = 1; m < B.length; m++) { const db = D(B[m - 1], B[m]); if (i !== j || m > k + 1) { const c = !(i === j && L[i].f && k === 1 && m === B.length - 1) && cruza(A[k - 1], A[k], B[m - 1], B[m]); if (c) { poe(i, la + da * c[0]); poe(j, lb + db * c[1]); } } lb += db; } la += da; } }
  L.forEach((q, i) => { if (q.f) return; for (const e of [0, q.n]) { const P = ponto(q.p, e); L.forEach((r, j) => { if (i === j) { const a = e ? trecho(r.p, 0, q.n - 30) : trecho(r.p, 30, q.n); if (a.length > 1) { const m = perto(a, P); if (m[0] <= 11) poe(j, e ? m[1] : m[1] + 30); } return; } const m = perto(r.p, P); if (m[0] <= 11) poe(j, m[1]); }); } });
  const pai = M.map((_, i) => i), raiz = i => pai[i] === i ? i : pai[i] = raiz(pai[i]); for (let i = 0; i < M.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(M[i][2] - M[j][2], M[i][3] - M[j][3]) <= 14) pai[raiz(i)] = raiz(j);
  const nos = [], de = new Map(); M.forEach((m, i) => { const r = raiz(i); if (!de.has(r)) { de.set(r, nos.length); nos.push({ x: 0, y: 0, n: 0, r: [] }); } const o = nos[de.get(r)]; o.x += m[2]; o.y += m[3]; o.n++; });
  for (const o of nos) { o.x /= o.n; o.y /= o.n; const s = LADOS.findIndex(q => Math.hypot(q[0] - o.x, q[1] - o.y) <= 8); if (s >= 0) { [o.x, o.y] = LADOS[s]; o.lado = s; } }
  const lig = [], liga = (i, pts, a, b, gs) => { const n = comp(pts); if (n < 3 || (a === b && n < 45)) return; const p = [[nos[a].x, nos[a].y], ...pts.slice(1, -1), [nos[b].x, nos[b].y]]; lig.push({ a, b, p, n: comp(p), g: gs, i }); };
  L.forEach((q, i) => { const ms = M.map((m, k) => [m[1], de.get(raiz(k)), m[0]]).filter(m => m[2] === i).sort((a, b) => a[0] - b[0]), u = []; for (const m of ms) if (!u.length || u.at(-1)[1] !== m[1] || m[0] - u.at(-1)[0] > 45) u.push(m); const gs = (t.gaps || []).filter(g => g[0] === i), corta = (a, b, o = 0) => gs.map(g => [Math.max(a, g[1]) - a + o, Math.min(b, g[2]) - a + o]).filter(g => g[1] - g[0] > .5);
    for (let k = 1; k < u.length; k++) liga(i, trecho(q.p, u[k - 1][0], u[k][0]), u[k - 1][1], u[k][1], corta(u[k - 1][0], u[k][0]));
    if (q.f && u.length) { const a = u.at(-1)[0], b = u[0][0], p1 = trecho(q.p, a, q.n), p2 = trecho(q.p, 0, b); liga(i, [...p1, ...(p1.length ? p2.slice(1) : p2)], u.at(-1)[1], u[0][1], [...corta(a, q.n), ...corta(0, b, q.n - a)]); } });
  lig.forEach((e, k) => { for (const [n, v] of [[e.a, 0], [e.b, 1]]) { const d = Math.min(28, e.n / 2), q = ponto(e.p, v ? e.n - d : d), o = nos[n], h = Math.hypot(q[0] - o.x, q[1] - o.y) || 1; o.r.push({ e: k, v, u: [(q[0] - o.x) / h, (q[1] - o.y) / h] }); } });
  for (const o of nos) o.vazio = o.lado == null && o.r.length > 1 && o.r.every(k => { const e = lig[k.e]; return e.g.some(([a, b]) => k.v ? b > e.n - 2 && a < e.n - 12 : a < 2 && b > 12); }); // gap que cobre o encontro das linhas: ali não há nada pintado
  G = { nos, lig, portas: [0, 1, 2, 3].filter(s => nos.some(o => o.lado === s && o.r.length)), cruz: nos.map((o, i) => i).filter(i => nos[i].r.length > 2 && nos[i].lado == null && !nos[i].vazio) }; guarda.set(t, G); return G;
}
const ang = (h, u) => Math.atan2(h[0] * u[1] - h[1] * u[0], h[0] * u[0] + h[1] * u[1]) * 180 / Math.PI; // positivo: para a direita de quem vai em h
/** Verdes que valem para quem chega ao nó pelo ramo r: [à esquerda, à direita]. */
export function verdes(t, o, r) { const h = [-r.u[0], -r.u[1]], dir = [-h[1], h[0]], v = [false, false]; for (const [x, y] of t.marks || []) { const q = [x - o.x, y - o.y], a = q[0] * r.u[0] + q[1] * r.u[1], l = q[0] * dir[0] + q[1] * dir[1]; if (a >= 8 && a <= 35 && Math.abs(l) >= 8 && Math.abs(l) <= 38) v[l > 0 ? 1 : 0] = true; } return v; }
export const ramoDe = (o, r, q) => { const h = [-r.u[0], -r.u[1]], c = o.r.filter(k => k !== r).map(k => ({ k, a: ang(h, k.u) })); if (q === 'frente') return c.filter(k => Math.abs(k.a) <= 40).sort((a, b) => Math.abs(a.a) - Math.abs(b.a))[0]?.k; const s = q === 'direita' ? 1 : -1; return c.filter(k => k.a * s > 25).sort((a, b) => b.a * s - a.a * s)[0]?.k; };
/** Para onde a regra manda quem chega pelo ramo r. */
export function decide(t, o, r) { const [e, d] = verdes(t, o, r); if (e && d) return { q: 'volta' }; const q = e ? 'esquerda' : d ? 'direita' : 'frente', k = ramoDe(o, r, q); return k ? { q, k } : { q, err: q === 'frente' ? 'Falta marca verde: não dá para seguir reto' : 'O verde aponta para um lado sem linha' }; }
/** Ponta solta que continua a linha do outro lado de um espaço em branco: em frente, na mesma direção. */
function outraPonta(nos, n, vem) { const o = nos[n], h = [-vem.u[0], -vem.u[1]]; let m = null; nos.forEach((q, i) => { if (i === n || q.lado != null || q.r.length !== 1) return; const x = q.x - o.x, y = q.y - o.y, d = Math.hypot(x, y); if (d < 5 || d > 260 || Math.abs(ang(h, [x / d, y / d])) > 15 || Math.abs(ang(h, q.r[0].u)) > 25) return; if (!m || d < m.d) m = { d, i }; }); return m; }
/** Caminho de quem entra pelo lado s: { out, pts, gaps, cruz, saltos } ou { err }. Beco sem saída: { back, rpts }. `saltos`: espaços em branco entre duas pontas, [começo, fim]. */
export function percurso(t, s) {
  const { nos, lig } = mapa(t), ini = nos.findIndex(o => o.lado === s && o.r.length); if (ini < 0) return { err: 'A linha não continua aqui' };
  let n = ini, r = nos[n].r[0], pts = [[nos[n].x, nos[n].y]], gaps = [], tot = 0, cruz = 0, ida = null, saltos = []; const vi = new Set(), usa = new Set();
  for (let k = 0; k < 200; k++) {
    const c = r.e + '|' + r.v + '|' + (ida ? 1 : 0); if (vi.has(c)) return { err: 'O robô fica dando voltas neste ladrilho', no: n, pts }; vi.add(c); const e = lig[r.e], p = r.v ? [...e.p].reverse() : e.p, g = r.v ? e.g.map(([a, b]) => [e.n - b, e.n - a]).reverse() : e.g;
    pts.push(...p.slice(1)); gaps.push(...g.map(([a, b]) => [a + tot, b + tot])); tot += e.n; n = r.v ? e.a : e.b; const o = nos[n], vem = o.r.find(q => q.e === r.e && q.v === (r.v ? 0 : 1));
    if (o.lado != null) { const f = ida ? { ...ida, rpts: pts, back: true, out: o.lado, cruz: Math.max(1, cruz) } : { out: o.lado, pts, gaps, cruz, saltos }; if (!ida && o.lado === s) return { err: 'A linha volta para o lado por onde entrou', pts }; return f; }
    if (o.r.length === 1) { const m = outraPonta(nos, n, vem); if (!m) return { err: 'A linha acaba no meio do ladrilho e não há outra ponta na mesma direção', no: n, pts }; if (!ida) saltos.push([tot, tot + m.d]); gaps.push([tot, tot + m.d]); tot += m.d; n = m.i; pts.push([nos[n].x, nos[n].y]); r = nos[n].r[0]; continue; }
    if (o.vazio && o.r.length > 2) { const k = ramoDe(o, vem, 'frente'); if (!k) return { err: 'A linha acaba no meio do ladrilho e não há outra ponta na mesma direção', no: n, pts }; r = k; continue; } if (o.r.length === 2) { r = o.r.find(q => q !== vem); continue; }
    if (!usa.has(n)) { usa.add(n); cruz++; } const d = decide(t, o, vem); if (d.err) return { err: d.err, no: n, vem, pts };
    if (d.q === 'volta') { if (ida) return { err: 'Beco sem saída dos dois lados', no: n, pts }; ida = { pts, gaps }; pts = [[o.x, o.y]]; gaps = []; tot = 0; r = vem; continue; } r = d.k;
  } return { err: 'O robô fica dando voltas neste ladrilho', pts };
}
/** Lugar do verde para quem chega pelo ramo r e tem de virar para `lado`. Desvia das outras linhas quando a curva é fechada. */
export function lugarVerde(t, o, r, lado) { const h = [-r.u[0], -r.u[1]], s = lado === 'direita' ? 1 : -1, d = [-h[1] * s, h[0] * s]; let m = null; for (const a of [25, 28, 31, 34]) for (const l of [25, 28, 32, 36]) { const q = [o.x + r.u[0] * a + d[0] * l, o.y + r.u[1] * a + d[1] * l], f = Math.min(...t.lin.map(k => perto(k.p, q)[0])), nota = Math.min(f, 24) * 4 - a - l; if (!m || nota > m.n + 1e-6) m = { n: nota, q: q.map(v => Math.round(v * 2) / 2) }; } const g = giroDe(r.u); return g ? [...m.q, g] : m.q; }
/** Giro do quadradinho verde para os lados dele ficarem paralelos à linha: de -45 a 45 graus, 0 quando já está. */
export const giroDe = u => { let g = Math.atan2(u[1], u[0]) * 180 / Math.PI % 90; if (g > 45) g -= 90; if (g <= -45) g += 90; g = Math.round(g); return Math.abs(g) < 4 ? 0 : g === -45 ? 45 : g; };
/** Giro que combina com a linha para a qual este verde aponta. */
export function giroCerto(t, m) { const G = mapa(t); let b = null; for (const i of G.cruz) { const o = G.nos[i]; for (const r of o.r) if (verdes({ marks: [m] }, o, r).some(Boolean)) { const d = Math.hypot(o.x - m[0], o.y - m[1]); if (!b || d < b.d) b = { d, g: giroDe(r.u) }; } } return b ? b.g : m[2] || 0; }
