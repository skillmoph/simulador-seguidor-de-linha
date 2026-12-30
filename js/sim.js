import { plen, roomCorners, key } from './engine.js';
import { Relevo } from './relevo.js';
import { calc } from './score.js';
import { Rodada } from './rodada.js';
export const DEFAULTS = { v: 180, kp: 5, kd: 0.25 };
const CORPO = { base: 130, roda: 56, corpo: 130 };
const L = 60, W = 45, NS = 9, BW = 10.5;
const at = (leg, s) => {
  const { pts, cum } = leg; s = Math.max(0, Math.min(leg.len, s));
  let i = 1; while (i < cum.length - 1 && cum[i] < s) i++;
  const d = cum[i] - cum[i - 1] || 1, t = (s - cum[i - 1]) / d, a = pts[i - 1], b = pts[i];
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, th: Math.atan2(b[1] - a[1], b[0] - a[0]) };
};
const nearest = (leg, x, y, s0, s1) => {
  let best = 1e9, bs = s0; const { pts, cum } = leg;
  for (let i = 1; i < pts.length; i++) {
    if (cum[i] < s0 || cum[i - 1] > s1) continue;
    const a = pts[i - 1], b = pts[i], l = cum[i] - cum[i - 1]; if (!l) continue;
    let t = ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / (l * l);
    t = Math.max(Math.max(0, (s0 - cum[i - 1]) / l), Math.min(Math.min(1, (s1 - cum[i - 1]) / l), t));
    const d = Math.hypot(a[0] + (b[0] - a[0]) * t - x, a[1] + (b[1] - a[1]) * t - y);
    if (d < best) { best = d; bs = cum[i - 1] + l * t; }
  }
  return [best, bs];
};
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

export class Sim extends Rodada {
  constructor(track, tr, etapa, par) {
    super(track, tr, etapa); this.par = { ...DEFAULTS, ...par };
    this.legs = []; let cur = null;
    const open = () => cur || (cur = { type: 'line', pts: [], gaps: [], rng: [] }), close = () => { if (cur) { cur.cum = [0]; for (let i = 1; i < cur.pts.length; i++) cur.cum.push(cur.cum[i - 1] + Math.hypot(cur.pts[i][0] - cur.pts[i - 1][0], cur.pts[i][1] - cur.pts[i - 1][1])); cur.len = cur.cum.at(-1); this.legs.push(cur); cur = null; } };
    tr.steps.forEach((s, i) => {
      if (s.room) { close(); this.legs.push({ type: 'room', i, s }); return; }
      const leg = open(), a = leg.pts.length ? plen(leg.pts) : 0, w = s.pts.map(([x, y]) => [x + s.x * 300, y + s.y * 300]);
      leg.pts.push(...(leg.pts.length ? w.slice(1) : w)); const b = a + plen(w);
      for (const g of s.gaps) leg.gaps.push([a + g[0], a + g[1]]); leg.rng.push({ i, a, b });
      if (s.back) { close(); this.legs.push({ type: 'spin' }); const n = open(); n.pts.push(...(s.rpts ? s.rpts.map(([x, y]) => [x + s.x * 300, y + s.y * 300]) : [...w].reverse())); }
    }); close();
    this.rel = new Relevo(track, tr); this.victims = this.placeVictims(); this.goTo(0, 0);
  }
  placeVictims() {
    const r = this.track.room; if (!r) return []; const c = roomCorners(this.track);
    const px = r.x * 300, py = r.y * 300, w = r.w * 300, h = r.h * 300;
    return [[.5, .36, 1], [.36, .6, 1], [.66, .62, 0]].map(([a, b, live], i) => ({ x: px + a * w, y: py + b * h, live: !!live, i, st: 'chao', c }));
  }
  goTo(li, s) {
    this.li = li; const leg = this.legs[li]; this.vv = 0; this.om = 0; this.e = 0; this.pe = 0; this.lost = 0; this.stuck = 0; this.mode = leg.type;
    const ini = leg.type === 'line' ? leg.rng.find(q => s < q.b) || leg.rng.at(-1) : null; this.rel.volta(ini ? ini.i : 0);
    if (leg.type === 'line') { const p = at(leg, s); this.x = p.x; this.y = p.y; this.th = p.th; this.ss = Math.min(leg.len, s + L); this.max = this.ss; this.pisa(ini.i); }
  }
  // Casa sob o robô (com o nível) e como ele fica apoiado nela.
  pisa(i) { if (i !== this.etapa_) { this.etapa_ = i; if (i >= 0) this.rel.prepara(i); } const s = this.steps[i]; this.sf = s && !s.room ? this.rel.s[key(s.x, s.y, s.z)] : { z: 0 }; this.pose = this.rel.pose(this.sf, this.x, this.y, this.th, CORPO); }
  tick(dt) { super.tick(dt); const g = this.legs[this.li]; if (g?.type === 'line') { const c = this.mode === 'bypass' ? this.by.s : this.ss - L, r = g.rng.find(q => c <= q.b) || g.rng.at(-1); this.pisa(r.i); } else if (g?.type === 'room') this.pisa(-1); this.rel.anda(this.sf, this.x, this.y, this.th, dt); }
  nextLeg() {
    if (++this.li >= this.legs.length) return this.finish();
    const leg = this.legs[this.li]; this.mode = leg.type; this.stuck = 0; this.lost = 0; this.e = this.pe = 0;
    if (leg.type === 'line') { this.ss = 0; const [, bs] = nearest(leg, this.x, this.y, 0, 60); this.th = at(leg, bs + 5).th; this.ss = Math.min(leg.len, bs + L); this.max = this.ss; }
    if (leg.type === 'spin') { this.goal = this.th + Math.PI; }
    if (leg.type === 'room') this.startRoom(leg);
  }
  where(i) { for (let l = 0; l < this.legs.length; l++) { const g = this.legs[l].rng?.find(r => r.i === i); if (g) return [l, g.a]; } return [0, 0]; }
  startRoom(leg) {
    const r = this.track.room, c = roomCorners(this.track), mm = (d, inset) => [d.x * 300 + 150 + [0, 1, 0, -1][d.s] * (150 - inset), d.y * 300 + 150 + [-1, 0, 1, 0][d.s] * (150 - inset)];
    const n2 = r.n === 2, corner = ([x, y, k], a = n2 ? 236 : 175) => [x * 300 + (k === 1 || k === 2 ? 300 - a : a), y * 300 + (k >= 2 ? 300 - a : a)]; this.fundo = v => n2 ? corner(v.live ? c.green : c.red, 70) : null; // no nível 2 ele para fora da barreira e solta lá dentro
    this.way = [{ p: mm(leg.s.in, 110) }];
    for (const v of this.victims) if (v.st === 'chao') { this.way.push({ p: [v.x, v.y], get: v, r: 75 }, { p: corner(v.live ? c.green : c.red), put: v, r: 20 }); }
    this.way.push({ p: [(r.x + r.w / 2) * 300, (r.y + r.h / 2) * 300], r: 80 }, { p: mm(leg.s.exit, 110) }, { p: mm(leg.s.exit, -2), r: 8, exact: true });
    this.wait = 0; this.say('Entrou na sala de resgate');
  }
  t_spin(dt) { const d = this.goal - this.th; const st = 3 * dt; if (d <= st) { this.th = this.goal; this.nextLeg(); } else this.th += st; }
  t_room(dt) {
    if (this.wait > 0) { this.wait -= dt; return; }
    const w = this.way[0]; if (!w) { return this.nextLeg(); }
    const dx = w.p[0] - this.x, dy = w.p[1] - this.y, d = Math.hypot(dx, dy);
    if (d < (w.r || 15)) {
      if (w.exact) { [this.x, this.y] = w.p; }
      if (w.get) { w.get.st = 'garra'; this.carry = w.get; this.wait = 1.5; }
      if (w.put) { w.put.st = 'salva'; const k = this.victims.filter(v => v.st === 'salva').length; w.put.x = this.x + Math.cos(this.th) * 60 + (k - 2) * 14; w.put.y = this.y + Math.sin(this.th) * 60; const f = this.fundo(w.put); if (f) [w.put.x, w.put.y] = [f[0] + (k - 2) * 26, f[1] - (k - 2) * 26]; this.carry = null; this.wait = 1.5; w.put.live ? this.score.viva++ : this.score.morta++; this.say(`Vítima ${w.put.live ? 'viva' : 'morta'} resgatada: ×1,3`, 'ok'); }
      this.way.shift(); return;
    }
    const a = wrap(Math.atan2(dy, dx) - this.th), mx = 3.2 * dt; this.th += Math.max(-mx, Math.min(mx, a));
    if (Math.abs(a) < .5) { const s = Math.min(d, this.par.v * dt); this.x += Math.cos(this.th) * s; this.y += Math.sin(this.th) * s; }
  }
  t_bypass(dt) {
    const b = this.by, leg = this.legs[this.li]; b.s += this.par.v * .7 * dt; const t = Math.min(1, (b.s - b.a) / (b.b - b.a));
    const f = u => { const q = Math.min(1, Math.min(u, 1 - u) / .3); return 135 * q * q * (3 - 2 * q); };
    const p = at(leg, b.a + (b.b - b.a) * t), nx = -Math.sin(p.th), ny = Math.cos(p.th), X = p.x + nx * f(t), Y = p.y + ny * f(t);
    if (Math.hypot(X - this.x, Y - this.y) > .01) this.th = Math.atan2(Y - this.y, X - this.x); this.x = X; this.y = Y;
    if (t >= 1) { this.mode = 'line'; this.th = p.th; this.ss = Math.min(leg.len, b.b + L); this.max = this.ss; this.e = this.pe = 0; this.lost = 0; this.stuck = 0; }
  }
  t_line(dt) {
    const leg = this.legs[this.li], P = this.par, u = [Math.cos(this.th), Math.sin(this.th)], n = [-u[1], u[0]], cx = this.x + u[0] * L, cy = this.y + u[1] * L;
    const [dist, ns] = nearest(leg, cx, cy, Math.max(0, this.ss - 25), Math.min(leg.len, this.ss + 60)); this.ss = ns;
    let sum = 0, cnt = 0; this.see = [];
    for (let i = 0; i < NS; i++) {
      const o = -W + 2 * W * i / (NS - 1), [d, s] = nearest(leg, cx + n[0] * o, cy + n[1] * o, Math.max(0, ns - 60), Math.min(leg.len, ns + 90));
      const b = d < BW && !leg.gaps.some(g => s > g[0] && s < g[1]); this.see.push(b); if (b) { sum += o / W; cnt++; }
    }
    let om, sp = 1; const r = leg.rng.find(q => ns >= q.a && ns <= q.b), st = r && this.steps[r.i];
    if (cnt) { const e = sum / cnt, de = Math.max(-12, Math.min(12, (e - this.pe) / dt)); this.dd = (this.dd || 0) * .85 + de * .15; om = P.kp * e + P.kd * this.dd; if (this.lost > 0) this.dd = 0; this.pe = this.e = e; this.lost = 0; sp = 1 - .75 * Math.min(1, Math.abs(e) * 1.2); }
    else { this.lost += dt; if (Math.abs(this.e) > .3) { om = Math.sign(this.e) * 3.6; sp = .08; } else om = 0; }
    const e = st?.c.e, [pe, pd] = this.rel.peso(this.sf, this.x, this.y, this.th, CORPO); sp *= Math.max(.3, Math.min(1.25, 1 - 1.1 * (pe + pd) / 2)); if (e === 'gang') sp *= .8;
    om = Math.max(-5, Math.min(5, om)); const k = Math.min(1, dt / .07); this.vv += (P.v * sp - this.vv) * k; this.om += (om - this.om) * k;
    this.th += this.om * dt; this.x += Math.cos(this.th) * this.vv * dt; this.y += Math.sin(this.th) * this.vv * dt;
    const c = ns - L;
    for (const q of leg.rng) if (c > q.b && !this.done.has(q.i)) { this.pass(q.i); }
    if (e === 'obst' && r) { const m = (r.a + r.b) / 2; if (c > m - 125 && c < m) { this.by = { a: c, b: m + 125, s: c }; this.mode = 'bypass'; return; } }
    if (ns > this.max + 1) { this.max = ns; this.stuck = 0; } else if ((this.stuck += dt) > 10) return this.fail('parado por 10 segundos');
    if (dist > 150) return this.fail('perdeu a linha');
    if (ns >= leg.len - 3) {
      const last = this.li === this.legs.length - 1;
      if (last) return this.finish();
      for (const q of leg.rng) this.pass(q.i); this.nextLeg();
    }
  }
  result_() { return calc(this.score); }
}
