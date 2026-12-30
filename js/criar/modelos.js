// De onde a peça começa: os passos guiados da garra, do chassi e do suporte, e as peças prontas para mudar.
// Cada guia tem as medidas do começo, os passos e a função que transforma as medidas em formas.
import { limpaDesenho } from './solido.js';
const rad = Math.PI / 180, r1 = v => Math.round(v * 2) / 2, gira = (e, p, a = 0) => ({ k: 'furo', t: 'gira', e, p, a }), prende = (e, p, x = {}) => ({ k: 'furo', t: 'prende', e, p, ...x });
/** O dedo da garra: engrenagem no eixo, braço e um arco que abraça a vítima. O outro dedo é o espelho deste. */
function garra(p) {
  const RI = p.vit / 2 + 4, E = p.par, VY = p.z / 2, VX = RI + E + p.z / 2 + 20, A0 = 193, A1 = 322, H = p.alt, B = VX - RI * .974 - 1.1, cub = 8, c = (a, r) => [VX + Math.cos(a * rad) * r, VY + Math.sin(a * rad) * r], ff = A1 * rad, po = c(A1, RI + E / 2), t = (A1 + 72) * rad, f = [
    { k: 'eng', Z: p.z, H: cub, p: [0, 0, 0], fa: .25 }, { k: 'cil', D: p.z < 16 ? 10 : 12, H: cub, p: [0, 0, 0] }, { k: 'caixa', L: r1(B - 3), W: 8, H: cub, q: 1, p: [r1((B + 3) / 2), 0, 0] },
    { k: 'des', H: cub, q: 0, p: [0, 0, 0], pt: [[B - 11.5, -4], [B + 1.5, -9], [B + 1.5, 4], [B - 11.5, 4]].map(q => q.map(r1)) },
    { k: 'arco', D: 2 * (RI + E), E, H, A: A1 - A0, a: (A0 + A1) / 2, p: [VX, 0, -VY] },
    ...(p.ponta ? [{ k: 'des', H, q: 0, p: [0, 0, 0], pt: [[-2, -2], [10, 1.2], [10, 3.2], [-2, 2]].map(([u, v]) => [po[0] + u * Math.cos(t) - v * Math.sin(t), po[1] + u * Math.sin(t) + v * Math.cos(t)].map(r1)) }] : []) ]; void ff;
  if (p.jan) { const vao = 86 / p.jan, a = 253 - vao * (p.jan - 1) / 2, [x, y] = c(a, RI + E / 2); f.push({ k: 'caixa', o: 1, L: E + 12, W: p.larg, H: H - 18, q: 0, a, p: [r1(x), 12, -r1(y)], ...(p.jan > 1 ? { rp: [[p.jan, 'g', vao, VX, -VY]] } : {}) }); }
  f.push(gira(1, [0, 4, 0])); return f;
}
/** Placa do robô, com contorno, recorte da roda, janela para os fios e a grade de furos. */
function chassi(p) {
  const L = p.L / 2, W = p.W / 2, H = p.H, b = Math.min(24, L * .4), f = [p.fo === 'reto' ? { k: 'caixa', L: p.L, W: p.W, H, q: 8, p: [0, 0, 0] } : { k: 'des', H, q: p.fo === 'redondo' ? 20 : 6, p: [0, 0, 0], pt: p.fo === 'redondo' ? [[-L, -W], [L - 8, -W], [L, -W * .35], [L, W * .35], [L - 8, W], [-L, W]] : [[-L, -W], [L - b, -W], [L, -W * .45], [L, W * .45], [L - b, W], [-L, W]] }];
  if (p.roda) f.push({ k: 'caixa', o: 1, L: p.rc, W: 2 * Math.max(2, Math.min(p.rp, W - (p.jan ? p.jw / 2 : 0) - 8)), H: H + 2, q: 4, p: [p.rx, -1, W], m: 1 }); if (p.jan) f.push({ k: 'caixa', o: 1, L: p.jl, W: p.jw, H: H + 2, q: 4, p: [p.jx, -1, 0] });
  const nx = Math.max(1, Math.floor((p.L - 16) / 2 / p.gr)), nz = Math.max(1, Math.floor((p.W - 12) / 2 / p.gr)); f.push(prende(1, [-nx * p.gr, 4, -nz * p.gr], { rp: [[2 * nx + 1, p.gr, 0, 0], [2 * nz + 1, 0, 0, p.gr]] })); return f;
}
/** Cantoneira para sensor, câmera ou motor: uma base e uma parede com furos, com reforço dos lados. */
function suporte(p) {
  const G = p.H, W = p.W, f = [{ k: 'caixa', L: p.L, W, H: G, q: 1, p: [p.L / 2 - 4, 0, 0] }, { k: 'caixa', L: G, W, H: p.A, q: 1, p: [G / 2 - 4, 0, 0] }], nz = Math.max(0, Math.floor((W - 8) / 16)), c = Math.min(p.L - G, p.A - G) - 2; if (p.ref && c > 4) f.push({ k: 'cunha', e: 2, L: c, W: c, H: 3, p: [G - 4 + c / 2, G + c / 2, W / 2 - 3], m: 1 });
  const col = z => ({ rp: [...(nz ? [[nz + 1, 0, 0, 16]] : []), ...(z || [])] }), z0 = -Math.round(nz) * 8; f.push(prende(1, [Math.round((p.L - 12) / 8) * 8 - 8, 4, z0], col()), prende(0, [0, 4 + 8 * Math.max(1, Math.round((p.A - 12) / 8)), z0], col())); if (p.cen) f.push({ k: 'cil', o: 1, e: 0, D: Math.max(3, Math.min(p.cen, W - 12, p.A - G - 10)), H: G + 2, p: [-5, G + (p.A - G) / 2, 0] }); return f;
}
const mm = 'mm';
/** Guias passo a passo. m: controles [chave, nome, menor, maior, passo, unidade], op: escolhas [chave, nome, [[valor, texto]]], ch: caixinhas [chave, nome]. */
export const GUIAS = {
  garra: { monta: garra, ini: { vit: 44, alt: 40, par: 4, z: 16, jan: 3, larg: 12, ponta: 1 }, passos: [
    { t: 'O que ela vai pegar?', d: 'A vítima da OBR tem de 4 a 5 cm. O simulador deixa 4 mm de folga em volta dela, para entrar sem raspar.', m: [['vit', 'Tamanho da vítima', 30, 60, 1, mm]], bola: 1 },
    { t: 'Altura e parede', d: 'Mais alta, segura melhor a bola. Parede grossa não quebra, mas pesa e pede mais força do motor.', m: [['alt', 'Altura do dedo', 20, 70, 1, mm], ['par', 'Grossura da parede', 2, 8, .5, mm]] },
    { t: 'Os dentes', d: 'Um dedo puxa o outro pelos dentes, como nas engrenagens do kit. Com 16 dentes, os dois eixos ficam a 2 furos. Com 24, a 3 furos, e o encaixe fica mais firme.', op: [['z', 'Dentes', [[16, '16'], [24, '24'], [32, '32']]]] },
    { t: 'Abra as janelas', d: 'O que está listrado é furo: onde ele passa, o plástico some. As janelas tiram peso da ponta, onde cada grama custa mais força.', m: [['jan', 'Janelas', 0, 4, 1, ''], ['larg', 'Largura de cada uma', 6, 20, 1, mm]] },
    { t: 'A ponta', d: 'Uma ponta virada para dentro não deixa a bola escapar quando o robô anda.', ch: [['ponta', 'Ponta virada para dentro']] },
    { t: 'Pronta para usar', d: 'Salve a garra. O simulador cria este dedo e o espelho dele: um vai no eixo do motor e o outro num eixo solto, ao lado.', fim: 1 } ] },
  chassi: { monta: chassi, ini: { L: 160, W: 96, H: 8, fo: 'bico', roda: 0, rx: 0, rc: 64, rp: 12, jan: 1, jx: -24, jl: 32, jw: 24, gr: 16 }, ard: { H: 4 }, passos: [
    { t: 'O tamanho', d: 'O robô precisa passar em portas de 25 cm e fazer curvas fechadas. Menor vira mais fácil; maior carrega mais coisa.', m: [['L', 'Comprimento', 80, 200, 8, mm], ['W', 'Largura', 48, 160, 8, mm], ['H', 'Grossura', 3, 10, 1, mm]] },
    { t: 'O contorno', d: 'Cantos cortados na frente não batem no obstáculo quando o robô vira.', op: [['fo', 'Frente', [['bico', 'Cortada'], ['redondo', 'Redonda'], ['reto', 'Reta']]]] },
    { t: 'Espaço da roda', d: 'Se a roda ficar dentro da placa, abra um recorte para ela girar sem raspar.', ch: [['roda', 'Recortar o lugar das rodas']], se: 'roda', m: [['rx', 'Posição, da frente para trás', -80, 80, 4, mm], ['rc', 'Comprimento do recorte', 24, 100, 2, mm], ['rp', 'Quanto entra na placa', 4, 40, 1, mm]] },
    { t: 'Passagem dos cabos', d: 'Uma janela no meio deixa os cabos passarem de baixo para cima e tira peso.', ch: [['jan', 'Abrir uma janela']], se: 'jan', m: [['jx', 'Posição', -80, 80, 8, mm], ['jl', 'Comprimento', 8, 100, 4, mm], ['jw', 'Largura', 8, 60, 4, mm]] },
    { t: 'Os furos', d: 'Os furos caem na mesma malha das peças oficiais: hub, motores, placas e sensores encaixam sem furar nada depois.', op: [['gr', 'Distância entre os furos', [[8, '8 mm'], [16, '16 mm'], [24, '24 mm']]]] },
    { t: 'Pronto para usar', d: 'Salve o chassi e monte o robô em cima dele.', fim: 1 } ] },
  suporte: { monta: suporte, ini: { L: 32, W: 40, A: 40, H: 8, ref: 1, cen: 0 }, ard: { H: 4 }, passos: [
    { t: 'O tamanho', d: 'A base prende no robô, e a parede segura o sensor, a câmera ou o motor.', m: [['W', 'Largura', 16, 120, 8, mm], ['L', 'Base', 16, 100, 8, mm], ['A', 'Altura da parede', 16, 100, 8, mm], ['H', 'Grossura', 3, 10, 1, mm]] },
    { t: 'O reforço', d: 'Dois triângulos dos lados seguram a parede: sem eles, ela verga quando o robô bate.', ch: [['ref', 'Reforço dos lados']] },
    { t: 'Abertura no meio', d: 'Serve para a lente da câmera ou o olho do sensor. Deixe em 0 se não precisar.', m: [['cen', 'Diâmetro', 0, 60, 1, mm]] },
    { t: 'Pronto para usar', d: 'Salve o suporte e encaixe no robô.', fim: 1 } ] },
};
/** Monta o desenho a partir das medidas do guia. */
export const doGuia = (tp, p, kit, x = {}) => limpaDesenho({ n: { garra: 'Garra', chassi: 'Chassi', suporte: 'Suporte' }[tp], tp, kit, c: 8, ...x, f: GUIAS[tp].monta(p) });
export const iniDe = (tp, kit) => ({ ...GUIAS[tp].ini, ...(kit === 'ard' ? GUIAS[tp].ard : {}) });
/** Peças prontas para abrir e mudar à vontade. */
export const PRONTAS = {
  garra: { n: 'Garra', d: 'Dois dedos com dentes. Pega a vítima de 4,4 cm', f: k => garra(iniDe('garra', k)), tp: 'garra' },
  chassi: { n: 'Chassi', d: 'Placa de 16 × 9,6 cm com furos a cada 16 mm', f: k => chassi(iniDe('chassi', k)), tp: 'chassi' },
  suporte: { n: 'Suporte', d: 'Cantoneira para sensor, câmera ou motor', f: k => suporte(iniDe('suporte', k)), tp: 'suporte' },
  braco: { n: 'Braço', d: 'Alavanca leve de 12 cm: gira numa ponta e prende a garra na outra', tp: 'livre', f: () => [{ k: 'caixa', L: 128, W: 16, H: 8, q: 8, p: [56, 0, 0] }, { k: 'cil', D: 20, H: 8, p: [0, 0, 0] }, { k: 'caixa', o: 1, L: 24, W: 7, H: 10, q: 3.5, p: [28, -1, 0], rp: [[2, 32, 0, 0]] }, gira(1, [0, 4, 0]), prende(1, [88, 4, 0], { rp: [[4, 8, 0, 0]] })] },
  torre: { n: 'Torre', d: 'Segura o eixo do braço a 6 cm do chassi', tp: 'suporte', f: () => [{ k: 'des', e: 2, H: 8, q: 3, p: [0, 0, -4], pt: [[-28, 0], [28, 0], [9, 68], [-9, 68]] }, { k: 'des', o: 1, e: 2, H: 10, q: 2, p: [0, 0, -5], pt: [[-15, 10], [15, 10], [6, 44], [-6, 44]] }, { k: 'caixa', L: 64, W: 24, H: 8, q: 2, p: [0, 0, 0] }, prende(2, [0, 60, 0]), prende(1, [-24, 4, -8], { rp: [[2, 48, 0, 0], [2, 0, 0, 16]] })] },
  cacamba: { n: 'Caçamba', d: 'Caixa aberta em cima: leva três vítimas', tp: 'livre', f: () => [{ k: 'caixa', L: 112, W: 80, H: 48, q: 6, p: [0, 0, 0] }, { k: 'caixa', o: 1, L: 106, W: 74, H: 48, q: 4, p: [0, 4, 0] }, { k: 'caixa', o: 1, L: 14, W: 90, H: 24, q: 0, p: [-32, 14, 0], rp: [[4, 21.5, 0, 0]] }, prende(1, [-32, 4, -16], { rp: [[3, 32, 0, 0], [3, 0, 0, 16]] })] },
  pa: { n: 'Pá', d: 'Rampa larga: empurra a bola e ergue com o motor', tp: 'livre', f: () => [{ k: 'caixa', L: 64, W: 72, H: 3, q: 2, p: [44, 0, 0] }, { k: 'caixa', L: 4, W: 72, H: 36, q: 0, p: [14, 0, 0] }, { k: 'cunha', e: 2, L: 56, W: 28, H: 3, p: [44, 17, 33], m: 1 }, { k: 'caixa', L: 20, W: 16, H: 16, q: 2, p: [2, 0, 0] }, gira(2, [0, 12, 0])] },
  vazia: { n: 'Do zero', d: 'Um bloco simples, para somar formas e abrir furos', tp: 'livre', f: k => [{ k: 'caixa', L: 48, W: 24, H: k === 'ard' ? 4 : 8, q: 3, p: [0, 0, 0] }, prende(1, [-16, 4, 0], { rp: [[2, 32, 0, 0]] })] },
};
export const pronta = (id, kit) => limpaDesenho({ n: id === 'vazia' ? 'Peça' : PRONTAS[id].n, tp: PRONTAS[id].tp, kit, c: 8, f: PRONTAS[id].f(kit) });
