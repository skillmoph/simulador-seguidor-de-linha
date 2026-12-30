// O manual de montagem: divide o robô pronto em passos, como no livreto do kit.
import { PECAS } from './pecas.js';
import { mesma, forma } from './monta.js';
import { PINOS } from './fios.js';
const GRANDE = q => PECAS[q.t].cerebro || ['chassi', 'moldura', 'pilha', 'l298', 'tb', 'drv', 'mx', 'tca'].includes(PECAS[q.t].tipo), COR = t => t === 'tcs' || t === 'tcs3';
/** Passos do manual do robô pronto `T`: peças, depois cabos (ou fios, no Arduino). `is`: posições na lista do robô pronto. */
export function passosDe(kit, T) {
  const o = []; T.forEach((q, i) => { const u = o.at(-1), a = u && T[u.is[0]]; if (a && ((a.t === q.t && a.c === q.c) || (a.t === 'e2' && COR(q.t)) || (COR(a.t) && q.t === 'e2'))) u.is.push(i); else if (u && u.is.length === 1 && !GRANDE(a) && !GRANDE(q) && PECAS[q.t].cat === 'motores' === (PECAS[a.t].cat === 'motores') && !(T[i + 1]?.t === q.t)) u.is.push(i); else o.push({ tipo: 'pecas', is: [i] }); });
  if (kit === 'ard') { // espaçadores e sensores alternam na lista: um passo só para cada tipo
    const L = (t, tit, dica) => { const is = T.flatMap((q, i) => q.t === t ? [i] : []); return is.length ? [{ tipo: 'fios', t, is, tit, dica }] : []; };
    o.push(...L('pilha', 'Energia das pilhas', 'As pilhas alimentam a placa pelo VIN. O preto é sempre o GND.'), ...L('l298', 'Ponte H', 'A ponte H recebe a força das pilhas e as ordens da placa pelos pinos IN.'), ...['tb', 'drv', 'mx'].flatMap(t => L(t, 'Driver dos motores', t === 'tb' ? 'VM é a força das pilhas e VCC é o 5V da lógica. Em cada motor, o PWM dá a velocidade e os dois IN, o sentido.' : 'Ele recebe a força das pilhas e as ordens da placa pelos pinos IN.')), ...['jgae', 'n20e'].flatMap(t => L(t, 'Motores com encoder', 'M+ e M− vão no driver. O C1 de cada motor precisa de um pino com interrupção: 2 ou 3.')), ...L('tt', 'Motores na ponte H', 'Os fios do motor da direita vão trocados: ele fica virado para o outro lado.'), ...L('proto', 'Protoboard', 'Cada coluna de 5 furos é um contato só. A coluna 1 vai dividir o 5V, e a 17, o GND.'), ...L('tca', 'Multiplexador I2C', 'Os sensores de cor e o laser têm o mesmo endereço. Aqui, cada um ganha um canal só dele.'), ...L('tcs3', 'Sensores de cor', 'SDA e SCL vão num canal do multiplexador: SD0 e SC0, SD1 e SC1, SD2 e SC2.'), ...L('vl', 'Sensor laser', 'Também fala por SDA e SCL, em outro canal. O XSHUT pode ficar sem fio.'), ...L('tcs', 'Sensores de cor', 'VCC no 5V, GND no GND e OUT em um pino analógico.'), ...L('hc', 'Sensor ultrassônico', 'TRIG manda o som, ECHO escuta a volta.'), ...L('sv', 'Servo da garra', 'Vermelho no 5V, preto no GND e o fio de sinal no pino 10.'), ...L('mpu', 'Giroscópio', 'Ele conversa com a placa por dois fios: SDA e SCL.'), ...L('led', 'LED', 'A perna + vai no pino, e a − no GND.'), ...L('rgb', 'LED RGB', 'Um pino para cada cor. O vermelho fica num pino com ~, que faz meia luz.'), ...L('bz', 'Buzzer', 'O S vai no pino do som, e o − no GND.'));
  } else { const c = p => T.flatMap((q, i) => p(PECAS[q.t].porta) ? [i] : []), m = c(p => p === 'm'), s = c(p => p === 'c'), r = c(p => p && !'mc'.includes(p)); if (m.length) o.push({ tipo: 'cabos', is: m }); if (s.length) o.push({ tipo: 'cabos', is: s }); if (r.length) o.push({ tipo: 'cabos', is: r }); }
  return o;
}
/** Onde está, na montagem, cada peça do robô pronto. -1: ainda não foi colocada. */
export const casa = (l, T) => T.map(t => l.findIndex(q => mesma(q, t)));
export const fiosDoPasso = (T, p) => p.is.flatMap(i => Object.keys(T[i].w || {}).sort((a, b) => Object.keys(PINOS[T[i].t]).indexOf(a) - Object.keys(PINOS[T[i].t]).indexOf(b)).map(f => ({ i, p: f, para: T[i].w[f] })));

/** De onde olhar para ver as peças `alvos` sem que as `outras` tapem: devolve [az, el]. Prefere a vista de costume, 38°. */
export function vistaDe(alvos, outras) {
  const cx = q => forma(q.t, q.r).lim.map((f, i) => [f[0] + q.p[i] - .5, f[1] + q.p[i] + .5]), O = outras.map(q => cx(q).map(([a, b]) => { const m = Math.min(.35, (b - a) / 4); return [a + m, b - m]; })), A = alvos.map(cx);
  const tapa = (o, d, c) => { let t0 = .02, t1 = 1e9; for (let i = 0; i < 3; i++) { if (Math.abs(d[i]) < 1e-9) { if (o[i] < c[i][0] || o[i] > c[i][1]) return false; continue; } let a = (c[i][0] - o[i]) / d[i], b = (c[i][1] - o[i]) / d[i]; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return false; } return true; };
  let m = null; for (const el of [30, 14, 52]) for (const az of [38, -38, 78, -78, 142, -142, 180]) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180, d = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]; let v = 0, n = 0;
    for (const c of A) for (const x of [.1, .5, .9]) for (const y of [.1, .5, .9]) for (const z of [.1, .5, .9]) { if (x === .5 && y === .5 && z === .5) continue; const p = [c[0][0] + (c[0][1] - c[0][0]) * x, c[1][0] + (c[1][1] - c[1][0]) * y, c[2][0] + (c[2][1] - c[2][0]) * z]; n++; if (!O.some(q => tapa(p, d, q))) v++; }
    const r = v / n, nota = Math.min(r, .55) - Math.abs(az - 38) / 2500 - Math.abs(el - 30) / 900; if (!m || nota > m.nota) m = { nota, r, v: [az, el] };
  }
  return m.v;
}
