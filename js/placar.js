// Placar da rodada, no estilo de transmissão: tempo, pontos, o que já valeu e o que vem agora.
import { calc, cpPts } from './score.js';
const NOME = { obst: ['Obstáculo', 20], gang: ['Gangorra', 20], gap: ['Gap', 10], lomb: ['Redutor', 10], rampa: ['Rampa', 10], inter: ['Interseção', 10], beco: ['Beco sem saída', 10] };
export function placar(h, clock, { linhas = 6 } = {}) {
  const t = h('p', { class: 'pl-t' }, '0:00'), p = h('p', { class: 'pl-p' }, '0 pontos'), f = h('p', { class: 'pl-f' }, 'Nenhuma falha'), l = h('ol', { class: 'pl-l' }), el = h('div', { class: 'placar' }, h('div', { class: 'pl-c' }, t, h('div', {}, p, f)), l); let ass = '';
  const prox = S => { for (let i = Math.max(1, S.i ?? 0); i < S.steps.length; i++) { const s = S.steps[i]; if (S.done.has(i) || s.room) continue; if (s.items.length) return [NOME[s.items[0]][0], 'até +' + NOME[s.items[0]][1]]; if (s.cp) { const c = S.sections.find(q => q.i === i); if (c) return [`Checkpoint ${S.sections.indexOf(c) + 1}`, 'até +' + c.n * cpPts(S.att)]; } if (i === S.steps.length - 1) return ['Chegada', 'até +' + Math.max(0, 60 - 5 * S.score.falhas)]; } return null; };
  return { el, zera() { ass = ''; t.textContent = '0:00'; p.textContent = '0 pontos'; f.textContent = 'Nenhuma falha'; l.replaceChildren(); }, mostra(S) {
    const n = calc(S.score).total, q = S.score.falhas; t.textContent = clock(S.time); p.textContent = `${n} ${n === 1 ? 'ponto' : 'pontos'}`; f.textContent = q ? `${q} ${q === 1 ? 'falha' : 'falhas'}` : 'Nenhuma falha';
    const nx = S.over || !S.time ? null : prox(S), a = S.log.length + (nx?.[0] || '') + S.over; if (a === ass) return; ass = a;
    const it = S.log.filter(e => e.m !== 'Largada').map(e => { const m = /^(.*?):.*?(\+\d+|×1,[13])$/.exec(e.m); return m && e.k === 'ok' ? h('li', {}, h('span', {}, m[1].replace('Ladrilho de início', 'Início')), h('b', {}, m[2])) : h('li', { class: e.k }, h('span', {}, e.m)); });
    l.replaceChildren(...it.slice(-linhas), ...(nx ? [h('li', { class: 'agora', 'aria-current': 'step' }, h('span', {}, nx[0]), h('b', {}, nx[1]))] : []));
  } };
}
