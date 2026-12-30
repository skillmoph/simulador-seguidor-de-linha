// Programas prontos de cada kit, feitos para os robôs prontos.
import { PRONTOS, RESGATE, NIVEL2, CAMERA, ELETRONICA } from './prontos.js';
import { OLHO_PY, LINHA_PY, DUAS_PY } from './olhopy.js';
import { analisa } from './monta.js';
let n = 0;
const seq = l => l.filter(Boolean).reduceRight((nx, b) => ({ ...b, ...(nx ? { next: { block: nx } } : {}) }), null);
const B = (type, fields, inputs = {}, extra) => ({ type, id: 'x' + n++, ...(fields ? { fields } : {}), ...(extra ? { extraState: extra } : {}), inputs: Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, Array.isArray(v) ? { block: seq(v) } : typeof v === 'number' ? { shadow: { type: 'math_number', id: 'x' + n++, fields: { NUM: v } } } : typeof v === 'string' ? { shadow: { type: 'text', id: 'x' + n++, fields: { TEXT: v } } } : { block: v }])) });
const ws = (pilhas, vars = []) => ({ blocks: { languageVersion: 0, blocks: pilhas.map((p, i) => ({ ...p, x: i ? 620 + (i - 1) % 2 * 520 : 30, y: 30 + Math.floor((i ? i - 1 : 0) / 2) * 460 })) }, variables: vars.map(v => ({ name: v, id: 'v_' + v })) });
const get = v => B('variables_get', { VAR: { id: 'v_' + v } }), set = (v, VALUE) => B('variables_set', { VAR: { id: 'v_' + v } }, { VALUE }), def = (NAME, STACK) => B('procedures_defnoreturn', { NAME }, { STACK }), call = name => B('procedures_callnoreturn', null, {}, { name });
const mais = (A, B_) => B('k_mais', null, { A, B: B_ }), menos = (A, B_) => B('k_menos', null, { A, B: B_ }), vez = (A, B_) => B('k_vezes', null, { A, B: B_ }), e = (A, B_) => B('k_e', null, { A, B: B_ }), ou = (A, B_) => B('k_ou', null, { A, B: B_ }), nao = C => B('k_nao', null, { A: C }), lt = (A, B_) => B('k_lt', null, { A, B: B_ }), gt = (A, B_) => B('k_gt', null, { A, B: B_ });
const se = (C, DO, ELSE) => ELSE ? B('k_sesen', null, { C, DO, ELSE }) : B('k_se', null, { C, DO }), sempre = DO => B('k_sempre', null, { DO }), ate = C => B('k_ate', null, { C }), ini = l => ({ ...B('k_inicio'), next: { block: seq(l) } });
const ve = (P, C) => B('k_ecor', { P, C }), luz = P => B('k_luz', { P }), tan = (E, D) => B('k_tanque', null, { E, D }), vel = V => B('k_vel', null, { V }), anda = (V, DIR = 'F') => B('k_anda', { DIR, U: 'cm' }, { V }), para = () => B('k_para'), ang = () => B('k_ang', { E: 'guinada' }), zera = () => B('k_guin0'), fim = () => B('k_parap', { Q: 'TUDO' }), perto = (P, V) => B('k_eperto', { P, OP: 'LT', U: 'cm' }, { V });
const giraD = (g, v = 20) => [zera(), tan(v, -v), ate(gt(ang(), g - 5)), para()], giraE = (g, v = 20) => [zera(), tan(-v, v), ate(lt(ang(), 5 - g)), para()];
const pares = (A, B_) => B('k_par', { A, B: B_ });
function lego({ E, C, D, F, me, md }) { // portas dos sensores e dos motores
  const verm = C ? ve(C, 'vermelho') : e(ve(E, 'vermelho'), ve(D, 'vermelho')), segue = [set('erro', menos(luz(E), luz(D))), tan(mais(20, vez(get('erro'), .6)), menos(20, vez(get('erro'), .6)))], acaba = () => se(C ? ve(C, 'vermelho') : e(ve(E, 'vermelho'), ve(D, 'vermelho')), [para(), fim()]);
  const centro = C ? [se(nao(ve(C, 'preto')), [call('virar para a linha')])] : [zera(), tan(15, -15), ate(ou(ve(E, 'preto'), gt(ang(), 28))), para(), se(ve(E, 'preto'), [set('achei', 1)], [set('achei', 0)]), tan(-15, 15), ate(lt(ang(), 4)), para(), se(B('k_eq', null, { A: get('achei'), B: 0 }), [anda(5, 'T'), call('virar para a linha')])];
  return [
    { id: 'vazio', n: 'Começar do zero', ws: ws([ini([])]) },
    { id: 'tres', n: '1. Seguir a linha com “se”', ws: ws([ini([pares(me, md), sempre([se(verm, [para(), fim()]), se(ve(E, 'preto'), [tan(-15, 30)], [se(ve(D, 'preto'), [tan(30, -15)], [tan(25, 25)])])])])]) },
    { id: 'prop', n: '2. Seguir a linha proporcional', ws: ws([ini([pares(me, md), sempre([acaba(), ...segue])])], ['erro']) },
    { id: 'completo', n: '3. Verdes, gaps e obstáculo', ws: ws([
      ini([pares(me, md), sempre([acaba(), se(perto(F, 5), [call('desviar')]), se(e(ve(E, 'preto'), ve(D, 'preto')), [call('cruzar')]), se(ou(ve(E, 'verde'), ve(D, 'verde')), [call('ler verde')]), ...segue])]),
      def('ler verde', [para(), vel(15), anda(1), vel(30), se(e(ve(E, 'verde'), ve(D, 'verde')), giraD(170), [se(ve(E, 'verde'), [anda(9), ...giraE(90)], [se(ve(D, 'verde'), [anda(9), ...giraD(90)])])])]),
      def('cruzar', [vel(25), anda(5.5), ...centro]),
      def('virar para a linha', [...(C ? [zera(), tan(-20, 20), ate(ou(ve(C, 'preto'), lt(ang(), -25))), para(), se(nao(ve(C, 'preto')), [tan(20, -20), ate(ou(ve(C, 'preto'), gt(ang(), 100))), para()]), se(nao(ve(C, 'preto')), [tan(-20, 20), ate(ve(C, 'preto')), para()])] : [se(gt(get('erro'), 0), giraD(45), giraE(45))])]),
      def('desviar', [para(), ...giraD(90), vel(30), anda(15), ...giraE(90), anda(C ? 34 : 36.5), ...giraE(90), tan(20, 20), ate(C ? ve(C, 'preto') : ou(ve(E, 'preto'), ve(D, 'preto'))), vel(20), anda(6), zera(), tan(20, -20), ate(ou(ve(C || D, 'preto'), gt(ang(), 85))), para()]),
    ], C ? ['erro'] : ['erro', 'achei']) },
  ];
}
// ---- Arduino ----
const ar = (OP, A, B_) => B('a_arit', { OP }, { A, B: B_ }), cp = (OP, A, B_) => B('a_comp', { OP }, { A, B: B_ }), lg = (OP, A, B_) => B('a_logic', { OP }, { A, B: B_ }), pwm = (P, V) => B('a_pwm', { P }, { V }), ana = P => B('a_lana', { P }), corA = (P, C) => B('a_cor', { P, C }), us = () => B('a_ultra', { T: '7', E: '8', U: 'cm' }), gi = () => B('a_giro'), gz = () => B('a_giro0'), esp = (V, U = 'ms') => B('a_espera', { U }, { V }), enq = C => B('a_enq', { M: 'ATE' }, { C, DO: [esp(10)] }), restr = V => B('a_restr', null, { V, A: 0, B: 255 });
const mot = (a, b) => [...(a >= 0 ? [pwm('5', a), pwm('6', 0)] : [pwm('5', 0), pwm('6', -a)]), ...(b >= 0 ? [pwm('9', b), pwm('10', 0)] : [pwm('9', 0), pwm('10', -b)])], NOTA = t => B('a_coment', { T: t });
const prA = (F = 50) => { const f = () => typeof F === 'number' ? F : get(F), v = () => ar('DIVIDE', get('erro'), 6); return [set('erro', ar('MINUS', ana('A2'), ana('A0'))), pwm('5', restr(ar('ADD', f(), v()))), pwm('6', restr(ar('MINUS', 0, ar('ADD', f(), v())))), pwm('9', restr(ar('MINUS', f(), v()))), pwm('10', restr(ar('MINUS', 0, ar('MINUS', f(), v()))))]; };
const incl = () => B('a_incl'), ladeira = () => se(cp('GT', incl(), 1), set('forca', 120), [se(cp('LT', incl(), -5), set('forca', 20), set('forca', 50))]); // sem encoder, o motor do Arduino perde força na subida: o programa compensa
const gD = g => [gz(), ...mot(50, -50), enq(cp('GT', gi(), g - 5)), ...mot(0, 0)], gE = g => [gz(), ...mot(-50, 50), enq(cp('LT', gi(), 5 - g)), ...mot(0, 0)], reto = (v, ms) => [...mot(v, v), esp(ms), ...mot(0, 0)], preto = p => cp('GT', ana(p), 550);
// a linha pode ter ficado um pouco de lado: olha 25° para a esquerda, depois até 100° para a direita e, por fim, para a esquerda
const semL = () => B('a_nao', null, { A: preto('A1') }), acha = v => [se(semL(), [gz(), ...mot(-v, v), enq(lg('OR', preto('A1'), cp('LT', gi(), -25))), ...mot(0, 0)]), se(semL(), [...mot(v, -v), enq(lg('OR', preto('A1'), cp('GT', gi(), 100))), ...mot(0, 0)]), se(semL(), [...mot(-v, v), enq(preto('A1')), ...mot(0, 0)])];
// guarda o verde de cada lado, anda um pouco e olha de novo: o robô pode chegar torto, com um sensor antes do outro
const olhaV = anda => [set('verdeE', corA('A0', 'verde')), set('verdeD', corA('A2', 'verde')), ...anda, se(corA('A0', 'verde'), [set('verdeE', 1)]), se(corA('A2', 'verde'), [set('verdeD', 1)])];
const servo = (P, V) => B('a_servo', { P }, { V }), fimA = () => [...mot(0, 0), B('a_enq', { M: 'ENQ' }, { C: B('a_nivel', { V: 'ALTO' }), DO: [esp(1000)] })], setup = l => B('a_inicio', null, { DO: l }), loop = l => B('a_sempre', null, { DO: l });
const ARD = () => [
  { id: 'vazio', n: 'Começar do zero', ws: ws([setup([]), loop([])]) },
  { id: 'tres', n: '1. Seguir a linha com “se”', ws: ws([setup([NOTA('motor esquerdo: pinos 5 e 6. direito: 9 e 10')]), loop([se(corA('A1', 'vermelho'), fimA()), se(preto('A0'), mot(-38, 70), [se(preto('A2'), mot(70, -38), mot(60, 60))])])]) },
  { id: 'prop', n: '2. Seguir a linha proporcional', ws: ws([setup([NOTA('quanto mais longe da linha, mais o robô vira')]), loop([se(corA('A1', 'vermelho'), fimA()), ...prA()])], ['erro']) },
  { id: 'completo', n: '3. Verdes, gaps e obstáculo', ws: ws([
    setup([NOTA('passa em todos os treinos')]),
    loop([se(corA('A1', 'vermelho'), fimA()), se(cp('LT', us(), 5), [call('desviar')]), se(lg('OR', corA('A0', 'verde'), corA('A2', 'verde')), [call('ler verde')]), se(lg('AND', corA('A0', 'preto'), corA('A2', 'preto')), [call('cruzar')]), ladeira(), ...prA('forca')]),
    def('ler verde', [...mot(0, 0), ...olhaV(reto(38, 170)), se(lg('AND', get('verdeE'), get('verdeD')), gD(170), [se(get('verdeE'), [...reto(76, 480), ...gE(90)], [se(get('verdeD'), [...reto(76, 480), ...gD(90)])])])]),
    def('cruzar', [...reto(64, 374), ...acha(50)]),
    def('desviar', [...gD(90), ...reto(76, 800), ...gE(90), ...reto(76, 1770), ...gE(90), ...mot(50, 50), enq(preto('A1')), ...reto(50, 480), gz(), ...mot(50, -50), enq(lg('OR', preto('A1'), cp('GT', gi(), 85))), ...mot(0, 0)]),
  ], ['erro', 'forca', 'verdeE', 'verdeD']) },
];
// ---- 4. Resgate: a mesma ideia nos três kits. `K` traz os comandos de cada um; as medidas, em cm, são as do robô de resgate. ----
// limpa: folga até a vítima; parede: distância lida com a garra encostada; beira: no meio do ladrilho; solta: volta ao centro; ladrilho: segundos para andar 30 cm.
function resgate(K, { E, D, limpa, parede, beira, solta, ladrilho }) {
  const { se, frente, tras, para, ate, vira, dist, ang, repate, crono, crono0, lt, gt, ou, e, mais, menos, igual, espera, desce, sobe, seg } = K, g = get, dir = () => [call('virar à direita')], esq = () => [call('virar à esquerda')], cor = () => ou(ou(K.ve(E, 'verde'), K.ve(D, 'verde')), ou(K.ve(E, 'vermelho'), K.ve(D, 'vermelho'))), prata = () => ou(K.prata(E), K.prata(D)), preto = () => ou(K.preto(E), K.preto(D));
  return [
    def('resgatar', [...para(), K.zera(), ...frente(25), ...esq(), se(lt(dist(), 20), tras(30)), ...dir(), set('centro', 0), set('recuou', 0), set('acabou', 0), set('vezes', 0),
      repate(ou(igual(g('acabou'), 1), gt(g('vezes'), 7)), [set('vezes', mais(g('vezes'), 1)), call('procurar'),
        se(igual(g('achou'), 1), [call('pegar'), call('levar')], [se(igual(g('centro'), 0), [...desce(), call('levar')], [se(igual(g('recuou'), 0), [...tras(15), set('recuou', 1)], [...frente(15), set('acabou', 1)])])])]),
      call('sair da sala')]),
    def('virar à direita', K.dir(90)), def('virar à esquerda', K.esq(90)),
    def('procurar', [K.zera(), set('achou', 0), set('s', 1), call('varrer'), se(igual(g('achou'), 0), [set('s', -1), call('varrer')]), ...para(), se(igual(g('achou'), 0), [set('alvo', 0)]), call('mirar')]),
    def('varrer', [set('a1', -999), set('perto', 50), set('antes', dist()), ...vira(),
      repate(ou(igual(g('achou'), 1), gt(K.vezes(ang(), g('s')), 165)), [set('d', dist()),
        se(lt(g('d'), menos(g('antes'), 4)), [set('a1', ang()), set('perto', g('d'))]),
        se(e(gt(g('d'), mais(g('antes'), 4)), lt(K.abs(menos(ang(), g('a1'))), mais(24, K.div(120, g('perto'))))), [set('achou', 1), set('alvo', K.div(mais(g('a1'), ang()), 2))]),
        set('antes', g('d'))])]),
    def('mirar', [se(gt(ang(), g('alvo')), [...vira(-1), ate(lt(ang(), mais(g('alvo'), 4)))], [...vira(1), ate(gt(ang(), menos(g('alvo'), 4)))]), ...para(), espera(.1)]),
    def('pegar', [...K.rumo(g('alvo')), ...frente(menos(g('perto'), limpa)), ...desce(), ...tras(menos(g('perto'), limpa)), ...K.rumo(0), set('alvo', 0), call('mirar')]),
    def('levar', [...esq(),
      repate(cor(), [crono0(), K.reto(ou(ou(cor(), gt(crono(), seg(7))), ou(lt(dist(), parede), ou(preto(), prata())))),
        se(K.nao(cor()), [se(ou(lt(dist(), parede + 3), gt(crono(), seg(7))), [espera(.5), ...K.re(gt(dist(), parede + 0.7))], [...para(), ...tras(10)]), ...dir()])]),
      espera(1.2), ...para(), ...tras(.5), ...sobe(), ...tras(solta), ...dir(), ...frente(26), ...esq(), set('centro', 1), set('recuou', 0)]),
    def('sair da sala', [...esq(), set('t', seg(9)), set('saiu', 0),
      repate(igual(g('saiu'), 1), [crono0(), K.reto(ou(ou(preto(), prata()), ou(lt(dist(), beira), gt(crono(), g('t'))))), ...para(),
        se(preto(), [set('saiu', 1), ...frente(6)], [se(ou(lt(dist(), beira + 3), gt(crono(), g('t'))), [se(lt(dist(), beira - 1), K.re(gt(dist(), beira - 1))), se(e(gt(crono(), seg(1)), lt(g('t'), seg(9))), esq(), dir())], [...tras(6), ...dir()])]), set('t', seg(ladrilho))])]),
  ];
}
const VARS = ['erro', 'achou', 'alvo', 'a1', 'd', 'antes', 'perto', 's', 'centro', 'recuou', 'acabou', 'vezes', 'saiu', 't'], copia = o => JSON.parse(JSON.stringify(o)), semLugar = l => l.map(({ x, y, ...b }) => b);
// fecha: graus do motor para fechar a garra (com sinal), quando ela tem engrenagens. forca: potência do motor da garra.
export function legoResgate(P, M) {
  const [ini0, ...defs] = copia(lego(P)[3].ws.blocks.blocks), G = P.garra, garra = (DIR, V) => [B('k_mexec', { P: G, DIR, U: 'graus' }, { V })], espera = S => B('k_espera', null, { S }), giro = l => [...l, espera(.1), zera()];
  const K = { lt, gt, e, ou, nao, mais, menos, vezes: vez, igual: (A, B_) => B('k_eq', null, { A, B: B_ }), abs: A => B('k_func', { F: 'abs' }, { A }), div: (A, B_) => B('k_div', null, { A, B: B_ }), se, ate, repate: (C, DO) => B('k_repate', null, { C, DO }), frente: V => [anda(V)], tras: V => [anda(V, 'T')], reto: c => B('k_repate', null, { C: c, DO: [tan(menos(30, vez(ang(), 1.5)), mais(30, vez(ang(), 1.5)))] }), re: c => [tan(-20, -20), ate(c), para()], para: () => [para()], dir: q => giro(giraD(q)), esq: q => giro(giraE(q)), vira: s => [s ? tan(11 * s, -11 * s) : tan(vez(11, get('s')), vez(-11, get('s')))], dist: () => B('k_dist', { P: P.F, U: 'cm' }), ang, zera, rumo: () => [], crono: () => B('k_crono'), crono0: () => B('k_crono0'), espera, seg: v => v, ve, preto: p => ve(p, 'preto'), prata: p => B('k_eluz', { P: p, OP: 'GT' }, { V: 98 }), desce: () => garra(M.fecha < 0 ? 'A' : 'H', Math.abs(M.fecha || 90)), sobe: () => garra(M.fecha < 0 ? 'H' : 'A', Math.abs(M.fecha || 90)) };
  // entra na sala quando vê a fita prata; a garra começa levantada
  const topo = ini0.next.block, laco = topo.next.block; laco.inputs.DO.block = { ...se(ou(K.prata(P.E), K.prata(P.D)), [call('resgatar')]), next: { block: laco.inputs.DO.block } }; topo.next = { block: { ...B('k_mvel', { P: G }, { V: M.forca || 30 }), next: { block: laco } } };
  return { id: 'resgate', resgate: 1, n: '4. Resgate das vítimas', ws: ws(semLugar([ini0, ...defs, ...resgate(K, { E: P.E, D: P.D, ...M })]), P.C ? VARS : [...VARS, 'achei']) };
}
// No Arduino não há encoder: ele anda por tempo, e o giroscópio mantém o robô reto.
function ardBase(P) {
  const [a, b] = P.me.split(' e '), [c, d] = P.md.split(' e '), [T, E] = P.F.split(' e '), G = P.garra, m2 = (x, y) => [pwm(a, Math.max(0, x)), pwm(b, Math.max(0, -x)), pwm(c, Math.max(0, y)), pwm(d, Math.max(0, -y))], cmp = OP => (A, B_) => cp(OP, A, B_), a_ = OP => (A, B_) => ar(OP, A, B_), l_ = OP => (A, B_) => lg(OP, A, B_), ms = () => B('a_ms'), torto = k => ar('MULTIPLY', ar('MINUS', gi(), get('rumo')), k), para = () => [call('parar')], rep = (C, DO) => B('a_enq', { M: 'ATE' }, { C, DO }), giro = (s, g) => [gz(), ...m2(50 * s, -50 * s), enq(cp(s > 0 ? 'GT' : 'LT', gi(), s * (g - 5))), ...para(), esp(100), gz()];
  const guia = [pwm(b, 0), pwm(d, 0), pwm(a, restr(ar('MINUS', 76, torto(3)))), pwm(c, restr(ar('ADD', 76, torto(3))))], volta = [pwm(a, 0), pwm(c, 0), pwm(b, restr(ar('ADD', 76, torto(3)))), pwm(d, restr(ar('MINUS', 76, torto(3))))], passou = () => cp('GT', ar('MINUS', ms(), get('inicio')), ar('MULTIPLY', get('cm'), 52)), us2 = () => B('a_ultra', { T, E, U: 'cm' });
  const K = { agora: ms, vaiReto: () => m2(76, 76), lt: cmp('LT'), gt: cmp('GT'), igual: cmp('EQ'), e: l_('AND'), ou: l_('OR'), nao: A => B('a_nao', null, { A }), mais: a_('ADD'), menos: a_('MINUS'), vezes: a_('MULTIPLY'), div: a_('DIVIDE'), abs: A => B('a_abs', null, { A }), resto: a_('MOD'), se, ate: enq, repate: rep, frente: V => [set('cm', V), call('andar')], tras: V => [set('cm', V), call('voltar')], reto: C => rep(C, copia(guia)), re: C => [...m2(-50, -50), enq(C), ...para()], para, dir: g => giro(1, g), esq: g => giro(-1, g), vira: s => s ? m2(45 * s, -45 * s) : [se(cp('EQ', get('s'), 1), m2(45, -45), m2(-45, 45))], dist: us2, ang: gi, zera: gz, rumo: v => [set('rumo', v)], crono: () => ar('MINUS', ms(), get('inicio')), crono0: () => set('inicio', ms()), espera: v => esp(v * 1000), seg: v => v * 1000, ve: corA, preto: p => corA(p, 'preto'), prata: p => cp('LT', ana(p), 75), desce: () => [servo(G, 0), esp(500)], sobe: () => [servo(G, 90), esp(500)] };
  const [, laco, ...defs] = JSON.parse(JSON.stringify(ARD()[3].ws.blocks.blocks), (k, v) => v && v.type === 'a_pwm' ? { ...v, fields: { P: { 5: a, 6: b, 9: c, 10: d }[v.fields.P] } } : v); laco.inputs.DO.block = { ...se(K.ou(K.prata(P.E), K.prata(P.D)), [call('resgatar')]), next: { block: laco.inputs.DO.block } };
  return { K, laco, nota: NOTA(`motores nos pinos ${a}, ${b}, ${c} e ${d}: o servo usa o relógio do 9 e do 10`), defs: [...defs, def('parar', m2(0, 0)), def('andar', [K.crono0(), rep(passou(), guia), ...para()]), def('voltar', [K.crono0(), rep(passou(), volta), ...para()])] };
}
const VARD = ['cm', 'rumo', 'inicio', 'forca', 'verdeE', 'verdeD'];
// abre e fecha: ângulos do servo, quando a garra é de abrir e fechar
export function ardResgate(P, M) { const { K, laco, nota, defs } = ardBase(P), n = defs.length - 3; if (M.abre != null) Object.assign(K, { desce: () => [servo(P.garra, M.fecha), esp(500)], sobe: () => [servo(P.garra, M.abre), esp(500)] }); return { id: 'resgate', resgate: 1, n: '4. Resgate das vítimas', ws: ws(semLugar([setup([nota, servo(P.garra, M.abre ?? 90)]), laco, ...defs.slice(0, n), ...resgate(K, { E: P.E, D: P.D, ...M }), ...defs.slice(n)]), [...VARS, ...VARD]) }; }
// ---- 5. Resgate do nível 2: a garra passa por cima da barreira. As medidas, em cm, são as do robô do nível 2. ----
// lado: quanto o sensor de distância fica para a direita do meio; eixo: do meio das rodas até a bola encostada nele; bola: do sensor até a frente da bola que a garra segura.
function nivel2(K, { E, D, C, meio, bola, lado, eixo, parede, quina, cedo, comprido, olho, toca, chega = 1.5, solta = 2.5, recua = .5 }) {
  const { se, frente, tras, para, ate, vira, dist, ang, repate, crono, crono0, lt, gt, ou, e, mais, menos, vezes, div, resto, abs, igual, espera, seg, ve, rumo } = K, g = get, prata = () => ou(K.prata(E), K.prata(D)), preto = () => ou(K.preto(E), K.preto(D)), linha = () => C ? K.preto(C) : preto(), mira = v => [set('alvo', v), call('mirar')], reto = () => rumo(g('alvo')), perto = (A, B_, d) => lt(abs(menos(A, B_)), d);
  return [
    // entra até o meio, vê de que lado está a parede mais perto e vai para o centro da sala
    def('resgatar', [...para(), ...[K.zera()].flat(), set('norte', 0), ...rumo(0), set('lado', 0),
      // robô comprido não gira perto da parede: olha de lado, meio torto, e vai na diagonal
      ...(comprido ? [...frente(meio - 25), ...mira(-30), set('esquerda', dist()), ...mira(30), set('direita', dist()), se(e(lt(g('esquerda'), 32), gt(g('direita'), 40)), [set('lado', 1)]), se(e(lt(g('direita'), 32), gt(g('esquerda'), 40)), [set('lado', -1)]), ...mira(vezes(g('lado'), 48)), ...reto(), se(igual(g('lado'), 0), frente(25), frente(39)),
      ] : [...frente(meio), ...mira(-90), set('esquerda', dist()), ...mira(90), set('direita', dist()), se(e(lt(g('esquerda'), 10), gt(abs(menos(g('direita'), parede)), 4)), [set('lado', 1)]), se(e(lt(g('direita'), 10), gt(abs(menos(g('esquerda'), parede)), 4)), [set('lado', -1)]), ...reto(), se(igual(g('lado'), 1), frente(30)), se(igual(g('lado'), -1), tras(30))]),
      call('voltar ao centro'), call('alinhar na parede'), set('salvas', 0), set('rodadas', 0), set('entrada', K.agora()), set('verde', 999), set('vermelho', 999),
      repate(ou(gt(g('salvas'), 2), ou(gt(g('rodadas'), 7), gt(menos(K.agora(), g('entrada')), seg(150)))), [set('rodadas', mais(g('rodadas'), 1)), call('procurar'), se(igual(g('achou'), 1), [call('pegar'), ...(olho ? [se(gt(g('passo'), 10), [call('voltar ao centro')])] : []), se(igual(g('com bola'), 1), [call('entregar')])], [set('rodadas', mais(g('rodadas'), 2))]), call('voltar ao centro')]),
      call('alinhar na parede'), call('voltar ao centro'), call('sair da sala')]),
    // gira até o ângulo “alvo”, contado da entrada da sala: rápido no começo e devagar no fim
    def('mirar', [set('alvo', mais(g('alvo'), g('norte'))),
      se(gt(ang(), g('alvo')), [...vira(-1), ate(lt(ang(), mais(g('alvo'), 14))), ...K.devagar(-1), ate(lt(ang(), mais(g('alvo'), 2)))], [...vira(1), ate(gt(ang(), menos(g('alvo'), 14))), ...K.devagar(1), ate(gt(ang(), menos(g('alvo'), 2)))]), ...K.quieto()]),
    // mede as quatro paredes. Se a da frente e a de trás somam o tamanho da sala, nenhuma bola atrapalhou e o meio é a metade
    def('voltar ao centro', [...mira(270), set('esquerda', dist()), ...mira(180), set('atrás', dist()), ...mira(90), set('direita', dist()), ...mira(0), set('frente', dist()),
      // porta na frente e atrás: mede a parede do lado da porta, de quina
      se(e(gt(g('frente'), 95), gt(g('atrás'), 95)), [...mira(30), set('falta', menos(dist(), quina)), ...mira(0), se(ou(gt(g('falta'), 25), lt(g('falta'), -14)), [set('falta', 0)])], [set('d', g('frente')), set('e', g('atrás')), call('comparar')]), call('corrigir'),
      ...mira(90), set('d', g('direita')), set('e', g('esquerda')), call('comparar'), call('corrigir')]),
    def('comparar', [set('falta', 0), se(perto(mais(g('d'), g('e')), 2 * parede, 5), [set('falta', div(menos(g('d'), g('e')), 2))], [se(perto(g('d'), parede, 12), [set('falta', menos(g('d'), parede))], [se(perto(g('e'), parede, 12), [set('falta', menos(parede, g('e')))])])])]),
    def('corrigir', [...reto(), se(gt(g('falta'), 0), frente(g('falta')), tras(menos(0, g('falta'))))]),
    // encosta de frente numa parede livre: o robô fica reto e o giroscópio volta a valer. Se sobrou espaço, encostou numa bola, e a medida não serve
    def('alinhar na parede', [...mira(90), se(gt(abs(menos(dist(), parede)), 6), mira(270)), se(perto(dist(), parede, 6), [...reto(), ...frente(parede - 2), ...K.empurra(), se(e(perto(ang(), g('alvo'), 12), lt(dist(), toca)), set('norte', mais(g('norte'), menos(ang(), g('alvo'))))), ...rumo(g('alvo')), ...tras(parede - 1)])]),
    // com câmera: pergunta ao Raspberry, e gira um pouco enquanto ele não vê nada
    ...(olho ? [def('olhar', K.pergunta(eixo)), // na segunda volta, dá ré antes de olhar: a câmera não vê o que está colado nela
      def('procurar', [set('achou', 0), set('passo', 0), set('melhor', 999), repate(ou(gt(g('passo'), 19), e(igual(g('achou'), 1), gt(g('passo'), 9))), [se(gt(g('passo'), 9), tras(11)), call('olhar'),
        se(gt(g('tipo'), 0), [set('meio', menos(mais(ang(), g('desvio')), g('norte'))), set('nota', mais(g('longe'), abs(menos(abs(resto(g('meio'), 90)), 45)))), se(lt(g('nota'), g('melhor')), [set('melhor', g('nota')), set('achou', 1), set('bola', g('meio')), set('perto', g('longe'))])]),
        set('passo', mais(g('passo'), 1)), se(e(igual(g('achou'), 1), gt(g('passo'), 10)), [], [se(gt(g('passo'), 10), frente(11)), ...mira(menos(mais(ang(), 36), g('norte')))])]), set('longe', g('perto'))]),
      // chega perto e olha de novo, porque de perto a medida é melhor
      def('chegar perto', [...mira(g('bola')), ...reto(), set('andou', 0), se(gt(g('longe'), 20), [set('andou', menos(g('longe'), 12)), ...frente(g('andou')), call('olhar'), se(gt(g('tipo'), 0), [set('bola', menos(mais(ang(), g('desvio')), g('norte')))], [set('longe', 12)])])])] : [
    // uma volta inteira: guarda a bola que está mais perto e na frente de um canto, porque ela atrapalha as outras
    def('procurar', [set('achou', 0), set('melhor', 99), set('sumiu', -999), set('perto', 50), set('antes', dist()), set('começo', ang()), ...vira(1),
      repate(gt(menos(ang(), g('começo')), 362), [set('d', dist()),
        se(lt(g('d'), menos(g('antes'), 4)), [set('sumiu', ang()), set('perto', g('d'))]), se(lt(g('d'), g('perto')), [set('perto', g('d'))]),
        se(e(gt(g('d'), mais(g('antes'), 4)), lt(menos(ang(), g('sumiu')), mais(24, div(120, g('perto'))))), [set('meio', mais(div(mais(g('sumiu'), ang()), 2), div(lado * 57.3, mais(eixo, g('perto'))))), set('nota', mais(g('perto'), abs(menos(abs(resto(g('meio'), 90)), 45)))),
          se(lt(g('nota'), g('melhor')), [set('melhor', g('nota')), set('achou', 1), set('longe', g('perto')), set('bola', menos(g('meio'), g('norte')))]), set('sumiu', -999), set('perto', 50)]),
        set('antes', g('d'))]), ...para()])]),
    // desce a garra antes de chegar, fecha, olha a cor e levanta
    // com `cedo`, o sensor não alcança a bola dentro da garra: chega perto, olha a cor e só depois desce
    cedo ? def('pegar', [...mira(g('bola')), ...reto(), set('longe', menos(g('longe'), cedo.a)), ...frente(g('longe')), ...K.olha(), set('com bola', 0), set('viva', 0), se(K.viu('prata'), [set('com bola', 1), set('viva', 1)]), se(K.viu('preto'), [set('com bola', 1)]),
      se(igual(g('com bola'), 1), [...tras(cedo.r), ...K.desce(), ...frente(cedo.g), ...K.fecha(), ...K.sobe(), set('longe', mais(g('longe'), cedo.g - cedo.r))]), se(gt(g('longe'), 0), tras(g('longe')), frente(menos(0, g('longe'))))])
      : def('pegar', [...(olho ? [call('chegar perto')] : []), ...mira(g('bola')), ...reto(), ...tras(8), ...K.desce(), ...frente(mais(g('longe'), 8 - bola)), ...K.fecha(), set('com bola', 0), set('viva', 0), se(K.viu('prata'), [set('com bola', 1), set('viva', 1)]), se(K.viu('preto'), [set('com bola', 1)]),
      ...K.sobe(), se(gt(g('longe'), bola), tras(menos(g('longe'), bola)), frente(menos(bola, g('longe')))), ...(olho ? tras(g('andou')) : []), se(igual(g('com bola'), 0), K.abre())]),
    // já sabe onde é a área? Vai direto. Se não, olha os quatro cantos. Sem caminho livre, deixa a bola fora da frente dos cantos
    def('entregar', [se(igual(g('viva'), 1), [set('canto', g('verde'))], [set('canto', g('vermelho'))]),
      se(lt(g('canto'), 900), [call('ir ao canto')], [set('canto', 45), repate(ou(igual(g('com bola'), 0), lt(g('canto'), -230)), [call('ir ao canto'), set('canto', menos(g('canto'), 90))])]),
      se(igual(g('com bola'), 1), [...mira(menos(g('canto'), 45)), ...reto(), ...frente(12), ...K.estica(), ...K.abre(), ...K.sobe(), ...tras(12), set('com bola', 0)])]),
    // a barreira fica mais perto do que um canto vazio. Chega nela, vê a cor e, se for a certa, solta a bola lá dentro
    def('ir ao canto', [...mira(g('canto')), set('ida', dist()), se(lt(g('ida'), parede + 4), [...reto(), ...frente(menos(g('ida'), chega)), ...K.olha(), se(K.viu('verde'), [set('verde', g('canto'))]), se(K.viu('vermelho'), [set('vermelho', g('canto'))]),
      se(ou(e(igual(g('viva'), 1), K.viu('verde')), e(igual(g('viva'), 0), K.viu('vermelho'))), [...frente(solta), ...K.estica(), ...K.abre(), ...K.sobe(), set('com bola', 0), set('salvas', mais(g('salvas'), 1)), ...(cedo ? tras(solta) : [])]), ...tras(menos(g('ida'), recua))])]),
    // gira olhando as paredes: onde a distância some, há uma porta. A da entrada fica de fora da conta
    def('procurar a porta', [set('porta', 999), set('sumiu', 999), ...mira(mais(-150, vezes(g('lado'), 25))), ...vira(1),
      repate(ou(lt(g('porta'), 900), gt(menos(ang(), g('norte')), mais(153, vezes(g('lado'), 22)))), [set('meio', menos(ang(), g('norte'))), se(gt(dist(), 95), [se(gt(g('sumiu'), 900), [set('sumiu', g('meio'))])], [se(lt(g('sumiu'), 900), [se(gt(menos(g('meio'), g('sumiu')), 6), [set('porta', mais(div(mais(g('sumiu'), g('meio')), 2), 4))], [set('sumiu', 999)])])])]), ...para()]),
    // vai para a frente da porta, de olho na distância da parede do lado, e sai
    def('sair da sala', [set('saiu', 0), set('vezes', 0), repate(ou(igual(g('saiu'), 1), gt(g('vezes'), 2)), [set('vezes', mais(g('vezes'), 1)), call('procurar a porta'), se(gt(g('porta'), 900), [call('voltar ao centro'), call('procurar a porta')]), se(gt(g('porta'), 900), [set('porta', 0)]),
      set('parede', -180), repate(perto(g('porta'), g('parede'), 46), [set('parede', mais(g('parede'), 90))]),
      se(perto(g('porta'), g('parede'), 16), [], [...(comprido ? [...mira(g('parede')), ...reto(), ...tras(20), se(gt(g('porta'), g('parede')), mira(mais(g('parede'), 35)), mira(menos(g('parede'), 35))), ...reto(), ...frente(48)] : [se(gt(g('porta'), g('parede')), mira(mais(g('parede'), 90)), mira(menos(g('parede'), 90))), ...reto(), set('d', menos(dist(), parede - 30)), se(perto(g('d'), 30, 8), frente(g('d')), frente(29))])]),
      // sem fita até aqui, bateu na parede: volta e procura de novo
      ...mira(g('parede')), ...reto(), crono0(), K.reto(ou(ou(preto(), prata()), gt(crono(), seg(6)))), se(ou(preto(), prata()), [set('saiu', 1)], [...tras(30), call('voltar ao centro')])]), ...frente(12), call('achar a linha')]),
    def('achar a linha', [set('começo', ang()), se(K.nao(linha()), [crono0(), ...vira(1), ate(ou(linha(), ou(gt(menos(ang(), g('começo')), 40), gt(crono(), seg(3)))))]), se(K.nao(linha()), [crono0(), ...vira(-1), ate(ou(linha(), ou(lt(menos(ang(), g('começo')), -40), gt(crono(), seg(6)))))]), ...para()]),
  ];
}
const VAR2 = ['erro', 'alvo', 'norte', 'esquerda', 'direita', 'frente', 'atrás', 'd', 'e', 'falta', 'lado', 'salvas', 'rodadas', 'entrada', 'achou', 'melhor', 'sumiu', 'perto', 'antes', 'começo', 'meio', 'nota', 'longe', 'bola', 'com bola', 'viva', 'canto', 'verde', 'vermelho', 'ida', 'porta', 'parede', 'saiu', 'vezes'];
function ardNivel2(P, M, X = {}) {
  const { K, laco, nota, defs } = ardBase(P), n = defs.length - 3, [Gs, Gf] = P.garras; Object.assign(K, { ...X, quieto: () => [...K.para(), esp(150)], olha: () => [], viu: c => c === 'prata' ? K.prata(P.V) : corA(P.V, c), porCm: .052, empurra: () => [...K.vaiReto(), esp(1300), ...K.para()], devagar: s => { const v = 26 * s, [a, b] = P.me.split(' e '), [c, d] = P.md.split(' e '); return [pwm(a, Math.max(0, v)), pwm(b, Math.max(0, -v)), pwm(c, Math.max(0, -v)), pwm(d, Math.max(0, v))]; }, desce: () => [servo(Gs, 90), esp(400)], sobe: () => [servo(Gs, 180), esp(500)], estica: () => [servo(Gs, 145), esp(300)], fecha: () => [servo(Gf, 160), esp(400)], abre: () => [servo(Gf, 90), esp(500)] });
  return { id: 'nivel2', resgate: 1, nivel: 2, n: '5. Resgate do nível 2', ws: ws(semLugar([setup([nota, NOTA(`servo ${Gs} levanta a garra, servo ${Gf} abre e fecha`), servo(Gs, 180), servo(Gf, 90)]), laco, ...defs.slice(0, n), ...nivel2(K, { E: P.E, D: P.D, C: P.C, ...M }), ...defs.slice(n)]), [...VAR2, ...VARD, ...(M.olho ? ['tipo', 'desvio', 'passo', 'andou'] : [])]) };
}
// O mesmo resgate com um Raspberry: o Arduino pergunta “V” pela serial e recebe três bytes: o que é, para onde e a que distância.
function ardCamera(P, M) {
  const ex = ardNivel2(P, { ...M, olho: 1 }, { pergunta: eixo => [B('a_serial', { N: 'S' }, { V: 'V' }), enq(cp('GT', B('a_squant'), 2)), set('tipo', B('a_sler')), set('desvio', ar('MINUS', B('a_sler'), 90)), set('longe', ar('MINUS', ar('MULTIPLY', B('a_sler'), .5), eixo))] });
  return { ...ex, id: 'camera', cam: 1, n: '6. Câmera: o Raspberry acha as vítimas', ws: { dois: [ex.ws, { texto: OLHO_PY }] } };
}
// Nível 2 com SPIKE e EV3: o bloco 1 anda e decide; o bloco 2 cuida da garra e do sensor da frente. Eles conversam por mensagens.
// Pedidos na mensagem “garra”: 1 desce, 2 fecha, 3 sobe, 4 abre, 5 estica por cima da barreira, 6 olha a cor. O bloco 2 responde “feito”.
// Na mensagem “cor”: 0 nada, 1 prata, 2 preto, 3 verde, 4 vermelho.
function legoNivel2(k, P, M) {
  const [ini0, ...defs] = copia(lego(P)[3].ws.blocks.blocks), sp = k === 'spike', manda = (N, V) => B('k_manda', { N }, { V }), veio = N => B('k_recebe', { N }), igual = (A, B_) => B('k_eq', null, { A, B: B_ }), espera = S => B('k_espera', null, { S }), rep = (C, DO) => B('k_repate', null, { C, DO }), giro = () => sp ? get('giro total') : ang(), medir = () => sp ? [call('medir giro')] : [], pede = n => () => [manda('garra', n), B('k_espmsg', { N: 'feito' })], abs = A => B('k_func', { F: 'abs' }, { A }), torto = () => vez(menos(giro(), get('rumo')), 1.5), COD = { prata: 1, preto: 2, verde: 3, vermelho: 4 }, passou = () => gt(vez(abs(B('k_mpos', { P: P.me })), sp ? .0486 : .0489), get('cm')), quieto = () => [para(), espera(.15), ...medir()];
  const K = { lt, gt, e, ou, nao, mais, menos, vezes: vez, igual, abs, div: (A, B_) => B('k_div', null, { A, B: B_ }), resto: (A, B_) => B('k_mod', null, { A, B: B_ }), se, ate: c => sp ? rep(c, medir()) : ate(c), repate: (C, DO) => rep(C, [...medir(), ...DO]), frente: V => [set('cm', V), call('ir em frente')], tras: V => [set('cm', V), call('ir de ré')], reto: c => rep(c, [...medir(), tan(menos(30, torto()), mais(30, torto()))]), vaiReto: () => [tan(30, 30)], para: () => [para()], quieto, vira: v => [tan(15 * v, -15 * v)], devagar: v => [tan(5 * v, -5 * v)], empurra: () => [tan(30, 30), espera(1.2), ...quieto()], dist: () => B('k_dist', { P: P.F, U: 'cm' }), ang: giro, zera: () => [zera(), ...(sp ? [set('giro total', 0), set('antigo', 0)] : [])], rumo: v => [set('rumo', v)], crono: () => B('k_crono'), crono0: () => B('k_crono0'), agora: () => B('k_crono'), espera, seg: v => v, ve, preto: p => ve(p, 'preto'), prata: p => B('k_eluz', { P: p, OP: 'GT' }, { V: 98 }), desce: pede(1), fecha: pede(2), sobe: pede(3), abre: pede(4), estica: pede(5), olha: pede(6), viu: c => igual(veio('cor'), COD[c]) };
  const topo = ini0.next.block, laco = topo.next.block; laco.inputs.DO.block = { ...se(ou(K.prata(P.E), K.prata(P.D)), [call('resgatar')]), next: { block: laco.inputs.DO.block } };
  const anda_ = s => [B('k_mzera', { P: P.me }), rep(passou(), [...medir(), tan(s > 0 ? menos(30, torto()) : menos(-30, torto()), s > 0 ? mais(30, torto()) : mais(-30, torto()))]), para()];
  const p1 = ws(semLugar([ini0, ...defs, ...nivel2(K, { E: P.E, D: P.D, C: P.C, ...M }), def('ir em frente', anda_(1)), def('ir de ré', anda_(-1)), ...(sp ? [def('medir giro', [set('lido', ang()), set('salto', menos(get('lido'), get('antigo'))), se(gt(get('salto'), 180), [set('salto', menos(get('salto'), 360))]), se(lt(get('salto'), -180), [set('salto', mais(get('salto'), 360))]), set('giro total', mais(get('giro total'), get('salto'))), set('antigo', get('lido'))])] : [])]), [...VAR2, 'cm', 'rumo', 'achei', ...(sp ? ['giro total', 'antigo', 'lido', 'salto'] : [])]);
  const [S, G, V] = [...P.garras, P.V].map(p => p.slice(1)), ped = () => veio('garra'), braco = v => [set('alvo', v), call('levar o braço')], se6 = l => l.reduceRight((o, [n_, q]) => [se(igual(ped(), n_), q, o)], undefined);
  const p2 = ws([ini([B('k_mvel', { P: S }, { V: 40 }), B('k_mvel', { P: G }, { V: 30 }), ...braco(-90)]),
    { ...B('k_qrec', { N: 'garra' }), next: { block: seq([...se6([[1, braco(0)], [2, [B('k_mexec', { P: G, DIR: 'A', U: 'graus' }, { V: 80 })]], [3, braco(-90)], [4, [B('k_mexec', { P: G, DIR: 'H', U: 'graus' }, { V: menos(0, B('k_mpos', { P: G })) })]], [5, braco(-50)], [6, [espera(.05), se(ve(V, 'branco'), [manda('cor', 1)], [se(ve(V, 'preto'), [manda('cor', 2)], [se(ve(V, 'verde'), [manda('cor', 3)], [se(ve(V, 'vermelho'), [manda('cor', 4)], [manda('cor', 0)])])])])]]]), manda('feito', ped())]) } },
    def('levar o braço', [B('k_mexec', { P: S, DIR: 'H', U: 'graus' }, { V: menos(get('alvo'), B('k_mpos', { P: S })) })])], ['alvo']);
  p2.blocks.blocks.forEach((b, i) => { b.x = i === 2 ? 640 : 30; b.y = [30, 340, 30][i]; }); // tudo perto: o programa da garra é curto
  return { id: 'nivel2', resgate: 1, nivel: 2, n: '5. Resgate do nível 2, com dois ' + (sp ? 'hubs' : 'blocos'), ws: { dois: [p1, p2] } };
}
// as portas saem do próprio robô pronto
export const portasDe = (k, L = PRONTOS) => { const { bot } = analisa(L[k], k), c = n => bot.cor.find(q => q.n === n)?.p ?? null; return { E: c('esquerda'), C: c('centro'), D: c('direita'), F: bot.dist[0].p, me: bot.me[0], md: bot.md[0], garra: bot.bracos?.[0].p, garras: bot.bracos?.map(b => b.p), V: c('garra') }; };
// O exemplo 3 com o robô da eletrônica nova: anda por distância, contando os pulsos do encoder, e avisa com luz e som.
function ardEletronica() {
  const luz = C => B('a_rgb', { R: '11', G: '12', B: '13', C }), som = (N, S) => B('a_tom', { P: '4' }, { N, S }), vai = cm => [set('cm', cm), call('andar')], verde = p => corA(p, 'verde'), gira = (s, g) => [gz(), ...mot(42 * s, -42 * s), enq(cp(s > 0 ? 'GT' : 'LT', gi(), s * (g - 5))), ...mot(0, 0)], P = 'pulsos por cm';
  const base = ws([
    setup([NOTA('passa em todos os treinos. As distâncias estão em cm: o encoder conta os pulsos da roda'), set(P, 34), luz('azul'), som(72, .2)]),
    loop([se(corA('A1', 'vermelho'), [luz('branco'), som(84, .5), ...fimA()]), se(cp('LT', us(), 5), [call('desviar')]), se(lg('OR', verde('A0'), verde('A2')), [call('ler verde')]), se(lg('AND', corA('A0', 'preto'), corA('A2', 'preto')), [call('cruzar')]), se(cp('GT', incl(), 1), set('forca', 95), [se(cp('LT', incl(), -5), set('forca', 16), set('forca', 42))]), ...prA('forca')]),
    def('andar', [B('a_enc0'), ...mot(56, 56), B('a_enq', { M: 'ATE' }, { C: cp('GT', B('a_enc', { L: 'E' }), ar('MULTIPLY', get('cm'), get(P))), DO: [esp(1)] }), ...mot(0, 0)]),
    def('ler verde', [...mot(0, 0), luz('verde'), som(76, .1), ...olhaV([esp(150), ...vai(.5)]), se(lg('AND', get('verdeE'), get('verdeD')), gira(1, 170), [se(get('verdeE'), [...vai(9), ...gira(-1, 90)], [se(get('verdeD'), [...vai(9), ...gira(1, 90)])])]), luz('azul')]),
    def('cruzar', [...vai(5.5), ...acha(42)]),
    def('desviar', [...mot(0, 0), luz('vermelho'), som(60, .3), ...gira(1, 90), ...vai(15), ...gira(-1, 90), ...vai(34), ...gira(-1, 90), ...mot(42, 42), enq(preto('A1')), ...vai(6), gz(), ...mot(42, -42), enq(lg('OR', preto('A1'), cp('GT', gi(), 85))), ...mot(0, 0), luz('azul')]),
  ], ['erro', 'forca', 'verdeE', 'verdeD', 'cm', P]);
  return { id: 'eletronica', el: 1, n: '7. Encoder, laser, cores no I2C, luz e som', base, ws: nasPortas(base, analisa(PRONTOS.ard, 'ard').bot, analisa(ELETRONICA.ard, 'ard').bot) };
}
// O hub com o Raspberry: a câmera manda “erro” e “fim”, e o hub só dirige.
const spikeCamera = ({ me, md }) => ({ id: 'camera', n: '6. Seguir a linha com Raspberry e câmera', cam: 1, base: null, ws: { dois: [ws([ini([pares(me, md), B('k_espmsg', { N: 'erro' }), sempre([se(B('k_eq', null, { A: B('k_recebe', { N: 'fim' }), B: 1 }), [vel(25), anda(11), para(), fim()]), tan(mais(22, vez(B('k_recebe', { N: 'erro' }), .45)), menos(22, vez(B('k_recebe', { N: 'erro' }), .45)))])])]), { texto: LINHA_PY }] } });
// Duas câmeras no Raspberry Pi 5: a 0 manda “erro” e “fim”, e a 1 manda em “caixa” quantos cm faltam até o obstáculo.
const spikeDuas = P => { const { me, md } = P, desvia = copia(lego(P)[3].ws.blocks.blocks).find(b => b.fields?.NAME === 'desviar'); return { id: 'duas', n: '7. Raspberry Pi 5 com duas câmeras', cam: 2, tk: 't5', base: null, ws: { dois: [ws([ini([pares(me, md), B('k_espmsg', { N: 'erro' }), sempre([se(B('k_eq', null, { A: B('k_recebe', { N: 'fim' }), B: 1 }), [vel(25), anda(11), para(), fim()]), se(lt(B('k_recebe', { N: 'caixa' }), 10), [call('desviar')]), tan(mais(22, vez(B('k_recebe', { N: 'erro' }), .45)), menos(22, vez(B('k_recebe', { N: 'erro' }), .45)))])]), desvia]), { texto: DUAS_PY }] } }; };
export const EXEMPLOS = {
  spike: [...lego(portasDe('spike')), legoResgate(portasDe('spike', RESGATE), { limpa: 1.7, parede: 7.4, solta: 30, beira: 7.2, ladrilho: 1.82 }), legoNivel2('spike', portasDe('spike', NIVEL2), { toca: .9, meio: 48.2, lado: 2.4, eixo: 12.2, parede: 33.8, quina: 39.5, cedo: { a: 1.7, r: 7.6, g: 2.7 }, chega: 1.2, solta: .6, recua: 1.2 }), spikeCamera(portasDe('spike')), spikeDuas(portasDe('spike'))],
  ev3: [...lego(portasDe('ev3')), legoResgate(portasDe('ev3', RESGATE), { limpa: 1.2, parede: 8.5, solta: 29, beira: 7.2, ladrilho: 2 }), legoNivel2('ev3', portasDe('ev3', NIVEL2), { toca: 4.8, meio: 50.6, lado: 0, eixo: 10.6, parede: 35.4, quina: 39.7, cedo: { a: 6.5, r: 7.4, g: 3.3 }, comprido: 1, chega: 6, solta: 1.5, recua: 6 })],
  ard: [...ARD(), ardResgate(portasDe('ard', RESGATE), { limpa: 0, parede: 7.4, solta: 28, beira: 6.6, ladrilho: 1.56 }), ardNivel2(portasDe('ard', NIVEL2), { toca: 1.6, meio: 49, bola: 4.2, lado: 4, eixo: 11.4, parede: 34.6, quina: 41.1 }), ardCamera(portasDe('ard', NIVEL2), { toca: 1.6, meio: 49, bola: 4.2, lado: 4, eixo: 11.4, parede: 34.6, quina: 41.1 }), ardEletronica()],
};
// ---- Primeiros passos: por missão, o programa que já vem na tela e uma solução. ----
const passosLego = ({ E, C, D, F, me, md }) => {
  const chega = () => se(C ? ve(C, 'vermelho') : e(ve(E, 'vermelho'), ve(D, 'vermelho')), [para(), fim()]), vai = l => ws([ini([pares(me, md), ...l])]), linha = (a = []) => vai([sempre([chega(), ...a, se(ve(E, 'preto'), [tan(-15, 30)], [se(ve(D, 'preto'), [tan(30, -15)], [tan(25, 25)])])])]), gira = g => [zera(), g > 0 ? tan(20, -20) : tan(-20, 20), ate(g > 0 ? gt(ang(), g - 5) : lt(ang(), g + 5)), para()];
  return [
    { ini: vai([]), sol: vai([vel(30), anda(125)]) },
    { ini: vai([vel(30), anda(20)]), sol: vai([vel(30), anda(60), ...gira(90), anda(65)]) },
    { ini: vai([sempre([chega(), se(ve(E, 'preto'), [], [se(ve(D, 'preto'), [], [tan(25, 25)])])])]), sol: linha() },
    { ini: linha(), sol: linha([se(ve(E, 'verde'), [vel(25), anda(9), ...gira(-90)]), se(ve(D, 'verde'), [vel(25), anda(9), ...gira(90)])]) },
    { ini: linha(), sol: linha([se(perto(F, 6), [para(), ...gira(90), vel(30), anda(16), ...gira(-90), anda(36), ...gira(-90), tan(20, 20), ate(ou(ve(E, 'preto'), ve(D, 'preto'))), vel(20), anda(6), ...gira(90)])]) },
  ];
};
const passosArd = () => {
  const linha = (a = []) => ws([setup([NOTA('motor esquerdo: pinos 5 e 6. direito: 9 e 10')]), loop([se(corA('A1', 'vermelho'), fimA()), ...a, se(preto('A0'), mot(-38, 70), [se(preto('A2'), mot(70, -38), mot(60, 60))])])]), uma = l => ws([setup(l), loop([])]);
  return [
    { ini: uma([NOTA('motor esquerdo: pinos 5 e 6. direito: 9 e 10')]), sol: uma([...mot(76, 76), esp(6400), ...mot(0, 0)]) },
    { ini: uma([...reto(76, 1000)]), sol: uma([...reto(76, 3050), ...gD(90), ...reto(76, 3500)]) },
    { ini: ws([setup([]), loop([se(corA('A1', 'vermelho'), fimA()), se(preto('A0'), [], [se(preto('A2'), [], mot(60, 60))])])]), sol: linha() },
    { ini: linha(), sol: linha([se(corA('A0', 'verde'), [...reto(76, 480), ...gE(90)]), se(corA('A2', 'verde'), [...reto(76, 480), ...gD(90)])]) },
    { ini: linha(), sol: linha([se(cp('LT', us(), 6), [...gD(90), ...reto(76, 820), ...gE(90), ...reto(76, 1850), ...gE(90), ...mot(50, 50), enq(preto('A1')), ...reto(50, 480), ...gD(90)])]) },
  ];
};
export const PASSOS = { spike: passosLego(portasDe('spike')), ev3: passosLego(portasDe('ev3')), ard: passosArd() };
JSON.stringify(PASSOS.ev3, (k, v) => { if (v?.type === 'k_ang') delete v.fields; return v; });
// o giroscópio do EV3 só mede um ângulo: o bloco dele não tem escolha de eixo
JSON.stringify(EXEMPLOS.ev3, (k, v) => { if (v?.type === 'k_ang') delete v.fields; return v; });
/** Troca as portas de um exemplo pelas do robô do aluno. `de`: robô para o qual o exemplo foi feito; `para`: robô do aluno. */
export function nasPortas(ws, de, para) {
  const T = {}, liga = (a, b) => { if (!a || !b || / com /.test(b) || (/ e /.test(a) && /^I2C/.test(b))) return; const x = String(a).split(' e '), y = String(b).split(' e '); x.forEach((p, i) => { if (y[i] != null) T[p] = y[i]; }); };
  liga(de.me?.[0], para.me?.[0]); liga(de.md?.[0], para.md?.[0]); liga(de.dist?.[0]?.p, para.dist?.[0]?.p); liga(de.bracos?.[0]?.p, para.bracos?.[0]?.p);
  const s = para.cor || [], lado = n => ({ esquerda: [...s].sort((a, b) => a.y - b.y)[0], direita: [...s].sort((a, b) => b.y - a.y)[0], centro: [...s].sort((a, b) => Math.abs(a.y) - Math.abs(b.y))[0] }[n]);
  for (const c of de.cor || []) liga(c.p, lado(c.n)?.p);
  const S = t => (para.sai || []).find(q => q.t === t), rgb = S('rgb'), bz = S('bz');
  if (!Object.entries(T).some(([a, b]) => a !== b) && !/"a_(rgb|tom|semtom)"/.test(JSON.stringify(ws))) return ws;
  // driver com pino de força e dois de sentido (TB6612): cada par de "definir pino" vira força mais sentido
  const M = {}; for (const [a, b] of [[de.me, para.me], [de.md, para.md]]) { const x = String(a?.[0] || '').split(' e '), y = /^(\w+) com (\w+) e (\w+)$/.exec(b?.[0] || ''); if (y && x.length === 2) { M[x[0]] = { m: y, s: 1 }; M[x[1]] = { m: y, s: -1 }; } }
  const val = b => b && (b.inputs?.V?.block || b.inputs?.V?.shadow), cte = v => !v ? 0 : v.type === 'math_number' ? +v.fields.NUM : null, niv = (P, V) => B('a_dig', { P, V: V ? 'ALTO' : 'BAIXO' }), vai = (m, s, v) => [niv(m[2], s > 0), niv(m[3], s < 0), B('a_pwm', { P: m[1] }, { V: v })];
  const feito = new Set(), trecho = l => [...new Set(l.map(b => M[b.fields.P].m))].flatMap(m => { const g = s => val(l.find(b => M[b.fields.P].m === m && M[b.fields.P].s === s)), f = g(1), t = g(-1), _ = [f, t].forEach(v => v && troca(v)), F = cte(f), R = cte(t); void _; if (F === 0 && R === 0) return f ? [B('a_pwm', { P: m[1] }, { V: 0 })] : []; return R === 0 ? vai(m, 1, f) : F === 0 ? vai(m, -1, t) : [se(cp('GT', copia(t), 0), vai(m, -1, t), vai(m, 1, f))]; });
  const some = b => (b.type === 'a_rgb' && !rgb) || (/^a_(sem)?tom$/.test(b.type) && !bz);
  const fila = b => { const l = []; for (let q = b; q; q = q.next?.block) { const { next, ...r } = q; void next; if (!some(r)) l.push(r); } const o = []; for (let i = 0; i < l.length;) { let k = i; const visto = new Set(); while (k < l.length && l[k].type === 'a_pwm' && M[l[k].fields.P] && !visto.has(l[k].fields.P)) visto.add(l[k++].fields.P); if (k > i) { for (const q of trecho(l.slice(i, k))) { feito.add(q); o.push(q); } i = k; } else o.push(l[i++]); } o.forEach(q => feito.has(q) || troca(q)); return seq(o); };
  const I = p => /^I2C/.test(p || ''), nota = t => { for (const [a, b] of [[de.me, para.me], [de.md, para.md]]) if (a?.[0] && b?.[0]) t = t.replace(a[0], '\u0001' + b[0].replace(/\w+/g, w => /\d/.test(w) ? '\u0002' + w : w)); return t.replace(/(\u0002?)\b(A?\d+)\b/g, (x, k, q) => k ? q : T[q] ?? q).replace(/\u0001/g, ''); };
  const troca = b => { if (!b || typeof b !== 'object') return; const f = b.fields;
    if (b.type === 'a_coment') f.T = nota(String(f.T)); else if (b.type === 'a_ultra') { const p = para.dist?.[0]?.p; if (I(p)) { b.type = 'a_laser'; b.fields = { P: p, U: 'cm' }; } else { f.T = T[f.T] ?? f.T; f.E = T[f.E] ?? f.E; } }
    else if (b.type === 'variables_set' && f.VAR.id === 'v_pulsos por cm' && para.enc?.[0]) b.inputs.VALUE = { shadow: { type: 'math_number', id: 'x' + n++, fields: { NUM: Math.round(para.enc[0].ppr / (Math.PI * para.roda / 10)) } } }; else if (b.type === 'a_rgb') [f.R, f.G, f.B] = rgb.p.map(p => p || '13'); else if (/^a_(sem)?tom$/.test(b.type)) f.P = bz.p[0];
    else if (b.type === 'a_comp' && f.OP === 'LT' && b.inputs.A?.block?.type === 'a_lana' && I(T[b.inputs.A.block.fields.P]) && val({ inputs: { V: b.inputs.B } })?.fields?.NUM === 75) { f.OP = 'GT'; b.inputs.A = { block: B('a_clara', { P: T[b.inputs.A.block.fields.P] }) }; b.inputs.B = { shadow: { type: 'math_number', id: 'x' + n++, fields: { NUM: 414 } } }; return; }
    else if (b.type === 'a_lana' && I(T[f.P])) { const p = T[f.P]; Object.assign(b, ar('MINUS', 1000, ar('MULTIPLY', B('a_clara', { P: p }), 2))); return; }
    else if (f) for (const k of ['P', 'A', 'B', 'T', 'E']) if (typeof f[k] === 'string' && T[f[k]]) f[k] = T[f[k]];
    for (const k in b.inputs || {}) { const q = b.inputs[k]; if (q.block) { const x = fila(q.block); if (x) q.block = x; else delete b.inputs[k]; } else if (q.shadow) troca(q.shadow); } };
  const o = copia(ws), topo = o.blocks?.blocks || []; o.blocks && (o.blocks.blocks = topo.map(b => { const { x, y, next, ...r } = b, i = next && fila(next.block); troca(r); if (r.type === 'a_inicio' && para.stby && !JSON.stringify(ws).includes('"STBY"')) { const st = niv(para.stby, 1); r.inputs ||= {}; r.inputs.DO = { block: r.inputs.DO?.block ? { ...st, next: { block: r.inputs.DO.block } } : st }; } return { ...r, x, y, ...(i ? { next: { block: i } } : {}) }; })); return o;
}
