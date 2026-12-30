// Força e aderência: o que decide se o robô sobe a ladeira, para no meio, desce de volta ou patina.
// Peso e forças em newtons, torque em N·cm, medidas em mm.
export const G = 9.8, MU = { borracha: .8, silicone: 1.1, plastico: .3, esteira: .9, elo: .45 };
export const ROTULO = { borracha: 'Borracha', silicone: 'Silicone', plastico: 'Plástico liso', esteira: 'Esteira', elo: 'Esteira sem borracha' };
const SOLTO = .3, PRESO = .35; // quanto do torque o motor gasta para segurar o robô parado: soltando e com pouca força
/** Dados de peso e força do robô. Robô antigo ou sem peças usa o de um robô comum de 500 g. */
const COMUM = { lego: { g: 500, x: -5, h: 45, mu: .8, T: 18, reg: 1 }, ard: { g: 500, x: -5, h: 45, mu: .8, T: 8, reg: 0 } };
export const dados = b => b.fi || (b.kit === 'ard' ? COMUM.ard : COMUM.lego);
/** Peso nas rodas que o motor gira, em newtons. `i`: inclinação para cima, na direção em que o robô aponta (tangente). */
export function carga(b, i) { const f = dados(b), W = f.g / 1000 * G, c = 1 / Math.sqrt(1 + i * i), s = i * c; if (b.est) return W * c * (b.lv ?? 1); const p = b.ap || -50; return Math.max(0, Math.min(W * c, W * (c * (f.x - p) - s * f.h) / -p)); }
/** Velocidade da roda, de -1 a 1 da máxima. `p`: potência de -1 a 1. `r`: força contra (N) dividida pela força do motor parado. */
export function motor(p, r, reg) {
  if (!p) return Math.abs(r) <= SOLTO * 2 ? 0 : -Math.sign(r) * (Math.abs(r) - SOLTO * 2) * .6; const s = Math.sign(p), q = r * s; // q positivo: a carga vai contra
  const v = reg ? Math.min(Math.abs(p), 1 - q) : Math.abs(p) - q; return s * (v > 0 ? Math.min(v, 1.6) : v > -PRESO ? 0 : (v + PRESO) * .6);
}
/** Força do motor no chão, em newtons, com as duas rodas juntas e o motor quase parado. O motor LEGO usa toda a força para manter a velocidade; o do Arduino, só a da potência pedida. */
export const empurra = (b, p) => { const f = dados(b); return 2 * f.T * 10 / (b.roda / 2) * (f.reg ? 1 : Math.min(1, Math.abs(p))); };
/** Um instante de um lado do robô. `c`: { V: velocidade máxima, reg, T: força do motor parado, lim: aderência, m: massa }, em newtons, mm/s e kg.
 * `p`: potência de -1 a 1; `contra`: força contra o movimento. Devolve [velocidade no chão, velocidade da roda, patina, sem força]. */
export function passo(c, p, contra, v, roda, dt) {
  const alvo = motor(p, Math.max(-c.lim, Math.min(c.lim, contra)) / c.T, c.reg) * c.V; roda += (alvo - roda) * Math.min(1, dt / .05); const pede = contra + c.m * (roda - v) / 1000 / dt, fraco = Math.abs(p) > .08 && Math.abs(roda) < 4 && Math.abs(contra) > .02 * c.T;
  if (Math.abs(pede) <= c.lim) return [roda, roda, false, fraco]; const n = Math.max(-c.V * 2, Math.min(c.V * 2, v + (Math.sign(pede) * c.lim - contra) / c.m * 1000 * dt)); return [n, roda, Math.abs(roda - n) > 12, fraco];
}
/** Até quantos graus o robô sobe com potência `p`. */
export const maximo = (b, p, mu) => { let m = 0; for (let g = 1; g <= 45; g++) { if (!['sobe', 'lento'].includes(naLadeira(b, g, p, mu).res)) break; m = g; } return m; };
/** O que acontece numa ladeira de `graus`, com potência `p` (0 a 1): forças em newtons e o resultado. */
export function naLadeira(b, graus, p, mu = dados(b).mu) {
  const f = dados(b), a = graus * Math.PI / 180, W = f.g / 1000 * G, puxa = W * Math.sin(a), N = carga(b, Math.tan(a)), agarra = mu * N, forca = empurra(b, p), T1 = empurra(b, 1), v = motor(p, Math.min(puxa, agarra) / T1, f.reg);
  const tomba = b.est ? f.x < -b.est / 2 + f.h * Math.tan(a) : (b.ap < 0 ? f.x - f.h * Math.tan(a) < b.ap : f.x - f.h * Math.tan(a) < 0);
  const res = tomba ? 'tomba' : !p ? 'parado' : puxa > agarra ? v > .02 ? 'derrapa' : 'fraco' : v < -.001 ? 'desce' : v < .02 ? 'fraco' : v < Math.min(.5 * p, .12) ? 'lento' : 'sobe'; return { puxa, agarra, empurra: forca, N, v, res, parado: T1 };
}
