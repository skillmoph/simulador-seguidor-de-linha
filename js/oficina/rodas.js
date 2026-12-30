// Trocar as rodas do robô: borracha, silicone, plástico liso ou esteira, mantendo o encaixe no motor.
import { PECAS } from './pecas.js';
import { analisa, forma, chave, liga, pontas, mapa, cabe, espelha } from './monta.js';
import { naLadeira } from './fisica.js';
/** Que tipo de roda está nos motores agora. */
export function rodaAtual(l, a) { if (!a.par) return null; const e = a.par[0]; return a.bot.est ? 'esteira' : PECAS[l[e.i].t].mat; }
const PARA = { spike: { borracha: 'r56', silicone: 'rsi', plastico: 'rpl' }, ev3: { borracha: 'r56e', silicone: 'rse', plastico: 'rpe' }, ard: { borracha: 'r65', silicone: 'rsa', plastico: 'rpa' } };
// a peça nova encosta no mesmo ponto do motor em que a velha encostava
function noLugar(l, q, t) {
  const sem = l.filter(o => o !== q), oc = mapa(sem), pt = liga(q, pontas(sem)).filter(c => c.a === 'e').map(c => c.d); let m = null;
  for (const r of [q.r, ...Array.from({ length: 24 }, (_, i) => i)]) { const f = forma(t, r); if (f.eixo !== forma(q.t, q.r).eixo) continue; for (const d of pt) for (const a of forma(q.t, q.r).enc) for (const b of f.enc) { if (a[3] !== d || b[3] !== d || a[4] !== 'e' || b[4] !== 'e') continue; const n = { t, r, p: [0, 1, 2].map(i => a[i] + q.p[i] - b[i]) }; if (n.p.some((v, i) => i < 2 && v !== q.p[i])) continue; if (cabe(n, oc)) return n; } if (!pt.length && !m) { const n = { t, r, p: [...q.p] }; if (cabe(n, oc)) m = n; } } return m;
}
// direto na ponta do eixo do motor, do lado pedido
function noMotor(l, mo, lado, t) { const oc = mapa(l), d = lado > 0 ? 4 : 5; for (const a of forma(mo.t, mo.r).enc) if (a[4] === 'e' && a[3] === d) for (let r = 0; r < 24; r++) { const f = forma(t, r); if (f.eixo !== 2) continue; for (const b of f.enc) if (b[4] === 'e' && b[3] === (d ^ 1)) { const n = { t, r, p: [a[0] + mo.p[0] - b[0], a[1] + mo.p[1] - b[1], a[2] + mo.p[2] + lado - b[2]] }; if (cabe(n, oc)) return n; } } return null; }
const conta = a => a.itens.filter(i => !i.ok).length;
/** Montagem com as rodas trocadas, ou null se não couber. */
export function trocaRodas(l, kit, tipo) {
  const a = analisa(l, kit); if (!a.par) return null; let b = l; const velhas = a.par.map(r => l[r.i]), lig = new Set(a.est.filter(e => e.is.includes(a.par[0].i) || e.is.includes(a.par[1].i)).flatMap(e => e.is).map(i => l[i]));
  if (tipo === 'esteira') return a.bot.est ? l : comEsteira(l, kit, a);
  const livres = [...lig].filter(q => !velhas.includes(q)); b = b.filter(q => !livres.includes(q)); // tira as rodas dentadas soltas da esteira
  const eixos = a.bot.est ? l.filter((q, i) => PECAS[q.t].fio && a.par.some(r => a.viz[i].has(r.i) && a.viz[i].has(r.m))) : []; b = b.filter(q => !eixos.includes(q));
  for (const [k, q] of velhas.entries()) { const n = (!eixos.length && noLugar(b, q, PARA[kit][tipo])) || noMotor(b.filter(o => o !== q), l[a.par[k].m], Math.sign(q.p[2] - l[a.par[k].m].p[2]), PARA[kit][tipo]); if (!n) return null; b = b.map(o => o === q ? n : o); } return b;
}
// Esteira: uma roda dentada em cada motor e outra livre, presa no chassi. Se faltar furo no lugar, põe vigas em pé até lá.
function comEsteira(l, kit, a) {
  const q = l[a.par[1].i], mo = l[a.par[1].m], base = l.filter(o => !a.par.some(r => l[r.i] === o)), d0 = noLugar(l.filter(o => o !== l[a.par[0].i]), q, 'rd'); if (!d0) return null; let m = null;
  for (const fora of [0, 1, 2]) { // às vezes o motor é largo atrás: aí a esteira vai um ou dois furos para fora, num eixo
    const d1 = { ...d0, p: [d0.p[0], d0.p[1], d0.p[2] + fora] }, z1 = d1.p[2] + 2, z9 = mo.p[2] - 1, n = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find(k => k >= z1 - z9 + 1), eixo = fora ? [{ t: 'x' + n, p: [d1.p[0], d1.p[1], z1 - n + Math.ceil(n / 2)], r: 0 }] : [];
    m = tentaEsteira([...base, ...eixo, ...eixo.map(espelha)], kit, d1, m, fora * 6); if (m && !m.ruim) break;
  } return m?.t || null;
}
function tentaEsteira(base, kit, d1, m, extra) {
  const oc0 = mapa(base); if (base.some(o => o.t[0] === 'x' && !cabe(o, mapa(base, o))) || !cabe(d1, oc0)) return m; const e1 = espelha(d1), l1 = [...base, d1, e1], oc = mapa(l1), pts = pontas(l1), z0 = d1.p[2] + forma('rd', d1.r).lim[2][0] - 1, y = d1.p[1], x = d1.p[0], tem = (X, Y, Z) => pts.get(chave(X, Y, Z) * 8 + 4)?.[1] === 'p';
  for (let dx = 6; dx <= 13; dx++) for (const s of [-1, 1]) {
    const X = x + dx * s, rd = { ...d1, p: [X, y, d1.p[2]] }; if (!cabe(rd, oc)) continue; const op = []; if (tem(X, y, z0)) op.push([]);
    for (const n of [3, 5]) { const h = (n - 1) / 2; for (let c = y - 1; c <= y + h; c++) { const pe = { t: 'v' + n, p: [X, c, z0], r: 17, c: 7 }; if (!cabe(pe, oc)) continue; for (let Y = c - h; Y <= c + h; Y++) { if (tem(X, Y, z0 - 1)) { op.push([pe]); continue; }
      for (let Z = z0 - 2; Z > z0 - 4 && Z > 0; Z--) for (const w of [3, 5, 7]) for (let cx = X - (w - 1) / 2; cx <= X + (w - 1) / 2; cx++) { let k = 0; for (let u = cx - (w - 1) / 2; u <= cx + (w - 1) / 2; u++) if (tem(u, Y, Z)) k++; if (k < 2) continue; const v = [pe]; for (let q = Z + 1; q < z0; q++) v.push({ t: 'v' + w, p: [cx, Y, q], r: 4, c: 7 }); if (v.every(o => cabe(o, oc))) op.push(v); } } } }
    for (const v of op) { const t = [...l1, ...v, ...v.map(espelha), rd, espelha(rd)], b = analisa(t, kit); if (!b.pronto || !b.bot.est) continue; const f = b.bot.fi, nota = Math.abs(f.x) / b.bot.est * 60 + conta(b) * 20 + v.length * 3 + dx + extra + (naLadeira(b.bot, 24, .5).res === 'tomba' ? 60 : 0); if (!m || nota < m.nota) m = { nota, t, ruim: nota > 60 }; if (nota < 34) return m; }
  } return m;
}
