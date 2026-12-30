// Desenhos das questões em SVG. Todo texto que entra aqui vem do próprio banco, nunca de quem usa o site.
export const TOM = { vermelho: '#ff6b5e', azul: '#5aa9ff', verde: '#4fce86', amarelo: '#ffd24a', roxo: '#b48cff', laranja: '#ff5b14' };
const LAR = '#ff5b14', INK = '#fff', MUTE = '#b9bfc5', FIO = '#4a5057', CX = '#202327';
const svg = (w, h, m, max) => `<svg viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" aria-hidden="true">${m}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" fill="${o.c || INK}" font-size="${o.s || 16}" font-weight="${o.p || 600}" text-anchor="${o.a || 'middle'}" dominant-baseline="${o.b || 'central'}">${t}</text>`;
const ret = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const seta = (x, y, g, s = 1, c = INK) => `<path transform="translate(${x} ${y}) rotate(${g}) scale(${s})" d="M-13 0H11M3-8l9 8-9 8" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
const GIRO = [-90, 0, 90, 180]; // 0 cima, 1 direita, 2 baixo, 3 esquerda

// Robô visto de cima, com a frente para `dir`.
const robo = (x, y, dir, s = 1) => `<g transform="translate(${x} ${y}) rotate(${GIRO[dir]}) scale(${s})">${ret(-14, -15, 9, 5, MUTE, 2)}${ret(-14, 10, 9, 5, MUTE, 2)}${ret(-14, -11, 25, 22, LAR, 5)}<path d="M-3-6l9 6-9 6z" fill="#fff"/></g>`;
export function malha(c, r, o = {}) {
  const L = o.lado || 46, W = c * L + 4, H = r * L + 4; let m = ret(1, 1, W - 2, H - 2, CX, 8);
  for (const [x, y] of o.paredes || []) m += ret(2 + x * L, 2 + y * L, L, L, '#6b727a');
  for (const [x, y] of o.pinta || []) m += ret(2 + x * L, 2 + y * L, L, L, '#8a3d1c');
  for (let i = 1; i < c; i++) m += `<path d="M${2 + i * L} 2V${H - 2}" stroke="${FIO}"/>`; for (let j = 1; j < r; j++) m += `<path d="M2 ${2 + j * L}H${W - 2}" stroke="${FIO}"/>`;
  m += ret(1, 1, W - 2, H - 2, 'none', 8, `stroke="${FIO}" stroke-width="2"`);
  for (const [k, [x, y]] of Object.entries(o.letras || {})) m += txt(2 + (x + .5) * L, 3 + (y + .5) * L, k, { s: 20, p: 700 });
  if (o.alvo) { const x = 2 + (o.alvo[0] + .5) * L, y = 2 + (o.alvo[1] + .5) * L; m += `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="${TOM.verde}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="5" fill="${TOM.verde}"/>`; }
  if (o.robo) m += robo(2 + (o.robo[0] + .5) * L, 2 + (o.robo[1] + .5) * L, o.robo[2] ?? 0, L / 46);
  return svg(W, H, m);
}
export const setas = l => svg(l.length * 48 + 8, 52, l.map((d, i) => ret(4 + i * 48, 4, 44, 44, CX, 10) + seta(26 + i * 48, 26, GIRO[d], .95)).join(''));

const FORMA = {
  'círculo': (x, y, c) => `<circle cx="${x}" cy="${y}" r="19" fill="${c}"/>`, 'quadrado': (x, y, c) => ret(x - 18, y - 18, 36, 36, c, 3), 'triângulo': (x, y, c) => `<path d="M${x} ${y - 20}l21 37h-42z" fill="${c}"/>`,
  'retângulo': (x, y, c) => ret(x - 23, y - 13, 46, 26, c, 3), 'estrela': (x, y, c) => `<path fill="${c}" d="M${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 9 : 21, a = -Math.PI / 2 + i * Math.PI / 5; return (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1); }).join('L')}z"/>`,
};
const CF = { 'círculo': TOM.azul, 'quadrado': TOM.laranja, 'triângulo': TOM.verde, 'retângulo': TOM.roxo, 'estrela': TOM.amarelo };
export const formas = l => svg(l.length * 58 + 6, 60, l.map((f, i) => f ? FORMA[f](32 + i * 58, 30, CF[f]) : ret(8 + i * 58, 6, 48, 48, 'none', 10, `stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 5"`) + txt(32 + i * 58, 31, '?', { s: 26, p: 700 })).join(''));
export const fila = cores => svg(cores.length * 66 + 6, 74, cores.map((c, i) => { const x = 36 + i * 66; return ret(x - 22, 24, 44, 32, TOM[c], 9) + `<path d="M${x} 24V12" stroke="${MUTE}" stroke-width="3"/><circle cx="${x}" cy="9" r="5" fill="${TOM[c]}"/><circle cx="${x - 9}" cy="37" r="4" fill="#111"/><circle cx="${x + 9}" cy="37" r="4" fill="#111"/>` + ret(x - 20, 58, 14, 10, MUTE, 4) + ret(x + 6, 58, 14, 10, MUTE, 4); }).join(''));

export function barras(l, o = {}) {
  const max = o.max || Math.max(...l.map(q => q[1])), p = o.passo || (max <= 10 ? 1 : max <= 20 ? 2 : max <= 50 ? 5 : 10), topo = Math.ceil(max / p) * p, H = 190, W = Math.max(330, l.length * 74 + 56), y = v => 14 + H - v / topo * H, lw = (W - 56) / l.length; let m = '';
  for (let v = 0; v <= topo; v += p) m += `<path d="M40 ${y(v)}H${W - 8}" stroke="${v ? '#30353a' : MUTE}"/>` + txt(32, y(v), v, { s: 13, a: 'end', c: MUTE, p: 500 });
  l.forEach(([n, v], i) => { const x = 48 + i * lw; m += ret(x + lw * .18 - 6, y(v), lw * .64, 14 + H - y(v), i % 2 ? '#ff8a55' : LAR, 4) + txt(x + lw / 2 - 6, H + 32, n, { s: 14 }); });
  return svg(W, H + 48, m);
}
export function relogio(h, mi) {
  const p = (a, r) => [80 + r * Math.sin(a), 80 - r * Math.cos(a)].map(v => v.toFixed(1)).join(' '), A = Math.PI * 2; let m = `<circle cx="80" cy="80" r="75" fill="${CX}" stroke="${MUTE}" stroke-width="3"/>`;
  for (let i = 1; i <= 12; i++) { const [x, y] = p(A * i / 12, 59).split(' '); m += txt(x, y, i, { s: 16 }); }
  m += `<path d="M80 80L${p(A * (h % 12 + mi / 60) / 12, 32)}" stroke="${LAR}" stroke-width="7" stroke-linecap="round"/><path d="M80 80L${p(A * mi / 60, 48)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="80" r="5" fill="${INK}"/>`; return svg(160, 160, m, 190);
}
export function engrenagens(l) { // [{z, r}]
  const rs = l.map(z => 40 + z * .8), W = rs.reduce((a, r) => a + 2 * r, 0) + 40, H = 2 * Math.max(...rs) + 54; let x = 20, m = '';
  l.forEach((z, i) => { const r = rs[i], cx = x + r, cy = H / 2 - 12, n = Math.min(z, 36); for (let k = 0; k < n; k++) m += `<rect x="${-3}" y="${-r - 3}" width="6" height="9" rx="1.5" fill="${i ? '#8d959d' : LAR}" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(360 * k / n + (i % 2 ? 180 / n : 0)).toFixed(1)})"/>`; m += `<circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="${i ? '#8d959d' : LAR}"/><circle cx="${cx}" cy="${cy}" r="${Math.max(5, r * .22)}" fill="${CX}"/>` + txt(cx, H - 12, `${String.fromCharCode(65 + i)}: ${z} dentes`, { s: 14 }); x += 2 * r; });
  return svg(W, H, m);
}
export function sensores(e, d, o = {}) { // seguidor de linha visto de cima; e/d = o sensor está sobre o preto
  const xl = e && d ? 0 : e ? -26 : d ? 26 : 0, larg = e && d ? 86 : 22; let m = ret(1, 1, 238, 198, '#f1f2f3', 12);
  m += ret(120 + xl - larg / 2, 1, larg, 198, '#15171a'); m += ret(78, 96, 84, 84, LAR, 12) + ret(66, 108, 12, 34, '#444', 4) + ret(162, 108, 12, 34, '#444', 4) + `<path d="M108 150l12-18 12 18z" fill="#fff"/>` + ret(88, 78, 64, 18, '#333', 4);
  for (const [x, n, q] of [[94, 'E', e], [146, 'D', d]]) m += `<circle cx="${x}" cy="68" r="12" fill="${q ? '#15171a' : '#fff'}" stroke="${LAR}" stroke-width="4"/>` + txt(x, 40, n, { c: (q || (e && d)) ? '#fff' : '#15171a', s: 17, p: 700 });
  return svg(240, 200, m);
}
export function circuito(o) { // bateria à esquerda; resistores em série ou em paralelo
  const R = o.r, fio = `fill="none" stroke="${INK}" stroke-width="3"`, res = (x, y, n, vert) => ret(x - (vert ? 11 : 28), y - (vert ? 28 : 11), vert ? 22 : 56, vert ? 56 : 22, CX, 3, `stroke="${LAR}" stroke-width="3"`); let m = `<path d="M60 78V30H${o.par ? 60 + R.length * 90 : 300}V170H60V122" ${fio}/>`;
  m += `<path d="M40 88h40M50 112h20" stroke="${INK}" stroke-width="4"/>` + txt(28, 100, o.v, { s: 16, a: 'end' }) + txt(88, 84, '+', { s: 18 });
  if (o.par) R.forEach((r, i) => { const x = 60 + (i + 1) * 90; m += `<path d="M${x} 30V170" ${fio}/>` + res(x, 100, r, true) + txt(x + 18, 100, r, { a: 'start', s: 15 }); });
  else R.forEach((r, i) => { const x = 60 + 240 * (i + 1) / (R.length + 1); m += res(x, 30, r) + txt(x, 58, r, { s: 15 }); });
  return `<svg viewBox="-34 6 ${o.par ? 60 + R.length * 90 + 110 : 350} 178" style="max-width:380px" aria-hidden="true">${m}</svg>`;
}
export const retangulo = (a, b, w = 220, h = 120) => svg(w + 90, h + 50, ret(10, 10, w, h, '#3a2317', 4, `stroke="${LAR}" stroke-width="3"`) + txt(10 + w / 2, h + 32, a) + txt(w + 20, 10 + h / 2, b, { a: 'start' }));
export const triangulo = o => { // retângulo, ângulo reto embaixo à esquerda
  const w = 210, h = o.alto || 130; return svg(w + 130, h + 56, `<path d="M60 ${h + 12}V12L${60 + w} ${h + 12}z" fill="#3a2317" stroke="${LAR}" stroke-width="3" stroke-linejoin="round"/><path d="M60 ${h - 2}h14v14" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(50, 12 + h / 2, o.v || '', { a: 'end' }) + txt(60 + w / 2, h + 34, o.b || '') + txt(74 + w / 2, h / 2 - 2, o.h || '', { a: 'start' }) + (o.ang ? `<path d="M${60 + w - 46} ${h + 12}a46 46 0 0 1 ${46 - 46 * Math.cos(Math.atan(h / w))} -${46 * Math.sin(Math.atan(h / w))}" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(60 + w - 62, h - 3, o.ang, { s: 14 }) : ''));
};
export function fluxo(o) { // condição com dois caminhos
  const cx = 190; const cai = (x, y, w, t, c) => ret(x - w / 2, y, w, 44, CX, 8, `stroke="${c || MUTE}" stroke-width="2"`) + txt(x, y + 23, t, { s: 14 });
  let m = ret(cx - 50, 6, 100, 34, LAR, 17) + txt(cx, 24, 'Início', { c: '#111', s: 14, p: 700 }) + `<path d="M${cx} 40v16M${cx} 100v16" stroke="${INK}" stroke-width="2"/>` + cai(cx, 56, 210, o.le);
  m += `<path d="M${cx} 116l104 42-104 42-104-42z" fill="${CX}" stroke="${LAR}" stroke-width="2.5"/>` + txt(cx, 159, o.cond, { s: 14 }) + `<path d="M86 158H60v52M294 158h26v52" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(70, 146, 'Sim', { s: 13, c: MUTE }) + txt(310, 146, 'Não', { s: 13, c: MUTE }) + cai(74, 210, 142, o.sim) + cai(306, 210, 142, o.nao);
  return svg(380, 262, m, 420);
}
export const plano = (pts, o = {}) => { // plano cartesiano de -5 a 5
  const L = 24, c = 5 * L + 14; let m = ret(1, 1, 2 * c - 2, 2 * c - 2, CX, 8); for (let i = -5; i <= 5; i++) m += `<path d="M${c + i * L} 14V${2 * c - 14}M14 ${c + i * L}H${2 * c - 14}" stroke="${i ? '#33383d' : MUTE}" stroke-width="${i ? 1 : 2}"/>`;
  for (const i of [-4, -2, 2, 4]) m += txt(c + i * L, c + 12, String(i).replace('-', '−'), { s: 11, c: MUTE, p: 500 }) + txt(c - 11, c - i * L, String(i).replace('-', '−'), { s: 11, c: MUTE, p: 500 });
  for (const [n, x, y] of pts) m += `<circle cx="${c + x * L}" cy="${c - y * L}" r="6" fill="${LAR}"/>` + txt(c + x * L + 14, c - y * L - 12, n, { s: 15, p: 700 }); return svg(2 * c, 2 * c, m, 300);
};
export const dinheiro = l => svg(l.length * 92 + 8, 60, l.map((v, i) => v === 1 ? `<circle cx="${50 + i * 92}" cy="30" r="24" fill="#c9a24b"/><circle cx="${50 + i * 92}" cy="30" r="17" fill="#d9dde0"/>` + txt(50 + i * 92, 31, '1 real', { c: '#111', s: 11, p: 700 }) : ret(10 + i * 92, 8, 82, 44, { 2: '#5f93b8', 5: '#a985bd', 10: '#c7685c', 20: '#d9b13d' }[v], 6) + txt(51 + i * 92, 31, v + ' reais', { c: '#fff', s: 16, p: 700 })).join(''));
