// O que a câmera do robô enxerga. A imagem é calculada aqui mesmo, sem placa de vídeo, e sai igual em qualquer aparelho.
// Medidas em milímetros. A lente é a da câmera v2 do Raspberry Pi: 62,2 graus de largura.
import { ondeEsta } from '../oficina/mec.js';
import { inRoom, key } from '../engine.js';
const G = Math.PI / 180, ABRE = Math.tan(31.1 * G), TX = 2, NT = 300 / TX, RAIO = 22;
const CHAO = { branco: [236, 236, 232], preto: [30, 30, 33], verde: [38, 142, 72], vermelho: [190, 40, 44], prata: [196, 200, 206], vazio: [96, 95, 92] }, FORA = [104, 101, 97], PAREDE = [226, 226, 221], CAIXA = [176, 128, 82], GARRA = [150, 154, 160];
const pot = v => Math.max(0, Math.min(255, v));
export class Olho {
  /** `qual`: 0 ou 1, no robô com duas câmeras. `ch`: os ladrilhos que a outra câmera já desenhou. */
  constructor(S, qual = 0, ch = new Map()) { this.S = S; this.qual = qual; this.ch = ch; this.n = 0; }
  get cam() { const b = this.S.bot; return b.cams?.[this.qual] || b.cam; }
  /** Um ladrilho do chão como figura, com cópias menores para o que está longe. */
  piso(X, Y) {
    const k = X + ',' + Y; if (this.ch.has(k)) return this.ch.get(k); const S = this.S, t = S.track, tem = t.cells[key(X, Y, 0)] || inRoom(t, X, Y); let r = null;
    if (tem) { let n = NT, a = new Uint8Array(n * n * 3); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a.set(CHAO[S.floor.at(X * 300 + (i + .5) * TX, Y * 300 + (j + .5) * TX)] || CHAO.branco, (j * n + i) * 3); r = [[n, a]]; for (const f of [3, 5]) { const m = n / f | 0, b = new Uint8Array(m * m * 3); for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) for (let c = 0; c < 3; c++) { let s = 0; for (let y = 0; y < f; y++) for (let x = 0; x < f; x++) s += a[((j * f + y) * n + i * f + x) * 3 + c]; b[(j * m + i) * 3 + c] = s / f / f; } r.push([m, b]); n = m; a = b; } }
    this.ch.set(k, r); return r;
  }
  /** Direção de cada ponto da imagem e onde ele bate no chão, visto do robô. Só muda se a câmera ou o tamanho mudarem. */
  lente(w, h) {
    const c = this.cam, k = [w, h, c.x, c.y, c.h, c.inc, c.a].join(); if (this.k === k) return this.L; this.k = k; const f = w / 2 / ABRE, ci = Math.cos(c.inc * G), si = Math.sin(c.inc * G), ca = Math.cos((c.a || 0) * G), sa = Math.sin((c.a || 0) * G), N = w * h, gx = new Float32Array(N), gy = new Float32Array(N), z = new Float32Array(N), nv = new Uint8Array(N), vi = new Float32Array(N);
    for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i++) { const a = (u + .5 - w / 2) / f, b = (j + .5 - h / 2) / f, F = ci - b * si, U = -si - b * ci; vi[i] = 1 - .13 * (a * a + b * b); if (U > -1e-4) continue; const t = c.h / -U, fx = t * F, fy = t * a; if (t > 4000) continue; gx[i] = c.x + ca * fx - sa * fy; gy[i] = c.y + sa * fx + ca * fy; z[i] = 1 / t; const p = t / f * Math.sqrt(t / c.h); nv[i] = p < 4 ? 0 : p < 15 ? 1 : 2; }
    return this.L = { w, h, f, ci, si, ca, sa, gx, gy, z, nv, vi };
  }
  /** A foto: w × h pontos em vermelho, verde e azul. */
  foto(w = 320, h = 240) {
    const S = this.S, L = this.lente(w, h), c = this.cam, N = w * h, C = new Float32Array(N * 3), Z = new Float32Array(N), ct = Math.cos(S.th), st = Math.sin(S.th), { gx, gy, z, nv } = L; this.L = L; this.C = C; this.Z = Z; let lx = 1e9, ly = 1e9, P = null;
    for (let i = 0, o = 0; i < N; i++, o += 3) { if (!z[i]) { C[o] = 66; C[o + 1] = 70; C[o + 2] = 76; continue; } const x = S.x + ct * gx[i] - st * gy[i], y = S.y + st * gx[i] + ct * gy[i], X = Math.floor(x / 300), Y = Math.floor(y / 300); if (X !== lx || Y !== ly) { P = this.piso(X, Y); lx = X; ly = Y; } Z[i] = z[i]; if (!P) { C[o] = FORA[0]; C[o + 1] = FORA[1]; C[o + 2] = FORA[2]; continue; } const [n, a] = P[nv[i]], q = (Math.min(n - 1, (y / 300 - Y) * n | 0) * n + Math.min(n - 1, (x / 300 - X) * n | 0)) * 3; C[o] = a[q]; C[o + 1] = a[q + 1]; C[o + 2] = a[q + 2]; }
    // posição da câmera na pista e do ponto (frente, lado, altura) para a câmera
    const cx = S.x + ct * c.x - st * c.y, cy = S.y + st * c.x + ct * c.y, co = Math.cos(S.th + (c.a || 0) * G), so = Math.sin(S.th + (c.a || 0) * G); this.v = (x, y, al) => { const dx = x - cx, dy = y - cy, F = dx * co + dy * so, R = -dx * so + dy * co, U = al - c.h; return [R, -(U * L.ci + F * L.si), F * L.ci - U * L.si]; }; this.olho = [cx, cy, c.h];
    const sala = S.sala, perto = this.pertoDe(cx, cy); if (sala && perto) {
      for (const b of sala.paredes) this.caixa([(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2], [1, 0], (b.x1 - b.x0) / 2, (b.y1 - b.y0) / 2, 0, 100, PAREDE);
      for (const a of sala.barras) { const cor = CHAO[a.cor], M = 300 / Math.SQRT2; this.caixa([a.mx + a.nx * 6, a.my + a.ny * 6], [a.nx, a.ny], 6, M - 6, 0, 60, cor); this.caixa([a.x + a.sx * 150, a.y + a.sy * 5], [1, 0], 150, 5, 0, 60, cor); this.caixa([a.x + a.sx * 5, a.y + a.sy * 150], [1, 0], 5, 150, 0, 60, cor); }
    }
    for (const b of S.boxes) this.caixa([b.x, b.y], [1, 0], b.hx, b.hy, 0, 150, CAIXA);
    if (S.corpo?.bs?.length) for (let i = 0; i < S.corpo.bs.length; i++) for (const p of ondeEsta(S.corpo.bs, i, S.gs)) for (const [x, al, y] of p.l) this.caixa([S.x + ct * x - st * y, S.y + st * x + ct * y], [ct, st], 4, 4, al - 4, al + 4, GARRA);
    if (S.sala) for (const v of S.victims) if (v.x != null) this.bola(v.x, v.y, v.st === 'presa' || v.st === 'ar' ? v.h ?? RAIO : RAIO, v.live);
    // luz do lugar, borda mais escura e o chiado da câmera
    const o = new Uint8Array(N * 3), lz = S.lz || 1; this.n++; let r = (this.n * 7919 + 17) % 2147483647; for (let i = 0, k = 0; i < N; i++) { const m = L.vi[i] * lz * .96; r = (r * 16807) % 2147483647; const e = (r & 7) - 3.5; o[k] = pot(C[k++] * m + e); r = r ^ 5; o[k] = pot(C[k++] * m + e * .6); o[k] = pot(C[k++] * m + (r >> 4 & 7) - 3.5); } return o;
  }
  pertoDe(x, y) { const r = this.S.track.room; return r && x > r.x * 300 - 1500 && x < (r.x + r.w) * 300 + 1500 && y > r.y * 300 - 1500 && y < (r.y + r.h) * 300 + 1500; }
  /** Caixa em pé: centro, direção do lado comprido (co, se), metades, altura de baixo e de cima. */
  caixa([x, y], [co, se], a, b, z0, z1, cor) {
    const v = this.v, p = []; for (const al of [z0, z1]) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(v(x + co * a * i - se * b * j, y + se * a * i + co * b * j, al)); if (p.every(q => q[2] < 12)) return;
    const o = this.olho, dx = o[0] - x, dy = o[1] - y, u = dx * co + dy * se, w = -dx * se + dy * co, f = (l, k) => this.face(l.map(i => p[i]), cor, k); if (o[2] > z1) f([4, 5, 6, 7], 1); if (u > a) f([1, 2, 6, 5], .9); if (u < -a) f([3, 0, 4, 7], .82); if (w > b) f([2, 3, 7, 6], .78); if (w < -b) f([0, 1, 5, 4], .87);
  }
  face(p, cor, k) {
    const L = this.L, q = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], T = 12; if (a[2] >= T) q.push(a); if ((a[2] >= T) !== (b[2] >= T)) { const t = (T - a[2]) / (b[2] - a[2]); q.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, T]); } } if (q.length < 3) return;
    const { w, h, f } = L, s = q.map(([x, y, z]) => [w / 2 + f * x / z, h / 2 + f * y / z, 1 / z]), y0 = Math.max(0, Math.ceil(Math.min(...s.map(a => a[1])) - .5)), y1 = Math.min(h - 1, Math.floor(Math.max(...s.map(a => a[1])) - .5)), { C, Z } = this, r = cor[0] * k, g = cor[1] * k, b = cor[2] * k;
    for (let y = y0; y <= y1; y++) { const yc = y + .5; let xa = 1e9, xb = -1e9, za = 0, zb = 0; for (let i = 0; i < s.length; i++) { const A = s[i], B = s[(i + 1) % s.length]; if ((A[1] <= yc) === (B[1] <= yc)) continue; const t = (yc - A[1]) / (B[1] - A[1]), x = A[0] + (B[0] - A[0]) * t, z = A[2] + (B[2] - A[2]) * t; if (x < xa) { xa = x; za = z; } if (x > xb) { xb = x; zb = z; } } if (xb < xa) continue; const x0 = Math.max(0, Math.ceil(xa - .5)), x1 = Math.min(w - 1, Math.floor(xb - .5)), dz = xb > xa ? (zb - za) / (xb - xa) : 0; for (let x = x0, i = y * w + x0; x <= x1; x++, i++) { const z = za + dz * (x + .5 - xa); if (z <= Z[i]) continue; Z[i] = z; C[i * 3] = r; C[i * 3 + 1] = g; C[i * 3 + 2] = b; } }
  }
  /** Vítima: prateada (espelha o claro de cima e o escuro da sala) ou preta, com sombra no chão. */
  bola(x, y, al, viva) {
    const L = this.L, { w, h, f } = L, [X, Y, Q] = this.v(x, y, al), { C, Z } = this; if (Q < RAIO + 14) return; const S = this.S;
    if (al < 60) { const [a, b, q] = this.v(x, y, 0), k = 42 * f / q, cs = Math.cos(S.th), sn = Math.sin(S.th); for (let j = Math.max(0, h / 2 + f * b / q - k | 0); j <= Math.min(h - 1, h / 2 + f * b / q + k); j++) for (let u = Math.max(0, w / 2 + f * a / q - k | 0); u <= Math.min(w - 1, w / 2 + f * a / q + k); u++) { const i = j * w + u; if (!L.z[i] || Z[i] !== L.z[i]) continue; const px = S.x + cs * L.gx[i] - sn * L.gy[i] - x, py = S.y + sn * L.gx[i] + cs * L.gy[i] - y, d = Math.hypot(px, py), s = d > 40 ? 1 : .52 + .48 * (d / 40) ** 1.5; C[i * 3] *= s; C[i * 3 + 1] *= s; C[i * 3 + 2] *= s; } }
    const u0 = w / 2 + f * X / Q, v0 = h / 2 + f * Y / Q, R = f * RAIO / Math.sqrt(Q * Q - RAIO * RAIO) * 1.35 + 1, c2 = X * X + Y * Y + Q * Q - RAIO * RAIO, { ci, si } = L;
    for (let j = Math.max(0, v0 - R | 0); j <= Math.min(h - 1, v0 + R); j++) for (let u = Math.max(0, u0 - R | 0); u <= Math.min(w - 1, u0 + R); u++) {
      const a = (u + .5 - w / 2) / f, b = (j + .5 - h / 2) / f, A = a * a + b * b + 1, B = a * X + b * Y + Q, D = B * B - A * c2; if (D < 0) continue; const t = (B - Math.sqrt(D)) / A, i = j * w + u; if (1 / t <= Z[i]) continue; Z[i] = 1 / t;
      const nx = (a * t - X) / RAIO, ny = (b * t - Y) / RAIO, nz = (t - Q) / RAIO, m = Math.sqrt(A), dn = (a * nx + b * ny + nz) / m, ry = b / m - 2 * dn * ny, rz = 1 / m - 2 * dn * nz, rx = a / m - 2 * dn * nx, cima = -ry * ci - rz * si, br = Math.max(0, cima * .86 + rx * -.3 - .1) ** 22;
      const g = viva ? (cima > .02 ? 116 + 120 * cima : cima > -.12 ? 84 : 150 + 66 * -cima) + 150 * br : 19 + 15 * Math.max(0, cima) + 190 * br; C[i * 3] = g; C[i * 3 + 1] = g * (viva ? 1.01 : 1); C[i * 3 + 2] = g * (viva ? 1.035 : 1.04);
    }
  }
}
