// Relevo da pista: altura do chão em cada ponto, inclinação do robô, peso nas rodas e a gangorra que vira.
// Medidas em milímetros; altura 0 é o topo de um ladrilho do nível 1. O simulador e o palco 3D usam o mesmo relevo.
import { key, lerK, inRoom, fila } from './engine.js';
import { redutores } from './tiles.js';
export const NIVEL = 109; // 109 mm em 300 mm de ladrilho: 20 graus
export const MORRO = 45, LOMBA = { raio: 13 }, // redutor: um rolo de 13 mm de raio, com até 1 cm para fora do chão
  GANG = 12 * Math.PI / 180, PIVO = 150 * Math.tan(GANG);
const DEGRAU = 30; // desnível que a roda ainda acompanha de uma casa para outra
const CHAO = { k: null, z: 0, tipo: null, c: null, red: [] };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
export function local(s, x, y, giro = s.c.r) { let lx = x - s.x * 300, ly = y - s.y * 300; for (let i = 0; i < (4 - giro) % 4; i++) [lx, ly] = [300 - ly, lx]; return [s.c.m ? 300 - lx : lx, ly]; }
export class Relevo {
  constructor(track, tr) {
    this.t = track; this.s = {}; this.gang = {};
    for (const [k, c] of Object.entries(track.cells)) this.s[k] = { k, ...lerK(k), c, tipo: { lad: 'lad', rampa: 'morro', gang: 'gang' }[c.e] || null, ...(c.e === 'lad' ? { f: fila(track, lerK(k).x, lerK(k).y, c) } : {}), red: redutores(track, c).map(([x, y, a, L, h]) => { const r = a * Math.PI / 180; return { x, y, c: Math.cos(r), n: Math.sin(r), m: L / 2, h }; }) };
    for (const s of Object.values(this.s)) { // casas longe de qualquer relevo não precisam de conta nenhuma
      s.calma = true; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const z of [0, 1]) { const q = this.s[key(s.x + i, s.y + j, z)]; if (q?.tipo || q?.red.length) s.calma = false; }
      if (s.tipo === 'gang') { // cada passagem do robô pede a ponta de entrada no chão
        const vez = []; (tr?.steps || []).forEach((q, i) => { if (!q.room && key(q.x, q.y, q.z) === s.k) vez.push({ i, a: local(s, q.pts[0][0] + s.x * 300, q.pts[0][1] + s.y * 300)[1] > 150 ? GANG : -GANG }); }); this.gang[s.k] = { a: 0, v: 0, vai: null, vez }; }
    }
    this.volta();
  }
  // Recomeço a partir da etapa i do caminho: o juiz deixa cada gangorra na posição certa para a próxima passagem.
  volta(i = 0) { for (const k in this.gang) { const g = this.gang[k], p = g.vez.find(q => q.i >= i), u = g.vez.at(-1); g.a = p ? p.a : u ? -u.a : GANG; g.v = 0; g.vai = null; } }
  // Quando o robô volta a uma gangorra pelo mesmo lado, ela é recolocada antes de ele chegar.
  prepara(i) { for (const k in this.gang) { const g = this.gang[k], p = g.vez.find(q => q.i >= i); g.vai = p && p.i - i < 3 ? p.a : null; } }
  casa(x, y, z) { return this.s[key(Math.floor(x / 300), Math.floor(y / 300), z)]; }
  // Altura do ladrilho no ponto, sem contar os redutores.
  base(s, x, y) {
    if (!s.tipo) return s.z * NIVEL; const ly = lim(local(s, x, y, s.f?.a)[1], 0, 300);
    if (s.tipo === 'lad') return NIVEL * (s.f.i * 300 + (300 - ly)) / (300 * s.f.n); if (s.tipo === 'morro') return s.z * NIVEL + MORRO * (1 - Math.abs(ly - 150) / 150);
    return s.z * NIVEL + PIVO + (150 - ly) * Math.tan(this.gang[s.k].a);
  }
  // Altura em que uma roda de raio R toca o chão. No redutor, a roda começa a subir antes de o eixo chegar nele.
  toca(s, x, y, R = 0) {
    const b = this.base(s, x, y); if (!s.red.length) return b; const [lx, ly] = local(s, x, y); let h = 0;
    for (const q of s.red) { const dx = lx - q.x, dy = ly - q.y, v = dy * q.c - dx * q.n; if (Math.abs(dx * q.c + dy * q.n) > q.m + 4) continue; const e = (LOMBA.raio + R) ** 2, f = LOMBA.raio - q.h + R; if (v * v < e - f * f) h = Math.max(h, Math.sqrt(e - v * v) - f); } return b + h;
  }
  // Superfície sob um ponto vizinho, a partir da casa em que o robô está. null: não há chão nessa altura.
  sob(s, x, y) {
    const X = Math.floor(x / 300), Y = Math.floor(y / 300); if (s.k && X === s.x && Y === s.y) return s; const h = s.k ? this.base(s, lim(x, s.x * 300, s.x * 300 + 299.9), lim(y, s.y * 300, s.y * 300 + 299.9)) : 0;
    let m = null, d = DEGRAU; for (const z of [0, 1]) { const c = this.s[key(X, Y, z)]; if (!c || (!z && inRoom(this.t, X, Y))) continue; const q = Math.abs(this.base(c, x, y) - h); if (q < d) { d = q; m = c; } }
    return m || (h < DEGRAU && (!this.s[key(X, Y)] || inRoom(this.t, X, Y)) ? CHAO : null);
  }
  pontos(x, y, th, b) { const c = Math.cos(th), n = Math.sin(th), h = b.base / 2, t = b.ap ?? b.corpo * -.45 + 12; return [[x + n * h, y - c * h], [x - n * h, y + c * h], [x + c * t, y + n * t], t]; }
  // Esteira: encosta no chão ao longo dela. Conta a frente, o meio e o fim de cada lado.
  lados(s, x, y, th, b) { const c = Math.cos(th), n = Math.sin(th), h = b.base / 2, m = b.est / 2, f = (l, d) => this.toque(s, [x + c * d - n * l, y + n * d + c * l], 30); return [-h, h].map(l => [f(l, m), f(l, 0), f(l, -m)]); }
  toque(s, p, R) { const q = this.sob(s, p[0], p[1]); return q && !q.k ? 0 : this.toca(q || s, p[0], p[1], R); }
  // Como o robô fica apoiado nas duas rodas e na esfera de trás: altura, nariz (para cima é positivo) e lado.
  pose(s, x, y, th, b) {
    if (!s.k || s.calma) return { h: s.z * NIVEL, nariz: 0, lado: 0 }; if (b.est) { const [e, d] = this.lados(s, x, y, th, b), m = q => Math.max((q[0] + q[2]) / 2, (q[0] + q[1] + q[2]) / 3), a = m(e), z = m(d); return { h: (a + z) / 2, nariz: (e[0] + d[0] - e[2] - d[2]) / 2 / b.est, lado: (z - a) / b.base }; }
    const [e, d, t, c] = this.pontos(x, y, th, b), he = this.toque(s, e, b.roda / 2), hd = this.toque(s, d, b.roda / 2), ht = this.toque(s, t, 10), h = (he + hd) / 2;
    return { h, nariz: (h - ht) / -c, lado: (hd - he) / b.base };
  }
  /** Força contra cada lado do robô, dividida pelo peso: 0 no plano, positiva subindo, negativa descendo. `fr`: parte do peso que está nas rodas motrizes. */
  peso(s, x, y, th, b, fr = .65) {
    if (!s.k || s.calma) return [0, 0]; const c = Math.cos(th) * 3, n = Math.sin(th) * 3, seno = m => m / Math.sqrt(1 + m * m), sobe = (p, R) => (this.toque(s, [p[0] + c, p[1] + n], R) - this.toque(s, [p[0] - c, p[1] - n], R)) / 6;
    if (b.est) { const u = Math.cos(th), v = Math.sin(th), h = b.base / 2, m = b.est / 2; return [-h, h].map(l => [m, 0, -m].reduce((a, d) => a + seno(sobe([x + u * d - v * l, y + v * d + u * l], 30)) / 6, 0)); }
    const [e, d, t] = this.pontos(x, y, th, b), chao = p => { const f = [1, -1].map(k => { const q = [p[0] + c * k, p[1] + n * k], w = this.sob(s, q[0], q[1]) || s; return w.k ? this.base(w, q[0], q[1]) : 0; }); return (f[0] - f[1]) / 6; };
    const f = (p, R) => { const a = chao(p), m = sobe(p, R); return seno(a) + (seno(m) - seno(a)) * QUINA; }, tr = f(t, 10) * (1 - fr) / 2; return [f(e, b.roda / 2) * fr / 2 + tr, f(d, b.roda / 2) * fr / 2 + tr]; // no redutor o pneu amassa e o embalo ajuda: a quina pesa menos
  }
  // A gangorra gira com o peso do robô; sem ele em cima, termina de cair para o lado em que está.
  anda(s, x, y, th, dt) {
    for (const k in this.gang) { const g = this.gang[k]; if (s.k !== k) { const alvo = g.vai ?? (g.a < 0 ? -GANG : GANG), q = 1.4 * dt; g.v = 0; g.a = Math.abs(alvo - g.a) <= q ? alvo : g.a + Math.sign(alvo - g.a) * q; continue; }
      const d = 150 - local(s, x + Math.cos(th) * 10, y + Math.sin(th) * 10)[1];
      if (Math.abs(d) > 5 || g.v) g.v -= .16 * d * dt; g.v *= 1 - 1.2 * dt; g.a += g.v * dt; if (Math.abs(g.a) >= GANG) { g.a = Math.sign(g.a) * GANG; g.v = Math.abs(g.v) > .5 ? -.22 * g.v : 0; } }
  }
}
const QUINA = .3;
