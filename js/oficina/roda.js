// Executa os programas feitos com os blocos de cada kit (SPIKE, EV3 e Arduino). Cada pilha de blocos roda ao mesmo tempo que as outras.
const inp = (b, n) => b.inputs?.[n]?.block || b.inputs?.[n]?.shadow, num = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; v = typeof v === 'boolean' ? +v : +String(v).replace(',', '.'); return Number.isFinite(v) ? v : 0; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), txt = x => typeof x === 'boolean' ? (x ? 'verdadeiro' : 'falso') : typeof x === 'number' ? String(Math.round(x * 100) / 100).replace('.', ',') : Array.isArray(x) ? x.map(txt).join(' ') : String(x), igual = (a, b) => typeof a === 'string' || typeof b === 'string' ? String(a) === String(b) : num(a) === num(b);
const comp = (op, a, b) => op === 'LT' ? a < b : op === 'GT' ? a > b : op === 'LTE' ? a <= b : op === 'GTE' ? a >= b : op === 'NEQ' ? a !== b : a === b;
// números que cada kit usa para as cores
const COR = { spike: { preto: 0, verde: 5, vermelho: 9, branco: 10, prata: 10, vazio: -1 }, ev3: { vazio: 0, preto: 1, verde: 3, vermelho: 5, branco: 6, prata: 6 } };
const CHAPEUS = new Set(['k_inicio', 'k_qcor', 'k_qperto', 'k_qcrono', 'k_qmsg', 'k_qrec', 'k_qtoq', 'k_qinc', 'a_inicio', 'a_sempre']);
import { inclHub } from './virado.js';
import { forcaMotor, pulsosDe, quemResponde, luzesDe, tocaTom, segueTom, pinosDe, pwmDe, CORES_RGB, BRUTA } from './pinos.js';
// Cada bloco é um gerador. Quando um entrega outro, o de dentro vai para o topo da pilha e, quando acaba, devolve o valor: o mesmo que `yield*`, sem percorrer a fila toda a cada passo.
function proximo(f) { let v; for (const p = f.pilha; ;) { const r = p[p.length - 1].next(v); if (r.done) { p.pop(); if (!p.length) return r; v = r.value; } else if (typeof r.value?.next === 'function') { p.push(r.value); v = undefined; } else return r; } }
export class RunnerK {
  constructor(ws, api, bot) {
    this.api = api; this.bot = bot; this.K = bot.kit; this.vars = {}; this.fn = {}; this.cur = null; this.done = false; this.t0 = 0; this.vm = 50; this.vs = {}; this.par = this.K === 'ev3' ? ['B', 'C'] : ['A', 'B']; this.cm = this.K === 'ev3' ? 17.6 : 17.5; this.pino = {}; this.luz = null; this.fios = []; this.qs = []; this.temServo = /"type":"a_servo"[^{]*"fields":\{"P":"\d/.test(JSON.stringify(ws || {}));
    const top = ws?.blocks?.blocks || []; for (const b of top) if (b.type === 'procedures_defnoreturn') this.fn[b.fields.NAME] = b;
    if (this.K === 'ard') { api.serie?.abre(9600); const a = top.find(b => b.type === 'a_inicio'), z = top.find(b => b.type === 'a_sempre'); if (a || z) this.fios.push(this.fio(this.arduino(a, z))); }
    else for (const b of top) if (b.type === 'k_inicio') this.fios.push(this.fio(this.body(b.next?.block))); else if (CHAPEUS.has(b.type)) this.qs.push({ b, era: true });
    if (!this.fios.length && !this.qs.length) this.done = true;
  }
  fio(gen) { return { pilha: [gen], wait: null, prof: 0 }; }
  *arduino(a, z) { if (a) yield this.body(inp(a, 'DO')); if (z) for (;;) { yield this.body(inp(z, 'DO')); yield 0; } }
  get leds() { return this.K === 'ard' ? luzesDe(this.bot, n => this.pino[n] || 0) : null; }
  // dois módulos com o mesmo endereço no mesmo lugar do barramento: nenhum responde direito
  i2c(l, p) { const s = this.sensor(l, p); if (!s) return null; const ch = p === 'I2C' ? null : +p.slice(4); if (quemResponde(this.bot, 0x29, ch == null ? 0 : 1 << ch).length > 1) { this.api.aviso('Dois módulos respondem no endereço 0x29 ao mesmo tempo'); return null; } return s; }
  step() {
    if (this.K === 'ard') segueTom(this, this.api);
    if (this.done) return true; let parado = true;
    for (const q of this.qs) { if (q.b.type === 'k_qrec') { if (!q.f?.vivo && this.nova(q.b.fields.N, q)) { q.f = this.fio(this.body(q.b.next?.block)); q.f.vivo = true; this.fios.push(q.f); } continue; } const v = this.quando(q.b); if (v && !q.era && !q.f?.vivo) { q.f = this.fio(this.body(q.b.next?.block)); q.f.vivo = true; this.fios.push(q.f); } q.era = v; }
    for (const f of [...this.fios]) { if (f.wait) { if (!f.wait()) continue; f.wait = null; } this.f = f; const r = proximo(f); if (this.done) return true; if (r.done) { f.vivo = false; this.fios = this.fios.filter(q => q !== f); parado = false; continue; } if (typeof r.value === 'function') f.wait = r.value; else parado = false; }
    if (!this.fios.length && !this.qs.length) { this.fim(); return true; } return parado;
  }
  // chegou mensagem do outro bloco que ainda não foi usada por `q`?
  nova(nome, q) { const n = this.api.conta?.(nome) || 0, l = q.li ||= {}; if (n <= (l[nome] || 0)) return false; l[nome] = n; return true; }
  fim() { this.done = true; this.cur = null; this.api.motors(0, 0); this.api.ended(); }
  quando(b) { const f = b.fields || {}, v = n => this.ev(inp(b, n)); switch (b.type) { case 'k_qcor': return this.ve(f.P, f.C); case 'k_qperto': return comp(f.OP, this.longe(f.P, f.U), num(v('V'))); case 'k_qcrono': return this.api.time() - this.t0 > num(v('V')); case 'k_qtoq': return this.aperta(f.P); case 'k_qinc': return this.incl(f.I); } return false; }
  // ---- sensores e motores pela porta ----
  sensor(l, p) { const s = this.bot[l].find(q => q.p === p); if (!s) this.api.aviso(`Não há sensor de ${{ cor: 'cor', dist: 'distância', toq: 'toque' }[l]} ${this.K === 'ard' ? 'no pino' : 'na porta'} ${p}`); return s; }
  ve(p, c) { const s = this.sensor('cor', p); if (!s || s.pb) return false; const k = this.api.color(s.id); return (k === 'prata' ? 'branco' : k) === c; }
  refl(p) { const s = this.sensor('cor', p); return !s ? 0 : s.cego ? 0 : this.api.light(s.id); }
  longe(p, u) { const s = this.sensor('dist', p), q = s ? this.api.dist(s.id) : 100; if (s?.ir) return Math.min(100, Math.round(q / .7)); /* o infravermelho dá de 0 a 100, sem unidade */ const cm = q >= 100 ? { spike: 200, ev3: 255, ard: 336 }[this.K] : q; return u === 'pol' ? cm / 2.54 : cm; }
  aperta(p) { const s = this.sensor('toq', p); return !!s && !s.cego && this.api.toque(s.a, s); }
  incl(l) { const [a, b] = inclHub(this.bot.ho, this.api.inclina?.() || [0, 0]); return { F: a < -10, T: a > 10, E: b > 10, D: b < -10 }[l]; }
  lista(f) { return this.vars[f.L.id] ||= []; }
  // força de -100 a 100 na roda, em qualquer driver
  roda(l, v) { v = Math.trunc(lim(v, -100, 100)); for (const d of l) { const [p, s] = this.bot[d === 'E' ? 'me' : 'md'], [a, b, c] = pinosDe(p), x = v * s, w = Math.trunc(Math.abs(x) * 2.55); if (!a) { this.api.aviso(`A roda ${d === 'E' ? 'esquerda' : 'direita'} não está ligada ao Arduino`); continue; } if (c == null) { this.pino[a] = x > 0 ? w : 0; this.pino[b] = x < 0 ? w : 0; } else { this.pino[a] = w; this.pino[b] = x > 0 ? 255 : 0; this.pino[c] = x < 0 ? 255 : 0; } } if (this.bot.stby) this.pino[this.bot.stby] = 255; this.pinos(); }
  guin() { if (!this.bot.giro) { this.api.aviso('O robô não tem giroscópio'); return 0; } const a = this.api.angle(); return this.K === 'spike' ? Math.round(((a + 180) % 360 + 360) % 360 - 180) : Math.round(a); }
  porta(p, v) { (this.pot ||= {})[p] = v; if (!this.api.porta(p, v)) { this.api.aviso(`Não há motor com roda na porta ${p}`); return false; } return true; }
  anda(e, d) { const s = this.K === 'spike' ? -1 : 1, a = this.porta(this.par[0], e * s), b = this.porta(this.par[1], d); return a && b; } // no SPIKE, o motor da esquerda gira ao contrário para ir para a frente
  dir(s) { s = lim(s, -100, 100); return s >= 0 ? [1, 1 - s / 50] : [1 + s / 50, 1]; }
  // com um servo ligado, a biblioteca Servo.h ocupa o relógio dos pinos 9 e 10 e eles param de fazer PWM
  servo(p, g) { const S = String(p)[0] === 'S'; if (!S) this.temServo = true; if (!this.api.servo(p, g)) this.api.aviso(S ? `Não há servo na saída ${p.slice(1)} da placa` : `Não há servo ligado no pino ${p}`); }
  pinos() { if (this.temServo) for (const p of this.bot.mega ? ['44', '45', '46'] : ['9', '10']) if (this.pino[p] > 0 && this.pino[p] < 255) { this.pino[p] = 0; this.api.aviso(`Com o servo ligado, o pino ${p} não faz PWM: ligue esse motor ${this.bot.mega ? 'num pino de 2 a 13' : 'nos pinos 3 e 11'}`); } for (const p of new Set([this.bot.me[0], this.bot.md[0], ...(this.bot.bracos || []).map(q => q.sv ? '' : q.p)])) { if (!p || !pinosDe(p).some(n => this.pino[n] != null)) continue; const st = this.bot.stby, v = forcaMotor(p, n => this.pino[n] || 0); if (st && !this.pino[st]) { if (v) this.api.aviso(`O driver está em espera: ponha o pino ${st} (STBY) em ALTO`); this.api.porta(p, 0); } else this.api.porta(p, v); } }
  *gasta(ps, v, u, para) { // espera o motor girar o que foi pedido
    const A = this.api; if (u === 'seg') { const t = A.time() + Math.max(0, v); yield () => A.time() >= t; } else { const g = Math.abs(u === 'graus' ? v : u === 'cm' ? v / this.cm * 360 : u === 'pol' ? v * 2.54 / this.cm * 360 : v * 360), z = ps.map(p => A.graus(p)); if (z.every(q => q == null)) return; const pw = ps.map(p => this.pot[p]), vm = Math.max(...pw.map(Math.abs)) * (this.bot.bracos?.find(q => q.p === ps[0])?.rpm || (this.bot.rpm || 180) / (this.bot.red || 1)) * .06; yield () => { if (ps.length === 1 && A.preso?.(ps[0])) return true; // travou: o motor desiste
      const falta = g - Math.max(...ps.map((p, i) => z[i] == null ? 0 : Math.abs(A.graus(p) - z[i]))); if (falta <= 1.5) return true; const r = Math.min(1, (falta * 7 + 24) / vm); if (r < 1) ps.forEach((p, i) => A.porta(p, pw[i] * r)); return false; }; } // perto do fim, freia para parar no ponto certo
    para();
  }
  ev(b) {
    if (!b) return 0; const f = b.fields || {}, v = n => this.ev(inp(b, n)), n = q => num(v(q)), A = this.api;
    switch (b.type) {
      case 'math_number': case 'k_num': return num(f.NUM); case 'text': return f.TEXT; case 'variables_get': return this.vars[f.VAR.id] ?? 0;
      case 'k_mais': return n('A') + n('B'); case 'k_menos': return n('A') - n('B'); case 'k_vezes': return n('A') * n('B'); case 'k_div': return n('B') ? n('A') / n('B') : 0; case 'k_mod': { const q = n('B'); return q ? ((n('A') % q) + q) % q : 0; }
      case 'k_lt': return n('A') < n('B'); case 'k_gt': return n('A') > n('B'); case 'k_eq': { const a = v('A'), q = v('B'); return typeof a === 'string' || typeof q === 'string' ? String(a) === String(q) : num(a) === num(q); } case 'k_e': return !!v('A') && !!v('B'); case 'k_ou': return !!v('A') || !!v('B'); case 'k_nao': case 'a_nao': return !v('A');
      case 'k_arred': return Math.round(n('A')); case 'k_func': { const x = n('A'); return { abs: Math.abs(x), floor: Math.floor(x), ceil: Math.ceil(x), sqrt: Math.sqrt(Math.max(0, x)), sin: Math.sin(x * Math.PI / 180), cos: Math.cos(x * Math.PI / 180), tan: Math.tan(x * Math.PI / 180), asin: Math.asin(lim(x, -1, 1)) * 180 / Math.PI, acos: Math.acos(lim(x, -1, 1)) * 180 / Math.PI, atan: Math.atan(x) * 180 / Math.PI, ln: x > 0 ? Math.log(x) : 0, log: x > 0 ? Math.log10(x) : 0, exp: Math.exp(x), dez: 10 ** x, neg: -x }[f.F]; } case 'k_rand': case 'a_rand': { const a = n('A'), q = n('B'); this.al = ((this.al ?? 77) * 16807) % 2147483647; const [lo, hi] = [Math.min(a, q), Math.max(a, q)]; return Math.floor(lo + this.al / 2147483647 * (hi - lo + 1)); } case 'k_junta': return txt(v('A')) + txt(v('B'));
      case 'k_entre': return n('V') >= n('A') && n('V') <= n('B'); case 'k_letra': return txt(v('B'))[Math.trunc(n('A')) - 1] ?? ''; case 'k_tam': return txt(v('A')).length; case 'k_contem': return txt(v('A')).includes(txt(v('B')));
      case 'l_item': return this.lista(f)[Math.trunc(n('I')) - 1] ?? 0; case 'l_pos': { const x = v('V'); return this.lista(f).findIndex(q => igual(q, x)) + 1; } case 'l_tam': return this.lista(f).length; case 'l_tem': { const x = v('V'); return this.lista(f).some(q => igual(q, x)); }
      case 'k_forca': return this.aperta(f.P) ? f.U === 'N' ? 6 : 60 : 0; case 'k_inc': return this.incl(f.I); case 'k_rgb': { const s = this.sensor('cor', f.P); return s && !s.cego ? BRUTA[A.color(s.id)][f.K] : 0; } case 'k_taxa': if (!this.bot.giro) A.aviso('O robô não tem giroscópio'); return this.bot.giro ? Math.round((A.giro?.() || 0) * (this.K === 'ev3' ? 1 : 10)) / (this.K === 'ev3' ? 1 : 10) : 0;
      case 'k_ecor': return this.ve(f.P, f.C); case 'k_cor': { const s = this.sensor('cor', f.P); return s ? COR[this.K][A.color(s.id)] : -1; } case 'k_luz': return this.refl(f.P); case 'k_eluz': return comp(f.OP, this.refl(f.P), n('V'));
      case 'k_dist': return this.longe(f.P, f.U); case 'k_eperto': return comp(f.OP, this.longe(f.P, f.U), n('V')); case 'k_toq': return this.aperta(f.P); case 'k_ang': return f.E && f.E !== 'guinada' ? Math.round(inclHub(this.bot.ho, A.inclina?.() || [0, 0])[f.E === 'arfagem' ? 0 : 1] || 0) : this.guin(); case 'k_crono': return A.time() - this.t0; case 'k_recebe': return A.recebe?.(f.N) ?? 0;
      case 'k_mpos': { const g = A.graus(f.P); return g == null ? 0 : Math.round(g - (this.zero?.[f.P] || 0)); } case 'k_mveloc': return this.vs[f.P] ?? 75;
      // Arduino
      case 'a_arit': { const x = n('A'), y = n('B'); return { ADD: x + y, MINUS: x - y, MULTIPLY: x * y, DIVIDE: y ? x / y : 0, MOD: y ? x % y : 0 }[f.OP]; } case 'a_comp': return comp(f.OP, n('A'), n('B')); case 'a_logic': return f.OP === 'AND' ? !!v('A') && !!v('B') : !!v('A') || !!v('B'); case 'a_nivel': return f.V === 'ALTO';
      case 'a_func': { const x = n('A'), g = x * Math.PI / 180; return { sqrt: Math.sqrt(Math.max(0, x)), sq: x * x, round: Math.sign(x) * Math.round(Math.abs(x)), floor: Math.floor(x), ceil: Math.ceil(x), sin: Math.sin(g), cos: Math.cos(g), tan: Math.tan(g) }[f.F]; } case 'a_minmax': return Math[f.F](n('A'), n('B')); case 'a_seg': return A.time();
      case 'a_abs': return Math.abs(n('A')); case 'a_restr': return lim(n('V'), n('A'), n('B')); case 'a_mapa': { const x = n('V'); return Math.trunc(n('C') + (x - n('A')) * (n('D') - n('C')) / ((n('B') - n('A')) || 1)); }
      case 'a_ldig': { if (/^A/.test(f.P)) return this.refl(f.P) < 45; return this.bot.toq.some(s => s.p === f.P) ? this.aperta(f.P) : (this.pino[f.P] || 0) > 0; } case 'a_lana': return this.bot.cor.some(s => s.p === f.P) ? Math.round(lim(1023 - this.refl(f.P) * 9.6, 0, 1023)) : (this.sensor('cor', f.P), 0);
      case 'a_ultra': { const c = this.longe(`${f.T} e ${f.E}`, f.U); return Math.round(c); } case 'a_enc': { const e = this.bot.enc?.find(q => q.d === f.L); if (!e) { A.aviso(`O motor ${f.L === 'E' ? 'esquerdo' : 'direito'} não tem encoder ligado`); return 0; } return Math.trunc((pulsosDe(A, this.bot, e) - (this.z?.[e.d] || 0)) * (f.L === 'E' ? 1 : -1)); } case 'a_clara': { const s = this.i2c('cor', f.P); return s && !s.cego ? Math.min(1024, Math.round(A.light(s.id) * 4.2)) : 0; } case 'a_laser': { const s = this.i2c('dist', f.P), d = s ? A.dist(s.id) : 100; return d >= 100 ? f.U === 'mm' ? 8190 : 819 : Math.round(f.U === 'mm' ? d * 10 : d); } case 'a_cor': { if (f.P.startsWith('I2C') && !this.i2c('cor', f.P)) return false; const s = this.sensor('cor', f.P); if (s?.pb) { A.aviso(`O sensor do pino ${f.P} só vê claro e escuro`); return false; } return this.ve(f.P, f.C); } case 'a_giro': return this.guin(); case 'a_incl': if (!this.bot.giro) A.aviso('Sem o giroscópio MPU-6050, não dá para medir a inclinação'); return this.bot.giro ? Math.round(A.inclina()[0]) : 0; case 'a_ms': return Math.round(A.time() * 1000); case 'a_sler': return A.serie?.fila.length ? A.serie.fila.shift() : -1; case 'a_squant': return A.serie?.fila.length || 0;
    } return 0;
  }
  *body(b) { for (; b; b = b.next?.block) { if (b.disabledReasons?.length) continue; const r = yield this.st(b); if (r) return r; } }
  *laco(b, n, cond) { for (let i = 0; i < n; i++) { if (cond && cond()) break; const r = yield this.body(inp(b, 'DO')); if (r === 'break') break; if (r && r !== 'continue') return r; this.cur = b.id; yield 0; } }
  *st(b) {
    this.cur = b.id; const f = b.fields || {}, v = n => this.ev(inp(b, n)), n = q => num(v(q)), A = this.api; yield 0; const para = () => this.anda(0, 0);
    switch (b.type) {
      // motores
      case 'k_mexec': { const s = f.DIR === 'A' ? -1 : 1, x = n('V'), q = lim(this.vs[f.P] ?? 75, -100, 100) * s * Math.sign(x || 1); if (!x || !q || !this.porta(f.P, q)) break; yield this.gasta([f.P], x, f.U, () => this.porta(f.P, 0)); break; }
      case 'k_minicia': this.porta(f.P, (this.vs[f.P] ?? 75) * (f.DIR === 'A' ? -1 : 1)); break; case 'k_mpara': this.porta(f.P, 0); break; case 'k_mvel': this.vs[f.P] = lim(n('V'), -100, 100); break; case 'k_mzera': (this.zero ||= {})[f.P] = A.graus(f.P) || 0; break; case 'k_mpot': this.porta(f.P, lim(n('V'), -100, 100)); break;
      case 'k_mrel': { const d = n('V') - ((A.graus(f.P) ?? 0) - (this.zero?.[f.P] || 0)), s = Math.abs(lim(n('S'), -100, 100)); if (Math.abs(d) <= 1.5 || !s || !this.porta(f.P, s * Math.sign(d))) break; yield this.gasta([f.P], d, 'graus', () => this.porta(f.P, 0)); break; }
      // movimento
      case 'k_anda': { const x = n('V'), q = this.vm * Math.sign(x || 1), [e, d] = { F: [1, 1], T: [-1, -1], H: [1, -1], A: [-1, 1] }[f.DIR]; if (!x || !q || !this.anda(e * q, d * q)) break; yield this.gasta(this.par, x, f.U, para); break; }
      case 'k_curva': case 'k_curvav': { const x = n('V'), [e, d] = this.dir(n('S')), q = (b.type === 'k_curvav' ? lim(n('E'), -100, 100) : this.vm) * Math.sign(x || 1); if (!x || !q || !this.anda(e * q, d * q)) break; yield this.gasta(this.par, x, f.U, para); break; }
      case 'k_vai': { const [e, d] = this.dir(n('S')); this.anda(e * this.vm, d * this.vm); break; } case 'k_vaiv': { const [e, d] = this.dir(n('S')), q = lim(n('E'), -100, 100); this.anda(e * q, d * q); break; } case 'k_para': para(); break; case 'k_vel': this.vm = lim(n('V'), -100, 100); break; case 'k_par': if (f.A !== f.B) this.par = [f.A, f.B]; break; case 'k_rot': { const q = n('V') * (f.U === 'pol' ? 2.54 : 1); if (q > 0) this.cm = q; break; }
      case 'k_tanque': this.anda(lim(n('E'), -100, 100), lim(n('D'), -100, 100)); break; case 'k_tanquep': { const x = n('V'), e = lim(n('E'), -100, 100), d = lim(n('D'), -100, 100), s = Math.sign(x || 1); if (!x || !(e || d) || !this.anda(e * s, d * s)) break; yield this.gasta(this.par, x, f.U, para); break; }
      // luz, tela e som
      case 'k_pixel': { this.mat ||= Array(25).fill(0); const x = Math.trunc(n('X')), y = Math.trunc(n('Y')); if (x >= 1 && x <= 5 && y >= 1 && y <= 5) this.mat[(y - 1) * 5 + x - 1] = lim(n('V'), 0, 100); break; }
      case 'k_img': case 'k_img0': this.mat = null; this.luz = f.I; if (b.type === 'k_img') { const t = A.time() + num(v('V')); yield () => A.time() >= t; this.luz = null; } break; case 'k_escreve': this.mat = null; A.show(txt(v('V'))); break; case 'k_apaga': this.luz = this.mat = null; break; case 'k_botao': this.botao = f.C; break;
      case 'k_bip': { const t = A.time() + Math.max(0, n('S')); A.som?.(n('N'), n('S')); yield () => A.time() >= t; break; }
      // eventos e controle
      case 'k_envia': for (const q of this.qs) if (q.b.type === 'k_qmsg' && q.b.fields.M === f.M && !q.f?.vivo) { q.f = this.fio(this.body(q.b.next?.block)); q.f.vivo = true; this.fios.push(q.f); } break;
      case 'k_manda': A.manda?.(f.N, n('V')); break; case 'k_espmsg': yield () => this.nova(f.N, this); break;
      case 'k_espera': { const t = A.time() + n('S'); yield () => A.time() >= t; break; } case 'k_ate': case 'a_ate': yield () => !!v('C'); break; case 'k_rep': case 'a_rep': return yield this.laco(b, n('N')); case 'k_sempre': return yield this.laco(b, Infinity); case 'k_repate': return yield this.laco(b, Infinity, () => !!v('C'));
      case 'k_se': if (v('C')) return yield this.body(inp(b, 'DO')); break; case 'k_sesen': return yield this.body(inp(b, v('C') ? 'DO' : 'ELSE')); case 'k_parap': if (f.Q === 'TUDO') { this.fim(); return 'fim'; } return 'fim';
      case 'k_sai': return 'break'; case 'k_guin0': A.zero(); break; case 'k_crono0': this.t0 = A.time(); break;
      // listas
      case 'l_add': { const l = this.lista(f); if (l.length < 2000) l.push(v('V')); break; } case 'l_del': { const l = this.lista(f), i = Math.trunc(n('I')); if (i >= 1 && i <= l.length) l.splice(i - 1, 1); break; } case 'l_limpa': this.lista(f).length = 0; break;
      case 'l_ins': { const l = this.lista(f), i = Math.trunc(n('I')); if (i >= 1 && i <= l.length + 1 && l.length < 2000) l.splice(i - 1, 0, v('V')); break; } case 'l_troca': { const l = this.lista(f), i = Math.trunc(n('I')); if (i >= 1 && i <= l.length) l[i - 1] = v('V'); break; }
      // Arduino
      case 'a_roda': this.roda(f.L, n('V')); break; case 'a_rodas': this.roda('E', n('E')); this.roda('D', n('D')); break; case 'a_rpara': this.roda('ED', 0); break;
      case 'a_led': this.led = f.V === 'ALTO'; this.pino[13] = this.led ? 255 : 0; break; case 'a_rgb': (CORES_RGB[f.C] || [0, 0, 0]).forEach((v, i) => { const p = f['RGB'[i]]; this.pino[p] = pwmDe(this.bot).includes(p) ? v : v > 127 ? 255 : 0; }); this.pinos(); break; case 'a_tom': tocaTom(this, A, this.bot, f.P, n('N'), Math.max(.02, n('S'))); break; case 'a_semtom': this.tom = null; break; case 'a_enc0': this.z = Object.fromEntries((this.bot.enc || []).map(e => [e.d, pulsosDe(A, this.bot, e)])); break; case 'a_dig': this.pino[f.P] = f.V === 'ALTO' ? 255 : 0; this.pinos(); break; case 'a_pwm': this.pino[f.P] = lim(n('V'), 0, 255); this.pinos(); break; case 'a_servo': this.servo(f.P, n('V')); break; case 'a_lcd': if (this.bot.i2c?.some(x => x.t === 'lcd')) (this.lcd ||= { l: ['', ''], on: 1 }).l[+f.L - 1] = txt(v('V')).slice(0, 16); else A.aviso('Não há tela LCD ligada no robô'); break; case 'a_lcd0': this.lcd = { l: ['', ''], on: 1 }; break; case 'a_serial': { const t = txt(v('V')); A.show(t); A.serie?.manda([...t].map(c => c.charCodeAt(0) & 255).concat(f.N === 'S' ? [] : [13, 10])); break; }
      case 'a_espera': { const t = A.time() + n('V') / (f.U === 'ms' ? 1000 : 1); yield () => A.time() >= t; break; } case 'a_enq': return yield this.laco(b, Infinity, () => !!v('C') === (f.M === 'ATE')); case 'a_giro0': A.zero(); break; case 'a_coment': break;
      case 'a_conta': { const by = Math.abs(n('P')) || 1, a = n('A'), z = n('B'), s = f.DIR === 'BAIXO' ? -1 : 1; for (let i = a; s > 0 ? i <= z : i >= z; i += by * s) { this.vars[f.VAR.id] = i; const r = yield this.body(inp(b, 'DO')); if (r === 'break') break; if (r && r !== 'continue') return r; this.cur = b.id; yield 0; } break; }
      // comuns
      case 'variables_set': this.vars[f.VAR.id] = v('VALUE'); break; case 'math_change': this.vars[f.VAR.id] = num(this.vars[f.VAR.id]) + n('DELTA'); break;
      case 'procedures_callnoreturn': { const d = this.fn[b.extraState?.name], F = this.f; if (!d) break; if (F.prof > 40) { A.show('Bloco chamando a si mesmo demais'); return 'fim'; } (d.extraState?.params || []).forEach((p, i) => { this.vars[p.id] = v('ARG' + i); }); F.prof++; const r = yield this.body(inp(d, 'STACK')); F.prof--; if (r === 'fim') return r; break; }
    }
  }
}
