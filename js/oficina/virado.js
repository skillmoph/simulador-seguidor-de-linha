// O hub do SPIKE pode ficar de lado, de pé ou de cabeça para baixo. Aqui sai o que muda: qual face está para cima,
// o que o giroscópio lê e o que é preciso escrever no programa do robô de verdade.
// Faces como no Python do SPIKE: TOP é a tela, LEFT as portas A, C e E, RIGHT as B, D e F, BACK o lado do USB, FRONT o do alto-falante.
import { GIROS, gira } from './monta.js';
const G = 180 / Math.PI;
/** O "para cima" do mundo, visto pelo hub: [lado do USB, tela, lado das portas B, D e F]. `ho`: giro da peça; `incl`: [nariz, lado] do robô, em graus. */
export function cima(ho = 0, incl = [0, 0]) { const u = [Math.tan(incl[0] / G), 1, Math.tan(incl[1] / G)], n = Math.hypot(...u), M = GIROS[ho]; return [0, 1, 2].map(j => (M[0][j] * u[0] + M[1][j] * u[1] + M[2][j] * u[2]) / n); }
/** Arfagem e rolagem que o hub lê, em graus. */
export function inclHub(ho, incl = [0, 0]) { if (!ho) return incl; const [x, y, z] = cima(ho, incl); return [Math.asin(Math.max(-1, Math.min(1, x))) * G, Math.atan2(z, y) * G]; }
export function faceCima(ho, incl) { const u = cima(ho, incl), k = u.map(Math.abs), i = k.indexOf(Math.max(...k)); return [['BACK', 'FRONT'], ['TOP', 'BOTTOM'], ['RIGHT', 'LEFT']][i][u[i] > 0 ? 0 : 1]; }
export const PYB = { TOP: 'TOP', BOTTOM: 'BOTTOM', LEFT: 'LEFT', RIGHT: 'RIGHT', BACK: 'FRONT', FRONT: 'BACK' }; // no Pybricks, a frente do hub é o lado do USB
export const OPOSTA = { TOP: 'BOTTOM', BOTTOM: 'TOP', LEFT: 'RIGHT', RIGHT: 'LEFT', FRONT: 'BACK', BACK: 'FRONT' };
export const tombado = ho => faceCima(ho) !== 'TOP';
const eixo = ([x, y, z]) => x ? (x < 0 ? '-' : '') + 'Axis.X' : z ? (z > 0 ? '-' : '') + 'Axis.Y' : (y < 0 ? '-' : '') + 'Axis.Z';
/** Para onde apontam a tela e o USB, do jeito que o Pybricks pede. */
export const eixosPyb = (ho = 0) => [eixo(gira(ho, [0, 1, 0])), eixo(gira(ho, [1, 0, 0]))];
export const NOME = { TOP: 'deitado', BOTTOM: 'de cabeça para baixo', LEFT: 'de lado, com as portas A, C e E para cima', RIGHT: 'de lado, com as portas B, D e F para cima', FRONT: 'de pé, com o USB para baixo', BACK: 'de pé, com o USB para cima' };
