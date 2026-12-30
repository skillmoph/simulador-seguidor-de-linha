import { no2, visao } from './oficina/dois.js';
import { semPartes } from './oficina/partes.js';
import { Rodada } from './rodada.js';
import { STAGES } from './score.js';
import { cut } from './draw.js';
import { tileOf, MID, redutores } from './tiles.js';
import { key, inRoom, roomDoors, plen, lerK } from './engine.js';
import { Relevo } from './relevo.js';
import { dados, carga, passo, empurra, G } from './oficina/fisica.js';
import { mapa, trecho } from './traco.js';
import { RunnerK } from './oficina/roda.js';
import { ePybricks, RunnerT } from './codigo/robo.js';
import { Sala, Corpo } from './resgate.js';
import { Olho } from './codigo/olho.js';
export const BOT = { base: 130, roda: 56, corpo: 130, cor: [{ id: 'c1', n: 'esquerda', x: 70, y: -25 }, { id: 'c2', n: 'centro', x: 70, y: 0 }, { id: 'c3', n: 'direita', x: 70, y: 25 }], dist: [{ id: 'd1', n: 'frente', a: 0 }] };
export const COLORS = { branco: 'branco', preto: 'preto', verde: 'verde', vermelho: 'vermelho', prata: 'prata' };
const LUZ = { branco: 90, preto: 8, verde: 32, vermelho: 48, prata: 125, vazio: 55 }; // a fita prata é um espelho: passa do que o sensor consegue medir
export const vmax = b => Math.PI * b.roda * (b.rpm || 180) / 60; // mm por segundo com 100% de potência
export const front = b => b.fr ?? b.corpo * .55, meia = b => b.lg ?? b.base / 2 + 9; // da linha das rodas até a frente e até o lado

// ---------- chão ----------
const shapes = t => {
  const s = [], r = [], L = p => ({ p });
  if (t.arms) { for (const a of t.arms) s.push(L([MID[a], [150, 150]])); r.push([140, 140, 160, 160, 'preto']); }
  else if (t.end != null) { s.push(L([MID[t.end], [150, 150]])); r.push(t.id === 'chegada' ? [0, 137.5, 300, 162.5, 'vermelho'] : [75, 138, 225, 162, 'preto']); }
  else if (t.lin) { t.lin.forEach((q, i) => { let a = 0; const n = plen(q.p); for (const [, b, d] of [...t.gaps.filter(e => e[0] === i).sort((e, f) => e[1] - f[1]), [i, n, n]]) { const c = trecho(q.p, a, b); if (c.length > 1) s.push(L(c)); a = Math.max(a, d); } }); for (const o of mapa(t).nos) if (o.lado == null && o.r.length > 1 && !o.vazio) r.push([o.x - 8, o.y - 8, o.x + 8, o.y + 8, 'preto']); }
  else { (t.extra || []).forEach(p => s.push(L(p))); t.routes.forEach((q, i) => { let a = 0; const len = plen(q.pts); for (const [g, h] of [...(q.gaps || []), [len, len]]) { const c = cut(q.pts, a, g); if (c.length > 1) s.push({ p: c, lv: t.bridge ? i : null }); a = h; } }); }
  const g = [...(t.q || []).map(q => [[175, 125], [175, 175], [125, 175], [125, 125]][q]), ...(t.marks || []).filter(m => !m[2])].map(([x, y]) => [x - 13, y - 13, x + 13, y + 13, 'verde']);
  return { s, r: [...g, ...r], v: (t.marks || []).filter(m => m[2]).map(([x, y, a]) => [x, y, Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]) };
};
const onLine = (p, x, y) => {
  for (let i = 1; i < p.length; i++) {
    const [a, b] = [p[i - 1], p[i]], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; if (!l) continue;
    let t = ((x - a[0]) * dx + (y - a[1]) * dy) / l; if ((t < 0 && i === 1) || (t > 1 && i === p.length - 1)) continue; t = Math.max(0, Math.min(1, t));
    if ((a[0] + dx * t - x) ** 2 + (a[1] + dy * t - y) ** 2 <= 100) return true;
  } return false;
};
// Trechos pretos em cima de cada redutor do ladrilho: a linha passa por cima dele. Devolve [redutor, início, fim] em mm ao longo dele.
export function riscos(track, c) {
  const s = shapes(tileOf(track, c.t)), o = []; redutores(track, c).forEach(([x, y, g, L], i) => { const r = g * Math.PI / 180, co = Math.cos(r), si = Math.sin(r); let a = null; for (let u = -L / 2; u <= L / 2; u++) { const p = s.s.some(q => onLine(q.p, x + co * u, y + si * u)); if (p && a == null) a = u; if (!p && a != null) { o.push([i, a, u]); a = null; } } if (a != null) o.push([i, a, L / 2]); }); return o;
}
export class Floor {
  constructor(track) { this.t = track; this.c = {}; this.doors = roomDoors(track); }
  // `z`: nível; `s`: superfície do relevo, quando já se sabe qual é.
  at(x, y, th = 0, inDoor, z = 0, s) {
    const X = Math.floor(x / 300), Y = Math.floor(y / 300), t = this.t;
    if (!z && inRoom(t, X, Y)) { for (const d of this.doors) if (d.x === X && d.y === Y) { const lx = x - X * 300, ly = y - Y * 300, e = [ly, 300 - lx, 300 - ly, lx][d.s]; if (e < 26) return inDoor && (inDoor.x !== d.x || inDoor.y !== d.y || inDoor.s !== d.s) ? 'preto' : 'prata'; } return this.sala?.cor(x, y) || 'branco'; }
    const c = s?.c || t.cells[key(X, Y, z)]; if (!c) return z ? 'vazio' : 'branco';
    const sh = this.c[c.t] ||= shapes(tileOf(t, c.t)); let lx = x - X * 300, ly = y - Y * 300; for (let i = 0; i < (4 - c.r) % 4; i++) [lx, ly] = [300 - ly, lx]; if (c.m) lx = 300 - lx;
    for (const [a, b, c_, n] of sh.v) { const u = lx - a, w = ly - b; if (Math.abs(u * c_ + w * n) <= 13 && Math.abs(w * c_ - u * n) <= 13) return 'verde'; }
    for (const [a, b, d, e, k] of sh.r) if (lx >= a && lx <= d && ly >= b && ly <= e) return k;
    const h = th - c.r * Math.PI / 2, lv = Math.abs(Math.cos(h)) > Math.abs(Math.sin(h)) ? 0 : 1;
    for (const s of sh.s) if ((s.lv == null || s.lv === lv) && onLine(s.p, lx, ly)) return 'preto';
    return 'branco';
  }
}
// ---------- programa (JSON do Blockly) ----------
const inp = (b, n) => b.inputs?.[n]?.block || b.inputs?.[n]?.shadow, num = v => { v = +v; return Number.isFinite(v) ? v : 0; };
export class Runner {
  constructor(ws, api) {
    this.api = api; this.vars = {}; this.fn = {}; this.cur = null; this.done = false; this.depth = 0; this.wait = null;
    const top = ws?.blocks?.blocks || []; for (const b of top) if (b.type === 'procedures_defnoreturn') this.fn[b.fields.NAME] = b;
    const st = top.find(b => b.type === 'r_inicio'); this.gen = st ? this.body(inp(st, 'DO')) : null; if (!st) this.done = true;
  }
  step() { // executa um bloco; devolve true se ficou esperando
    if (this.done) return true; if (this.wait) { if (!this.wait()) return true; this.wait = null; }
    const r = this.gen.next(); if (r.done) { this.done = true; this.cur = null; this.api.motors(0, 0); this.api.ended(); return true; }
    if (typeof r.value === 'function') { this.wait = r.value; return true; } return false;
  }
  ev(b) {
    if (!b) return 0; const f = b.fields || {}, v = n => this.ev(inp(b, n)), A = this.api;
    switch (b.type) {
      case 'math_number': return num(f.NUM);
      case 'math_arithmetic': { const x = num(v('A')), y = num(v('B')); return num({ ADD: x + y, MINUS: x - y, MULTIPLY: x * y, DIVIDE: y ? x / y : 0, POWER: x ** y }[f.OP]); }
      case 'r_abs': return Math.abs(num(v('NUM')));
      case 'math_constrain': return Math.min(Math.max(num(v('VALUE')), num(v('LOW'))), num(v('HIGH')));
      case 'logic_boolean': return f.BOOL === 'TRUE';
      case 'logic_negate': return !v('BOOL');
      case 'logic_operation': return f.OP === 'AND' ? !!v('A') && !!v('B') : !!v('A') || !!v('B');
      case 'logic_compare': { const x = num(v('A')), y = num(v('B')); return { EQ: x === y, NEQ: x !== y, LT: x < y, LTE: x <= y, GT: x > y, GTE: x >= y }[f.OP]; }
      case 'variables_get': return this.vars[f.VAR.id] ?? 0;
      case 'r_luz': return A.light(f.S); case 'r_ve': return A.color(f.S) === f.C;
      case 'r_dist': return A.dist(f.S); case 'r_ang': return A.angle(); case 'r_tempo': return A.time();
    } return 0;
  }
  *body(b) { for (; b; b = b.next?.block) { if (b.disabledReasons?.length) continue; const r = yield* this.st(b); if (r) return r; } }
  *st(b) {
    this.cur = b.id; const f = b.fields || {}, v = n => this.ev(inp(b, n)), A = this.api; yield 0;
    switch (b.type) {
      case 'r_motores': A.motors(num(v('E')), num(v('D'))); break;
      case 'r_parar': A.motors(0, 0); break;
      case 'r_andar': { const d = num(v('CM')) * 10, p = Math.abs(num(v('V'))) * Math.sign(d || 1), o = A.odo(); if (!d || !p) break; A.motors(p, p); yield () => Math.abs(A.odo() - o) >= Math.abs(d); A.motors(0, 0); break; }
      case 'r_girar': { const g = num(v('G')) * (f.DIR === 'E' ? -1 : 1), o = A.angle(); yield () => { const r = o + g - A.angle(); if (Math.abs(r) < 1.2) { A.motors(0, 0); return true; } const p = Math.sign(r) * Math.max(6, Math.min(40, Math.abs(r) * 1.1)); A.motors(p, -p); return false; }; break; }
      case 'r_espera': { const t = A.time() + num(v('S')); yield () => A.time() >= t; break; }
      case 'r_espera_ate': yield () => !!v('C'); break;
      case 'r_zerar': A.zero(); break;
      case 'r_mostra': { const x = v('V'); A.show(typeof x === 'boolean' ? (x ? 'sim' : 'não') : String(Math.round(x * 100) / 100).replace('.', ',')); break; }
      case 'r_fim': return 'fim';
      case 'variables_set': this.vars[f.VAR.id] = v('VALUE'); break;
      case 'math_change': this.vars[f.VAR.id] = num(this.vars[f.VAR.id]) + num(v('DELTA')); break;
      case 'controls_if': for (let i = 0; ; i++) { if (!b.inputs?.['IF' + i] && !b.inputs?.['DO' + i]) { return yield* this.body(inp(b, 'ELSE')); } if (v('IF' + i)) return yield* this.body(inp(b, 'DO' + i)); }
      case 'r_sempre': case 'controls_repeat_ext': case 'controls_whileUntil': {
        const n = b.type === 'controls_repeat_ext' ? num(v('TIMES')) : Infinity;
        for (let i = 0; i < n; i++) { if (b.type === 'controls_whileUntil' && !!v('BOOL') === (f.MODE === 'UNTIL')) break; const r = yield* this.body(inp(b, 'DO')); if (r === 'break') break; if (r && r !== 'continue') return r; this.cur = b.id; yield 0; } break; }
      case 'controls_flow_statements': return f.FLOW === 'BREAK' ? 'break' : 'continue';
      case 'procedures_callnoreturn': { const d = this.fn[b.extraState?.name]; if (!d) break; if (this.depth > 40) { A.show('Função chamando a si mesma demais'); return 'fim'; } (d.extraState?.params || []).forEach((p, i) => { this.vars[p.id] = v('ARG' + i); }); this.depth++; const r = yield* this.body(inp(d, 'STACK')); this.depth--; if (r === 'fim') return r; break; }
    }
  }
}
// ---------- texto em Python ----------
export function toPython(ws, bot) {
  const V = Object.fromEntries((ws.variables || []).map(v => [v.id, v.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\W+/g, '_').replace(/^(\d)/, '_$1') || 'v'])), id = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\W+/g, '_') || 'f', nm = (l, s) => JSON.stringify(l.find(q => q.id === s)?.n || s);
  const e = (b, d = '0') => { if (!b) return d; const f = b.fields || {}, i = (n, q) => e(inp(b, n), q); switch (b.type) {
    case 'math_number': return String(f.NUM); case 'math_arithmetic': return `(${i('A')} ${{ ADD: '+', MINUS: '-', MULTIPLY: '*', DIVIDE: '/', POWER: '**' }[f.OP]} ${i('B')})`;
    case 'r_abs': return `abs(${i('NUM')})`; case 'math_constrain': return `min(max(${i('VALUE')}, ${i('LOW')}), ${i('HIGH')})`;
    case 'logic_boolean': return f.BOOL === 'TRUE' ? 'True' : 'False'; case 'logic_negate': return `not ${i('BOOL', 'False')}`; case 'logic_operation': return `(${i('A', 'False')} ${f.OP === 'AND' ? 'and' : 'or'} ${i('B', 'False')})`;
    case 'logic_compare': return `${i('A')} ${{ EQ: '==', NEQ: '!=', LT: '<', LTE: '<=', GT: '>', GTE: '>=' }[f.OP]} ${i('B')}`; case 'variables_get': return V[f.VAR.id] || 'v';
    case 'r_luz': return `robo.luz(${nm(bot.cor, f.S)})`; case 'r_ve': return `robo.cor(${nm(bot.cor, f.S)}) == "${f.C}"`; case 'r_dist': return `robo.distancia(${nm(bot.dist, f.S)})`; case 'r_ang': return 'robo.angulo()'; case 'r_tempo': return 'robo.tempo()'; } return d; };
  const out = [], body = (b, t) => { if (!b) return out.push(t + 'pass'); for (; b; b = b.next?.block) s(b, t); };
  const s = (b, t) => { const f = b.fields || {}, i = (n, q) => e(inp(b, n), q), T = t + '    '; switch (b.type) {
    case 'r_motores': return out.push(`${t}robo.motores(${i('E')}, ${i('D')})`); case 'r_parar': return out.push(t + 'robo.parar()'); case 'r_andar': return out.push(`${t}robo.andar(cm=${i('CM')}, potencia=${i('V')})`);
    case 'r_girar': return out.push(`${t}robo.girar(${f.DIR === 'E' ? '-' : ''}${i('G')})`); case 'r_espera': return out.push(`${t}robo.esperar(${i('S')})`); case 'r_espera_ate': return out.push(`${t}while not (${i('C', 'True')}):`, T + 'pass');
    case 'r_zerar': return out.push(t + 'robo.zerar_angulo()'); case 'r_mostra': return out.push(`${t}print(${i('V')})`); case 'r_fim': return out.push(t + 'robo.encerrar()'); case 'variables_set': return out.push(`${t}${V[f.VAR.id]} = ${i('VALUE')}`); case 'math_change': return out.push(`${t}${V[f.VAR.id]} += ${i('DELTA')}`);
    case 'r_sempre': out.push(t + 'while True:'); return body(inp(b, 'DO'), T); case 'controls_repeat_ext': out.push(`${t}for _ in range(${i('TIMES')}):`); return body(inp(b, 'DO'), T); case 'controls_whileUntil': out.push(`${t}while ${f.MODE === 'UNTIL' ? `not (${i('BOOL', 'False')})` : i('BOOL', 'False')}:`); return body(inp(b, 'DO'), T);
    case 'controls_flow_statements': return out.push(t + (f.FLOW === 'BREAK' ? 'break' : 'continue')); case 'procedures_callnoreturn': return out.push(`${t}${id(b.extraState.name)}(${(b.extraState.params || []).map((_, k) => i('ARG' + k)).join(', ')})`);
    case 'controls_if': { let k = 0; for (; b.inputs?.['IF' + k] || b.inputs?.['DO' + k]; k++) { out.push(`${t}${k ? 'elif' : 'if'} ${i('IF' + k, 'False')}:`); body(inp(b, 'DO' + k), T); } if (inp(b, 'ELSE')) { out.push(t + 'else:'); body(inp(b, 'ELSE'), T); } } } };
  const top = ws.blocks?.blocks || []; for (const b of top) if (b.type === 'procedures_defnoreturn') { out.push(`def ${id(b.fields.NAME)}(${(b.extraState?.params || []).map(p => V[p.id] || p.name).join(', ')}):`); body(inp(b, 'STACK'), '    '); out.push(''); }
  const st = top.find(b => b.type === 'r_inicio'); if (st) for (let b = inp(st, 'DO'); b; b = b.next?.block) s(b, ''); return out.join('\n');
}
// ---------- robô programado na pista ----------
const segDist = (pts, ox, oy, x, y) => { let m = 1e9; for (let i = 1; i < pts.length; i++) { const ax = pts[i - 1][0] + ox, ay = pts[i - 1][1] + oy, dx = pts[i][0] + ox - ax, dy = pts[i][1] + oy - ay, l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)); m = Math.min(m, Math.hypot(ax + dx * t - x, ay + dy * t - y)); } return m; };
export class BotSim extends Rodada {
  // `real`: número que sorteia pequenas diferenças de largada, motores e giroscópio, como numa arena de verdade. Sem ele, tudo é perfeito.
  // `op.sala`: false pula a sala de resgate. Sem escolher, só entra nela o robô que tem garra.
  constructor(track, tr, etapa, bot, ws, real = 0, op = {}) {
    super(track, tr, etapa); let a = real >>> 0; this.varia = q => { if (!real) return 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (((t ^ t >>> 14) >>> 0) / 4294967296 - .5) * 2 * q; };
    const dm = bot.kit === 'spike' || bot.kit === 'ev3' ? .008 : .03; this.real = real; this.gl = 1 + this.varia(dm); this.gr = 1 + this.varia(dm); // os motores LEGO corrigem a própria velocidade; os do Arduino, não
    this.gg = 1 + this.varia(.015); this.lz = 1 + this.varia(.07); // a luz do lugar muda a leitura
     this.bot = bot; this.ws = ws; if (track.room && bot.pecas && !bot.falta && (op.sala ?? !!bot.bracos?.length)) { this.sala = new Sala(track, real ? () => (this.varia(1) + 1) / 2 : null, op.nivel ?? track.room.n); track = this.track = this.sala.track; this.victims = this.sala.v; this.corpo = new Corpo(bot); } this.floor = new Floor(track); this.floor.sala = this.sala; this.seed = 7; this.shown = [];
    this.boxes = Object.entries(track.cells).filter(([, c]) => c.e === 'obst').map(([k, c]) => { const { x, y, z } = lerK(k); const odd = c.r % 2; return { z, x: x * 300 + 150, y: y * 300 + 150, hx: odd ? 39 : 42, hy: odd ? 42 : 39 }; });
    this.rel = new Relevo(track, tr); this.goTo(0);
  }
  where(i) { return [i]; }
  // Chão sob o robô: em que casa e nível ele está, e como fica apoiado.
  pisa(s) { this.sf = this.rel.s[key(s.x, s.y, s.z)]; this.pose = this.rel.pose(this.sf, this.x, this.y, this.th, this.bot); }
  sub(p) { const s = this.sf; if (!s.k || s.calma) { const q = this.rel.casa(p[0], p[1], s.z); return q || (s.z ? null : { z: 0 }); } const q = this.rel.sob(s, p[0], p[1]); if (!q) return null; if (!q.k) return q; const c = Math.cos(this.th), n = Math.sin(this.th), dx = p[0] - this.x, dy = p[1] - this.y, o = this.pose; return o.h + (c * dx + n * dy) * o.nariz + (c * dy - n * dx) * o.lado - this.rel.toca(q, p[0], p[1]) > 22 ? null : q; }
  goTo(i) {
    const s = this.steps[i], p = s.pts, a = p[0], b = p.find(q => Math.hypot(q[0] - a[0], q[1] - a[1]) > 1); this.x = a[0] + s.x * 300; this.y = a[1] + s.y * 300; this.th = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (this.real) { const d = this.varia(8), t = this.th; this.x -= Math.sin(t) * d; this.y += Math.cos(t) * d; this.th += this.varia(.05); }
    this.i = i; this.vl = this.vr = this.rl = this.rr = this.pl = this.pr = this.pl2 = this.pr2 = this.wz = 0; this.r2 = [0, 0]; this.oe2 = this.odi2 = 0; this.pat = this.fra = 0; this.dito = ''; this.erro = null; this.od = this.oe = this.odi = 0; this.off = this.th; this.inStep = 0; this.anc = [this.x, this.y, this.th]; this.still = 0; this.mode = 'bot'; this.hit = false; this.brac = (this.bot.bracos || []).map(() => ({ g: 0, v: 0, alvo: null, preso: 0 })); this.gs = this.brac.map(() => 0);
    this.rel.volta(i); this.pisa(s);
    const S = this, K = this.bot.kit, cria = (ws, api, bot) => new (K ? typeof ws?.texto === 'string' ? RunnerT : RunnerK : Runner)(semPartes(ws, bot), api, bot), D = this.bot.dois ? this.ws?.dois || [this.ws, null] : null, api = { motors: (l, r) => { S.pl = Math.max(-100, Math.min(100, l)); S.pr = Math.max(-100, Math.min(100, r)); }, light: s => S.light(s), color: s => S.color(s), dist: s => S.dist(s), angle: () => (S.th - S.off) * 180 / Math.PI * S.gg, zero: () => { S.off = S.th; }, odo: () => S.od, time: () => S.time, show: t => { S.shown.unshift(t); S.shown.length = Math.min(60, S.shown.length); S.nshow = (S.nshow || 0) + 1; }, ended: () => { S.brac.forEach(b => { b.v = 0; }); S.say('O programa terminou'); }, aviso: t => { if (!S.avisou?.has(t)) { (S.avisou ||= new Set()).add(t); S.say(t, 'bad'); } }, toque: (a, q) => q?.ve ? S.dist(q.id) * 10 <= q.ve : S.hit && S.lado === a, som: (n, s) => S.som?.(n, s), limpa: () => { S.shown.length = 0; }, erro: e => { S.erro = e; S.say(`O programa parou na linha ${e.linha}: ${e.tipo}`, 'bad'); }, giro: () => S.wz * 180 / Math.PI, eixo: l => (l === 'E' ? S.oe : S.odi) * 360 / (Math.PI * S.bot.roda * (S.bot.red || 1)), inclina: () => [Math.atan(S.pose?.nariz || 0) * 180 / Math.PI, Math.atan(S.pose?.lado || 0) * 180 / Math.PI],
      porta: (p, v) => { v = Math.max(-100, Math.min(100, v)); const b = S.bot; if (p === b.me[0]) S.pl = v * b.me[1]; else if (p === b.md[0]) S.pr = v * b.md[1]; else if (b.me2 && p === b.me2[0]) S.pl2 = v * b.me2[1]; else if (b.me2 && p === b.md2[0]) S.pr2 = v * b.md2[1]; else { const k = b.bracos?.findIndex(q => q.p === p && !q.sv) ?? -1; if (k < 0) return false; S.brac[k].v = v; } return true; }, servo: (p, g) => { const k = S.bot.bracos?.findIndex(q => (q.sv || q.sc) && q.p === String(p)) ?? -1; if (k < 0) return false; if (S.bot.bracos[k].sc) { S.brac[k].v = Math.max(-100, Math.min(100, (g - 90) / .9)); return true; } S.brac[k].alvo = Math.max(0, Math.min(180, g)) - 90; return true; }, preso: p => { const k = S.bot.bracos?.findIndex(q => q.p === p) ?? -1; return k >= 0 && S.brac[k].preso > .3; }, graus: p => { const k = S.bot.bracos?.findIndex(q => q.p === p && !q.sv) ?? -1; if (k >= 0) return S.brac[k].g; const b = S.bot, q = 360 / (Math.PI * b.roda * (b.red || 1)); if (b.me2) { const q2 = 360 / (Math.PI * b.par2.roda * b.par2.red); if (p === b.me2[0]) return S.oe2 * q2 * b.me2[1]; if (p === b.md2[0]) return S.odi2 * q2 * b.md2[1]; } return p === b.me[0] ? S.oe * q * b.me[1] : p === b.md[0] ? S.odi * q * b.md[1] : null; } }; this.run2 = null; if (!D) { this.run = cria(this.ws?.dois ? this.ws.dois[0] : this.ws, { ...api, manda: () => api.aviso('Este robô só tem um bloco: não há para quem mandar a mensagem'), recebe: () => 0, conta: () => 0 }, this.bot); return; }
    // Arduino e Raspberry: um cabo USB no meio. Cada byte leva o tempo da velocidade combinada, e o Arduino só guarda 64.
    if (this.bot.pi) {
      const P = [{ fila: [], baud: null, livre: 0, vai: [] }, { fila: [], baud: null, livre: 0, vai: [] }], LEGO = K !== 'ard', NM = [LEGO ? 'Hub' : 'Arduino', 'Raspberry'], cx = {}; let resto = ''; this.msgs = []; this.shown2 = []; this.nshow2 = 0; this.janelas = new Map(); this.njan = 0;
      this.radio = () => { for (const h of [0, 1]) { const v = P[h].vai, q = P[1 - h]; while (v.length && v[0].t <= S.time) { const m = v.shift(); if (q.baud == null) continue; if (!LEGO && q.baud !== m.baud) { api.aviso(`As velocidades da serial são diferentes: ${m.baud} no ${NM[h]} e ${q.baud} no ${NM[1 - h]}`); m.b = (m.b * 37 + 11) & 255 | 128; } if (q.fila.length >= (h && !LEGO ? 64 : 4096)) { if (h && !LEGO) api.aviso('O Arduino guarda só 64 bytes que ainda não leu. O que passou disso se perdeu'); continue; } q.fila.push(m.b); } } if (frases) while (P[0].fila.length) { const c = P[0].fila.shift(); if (c !== 10) { resto = (resto + String.fromCharCode(c)).slice(-80); continue; } const m = /^\s*(\S.*?)\s+(-?\d+(?:\.\d+)?)\s*$/.exec(resto); resto = ''; if (m) cx[m[1]] = { v: +m[2], n: (cx[m[1]]?.n || 0) + 1 }; } };
      // No SPIKE com blocos (ou com o Python do aplicativo), cada linha que chega pelo cabo é uma mensagem: nome, espaço e número. Com Pybricks, o programa lê a porta sozinho.
      const frases = LEGO && !ePybricks(D[0]?.texto); if (LEGO) P[0].baud = 'usb';
      const serie = h => ({ fila: P[h].fila, abre: b => { P[h].baud = b; }, manda: l => { l = [...l]; if (!l.length || P[h].baud == null) return; let t = Math.max(S.time + .002, P[h].livre); if (P[h].vai.length > 4000) return; for (const b of l) P[h].vai.push({ b, baud: P[h].baud, t: t += LEGO ? 2e-5 : 10 / P[h].baud }); P[h].livre = t; const s = String.fromCharCode(...l.slice(0, 40)); S.msgs.unshift(`${NM[h]}: ${/^[\x20-\x7e\r\n]+$/.test(s) && s.trim() ? s.trim() : l.slice(0, 8).join(' ')}`); S.msgs.length = Math.min(4, S.msgs.length); } });
      P[0].fala = t => serie(0).manda([...t].map(c => c.charCodeAt(0) & 255)); this.run = cria(D[0], { ...api, serie: serie(0), manda: (n, v) => { if (frases) P[0].fala(`${n} ${v}\n`); }, recebe: n => cx[n]?.v ?? 0, conta: n => cx[n]?.n || 0, ended: () => { S.brac.forEach(b => { b.v = 0; }); S.say(LEGO ? 'O programa do hub terminou' : 'O programa do Arduino terminou'); } }, visao(this.bot, 0));
      this.run2 = new RunnerT({ texto: D[1]?.texto ?? '' }, { ...api, serie: serie(1), motors: () => { }, porta: () => false, camera: (w, h, n = 0) => ((S.olhosPi ||= [])[n] ||= new Olho(S, n, S.olhosPi.find(Boolean)?.ch)).foto(w, h), janela: (n, i) => { S.janelas.delete(n); S.janelas.set(n, i); if (S.janelas.size > 4) S.janelas.delete(S.janelas.keys().next().value); S.njan++; }, aviso: t => api.aviso(`Raspberry: ${t[0].toLowerCase()}${t.slice(1)}`), show: t => { S.shown2.unshift(t); S.shown2.length = Math.min(60, S.shown2.length); S.nshow2++; }, limpa: () => { S.shown2.length = 0; }, erro: e => { S.erro = { ...e, bloco: 2 }; S.say(`O programa do Raspberry parou na linha ${e.linha}: ${e.tipo}`, 'bad'); }, ended: () => { if (D[1]?.texto?.trim()) S.say('O programa do Raspberry terminou'); } }, visao(this.bot, 1)); return;
    }
    // Dois blocos: cada um roda o próprio programa e só alcança as portas dele. As mensagens vão por Bluetooth e demoram um pouco para chegar.
    const ar = [], cx = [{}, {}], livre = [0, 0], solta = h => S.brac.forEach((b, i) => { if (no2(S.bot.bracos[i].p) === !!h) b.v = 0; }); this.msgs = []; this.shown2 = []; this.nshow2 = 0;
    this.radio = () => { while (ar.length && ar[0].t <= S.time) { const m = ar.shift(), c = cx[m.para][m.nome] ||= { v: 0, n: 0 }; c.v = m.v; c.n++; } };
    const fala = h => ({ manda: (nome, v) => { const t = Math.max(S.time, livre[h]); if (t - S.time > 1) return api.aviso(`O bloco ${h + 1} manda mensagens demais e elas não chegam a tempo. Espere um pouco entre uma e outra`); livre[h] = t + .04; ar.push({ para: 1 - h, nome, v, t: t + .08 + (S.real ? Math.abs(S.varia(.05)) : 0) }); ar.sort((a, b) => a.t - b.t); S.msgs.unshift(`${h + 1} para ${2 - h}: ${nome} = ${String(Math.round(v * 100) / 100).replace('.', ',')}`); S.msgs.length = Math.min(4, S.msgs.length); }, recebe: nome => cx[h][nome]?.v ?? 0, conta: nome => cx[h][nome]?.n || 0 }), diz2 = f => (p, v) => f('2' + p, v);
    this.run = cria(D[0], { ...api, ...fala(0), ended: () => { solta(0); S.say('O programa do bloco 1 terminou'); } }, visao(this.bot, 0));
    this.run2 = cria(D[1] || { blocks: { blocks: [] } }, { ...api, ...fala(1), motors: () => { }, porta: diz2(api.porta), preso: diz2(api.preso), graus: diz2(api.graus), aviso: t => api.aviso(`Bloco 2: ${t[0].toLowerCase()}${t.slice(1)}`), show: t => { S.shown2.unshift(t); S.shown2.length = Math.min(60, S.shown2.length); S.nshow2++; }, limpa: () => { S.shown2.length = 0; }, erro: e => { S.erro = { ...e, bloco: 2 }; S.say(`O programa do bloco 2 parou na linha ${e.linha}: ${e.tipo}`, 'bad'); }, ended: () => { solta(1); if (D[1]) S.say('O programa do bloco 2 terminou'); } }, visao(this.bot, 1));
  }
  /** Põe o robô em qualquer lugar da pista, como quem o segura na mão. Devolve false se ali não há pista. */
  arrasta(x, y, th = this.th) { const sl = this.naSala(x, y), s = this.rel.casa(x, y, 1) || (sl ? this.sala?.tenta(this.corpo, [x, y, th], this.gs) ? { z: 0 } : null : this.rel.casa(x, y, 0)); if (!s) return false; this.x = x; this.y = y; this.th = this.off = th; this.sf = s; this.pose = this.rel.pose(s, x, y, th, this.bot); return true; }
  naSala(x = this.x, y = this.y) { return inRoom(this.track, Math.floor(x / 300), Math.floor(y / 300)); }
  solta(x, y, th) { let m = null; if (this.naSala(x, y)) { if (!this.sala) return false; const i = this.steps.findIndex(s => s.room); this.goTo(i - 1); if (!this.arrasta(x, y, th)) return false; this.i = i; this.anc = [x, y, th]; this.livre = true; this.trail = []; return true; } this.steps.forEach((s, i) => { const d = this.dstep2(s, x, y); if (!m || d < m.d) m = { d, i }; }); this.goTo(m.i); if (!this.arrasta(x, y, th)) return false; this.anc = [x, y, th]; this.livre = true; this.trail = []; return true; }
  dstep2(s, x, y) { return s.room ? 1e9 : segDist(s.pts, s.x * 300, s.y * 300, x, y); }
  spot(id) { const s = this.bot.cor.find(q => q.id === id); if (!s) return null; const c = Math.cos(this.th), n = Math.sin(this.th); return [this.x + c * s.x - n * s.y, this.y + n * s.x + c * s.y]; }
  door() { return this.steps.find(s => s.room)?.in; }
  ler(p) { const q = this.sub(p); return q ? this.floor.at(p[0], p[1], this.th, this.door(), q.z, q.k ? q : null) : 'vazio'; }
  // o que um sensor de cor deitado vê bem na frente dele
  olha(s) { const p = this.spot(s.id); return this.sala && this.naSala() ? this.sala.frente(p[0], p[1], this.th + s.ol * Math.PI / 180, s.h) : 'vazio'; }
  color(id) { const p = this.spot(id), s = p && this.bot.kit && this.bot.cor.find(q => q.id === id); return !p ? 'branco' : s?.cego ? 'vazio' : s?.ol != null ? this.olha(s) : this.ler(p); }
  light(id) { const p = this.spot(id); if (!p) return 0; let s = 0; const o = this.bot.cor.find(q => q.id === id); if (o.ol != null) { const k = this.olha(o); s = k === 'vazio' ? 5 : LUZ[k] * 5; } else for (const [a, b] of [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6]]) s += LUZ[this.ler([p[0] + a, p[1] + b])]; this.seed = (this.seed * 16807) % 2147483647; return Math.round(Math.max(0, Math.min(100, s / 5 * this.lz + (this.seed / 2147483647 - .5) * 3))); }
  dist(id) {
    const d = this.bot.dist.find(q => q.id === id) || this.bot.toq?.find(q => q.id === id && q.ve); if (!d || d.cego) return 100; const f = front(this.bot), h = meia(this.bot), lx = d.x ?? (d.a ? 0 : f), ly = d.y ?? (d.a ? Math.sign(d.a) * h : 0), c = Math.cos(this.th), n = Math.sin(this.th), ox = this.x + c * lx - n * ly, oy = this.y + n * lx + c * ly, a = this.th + d.a * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a); let best = 1000;
    for (const b of this.boxes) { if (!this.perto(b)) continue; const t1 = (b.x - b.hx - ox) / dx, t2 = (b.x + b.hx - ox) / dx, t3 = (b.y - b.hy - oy) / dy, t4 = (b.y + b.hy - oy) / dy, lo = Math.max(Math.min(t1, t2), Math.min(t3, t4)), hi = Math.min(Math.max(t1, t2), Math.max(t3, t4)); if (hi >= Math.max(0, lo)) best = Math.min(best, Math.max(0, lo)); }
    if (this.sala && this.naSala()) best = Math.min(best, this.sala.longe(ox, oy, a, d.h));
    return Math.round(best) / 10;
  }
  perto(b) { return b.z === this.sf.z || this.sf.tipo === 'lad'; } // caixa no mesmo nível do robô
  bump(x, y, th) {
    const f = front(this.bot), bk = f - this.bot.corpo, h = meia(this.bot), c = Math.cos(th), n = Math.sin(th);
    for (const b of this.boxes) { if (Math.hypot(b.x - x, b.y - y) > 260 || !this.perto(b)) continue;
      for (const [px, py] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [1, 0], [0, 1], [-1, 0]]) { const dx = b.x + px * b.hx - x, dy = b.y + py * b.hy - y, lx = c * dx + n * dy, ly = -n * dx + c * dy; if (lx > bk && lx < f && Math.abs(ly) < h) return true; }
      for (const lx of [bk, (bk + f) / 2, f]) for (const ly of [-h, 0, h]) if (Math.abs(x + c * lx - n * ly - b.x) < b.hx && Math.abs(y + n * lx + c * ly - b.y) < b.hy) return true; }
    return false;
  }
  tick(dt, single) {
    if (this.over) return; this.radio?.(); this.run.um = single; for (let k = 0; k < (single ? 1 : 8); k++) if (this.run.step()) break; if (this.run2) for (let k = 0; k < 8; k++) if (this.run2.step()) break;
    super.tick(dt);
  }
  dstep(i) { const s = this.steps[i]; return s && !s.room ? Math.min(segDist(s.pts, s.x * 300, s.y * 300, this.x, this.y), s.rpts ? segDist(s.rpts, s.x * 300, s.y * 300, this.x, this.y) : 1e9) : 1e9; }
  // O braço gira aos poucos: para no chão, no próprio robô, na parede ou em cima de uma vítima. Encostado, empurra o robô um pouquinho.
  bracos(dt) {
    this.brac.forEach((b, k) => { const B = this.bot.bracos[k], a = B.sv ? b.alvo == null ? 0 : Math.max(-B.rpm * 6 * dt, Math.min(B.rpm * 6 * dt, b.alvo - b.g)) : b.v / 100 * B.rpm * 6 * dt; if (!a) { b.preso = 0; return; } if (this.sala?.larga(k, Math.sign(a))) { b.preso += dt; return; } const n = Math.max(1, Math.ceil(Math.abs(a) * Math.PI / 180 * this.longeB(k) / 3)), g0 = b.g; for (let i = 0; i < n; i++) { const g = Math.max(B.min, Math.min(B.max, b.g + a / n)); if (g === b.g) break; const gs = this.gs.map((q, j) => j === k ? g : q); if (this.sala?.perto(this.x, this.y)) { const p = [0, -.8, .8].map(d => [this.x + Math.cos(this.th) * d, this.y + Math.sin(this.th) * d, this.th]).find(p => this.sala.tenta(this.corpo, p, gs)); if (!p) { if (B.cp.length > 1) this.sala.agarra(this.corpo, [this.x, this.y, this.th], this.gs, k, Math.sign(a)); break; } [this.x, this.y] = p; } b.g = g; this.gs = gs; } b.preso = Math.abs(b.g - g0) < Math.abs(a) * .2 ? b.preso + dt : 0; });
  }
  longeB(k) { return this.corpo?.br[k].vel || 100; }
  // Dentro da sala o robô anda livre: as rodas patinam quando ele encosta na parede, e a frente se alinha com ela. Girando, a quina na parede empurra o robô para o lado.
  anda(x, y, th, dt) {
    const S = this.sala, vai = (p, d = dt) => S.tenta(this.corpo, p, this.gs, d) && ([this.x, this.y, this.th] = p); if (vai([x, y, th])) { this.hit = false; return; }
    const v = (this.vl + this.vr) / 2, q = .4 * Math.PI / 180, ux = Math.sign(v) * Math.cos(this.th) * .04, uy = Math.sign(v) * Math.sin(this.th) * .04; this.lado = v < 0 ? 180 : 0; this.hit = true; const reta = Math.abs(this.vl - this.vr) < Math.abs(v); (reta && (vai([this.x + ux, this.y + uy, this.th + q]) || vai([this.x + ux, this.y + uy, this.th - q]))) || vai([this.x, this.y, th]) || (Math.abs(th - this.th) > 1e-4 && [.4, 1.1].some(d => [0, 1, 2, 3, 4, 5, 6, 7].some(k => vai([this.x + Math.cos(k * Math.PI / 4) * d, this.y + Math.sin(k * Math.PI / 4) * d, th])))) || vai([x, this.y, th]) || vai([this.x, y, th]) || vai([x, y, this.th]) || vai([this.x, this.y, this.th]);
  }
  fail(why) { if (this.over) return; if (this.sala) this.sala.falha(); super.fail(why); }
  resgata(dt) { this.sala.cai(dt, this.corpo, [this.x, this.y, this.th], this.gs); for (const v of this.sala.confere(this.corpo, [this.x, this.y, this.th], this.gs, dt)) { const nm = v.live ? 'viva' : 'morta', certo = v.live === (v.area === 'verde' ? 1 : 0), k = STAGES[this.etapa].inv; if (certo && !v.live && STAGES[this.etapa].ordem && this.score.viva < 2) { this.score.inv++; this.say('Vítima morta antes das duas vivas: na nacional, não vale ponto', 'bad'); continue; } if (certo) this.score[nm]++; else this.score.inv++; this.say(`Vítima ${nm} na área ${v.area === 'verde' ? 'verde' : 'vermelha'}: ${certo ? '×1,3' : k ? '×1,1' : 'não vale ponto'}`, certo || k ? 'ok' : 'bad'); } }
  // Cada roda gira com a força do motor e o chão só a segura até o limite da aderência. Passou disso, ela patina: gira, e o robô não acompanha.
  // vl, vr: velocidade do robô no chão de cada lado; rl, rr: velocidade da roda, a que o motor conta.
  rodas(dt) {
    const b = this.bot, f = dados(b), W = f.g / 1000 * G, i = this.pose?.nariz || 0, N = carga(b, i) / 2, [re, rd] = this.rel.peso(this.sf, this.x, this.y, this.th, b, Math.min(1, 2 * N / W)), c = { V: vmax(b), reg: f.reg, T: empurra(b, 1) / 2, lim: f.mu * N, m: f.g / 2000 };
    if (b.me2) return this.quatro(dt, c, re * W, rd * W); const e = passo({ ...c, V: c.V * this.gl }, this.pl / 100, re * W, this.vl, this.rl, dt), d = passo({ ...c, V: c.V * this.gr }, this.pr / 100, rd * W, this.vr, this.rr, dt), pat = e[2] || d[2], fra = (e[3] || d[3]) && (Math.abs(re) > .05 || Math.abs(rd) > .05); [this.vl, this.rl] = e; [this.vr, this.rr] = d;
    this.patina = pat; this.pat = pat ? this.pat + dt : Math.max(0, this.pat - dt); this.fra = fra ? this.fra + dt : 0;
    if (this.pat > .6 && this.dito !== 'p') { this.dito = 'p'; this.say('A roda gira e o robô não sai do lugar: falta aderência', 'bad'); } else if (this.fra > .8 && !this.dito) { this.dito = 'f'; this.say('O motor não tem força para subir com esta potência', 'bad'); }
  }
  // Roda e esteira no chão, cada par com os seus motores e metade do peso. Juntos, somam força e aderência. Se um anda diferente do outro,
  // quem agarra mais dá a velocidade, e o outro patina: parado, segura o robô; mais rápido, empurra um pouco.
  quatro(dt, c, fe, fd) {
    const q = this.bot.par2, mu = dados(this.bot).mu, N = c.lim / mu / 2, V2 = Math.PI * q.roda * q.rpm / 60, T2 = q.T * 10 / (q.roda / 2), manda = q.mu > mu, [lg, lo] = manda ? [q.mu * N, mu * N] : [mu * N, q.mu * N]; let pat = false, fra = false, luta = false;
    [[this.pl, this.pl2, fe, 'vl', 'rl', 0, this.gl], [this.pr, this.pr2, fd, 'vr', 'rr', 1, this.gr]].forEach(([p1, p2, f, v, r, k, g]) => {
      const a = p1 / 100 * c.V * g, d = p2 / 100 * V2 * g, eu = manda ? d : a, ele = manda ? a : d, junto = Math.abs(eu - ele) <= Math.max(8, Math.abs(eu) * .06), sen = Math.sign(eu - ele), V = (manda ? V2 : c.V) * g;
      const x = passo({ ...c, V, T: (manda ? T2 : c.T) + (junto ? manda ? c.T : T2 : 0), lim: junto ? lg + lo : lg }, eu / V, junto ? f : f + sen * lo, this[v], manda ? this.r2[k] : this[r], dt), solto = manda ? this[r] : this.r2[k], s = junto ? x[1] : solto + (ele - solto) * Math.min(1, dt / .05);
      this[v] = x[0]; if (manda) { this.r2[k] = x[1]; this[r] = s; } else { this[r] = x[1]; this.r2[k] = s; } pat ||= x[2]; fra ||= x[3] && Math.abs(f) > .05; luta ||= !junto; });
    this.patina = pat || luta; this.briga = luta ? (this.briga || 0) + dt : 0; this.fra = fra ? this.fra + dt : 0;
    if (this.briga > .7 && this.dito !== 'b') { this.dito = 'b'; this.say((this.pl || this.pr) && (this.pl2 || this.pr2) ? 'A roda e a esteira andam em velocidades diferentes, e uma patina' : 'Um dos pares de motores está parado e segura o robô: ligue os quatro juntos', 'bad'); }
  }
  // Encostou de lado ou de quina: a caixa empurra o robô para fora, na direção da face dela ou da lateral dele, e ele passa raspando. De frente, fica parado.
  raspa(x, y, th, v) { const c = Math.cos(th) * Math.sign(v), n = Math.sin(th) * Math.sign(v), g = Math.abs(v) < 8; for (let m = .4; m <= 4; m += .4) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 2 + (k > 3 ? th : 0), ox = Math.cos(a), oy = Math.sin(a); if (!g && ox * c + oy * n < -.76) continue; if (!this.bump(x + ox * m, y + oy * m, th)) return [x + ox * m, y + oy * m]; } return null; }
  gira(dt) { if (this.bot.me2) { this.oe2 += this.r2[0] * dt; this.odi2 += this.r2[1] * dt; } this.od += (this.rl + this.rr) / 2 * dt; this.oe += this.rl * dt; this.odi += this.rr * dt; } // o que os motores contam: patinando, conta e não anda
  t_bot(dt) {
    const st = this.steps[this.i]; this.rodas(dt);
    const v = (this.vl + this.vr) / 2, w = this.wz = (this.vl - this.vr) / (this.bot.base * (this.bot.est ? 1 + .55 * this.bot.est / this.bot.base : 1)), th = this.th + w * dt, x = this.x + Math.cos(th) * v * dt, y = this.y + Math.sin(th) * v * dt;
    this.bracos(dt); const casa = (this.naSala(x, y) && { z: 0 }) || this.rel.sob(this.sf, x, y); if (!casa && this.rel.base(this.sf, this.x, this.y) >= 30) return this.fail('caiu do ladrilho elevado');
    if (!casa) { if (!this.hit) { this.hit = true; this.say('Bateu na lateral de uma peça elevada', 'bad'); } }
    else if (this.sala?.perto(x, y) && !this.sf.z && !this.bump(x, y, th)) { this.anda(x, y, th, dt); this.sf = (this.naSala() && { z: 0 }) || this.rel.sob(this.sf, this.x, this.y) || this.sf; this.gira(dt); this.resgata(dt); }
    else if (!this.bump(x, y, th) || this.bump(this.x, this.y, this.th)) { this.th = th; this.x = x; this.y = y; this.sf = casa; this.gira(dt); this.hit = false; } else { this.lado = v < 0 ? 180 : 0; if (!this.hit) { this.hit = true; this.say('Bateu no obstáculo', 'bad'); } const p = this.raspa(x, y, th, v); if (p) { this.th = th; [this.x, this.y] = p; this.sf = casa; this.gira(dt); } }
    this.rel.anda(this.sf, this.x, this.y, this.th, dt); this.pose = this.rel.pose(this.sf, this.x, this.y, this.th, this.bot);
    this.inStep += dt;
    const moved = Math.hypot(this.x - this.anc[0], this.y - this.anc[1]) > 15 || Math.abs(this.th - this.anc[2]) > .2; if (moved) { this.anc = [this.x, this.y, this.th]; this.still = 0; } else this.still += dt;
    const last = this.steps.length - 1;
    if (this.i === last) { if (this.still >= 5) { this.time -= 5; this.finish(); return; } }
    else {
      const nx = this.steps[this.i + 1];
      if (this.sala && (nx.room || st.room)) {
        const c = [Math.floor(this.x / 300), Math.floor(this.y / 300)], aqui = s => s.x === c[0] && s.y === c[1]; if (nx.room) { if (this.naSala()) { this.pass(this.i); this.i++; this.inStep = 0; this.say('Entrou na sala de resgate'); } }
        else { this.inStep = 0; if (!this.naSala()) { if (aqui(nx)) { this.i++; this.say('Saiu da sala de resgate'); } else return this.fail('saiu da sala pela entrada'); } }
      }
      else if (nx.room) { if (inRoom(this.track, Math.floor(this.x / 300), Math.floor(this.y / 300))) { this.pass(this.i); this.i += 2; const s = this.steps[this.i], a = s.pts[0], b = s.pts.find(q => Math.hypot(q[0] - a[0], q[1] - a[1]) > 1), t2 = Math.atan2(b[1] - a[1], b[0] - a[0]); this.off += t2 - this.th; this.th = t2; this.x = a[0] + s.x * 300; this.y = a[1] + s.y * 300; this.pisa(s); this.trail.push(null); this.inStep = 0; this.say('Sala de resgate: nesta versão o robô vai direto para a saída'); } }
      else if (this.dstep(this.i + 1) < this.dstep(this.i) - 5 && (!st.back || Math.cos(this.th) * [0, 1, 0, -1][st.out] + Math.sin(this.th) * [-1, 0, 1, 0][st.out] > .3)) { this.pass(this.i); this.i++; this.inStep = 0; this.rel.prepara(this.i); }
    }
    if (this.over) return; const d = this.livre || this.steps[this.i]?.room ? 0 : Math.min(this.dstep(this.i), this.dstep(this.i + 1));
    if (this.still > 10) return this.fail('parado por 10 segundos'); if (d > ([-1, 0, 1, 2].some(q => this.steps[this.i + q]?.c?.e === 'obst') ? 300 : this.real ? 110 : 215)) return this.fail(this.real ? 'perdeu a linha' : 'saiu do caminho'); if (this.inStep > 30 && !this.livre) return this.fail('não avançou na pista');
  }
}
