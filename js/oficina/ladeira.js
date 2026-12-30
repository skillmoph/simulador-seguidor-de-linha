// "Testar na ladeira": o robô montado numa subida de verdade, com o peso, o motor e o pneu de cada um. Mostra quem ganha: a ladeira, o motor ou a aderência.
import { PECAS, KITS } from './pecas.js';
import { dados, carga, passo, empurra, naLadeira, maximo, MU, ROTULO, G } from './fisica.js';
import { rodaAtual, trocaRodas } from './rodas.js';
import { analisa } from './monta.js';
const num = v => v.toFixed(1).replace('.', ','), CORRE = 300; // a subida ocupa um ladrilho
export const RODAS = { // notas de 1 a 5, para comparar
  borracha: { n: 'Borracha', d: 'A roda do kit. Serve para quase toda pista.', notas: [4, 4, 3, 3] }, silicone: { n: 'Silicone', d: 'É a roda que mais agarra na subida. Junta poeira e precisa de limpeza entre as rodadas.', notas: [5, 3, 1, 3] },
  plastico: { n: 'Plástico liso', d: 'Sem pneu. Patina na ladeira: boa para ver o que é falta de aderência.', notas: [1, 5, 5, 2] }, esteira: { n: 'Esteira', d: 'Encosta muito no chão e passa bem nos redutores. Na curva, arrasta e perde precisão.', notas: [4, 1, 4, 5] },
};
export function initLadeira({ h, P, som, toast, painel, barra, rotulos, usa }) {
  const op = { graus: 20, pot: 40 }; let l = [], a = null, kit = 'spike', s = null, raf = 0, t0 = 0, aberta = false, recado = null;
  const tg = () => Math.tan(op.graus * Math.PI / 180), alto = x => x <= 0 ? 0 : x >= CORRE ? CORRE * tg() : x * tg(), incl = x => x > 0 && x < CORRE ? Math.sin(op.graus * Math.PI / 180) : 0;
  const pose = x => { const b = a.bot, m = b.est ? b.est / 2 : 0, p = b.ap || -50, y = m ? (alto(x + m) + alto(x - m)) / 2 : alto(x), n = m ? (alto(x + m) - alto(x - m)) / (2 * m) : (alto(x) - alto(x + p)) / -p; return { h: m ? Math.max(y, alto(x) * .5 + y * .5) : y, nariz: n }; };
  const conta = mu => naLadeira(a.bot, op.graus, op.pot / 100, mu);
  const TIT = { sobe: ['Vai subir', 'bom'], lento: ['Vai subir devagar', 'aten'], fraco: ['Falta força', 'ruim'], desce: ['Vai descer de volta', 'ruim'], derrapa: ['Vai derrapar', 'ruim'], tomba: ['Vai tombar', 'ruim'], parado: ['Motor parado', ''] };
  function explica(r) {
    const reg = dados(a.bot).reg; if (r.res === 'derrapa') return `Falta aderência, não falta motor. ${reg ? 'Aumentar a velocidade' : 'Aumentar a potência'} não resolve.`; if (r.res === 'fraco' || r.res === 'desce') return r.puxa > r.parado ? 'Nem com 100% o motor dá conta. Use redução, roda menor ou um robô mais leve.' : 'O pneu agarra, mas o motor não tem força com esta potência. Aumente a potência ou use redução.';
    if (r.res === 'tomba') return 'O peso está atrás do apoio. Passe a central ou a bateria para a frente, ou desça o que está no alto.'; if (r.res === 'lento') return 'Sobe no limite. Com a bateria mais fraca, pode parar.'; return reg ? `O motor do ${KITS[kit].n} se corrige sozinho: ele usa mais força para manter a velocidade.` : 'No Arduino, a subida tira velocidade do motor. Se ele andar devagar no plano, aumente a potência na ladeira.';
  }
  const linha = (n, v, cor, frac, marca) => h('div', { class: 'ld-l' }, h('span', {}, n), h('b', { class: cor }, num(v) + ' N'), frac != null && h('i', {}, h('u', { class: cor, style: `width:${Math.min(100, frac * 100)}%` }), h('s', { style: `left:${Math.min(99, marca * 100)}%` })));
  let deQuem = null, com = {}; const comRoda = k => { if (deQuem !== l) { deQuem = l; com = {}; } if (!(k in com)) { const n = trocaRodas(l, kit, k), b = n && analisa(n, kit).bot; com[k] = b?.fi ? b : null; } return com[k]; }; // o mesmo robô com outra roda, de verdade
  function pinta() {
    if (!aberta) return; const r = conta(), at = rodaAtual(l, a), T = TIT[r.res], topo = Math.max(r.puxa * 1.9, Math.min(r.empurra, r.puxa * 4), r.agarra) * 1.05 || 1, ok = ['sobe', 'lento'].includes(r.res), mx = maximo(a.bot, Math.max(.05, op.pot / 100));
    const outras = Object.keys(RODAS).filter(k => k !== at && (kit !== 'ard' || k !== 'esteira')).map(k => { const b = k === 'esteira' ? null : comRoda(k); return [k, b ? naLadeira(b, op.graus, op.pot / 100).agarra : MU[k] * a.bot.fi.g / 1000 * G * Math.cos(op.graus * Math.PI / 180)]; });
    painel.replaceChildren(h('div', { class: 'bh' }, h('b', { class: T[1] }, recado?.t || T[0])), h('p', { class: 'hint' }, `${KITS[kit].n} com ${(ROTULO[at] || 'roda').toLowerCase()}, ${dados(a.bot).g} g. ${mx ? `Sobe até ${mx}°.` : 'Não sobe nem 1°.'}`),
      h('div', { class: 'ld' }, linha('A ladeira puxa', r.puxa, ''), linha('O motor empurra até', r.empurra, r.empurra * .98 > r.puxa ? 'bom' : 'ruim', r.empurra / topo, r.puxa / topo), linha('O pneu agarra', r.agarra, r.agarra > r.puxa ? 'bom' : 'ruim', r.agarra / topo, r.puxa / topo)), h('p', { class: 'ld-e' }, explica(r)),
      h('div', { class: 'ld-r' }, h('span', {}, ok ? 'Com outra roda' : r.res === 'derrapa' ? 'Troque a roda' : 'Outras rodas'), outras.map(([k, f]) => h('button', { onclick: () => troca(k) }, h('b', {}, RODAS[k].n), h('em', { class: f > r.puxa ? 'bom' : 'ruim' }, `agarra ${num(f)} N`)))));
    const v = (n, id, min, max, st, u) => { const o = h('output', {}, op[id] + u); return h('label', {}, h('span', {}, n), h('input', { type: 'range', min, max, step: st, value: op[id], 'aria-label': n, oninput: e => { op[id] = +e.target.value; o.textContent = op[id] + u; recado = null; if (id === 'graus' && s) para(); desenha(); pintaP(); } }), o); };
    barra.replaceChildren(v('Inclinação', 'graus', 0, 40, 1, '°'), v(dados(a.bot).reg ? 'Velocidade' : 'Potência', 'pot', 5, 100, 5, '%'), h('button', { class: s ? '' : 'go', onclick: () => s ? para() : solta() }, s ? 'Parar' : 'Soltar na ladeira')); setas();
  }
  let fila = 0; const pintaP = () => { cancelAnimationFrame(fila); fila = requestAnimationFrame(() => { const f = document.activeElement?.getAttribute?.('aria-label'); pinta(); if (f) barra.querySelector(`[aria-label="${f}"]`)?.focus(); }); }; // o controle que está sendo arrastado não pode sumir
  function troca(k) { const n = trocaRodas(l, kit, k); if (!n) return toast(k === 'esteira' ? 'Neste robô não achei lugar para a esteira. Monte com duas rodas dentadas do mesmo lado.' : 'Essa roda não cabe neste lugar.'); som.toca('encaixa', 14); recado = null; para(); usa(n); }
  // ---- cena ----
  const x0 = () => 165; function desenha() { const x = s ? s.x : x0(), q = pose(x); P()?.ladeira?.({ l, kit, graus: op.graus, x, h: q.h, nariz: q.nariz, roda: s ? s.o : 0, R: a.bot.roda / 2 }); setas(); }
  function setas() {
    const p = P(); if (!p || !aberta) return rotulos.replaceChildren(); const r = conta(), x = s ? s.x : x0(); if (s && (x < 20 || x > CORRE - 10)) return rotulos.replaceChildren(); const c = Math.cos(op.graus * Math.PI / 180), n = Math.sin(op.graus * Math.PI / 180), onde = (dx, y) => p.naLadeiraEm(x + dx * c - y * n, alto(x) + dx * n + y * c), seta = (de, para_, cls, t, lado) => { const [x1, y1] = de, [x2, y2] = para_, L = Math.hypot(x2 - x1, y2 - y1), g = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return [h('i', { class: 'ld-s ' + cls, style: `transform:translate(${x1}px,${y1}px) rotate(${g}deg);width:${L}px` }), h('span', { class: 'ld-t ' + cls, style: `transform:translate(${(lado < 0 ? x2 : x2)}px,${y2 + (lado < 0 ? 16 : 14)}px) translate(-50%,0)` }, t)]; }, k = 70 / Math.max(r.puxa, r.agarra, .5);
    const b = a.bot, tras = -(b.corpo - b.fr) - 14, frente = b.fr + 6; rotulos.replaceChildren(...(op.graus ? seta(onde(tras, 46), onde(tras - 24 - r.puxa * k, 46), 'pu', `A ladeira puxa ${num(r.puxa)} N`, -1) : []), ...seta(onde(frente, 6), onde(frente + 24 + r.agarra * k, 6), 'ag', `O pneu agarra ${num(r.agarra)} N`, 1));
  }
  function solta() { const b = a.bot; if (!a.pronto) return toast('Termine a montagem antes: ela ainda tem coisa faltando.'); s = { x: -Math.max(60, (b.est || 0) / 2 + 30), v: 0, r: 0, o: 0, t: 0, parou: 0, pat: 0, max: -999 }; recado = null; t0 = 0; som.toca('pega'); pinta(); barra.closest('.of')?.querySelector('.of-a')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); raf = requestAnimationFrame(anda); }
  function anda(t) {
    if (!s || !aberta) return; const b = a.bot, f = dados(b), W = f.g / 1000 * G; let dt = t0 ? Math.min(.05, (t - t0) / 1000) : 0; t0 = t; const V = Math.PI * b.roda * (b.rpm || 180) / 60;
    for (; dt > 0; dt -= 1 / 240) { const q = pose(s.x), N = carga(b, q.nariz), fr = N / W, ap = b.ap || -50, c = b.est ? (incl(s.x + b.est / 2) + incl(s.x) + incl(s.x - b.est / 2)) / 3 * W : (incl(s.x) * fr + incl(s.x + ap) * (1 - fr)) * W, r = passo({ V, reg: f.reg, T: empurra(b, 1), lim: f.mu * N, m: f.g / 1000 }, op.pot / 100, c, s.v, s.r, 1 / 240); [s.v, s.r] = r; s.x += s.v / 240; s.o += s.r / 240; s.t += 1 / 240; if (r[2]) s.pat += 1 / 240; if (s.x > s.max + 2) { s.max = s.x; s.parou = 0; } else s.parou += 1 / 240; if (s.x < -140) { s.x = -140; s.v = Math.max(0, s.v); } }
    const tomba = conta().res === 'tomba' && s.x > 60; som.motor?.(Math.abs(s.r / V) * 60, Math.abs(s.r / V) * 60, kit); desenha();
    if (s.x > CORRE + 40) return fim('Subiu em ' + num(s.t) + ' s', 'encaixa'); if (tomba) return fim('Tombou para trás', 'cai'); if (s.parou > 2.2 || s.t > 14) return fim(s.pat > .8 ? 'Derrapou: a roda gira e o robô não sobe' : s.v < -5 ? 'Desceu de volta: faltou força' : 'Parou: faltou força', 'cai'); raf = requestAnimationFrame(anda);
  }
  function fim(t, q) { recado = { t }; som.motor?.(0, 0); som.toca(q); toast(t); const x = s.x; s = null; void x; pinta(); setTimeout(() => { if (aberta && !s) desenha(); }, 1400); }
  function para() { cancelAnimationFrame(raf); if (s) som.motor?.(0, 0); s = null; if (aberta) { desenha(); pinta(); } }
  return { abre(m, an, k) { l = m; a = an; kit = k; aberta = true; recado = null; s = null; desenha(); pinta(); }, muda(m, an) { if (!aberta) return; l = m; a = an; desenha(); pinta(); }, fecha() { cancelAnimationFrame(raf); if (s) som.motor?.(0, 0); s = null; aberta = false; rotulos.replaceChildren(); P()?.ladeira?.(null); }, get aberta() { return aberta; }, setas, op };
}
