// Tela da equipe: criar, entrar, ver quem está em cada parte, pedir a vez, avisar e rodar junto.
import { criaNucleo } from './nucleo.js';
import { criaRpc } from './rede.js';
import { PARTES, NOMES } from './estado.js';
import { initLab } from '../lab.js';
import { trace } from '../engine.js';
import { cleanTrack } from '../clean.js';
import { analisa } from '../oficina/monta.js';
import { recebe } from '../criar/solido.js';
import { som } from '../som.js';
import { qrSvg } from '../teorica/qr.js';
import { base } from '../casa.js';
const FAZ = { robo: 'montando', programa: 'programando', pista: 'na pista' }, VAZIA = () => ({ v: 1, cols: 8, rows: 6, cells: {}, room: null, custom: {} });
const AVISOS = ['Olha aqui', 'Terminei a montagem', 'Terminei o programa', 'Terminei a pista', 'Preciso de ajuda aqui', 'Testei e funcionou', 'Testei e não deu certo', 'Vamos testar juntos?', 'Já volto'], LUGAR = new Set([0, 4]);
export function initEquipe({ h, $, ls, toast, dialog, shut, clock, publish, etapa, DB, montar, pessoal, desafio, conta, ficha }) {
  const root = $('#v-equipe'), capa = h('div', { class: 'eqc' }), faixa = h('div', { class: 'eqf', hidden: true }), ed = h('div', { class: 'lab', hidden: true }), rpc = criaRpc(DB); root.append(capa, faixa, ed);
  let N = null, eu = null, lab = null, visivel = false, naPista = false, junto = ls.get('equipe.junto') ?? true, nota = null, tn = 0, tm = 0, ocupado = false, pistaT = VAZIA(), pistaR = trace(pistaT), espera = null, conv = '', convT = '', abrindo = false; const minhas = () => ls.get('equipe.minhas', []), nova = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
  const lembra = e => ls.set('equipe.minhas', [e, ...minhas().filter(x => x.codigo !== e.codigo)].slice(0, 12)), esquece = c => { ls.set('equipe.minhas', minhas().filter(x => x.codigo !== c)); ls.set('equipe.p.' + c, null); }, link = c => base() + '?e=' + c, V = () => N?.vista, sou = () => V()?.gente.find(g => g.id === V().eu), prof = () => !!sou()?.professor, livre = () => !/^desafio/.test(V()?.tipo || ''), nivelD = () => V()?.tipo === 'desafio2' ? 2 : 1, partes = () => livre() ? PARTES : PARTES.slice(0, 2);
  const nome = id => V()?.gente.find(g => g.id === id)?.nome || 'Alguém', aba = () => naPista ? 'pista' : lab?.aba || 'robo', min = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : `há ${Math.round(m / 1440)} dias`; };

  // ---------- entrada ----------
  const campo = (t, a, dica) => h('label', {}, h('span', {}, t), h('input', { type: 'text', autocomplete: 'off', required: true, ...a }), dica ? h('small', {}, dica) : '');
  function inicio() {
    if (ficha.logado) { comConta(); return; } const ap = ls.get('equipe.apelido', ''), erroC = h('p', { class: 'err', role: 'alert' }), erroE = h('p', { class: 'err', role: 'alert' }), l = minhas();
    const tipo = h('div', { class: 'eqt', role: 'radiogroup', 'aria-label': 'Tipo de projeto' }, [['livre', 'Projeto livre', 'Com exemplos, robôs prontos e uma pista da equipe.'], ['desafio', 'Treino do Desafio, nível 1', 'Nada pronto: só a pista da semana.'], ['desafio2', 'Treino do Desafio, nível 2', 'O mesmo, com a barreira de 6 cm no resgate.']].map(([v, n, d], i) => h('label', {}, h('input', { type: 'radio', name: 'eqt', value: v, ...(i ? {} : { checked: true }) }), h('span', {}, h('b', {}, n), h('small', {}, d)))));
    const leva = h('input', { type: 'checkbox', class: 'chk' }), profC = h('input', { type: 'checkbox', class: 'chk' }), profE = h('input', { type: 'checkbox', class: 'chk' });
    const cria = h('form', { class: 'slf', onsubmit: async e => { e.preventDefault(); const q = e.target, tp = q.elements.eqt.value; await faz(q, erroC, async () => { const chave = nova(), v = await rpc('criar', { p_nome: q.elements.n.value, p_tipo: tp, p_apelido: q.elements.a.value, p_professor: profC.checked, p_chave: chave }); ls.set('equipe.apelido', q.elements.a.value.trim()); conta?.('equipe.cria'); lembra({ codigo: v.codigo, chave, nome: v.nome }); await entra({ codigo: v.codigo, chave }, v); convida(true); if (!profC.checked) await estreia(tp === 'livre' && leva.checked); }); } }, campo('Nome da equipe', { name: 'n', maxlength: 40 }), campo('Seu apelido', { name: 'a', maxlength: 24, value: ap }, 'Use só o primeiro nome ou um apelido.'), tipo, h('label', { class: 'lch' }, leva, h('span', {}, 'Levar o que já fiz', h('small', {}, 'Copia o robô e o programa de Programar e a sua pista de Montar pista.'))), h('label', { class: 'lch' }, profC, h('span', {}, 'Sou o professor', h('small', {}, 'Você acompanha e avisa, mas não mexe no projeto.'))), erroC, h('button', { class: 'go' }, 'Criar equipe'));
    const cod = campo('Código da equipe', { name: 'c', maxlength: 8, value: conv, placeholder: 'ABC234', autocapitalize: 'characters', spellcheck: 'false', class: 'cod' });
    const ent = h('form', { class: 'slf', onsubmit: async e => { e.preventDefault(); const q = e.target; await faz(q, erroE, async () => { const c = q.elements.c.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), velha = minhas().find(x => x.codigo === c), chave = velha?.chave || nova(), v = await rpc('entrar', { p_codigo: c, p_apelido: q.elements.a.value, p_professor: profE.checked, p_chave: chave }); ls.set('equipe.apelido', q.elements.a.value.trim()); conv = ''; lembra({ codigo: v.codigo, chave, nome: v.nome }); await entra({ codigo: v.codigo, chave }, v); }); } }, cod, campo('Seu apelido', { name: 'a', maxlength: 24, value: ap }, 'Use só o primeiro nome ou um apelido.'), h('label', { class: 'lch' }, profE, h('span', {}, 'Sou o professor', h('small', {}, 'Você acompanha e avisa, mas não mexe no projeto.'))), erroE, h('button', { class: 'go' }, 'Entrar'));
    capa.replaceChildren(h('h1', {}, 'Equipe'), h('p', { class: 'how' }, 'Até 4 alunos no mesmo robô, no mesmo programa e na mesma pista, cada um na sua casa. Uma pessoa mexe em cada parte por vez, e todo mundo vê na hora.'),
      h('section', { class: 'dlo' }, h('h2', {}, convT ? 'Você recebeu um convite de equipe' : 'Equipe com selo, medalhas e lugar no ranking'), h('p', {}, convT ? 'Para entrar na equipe, crie a sua conta. É de graça e não pede email.' : 'Com uma conta, a equipe participa do Desafio, tem foto e ganha medalha no pódio. É de graça e não pede email.'), h('div', { class: 'dbo' }, h('button', { class: 'go', onclick: () => { ficha.volta = 'equipe'; location.hash = 'conta-criar'; } }, 'Criar conta'), h('button', { onclick: () => { ficha.volta = 'equipe'; location.hash = 'conta-entrar'; } }, 'Já tenho conta'))), h('h2', { class: 'fh' }, 'Sala sem conta'),
      h('div', { class: 'sld' }, h('section', { class: 'box' }, h('h2', {}, 'Entrar com o código'), ent), h('section', { class: 'box' }, h('h2', {}, 'Criar uma equipe'), cria)),
      ...(l.length ? [h('section', { class: 'slh' }, h('h3', {}, 'Suas equipes neste aparelho'), h('ul', {}, l.map(x => h('li', {}, h('span', {}, h('b', {}, x.nome), ` ${x.codigo}`), h('span', {}, h('button', { onclick: () => entra(x).catch(e => toast(e.message)) }, 'Abrir'))))))] : []));
  }
  // Com conta: a página da minha equipe, ou criar e entrar em uma. As salas sem conta deste aparelho continuam na lista.
  let vez = 0; async function comConta() {
    const n = ++vez, l = minhas().filter(x => !x.time); if (!capa.childNodes.length) capa.replaceChildren(h('p', { class: 'how', role: 'status' }, 'Abrindo…'));
    try { await ficha.pronto; const T = await ficha.telas(); if (n !== vez) return; const t = ficha.eu?.time, cx = h('div', {}); if (t && convT) { toast(convT === t.codigo ? 'Você já está nesta equipe.' : 'Você já está em outra equipe. Saia dela para aceitar o convite.'); convT = ''; } if (t) await T.time(t.id, cx); else T.semTime(cx, convT); if (n !== vez) return;
      capa.replaceChildren(cx, l.length ? h('section', { class: 'slh' }, h('h3', {}, 'Salas sem conta neste aparelho'), h('ul', {}, l.map(x => h('li', {}, h('span', {}, h('b', {}, x.nome), ` ${x.codigo}`), h('span', {}, h('button', { onclick: () => entra(x).catch(e => toast(e.message)) }, 'Abrir')))))) : '');
    } catch (e) { if (n === vez) capa.replaceChildren(h('p', { class: 'err' }, e.message), h('p', {}, h('button', { onclick: comConta }, 'Tentar de novo'))); }
  }
  async function sala(tipo) { // a sala da equipe com conta: a chave vem do servidor e é a mesma em qualquer aparelho
    if (ocupado) return; ocupado = true; try { const s = await ficha.rpc('time_sala', { p_tipo: tipo }), x = { codigo: s.codigo, chave: s.chave, nome: s.nome, time: ficha.eu?.time?.id || 1, tipo }; if (tipo !== 'livre') ficha.atualiza().catch(() => { }); if (N && eu?.codigo !== x.codigo) sai(); lembra(x); ls.set('equipe.atual', x.codigo); conta?.('equipe.sala'); if (!N) await entra(x); location.hash = 'equipe'; } finally { ocupado = false; }
  }
  const nivelN = () => ({ livre: 'Projeto livre', desafio: 'Desafio, nível 1', desafio2: 'Desafio, nível 2' })[V()?.tipo] || '';
  async function faz(f, erro, fn) { if (ocupado) return; ocupado = true; erro.textContent = ''; const b = f.querySelector('.go'), t = b.textContent; b.disabled = true; b.textContent = 'Um instante…'; try { await fn(); } catch (e) { erro.textContent = e.message; } ocupado = false; b.disabled = false; b.textContent = t; }

  // ---------- dentro da equipe ----------
  async function entra(x, v) {
    if (N) sai(); eu = x; const g = 'equipe.p.' + x.codigo; let foi = false, falhou = null;
    N = criaNucleo({ DB, codigo: x.codigo, chave: x.chave, guarda: { ler: () => ls.get(g), por: o => ls.set(g, o) }, quando: {
      vista() { if (!foi) { foi = true; monta(); } trata(); }, chegou: (p, d) => chegou(p, d), rede: () => pinta(), salvou: () => pinta(), erro: m => toast(m), mensagem: ouve,
      perdeu(p, minha) { guardaCopia(p, minha); avisaNota(`Outra pessoa mexeu na parte ${NOMES[p]} enquanto você estava sem internet. A sua cópia ficou em ${p === 'pista' ? '“Minhas pistas”, em Montar pista' : '“Projetos”'}.`); },
      fora(m) { falhou = m; esquece(x.codigo); sai(); inicio(); mostra(); toast(m); } } });
    ls.set('equipe.atual', x.codigo); await N.comeca(v); if (!N && falhou) throw new Error(falhou);
    if (N && !foi) { const e = N.rede ? 'A equipe não respondeu. Tente de novo em instantes.' : 'Sem conexão com a equipe. Confira a internet e tente de novo.'; sai(); inicio(); mostra(); throw new Error(e); } mostra();
  }
  function monta() {
    const semana = () => desafio.semanaAtual(nivelD()), des = !livre(); if (des) desafio.busca(nivelD()).then(() => lab?.pista());
    ls.set('equipe.lab', null); lab = initLab({ h, $, ls, toast, dialog, shut, clock, publish, etapa, conta, root: ed, chave: 'equipe.lab', current: () => ({ track: pistaT, tr: pistaR }), desafio: des ? { arena: semana, enviar: r => desafio.enviarEquipe(r, { nome: V().nome, chave: V().envio, time: V().time?.id }, nivelD()), voltar() { } } : null,
      equipe: { posso: p => !!N?.meu(p), mudou() { clearTimeout(tm); tm = setTimeout(manda, 50); }, rodou(o) { if (junto && N) { manda(); N.espalha(); N.envia({ t: 'r', de: V().eu, ...o }); } } } });
    for (const p of PARTES) chegou(p, N.dados(p)); trata(); if (visivel) scrollTo(0, 0);
  }
  function manda() { clearTimeout(tm); if (!N || !lab) return; const e = lab.estado(); for (const p of ['robo', 'programa']) if (e[p] && N.meu(p)) N.mudou(p, e[p]); }
  function chegou(p, d) {
    if (!d || !lab) return; try { if (p === 'pista') { pistaT = cleanTrack(d); pistaR = trace(pistaT); lab.pista(); if (naPista) montar.chega(pistaT); } else lab.poe(p, d); } catch (e) { console.warn('Parte inválida:', p, e); }
  }
  // A primeira pessoa já começa com a vez das três partes, para não ter que pedir a si mesma.
  async function estreia(leva) {
    for (const p of partes()) await N.vez(p, 'pegar').catch(() => { }); if (!leva || !N) return; const e = pessoal.estado(), t = montar.minha(); if (e.robo?.pecas.length) { lab.poe('robo', e.robo); lab.poe('programa', e.programa); } manda(); if (t && Object.keys(t.cells).length) { pistaT = t; pistaR = trace(t); lab.pista(); N.mudou('pista', t); } trata();
  }
  let trv = ''; const trata = () => { if (!N || !V() || !lab) return; const k = PARTES.map(p => N.meu(p)).join(); if (k !== trv) { trv = k; lab.travas(); if (naPista) montar.trava(!N.meu('pista')); } pedido(); pinta(); };
  let ped = ''; function pedido() { const l = partes().filter(p => N.meu(p) && V().partes[p].pedido), k = l.map(p => p + V().partes[p].pedido).join(); if (k && k !== ped) { som.toca('conecta'); toast(`${nome(V().partes[l[0]].pedido)} pediu a vez: ${NOMES[l[0]]}.`); } ped = k; }

  // ---------- faixa ----------
  function pinta() {
    if (!N || !V() || faixa.hidden) return; const v = V(), at = aba(), bt = (t, f, c) => h('button', { onclick: f, ...(c ? { class: c } : {}) }, t);
    const cel = p => { const q = v.partes[p], d = q.dono, meu = d === v.eu, esp = q.pedido === v.eu, pd = q.pedido && q.pedido !== v.eu ? q.pedido : null, on = p === at;
      const quem = meu ? pd ? `${nome(pd)} pediu a vez` : `Você está ${FAZ[p]}` : d ? `${nome(d)} está ${FAZ[p]}` : 'Ninguém agora', acao = prof() ? null : meu ? pd ? [bt('Passar a vez', () => age(p, 'largar'), 'go'), bt('Agora não', () => age(p, 'negar'))] : [bt('Largar', () => age(p, 'largar'))] : esp ? [bt('Desistir', () => age(p, 'desistir'))] : d ? pd ? null : [bt('Pedir a vez', () => age(p, 'pedir'))] : [bt('Pegar a vez', () => age(p, 'pegar'), 'go')];
      return h('div', { class: 'eqp' + (on ? ' on' : '') + (meu ? ' meu' : '') + (meu && pd ? ' ped' : '') }, h('button', { class: 'eqn', 'aria-pressed': on + '', onclick: () => vai(p) }, h('b', {}, NOMES[p]), h('span', {}, esp ? `Você pediu a vez a ${nome(d)}` : quem)), acao && h('span', { class: 'eqa' }, acao)); };
    const on = g => g.id === v.eu || g.ha < 100, sal = !N.rede ? 'Sem internet: guardado neste aparelho' : N.sujo() ? 'Salvando…' : N.vivo ? '' : 'Ao vivo indisponível: atualiza a cada poucos segundos';
    faixa.replaceChildren(h('div', { class: 'eqh' }, h('h1', {}, v.nome), v.time ? h('span', { class: 'eqt2' }, ficha.selo(v.time, 40), nivelN()) : h('button', { class: 'eqk', title: 'Convidar', onclick: () => convida() }, h('span', {}, 'Código'), h('b', {}, v.codigo)), h('ul', { class: 'eqg', 'aria-label': 'Quem está na equipe' }, v.gente.map(g => h('li', { class: on(g) ? 'on' : '', title: on(g) ? 'Na sala agora' : 'Fora agora' }, h('i', {}), g.nome, g.id === v.eu ? h('small', {}, 'você') : g.professor ? h('small', {}, v.time ? 'tutor' : 'professor') : ''))), h('span', { class: 'grow' }), h('span', { class: 'eqs', role: 'status' }, sal),
      bt('Avisar', avisar), h('button', { class: 'lig', 'aria-pressed': junto + '', title: 'Quando alguém da equipe apertar Rodar, a mesma rodada aparece para todos', onclick: () => { junto = !junto; ls.set('equipe.junto', junto); pinta(); toast(junto ? 'Rodar junto ligado: a rodada de um aparece para todos.' : 'Rodar junto desligado: cada um roda o seu.'); } }, 'Rodar junto'), bt('Versões', versoes), bt('Mais', mais)),
      h('div', { class: 'eqps' + (livre() ? '' : ' dois') }, partes().map(cel)), ...(nota ? [h('div', { class: 'eqx', role: 'status' }, h('span', {}, nota.t), nota.f && h('button', { onclick: () => { const f = nota.f; nota = null; pinta(); f(); } }, nota.b), h('button', { 'aria-label': 'Fechar aviso', onclick: () => { nota = null; pinta(); } }, 'Fechar'))] : []));
  }
  function avisaNota(t, b, f) { nota = { t, b, f }; clearTimeout(tn); tn = setTimeout(() => { nota = null; pinta(); }, 30000); pinta(); }
  async function age(p, a) { if (ocupado || !N) return; ocupado = true; try { if (a === 'largar') { manda(); } await N.vez(p, a); if (a === 'pegar') { vai(p); if (V().partes[p].dono !== V().eu) toast(`${nome(V().partes[p].dono)} pegou a vez antes.`); } if (a === 'pedir' && !N.meu(p)) toast('Pedido enviado.'); } catch (e) { toast(e.message); } ocupado = false; trata(); }
  function vai(p) { if (p === 'pista') { location.hash = 'equipe-pista'; return; } if (naPista) { espera = p; location.hash = 'equipe'; return; } lab.vai(p); pinta(); }

  // ---------- conversar sem texto livre ----------
  const avisar = () => dialog(h('div', { class: 'f' }, h('h2', {}, 'Avisar a equipe'), h('p', { class: 'hint' }, 'Todos recebem na hora. Não há conversa livre aqui.'), h('div', { class: 'stack' }, AVISOS.map((t, i) => h('button', { onclick: () => { shut(); if (!N.envia({ t: 'a', de: V().eu, n: i, p: aba() })) return toast('Sem ligação ao vivo agora: o aviso não foi enviado.'); toast('Aviso enviado.'); } }, LUGAR.has(i) ? `${t} (${NOMES[aba()]})` : t))), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'))));
  function ouve(m) {
    if (!V() || !V().gente.some(g => g.id === m.de) || m.de === V().eu) return;
    if (m.t === 'a' && AVISOS[m.n]) { som.toca('conecta', 12); const p = LUGAR.has(m.n) && partes().includes(m.p) ? m.p : null; avisaNota(`${nome(m.de)}: ${AVISOS[m.n]}${p ? `, em ${NOMES[p]}` : ''}`, p && 'Ir até lá', p && (() => vai(p))); }
    if (m.t === 'r' && junto && Number.isInteger(m.semente)) { const o = { semente: m.semente, sala: !!m.sala, etapa: m.etapa === 'nacional' ? 'nacional' : m.etapa === 'regional' ? 'regional' : 'estadual', tk: String(m.tk || 'atual'), pos: Array.isArray(m.pos) && m.pos.length === 3 && m.pos.every(Number.isFinite) ? m.pos : null }; if (visivel && !naPista && lab.assiste(o)) avisaNota(`${nome(m.de)} rodou o robô. Você está vendo a mesma rodada.`); else avisaNota(`${nome(m.de)} está rodando o robô.`, 'Ver a rodada', () => { vai('programa'); setTimeout(() => { if (!lab?.assiste(o)) toast('Não deu para abrir a rodada agora.'); }, 900); }); }
  }
  // ---------- convite, versões, sair ----------
  const convida = novo => { const v = V(), c = v.codigo, u = link(c), txt = `Entre na equipe ${v.nome} no simulador: ${u}\nSe pedir o código, é ${c}.`, copia = () => navigator.clipboard?.writeText(u).then(() => toast('Link copiado.'), () => toast(u));
    dialog(h('div', { class: 'f' }, h('h2', {}, novo ? 'Equipe criada' : 'Convidar'), h('p', {}, 'Chame quem vai montar com você. Cabem 4 alunos e 2 professores.'),
      h('div', { class: 'eqcv' }, h('div', { class: 'slq' }, qrSvg(u, `QR code para entrar na equipe ${v.nome}`), h('small', {}, 'Aponte a câmera do celular')), h('div', {}, h('span', { class: 'hint' }, 'Código da equipe'), h('p', { class: 'eqkk' }, c), h('a', { class: 'bt go', href: 'https://wa.me/?text=' + encodeURIComponent(txt), target: '_blank', rel: 'noopener' }, 'Convidar pelo WhatsApp'), h('button', { onclick: copia }, 'Copiar o link'))),
      h('div', { class: 'acts' }, h('button', { onclick: shut }, novo ? 'Começar' : 'Fechar')))); };
  async function versoes() {
    let l; try { l = await N.chama('versoes_lista'); } catch (e) { return toast(e.message); }
    const volta = async x => { shut(); try { if (!N.meu(x.parte)) { if (N.dono(x.parte)) return toast(`${nome(N.dono(x.parte))} está ${FAZ[x.parte]}. Peça a vez antes de voltar uma versão.`); await N.vez(x.parte, 'pegar'); if (!N.meu(x.parte)) return toast('Não deu para pegar a vez agora.'); } const r = await N.chama('versao', { p_id: x.id }), d = r?.dados && JSON.parse(r.dados); if (!d) return toast('Essa versão não existe mais.'); await N.salva(); chegou(x.parte, d); N.mudou(x.parte, d); toast('Versão de volta. A que estava aberta continua na lista.'); trata(); } catch (e) { toast(e.message); } };
    dialog(h('div', { class: 'f' }, h('h2', {}, 'Versões'), h('p', { class: 'hint' }, 'O simulador guarda as últimas 12 versões de cada parte.'), h('div', { class: 'scroll' }, l.length ? l.filter(x => partes().includes(x.parte)).map(x => h('div', { class: 'ln' }, h('span', {}, h('b', {}, NOMES[x.parte]), h('em', {}, `${x.por}, ${min(x.em)}`)), prof() ? '' : h('button', { onclick: () => volta(x) }, 'Voltar para esta'))) : h('p', {}, 'Nada foi salvo ainda.')), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Fechar'))));
  }
  const mais = () => { const v = V(); if (v.time) return dialog(h('div', { class: 'f' }, h('h2', {}, v.nome), h('div', { class: 'stack' }, h('button', { onclick: () => { shut(); fechaSala(); } }, 'Voltar para a página da equipe'), h('button', { onclick: async () => { shut(); (await ficha.telas()).convida(); } }, 'Convidar')), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Fechar')))); const so = v.gente.filter(g => g.id !== v.eu && g.ha > 600); dialog(h('div', { class: 'f' }, h('h2', {}, v.nome), h('div', { class: 'stack' }, h('button', { onclick: () => { shut(); sai(); ls.set('equipe.atual', null); inicio(); mostra(); } }, 'Trocar de equipe'), so.map(g => h('button', { onclick: async () => { shut(); try { await N.chama('tirar', { p_id: g.id }); N.envia({ t: 'p' }); N.pulso(); } catch (e) { toast(e.message); } } }, `Tirar ${g.nome}, que saiu ${min(Date.now() - g.ha * 1000)}`)), h('button', { class: 'danger', onclick: () => dialog(h('div', { class: 'f' }, h('h2', {}, 'Sair desta equipe?'), h('p', {}, 'Seu lugar fica livre para outra pessoa. O projeto continua com a equipe.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'), h('button', { class: 'danger', onclick: async () => { shut(); try { manda(); await N.salva(); await N.chama('tirar', { p_id: v.eu }); N.envia({ t: 'p' }); } catch (e) { return toast(e.message); } esquece(v.codigo); sai(); ls.set('equipe.atual', null); inicio(); mostra(); } }, 'Sair')))) }, 'Sair desta equipe')), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Fechar')))); };
  function fechaSala() { manda(); N?.salva(); sai(); ls.set('equipe.atual', null); inicio(); mostra(); }
  addEventListener('time', () => { convT = ''; if (N && V()?.time && V().time.id !== ficha.eu?.time?.id) sai(); if (!N) { ls.set('equipe.atual', null); capa.replaceChildren(); inicio(); if (visivel) mostra(); } });
  function guardaCopia(p, d) { if (!d) return; const n = `Cópia de ${V()?.nome || 'equipe'}`.slice(0, 40); try { if (p === 'pista') return montar.guarda(cleanTrack(d), n); const e = lab.estado(), r = p === 'robo' ? d : e.robo, g = p === 'programa' ? d : e.programa; if (!r) return; ls.set('projs', [{ id: Date.now(), name: n, bot: (recebe(r.cria), analisa(JSON.parse(JSON.stringify(r.pecas || [])), r.kit)).bot, ws: g.f?.fonte === 'texto' && g.t?.[r.kit] ? { texto: g.t[r.kit] } : g.w?.[r.kit] || {} }, ...ls.get('projs', [])].slice(0, 40)); } catch (e) { console.warn(e); } }
  function sai() { if (naPista) { naPista = false; montar.fecha(); } clearTimeout(tm); N?.fecha(); N = null; eu = null; trv = ped = ''; nota = null; lab?.fim(); lab = null; pistaT = VAZIA(); pistaR = trace(pistaT); }

  // ---------- mostrar ----------
  function mostra() {
    const den = !!N && !!V(); capa.hidden = den || naPista; faixa.hidden = !den; ed.hidden = !den || naPista; if (!den) return; const alvo = naPista ? $('#eqm') : root; if (faixa.parentNode !== alvo) naPista ? alvo.append(faixa) : root.insertBefore(faixa, ed);
    if (visivel && !naPista) { lab.show(); if (espera) { lab.vai(espera); espera = null; } } else lab.hide(); if (naPista) montar.abre(pistaT, { so: !N.meu('pista'), mudou: t => { pistaT = t; pistaR = trace(t); N?.mudou('pista', JSON.parse(JSON.stringify(t))); } }); pinta();
  }
  ed.addEventListener('click', () => setTimeout(pinta), true); addEventListener('pagehide', () => { manda(); N?.salva({ saindo: true }); }); addEventListener('online', () => N?.acorda()); document.addEventListener('visibilitychange', () => { if (!N) return; if (document.hidden) { manda(); N.salva(); } else N.acorda(); });
  return { treina() { lab.treina(); vai('programa'); }, sala, convTime(c) { convT = String(c).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7); ls.set('equipe.atual', null); location.hash = 'equipe'; },
    async show(hs) {
      visivel = true; const quer = hs === 'equipe-pista'; if (quer && !N && !ls.get('equipe.atual')) { history.replaceState(null, '', '#equipe'); return this.show('equipe'); } if (naPista && !quer) montar.fecha(); naPista = quer; if (N) return mostra(); const x = !conv && !convT && minhas().find(q => q.codigo === ls.get('equipe.atual')); if (!x) { naPista = false; inicio(); return mostra(); } if (abrindo) return; abrindo = true;
      capa.hidden = false; capa.replaceChildren(h('p', { class: 'how', role: 'status' }, `Abrindo ${x.nome}…`)); try { await entra(x); } catch (e) { naPista = false; inicio(); mostra(); toast(e.message); } abrindo = false;
    },
    hide() { visivel = false; if (naPista) { naPista = false; montar.fecha(); } lab?.hide(); if (N && V()) mostra(); }, resize() { if (visivel && !naPista) lab?.resize(); }, convite(c) { conv = String(c).toUpperCase().slice(0, 8); const x = minhas().find(q => q.codigo === conv); if (x) { conv = ''; ls.set('equipe.atual', x.codigo); } location.hash = 'equipe'; }, get dentro() { return !!N; },
  };
}
