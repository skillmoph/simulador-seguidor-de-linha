// Conectar o robô ao computador, como nos aplicativos de cada kit. Vale até fechar a página.
import { som } from './som.js';
const KEY = 'obr.con', ler = () => { try { return new Set((sessionStorage.getItem(KEY) || '').split(',').filter(Boolean)); } catch { return new Set(); } }, liga = ler();
const guarda = () => { try { sessionStorage.setItem(KEY, [...liga].join()); } catch { } };
export const conectado = k => liga.has(k), desconecta = k => { liga.delete(k); guarda(); };
export const NOMEC = { spike: 'hub', ev3: 'bloco EV3', ard: 'Arduino' };
const T = { spike: { t: 'Conectar o hub', b: 'Procurando hubs por Bluetooth', n: 'Hub do simulador', d: 'SPIKE Prime, bateria em 87%', p: ['Aperte o botão do hub até a luz acender.', 'Deixe o Bluetooth do computador ou do celular ligado.'] }, ev3: { t: 'Conectar o EV3', b: 'Procurando blocos pelo cabo USB e pelo Bluetooth', n: 'EV3 do simulador', d: 'Cartão com MicroPython, bateria em 7,9 V', p: ['Ligue o bloco pelo botão do meio.', 'Coloque o cartão com o MicroPython antes de ligar.'] } };
const espera = ms => new Promise(ok => setTimeout(ok, ms));
/** Abre a tela de conexão. Devolve true quando conecta e false se a pessoa fechar. */
export function conectar(k, { h, dialog, shut }) {
  return new Promise(ok => {
    let fim = false; const pronto = r => { if (fim) return; fim = true; if (r) { liga.add(k); guarda(); som.toca('conecta', 20); } shut(); ok(r); };
    if (k === 'ard') { const d = dialog(h('form', { onsubmit: e => { e.preventDefault(); pronto(true); } }, h('h2', {}, 'Escolher a placa'), h('p', { class: 'hint' }, 'Como na IDE do Arduino: diga qual é a placa e em que porta USB ela está.'), h('label', {}, 'Placa', h('select', {}, h('option', {}, 'Arduino Uno'))), h('label', {}, 'Porta', h('select', {}, h('option', {}, 'COM3 (Arduino Uno)'))), h('div', { class: 'acts' }, h('button', { type: 'button', onclick: () => pronto(false) }, 'Cancelar'), h('button', { class: 'go' }, 'Conectar')))); d.addEventListener('close', () => { if (!fim) { fim = true; ok(false); } }, { once: true }); return; }
    const c = T[k], lista = h('div', { class: 'cnl' }, h('p', { class: 'cnp' }, h('i', { class: 'cnr' }), c.b)), d = dialog(h('div', { class: 'f cn' }, h('h2', {}, c.t), h('ul', {}, c.p.map(x => h('li', {}, x))), lista, h('div', { class: 'acts' }, h('button', { onclick: () => pronto(false) }, 'Cancelar')))); d.addEventListener('close', () => { if (!fim) { fim = true; ok(false); } }, { once: true });
    espera(850).then(() => { if (fim) return; som.toca('tecla'); const b = h('button', { class: 'cnh', onclick: async () => { b.disabled = true; b.lastChild.textContent = 'Conectando…'; await espera(620); pronto(true); } }, h('span', {}, h('b', {}, c.n), h('small', {}, c.d)), h('em', {}, 'Conectar')); lista.replaceChildren(b); b.focus(); });
  });
}
