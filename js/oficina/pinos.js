// Como um motor aparece nos pinos do Arduino. "5 e 6": ponte H comum, um pino para cada sentido.
// "5 com 7 e 8": TB6612, o primeiro pino dá a velocidade e os outros dois, o sentido.
export const pinosDe = p => String(p || '').match(/A?\d+/g) || [];
export const PWMS = ['3', '5', '6', '9', '10', '11'], PWM_MEGA = ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '44', '45', '46'];
/** Pinos com PWM da placa do robô. `r`: o robô, ou a lista de peças. */
export const pwmDe = r => (Array.isArray(r) ? r.some(q => q.t === 'mega') : r?.mega) ? PWM_MEGA : PWMS;
/** Força do motor, de -100 a 100. `val`: quanto há em cada pino, de 0 a 255. */
export function forcaMotor(p, val) { const [a, b, c] = pinosDe(p); return c == null ? (val(a) - val(b)) / 2.55 : val(a) / 2.55 * ((val(b) > 0) - (val(c) > 0)); }
/** Cada ponte H: nome do pino de força, do GND, da lógica, as saídas e as entradas de cada motor. `vd`: quanto da tensão das pilhas chega ao motor, comparado com a L298N, que perde uns 2 V. */
export const PONTES = {
  l298: { v: '12V', g: 'GND', out: ['OUT1', 'OUT2', 'OUT3', 'OUT4'], ent: [['IN1', 'IN2'], ['IN3', 'IN4']], reg: '5V', vd: 1 },
  tb: { v: 'VM', g: 'GND', log: 'VCC', out: ['AO1', 'AO2', 'BO1', 'BO2'], ent: [['AIN1', 'AIN2', 'PWMA'], ['BIN1', 'BIN2', 'PWMB']], stby: 'STBY', vd: 1.28 },
  drv: { v: 'VCC', g: 'GND', out: ['OUT1', 'OUT2', 'OUT3', 'OUT4'], ent: [['IN1', 'IN2'], ['IN3', 'IN4']], vd: 1.28 },
  mx: { v: '+', g: '-', out: ['OUT1', 'OUT2', 'OUT3', 'OUT4'], ent: [['IN1', 'IN2'], ['IN3', 'IN4']], vd: 1.25 },
};
/** Endereço de fábrica de cada módulo no barramento I2C. O laser e o sensor de cor usam o mesmo. */
export const I2C = { mpu: 0x68, vl: 0x29, tcs3: 0x29, tca: 0x70, pca: 0x40, lcd: 0x27 };
/** Pulsos por volta da roda em um canal do encoder: 11 por volta do motor com redução 1:34, e 7 com 1:100. */
export const PPR = { jgae: 374, n20e: 700 };

/** Pulsos que o encoder já contou (com quebrados). No motor da direita o eixo gira ao contrário, como no robô de verdade. */
export const pulsosDe = (api, bot, e) => e.p === bot.me[0] ? api.eixo('E') * e.ppr / 360 : e.p === bot.md[0] ? -api.eixo('D') * e.ppr / 360 : (api.graus(e.p) || 0) * e.ppr / 360;
/** Nível dos dois canais num ponto do giro: o C2 anda um quarto de pulso atrás do C1. */
export const canais = x => { const f = v => v - Math.floor(v) < .5 ? 1 : 0; return [f(x), f(x - .25)]; };
/** Brilho de cada LED da montagem: { posição da peça: [r, g, b] ou [v] }, de 0 a 255. */
export const luzesDe = (bot, val) => { const o = {}; for (const s of bot.sai || []) if (s.t !== 'bz') o[s.i] = s.p.map(p => p ? val(p) : 0); return o; };
/** Módulos que respondem num endereço do I2C agora. `canal`: canais abertos do multiplexador, um bit para cada. */
export const quemResponde = (bot, a, canal, ligado = () => true) => (bot.i2c || (bot.giro ? [{ t: 'mpu', a: 0x68, ch: null }] : [])).filter(d => (d.e ?? d.a) === a && (d.ch == null || canal >> d.ch & 1) && ligado(d));
/** Som no buzzer. `R` guarda o tom que fica tocando até alguém mandar parar. `n`: nota MIDI; `d`: segundos. */
export function tocaTom(R, api, bot, pino, n, d) { const b = bot.sai?.find(q => q.t === 'bz'); if (b?.p[0] !== pino) return api.aviso(b ? `O buzzer está no pino ${b.p[0]}, e o programa toca no ${pino}` : 'Não há buzzer no robô: o tom não faz som'); if (d) { R.tom = null; api.som?.(n, d); } else if (R.tom?.n !== n) R.tom = { n, prox: api.time() }; }
export const segueTom = (R, api) => { const t = R.tom; if (t && api.time() >= t.prox) { t.prox += .25; api.som?.(t.n, .27); } };
/** Cores prontas do LED RGB: [vermelho, verde, azul], de 0 a 255. */
export const CORES_RGB = { vermelho: [255, 0, 0], verde: [0, 255, 0], azul: [0, 0, 255], amarelo: [255, 170, 0], ciano: [0, 255, 255], roxo: [170, 0, 255], branco: [255, 255, 255], apagado: [0, 0, 0] };
/** O que o sensor de cor do SPIKE mede em cada cor da pista: vermelho, verde, azul e intensidade, de 0 a 1024. */
export const BRUTA = { branco: [950, 1000, 980, 1000], preto: [70, 80, 75, 80], verde: [120, 420, 210, 270], vermelho: [820, 150, 170, 390], prata: [1000, 1020, 1020, 1024], vazio: [10, 12, 12, 11] };
