// Primeiros passos: cinco missões curtas, com robô pronto, para quem nunca programou um robô. Cada kit guarda o seu progresso.
import { initLab } from './lab.js';
import { MISSOES } from './passos_dados.js';
import { PASSOS } from './oficina/exemplos.js';
const KIT = { spike: 'SPIKE Prime', ev3: 'EV3', ard: 'Arduino' };
export function initPassos({ h, $, ls, toast, dialog, shut, clock, conta }) {
  const root = $('#v-passos'), ed = h('div', { class: 'lab' }), topo = h('section', { class: 'ps', 'aria-label': 'Missão' }), clone = o => JSON.parse(JSON.stringify(o));
  // g: { kit, i: missão aberta, feito: { kit: [ids] }, prog: { 'kit.id': blocos } }
  const g = Object.assign({ kit: 'spike', i: 0, feito: {}, prog: {} }, ls.get('passos')), salva = () => ls.set('passos', g), m = () => MISSOES[g.i], feitas = () => g.feito[g.kit] || [], chave = () => g.kit + '.' + m().id, inicial = () => clone(PASSOS[g.kit][g.i].ini);
  let dica = -1, lab = null;
  root.append(h('div', { class: 'ps-h' }, h('div', {}, h('h1', {}, 'Primeiros passos'), h('p', { class: 'how' }, 'Cinco missões curtas. O robô já vem montado: você só programa e aperta Rodar.')), h('div', { class: 'seg', role: 'group', 'aria-label': 'Kit' }, Object.entries(KIT).map(([k, n]) => h('button', { 'data-k': k, onclick: () => { if (k !== g.kit) vai(g.i, k); } }, n)))), ed);
  function vai(i, k = g.kit) { if (lab) { if (!lab.parado) lab.resize(); g.prog[chave()] = lab.blocos; } g.kit = k; g.i = i; dica = -1; salva(); abre(g.prog[chave()] || inicial()); scrollTo({ top: 0, behavior: 'smooth' }); }
  // na tela estreita, a missão vem antes dos blocos
  const lugar = () => { const t = root.querySelector('.test > .bar'); if (!t) return; if (innerWidth <= 1000) { if (topo.nextSibling !== ed) root.insertBefore(topo, ed); } else if (topo.parentNode !== t) t.append(topo); };
  function abre(ws) { lab.abre({ bot: lab.robo(g.kit), ws: clone(ws), tidy: true }); pinta(); }
  function pinta() {
    const q = m(), ds = q.dicas[g.kit]; root.querySelectorAll('.ps-h button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.k === g.kit) + ''));
    topo.replaceChildren(h('ol', { class: 'ps-n' }, MISSOES.map((x, i) => h('li', {}, h('button', { class: feitas().includes(x.id) ? 'ok' : '', 'aria-current': i === g.i ? 'step' : null, 'aria-label': `Missão ${i + 1}: ${x.n}${feitas().includes(x.id) ? ', cumprida' : ''}`, onclick: () => i !== g.i && vai(i) }, String(i + 1))))),
      h('h2', {}, q.n), h('p', {}, q.o), h('p', { class: 'hint' }, `Você aprende a ${q.aprende}.`), ...(dica >= 0 ? [h('ol', { class: 'ps-d', 'aria-live': 'polite' }, ds.slice(0, dica + 1).map(t => h('li', {}, t)))] : []),
      h('div', { class: 'ps-b' }, dica < ds.length - 1 ? h('button', { onclick: () => { dica++; conta?.('passos.dica'); pinta(); } }, dica < 0 ? 'Preciso de uma dica' : 'Mais uma dica') : h('button', { onclick: solucao }, 'Ver uma solução'), h('button', { onclick: () => dialog(h('div', { class: 'f' }, h('h2', {}, 'Recomeçar esta missão?'), h('p', {}, 'Os blocos voltam para o começo. As outras missões não mudam.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'), h('button', { class: 'go', onclick: () => { shut(); delete g.prog[chave()]; salva(); abre(inicial()); } }, 'Recomeçar')))) }, 'Recomeçar')));
  }
  const solucao = () => dialog(h('div', { class: 'f' }, h('h2', {}, 'Ver uma solução?'), h('p', {}, 'Os seus blocos dão lugar a uma solução que funciona. Rode, veja o robô andar e depois mude os números para entender cada um.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Vou tentar mais'), h('button', { class: 'go', onclick: () => { shut(); conta?.('passos.solucao'); abre(PASSOS[g.kit][g.i].sol); } }, 'Ver a solução'))));
  function acabou(S) {
    const chegou = S.result === 'chegou', f = S.score.falhas; if (!chegou || f) return toast(chegou ? 'Quase! O robô chegou, mas falhou no caminho. Tente sem nenhuma falha.' : 'Ainda não foi. Veja onde o robô saiu e mude um bloco por vez.');
    const nova = !feitas().includes(m().id); if (nova) { g.feito[g.kit] = [...feitas(), m().id]; conta?.('passos.' + m().id); } g.prog[chave()] = lab.blocos; salva(); pinta(); const fim = MISSOES.every(x => feitas().includes(x.id)), prox = MISSOES.findIndex((x, i) => i > g.i && !feitas().includes(x.id)), ir = prox >= 0 ? prox : MISSOES.findIndex(x => !feitas().includes(x.id));
    dialog(h('div', { class: 'f ps-f' }, h('h2', {}, fim ? 'Você terminou os primeiros passos' : `Missão ${g.i + 1} cumprida`), h('p', {}, fim ? `Seu robô anda, vira, segue a linha, lê o verde e desvia. É o que a prova da OBR pede na pista.` : `Em ${clock(S.time)}, sem nenhuma falha.`),
      fim ? h('div', { class: 'stack' }, h('button', { class: 'go', onclick: () => { shut(); location.hash = 'programar'; } }, 'Montar e programar o meu robô'), h('button', { onclick: () => { shut(); location.hash = 'desafio'; } }, 'Conhecer o Desafio da semana'), h('button', { onclick: () => { shut(); location.hash = 'montar'; } }, 'Montar uma pista')) : null,
      h('div', { class: 'acts' }, h('button', { onclick: shut }, fim ? 'Fechar' : 'Ficar aqui'), fim ? null : h('button', { class: 'go', onclick: () => { shut(); vai(ir); } }, `Ir para a missão ${ir + 1}`))));
  }
  return {
    show() { if (!lab) { lab = initLab({ h, $, ls, toast, dialog, shut, clock, etapa: () => 'estadual', root: ed, chave: 'passos.lab', current: () => ({}), missao: { arena: () => m().pista, kit: () => g.kit, inicio: () => inicial(), topo, acabou } }); lugar(); lab.show(); abre(g.prog[chave()] || inicial()); return; } pinta(); lugar(); lab.show(); },
    hide() { if (!lab) return; g.prog[chave()] = lab.blocos; salva(); lab.hide(); }, resize() { lugar(); lab?.resize(); }, get novo() { return !ls.get('passos'); },
  };
}
