// A sala de resgate de verdade: paredes, áreas, vítimas que rolam e a garra do robô. Medidas em milímetros.
import { roomDoors, roomCorners } from './engine.js';
import { analisa, cubos } from './oficina/monta.js';
import { ondeEsta, leva, desleva } from './oficina/mec.js';
import { MM } from './oficina/pecas.js';
export const RAIO = 22, LADO = 300, PAREDE = 12, BARRA = 60, GROSSA = 12; // no nível 2, a área é uma caixa oca com paredes de 6 cm
export const VIT = [[.5, .36, 1], [.36, .6, 1], [.66, .62, 0]]; // onde ficam sem sorteio
const FREIO = 380, BORDA = 300, PERTO = RAIO + MM / 2, ALTA = 100, G = Math.PI / 180; // o peso fora do centro faz a bola parar logo; a borda de 5 mm da área segura a que vem devagar
// A que distância, no chão, uma bola encosta num cubinho que está na altura h. Zero: passa por cima dela.
const encosta = h => { const d = PERTO ** 2 - (h - RAIO) ** 2; return d > 0 ? Math.sqrt(d) : 0; };
// Retângulo do robô [x0, x1, y0, y1], na posição p, com uma parede alinhada à sala.
const cruza = (b, [x, y, th], [x0, x1, y0, y1]) => {
  // longe demais para encostar em qualquer posição: nem faz a conta
  { const mx = Math.max(-x0, x1), my = Math.max(-y0, y1), dx = x < b.x0 ? b.x0 - x : x > b.x1 ? x - b.x1 : 0, dy = y < b.y0 ? b.y0 - y : y > b.y1 ? y - b.y1 : 0; if (dx * dx + dy * dy > mx * mx + my * my) return false; }
  const c = Math.cos(th), n = Math.sin(th), cx = x + c * (x0 + x1) / 2 - n * (y0 + y1) / 2, cy = y + n * (x0 + x1) / 2 + c * (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, bx = (b.x0 + b.x1) / 2, by = (b.y0 + b.y1) / 2, wx = (b.x1 - b.x0) / 2, wy = (b.y1 - b.y0) / 2, C = Math.abs(c), N = Math.abs(n), dx = bx - cx, dy = by - cy;
  return Math.abs(dx) < wx + hx * C + hy * N && Math.abs(dy) < wy + hx * N + hy * C && Math.abs(c * dx + n * dy) < hx + wx * C + wy * N && Math.abs(-n * dx + c * dy) < hy + wx * N + wy * C;
};
// O retângulo em volta de uma lista de colunas: fora dele, a bola não toca em nenhuma.
const caixaDe = l => l.reduce((a, [x, y, r]) => [Math.min(a[0], x - r), Math.max(a[1], x + r), Math.min(a[2], y - r), Math.max(a[3], y + r)], [1e9, -1e9, 1e9, -1e9]);
const dentroDe = (v, a, b) => Math.max(a, Math.min(b, v)), CONE = 15 * G; // quanto o sensor de distância abre para cima e para baixo
const MEIA = LADO / Math.SQRT2, CERCA = { x0: 0, x1: GROSSA, y0: -MEIA, y1: MEIA };
/** O que o robô tem de perto do chão: colunas que tocam a bola e o contorno. O braço muda com o ângulo do motor. */
export class Corpo {
  constructor(bot) {
    const a = analisa(bot.pecas, bot.kit), movel = new Set((bot.bracos || []).flatMap(b => b.is)), m = new Map(); this.bot = bot; this.fora = [(bot.fr ?? bot.corpo * .55) - bot.corpo, bot.fr ?? bot.corpo * .55, -bot.lg, bot.lg];
    bot.pecas.forEach((q, i) => { if (!movel.has(i)) for (const c of cubos(q)) { const r = encosta((c[1] + .5) * MM - a.chao), k = c[0] + ',' + c[2]; if (r > (m.get(k)?.[2] || 0)) m.set(k, [c[0] * MM - a.X, c[2] * MM - a.Z, r]); } });
    this.fixo = [...m].filter(([k]) => { const [x, z] = k.split(',').map(Number); return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([p, q]) => !m.has(x + p + ',' + (z + q))); }).map(q => q[1]); this.baixo = this.pega(bot.pecas.flatMap((q, i) => movel.has(i) ? [] : cubos(q).map(c => [c[0] * MM - a.X, (c[1] + .5) * MM - a.chao, c[2] * MM - a.Z]))); this.bs = bot.bracos || []; this.br = this.bs.map(b => ({ b, ch: null, longe: Math.max(8, ...b.cp.map(c => Math.max(0, ...c.cel.map(v => Math.hypot(v[0] - c.o[0], v[1] - c.o[1], v[2] - c.o[2]))))), vel: Math.max(.5, ...b.cp.map(c => c.lin ? Math.abs(c.k) * 180 / Math.PI : Math.max(0, ...c.cel.map(v => Math.hypot(v[0] - c.o[0], v[1] - c.o[1], v[2] - c.o[2]))) * Math.abs(c.k))), dep: this.depende(b) }));
  }
  // o contorno só do que fica abaixo da barreira do nível 2
  pega(l) { let r = null; for (const [x, h, y] of l) if (h - 4 < BARRA) r = r ? [Math.min(r[0], x - 4), Math.max(r[1], x + 4), Math.min(r[2], y - 4), Math.max(r[3], y + 4)] : [x - 4, x + 4, y - 4, y + 4]; return r; }
  // de que motores depende a posição do braço: o dele e os que carregam ele
  depende(b) { const s = new Set([this.bs.indexOf(b)]), f = [b]; while (f.length) for (const c of f.pop().cp) if (c.pai && !s.has(c.pai[0])) { s.add(c.pai[0]); f.push(this.bs[c.pai[0]]); } return [...s]; }
  /** O braço visto de cima, com os motores em `gs`. */
  sombra(i, gs) { return ondeEsta(this.bs, i, gs).flatMap(p => p.l.map(v => [v[0], v[2]])); }
  /** O braço `i` com os motores em `gs`: colunas baixas (com o corpo de cada uma) e contorno. */
  braco(i, gs) { const e = this.br[i], ch = e.dep.map(k => gs[k]).join(); if (e.ch === ch) return e; const col = []; let r = null; for (const { j, l } of ondeEsta(this.bs, i, gs)) for (const [x, h, y] of l) { if (h < ALTA) r = r ? [Math.min(r[0], x - 4), Math.max(r[1], x + 4), Math.min(r[2], y - 4), Math.max(r[3], y + 4)] : [x - 4, x + 4, y - 4, y + 4]; const d = encosta(h); if (d) col.push([x, y, d, j]); } const o = { ...e, ch, col, r, b: this.pega(ondeEsta(this.bs, i, gs).flatMap(q => q.l)) }; this.br[i] = o; return o; }
}
export class Sala {
  /** `al`: função que sorteia de 0 a 1. Sem ela, vítimas e áreas ficam sempre no mesmo lugar. */
  constructor(track, al = null, nivel = 1) {
    const r = track.room, X = r.x * 300, Y = r.y * 300, W = r.w * 300, H = r.h * 300; if (al) track = { ...track, room: { ...r, k: Math.floor(al() * roomCorners(track).n) } };
    this.track = track; this.al = al; this.n2 = nivel === 2; this.x0 = X + PAREDE; this.y0 = Y + PAREDE; this.x1 = X + W - PAREDE; this.y1 = Y + H - PAREDE; this.portas = roomDoors(track); this.paredes = [];
    for (const [s, n] of [[0, r.w], [1, r.h], [2, r.w], [3, r.h]]) for (let i = 0, a = null; i <= n; i++) { const x = s === 1 ? r.x + r.w - 1 : s === 3 ? r.x : r.x + i, y = s === 2 ? r.y + r.h - 1 : s === 0 ? r.y : r.y + i, tem = i < n && !this.portas.some(p => p.x === x && p.y === y && p.s === s); if (tem && a == null) a = i; if (!tem && a != null) { const p = a * 300, q = i * 300; this.paredes.push(s % 2 ? { x0: s === 1 ? X + W - PAREDE : X, x1: s === 1 ? X + W : X + PAREDE, y0: Y + p, y1: Y + q } : { x0: X + p, x1: X + q, y0: s === 2 ? Y + H - PAREDE : Y, y1: s === 2 ? Y + H : Y + PAREDE }); a = null; } }
    const c = roomCorners(track), canto = ([, , k], cor) => { const dx = k === 1 || k === 2, dy = k >= 2; return { cor, x: dx ? this.x1 : this.x0, y: dy ? this.y1 : this.y0, sx: dx ? -1 : 1, sy: dy ? -1 : 1 }; }; this.areas = [canto(c.green, 'verde'), canto(c.red, 'vermelho')]; for (const a of this.areas) { a.nx = -a.sx / Math.SQRT2; a.ny = -a.sy / Math.SQRT2; a.mx = a.x + a.sx * LADO / 2; a.my = a.y + a.sy * LADO / 2; a.fi = Math.atan2(a.ny, a.nx); } this.barras = this.n2 ? this.areas : [];
    this.v = []; VIT.forEach(([a, b, live], i) => this.v.push({ i, live, st: 'chao', vx: 0, vy: 0, t: 0, ...(al ? this.lugar() : { x: X + a * W, y: Y + b * H }) }));
  }
  // Um ponto livre para uma vítima: longe das portas, das áreas e das outras, a pelo menos 6 cm da parede.
  lugar(meu = null) {
    const al = this.al || (() => (this.sem = ((this.sem || 77) * 16807) % 2147483647) / 2147483647), M = 60 + RAIO; let p; for (let n = 0; n < 300; n++) { p = { x: this.x0 + M + al() * (this.x1 - this.x0 - 2 * M), y: this.y0 + M + al() * (this.y1 - this.y0 - 2 * M) }; if (this.areas.some(a => this.funda(a, p.x, p.y) > -40)) continue; if (this.v.some(v => v !== meu && v.st === 'chao' && Math.hypot(v.x - p.x, v.y - p.y) < 90)) continue; if (this.portas.every(d => { const [x, y] = [d.x * 300 + 150 + [0, 150, 0, -150][d.s], d.y * 300 + 150 + [-150, 0, 150, 0][d.s]]; return Math.hypot(x - p.x, y - p.y) > 230; })) break; } return p;
  }
  /** Quanto o ponto está para dentro da área, contado da borda. Negativo: está fora. */
  funda(a, x, y) { const p = (x - a.x) * a.sx, q = (y - a.y) * a.sy; return p < -1 || q < -1 ? -1e3 : (LADO - p - q) / Math.SQRT2; }
  /** O ponto visto da barreira: quanto está para dentro e quanto está para o lado. */
  daBarra(a, x, y) { const dx = x - a.mx, dy = y - a.my; return [dx * a.nx + dy * a.ny, dy * a.nx - dx * a.ny]; }
  cor(x, y) { return this.n2 ? null : this.areas.find(a => this.funda(a, x, y) > 0)?.cor || null; }
  dentro(x, y) { return x > this.x0 - PAREDE && x < this.x1 + PAREDE && y > this.y0 - PAREDE && y < this.y1 + PAREDE; }
  perto(x, y) { return x > this.x0 - 260 && x < this.x1 + 260 && y > this.y0 - 260 && y < this.y1 + 260; }
  /** Onde está, no chão e na altura, uma bola que a garra segura. */
  naGarra(C, v, [x, y, th], gs) { const q = v.pai ? leva(C.bs, ...v.pai, gs, v.casa) : v.casa, c = Math.cos(th), n = Math.sin(th); return { lx: q[0], ly: q[2], h: q[1], x: x + c * q[0] - n * q[2], y: y + n * q[0] + c * q[2] }; }
  /** O motor `k` travou fechando para o lado `s`: a bola apertada de dois lados opostos fica presa na garra e vai junto com ela. */
  agarra(C, p, gs, k, s) {
    const c = Math.cos(p[2]), n = Math.sin(p[2]), L = [...C.fixo.map(q => [q, 'f']), ...gs.flatMap((_, i) => C.braco(i, gs).col.map(q => [q, i === k ? q[3] : 'o' + i]))]; for (const v of this.v) { if (v.st !== 'chao') continue; const lx = c * (v.x - p[0]) + n * (v.y - p[1]), ly = -n * (v.x - p[0]) + c * (v.y - p[1]), t = []; for (const [[x, y, r], id] of L) { const dx = lx - x, dy = ly - y, d = Math.hypot(dx, dy); if (d < r + 1.8 && d > 3) t.push([id, dx / d, dy / d]); }
      const j = t.find(a => typeof a[0] === 'number' && t.some(b => b[0] !== a[0] && a[1] * b[1] + a[2] * b[2] < -.35))?.[0]; if (j == null) continue; v.st = 'presa'; v.k = k; v.s = s; v.vx = v.vy = 0; v.t = 0; v.pai = C.bs[k].cp[j].pai; v.casa = v.pai ? desleva(C.bs, ...v.pai, gs, [lx, RAIO, ly]) : [lx, RAIO, ly]; v.h = RAIO; }
  }
  /** O motor `k` quer ir para o lado `s`: abrindo, solta o que segurava; fechando, não passa da bola (devolve true). */
  larga(k, s) { let cheia = false; for (const v of this.v) if (v.st === 'presa' && v.k === k) { if (v.s === s) { cheia = true; continue; } v.vx = v.vy = v.t = 0; if (v.h > RAIO + 1) { v.st = 'ar'; v.vh = 0; } else { v.st = 'chao'; delete v.h; } } return cheia; }
  /** Leva o robô para a posição `p` com os braços em `gs`, empurrando as bolas. Devolve false, sem mexer em nada, se não couber. */
  tenta(C, p, gs, dt = 0) {
    const br = gs.map((_, i) => C.braco(i, gs)); for (const b of this.paredes) if (cruza(b, p, C.fora) || br.some(e => e.r && cruza(b, p, e.r))) return false; const pr = this.v.filter(v => v.st === 'presa').map(v => [v, this.naGarra(C, v, p, gs)]); for (const [, q] of pr) for (const b of this.paredes) if (q.h - RAIO < ALTA && Math.hypot(q.x - Math.max(b.x0, Math.min(b.x1, q.x)), q.y - Math.max(b.y0, Math.min(b.y1, q.y))) < RAIO - 1) return false; for (const a of this.barras) { const [u, w] = this.daBarra(a, p[0], p[1]); if (Math.abs(u) > 420) continue; const q = [u, w, p[2] - a.fi]; if ((C.baixo && cruza(CERCA, q, C.baixo)) || br.some(e => e.b && cruza(CERCA, q, e.b))) return false; for (const [, k] of pr) if (this.naBarra(a, k.x, k.y, k.h)) return false; } if (pr.some(([, q]) => q.h < RAIO - 2)) return false; const cheia = pr.filter(([, q]) => q.h < 3 * RAIO).map(([, q]) => [q.lx, q.ly, Math.sqrt(4 * RAIO * RAIO - (q.h - RAIO) ** 2)]);
    const c = Math.cos(p[2]), n = Math.sin(p[2]), L = Math.max(170, ...br.map(e => e.longe + 130)), B = this.v.filter(v => v.st === 'chao').map(v => ({ v, x: v.x + v.vx * dt, y: v.y + v.vy * dt })); for (const o of B) { o.rx = o.x; o.ry = o.y; o.junto = Math.hypot(o.x - p[0], o.y - p[1]) < L; }
    const colunas = [C.fixo, cheia, ...br.map(e => e.col)];
    const robo = (o, so) => { if (!o.junto) return true; let lx = c * (o.x - p[0]) + n * (o.y - p[1]), ly = -n * (o.x - p[0]) + c * (o.y - p[1]), m = 0; for (const l of colunas) { const q = l.cx ||= caixaDe(l); if (lx < q[0] || lx > q[1] || ly < q[2] || ly > q[3]) continue; for (const [x, y, r] of l) { const dx = lx - x, dy = ly - y, q = dx * dx + dy * dy; if (q >= r * r) continue; const d = Math.sqrt(q), f = r - d; if (so) { if (f > 1) return false; continue; } if (d < 3 || f > 7) return false; lx += dx / d * f; ly += dy / d * f; m = 1; } } if (m) { o.x = p[0] + c * lx - n * ly; o.y = p[1] + n * lx + c * ly; o.emp = true; this.mx = true; } return true; };
    for (let k = 0; k < 10; k++) {
      this.mx = false; for (const o of B) if (!robo(o)) return false;
      for (let i = 0; i < B.length; i++) for (let j = 0; j < i; j++) { const a = B[i], b = B[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1, f = (2 * RAIO - d) / 2; if (f > 0) { a.x += dx / d * f; a.y += dy / d * f; b.x -= dx / d * f; b.y -= dy / d * f; if (a.emp !== b.emp) a.emp = b.emp = true; this.mx = f > .1 || this.mx; } }
      for (const o of B) for (const b of this.paredes) { const qx = Math.max(b.x0, Math.min(b.x1, o.x)), qy = Math.max(b.y0, Math.min(b.y1, o.y)), dx = o.x - qx, dy = o.y - qy, d = Math.hypot(dx, dy); if (d < RAIO && d > 0) { o.x = qx + dx / d * RAIO; o.y = qy + dy / d * RAIO; o.par = true; } }
      for (const o of B) for (const a of this.barras) { const [u, w] = this.daBarra(a, o.x, o.y), k = dentroDe(u, 0, GROSSA), j = dentroDe(w, -MEIA, MEIA), du = u - k, dw = w - j, d = Math.hypot(du, dw); if (d >= RAIO) continue; const f = d > .01 ? RAIO / d : 0, U = d > .01 ? k + du * f : u < GROSSA / 2 ? -RAIO : GROSSA + RAIO, W = d > .01 ? j + dw * f : w; o.x = a.mx + U * a.nx - W * a.ny; o.y = a.my + U * a.ny + W * a.nx; o.par = true; }
      if (!this.mx) break;
    }
    if (B.some(o => o.emp && !robo(o, true))) return false;
    for (const o of B) {
      const { v } = o; let x = o.x, y = o.y; if (dt) { const ex = (x - o.rx) / dt, ey = (y - o.ry) / dt, e = Math.hypot(ex, ey); if (e > 1) { const ux = ex / e, uy = ey / e, t = Math.min(o.par && !o.emp ? 0 : e, 450), a = v.vx * ux + v.vy * uy; if (a < t) { v.vx += (t - a) * ux; v.vy += (t - a) * uy; } } const s = Math.hypot(v.vx, v.vy), k = s ? Math.max(0, s - FREIO * dt) / s : 0; v.vx *= k; v.vy *= k; }
      if (!o.emp && !this.n2) for (const a of this.areas) { const d0 = this.funda(a, v.x, v.y), d1 = this.funda(a, x, y); if (d0 > -900 && d1 > -900 && d0 > 0 !== d1 > 0) { const vn = -(v.vx * a.sx + v.vy * a.sy) / Math.SQRT2; if (Math.abs(vn) < BORDA) { x = v.x; y = v.y; v.vx += 1.2 * vn * a.sx / Math.SQRT2; v.vy += 1.2 * vn * a.sy / Math.SQRT2; } } }
      v.x = x; v.y = y; v.emp = !!o.emp;
    } for (const [v, q] of pr) { v.x = q.x; v.y = q.y; v.h = q.h; } return true;
  }
  /** A bola encosta na barreira? Com `solta`, devolve para onde ela é empurrada: [dentro, altura]. */
  naBarra(a, x, y, h, solta) { const [u, w] = this.daBarra(a, x, y); if (Math.abs(w) > MEIA) return null; const du = u - dentroDe(u, 0, GROSSA), dh = h - Math.min(h, BARRA), d = Math.hypot(du, dh); return d < RAIO - (solta ? 0 : 1) ? d > .01 ? [du / d, dh / d, RAIO - d] : [0, 1, RAIO] : null; }
  /** As bolas soltas no alto caem: batem na barreira, nas paredes e umas nas outras até chegar ao chão. */
  cai(dt, C, p, gs) {
    for (const v of this.v) { if (v.st !== 'ar') continue; v.vh -= 9810 * dt; const n = Math.max(1, Math.ceil(Math.abs(v.vh) * dt / 4)), d = dt / n; for (let k = 0; k < n; k++) {
      v.h += v.vh * d; v.x += v.vx * d; v.y += v.vy * d;
      for (const a of this.barras) { const q = this.naBarra(a, v.x, v.y, v.h, 1); if (!q) continue; let [nu, nh, f] = q; if (Math.abs(nu) < .08) nu = v.i % 2 ? .08 : -.08; v.x += nu * f * a.nx; v.y += nu * f * a.ny; v.h += nh * f; const vu = v.vx * a.nx + v.vy * a.ny, m = Math.hypot(nu, nh), vn = (vu * nu + v.vh * nh) / m; if (vn < 0) { const j = -1.2 * vn / m; v.vx += j * nu * a.nx; v.vy += j * nu * a.ny; v.vh += j * nh; } }
      if (v.h - RAIO < ALTA) for (const b of this.paredes) { const qx = dentroDe(v.x, b.x0, b.x1), qy = dentroDe(v.y, b.y0, b.y1), dx = v.x - qx, dy = v.y - qy, e = Math.hypot(dx, dy); if (e < RAIO && e > 0) { v.x = qx + dx / e * RAIO; v.y = qy + dy / e * RAIO; } }
      for (const o of this.v) { if (o === v || o.st === 'salva') continue; const dx = v.x - o.x, dy = v.y - o.y, dh = v.h - (o.h ?? RAIO), e = Math.hypot(dx, dy, dh); if (e >= 2 * RAIO) continue; const q = Math.hypot(dx, dy), ux = q > .5 ? dx / q : 1, uy = q > .5 ? dy / q : 0, f = (Math.sqrt(Math.max(0, 4 * RAIO * RAIO - dh * dh)) - q) / (o.st === 'chao' ? 2 : 1); v.x += ux * f; v.y += uy * f; if (o.st === 'chao') { o.x -= ux * f; o.y -= uy * f; } }
      if (v.h <= RAIO) { v.st = 'chao'; delete v.h; delete v.vh; const s = Math.hypot(v.vx, v.vy); if (s > 200) { v.vx *= 200 / s; v.vy *= 200 / s; } this.desentala(C, p, gs, v); break; } } }
  }
  // Uma bola que caiu em cima de uma peça baixa do robô escorrega para o lado, para não ficar dentro dela.
  desentala(C, p, gs, v) { const c = Math.cos(p[2]), n = Math.sin(p[2]), L = [C.fixo, ...gs.map((_, i) => C.braco(i, gs).col)].flat(); let lx = c * (v.x - p[0]) + n * (v.y - p[1]), ly = -n * (v.x - p[0]) + c * (v.y - p[1]); for (let k = 0; k < 60; k++) { let a = 0, b = 0; for (const [x, y, r] of L) { const dx = lx - x, dy = ly - y, d = Math.hypot(dx, dy); if (d < r) { a += d > .1 ? dx / d : 1; b += d > .1 ? dy / d : 0; } } const m = Math.hypot(a, b); if (m < 1e-6) break; lx += a / m * 1.5; ly += b / m * 1.5; } v.x = p[0] + c * lx - n * ly; v.y = p[1] + n * lx + c * ly; }
  /** A bola encosta em alguma peça do robô? */
  toca(C, p, gs, v) { const c = Math.cos(p[2]), n = Math.sin(p[2]), lx = c * (v.x - p[0]) + n * (v.y - p[1]), ly = -n * (v.x - p[0]) + c * (v.y - p[1]); return [C.fixo, ...gs.map((_, i) => C.braco(i, gs).col)].some(l => l.some(([x, y, r]) => (lx - x) ** 2 + (ly - y) ** 2 < (r + 1.2) ** 2)); }
  /** Vítimas que acabaram de ser resgatadas: inteiras na área, paradas e longe do robô. O juiz as retira. */
  confere(C, p, gs, dt) {
    const o = []; for (const v of this.v) { if (v.st !== 'chao') continue; const a = this.areas.find(a => this.funda(a, v.x, v.y) >= RAIO - .5 + (this.n2 ? GROSSA : 0)); if (!a || Math.hypot(v.vx, v.vy) > 8 || this.toca(C, p, gs, v)) { v.t = 0; continue; } if ((v.t += dt) < .5) continue; v.st = 'salva'; v.area = a.cor; const k = this.v.filter(q => q.st === 'salva' && q.area === a.cor).length - 1; v.x = a.x + a.sx * (30 + 58 * k); v.y = a.y - a.sy * PAREDE / 2; o.push(v); } return o;
  }
  /** Falha de progresso: quem saiu da sala volta para um lugar sorteado; as outras ficam onde estão. */
  falha() { for (const v of this.v) if (v.st === 'presa' || v.st === 'ar') { v.st = 'chao'; delete v.h; delete v.vh; Object.assign(v, this.lugar(v)); } for (const v of this.v) if (v.st === 'chao') { v.vx = v.vy = 0; if (!this.dentro(v.x, v.y)) Object.assign(v, this.lugar(v)); } }
  // Onde a linha que sai de (x, y) na direção [dx, dy] entra no retângulo `b`. Infinito: não entra.
  corta(b, x, y, dx, dy) { const a = (b.x0 - x) / dx, c = (b.x1 - x) / dx, d = (b.y0 - y) / dy, e = (b.y1 - y) / dy, lo = Math.max(Math.min(a, c), Math.min(d, e)), hi = Math.min(Math.max(a, c), Math.max(d, e)); return hi >= Math.max(0, lo) ? Math.max(0, lo) : Infinity; }
  /** A cor do que está bem na frente de um sensor deitado, até `m` mm: barreira, bola ou parede. */
  frente(x, y, th, h, m = 50) {
    const dx = Math.cos(th) || 1e-9, dy = Math.sin(th) || 1e-9; let k = 'vazio'; if (h < ALTA) for (const b of this.paredes) { const d = this.corta(b, x, y, dx, dy); if (d < m) { m = d; k = 'branco'; } }
    if (h < BARRA + 3) for (const a of this.barras) { const [u, w] = this.daBarra(a, x, y), d = this.corta(CERCA, u, w, dx * a.nx + dy * a.ny || 1e-9, dy * a.nx - dx * a.ny || 1e-9); if (d < m) { m = d; k = a.cor; } }
    for (const v of this.v) { if (v.st === 'salva') continue; const R = RAIO ** 2 - (h - (v.h ?? RAIO)) ** 2; if (R < 30) continue; const ex = v.x - x, ey = v.y - y, t = ex * dx + ey * dy, q = R - (ex * ex + ey * ey - t * t); if (q <= 0 || t < 0) continue; const d = t - Math.sqrt(q); if (d < m) { m = Math.max(0, d); k = v.live ? 'prata' : 'preto'; } } return k;
  }
  /** Distância até a primeira coisa que o sensor vê: parede, barreira ou bola. `h`: altura do sensor. */
  longe(x, y, th, h = 60) {
    let m = 1e4; for (const g of [-7, -3.5, 0, 3.5, 7]) { const dx = Math.cos(th + g * G), dy = Math.sin(th + g * G); for (const b of this.paredes) m = Math.min(m, this.corta(b, x, y, dx, dy)); for (const a of this.barras) { const [u, w] = this.daBarra(a, x, y), d = this.corta(CERCA, u, w, dx * a.nx + dy * a.ny, dy * a.nx - dx * a.ny); if (d < m && h - BARRA < d * Math.tan(CONE)) m = d; } }
    for (const v of this.v) { if (v.st !== 'chao') continue; const dx = v.x - x, dy = v.y - y, d = Math.hypot(dx, dy), k = Math.hypot(d, h - RAIO); if (d < RAIO) continue; let a = Math.atan2(dy, dx) - th; a = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); if (a - Math.asin(RAIO / d) < 8 * G && Math.atan2(h - RAIO, d) - Math.asin(RAIO / k) < CONE) m = Math.min(m, k - RAIO); }
    return m;
  }
}
