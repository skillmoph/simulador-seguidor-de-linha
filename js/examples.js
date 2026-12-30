let n = 0;
export const B = (type, fields, inputs = {}, extra) => ({ type, id: 'e' + n++, ...(fields ? { fields } : {}), ...(extra ? { extraState: extra } : {}), inputs: Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, Array.isArray(v) ? { block: chain(v) } : typeof v === 'number' ? { shadow: { type: 'math_number', id: 'e' + n++, fields: { NUM: v } } } : { block: v }])) });
const chain = l => l.reduceRight((nx, b) => ({ ...b, ...(nx ? { next: { block: nx } } : {}) }), null);
const ws = (body, vars = [], defs = []) => ({ blocks: { languageVersion: 0, blocks: [{ ...B('r_inicio', null, { DO: body }), x: 30, y: 30 }, ...defs.map((d, i) => ({ ...d, x: 560, y: 30 + i * 330 }))] }, variables: vars.map(v => ({ name: v, id: 'v_' + v })) });
const ve = (S, C) => B('r_ve', { S, C }), luz = S => B('r_luz', { S }), mot = (E, D) => B('r_motores', null, { E, D }), andar = (CM, V = 30) => B('r_andar', null, { CM, V }), girar = (DIR, G) => B('r_girar', { DIR }, { G }), par = () => B('r_parar'), fim = () => B('r_fim');
const e = (A, B_) => B('logic_operation', { OP: 'AND' }, { A, B: B_ }), nao = BOOL => B('logic_negate', null, { BOOL }), op = (OP, A, B_) => B('math_arithmetic', { OP }, { A, B: B_ }), get = v => B('variables_get', { VAR: { id: 'v_' + v } }), set = (v, VALUE) => B('variables_set', { VAR: { id: 'v_' + v } }, { VALUE }), cmp = (OP, A, B_) => B('logic_compare', { OP }, { A, B: B_ });
const se = (pares, ELSE) => { const i = {}; pares.forEach(([c, d], k) => { i['IF' + k] = c; i['DO' + k] = d; }); if (ELSE) i.ELSE = ELSE; return B('controls_if', null, i, { ...(pares.length > 1 ? { elseIfCount: pares.length - 1 } : {}), ...(ELSE ? { hasElse: true } : {}) }); };
const sempre = DO => B('r_sempre', null, { DO }), def = (NAME, STACK) => B('procedures_defnoreturn', { NAME }, { STACK }), call = name => B('procedures_callnoreturn', null, {}, { name }), ate = C => B('r_espera_ate', null, { C });
const segue = () => [set('erro', op('MINUS', luz('c1'), luz('c3'))), mot(op('ADD', 20, op('MULTIPLY', get('erro'), .6)), op('MINUS', 20, op('MULTIPLY', get('erro'), .6)))];
export const EXAMPLES = [
  { id: 'vazio', n: 'Começar do zero', ws: ws([]) },
  { id: 'tres', n: '1. Seguir a linha com “se”', ws: ws([sempre([se([[ve('c2', 'vermelho'), [par(), fim()]], [ve('c1', 'preto'), [mot(-15, 30)]], [ve('c3', 'preto'), [mot(30, -15)]]], [mot(25, 25)])])]) },
  { id: 'prop', n: '2. Seguir a linha proporcional', ws: ws([sempre([se([[ve('c2', 'vermelho'), [par(), fim()]]]), ...segue()])], ['erro']) },
  { id: 'completo', n: '3. Verdes, gaps e obstáculo', ws: ws([sempre([se([[ve('c2', 'vermelho'), [par(), fim()]], [cmp('LT', B('r_dist', { S: 'd1' }), 5), [call('desviar')]], [e(ve('c1', 'preto'), ve('c3', 'preto')), [call('cruzar')]], [B('logic_operation', { OP: 'OR' }, { A: ve('c1', 'verde'), B: ve('c3', 'verde') }), [call('ler verde')]]], segue())])], ['erro'], [
    def('ler verde', [par(), andar(1, 15), se([[e(ve('c1', 'verde'), ve('c3', 'verde')), [girar('D', 180)]], [ve('c1', 'verde'), [andar(9, 30), girar('E', 90)]], [ve('c3', 'verde'), [andar(9, 30), girar('D', 90)]]])]),
    def('cruzar', [andar(5, 25), se([[nao(ve('c2', 'preto')), [andar(-5, 25), se([[cmp('GT', get('erro'), 0), [girar('D', 45)]]], [girar('E', 45)])]]])]),
    def('desviar', [par(), girar('D', 90), andar(15), girar('E', 90), andar(34), girar('E', 90), mot(20, 20), ate(ve('c2', 'preto')), andar(6, 20), girar('D', 90)])]) },
];
const C = (t, r = 0, o = {}) => ({ t, r, m: 0, ...o }), T = (cols, rows, cells) => ({ v: 1, cols, rows, cells, room: null, custom: {} });
// Uma volta com quatro ladrilhos para treinar e uma faixa livre em volta, para a linha não ficar perto da beirada.
const folga = t => ({ ...t, rows: t.rows + 2, cells: Object.fromEntries(Object.entries(t.cells).map(([k, c]) => { const [x, y] = k.split(','); return [x + ',' + (+y + 1), c]; })) });
const loopT = (a, b, c, d) => folga(T(6, 3, { '0,0': C('inicio', 1), '1,0': a, '2,0': C('reta', 1), '3,0': b, '4,0': C('reta', 1), '5,0': C('seca', 1), '5,1': C('reta', 0, { c: 1 }), '5,2': C('seca', 2), '4,2': c, '3,2': C('reta', 1), '2,2': d, '1,2': C('reta', 1), '0,2': C('chegada', 3) }));
const SALA = n => ({ ...T(7, 3, { '0,1': C('inicio', 1), '1,1': C('reta', 1, { c: 1 }), '5,1': C('reta', 1), '6,1': C('chegada', 1) }), room: { x: 2, y: 0, w: 3, h: 3, k: 0, ...(n ? { n } : {}) } });
export const TRAIN = [
  { id: 't1', n: 'Treino 1: curvas suaves', t: folga(T(5, 3, { '0,0': C('inicio', 1), '1,0': C('reta', 1), '2,0': C('reta', 1), '3,0': C('reta', 1), '4,0': C('suave', 1), '4,1': C('reta', 0, { c: 1 }), '4,2': C('suave', 2), '3,2': C('reta', 1), '2,2': C('esse', 1), '1,2': C('reta', 1), '0,2': C('chegada', 3) })) },
  { id: 't2', n: 'Treino 2: curvas fechadas', t: loopT(C('desvio', 1), C('zig2', 1), C('degraus', 1), C('ameia', 1)) },
  { id: 't3', n: 'Treino 3: gaps', t: loopT(C('gap5', 1), C('gap10', 1), C('gapd', 1), C('gapt', 1)) },
  { id: 't4', n: 'Treino 4: verdes', t: T(6, 4, { '0,0': C('inicio', 1), '1,0': C('x', 1), '2,0': C('reta', 1), '3,0': C('xd', 1), '3,1': C('reta', 0, { c: 1 }), '3,2': C('te', 2), '4,2': C('xa', 1), '5,2': C('x2', 1), '4,3': C('suave', 2), '3,3': C('reta', 1, { c: 1 }), '2,3': C('reta', 1), '1,3': C('chegada', 3) }) },
  { id: 't5', n: 'Treino 5: obstáculo', t: loopT(C('reta', 1), C('reta', 1, { e: 'obst' }), C('reta', 1), C('reta', 1, { e: 'lomb' })) },
  { id: 't6', n: 'Treino 6: sala de resgate', t: SALA() },
  { id: 't7', n: 'Treino 7: sala do nível 2', t: SALA(2) },
];
