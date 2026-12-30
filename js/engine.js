import { MID, tileOf, redutores } from './tiles.js';
import { mapa, percurso } from './traco.js';
export const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
// Casas do nível 1 têm chave "x,y"; as do nível 2, elevadas, têm "x,y,1".
export const key = (x, y, z) => x + ',' + y + (z ? ',1' : '');
export const lerK = k => { const [x, y, z = 0] = k.split(',').map(Number); return { x, y, z }; };
export const xf = ([x, y], r, m) => { if (m) x = 300 - x; for (let i = 0; i < r; i++) [x, y] = [300 - y, x]; return [x, y]; };
const toWorld = (s, c) => ((c.m ? (4 - s) % 4 : s) + c.r) % 4;
const toLocal = (s, c) => { const t = (s - c.r + 4) % 4; return c.m ? (4 - t) % 4 : t; };
// Ladeira: ocupa a casa do nível 1 e sobe até o nível 2. `s` é o lado do alto; sem ele, a subida acompanha o giro do ladrilho.
export const lad = c => c?.e === 'lad';
export const alto = c => c.s ?? toWorld(0, c);
/** Ladeiras em fila, uma continuando a outra, dividem a subida: { a: lado do alto, i: posição a partir do pé, n: quantas são }. */
export function fila(track, x, y, c = track.cells[key(x, y)]) { const a = alto(c), conta = q => { let n = 0; for (;;) { const o = track.cells[key(x + DX[a] * q * (n + 1), y + DY[a] * q * (n + 1))]; if (!lad(o) || alto(o) !== a) return n; n++; } }, i = conta(-1); return { a, i, n: i + 1 + conta(1) }; }
export const grausLad = n => Math.atan(109 / 300 / n) * 180 / Math.PI;
export const aceitaLad = (track, id) => { const t = tileOf(track, id); if (t?.lin) { const p = mapa(t).portas, g = p.length === 2 && p[0] === 0 && p[1] === 2 && percurso(t, 2); return !!g && g.out === 0 && !g.back; } return !!t?.routes && t.routes.length === 1 && t.routes[0].a + t.routes[0].b === 2 && t.routes[0].a !== 1; };
// Nível em que a linha sai do ladrilho da casa x,y pelo lado s: 0, 1 ou uma fração, no meio de uma fila de ladeiras.
// Pela lateral, só liga com outra ladeira na mesma altura e com a mesma subida: aí o nível é um texto, igual nas duas.
export function saida(track, x, y, c, z, s) { if (!lad(c)) return z; const { a, i, n } = fila(track, x, y, c); return s === a ? (i + 1) / n : s === (a + 2) % 4 ? i / n : `${a}:${i}/${n}`; }
// Casa que continua a linha para o lado s, no nível L.
export function vizinha(track, x, y, s, L) {
  const X = x + DX[s], Y = y + DY[s], inn = (s + 2) % 4, r = track.cells[key(X, Y)]; if (lad(r)) return { x: X, y: Y, z: 0, c: r, inn, liga: saida(track, X, Y, r, 0, inn) === L };
  const c = (L === 0 || L === 1) && track.cells[key(X, Y, L)]; return c ? { x: X, y: Y, z: L, c, inn, liga: true } : null;
}
export const plen = p => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l; };

export function ports(track, c) {
  const t = tileOf(track, c.t); if (!t) return [];
  const l = t.lin ? mapa(t).portas : t.arms || (t.end != null ? [t.end] : t.routes.flatMap(r => [r.a, r.b]));
  return l.map(s => toWorld(s, c));
}
// Caminho dentro de um ladrilho, entrando pelo lado `side`.
export function go(track, c, side) {
  const t = tileOf(track, c.t), s = toLocal(side, c), w = p => p.map(q => xf(q, c.r, c.m));
  if (t.lin) { const p = percurso(t, s); return p.err ? { err: p.err } : { out: toWorld(p.out, c), pts: w(p.pts), gaps: p.gaps, cruz: p.cruz, ...(p.back ? { back: true, rpts: w(p.rpts) } : {}) }; }
  if (t.arms) {
    if (!t.arms.includes(s)) return { err: 'A linha não continua aqui' };
    const a = t.q.includes(s), b = t.q.includes((s + 3) % 4);
    if (a && b) return { back: true, out: side, pts: w([MID[s], [150, 150]]), gaps: [] };
    const o = a ? (s + 1) % 4 : b ? (s + 3) % 4 : (s + 2) % 4;
    if (!t.arms.includes(o)) return { err: a || b ? 'O verde aponta para um lado sem linha' : 'Falta marca verde: não dá para seguir reto' };
    return { out: toWorld(o, c), pts: w([MID[s], [150, 150], MID[o]]), gaps: [] };
  }
  if (t.end != null) return t.end === s ? { end: c.t, pts: w([MID[s], [150, 150]]), gaps: [] } : { err: 'A linha não continua aqui' };
  for (const r of t.routes) {
    if (r.a === s) return { out: toWorld(r.b, c), pts: w(r.pts), gaps: r.gaps };
    if (r.b === s) { const L = plen(r.pts); return { out: toWorld(r.a, c), pts: w([...r.pts].reverse()), gaps: r.gaps.map(([p, q]) => [L - q, L - p]).reverse() }; }
  }
  return { err: 'A linha não continua aqui' };
}
export const inRoom = (track, x, y) => { const r = track.room; return !!r && x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h; };
export function roomDoors(track) {
  const r = track.room, out = []; if (!r) return out;
  const add = (x, y, s) => { const c = track.cells[key(x + DX[s], y + DY[s])]; if (c && saida(track, x + DX[s], y + DY[s], c, 0, (s + 2) % 4) === 0 && !inRoom(track, x + DX[s], y + DY[s]) && ports(track, c).includes((s + 2) % 4)) out.push({ x, y, s }); };
  for (let i = 0; i < r.w; i++) { add(r.x + i, r.y, 0); add(r.x + i, r.y + r.h - 1, 2); }
  for (let j = 0; j < r.h; j++) { add(r.x, r.y + j, 3); add(r.x + r.w - 1, r.y + j, 1); }
  return out;
}
export function roomCorners(track) {
  const r = track.room, d = roomDoors(track);
  const all = [[r.x, r.y, 0], [r.x + r.w - 1, r.y, 1], [r.x + r.w - 1, r.y + r.h - 1, 2], [r.x, r.y + r.h - 1, 3]];
  let f = all.filter(([x, y]) => !d.some(q => q.x === x && q.y === y)); if (f.length < 2) f = all;
  const pairs = []; for (const a of f) for (const b of f) if (a !== b) pairs.push([a, b]);
  const [g, v] = pairs[(r.k || 0) % pairs.length];
  return { green: g, red: v, n: pairs.length };
}
const elemScore = { obst: 'obst', rampa: 'rampa', lad: 'rampa', gang: 'gang' };

export function trace(track) {
  const cells = Object.entries(track.cells), warn = [], steps = [];
  const starts = cells.filter(([, c]) => c.t === 'inicio');
  const res = (ok, msg, cell) => {
    const seen = new Set(steps.map(s => key(s.x, s.y, s.z)));
    const extra = cells.filter(([k]) => !seen.has(k)).length;
    const lines = steps.filter(s => !s.room && s.c.t !== 'inicio' && s.c.t !== 'chegada');
    if (ok) {
      if (lines.length < 8) warn.push('O manual pede pelo menos 8 ladrilhos entre o início e a chegada.');
      if (!steps.some(s => s.cp)) warn.push('Sem checkpoint: os ladrilhos do percurso não valem ponto.');
      if (extra) warn.push(extra === 1 ? '1 ladrilho fica fora do caminho do robô.' : extra + ' ladrilhos ficam fora do caminho do robô.');
    }
    if (steps.some(s => s.cp && s.items.length)) warn.push('Checkpoint não deve ficar em ladrilho que vale ponto (gap, redutor, interseção etc.).');
    if (steps.some(s => ['rampa', 'gang'].includes(s.c?.e) && s.out !== (s.inn + 2) % 4)) warn.push('Morrinho e gangorra ficam melhor onde a linha segue em frente.');
    if (track.room && roomDoors(track).length > 2) warn.push('Mais de duas linhas tocam a sala de resgate.');
    return { ok, msg, cell, steps, warn, extra };
  };
  if (!starts.length) return res(false, 'Coloque o ladrilho de início.');
  if (starts.length > 1) return res(false, 'Há mais de um ladrilho de início.', starts[1][0]);
  let { x, y, z } = lerK(starts[0][0]), c = starts[0][1], side = ports(track, c)[0], L = saida(track, x, y, c, z, side); // L: nível em que a linha está
  steps.push({ x, y, z, c, out: side, pts: go(track, c, side).pts.reverse(), gaps: [], items: [] });
  const seen = new Set();
  for (let i = 0; i < 1500; i++) {
    const px = x, py = y, pz = z, viz = vizinha(track, x, y, side, L); x += DX[side]; y += DY[side]; const inn = (side + 2) % 4;
    if (!L && inRoom(track, x, y)) {
      if (steps.some(s => s.room)) return res(false, 'O robô volta para a sala de resgate.', key(x, y));
      const outs = roomDoors(track).filter(d => !(d.x === x && d.y === y && d.s === inn));
      z = 0; const base = { room: true, x, y, z, in: { x, y, s: inn }, items: [] };
      if (!outs.length) { steps.push(base); return res(false, 'Falta a linha de saída da sala de resgate.', key(x, y)); }
      steps.push({ ...base, exit: outs[0] }); ({ x, y } = outs[0]); side = outs[0].s; continue;
    }
    if (!viz && typeof L === 'string') { const r = res(false, 'A linha sai pela lateral da ladeira. Ponha outra ladeira ao lado, subindo para o mesmo lado.', key(px, py, pz)); r.prox = { x, y, z: 0, inn, lad: +L[0], L }; return r; }
    if (!viz) {
      const outro = track.cells[key(x, y, !L)], r = res(false, outro ? (L ? 'A linha está no andar de cima e o próximo ladrilho está no de baixo. Ligue os dois com uma ladeira.' : 'A linha está no andar de baixo e o próximo ladrilho está no de cima. Ligue os dois com uma ladeira.') : L ? 'A linha acaba aqui, no andar de cima. Continue a pista.' : 'A linha acaba aqui. Continue a pista.', key(px, py, pz));
      r.prox = { x, y, z: L, inn }; return r;
    }
    if (!viz.liga && typeof L === 'string') return res(false, 'A linha sai pela lateral da ladeira, mas a do lado sobe diferente. Deixe as duas com a mesma subida e o mesmo comprimento.', key(x, y));
    if (!viz.liga && typeof saida(track, x, y, viz.c, 0, inn) === 'string') return res(false, 'A linha bate na lateral da ladeira. Vire a ladeira ou ponha outra ao lado, com a mesma subida.', key(x, y));
    if (!viz.liga) return res(false, L ? 'A linha está no andar de cima e bate no pé ou na lateral da ladeira. Gire a ladeira.' : 'A linha está no andar de baixo e bate no alto ou na lateral da ladeira. Gire a ladeira.', key(x, y));
    ({ c, z } = viz);
    const st = x + ',' + y + ',' + z + ',' + inn; if (seen.has(st)) return res(false, 'O robô fica dando voltas sem chegar ao fim.', key(x, y, z)); seen.add(st);
    const g = go(track, c, inn);
    if (g.err) return res(false, g.err + '.', key(x, y, z));
    const t = tileOf(track, c.t), items = [];
    if (g.back) items.push('beco'); else if (t.lin) { if (g.cruz) items.push('inter'); } else if (t.score) items.push(t.score); if (t.lin && g.gaps.length) items.push('gap'); if (redutores(track, c).length) items.push('lomb');
    if (elemScore[c.e]) items.push(elemScore[c.e]);
    steps.push({ x, y, z, inn, c, ...g, cp: !!c.c, items });
    if (g.end === 'chegada') return res(true, 'Pista completa');
    if (g.end) return res(false, 'O caminho volta para o início.', key(x, y, z));
    side = g.out; L = saida(track, x, y, c, z, side);
  }
  return res(false, 'Pista longa demais.');
}
export function summary(tr) {
  const el = { obst: 0, gang: 0, gap: 0, lomb: 0, rampa: 0, inter: 0, beco: 0 }, cps = []; let n = 0;
  for (const s of tr.steps) {
    if (s.room || s.c.t === 'inicio') continue;
    for (const i of s.items) el[i]++;
    if (s.c.t === 'chegada') continue;
    n++; if (s.cp) { cps.push(n); n = 0; }
  }
  return { el, cps, room: tr.steps.some(s => s.room && s.exit), tiles: tr.steps.filter(s => !s.room).length };
}
// Pistas do formato antigo guardavam só "rampa" e a altura era adivinhada: a primeira subia, a seguinte descia.
// Aqui esse par vira ladeira com o trecho do meio no nível 2. Rampa sem par continua como morrinho.
export function eleva(track) {
  const ks = Object.keys(track.cells); if (!ks.some(k => track.cells[k].e === 'rampa') || ks.some(k => k.split(',').length > 2 || lad(track.cells[k]))) return track;
  const tr = trace(track), N = {}, R = []; let n = 0; if (!tr.ok) return track;
  for (const s of tr.steps) {
    if (s.room) { if (n) return track; continue; } const k = key(s.x, s.y);
    if (s.c.e === 'rampa') { if (N[k] != null || s.out !== (s.inn + 2) % 4 || !aceitaLad(track, s.c.t)) return track; N[k] = 'r'; R.push([k, n ? s.inn : s.out]); n = 1 - n; }
    else if (N[k] != null && N[k] !== n) return track; else N[k] = n;
  }
  if (n) return track; const cells = {}, em = Object.fromEntries(R);
  for (const [k, c] of Object.entries(track.cells)) { if (em[k] != null) { const o = { ...c, e: 'lad' }; if (alto(o) !== em[k]) o.r = (o.r + 2) % 4; cells[k] = o; } else cells[N[k] === 1 ? k + ',1' : k] = c; }
  return { ...track, cells };
}
