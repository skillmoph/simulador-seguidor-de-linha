// Painel "Regra da prova", em Montar: escolhe etapa e nível e mostra o que está fora da regra. Só avisa; nunca impede.
import { TILES, tileOf } from './tiles.js';
import { avisosLugar, foraDaPista, foraDaRegra, folgar, NOMEP, GAPMAX } from './regra.js';
import { go, ports, lerK } from './engine.js';
export function initProva({ h, $, ls, toast, pista, etapa, poeEtapa, commit, escolhe, escolhido, celular, encaixa, mudou, criar, abriu }) {
  const s = { nivel: 1, livre: false, ...ls.get('prova', {}) }, deixa = new Set(), P = () => ({ etapa: etapa(), nivel: s.nivel }); let l = [], aberto = !celular();
  const marca = a => a.cell + a.k + (pista().cells[a.cell]?.t || ''), guarda = () => ls.set('prova', { nivel: s.nivel, livre: s.livre });
  const nome = () => s.livre ? 'Livre' : `${NOMEP[etapa()][0].toUpperCase() + NOMEP[etapa()].slice(1)}, nível ${s.nivel}`;
  const calcula = () => { l = s.livre || !Object.keys(pista().cells).length ? [] : [...foraDaPista(pista(), P()), ...avisosLugar(pista(), P())].filter(a => !deixa.has(marca(a))); };
  const seg = (r, op, v, f) => h('div', { class: 'seg', role: 'group', 'aria-label': r }, op.map(([k, n]) => h('button', { 'aria-pressed': (k === v) + '', onclick: () => { f(k); guarda(); mudou(); } }, n)));
  // a sala do nível 2 tem a barreira de 6 cm; a do nível 1, borda baixa
  const outra = () => !s.livre && pista().room && (pista().room.n === 2) !== (s.nivel === 2);
  const poeSala = () => { if (!outra()) return; const dois = s.nivel === 2; commit(() => { if (dois) pista().room.n = 2; else delete pista().room.n; }); toast(dois ? 'A sala de resgate ganhou a barreira de 6 cm do nível 2. Use Desfazer para voltar.' : 'A sala de resgate ficou com a borda baixa do nível 1. Use Desfazer para voltar.'); };
  function painel() {
    const sala = outra(), el = $('#regra'), n = l.length + (sala ? 1 : 0), d = h('details', { open: aberto, ontoggle: e => { if (aberto !== e.target.open) { aberto = e.target.open; painel(); abriu(); } } }, h('summary', {}, h('b', {}, aberto || !celular() ? 'Regra da prova' : nome()), h('small', {}, nome()), n > 0 && h('i', { 'aria-label': n === 1 ? '1 aviso' : n + ' avisos' }, n)),
      h('div', { class: 'rg-c' }, seg('Etapa', [['estadual', 'Regional'], ['nacional', 'Nacional'], ['livre', 'Livre']], s.livre ? 'livre' : etapa(), k => { s.livre = k === 'livre'; if (!s.livre) poeEtapa(k); }), !s.livre && seg('Nível', [[1, 'Nível 1'], [2, 'Nível 2']], s.nivel, k => { s.nivel = k; poeSala(); }),
        s.livre ? h('p', {}, 'Sem avisos: use qualquer ladrilho, do jeito que quiser.') : n ? h('ul', {}, sala && h('li', {}, h('button', { onclick: () => { poeSala(); mudou(); } }, s.nivel === 2 ? 'Pôr a barreira de 6 cm na sala' : 'Trocar a sala pela do nível 1')), l.slice(0, 4).map(a => h('li', {}, h('button', { onclick: () => { if (celular()) aberto = false; escolhe(a.cell); painel(); } }, a.t))), l.length > 4 && h('li', {}, h('span', {}, `e mais ${l.length - 4}`))) : h('p', { class: 'bom' }, 'Tudo dentro da regra.')));
    el.replaceChildren(d);
  }
  const troca = (a, t) => commit(() => { const c = pista().cells[a.cell], p = ports(pista(), c); Object.assign(c, encaixa(t, p[0], p[1]) || { t }); });
  function conserta(a) { // o botão que resolve cada aviso
    const c = pista().cells[a.cell], t = tileOf(pista(), c.t), alto = lerK(a.cell).z, p = ports(pista(), c);
    if (a.k !== 'regra' && !alto) return ['Afastar da beirada', () => { const n = folgar(pista(), P()); if (n === pista() || n.cols === pista().cols && n.rows === pista().rows) return toast('A grade já está no tamanho máximo. Leve o ladrilho para outro lugar.'); commit(() => Object.assign(pista(), n)); mudou(true); toast('A arena ganhou uma faixa livre em volta.'); }];
    if (a.k === 'beira' && p.length === 2) return ['Trocar por um simples', () => troca(a, (p[0] + p[1]) % 2 ? 'suave' : 'reta')];
    if (a.k === 'obst') return ['Tirar o obstáculo', () => commit(() => { delete c.e; })];
    if (c.e === 'rampa') return ['Tirar o morrinho', () => commit(() => { delete c.e; })];
    if (t.custom) return ls.get('meus', []).some(d => d.id === t.id) ? ['Abrir o ladrilho', () => criar(t.id)] : null;
    if (/^gap\d+$/.test(c.t)) { const m = GAPMAX[etapa()][s.nivel - 1] / 10; return [`Trocar por gap de ${m} cm`, () => commit(() => { c.t = 'gap' + m; })]; }
    if (t.livre) return ['Trocar pelo cruzamento', () => commit(() => { c.t = 'x'; })]; return null;
  }
  function cartao() {
    const el = $('#avisoc'), a = l.find(q => q.cell === escolhido()); el.hidden = !a; if (!a) return el.replaceChildren(); const f = conserta(a);
    el.replaceChildren(h('b', {}, a.t), h('p', {}, a.p), h('div', {}, f && h('button', { class: 'go', onclick: f[1] }, f[0]), h('button', { onclick: () => { deixa.add(marca(a)); mudou(); } }, 'Deixar assim')));
  }
  return {
    atualiza() { calcula(); painel(); cartao(); }, cartao, get avisos() { return l; }, zera() { deixa.clear(); }, prova: P, get livre() { return s.livre; }, get aberto() { return aberto; },
    /** Por que o ladrilho não vale na prova escolhida: { curto, longo } ou null. */
    trava(t) { if (s.livre || t.livre || t.custom) return null; const f = foraDaRegra(t, P())[0]; if (!f) return null; const ok = [['estadual', 1], ['estadual', 2], ['nacional', 1], ['nacional', 2]].filter(([e, n]) => !foraDaRegra(t, { etapa: e, nivel: n }).length), n2 = ok.length && ok.every(q => q[1] === 2), nac = ok.length && ok.every(q => q[0] === 'nacional'); return { curto: nac ? 'só no nacional' : etapa() === 'estadual' ? 'só no nível 2' : 'fora da regra', longo: `${t.n}: ${f.p} Para treinar mesmo assim, escolha “Livre” em Regra da prova.` }; },
  };
}
