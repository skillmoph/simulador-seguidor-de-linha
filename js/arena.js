// Cria arenas de desafio. A mesma semente e o mesmo nível dão sempre a mesma arena.
import { Filme } from './filme.js';
import { espalha } from './tiles.js';
import { trace, summary, go, ports, key, DX, DY, eleva } from './engine.js';
import { best, calc } from './score.js';
import { BotSim } from './robot.js';
import { avisosLugar, folgar } from './regra.js';
// Mudar este arquivo muda as arenas dos códigos já compartilhados: por isso as versões. A versão 1 (códigos F-, M- e D-) é a de antes das regras de 2026;
// a 2 (F2-, M2- e D2-) só usa o que vale na prova regional, nível 1. As arenas da semana ficam guardadas no banco.
const RETA = ['desvio', 'esse', 'degraus', 'zig2'], RETA2 = [...RETA, 'ameia', 'escada', 'zig6', 'seta'], RETA3 = RETA2.filter(t => t !== 'desvio'), CURVA = ['suave', 'seca', 'chanfro', 'degrau'], CURVA2 = [...CURVA, 'borda', 'volta', 'gancho', 'diag'];
export const NIVEIS = {
  facil: { n: 'Fácil', d: 'Curvas, um gap e redutores', cols: 6, rows: 4, len: [11, 14], retas: RETA, curvas: CURVA, liso: .5, gaps: ['gap5', 'gap10'], q: { gap: [1, 1], lomb: [1, 1] } },
  medio: { n: 'Médio', d: 'Verdes, gaps e obstáculo', cols: 7, rows: 5, len: [15, 19], retas: RETA2, curvas: CURVA, liso: .4, gaps: ['gap5', 'gap10', 'gapf', 'gapd'], vira: ['xd', 'td', 'ldv', 'x_'], reto: ['x', 'xa', 'ld'], q: { gap: [1, 2], lomb: [0, 1], vira: [1, 2], reto: [1, 1], obst: [1, 1], rampa: [0, 1] } },
  dificil: { n: 'Difícil', d: 'Rotatória, beco sem saída e linhas cruzadas', cols: 8, rows: 6, len: [20, 26], retas: RETA2, curvas: CURVA2, liso: .25, cruza: .5, gaps: ['gap10', 'gapf', 'gapd', 'gapt'], vira: ['xd', 'td', 'ldv', 'rotd', 'rotl', 'pracal'], reto: ['x', 'xa', 'ld', 'lda', 'xa2', 'rotf', 'pracaf'], q: { gap: [1, 3], lomb: [1, 1], vira: [2, 3], reto: [1, 2], obst: [1, 2], rampa: [0, 1], gang: [0, 1], beco: [0, 1] } },
};
// As provas do Desafio têm sala de resgate no fim: nível 1 sem barreira, nível 2 com a barreira de 6 cm. A linha é difícil, mas curta o bastante para caber tudo em 5 minutos.
export const PROVAS = {
  n1: { n: 'Nível 1', d: 'Linha e resgate sem barreira', res: 1, cols: 8, rows: 5, len: [17, 21], retas: RETA3, curvas: CURVA2, liso: .1, cruza: .35, cp: [6, 4, .4], gaps: ['gap10', 'gap15', 'gapf', 'gapd', 'gapt'], vira: ['xd', 'td', 'ldv', 'x_', 'rotd', 'rotl'], reto: ['x', 'xa', 'ld', 'lda', 'xa2', 'rotf'], q: { gap: [2, 3], lomb: [1, 2], vira: [3, 4], reto: [1, 2], obst: [1, 2], rampa: [0, 1], beco: [0, 1] } },
  n2: { n: 'Nível 2', d: 'Linha e resgate com barreira', res: 2, cols: 8, rows: 6, len: [20, 25], retas: RETA3, curvas: CURVA2, liso: 0, cruza: .5, cp: [6, 4, .3], gaps: ['gap15', 'gapf', 'gapd', 'gapt'], vira: ['xd', 'td', 'ldv', 'x_', 'rotd', 'rotl', 'pracal'], reto: ['x', 'xa', 'ld', 'lda', 'xa2', 'rotf', 'pracaf'], q: { gap: [2, 4], lomb: [1, 2], vira: [4, 5], reto: [2, 3], obst: [2, 2], rampa: [1, 1], gang: [0, 1], beco: [1, 1] } },
};
export const TIPOS = { ...NIVEIS, ...PROVAS };
const ANTES = { medio: { gaps: ['gap5', 'gap10', 'gap15', 'gapd'] }, dificil: { gaps: ['gap10', 'gap15', 'gapd', 'gapt'], vira: ['xd', 'td', 'ldv', 'rotd', 'rotl'], reto: ['x', 'xa', 'ld', 'lda', 'xa2', 'rotf'] } }, VERSAO = 2;
const sorte = s => { let a = s >>> 0; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.int = (x, y) => x + Math.floor(f() * (y - x + 1)); f.de = l => l[Math.floor(f() * l.length)]; f.mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }; return f; };
const vazia = { custom: {} }, giros = {};
// Todas as posições em que o ladrilho leva do lado `a` ao lado `b` (b = null: beco sem saída).
const encaixa = (t, a, b) => giros[t + a + b] ||= [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t, r: i % 4, m: i > 3 ? 1 : 0 })).filter(c => { const g = go(vazia, c, a); return !g.err && !g.end && (b == null ? !!g.back : !g.back && g.out === b); });

// Obstáculo pede reta antes e depois, para dar espaço ao desvio.
const trio = (p, i) => i > 1 && i < p.length - 2 && [i - 1, i, i + 1].every(k => !p[k].cruz && p[k].out === (p[k].in + 2) % 4);
// 1. Caminho: passeio sorteado que não bate em si mesmo; no difícil pode cruzar uma reta.
function caminho(R, N) {
  for (let tent = 0; tent < 300; tent++) {
    const alvo = R.int(...N.len), occ = {}, p = []; let x = R.int(0, N.cols - 1), y = R.int(0, N.rows - 1), d = R.int(0, 3), cruz = 0;
    p.push({ x, y, out: d }); occ[key(x, y)] = p[0]; let ok = false;
    while (true) {
      x += DX[d]; y += DY[d]; const inn = (d + 2) % 4, q = occ[key(x, y)]; if (x < 0 || y < 0 || x >= N.cols || y >= N.rows) break;
      if (q) { p.push({ x, y, in: inn, out: d, cruz: q }); q.cruz = p.at(-1); cruz++; continue; } // já conferido: dá para atravessar
      const s = { x, y, in: inn }; occ[key(x, y)] = s; p.push(s); if (p.length >= alvo) { ok = !cruz || cruz < 3; break; }
      const op = []; for (const e of [d, (d + 1) % 4, (d + 3) % 4]) { const X = x + DX[e], Y = y + DY[e], o = occ[key(X, Y)]; if (X < 0 || Y < 0 || X >= N.cols || Y >= N.rows) continue; if (!o) op.push(e, ...(e === d ? [e] : [])); else if (N.cruza && cruz < 2 && o.in != null && o.out != null && !o.cruz && o.out === (o.in + 2) % 4 && o.out % 2 !== e % 2 && !occ[key(X + DX[e], Y + DY[e])] && X + DX[e] >= 0 && Y + DY[e] >= 0 && X + DX[e] < N.cols && Y + DY[e] < N.rows && R() < N.cruza) op.push(e, e); }
      if (!op.length) break; d = s.out = R.de(op);
    }
    if (ok && (!N.q.obst || p.some((_, i) => trio(p, i)))) return p;
  } return null;
}
// 2. Ladrilhos, elementos e checkpoints em cima do caminho.
export function monta(semente, nivel, v = VERSAO) {
  const N = v > 1 ? TIPOS[nivel] : { ...NIVEIS[nivel], ...ANTES[nivel] }, R = sorte(semente), p = caminho(R, N); if (!p) return null;
  const cells = {}, meio = p.slice(1, -1), reta = s => s.out === (s.in + 2) % 4, usado = new Set(), liso = s => !s.cruz && !usado.has(s), livre = (x, y) => !p.some(s => s.x === x && s.y === y) && !cells[key(x, y)], ate = (l, n, f) => { let k = 0; for (const s of R.mix(l)) { if (k >= n) break; if (!usado.has(s) && !s.cruz && f(s) !== false) { usado.add(s); k++; } } return k; };
  const poe = (s, c) => { cells[key(s.x, s.y)] = { ...c }; }, n = k => N.q[k] ? R.int(...N.q[k]) : 0, bota = (s, l) => { for (const t of R.mix(l)) { const e = encaixa(t, s.in, s.out); if (e.length) { poe(s, R.de(e)); return true; } } return false; };
  // braço solto de uma interseção não pode encostar na linha de outro ladrilho
  const solto = s => { const c = cells[key(s.x, s.y)]; for (const a of ports(vazia, c)) { if (a === s.in || a === s.out) continue; if (!livre(s.x + DX[a], s.y + DY[a])) { delete cells[key(s.x, s.y)]; return false; } } s.solto = true; return true; };
  for (const s of meio) if (s.cruz && !cells[key(s.x, s.y)]) poe(s, { t: nivel === 'dificil' && R() < .35 && v < 2 ? 'viaduto' : 'x', r: 0, m: 0 });
  const plano = (s, e) => { poe(s, { ...R.de(encaixa('reta', s.in, s.out)), m: 0, e }); };
  ate(meio.filter(reta), n('obst'), s => { const i = p.indexOf(s), viz = [p[i - 1], p[i + 1]]; if (!trio(p, i) || viz.some(v => usado.has(v))) return false; plano(s, 'obst'); s.ob = true; for (const v of viz) { poe(v, { ...R.de(encaixa('reta', v.in, v.out)), m: 0 }); usado.add(v); v.plano = true; } });
  if (R() < n('beco')) ate(meio.filter(s => !reta(s)), 1, s => { // entra reto, acha dois verdes, volta e aí sim vira
    const f = (s.in + 2) % 4, x = s.x + DX[f], y = s.y + DY[f]; if (x < 0 || y < 0 || x >= N.cols || y >= N.rows || !livre(x, y)) return false;
    const a = R.mix(['xa', 'lda', 'lea', 'td', 'te']).flatMap(t => encaixa(t, s.in, f).filter(c => { const g = go(vazia, c, f); return !g.err && g.out === s.out; }))[0]; if (!a) return false;
    const b = R.mix(['x2', 't2']).flatMap(t => encaixa(t, (f + 2) % 4, null))[0]; poe(s, a); if (!solto({ ...s, in: s.in, out: s.out, beco: f }) && !livre(x, y)) return false; poe(s, a); s.ob = true; cells[key(x, y)] = { ...b }; });
  ate(meio.filter(s => !reta(s)), n('vira'), s => bota(s, N.vira.map(t => t === 'x_' ? 'xe' : t)) && (/^(rot|praca)/.test(cells[key(s.x, s.y)].t) || solto(s)));
  ate(meio.filter(reta), n('reto'), s => bota(s, N.reto) && (/^(rot|praca)/.test(cells[key(s.x, s.y)].t) || solto(s)));
  if (n('rampa')) { const l = meio.filter(s => reta(s) && liso(s)), par = R.mix(l.flatMap(a => l.filter(b => { const k = p.indexOf(b) - p.indexOf(a); return k > 0 && k < 6 && !p.slice(p.indexOf(a), p.indexOf(b)).some(q => q.cruz || (v > 1 && (q.solto || q.ob))); }).map(b => [a, b])))[0]; if (par) for (const s of par) { plano(s, 'rampa'); usado.add(s); } }
  ate(meio.filter(reta), n('gang'), s => plano(s, 'gang')); ate(meio.filter(reta), n('lomb'), s => { plano(s, 'lomb'); if (v > 1) { const c = cells[key(s.x, s.y)]; delete c.e; c.b = espalha(R.int(1, 4)); } }); ate(meio.filter(reta), n('gap'), s => bota(s, N.gaps));
  const cp = N.cp || [5, 3, .5]; let k = 0; meio.forEach((s, i) => { k++; const c = key(s.x, s.y); if (!cells[c]) { if (reta(s)) bota(s, R() < N.liso ? ['reta'] : N.retas); else bota(s, N.curvas); } if ((s.plano || !usado.has(s)) && !s.cruz && (k >= cp[0] || (k >= cp[1] && R() < cp[2]) || (i >= meio.length - 3 && k >= 2))) { cells[c].c = 1; k = 0; } });
  poe(p[0], { t: 'inicio', r: p[0].out, m: 0 }); poe(p.at(-1), { t: 'chegada', r: (p.at(-1).in + 2) % 4, m: 0 });
  const room = N.res ? comSala(cells, p, R, N.res) : null; if (N.res && !room) return null;
  const ks = [...Object.keys(cells), ...(room ? [key(room.x, room.y), key(room.x + room.w - 1, room.y + room.h - 1)] : [])].map(q => q.split(',').map(Number)), x0 = Math.min(...ks.map(q => q[0])), y0 = Math.min(...ks.map(q => q[1])), cols = Math.max(3, Math.max(...ks.map(q => q[0])) - x0 + 1), rows = Math.max(3, Math.max(...ks.map(q => q[1])) - y0 + 1);
  const pista = eleva({ v: 1, cols, rows, room: room && { ...room, x: room.x - x0, y: room.y - y0 }, custom: {}, cells: Object.fromEntries(Object.entries(cells).map(([q, c]) => { const [x, y] = q.split(',').map(Number); return [key(x - x0, y - y0), c]; })) });
  if (v < 2) return pista;
  // Na regra: sem morrinho, sem curva perto da queda nos ladrilhos elevados e com folga até a beirada da arena.
  for (const c of Object.values(pista.cells)) if (c.e === 'rampa') delete c.e;
  for (const a of avisosLugar(pista)) if (/,.+,1$/.test(a.cell)) { const c = pista.cells[a.cell], t = ports(pista, c); if (t.length === 2) Object.assign(c, encaixa((t[0] + t[1]) % 2 ? 'suave' : 'reta', t[0], t[1])[0]); }
  return folgar(pista);
}
// A sala no lugar da chegada: a linha entra por um lado, sai por outro e termina logo depois. Devolve null se não couber.
function comSala(cells, p, R, res) {
  const u = p.at(-1), f = (u.in + 2) % 4, X = u.x + DX[f], Y = u.y + DY[f], op = [], cheia = (x, y) => !!cells[key(x, y)];
  for (const [w, h] of [[3, 3], [4, 3], [3, 4]]) for (let a = 0; a < (f % 2 ? h : w); a++) {
    const x = f === 1 ? X : f === 3 ? X - w + 1 : X - a, y = f === 2 ? Y : f === 0 ? Y - h + 1 : Y - a, r = { x, y, w, h };
    let livre = true; for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) if (cheia(i, j)) livre = false; if (!livre) continue;
    for (let s = 0; s < 4; s++) for (let i = 0; i < (s % 2 ? h : w); i++) {
      const px = s === 1 ? x + w - 1 : s === 3 ? x : x + i, py = s === 2 ? y + h - 1 : s === 0 ? y : y + i, sx = px + DX[s], sy = py + DY[s];
      if (cheia(sx, sy) || (px === X && py === Y) || (sx === u.x && sy === u.y)) continue; // a saída fica em outra casa, com o lado de fora livre
      const viz = [0, 1, 2, 3].filter(d => d !== (s + 2) % 4).some(d => cheia(sx + DX[d], sy + DY[d])); if (!viz) op.push([r, sx, sy, s]);
    }
  }
  if (!op.length) return null; const [r, sx, sy, s] = R.de(op), ant = p.at(-2), perto = cells[key(ant.x, ant.y)]?.c;
  cells[key(u.x, u.y)] = { ...R.de(encaixa('reta', u.in, f)), m: 0, ...(perto ? {} : { c: 1 }) }; cells[key(sx, sy)] = { t: 'chegada', r: s, m: 0 };
  return { ...r, k: 0, ...(res === 2 ? { n: 2 } : {}) };
}
// 3. Regras: precisa ter caminho completo, checkpoint e nada fora do caminho.
export function confere(track) { const tr = trace(track); return tr.ok && !tr.warn.length ? tr : null; }
export const maximo = tr => best(summary(tr), 'estadual').total;
// Roda um programa do começo ao fim. `ms` limita o tempo de cálculo.
export function prova(track, tr, bot, ws, real = 0, ms = 0, filma = false) {
  const s = new BotSim(track, tr, 'estadual', bot, ws, real), t0 = performance.now(), f = filma ? new Filme(s) : null; let k = 0;
  while (!s.over && k++ < 4e4) { s.tick(1 / 120); f?.tick(); if (ms && k % 600 === 0 && performance.now() - t0 > ms) return null; }
  return { ok: s.result === 'chegou', falhas: s.score.falhas, tempo: s.time, pontos: calc(s.score).total, sim: s, ...(f ? { filme: f.dados } : {}) };
}
/** As três rodadas oficiais saem de um sorteio só, guardado no servidor. Em cada uma, a largada, as vítimas e as áreas mudam de lugar. */
export const sorteios = largada => [0, 1, 2].map(i => (Math.imul((largada | 0) ^ Math.imul(i + 1, 0x9E3779B1), 0x85EBCA6B) >>> 1) || i + 1);
/** Uma rodada resumida, do jeito que vai para o ranking e para o VAR. */
export const resumo = f => ({ pontos: f.pontos, tempo: Math.round(f.tempo * 100) / 100, falhas: f.falhas, chegou: f.ok, vivas: f.sim.score.viva, mortas: f.sim.score.morta, trocadas: f.sim.score.inv });
/** A média das rodadas: pontos com uma casa, tempo com duas. Falhas e vítimas são somadas. */
export const media = l => ({ pontos: Math.round(l.reduce((a, r) => a + r.pontos, 0) / l.length * 10) / 10, tempo: Math.round(l.reduce((a, r) => a + r.tempo, 0) / l.length * 100) / 100, falhas: l.reduce((a, r) => a + r.falhas, 0), chegou: l.every(r => r.chegou), vitimas: l.reduce((a, r) => a + r.vivas + r.mortas, 0) });
// Código curto para compartilhar uma arena de treino: letra do nível + semente.
const LET = { facil: 'F', medio: 'M', dificil: 'D' }, RES = { n1: 'R1', n2: 'R2' }; // R1- e R2-: arenas com resgate
export const codigo = (semente, nivel, v = VERSAO) => (RES[nivel] || LET[nivel] + (v > 1 ? v : '')) + '-' + semente.toString(36).toUpperCase();
export function lerCodigo(t) {
  const q = /^\s*(R[12])\s*-\s*([0-9A-Z]{1,6})\s*$/i.exec(t || ''); if (q) { const nivel = q[1].toUpperCase() === 'R1' ? 'n1' : 'n2', semente = parseInt(q[2], 36), pista = semente > 0 && monta(semente, nivel); return pista && confere(pista) ? { semente, nivel, v: VERSAO, pista } : null; }
  const n = /^\s*([FMD])2\s*-\s*([0-9A-Z]{1,6})\s*$/i.exec(t || ''), m = n || /^\s*([FMD])\s*-?\s*([0-9A-Z]{1,6})\s*$/i.exec(t || ''); if (!m) return null; const v = n ? 2 : 1, nivel = Object.keys(LET).find(k => LET[k] === m[1].toUpperCase()), semente = parseInt(m[2], 36), pista = semente > 0 && monta(semente, nivel, v);
  return pista && confere(pista) ? { semente, nivel, v, pista } : null;
}
