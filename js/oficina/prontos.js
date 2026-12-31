// Um robô pronto de cada kit. A ordem das peças é a ordem do passo a passo.
import { espelha } from './monta.js';
import { ligaTudo } from './fios.js';
const q = (t, p, r = 0, o = {}) => ({ t, p, r, ...o }), par = (e, d = {}, x = {}) => [{ ...e, ...d }, { ...espelha(e), ...x }];
const cor = (id, n, pt) => ({ id, n, pt }), T = 1, V = 4, X = 15; // T: atravessado, com os furos para cima. V: de lado, com os furos para a direita. X: atravessado, com os furos para a frente
export const PRONTOS = {
  spike: [
    ...par(q('mm', [0, 3, 4]), { pt: 'B' }, { pt: 'A' }), q('hub', [-2, 5, 0]), ...par(q('r56', [0, 3, 7])), q('v3', [-7, 4, 0], T, { c: 1 }), q('bola', [-7, 0, 0]),
    ...par(q('v15', [1, 5, 4], V, { c: 0 })), q('q75', [6, 5, 0], T, { c: 1 }), q('v11', [9, 5, 0], T, { c: 0 }), ...par(q('v7', [7, 6, 3], 0, { c: 1 })),
    q('cs', [9, 2, -3], 0, cor('c1', 'esquerda', 'C')), q('cs', [9, 2, 0], 0, cor('c2', 'centro', 'E')), q('cs', [9, 2, 3], 0, cor('c3', 'direita', 'D')), ...par(q('b33', [3, 9, 2], 0, { c: 1 })), q('ds', [8, 9, 0], 0, cor('d1', 'frente', 'F')),
  ],
  ev3: [
    ...par(q('ml', [0, 3, 3]), { pt: 'C' }, { pt: 'B' }), q('v9', [-11, 4, 0], X, { c: 6 }), ...par(q('r56e', [0, 3, 7])), ...par(q('v3', [-12, 4, 1], 18, { c: 7 })), q('bolae', [-13, 0, 0]),
    ...par(q('c22', [-11, 8, 2], 10, { c: 7 })), ...par(q('l35', [-4, 8, 2], V, { c: 7 })), ...par(q('c22', [1, 8, 3], 10, { c: 7 })), q('ev3', [-5, 9, 0]),
    ...par(q('v13', [1, 6, 4], V, { c: 6 })), q('q75', [4, 6, 0], T, { c: 7 }), q('ce', [9, 2, -3], 0, cor('c1', 'esquerda', '4')), q('ce', [9, 2, 3], 0, cor('c3', 'direita', '1')),
    ...par(q('c22', [6, 7, 1], 0, { c: 7 })), q('de', [10, 7, 0], 0, cor('d1', 'frente', '2')), q('ge', [-1, 13, -5], 0, { pt: '3' }),
  ],
  ard: ligaTudo([
    q('ch', [1, 5, 0], 0, { c: 8 }), ...par(q('tt', [0, 3, 4]), { pt: '9 e 10' }, { pt: '5 e 6' }), ...par(q('r65', [0, 3, 7])), q('boba', [-6, 0, 0]), q('l298', [0, 4, 0], 8), q('pilha', [-4, 6, 0]), q('uno', [5, 6, 0]), q('proto', [-4, 9, 0]), q('mpu', [-5, 6, 4], 0, { pt: 'I2C' }),
    ...[[-3, 'c1', 'esquerda', 'A0'], [0, 'c2', 'centro', 'A1'], [3, 'c3', 'direita', 'A2']].flatMap(([z, i, n, p]) => [q('e2', [9, 3, z]), q('tcs', [9, 1, z], 0, cor(i, n, p))]), q('hc', [11, 6, 0], 0, cor('d1', 'frente', '7 e 8')),
  ]),
};
// O carro do RoboKit: o Arduino do simulador com as três chapas de acrílico do carro original
// (inferior, do meio e superior, presas por espaçadores) e os três sensores de linha embaixo,
// que é o que faz ele treinar nas pistas.
export const ROBOKIT = ligaTudo([
  ...PRONTOS.ard.map(o => o.t === 'ch' ? { ...o, t: 'rkd1', c: 5 } : o.t === 'r65' ? { ...o, c: 0 } : o.t === 'pilha' ? { ...o, c: 1 } : o),
  ...[[-7, 6, -4], [7, 6, -4], [-7, 6, 4], [7, 6, 4]].map(p => q('e4', p)), q('rkd2', [1, 10, 0], 0, { c: 5 }),
  ...[[-6, 11, -4], [6, 11, -4], [-6, 11, 4], [6, 11, 4]].map(p => q('e4', p)), q('rkd3', [1, 15, 0], 0, { c: 5 }),
]);
// O robô de resgate de cada kit: o mesmo de cima, com dois sensores de cor e uma garra que desce sobre a vítima. Ele começa com a garra levantada.
const P1 = 17, P2 = 16, mexe = (l, f) => l.flatMap(o => { const n = f(o); return n == null ? [o] : [].concat(n); }), gaiola = (x, h, d, e) => [q('c22', [x, h, d], 22, { c: 7 }), q('c22', [x, h, e], 20, { c: 7 })]; // P1: em pé, com os furos para o lado. P2: em pé, com os furos para a frente
export const RESGATE = {
  spike: [
    ...mexe(PRONTOS.spike, o => o.t === 'cs' && !o.p[2] ? [] : o.t === 'v11' ? { ...o, t: 'v9' } : o.t === 'b33' ? [{ ...o, p: [5, 7, o.p[2]] }, { ...o, p: [5, 8, o.p[2]] }] : o.t === 'ds' ? { ...o, p: [10, 8, 0] } : ['hub', 'v3', 'bola'].includes(o.t) ? { ...o, p: [o.p[0] - 4, o.p[1], o.p[2]] } : null), q('mm', [6, 3, 0], 0, { pt: 'E' }),
    q('t1', [6, 3, 3], 4), ...[4, -3, -5].map(z => q('t2', [6, 3, z], 4)), q('v13', [6, 9, 6], P1, { c: 0 }), q('v13', [6, 9, -6], P1, { c: 0 }), ...gaiola(6, 15, 5, -5), q('v11', [7, 15, 0], X, { c: 0 }),
  ],
  ev3: [
    ...PRONTOS.ev3, q('mme', [5, 3, 5], 10, { pt: 'A' }), q('v3', [7, 5, 2], P2, { c: 7 }),
    q('v15', [5, 10, 6], P1, { c: 4 }), ...gaiola(5, 17, 5, -5), q('v11', [6, 17, 0], X, { c: 4 }), q('v7', [5, 14, -6], P1, { c: 4 }),
  ],
  ard: ligaTudo([
    ...mexe(PRONTOS.ard, o => { const { w, ...r } = o; return r.t === 'tt' && r.p[2] > 0 ? { ...r, pt: '3 e 11' } : r; }), q('sv', [6, 3, 5], 0, { pt: '10' }), q('ga', [6, 3, 6], 16, { c: 8 }),
  ]),
};
// O robô do nível 2: a garra fecha, sobe por cima da barreira de 6 cm e solta lá dentro. O sensor de cor da frente diz se a vítima está viva e de que cor é a área.
export const NIVEL2 = {
  spike: [ // dois hubs: o de cima cuida da garra
    q('mm', [0, 3, 4], 0, { pt: 'B' }), q('mm', [0, 3, -4], 8, { pt: 'A' }), q('hub', [-6, 5, 0]), q('r56', [0, 3, 7]), q('r56', [0, 3, -7], 2), q('v3', [-11, 4, 0], 1, { c: 1 }), q('bola', [-11, 0, 0]),
    q('v15', [-3, 5, 4], 4, { c: 0 }), q('v15', [-3, 5, -4], 12, { c: 0 }), q('hub', [-8, 9, 0], 0, { b: 2 }), q('q75', [3, 5, 0], 1, { c: 1 }), q('v9', [6, 5, 0], 1, { c: 0 }), q('v7', [4, 6, 3], 0, { c: 1 }),
    q('v7', [4, 6, -3], 0, { c: 1 }), q('cs', [6, 2, -4], 0, { id: 'c1', n: 'esquerda', pt: 'C' }), q('cs', [6, 2, 4], 0, { id: 'c2', n: 'direita', pt: 'D' }), q('c22', [6, 7, 3], 2, { c: 7 }),
    q('c22', [6, 7, -3], 3, { c: 7 }), q('v7', [7, 7, 0], 15, { c: 1 }), q('q75', [8, 5, 0], 5, { c: 1 }), q('cs', [11, 3, 0], 16, { id: 'c3', n: 'garra', pt: '2C' }),
    q('ds', [12, 4, 3], 4, { id: 'd1', n: 'frente', pt: 'F' }), q('mm', [4, 3, 0], 0, { pt: '2A' }), q('t1', [4, 3, 3], 4), q('t2', [4, 3, 4], 4), q('t2', [4, 3, -3], 4), q('t2', [4, 3, -5], 4),
    q('v13', [10, 3, 6], 4, { c: 0 }), q('v13', [10, 3, -6], 4, { c: 0 }), q('c22', [16, 3, 5], 2, { c: 7 }), q('c22', [16, 3, -5], 10, { c: 7 }), q('v11', [16, 2, 0], 11, { c: 0 }),
    q('q75', [17, 3, 0], 0, { c: 1 }), q('t1', [14, 4, 2]), q('t1', [14, 4, -2]), q('x5', [18, 4, -2], 12, { c: 0 }), q('x5', [20, 4, 2], 12, { c: 0 }), q('g36', [18, 4, -2], 12), q('g36', [20, 4, 2], 12),
    q('q75', [17, 5, 0], 0, { c: 1 }), q('mm', [18, 8, -2], 4, { pt: '2B' }), q('b33', [18, 7, 1], 1, { c: 2 }), q('v3', [17, 6, 2], 0, { c: 0 }), q('bu', [20, 6, 2], 12), q('d73', [18, 2, -8], 11, { c: 0 }),
    q('d44', [20, 2, 5], 1, { c: 0 }),
  ],
  ev3: [ // dois blocos: o de trás cuida da garra
    q('ml', [0, 3, 3], 0, { pt: 'C' }), q('ml', [0, 3, -3], 0, { pt: 'B' }), q('v9', [-11, 4, 0], 15, { c: 6 }), q('r56e', [0, 3, 7]), q('r56e', [0, 3, -7], 2), q('v3', [-12, 4, 1], 18, { c: 7 }),
    q('v3', [-12, 4, -1], 18, { c: 7 }), q('bolae', [-13, 0, 0]), q('c22', [-11, 8, 2], 10, { c: 7 }), q('c22', [-11, 8, -2], 2, { c: 7 }), q('l35', [-4, 8, 2], 4, { c: 7 }), q('l35', [-4, 8, -2], 4, { c: 7 }),
    q('c22', [1, 8, 3], 10, { c: 7 }), q('c22', [1, 8, -3], 2, { c: 7 }), q('ev3', [-5, 9, 0]), q('v13', [1, 6, 4], 4, { c: 6 }), q('v13', [1, 6, -4], 12, { c: 6 }), q('q75', [4, 6, 0], 1, { c: 7 }),
    q('ce', [9, 2, -3], 0, { id: 'c1', n: 'esquerda', pt: '4' }), q('ce', [9, 2, 3], 0, { id: 'c3', n: 'direita', pt: '1' }), q('c22', [6, 7, 1], 0, { c: 7 }), q('c22', [6, 7, -1], 8, { c: 7 }),
    q('de', [10, 7, 0], 0, { id: 'd1', n: 'frente', pt: '2' }), q('ge', [-1, 13, -5], 0, { pt: '3' }), q('ev3', [-13, 10, 0], 16, { b: 2 }), q('v9', [10, 6, 5], 4, { c: 6 }), q('v9', [10, 6, -5], 12, { c: 6 }),
    q('t2', [13, 6, 3], 4), q('t2', [13, 6, -4], 4), q('v7', [13, 4, 2], 17, { c: 7 }), q('v7', [13, 4, -2], 17, { c: 7 }), q('t1', [13, 2, 1], 4), q('t1', [13, 2, -1], 4),
    q('ce', [15, 4, 0], 16, { id: 'c4', n: 'garra', pt: '21' }), q('mme', [5, 3, 5], 10, { pt: '2A' }), q('v3', [7, 5, 2], 16, { c: 7 }), q('v15', [12, 3, 6], 4, { c: 4 }), q('c22', [19, 3, 5], 2, { c: 7 }),
    q('c22', [19, 3, -5], 10, { c: 7 }), q('v11', [19, 2, 0], 11, { c: 4 }), q('q75', [20, 3, 0], 0, { c: 7 }), q('t1', [17, 4, 2]), q('t1', [17, 4, -2]), q('x7', [21, 5, -2], 12, { c: 6 }),
    q('x5', [23, 4, 2], 12, { c: 6 }), q('g36', [21, 4, -2], 12), q('g36', [23, 4, 2], 12), q('q75', [20, 5, 0], 0, { c: 7 }), q('v7', [21, 6, 0], 1, { c: 7 }), q('mme', [21, 7, -2], 4, { pt: '2B' }),
    q('bu', [23, 6, 2], 12), q('d64', [21, 2, -7], 11, { c: 4 }), q('d64', [23, 2, 7], 1, { c: 4 }),
  ],
  ard: ligaTudo([
    q('ch', [-1, 5, 0], 0, { c: 8 }), ...par(q('tt', [0, 3, 4]), { pt: '3 e 11' }, { pt: '5 e 6' }), ...par(q('r65', [0, 3, 7])), q('boba', [-8, 0, 0]), q('l298', [-3, 4, 0], 8), q('pilha', [-10, 6, 0]), q('uno', [-10, 9, 0]), q('proto', [1, 6, -1]), q('mpu', [-3, 6, 4], 0, { pt: 'I2C' }),
    ...[[-3, 'c1', 'esquerda', 'A0'], [0, 'c2', 'centro', 'A1'], [3, 'c3', 'direita', 'A2']].flatMap(([z, i, n, p]) => [q('e2', [7, 3, z]), q('tcs', [7, 1, z], 0, cor(i, n, p))]),
    ...par(q('esq', [8, 4, 6], 10)), q('br13', [9, 2, 0], 5, { c: 8 }), q('tcs', [11, 2, 0], 16, cor('c4', 'garra', 'A3')), q('hc', [11, 2, 5], 0, cor('d1', 'frente', '7 e 8')),
    q('sv', [7, 7, 5], 10, { pt: '9' }), q('dd', [7, 7, 6], 0, { c: 1 }), q('esq', [11, 6, 5], 1), q('ch3', [12, 5, 0], 1, { c: 8 }), q('esq', [12, 6, -1], 2),
    q('y6', [14, 3, -1], 12), q('h16', [14, 6, -1], 12, { c: 0 }), q('sv', [14, 7, -1], 7, { pt: '10' }), q('y6', [14, 3, 1], 12), q('h16', [14, 6, 1], 12, { c: 0 }), q('dd', [14, 2, -1], 5, { c: 8 }), q('dd', [14, 2, 1], 15, { c: 8 }),
  ]),
};
// O robô do nível 2 com um Raspberry Pi em cima e a câmera na frente, do lado esquerdo, abaixo de onde a garra passa.
export const CAMERA = {
  // SPIKE: o robô de seguir linha com o Raspberry em cima do hub e a câmera na frente, no lugar do sensor de distância
  spike: [...PRONTOS.spike.filter(o => o.t !== 'ds'), q('picam', [9, 6, 0], 0, { c: 4 }), q('pb', [-3, 10, 0]), q('rpi', [-3, 12, 0], 2)],
  ard: [
    ...NIVEL2.ard,
    q('esq', [10, 4, -6], 8), q('picam', [11, 5, -6], 0, { c: 1 }), q('e3', [-8, 6, -5]), q('e2', [-8, 9, -5]), q('e3', [-8, 6, 5]), q('e2', [-8, 9, 5]), q('e3', [2, 6, -5]), q('e2', [2, 9, -5]),
    q('e3', [2, 6, 5]), q('e2', [2, 9, 5]), q('ch2', [-3, 11, 0], 0, { c: 8 }), q('pb', [-3, 12, 0]), q('rpi', [-3, 14, 0], 2),
  ],
};
// SPIKE com Raspberry Pi 5: a câmera 0 continua na linha, e a câmera 1 fica em cima do power bank, olhando para a frente.
export const DUAS = { spike: [...CAMERA.spike.filter(o => o.t !== 'rpi'), q('rpi5', [-4, 12, 0], 2), q('picam', [3, 12, 0], 0, { c: 2, cx: 1 })] };
// O mesmo robô do Arduino com motores de encoder, driver TB6612, três sensores de cor I2C no multiplexador, laser, LED RGB e buzzer.
export const ELETRONICA = {
  ard: ligaTudo([
    q('ch', [1, 5, 0], 0, { c: 8 }), ...par(q('br5', [0, 4, 4], 0, { c: 8 })), ...par(q('n20e', [0, 3, 5])), ...par(q('r65', [0, 3, 7])),
    ...PRONTOS.ard.filter(o => !['ch', 'l298', 'tt', 'r65', 'hc'].includes(o.t)).map(({ w, pt, ...o }) => o.t === 'tcs' ? { ...o, t: 'tcs3' } : o),
    q('tb', [1, 9, -1]), q('tca', [-7, 6, -5]), q('vl', [11, 6, 0], 0, cor('d1', 'frente')), q('rgb', [-9, 9, 1]), q('bz', [1, 9, 2]),
  ]),
};
