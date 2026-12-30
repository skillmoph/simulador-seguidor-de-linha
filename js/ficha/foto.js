// Fotos de perfil e selos: o robô da pessoa sobre a cor escolhida, ou uma imagem que ela recorta. Tudo sai daqui como JPEG pequeno, sem os dados que a câmera grava na foto.
import { retrato } from '../vista.js';
const tela = (w, hh = w) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; return c; };
/** O retângulo que o robô ocupa no desenho transparente. */
function borda(cv) { const { width: W, height: H } = cv, d = cv.getContext('2d').getImageData(0, 0, W, H).data; let a = W, b = H, c = 0, e = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 40) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } return c > a ? [a, b, c - a + 2, e - b + 2] : null; }
/** Robô sobre a cor, com sombra no chão. `robo`: desenho transparente. */
export function compoe(robo, fundo, s = 480, ocupa = .74) {
  const c = tela(s), x = c.getContext('2d'); x.fillStyle = fundo; x.fillRect(0, 0, s, s); if (robo?.pronto) { x.drawImage(robo, 0, 0, s, s); return c; } const r = robo && borda(robo); if (!r) return c;
  const k = Math.min(s * ocupa / r[2], s * ocupa / r[3]), w = r[2] * k, hh = r[3] * k, X = (s - w) / 2, Y = (s - hh) / 2 + s * .03; x.save(); x.translate(s / 2 - w * .04, Y + hh * .95); x.scale(1, .2); const g = x.createRadialGradient(0, 0, 0, 0, 0, w * .62); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.6, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, w * .62, 0, 7); x.fill(); x.restore();
  x.imageSmoothingQuality = 'high'; x.drawImage(robo, r[0], r[1], r[2], r[3], X, Y, w, hh); return c;
}
/** Tira a sombra que já vem na imagem pronta: a sombra é meio transparente, o robô não. */
function semSombra(robo) { const c = tela(robo.width, robo.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(robo, 0, 0); const q = x.getImageData(0, 0, c.width, c.height), d = q.data; for (let i = 3; i < d.length; i += 4) d[i] = Math.max(0, d[i] - 140) * 255 / 115; x.putImageData(q, 0, 0); return c; }
/** O robô em pé, recortado até as rodas, com a sombra no chão: para pôr em cima do pódio. */
export function dePe(robo) { if (robo.pronto) robo = semSombra(robo); const r = borda(robo) || [0, 0, robo.width, robo.height], c = tela(Math.round(r[2] * 1.16), Math.round(r[3] * 1.06)), x = c.getContext('2d'); { x.save(); x.translate(c.width / 2, r[3] * .95); x.scale(1, .13); const g = x.createRadialGradient(0, 0, 0, 0, 0, r[2] * .56); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(.7, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r[2] * .56, 0, 7); x.fill(); x.restore(); } x.drawImage(robo, r[0], r[1], r[2], r[3], r[2] * .08, 0, r[2], r[3]); return c; }
const vistos = new Map();
/** O retrato de um robô montado na oficina. null se não houver peça ou 3D. */
export function doRobo(bot) { if (!bot?.pecas?.length || !bot.kit) return Promise.resolve(null); const k = bot.kit + JSON.stringify(bot.pecas); if (!vistos.has(k)) vistos.set(k, retrato(bot.pecas, bot.kit).catch(() => null)); return vistos.get(k); }
export const imagem = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
/** O robô que aparece para quem ainda não montou o seu. */
export async function padrao() { const i = await imagem('img/robo.webp'), c = tela(i.width, i.height); c.getContext('2d').drawImage(i, 0, 0); c.pronto = true; return c; }
function jpeg(cv, s, max) { const c = tela(s), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, s, s); for (let q = .86; q > .3; q -= .1) { const d = c.toDataURL('image/jpeg', q).split(',')[1]; if (d.length <= max) return d; } throw Error('imagem'); }
/** Os dois tamanhos que o banco guarda. */
export const pacote = cv => ({ p_mini: jpeg(cv, 128, 19000), p_grande: jpeg(cv, 440, 118000) });
/** Escolhe um arquivo e recorta. Devolve o quadrado pronto, ou null se a pessoa desistir. */
export function escolhe({ h, dialog, shut, toast, redondo }) {
  return new Promise(ok => {
    const f = h('input', { type: 'file', accept: 'image/*', hidden: true }); document.body.append(f); f.oncancel = () => { f.remove(); ok(null); };
    f.onchange = async () => {
      const a = f.files[0]; f.remove(); if (!a) return ok(null); let im; const u = URL.createObjectURL(a); try { if (a.size > 3e7) throw 0; im = await imagem(u); if (!im.width) throw 0; } catch { toast('Não deu para abrir essa imagem. Tente uma foto JPG ou PNG.'); return ok(null); }
      const S = 480, cv = tela(S), x = cv.getContext('2d'), base = S / Math.min(im.width, im.height); let z = 1, dx = 0, dy = 0, fim = null; cv.className = 'fcr' + (redondo ? ' red' : '');
      const pinta = () => { const k = base * z, w = im.width * k, hh = im.height * k, mx = (w - S) / 2, my = (hh - S) / 2; dx = Math.max(-mx, Math.min(mx, dx)); dy = Math.max(-my, Math.min(my, dy)); x.fillStyle = '#fff'; x.fillRect(0, 0, S, S); x.imageSmoothingQuality = 'high'; x.drawImage(im, (S - w) / 2 + dx, (S - hh) / 2 + dy, w, hh); };
      cv.tabIndex = 0; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Recorte da foto. Arraste, ou use as setas, para posicionar.'); let p = null; cv.onpointerdown = e => { p = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!p) return; const k = S / cv.clientWidth; dx += (e.clientX - p[0]) * k; dy += (e.clientY - p[1]) * k; p = [e.clientX, e.clientY]; pinta(); }; cv.onpointerup = cv.onpointercancel = () => { p = null; }; cv.onkeydown = e => { const v = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (v) { e.preventDefault(); dx += v[0]; dy += v[1]; pinta(); } };
      const r = h('input', { type: 'range', min: 1, max: 4, step: .02, value: 1, oninput: e => { const n = +e.target.value; dx *= n / z; dy *= n / z; z = n; pinta(); } }), d = dialog(h('div', { class: 'f' }, h('h2', {}, 'Ajuste a foto'), cv, h('label', { class: 'fzo' }, 'Zoom', r), h('p', { class: 'hint' }, 'Todo mundo pode ver esta foto. Prefira o seu robô, um desenho ou o escudo da equipe.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'), h('button', { class: 'go', onclick: () => { fim = cv; shut(); } }, 'Usar esta foto')))); pinta();
      d.addEventListener('close', () => { URL.revokeObjectURL(u); ok(fim); }, { once: true });
    }; f.click();
  });
}
