// Atividade "Montar robô": o carro Arduino montado peça por peça, no padrão do simulador.
// O manual de montagem é o do próprio simulador (oficina/manual.js); o roteiro dos 10 passos
// segue o do RoboKit, que é o que o André mandou trazer para dentro do projeto.
import { criaOficina } from '../oficina/oficina.js';
import { PRONTOS, ROBOKIT } from '../oficina/prontos.js';
import { planta } from '../lab.js';

const PASSOS = [
  ['Peças', 'Confira tudo o que vem no kit antes de começar: chassi, motores, driver, placa, sensores e bateria.'],
  ['Motores e rodas', 'Prenda os dois motores TT no chassi e encaixe as rodas.'],
  ['Pilhas e chassi', 'Monte a base e o suporte de energia.'],
  ['Driver dos motores', 'O driver recebe a força da bateria e as ordens da placa.'],
  ['Controlador', 'A placa Arduino UNO vai em cima, com a protoboard para as ligações.'],
  ['Sensores', 'Os sensores de linha vão embaixo, olhando o chão; o ultrassônico vai na frente.'],
  ['Energia', 'Ligue a chave, o LED e o buzzer no circuito de alimentação.'],
  ['Fiação', 'Cada sensor e cada motor ligado no pino certo da placa.'],
  ['Código', 'O programa do seguidor de linha, pronto para rodar.'],
  ['Dirigir', 'Leve o robô para a pista e treine.'],
];

export function initRobo({ h, $, ls, toast, dialog, shut, usaRobo }) {
  const root = $('#v-robo');
  let ofi = null, robô = null, montado = false;

  const passoAtual = h('b', { class: 'rb-atual' }, 'Passo 1 de 10');
  const trilho = h('ol', { class: 'rb-passos' }, PASSOS.map(([t, d], i) => h('li', { class: 'rb-passo', 'data-i': i }, h('span', { class: 'rb-n' }, String(i + 1).padStart(2, '0')), h('div', {}, h('b', {}, t), h('p', {}, d)))));
  const cena = h('div', { class: 'rb-cena' });
  const usar = h('button', { class: 'go', disabled: true, onclick: () => {
    if (!robô) return;
    usaRobo?.(robô);
    toast('Robô montado salvo. Ele já está no treino.');
    location.hash = 'programar';
  } }, 'Usar este robô no treino');

  root.append(
    h('header', { class: 'rb-h' }, h('div', {}, h('h1', {}, 'Montar robô'), h('p', {}, 'Monte o carro seguidor de linha peça por peça, em 3D. O robô que você montar aqui é o mesmo que treina nas pistas.')), h('div', { class: 'rb-acoes' }, usar)),
    h('div', { class: 'rb-grade' }, h('aside', { class: 'rb-lado', 'aria-label': 'Passos da montagem' }, passoAtual, trilho), cena),
  );

  function marca(b) {
    if (!b) return;
    robô = b;
    const ok = !b.falta;
    usar.disabled = !ok;
    usar.textContent = ok ? 'Usar este robô no treino' : 'Termine a montagem para treinar';
    const pecas = b.pecas || [], n = pecas.length, total = ROBOKIT.length;
    const tem = (...ts) => pecas.some(q => ts.includes(q.t));
    const conta = t => pecas.filter(q => q.t === t).length;
    const feito = [n > 0, tem('tt') && tem('r65') && tem('boba'), tem('pilha'), tem('l298', 'tb', 'drv', 'mx'), tem('uno'), conta('tcs') >= 3 && tem('hc') && tem('sv'), n >= total, ok, ok, ok];
    const passo = ok ? 9 : Math.max(0, feito.findIndex(f => !f) < 0 ? 9 : feito.findIndex(f => !f));
    passoAtual.textContent = ok ? 'Robô montado · 10 de 10' : `Etapa ${passo + 1} de 10 · ${n} de ${total} peças no lugar`;
    [...trilho.children].forEach((li, i) => { li.classList.toggle('on', i === passo); li.classList.toggle('feito', !!feito[i] && i !== passo); });
  }

  function abre() {
    if (ofi) return Promise.resolve();
    try { localStorage.setItem('obr.guia.robo', 'ard'); } catch { }
    ofi = criaOficina({ h, toast, dialog, shut, planta, chaveG: 'obr.guia.robo',
      programar: () => { location.hash = 'programar'; },
      muda: b => marca(b),
    });
    cena.append(ofi.el);
    const salvo = (ls.get('lab') || {}).bot;
    const pronto = salvo?.kit === 'ard' && salvo?.pecas?.length;
    return ofi.abre(pronto ? { kit: 'ard', pecas: salvo.pecas } : { kit: 'ard', pecas: [] }, !pronto).then(() => {
      marca(ofi.analise?.bot);
      const semKit = () => [...cena.querySelectorAll('button')].filter(b => /Trocar de kit/i.test(b.textContent || '')).forEach(b => { b.hidden = true; });
      semKit(); new MutationObserver(semKit).observe(cena, { childList: true, subtree: true });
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
