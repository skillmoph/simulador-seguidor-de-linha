// Atividade "Montar robô": o carro Arduino montado peça por peça, no padrão do simulador.
// O manual de montagem é o do próprio simulador (oficina/manual.js); o roteiro dos 10 passos
// segue o do RoboKit, que é o que o André mandou trazer para dentro do projeto.
import { criaOficina } from '../oficina/oficina.js';
import { ROBOKIT } from '../oficina/prontos.js';
import { passosDe } from '../oficina/manual.js';
import { PECAS } from '../oficina/pecas.js';
import { planta } from '../lab.js';

// O roteiro do trilho é o próprio manual do simulador: cada passo com o nome da peça que entra
// (ou o título do passo de fiação). Assim o trilho e a bancada falam a mesma língua.
const PASSOS = passosDe('ard', ROBOKIT).map(s => s.tipo === 'fios'
  ? { t: s.tit || 'Ligar os fios', d: s.dica || 'Cada fio no pino certo.', fim: Math.max(...s.is) + 1 }
  : { t: s.is.map(i => PECAS[ROBOKIT[i].t].n).filter((v, i, a) => a.indexOf(v) === i).join(' + '), d: 'Pegue a peça na mesa e encaixe no lugar dela.', fim: Math.max(...s.is) + 1 });

export function initRobo({ h, $, ls, toast, dialog, shut, usaRobo }) {
  const root = $('#v-robo');
  let ofi = null, robô = null, montado = false;

  const passoAtual = h('b', { class: 'rb-atual' }, `Passo 1 de ${PASSOS.length}`);
  const trilho = h('ol', { class: 'rb-passos' }, PASSOS.map((p, i) => h('li', { class: 'rb-passo', 'data-i': i }, h('span', { class: 'rb-n' }, String(i + 1).padStart(2, '0')), h('div', {}, h('b', {}, p.t), h('p', {}, p.d)))));
  const cena = h('div', { class: 'rb-cena' });
  const outro = h('button', { class: 'rb-outro', onclick: () => { if (!ofi) return; ofi.escolhe(); } }, 'Montar outro robô');
  const usar = h('button', { class: 'go', disabled: true, onclick: () => {
    if (!robô) return;
    usaRobo?.(robô);
    toast('Robô montado salvo. Ele já está no treino.');
    location.hash = 'programar';
  } }, 'Usar este robô no treino');

  root.append(
    h('header', { class: 'rb-h' }, h('div', {}, h('h1', {}, 'Montar robô'), h('p', {}, 'Monte o carro seguidor de linha peça por peça, em 3D. O robô que você montar aqui é o mesmo que treina nas pistas.')), h('div', { class: 'rb-acoes' }, outro, usar)),
    h('div', { class: 'rb-grade' }, h('aside', { class: 'rb-lado', 'aria-label': 'Passos da montagem' }, passoAtual, trilho), cena),
  );

  function marca(b) {
    if (!b) return;
    robô = b;
    const ok = !b.falta;
    usar.disabled = !ok;
    usar.textContent = ok ? 'Usar este robô no treino' : 'Termine a montagem para treinar';
    const pecas = b.pecas || [], n = pecas.length;
    const feito = PASSOS.map(p => n >= p.fim);
    const passo = ok ? PASSOS.length - 1 : Math.max(0, feito.findIndex(f => !f) < 0 ? PASSOS.length - 1 : feito.findIndex(f => !f));
    passoAtual.textContent = ok ? `Robô montado · ${PASSOS.length} de ${PASSOS.length}` : `Passo ${passo + 1} de ${PASSOS.length} · ${n} de ${ROBOKIT.length} peças`;
    [...trilho.children].forEach((li, i) => { li.classList.toggle('on', i === passo); li.classList.toggle('feito', !!feito[i] && i !== passo); });
  }

  function abre() {
    const nova = !ofi;
    if (nova) {
    try { localStorage.setItem('obr.guia.robo', 'ard'); } catch { }
    ofi = criaOficina({ h, toast, dialog, shut, planta, chaveG: 'obr.guia.robo',
      programar: () => { location.hash = 'programar'; },
      muda: b => marca(b),
    });
    cena.append(ofi.el);
    }
    const salvo = (ls.get('lab') || {}).bot;
    const pronto = salvo?.kit === 'ard' && salvo?.pecas?.length;
    return ofi.abre(pronto ? { kit: 'ard', pecas: salvo.pecas } : { kit: 'ard', pecas: [] }, !pronto).then(() => {
      marca(ofi.analise?.bot);
      // O robô salvo abre na vitrine. A escolha dos kits tem que estar sempre a um toque:
      // o botão de trocar de kit vira "Montar outro robô" e fica em destaque (não apaga o salvo).
      const outros = () => [...cena.querySelectorAll('button')].filter(b => /Trocar de kit|Montar outro robô/i.test(b.textContent || '')).forEach(b => { if (b.textContent !== 'Montar outro robô') b.textContent = 'Montar outro robô'; b.hidden = false; b.classList.add('go'); });
      outros(); new MutationObserver(outros).observe(cena, { childList: true, subtree: true, characterData: true });
    });
  }

  return {
    show() {
      root.hidden = false;
      abre().catch(e => { console.warn(e); toast('A bancada 3D não abriu. Confira a internet e tente de novo.'); });
    },
    hide() { if (ofi) ofi.fecha(); },
    resize() { ofi?.resize(); },
  };
}
