// Atividade "Montar robô": o carro Arduino montado peça por peça, no padrão do simulador.
// O manual de montagem é o do próprio simulador (oficina/manual.js); o roteiro dos 10 passos
// segue o do RoboKit, que é o que o André mandou trazer para dentro do projeto.
import { criaOficina } from '../oficina/oficina.js';
import { PRONTOS, ROBOKIT } from '../oficina/prontos.js';
import { passosDe } from '../oficina/manual.js';
import { PECAS } from '../oficina/pecas.js';
import { planta } from '../lab.js';

// O roteiro do trilho é o próprio manual do simulador, montado para o kit que a pessoa escolheu:
// cada passo com o nome da peça que entra (ou o título do passo de fiação). Assim todos os kits
// (SPIKE, EV3, Arduino e RoboKit) aparecem no mesmo formato guiado.
const listaDe = kit => kit === 'ard' ? ROBOKIT : PRONTOS[kit];
function passosDoKit(kit) {
  const L = listaDe(kit) || [];
  return passosDe(kit, L).map(s => s.tipo === 'fios'
    ? { t: s.tit || 'Ligar os fios', d: s.dica || 'Cada fio no pino certo.', fim: Math.max(...s.is) + 1 }
    : { t: s.is.map(i => PECAS[L[i].t].n).filter((v, i, a) => a.indexOf(v) === i).join(' + '), d: 'Pegue a peça na mesa e encaixe no lugar dela.', fim: Math.max(...s.is) + 1 });
}

export function initRobo({ h, $, ls, toast, dialog, shut, usaRobo }) {
  const root = $('#v-robo');
  let ofi = null, robô = null, montado = false;

  let PASSOS = passosDoKit('ard'), kitAtual = 'ard';
  const passoAtual = h('b', { class: 'rb-atual' }, `Passo 1 de ${PASSOS.length}`);
  const trilho = h('ol', { class: 'rb-passos' });
  const pintaTrilho = () => trilho.replaceChildren(...PASSOS.map((p, i) => h('li', { class: 'rb-passo', 'data-i': i }, h('span', { class: 'rb-n' }, String(i + 1).padStart(2, '0')), h('div', {}, h('b', {}, p.t), h('p', {}, p.d)))));
  pintaTrilho();
  const cena = h('div', { class: 'rb-cena' });
  root.append(
    h('header', { class: 'rb-h' }, h('div', {}, h('h1', {}, 'Montar robô'), h('p', {}, 'Monte o carro seguidor de linha peça por peça, em 3D. O robô que você montar aqui é o mesmo que treina nas pistas.'))),
    h('div', { class: 'rb-grade' }, h('aside', { class: 'rb-lado', 'aria-label': 'Passos da montagem' }, passoAtual, trilho), cena),
  );

  function marca(b) {
    if (!b) return;
    if (b.kit && b.kit !== kitAtual) { kitAtual = b.kit; PASSOS = passosDoKit(b.kit); pintaTrilho(); }
    const ok = !b.falta, antes = !!robô && !robô.falta;
    robô = b;
    if (ok && !antes) usaRobo?.(b); // montou: o carro já é o robô do treino, sem botão
    const pecas = b.pecas || [], n = pecas.length, total = (listaDe(kitAtual) || []).length;
    const feito = PASSOS.map(p => n >= p.fim);
    const passo = ok ? PASSOS.length - 1 : Math.max(0, feito.findIndex(f => !f) < 0 ? PASSOS.length - 1 : feito.findIndex(f => !f));
    passoAtual.textContent = ok ? `Robô montado · ${PASSOS.length} de ${PASSOS.length}` : `Passo ${passo + 1} de ${PASSOS.length} · ${n} de ${total} peças`;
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
    // A seção abre sempre na galeria dos kits, mesmo com robô salvo. O robô salvo continua
    // guardado e volta a ser usado assim que a pessoa termina uma montagem.
    return ofi.abre({ kit: 'ard', pecas: [] }, true).then(() => { marca(ofi.analise?.bot); });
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
