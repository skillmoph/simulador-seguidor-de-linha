// Mecanismos prontos para abrir na bancada, testar e mudar. x para a frente, y para cima, z para a direita.
import { ligaTudo } from './fios.js';
import { PRONTOS } from './prontos.js';
import { registra } from '../criar/solido.js';
import { pronta, doGuia, iniDe } from '../criar/modelos.js';
import { espelha } from './monta.js';
const q = (t, p, r = 0, o = {}) => ({ t, p, r, ...o });
// Giros mais usados: 12, eixo em pé; 4, motor de cabeça para baixo; 1, eixo apontado para a frente.
export const MECS = {
  spike: [
    { id: 'garra', n: 'Garra 36 com 36', d: 'O motor abre e fecha um dedo; a segunda engrenagem de 36 leva o mesmo movimento, ao contrário, para o outro.', olho: { alvo: [.1, .36, 0], dist: 4.4 }, l: [
      q('q75', [-1, 3, 0], 0, { c: 1 }), q('t1', [-4, 4, 2]), q('t1', [-4, 4, -2]), q('x5', [0, 4, -2], 12, { c: 0 }), q('x5', [2, 4, 2], 12, { c: 0 }), q('g36', [0, 4, -2], 12), q('g36', [2, 4, 2], 12), q('q75', [-1, 5, 0], 0, { c: 1 }),
      q('mm', [0, 8, -2], 4, { pt: 'E' }), q('b33', [0, 7, 1], 1, { c: 2 }), q('v3', [-1, 6, 2], 0, { c: 0 }), q('bu', [2, 6, 2], 12), q('d73', [0, 2, -8], 11, { c: 0 }), q('d44', [2, 2, 5], 1, { c: 0 }),
    ] },
    { id: 'braco', n: 'Braço com redução 12 para 36', d: 'A engrenagem pequena do motor precisa de três voltas para a grande dar uma. O braço sobe devagar e com três vezes mais força.', olho: { alvo: [.16, .3, -.1], dist: 4.2 }, l: [
      q('mm', [0, 3, 0], 0, { pt: 'E' }), q('v9', [2, 3, -2], 4, { c: 1 }), q('t1', [-2, 3, -3], 4), q('t1', [6, 3, -3], 4), q('x5', [0, 3, -2], 0, { c: 6 }), q('g12', [0, 3, -3]), q('x5', [3, 3, -3], 0, { c: 6 }), q('g36', [3, 3, -3]), q('bu', [3, 3, -1]), q('v9', [2, 3, -4], 4, { c: 1 }), q('d73', [9, 3, -5], 6, { c: 0 }),
    ] },
  ],
  ev3: [
    { id: 'garra', n: 'Garra com rosca sem fim', d: 'A rosca gira no meio de duas engrenagens de 24 e fecha os dois dedos juntos. Fechada, ela não abre sozinha.', olho: { alvo: [.1, .36, 0], dist: 4.4 }, l: [
      q('q75', [-1, 3, 0], 0, { c: 7 }), q('t1', [-4, 4, 2]), q('t1', [-4, 4, -2]), q('t1', [2, 4, 2]), q('t1', [2, 4, -2]), q('x5', [0, 4, -2], 12, { c: 6 }), q('x5', [0, 4, 2], 12, { c: 6 }), q('g24', [0, 4, -2], 12), q('g24', [0, 4, 2], 12), q('q75', [-1, 5, 0], 0, { c: 7 }), q('bu', [0, 6, -2], 12), q('bu', [0, 6, 2], 12),
      q('mme', [-5, 4, 0], 1, { pt: 'A' }), q('gs', [-1, 4, 0], 1), q('x7', [-3, 4, 0], 1, { c: 6 }), q('d64', [0, 2, -7], 11, { c: 4 }), q('d64', [0, 2, 7], 1, { c: 4 }),
    ] },
    { id: 'garra8', n: 'Garra 8, 24 e 24', d: 'A de 8 dentes move a primeira de 24, que move a segunda. Cada dedo gira três vezes mais devagar que o motor, um para cada lado.', olho: { alvo: [0, .52, .03], dist: 4.8 }, l: [
      q('v9', [0, 3, 0], 1, { c: 7 }), q('v3', [-1, 4, 4], 0, { c: 1 }), q('v3', [-1, 4, -4], 0, { c: 1 }), q('x5', [0, 4, -1], 12, { c: 6 }), q('x5', [0, 4, 2], 12, { c: 6 }), q('g24', [0, 4, -1], 12), q('g24', [0, 4, 2], 12), q('x4', [-2, 5, -1], 12, { c: 7 }), q('g8', [-2, 4, -1], 12), q('v9', [0, 5, 0], 1, { c: 7 }), q('v9', [-2, 5, 0], 1, { c: 7 }), q('bu', [0, 6, -1], 12), q('bu', [0, 6, 2], 12),
      q('mme', [-2, 6, -1], 4, { pt: 'A' }), q('d64', [0, 2, -6], 11, { c: 4 }), q('d64', [0, 2, 7], 1, { c: 4 }),
    ] },
  ],
  ard: [
    { id: 'garra', n: 'Garra de servo', d: 'O servo gira um dedo e os dentes da base levam o movimento para o outro, como nas garras de acrílico.', olho: { alvo: [.2, .36, 0], dist: 4 }, l: ligaTudo([
      q('ch3', [0, 3, 0], 0, { c: 8 }), q('y2', [2, 2, -1], 12), q('y3', [2, 3, 1], 12), q('yb', [2, 4, 1], 12), q('sv', [2, 4, -1], 7, { pt: '10' }), q('esq', [0, 4, -1], 2), q('dg', [2, 2, -1], 5, { c: 8 }), q('dg', [2, 2, 1], 15, { c: 8 }),
    ]) },
    { id: 'forte', n: 'Garra forte, 24 com 24', d: 'O servo grande MG996R faz cinco vezes mais força que o SG90. As engrenagens ficam em cima da placa e os dedos embaixo.', olho: { alvo: [.2, .42, 0], dist: 4.6 }, l: ligaTudo([
      q('ch3', [0, 3, 0], 0, { c: 1 }), q('y3', [2, 3, -1], 12), q('y4', [2, 3, 2], 12), q('h24', [2, 4, -1], 12, { c: 0 }), q('h24', [2, 4, 2], 12, { c: 0 }), q('yb', [2, 5, 2], 12), q('svg', [2, 5, -1], 7, { pt: '10' }), q('esq', [0, 4, -1], 2), q('dd', [2, 2, -1], 5, { c: 1 }), q('dd', [2, 2, 2], 15, { c: 1 }),
    ]) },
  ],
};
// Um robô inteiro com garra de engrenagens: a garra de rosca sem fim presa na frente do EV3, embaixo do ultrassônico.
MECS.ev3.push({ id: 'robo', robo: 1, n: 'Robô com garra de rosca', d: 'O robô de linha com a garra de rosca na frente. Teste a garra e depois programe o resgate: ela segura a vítima e leva até a área.', olho: { alvo: [.3, .5, 0], dist: 7 }, l: [...PRONTOS.ev3, ...MECS.ev3[0].l.map(o => ({ ...o, p: [o.p[0] + 15, o.p[1], o.p[2]] })), q('v5', [7, 4, 2], 17, { c: 6 }), q('v5', [7, 4, -2], 17, { c: 6 })] });

// A garra criada no simulador, com o dedo e o espelho dele. A peça só é calculada quando alguém abre a lista.
const criada = (kit, c, p, base, o) => { let l = null; return { id: 'criada', n: 'Garra criada no simulador', cria: 1, ...o, get l() { if (!l) { const d = { ...pronta('garra', kit), c }, t = registra(d), e = q(t, p, 4, { c }), P = [...base(), e, espelha(e)]; l = kit === 'ard' ? ligaTudo(P) : P; } return l; } }; };
const moldura = (m, c, x) => [m, q('v5', [0, 6, 0], 1, { c }), q('x5', [0, 7, -1], 12, { c: x }), q('x3', [0, 6, 1], 12, { c: x }), q('bu', [0, 7, 1], 12), q('q75', [3, 7, 4], 0, { c })];
MECS.spike.push(criada('lego', 8, [0, 5, -1], () => [...moldura(q('mm', [0, 9, -1], 4, { pt: 'E' }), 1, 0), q('v3', [1, 8, 1], 17, { c: 1 })], { d: 'Um dedo no eixo do motor e o espelho dele num eixo solto. Os dentes da peça levam o movimento. Abra para mudar o tamanho, as janelas e os dentes.', olho: { alvo: [.3, .5, 0], dist: 4.6 } }));
MECS.ev3.push(criada('lego', 4, [0, 5, -1], () => [...moldura(q('mme', [0, 9, -1], 4, { pt: 'A' }), 7, 6), q('q75', [1, 8, 0], 0, { c: 7 })], { d: 'Um dedo no eixo do motor médio e o espelho dele num eixo solto. Os dentes da peça levam o movimento. Abra para mudar o tamanho e as janelas.', olho: { alvo: [.3, .5, 0], dist: 4.8 } }));
MECS.ard.push(criada('ard', 8, [2, 5, -1], () => MECS.ard[0].l.filter(o => o.t !== 'dg').map(({ w, ...o }) => ({ ...o, p: [o.p[0], o.p[1] + 3, o.p[2]] })), { d: 'O dedo vai parafusado no braço do servo e o espelho gira num espaçador. Troque o tamanho da vítima, as janelas e os dentes e imprima em 3D.', olho: { alvo: [.4, .5, 0], dist: 4.6 } }));
// Um robô inteiro com chassi e garra criados, em cima das peças de sempre: os furos dos dois caem na mesma malha.
let roboC = null; MECS.ard.push({ id: 'robo', robo: 1, cria: 1, n: 'Robô com chassi e garra criados', d: 'O chassi e os dois dedos saem da impressora 3D; motores, placa, sensores e servo são os de sempre. Abra para mudar qualquer peça.', olho: { alvo: [.35, .45, 0], dist: 7.6 }, get l() {
  if (roboC) return roboC; const ch = registra(doGuia('chassi', { ...iniDe('chassi', 'ard'), L: 184, W: 88, gr: 8, jan: 1, jx: -16, jl: 24, jw: 24 }, 'ard', { c: 1 })), de = t => PRONTOS.ard.filter(o => o.t === t).map(({ w, ...o }) => o), em = (o, x, y) => ({ ...o, p: [x, y, o.p[2]] });
  return roboC = ligaTudo([q(ch, [-1, 5, 0], 0, { c: 1 }), ...de('tt').map(o => o.p[2] > 0 ? { ...o, pt: '3 e 11' } : o), ...de('r65'), q('boba', [-10, 0, 0]), ...de('l298'), q('pilha', [-8, 6, 0]), q('uno', [1, 6, 0]), q('proto', [-8, 9, 0]), em(de('mpu')[0], -9, 6), ...de('e2').map(o => em(o, 8, 3)), ...de('tcs').map(o => em(o, 8, 1)), ...MECS.ard.find(m => m.id === 'criada').l.map(({ w, ...o }) => ({ ...o, p: [o.p[0] + 13, o.p[1], o.p[2]] })), q('e3', [9, 7, 1]), q('e3', [9, 7, -1]), em(de('hc')[0], 10, 10)]);
} });
