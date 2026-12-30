// VAR do Desafio: toca o filme da rodada oficial, com linha do tempo, câmera lenta e um atalho para cada lance.
import { trace } from './engine.js';
import { board } from './draw.js';
import { vista } from './vista.js';
import { Relevo } from './relevo.js';
import { drawBot } from './lab.js';
import { base } from './casa.js';
import { abre, QPS } from './filme.js';
const VELS = [.25, .5, 1, 2, 4, 8], CHAO = { k: null, z: 0, tipo: null, c: null, red: [] };
export function criaVar({ h, clock, toast, voltar, tempo }) {
  let fimT = null, F = null, S = null, T = null, tr = null, bot = null, t = 0, toca = false, ult = 0, visivel = false, cam = 'segue', trilho = [], marca = [], camera = null, nomeVel = 1, dado = null, vez = 0;
  const cv = h('canvas', { 'aria-label': 'Rodada gravada' }), selo = h('b', { class: 'v-selo' }, 'VAR'), lento = h('span', { class: 'v-len', hidden: true }, 'Câmera lenta'), fala = h('p', { class: 'v-fala', hidden: true }), caixa = h('div', { class: 'vista3 v-tela' }, cv, h('div', { class: 'v-top' }, selo, lento), fala), dono = { caixa, enq: 'pista', az: -16, el: 52, vao: { t: 18, b: 18, l: 18, r: 18 } };
  const play = h('button', { class: 'go', onclick: () => alterna() }, 'Assistir'), menos = h('button', { onclick: () => vai(t - 5) }, '5 s atrás'), q1 = h('button', { 'aria-label': 'Um quadro para trás', onclick: () => quadro(-1) }, '‹'), q2 = h('button', { 'aria-label': 'Um quadro para a frente', onclick: () => quadro(1) }, '›'), vel = h('select', { 'aria-label': 'Velocidade', onchange: () => { nomeVel = +vel.value; camera = null; pinta(); } }, VELS.map(v => h('option', { value: v }, String(v).replace('.', ',') + '×'))), camB = h('button', { onclick: () => { cam = cam === 'segue' ? 'livre' : 'segue'; vista.p?.camera(cam); poeCam(); pinta(); } });
  const fita = h('input', { type: 'range', min: 0, step: .05, value: 0, 'aria-label': 'Momento da rodada', oninput: () => { const v = +fita.value > F.dur - .06 ? F.dur : +fita.value; toca = false; vai(v); } }), marcas = h('div', { class: 'v-m', 'aria-hidden': 'true' }), rel = h('b', { class: 'v-rel' }), tot = h('span', {}), prox = h('button', { onclick: () => { const l = F.e.filter(e => e.k === 'falha'), n = l.find(e => e.t > t + 2.1) || l[0]; if (n) lance(n); } }, 'Próxima falha');
  const rods = h('div', { class: 'seg v-r', role: 'group', 'aria-label': 'Rodada', hidden: true }), quem = h('h1', {}), res = h('p', { class: 'v-res' }), pts = h('p', { class: 'pl-p' }), fal = h('p', { class: 'pl-f' }), agora = h('p', { class: 'pl-t' }), lista = h('ol', { class: 'v-l' }), copia = h('button', { onclick: () => link() }, 'Copiar link do VAR');
  const el = h('div', { class: 'var', hidden: true, onkeydown: e => { if (e.key === ' ' && !/BUTTON|SELECT|INPUT/.test(e.target.tagName)) { e.preventDefault(); alterna(); } } },
    h('div', { class: 'v-cab' }, h('button', { onclick: () => voltar() }, 'Voltar ao ranking'), h('div', {}, quem, res), copia), rods,
    h('div', { class: 'v-g' }, h('div', {}, caixa, h('div', { class: 'v-fita' }, rel, h('div', { class: 'v-tr' }, marcas, fita), tot), h('div', { class: 'bar v-ctl' }, play, menos, q1, q2, vel, camB, prox)),
      h('section', { class: 'box v-pl' }, h('div', { class: 'pl-c' }, agora, h('div', {}, pts, fal)), h('h2', {}, 'Lances'), h('p', { class: 'hint' }, 'Toque em um lance para rever em câmera lenta.'), lista, h('p', { class: 'hint v-cod' }, 'O programa da equipe não aparece aqui.'))));
  const poeCam = () => { camB.textContent = cam === 'segue' ? 'Ver a pista toda' : 'Seguir o robô'; };
  const relogio = v => `${Math.floor(v / 60)}:${(v % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
  const link = async () => { const u = `${base()}?v=${dado.id}`; try { await navigator.clipboard.writeText(u); toast('Link copiado. Quem abrir vê esta rodada.'); } catch { toast(u); } };
  // Prepara o que muda a cada quadro: rodas, trilha e saltos (quando o juiz põe o robô de volta).
  function monta() {
    const b = bot.base * (bot.est ? 1 + .55 * bot.est / bot.base : 1), n = F.n; F.oe = [0]; F.od = [0]; F.salto = []; trilho = [[F.x[0], F.y[0], F.z[0] === 1 ? 'x,1' : '']]; F.ate = [1];
    for (let i = 1; i < n; i++) { const dx = F.x[i] - F.x[i - 1], dy = F.y[i] - F.y[i - 1], s = Math.hypot(dx, dy) > 90, th = (F.th[i] + F.th[i - 1]) / 2, v = s ? 0 : dx * Math.cos(th) + dy * Math.sin(th), w = s ? 0 : (F.th[i] - F.th[i - 1]) * b / 2; F.salto[i] = s; F.oe[i] = F.oe[i - 1] + v + w; F.od[i] = F.od[i - 1] + v - w; const u = trilho.at(-1); if (s) trilho.push(null); if (s || i === n - 1 || !u || Math.hypot(F.x[i] - u[0], F.y[i] - u[1]) > 12) trilho.push([F.x[i], F.y[i], F.z[i] === 1 ? 'x,1' : '']); F.ate[i] = trilho.length; }
    S = { x: 0, y: 0, th: 0, oe: 0, odi: 0, gs: F.b.map(() => 0), vit: F.sala && F.sala.v.map((_, i) => ({ i, live: i < 2 ? 1 : 0, st: 'chao', x: 0, y: 0 })), rel: new Relevo(T, tr), sf: CHAO, pose: null, carry: null, trail: [] };
  }
  function poe() { // põe o robô no instante t
    const q = Math.min(F.n - 1, t * QPS), i = Math.floor(q), j = Math.min(F.n - 1, i + 1), u = F.salto[j] ? 0 : q - i, m = l => l[i] + (l[j] - l[i]) * u, R = S.rel;
    S.x = m(F.x); S.y = m(F.y); S.th = m(F.th); S.oe = m(F.oe); S.odi = m(F.od); S.gs = F.b.map(m); S.vit?.forEach((v, k) => { const [a, b, c] = F.sala.v[k], h = c[i]; v.x = m(a); v.y = m(b); v.st = h ? 'chao' : 'salva'; v.h = h ? m(c) || h : undefined; v.area = h ? undefined : 'sim'; }); for (const k in F.gang) if (R.gang[k]) R.gang[k].a = m(F.gang[k]);
    const z = F.z[i]; S.sf = z === 2 ? CHAO : R.casa(S.x, S.y, z) || R.casa(S.x, S.y, 1 - z) || CHAO; S.pose = R.pose(S.sf, S.x, S.y, S.th, bot); S.trail = trilho.slice(0, F.ate[i]);
  }
  function tam() { if (!T || vista.p) return; const w = caixa.clientWidth; if (w <= 0) return; const p = Math.min(w / T.cols, Math.max(260, innerHeight * .6) / T.rows), d = Math.min(2, devicePixelRatio || 1); cv.width = p * T.cols * d; cv.height = p * T.rows * d; cv.style.width = p * T.cols + 'px'; }
  function desenha() {
    const P = vista.p; if (P) { if (P.ativo !== dono) return; P.vitimas(S.vit); P.poeRobo(S, bot); P.trilha(S.trail); return; }
    const g = cv.getContext('2d'), s = cv.width / (T.cols * 300), robo = () => { g.strokeStyle = 'rgba(255,91,20,.6)'; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); let up = true; for (const p of S.trail) { if (!p) { up = true; continue; } up ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); up = false; } g.stroke(); g.save(); g.translate(S.x, S.y); g.rotate(S.th); drawBot(g, bot, null); g.restore(); }, baixo = !S.sf.z && S.sf.tipo !== 'lad'; g.setTransform(s, 0, 0, s, 0, 0); board(g, T, tr, { bare: true, victims: S.vit, entre: baixo ? robo : null }); if (!baixo) robo();
  }
  function pinta() {
    if (!F) return; poe(); desenha(); fita.value = t; fita.style.setProperty('--p', t / F.dur * 100 + '%'); fita.setAttribute('aria-valuetext', relogio(t)); rel.textContent = relogio(t); agora.textContent = clock(Math.min(t, fimT ?? t));
    let u = null, n = 0; for (const e of F.e) { if (e.t > t + 1e-6) break; u = e; n++; } const p = u?.p ?? 0, f = u?.f ?? 0; pts.textContent = `${p} ${p === 1 ? 'ponto' : 'pontos'}`; fal.textContent = f ? `${f} ${f === 1 ? 'falha' : 'falhas'}` : 'Nenhuma falha';
    marca.forEach(([li, e], i) => { const on = e === u; if (li.classList.contains('on') !== on) { li.classList.toggle('on', on); if (on && toca) { const a = lista, y = li.offsetTop - a.offsetTop; if (y < a.scrollTop || y + li.offsetHeight > a.scrollTop + a.clientHeight) a.scrollTop = y - a.clientHeight / 2; } } li.classList.toggle('foi', e.t <= t); });
    const v = u && t - u.t < 1.8 && u.m !== 'Largada' ? u : null; fala.hidden = !v; if (v) { fala.textContent = v.m.replace('Falha de progresso: ', 'Falha: '); fala.className = 'v-fala ' + v.k; }
    lento.hidden = velocidade() >= 1; vel.value = String(velocidade()); play.textContent = toca ? 'Pausar' : t >= F.dur ? 'Ver de novo' : t ? 'Continuar' : 'Assistir';
  }
  // Uma rodada na tela: `f` é o filme já aberto, `tp` o tempo oficial dela.
  function toca_(f, tp) {
    F = f; const d = dado; T = f.sala && d.pista.room ? { ...d.pista, room: { ...d.pista.room, k: f.sala.k } } : d.pista; tr = trace(T); bot = d.bot; t = 0; toca = false; camera = null; nomeVel = 1; cam = 'segue'; fimT = tp; poeCam(); monta(); fita.max = F.dur; tot.textContent = relogio(F.dur); for (const e of F.e) if (e.k === 'bad' && e.m.startsWith('Falha de progresso')) e.k = 'falha'; prox.hidden = !F.e.some(e => e.k === 'falha');
    marcas.replaceChildren(...F.e.filter(e => e.k).map(e => h('i', { class: e.k, style: `left:${(e.t / F.dur * 100).toFixed(2)}%` })));
    marca = F.e.map(e => { const m = /^(.*?):.*?(\+\d+)$/.exec(e.m), li = h('li', { class: e.k }, h('button', { onclick: () => lance(e) }, h('i', {}, clock(e.t)), h('span', {}, m && e.k === 'ok' ? m[1].replace('Ladrilho de início', 'Início') : e.m), m && e.k === 'ok' ? h('b', {}, m[2]) : null)); return [li, e]; }); lista.replaceChildren(...marca.map(q => q[0])); lista.scrollTop = 0; if (visivel) liga();
  }
  const velocidade = () => camera ? .25 : nomeVel;
  function anda(a) { if (!toca || !visivel) return; const dt = ult ? Math.min(.1, (a - ult) / 1000) : 0; ult = a; const v = velocidade(); t = Math.min(F.dur, t + dt * v); if (camera && t >= camera) camera = null; vista.p?.segue(dt * Math.max(1, Math.sqrt(v))); if (t >= F.dur) { toca = false; camera = null; } pinta(); if (toca) requestAnimationFrame(anda); }
  function alterna() { if (toca) return para(); if (t >= F.dur) t = 0; toca = true; ult = 0; pinta(); requestAnimationFrame(anda); }
  function para() { toca = false; pinta(); }
  function vai(v) { t = Math.max(0, Math.min(F.dur, v)); camera = null; if (vista.p?.modo === 'segue') vista.p.camera('segue'); pinta(); }
  function quadro(n) { toca = false; vai((Math.round(t * QPS) + n) / QPS); }
  function lance(e) { vai(e.t - 1.6); camera = Math.min(F.dur, e.t + .8); if (!toca) { toca = true; ult = 0; requestAnimationFrame(anda); } if (innerWidth <= 1000) caixa.scrollIntoView({ block: 'center', behavior: 'smooth' }); pinta(); }
  { let a = null; caixa.onpointerdown = e => { if (e.target.closest('button')) return; a = [e.clientX, e.clientY, 0]; caixa.setPointerCapture(e.pointerId); }; caixa.onpointermove = e => { if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a = [e.clientX, e.clientY, a[2] + Math.abs(dx) + Math.abs(dy)]; if (vista.p?.modo === 'livre') vista.p.gira(dx, dy); }; caixa.onpointerup = () => { if (a && a[2] < 6 && F) alterna(); a = null; }; caixa.onpointercancel = () => { a = null; }; }
  function liga() { vista.liga().then(p => { if (!visivel || !F) return; cv.hidden = !!p; camB.hidden = !p; if (p && p.ativo !== dono) p.mostra(dono); if (p) { p.carrega(T, tr); p.vitimas(S?.vit || null); p.camera(cam); } else tam(); pinta(); }); }
  return {
    el, get tem() { return !!F; }, get dados() { return dado && { ...dado, t, toca, vez }; },
    /** d: { id, pista, bot, filme, equipe, lugar, pontos, tempo, falhas, chegou, rodadas }. Com três rodadas, o filme é { v: 2, r: [um de cada] }. */
    poe(d) {
      const l = d.filme?.v === 2 ? d.filme.r : [d.filme], fs = Array.isArray(l) ? l.slice(0, 3).map(abre) : [null]; if (!fs.length || fs.some(f => !f)) { toast('A gravação desta rodada está com defeito.'); return false; }
      const n = v => String(v).replace('.', ','), pl = (v, a, b) => `${n(v)} ${v === 1 ? a : b}`, rd = fs.length > 1 ? d.rodadas || [] : null; dado = d; quem.textContent = d.equipe; copia.hidden = !d.id;
      res.textContent = `${d.lugar ? d.lugar + 'º lugar. ' : ''}${rd ? 'Média de ' : ''}${pl(d.pontos, 'ponto', 'pontos')} em ${tempo(d.tempo)}, ${rd ? `${d.vitimas} de 9 vítimas` : d.falhas ? pl(d.falhas, 'falha', 'falhas') : 'sem falhas'}.${d.nota ? ' ' + d.nota : ''}`;
      const roda = i => { vez = i; [...rods.children].forEach((b, k) => b.setAttribute('aria-pressed', (k === i) + '')); toca_(fs[i], rd?.[i]?.tempo ?? d.tempo); };
      rods.hidden = !rd; rods.replaceChildren(...(rd ? fs.map((f, i) => h('button', { onclick: () => roda(i) }, `Rodada ${i + 1}`, h('small', {}, rd[i] ? `${pl(rd[i].pontos, 'ponto', 'pontos')}, ${pl(rd[i].vivas + rd[i].mortas, 'vítima', 'vítimas')}` : ''))) : [])); roda(0); return true;
    },
    show() { visivel = true; el.hidden = false; liga(); }, hide() { visivel = false; toca = false; el.hidden = true; vista.p?.solta(dono); }, resize() { if (!visivel || !F) return; if (vista.p) { if (vista.p.ativo === dono) vista.p.reenquadra(); } else tam(); pinta(); },
  };
}
