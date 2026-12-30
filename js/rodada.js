// Uma rodada: tempo, pontos, checkpoints e falhas. O robô automático (sim.js) e o robô programado (robot.js) partem daqui.
import { blank, STAGES } from './score.js';
export class Rodada {
  constructor(track, tr, etapa) {
    this.track = track; this.steps = tr.steps; this.etapa = etapa; this.score = blank(etapa); this.sections = []; let n = 0;
    tr.steps.forEach((s, i) => { if (s.room || i === 0 || s.c.t === 'chegada') return; n++; if (s.cp) { this.sections.push({ i, n }); n = 0; } });
    this.sec = 0; this.att = 1; this.time = 0; this.done = new Set(); this.log = []; this.trail = []; this.over = false; this.victims = []; this.carry = null; this.say('Largada');
  }
  say(m, k = '') { this.log.push({ t: this.time, m, k }); }
  pass(i) {
    if (this.done.has(i)) return; this.done.add(i); const s = this.steps[i];
    if (i === 0) { this.score.inicio = true; this.say('Ladrilho de início: +5', 'ok'); return; }
    const nm = { obst: 'Obstáculo', gang: 'Gangorra', gap: 'Gap', lomb: 'Redutor', rampa: 'Rampa', inter: 'Interseção', beco: 'Beco sem saída' };
    for (const k of s.items) { this.score.el[k]++; this.say(`${nm[k]}: +${k === 'obst' || k === 'gang' ? 20 : 10}`, 'ok'); }
    const sc = this.sections[this.sec];
    if (sc && sc.i === i) { const p = [0, 5, 3, 1][this.att] || 0; this.score.cps.push({ n: sc.n, t: Math.min(this.att, 4), ok: true }); this.say(`Checkpoint ${this.sec + 1}: ${sc.n} × ${p} = +${sc.n * p}`, 'ok'); this.sec++; this.att = 1; }
  }
  fail(why) {
    this.score.falhas++; this.att++; this.carry = null; this.trail.push(null);
    this.say(`Falha de progresso: ${why}`, 'bad');
    let from = this.sec ? this.sections[this.sec - 1].i : 0;
    if (this.att > 3) {
      const sc = this.sections[this.sec];
      if (!sc) { this.say('Três tentativas no último trecho. Fim da rodada.', 'bad'); this.over = true; this.result = 'parou'; return; }
      this.score.cps.push({ n: sc.n, t: 4, ok: false }); this.say(`Avança para o checkpoint ${this.sec + 1} sem pontuar o trecho`);
      for (let i = from; i <= sc.i; i++) this.done.add(i); from = sc.i; this.sec++; this.att = 1;
    }
    this.victims.forEach(v => { if (v.st === 'garra') v.st = 'chao'; });
    this.goTo(...this.where(from));
  }
  finish() { if (this.over) return; this.pass(this.steps.length - 1); this.time += 5; this.score.chegada = true; this.over = true; this.result = 'chegou'; this.say(`Chegada: +${Math.max(0, 60 - 5 * this.score.falhas)}`, 'ok'); }
  tick(dt) {
    if (this.over) return; this.time += dt;
    if (this.time >= STAGES[this.etapa].tempo) { this.time = STAGES[this.etapa].tempo; this.over = true; this.result = 'tempo'; this.say('Tempo esgotado', 'bad'); return; }
    this['t_' + this.mode](dt);
    const l = this.trail.at(-1); if (!l || Math.hypot(l[0] - this.x, l[1] - this.y) > 12) this.trail.push([this.x, this.y, this.sf?.k]);
  }
}
