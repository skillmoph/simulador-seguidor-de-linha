// Contas do criador de ladrilho: alisar o traço, arredondar cantos, fazer curva e círculo, e abrir ladrilhos do catálogo como linhas soltas.
import { MID } from './tiles.js';
import { perto, mapa } from './traco.js';
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), arr = v => Math.round(v * 10) / 10;
export const arruma = p => p.map(q => [arr(q[0]), arr(q[1])]).filter((q, i, l) => !i || D(q, l[i - 1]) > .4);
/** Tira os pontos que quase não mudam o desenho (Ramer, Douglas e Peucker). */
export function enxuga(p, tol) { if (p.length < 3) return p; const a = p[0], b = p.at(-1), L = D(a, b); let m = 0, k = 0; for (let i = 1; i < p.length - 1; i++) { const d = L < 1 ? D(p[i], a) : Math.abs((p[i][0] - a[0]) * (b[1] - a[1]) - (p[i][1] - a[1]) * (b[0] - a[0])) / L; if (d > m) { m = d; k = i; } } return m > tol ? [...enxuga(p.slice(0, k + 1), tol).slice(0, -1), ...enxuga(p.slice(k), tol)] : [a, b]; }
/** Arredonda os cantos com raio r, até onde couber. */
export function cantos(p, r) { if (r < 2 || p.length < 3) return p; const o = [p[0]]; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], c = p[i], b = p[i + 1], la = D(a, c), lb = D(c, b), u = [(a[0] - c[0]) / la, (a[1] - c[1]) / la], v = [(b[0] - c[0]) / lb, (b[1] - c[1]) / lb], g = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))); if (Math.PI - g < .08) { o.push(c); continue; } const d = Math.min(r / Math.tan(g / 2), la * (i === 1 ? .96 : .49), lb * (i === p.length - 2 ? .96 : .49)), R = d * Math.tan(g / 2), h = [u[0] + v[0], u[1] + v[1]], hl = Math.hypot(...h) || 1, q = [c[0] + h[0] / hl * R / Math.sin(g / 2), c[1] + h[1] / hl * R / Math.sin(g / 2)], a0 = Math.atan2(c[1] + u[1] * d - q[1], c[0] + u[0] * d - q[0]); let da = Math.atan2(c[1] + v[1] * d - q[1], c[0] + v[0] * d - q[0]) - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; const n = Math.max(2, Math.ceil(Math.abs(da) / .16)); for (let k = 0; k <= n; k++) o.push([q[0] + R * Math.cos(a0 + da * k / n), q[1] + R * Math.sin(a0 + da * k / n)]); } o.push(p.at(-1)); return o; }
/** Traço à mão vira linha limpa: `alisar` de 0 a 100, `raio` dos cantos em mm, `grade` em mm (0: solto). As pontas não saem do lugar. */
export function limpa(p, { alisar = 70, raio = 35, grade = 10 } = {}) {
  let q = enxuga(p, 3 + alisar * .13); const a = q[0], b = q.at(-1); q = q.map((v, i) => i && i < q.length - 1 && grade ? v.map(c => Math.round(c / grade) * grade) : v);
  const m = 6 + alisar * .1; for (let i = 1; i < q.length; i++) for (const e of [0, 1]) if (Math.abs(q[i][e] - q[i - 1][e]) < m) { if (i < q.length - 1) { q[i] = [...q[i]]; q[i][e] = q[i - 1][e]; } else if (i > 1) { q[i - 1] = [...q[i - 1]]; q[i - 1][e] = q[i][e]; } }
  q[0] = a; q[q.length - 1] = b; q = q.filter((v, i) => !i || i === q.length - 1 || D(v, q[i - 1]) > 6); if (q.length > 2 && D(q.at(-1), q.at(-2)) < 6) q.splice(-2, 1); return arruma(cantos(enxuga(q, 1.5), raio));
}
/** Curva lisa de a até b saindo na direção ta e chegando pela direção tb (as duas apontam para dentro da curva). */
export function curva(a, ta, b, tb) { const L = D(a, b) * .39, p = [a, [a[0] + ta[0] * L, a[1] + ta[1] * L], [b[0] + tb[0] * L, b[1] + tb[1] * L], b], o = []; for (let i = 0; i <= 28; i++) { const t = i / 28, u = 1 - t, k = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]; o.push([0, 1].map(e => p.reduce((s, q, j) => s + q[e] * k[j], 0))); } return arruma(o); }
export const circulo = (c, r) => { const o = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * 2 * Math.PI + Math.PI / 2; o.push([arr(c[0] + r * Math.cos(t)), arr(c[1] + r * Math.sin(t))]); } o[48] = [...o[0]]; return o; };
export const DENTRO = [[0, 1], [-1, 0], [0, -1], [1, 0]]; // de cada lado para dentro do ladrilho
/** Lista de linhas, gaps e verdes equivalente a um ladrilho do catálogo ou a um criado na versão antiga. null: não dá para desenhar assim. */
export function doCatalogo(t) {
  if (!t || t.end != null || t.bridge) return null; if (t.lin) return JSON.parse(JSON.stringify({ lin: t.lin, gaps: t.gaps || [], marks: t.marks || [], bumps: t.bumps || [] }));
  const lin = [], gaps = [], marks = [...(t.marks || []), ...(t.q || []).map(q => [[175, 125], [175, 175], [125, 175], [125, 125]][q])], poe = (p, k) => lin.push({ p: arruma(p), k: k || (p.length > 7 ? 'l' : 'r') });
  if (t.arms) { const s = new Set(t.arms); for (const [a, b] of [[2, 0], [3, 1]]) if (s.has(a) && s.has(b)) poe([MID[a], MID[b]]); else for (const e of [a, b]) if (s.has(e)) poe([MID[e], [150, 150]]); }
  else { const anel = (t.extra || []).find(p => p.length > 8 && D(p[0], p.at(-1)) < 1); if (anel) { poe(anel, 'o'); for (const r of t.routes) { poe([r.pts[0], r.pts[1]]); poe([r.pts.at(-2), r.pts.at(-1)]); } } else { t.routes.forEach((r, i) => { poe(r.pts); for (const g of r.gaps || []) gaps.push([i, ...g]); }); for (const p of t.extra || []) poe(p); } }
  return { lin, gaps, marks: marks.map(m => [...m]), bumps: [] };
}
/** Onde um ponto gruda: bolinha de um lado, ponta ou cruzamento de linha, meio de linha, ou a grade. */
export function gruda(t, q, { grade = 10, fora = -1 } = {}) {
  const s = MID.findIndex(m => D(m, q) <= 17); if (s >= 0) return { q: [...MID[s]], k: 'porta', lado: s }; const l = t.lin.filter((_, i) => i !== fora);
  if (l.length) { const n = mapa(fora < 0 ? t : { lin: l, gaps: [], marks: [] }).nos.filter(o => o.r.length).map(o => [D([o.x, o.y], q), o]).sort((a, b) => a[0] - b[0])[0]; if (n && n[0] <= 15) return { q: [n[1].x, n[1].y].map(arr), k: 'linha' }; const m = l.map(e => perto(e.p, q)).sort((a, b) => a[0] - b[0])[0]; if (m[0] <= 15) { let p = [m[2], m[3]]; if (grade) for (const e of [0, 1]) { const v = [...p]; v[e] = Math.round(v[e] / grade) * grade; if (Math.min(...l.map(k => perto(k.p, v)[0])) < .5) p = v; } return { q: p.map(arr), k: 'linha' }; } }
  const g = grade || 1; return { q: q.map(v => Math.max(10, Math.min(290, Math.round(v / g) * g))), k: 'grade' };
}
