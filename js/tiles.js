import { mapa } from './traco.js';
// Ladrilhos de 300 x 300 mm. Lados: 0 norte, 1 leste, 2 sul, 3 oeste.
// Quadrantes das marcas verdes: 0 NE, 1 SE, 2 SO, 3 NO.
export const MID = [[150, 0], [300, 150], [150, 300], [0, 150]];
const N = MID[0], E = MID[1], S = MID[2], W = MID[3];
const arc = (cx, cy, r, d0, d1) => {
  const n = Math.max(8, Math.ceil(Math.abs(d1 - d0) / 6)), out = [];
  for (let i = 0; i <= n; i++) { const a = (d0 + (d1 - d0) * i / n) * Math.PI / 180; out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return out;
};
const T = {};
const line = (id, n, g, a, b, mid = [], o = {}) => { T[id] = { id, n, g, routes: [{ a, b, pts: [MID[a], ...mid, MID[b]], gaps: o.gaps || [] }], marks: o.marks || [], score: o.score }; };
const multi = (id, n, g, routes, o = {}) => { T[id] = { id, n, g, routes: routes.map(([a, b, mid]) => ({ a, b, pts: [MID[a], ...mid, MID[b]], gaps: [] })), marks: [], ...o }; };
const cross = (id, n, arms, q = []) => { T[id] = { id, n, g: 'inter', arms, q, score: 'inter' }; };

line('reta', 'Reta', 'reta', 2, 0);
line('desvio', 'Desvio', 'reta', 2, 0, [[150, 205], [95, 150], [150, 95]]);
line('esse', 'S suave', 'reta', 2, 0, [[150, 265], [153, 245], [163, 228], [178, 214], [188, 200], [190, 186], [184, 168], [170, 154], [150, 150], [130, 146], [116, 132], [110, 114], [112, 100], [122, 86], [137, 72], [147, 55], [150, 35]]);
line('degraus', 'S quadrado', 'reta', 2, 0, [[150, 260], [190, 260], [190, 150], [110, 150], [110, 40], [150, 40]]);
line('ameia', 'Ameia', 'reta', 2, 0, [[150, 285], [80, 285], [80, 195], [150, 195], [150, 105], [80, 105], [80, 15], [150, 15]]);
line('zig2', 'Zigue-zague aberto', 'reta', 2, 0, [[227, 223], [73, 77]]);
line('zig6', 'Zigue-zague fechado', 'reta', 2, 0, [[150, 277], [129, 256], [171, 214], [129, 171], [171, 129], [129, 86], [171, 44], [150, 23]]);
line('escada', 'Escada', 'reta', 2, 0, [[150, 260], [210, 260], [210, 200], [270, 200], [270, 100], [210, 100], [210, 40], [150, 40]]);
line('seta', 'Seta', 'reta', 2, 0, [[290, 150]]);
line('ce', 'C na borda', 'reta', 2, 0, [[150, 290], [290, 290], [290, 10], [150, 10]]);

line('suave', 'Curva suave', 'curva', 2, 1, arc(300, 300, 150, 180, 270).slice(1, -1));
line('seca', 'Curva de 90°', 'curva', 2, 1, [[150, 150]]);
line('diag', 'Diagonal', 'curva', 2, 1);
line('chanfro', 'Curva chanfrada', 'curva', 2, 1, [[150, 221], [221, 150]]);
line('borda', 'Curva na borda', 'curva', 2, 1, [[150, 290], [290, 290], [290, 150]]);
line('degrau', 'Curva em degrau', 'curva', 2, 1, [[150, 200], [200, 200], [200, 150]]);
line('volta', 'Volta longa', 'curva', 2, 1, arc(150, 150, 90, 90, 360));
line('gancho', 'Gancho', 'curva', 2, 1, [[150, 210], [110, 210], [110, 110], [210, 110], [210, 150]]);
line('ganchao', 'Gancho grande', 'curva', 2, 1, [[150, 240], [60, 240], [60, 60], [240, 60], [240, 150]]);

multi('duplad', 'Duas diagonais', 'dupla', [[2, 1, []], [0, 3, []]]);
multi('duplam', 'Curva e diagonal', 'dupla', [[2, 1, []], [0, 3, arc(0, 0, 150, 0, 90).slice(1, -1)]]);
multi('duplac', 'Duas curvas', 'dupla', [[2, 1, arc(300, 300, 150, 180, 270).slice(1, -1)], [0, 3, arc(0, 0, 150, 0, 90).slice(1, -1)]]);
multi('viaduto', 'Viaduto', 'livre', [[3, 1, []], [2, 0, []]], { bridge: true });

const gap = (id, n, gaps) => line(id, n, 'gap', 2, 0, [], { gaps, score: 'gap' });
gap('gap5', 'Gap de 5 cm', [[125, 175]]);
gap('gap10', 'Gap de 10 cm', [[100, 200]]);
gap('gap15', 'Gap de 15 cm', [[75, 225]]);
gap('gap20', 'Gap de 20 cm', [[50, 250]]);
gap('gapd', 'Gap duplo', [[25, 125], [175, 275]]);
gap('gapt', 'Gap triplo', [[25, 75], [125, 175], [225, 275]]);
gap('gapf', 'Gap fora do centro', [[75, 175]]);

const X = [0, 1, 2, 3], TF = [1, 2, 3], TD = [0, 1, 2], TE = [0, 2, 3];
cross('x', 'Cruzamento', X);
cross('xd', 'Cruzamento, verde à direita', X, [1]);
cross('xe', 'Cruzamento, verde à esquerda', X, [2]);
cross('x2', 'Cruzamento, dois verdes', X, [1, 2]);
cross('xa', 'Cruzamento, verde depois', X, [0]);
cross('xa2', 'Cruzamento, dois verdes depois', X, [0, 3]);
cross('xo', 'Cruzamento, verdes opostos', X, [1, 3]);
cross('x3', 'Cruzamento, três verdes', X, [1, 2, 0]);
cross('x4', 'Cruzamento, quatro verdes', X, [0, 1, 2, 3]);
cross('t', 'T de frente', TF);
cross('td', 'T, verde à direita', TF, [1]);
cross('te', 'T, verde à esquerda', TF, [2]);
cross('t2', 'T, dois verdes', TF, [1, 2]);
cross('ld', 'Saída à direita', TD);
cross('ldv', 'Saída à direita, verde', TD, [1]);
cross('lda', 'Saída à direita, verde depois', TD, [0]);
cross('ld2', 'Saída à direita, dois verdes', TD, [1, 2]);
cross('le', 'Saída à esquerda', TE);
cross('lev', 'Saída à esquerda, verde', TE, [2]);
cross('lea', 'Saída à esquerda, verde depois', TE, [3]);
cross('le2', 'Saída à esquerda, dois verdes', TE, [1, 2]);
const ring = arc(150, 150, 90, 0, 360);
line('rotd', 'Rotatória, primeira saída', 'inter', 2, 1, arc(150, 150, 90, 90, 0), { score: 'inter', marks: [[175, 265], [265, 175]] });
line('rotf', 'Rotatória em frente', 'inter', 2, 0, arc(150, 150, 90, 90, -90), { score: 'inter', marks: [[175, 265], [175, 35]] });
line('rotl', 'Rotatória, volta longa', 'inter', 2, 1, arc(150, 150, 90, 90, 360), { score: 'inter', marks: [[125, 265], [265, 125]] });
for (const k of ['rotd', 'rotf', 'rotl']) T[k].extra = [ring];
line('rotc', 'Rotatória cortada', 'inter', 2, 1, arc(150, 150, 90, 90, 0), { score: 'inter', marks: [[175, 265], [265, 175]] });
T.rotc.extra = [[...arc(150, 150, 90, -90, 180), [150, 150], [150, 60]]];

// Ladrilhos da figura do manual (p. 25) feitos de linhas soltas: o caminho sai do desenho, como nos ladrilhos criados.
const dese = (id, n, g, lin, marks = []) => { T[id] = { id, n, g, lin: lin.map(q => Array.isArray(q) ? { p: q, k: 'r' } : q), gaps: [], marks, score: g === 'inter' ? 'inter' : undefined }; };
const quina = (x, y, d0) => arc(x, y, 20, d0, d0 + 90);
dese('pracal', 'Praça, saída ao lado', 'inter', [[[150, 300], [150, 236]], [[0, 150], [64, 150]], { p: [[218, 206], ...arc(198, 216, 20, 0, 90), ...arc(84, 216, 20, 90, 180), ...arc(84, 84, 20, 180, 270), ...arc(198, 84, 20, 270, 360), [218, 94]] }], [[125, 261], [39, 175]]);
dese('pracaf', 'Praça em frente', 'inter', [[[150, 300], [150, 236]], [[150, 0], [150, 64]], { p: [[232, 188], ...arc(212, 216, 20, 0, 90), ...arc(84, 216, 20, 90, 180), ...arc(84, 84, 20, 180, 270), ...arc(212, 84, 20, 270, 360), [232, 112]] }], [[125, 261], [125, 39]]);
dese('u', 'U com retorno', 'curva', [{ p: [[0, 150], ...arc(32, 170, 20, -90, 0), ...arc(92, 170, 40, 180, 0), ...arc(170, 78, 38, 180, 270), ...arc(212, 78, 38, -90, 0), ...arc(212, 226, 38, 0, 90), ...arc(176, 290, 26, -90, -180), [150, 300]], k: 'l' }]);
dese('ziga', 'Zigue-zague leve', 'reta', [[[150, 0], [186, 72], [114, 222], [150, 300]]]);
T.x3.g = T.x4.g = 'livre'; T.x3.livre = T.x4.livre = T.viaduto.livre = true; // não estão nos exemplos do manual: só para treinar

T.inicio = { id: 'inicio', n: 'Início', g: 'ponta', end: 0, bar: '#14181d' };
T.chegada = { id: 'chegada', n: 'Chegada', g: 'ponta', end: 2, bar: '#d3262e' };

export const TILES = T;
export const GROUPS = [['ponta', 'Início e fim'], ['reta', 'Retas'], ['curva', 'Curvas'], ['dupla', 'Duplos'], ['gap', 'Gaps'], ['inter', 'Interseções'], ['elem', 'Elementos'], ['sala', 'Resgate'], ['meus', 'Criados'], ['livre', 'Só para treinar']];
export const ELEMS = {
  cp: { n: 'Checkpoint' }, lad: { n: 'Ladeira' }, rampa: { n: 'Morrinho', livre: true }, gang: { n: 'Gangorra' },
  lomb: { n: 'Redutor' }, obst: { n: 'Obstáculo' }, pass: { n: 'Passagem' },
};
// Redutores de velocidade: [x do meio, y do meio, ângulo, comprimento, altura]. A quantidade é de quem monta a pista.
export const DOIS = [[150, 100, 0, 256, 10], [150, 200, 0, 256, 10]], MAXRED = 20;
export const redutores = (track, c) => c.b || track.custom?.[c.t]?.bumps || (c.e === 'lomb' ? DOIS : []);
export const espalha = n => Array.from({ length: n }, (_, i) => [150, Math.round(300 * (i + .5) / n), 0, 256, 10]);
/** A mesma lista com `n` redutores: distribui por igual quando ninguém mexeu neles; senão, põe no maior espaço livre ou tira o último. */
export function quantos(l, n) {
  const igual = l.every(q => q[0] === 150 && !q[2] && q[3] === 256 && q[4] === l[0][4]); if (igual) return espalha(n).map(q => [...q.slice(0, 4), l[0]?.[4] || 10]); const o = l.map(q => [...q]);
  while (o.length > n) o.pop(); while (o.length < n) { const y = [0, ...o.map(q => q[1]).sort((a, b) => a - b), 300]; let m = 0; for (let i = 1; i < y.length; i++) if (y[i] - y[i - 1] > y[m + 1] - y[m]) m = i - 1; o.push([150, Math.round((y[m] + y[m + 1]) / 2), 0, 256, 10]); } return o;
}
const feitos = new WeakMap();
export function customTile(d) {
  let t = feitos.get(d); if (t) return t; const o = { id: d.id, n: d.n, g: 'meus', custom: true };
  t = d.lin ? { ...o, lin: d.lin, gaps: d.gaps || [], marks: d.marks || [], bumps: d.bumps || [] } : { ...o, routes: [{ a: d.a, b: d.b, pts: d.pts, gaps: d.gaps || [] }], marks: [], score: d.gaps?.length ? 'gap' : undefined };
  if (t.lin && mapa(t).cruz.length) t.score = 'inter'; feitos.set(d, t); return t;
}
export const tileOf = (track, id) => T[id] || (track.custom?.[id] ? customTile(track.custom[id]) : null);
