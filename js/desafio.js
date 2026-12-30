import { trace, summary } from './engine.js';
import { semPartesTudo } from './oficina/dois.js';
import { best } from './score.js';
import { BOT } from './robot.js';
import { EXAMPLES } from './examples.js';
import { fotoPista } from './vista.js';
import { cleanTrack, cleanBot } from './clean.js';
import { criaVar } from './var.js';
import { initLab } from './lab.js';
import { base } from './casa.js';
import { NIVEIS, PROVAS, TIPOS, monta, confere, maximo, prova, codigo, lerCodigo } from './arena.js';

export function initDesafio({ h, $, ls, toast, dialog, shut, clock, DB, conta, ficha }) {
  const root = $('#v-desafio'), capa = h('div', {}); const vr = criaVar({ h, clock, toast, voltar: () => { location.hash = 'desafio'; }, tempo: t => tempo(t) }); root.append(capa, vr.el);
  // `nv`: nível escolhido (1 ou 2). `vs`: o que o servidor contou de cada prova desta semana. `sem`: a prova que está na tela, desta semana ou de outra.
  let nv = ls.get('desafio.nivel') === 2 ? 2 : 1, vs = {}, aba = 'semana', sem = null, erro = '', pedindo = {}, camp = [], arena = null, treino = ls.get('desafio.treino'), criando = false, visivel = false, rkm = ls.get('desafio.ranking') === 'e' ? 'e' : 'i';
  const http = async (rota, corpo) => {
    let r; try { r = await fetch(DB.url + rota, { method: 'POST', headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify(corpo) }); } catch { throw new Error('Sem conexão com o desafio. Confira a internet e tente de novo.'); }
    const j = await r.json().catch(() => undefined); if (r.ok && j !== undefined) return j; throw Object.assign(new Error(j?.erro || (j?.code === 'P0001' ? j.message : 'O desafio não respondeu. Tente de novo em instantes.')), { codigo: j?.code });
  };
  const rpc = (f, a = {}) => http('/rest/v1/rpc/desafio_' + f, a), servidor = c => http('/functions/v1/desafio', c);
  const tempo = t => { const s = Math.round(t * 100) / 100; return Math.floor(s / 60) + ':' + (s % 60).toFixed(2).padStart(5, '0').replace('.', ','); };
  const pl = (n, a, b) => `${String(n).replace('.', ',')} ${n === 1 ? a : b}`, pt = n => String(n).replace('.', ','), nomeP = p => p ? `Nível ${p}` : 'Só linha', dia = (iso, mais = 0) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d + mais).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }); };
  const periodo = iso => { const a = dia(iso), b = dia(iso, 6), m = a.split(' de ')[1]; return `De ${b.endsWith(m) ? a.split(' ')[0] : a} a ${b}`; };
  const falta = () => { const ms = sem.fim - Date.now() - (sem.dif || 0), H = Math.floor(ms / 36e5); return ms <= 0 ? 'Encerrado' : H >= 48 ? `Faltam ${Math.floor(H / 24)} dias` : H >= 1 ? `${H === 1 ? 'Falta' : 'Faltam'} ${pl(H, 'hora', 'horas')}` : `Faltam ${Math.max(1, Math.floor(ms / 6e4))} min`; };
  const figura = (pista, alt) => { const c = h('canvas', { role: 'img', 'aria-label': alt }); fotoPista(c, pista, 1160, 760); return h('div', { class: 'dq' }, c); };
  const conteudo = p => { const s = summary(trace(p)), l = [[s.tiles - 2, 'ladrilho', 'ladrilhos'], [s.cps.length, 'checkpoint', 'checkpoints'], [s.el.inter, 'interseção', 'interseções'], [s.el.beco, 'beco sem saída', 'becos sem saída'], [s.el.gap, 'gap', 'gaps'], [s.el.obst, 'obstáculo', 'obstáculos'], [s.el.lomb, 'ladrilho com redutor', 'ladrilhos com redutor'], [s.el.rampa, 'rampa', 'rampas'], [s.el.gang, 'gangorra', 'gangorras'], [p.room ? 1 : 0, p.room?.n === 2 ? 'sala de resgate com barreira' : 'sala de resgate', '']].filter(q => q[0]).map(q => pl(...q)); return l.slice(0, -1).join(', ') + ' e ' + l.at(-1) + '.'; };

  // ---------- desafio da semana ----------
  // Pede uma prova ao servidor. Enquanto o banco não conhece os níveis, só existe a prova de antes.
  const pede = async (a = {}) => { try { return await rpc('ver', a); } catch (e) { if (e.codigo !== 'PGRST202') throw e; const { p_prova, ...r } = a; return rpc('ver', r); } };
  const arruma = v => { v.pista = cleanTrack(v.pista); v.dif = v.agora - Date.now(); v.quando = Date.now(); v.prova ||= 0; v.provas ||= [0]; return v; };
  function busca(forca, p = nv) {
    if (pedindo[p] && !forca) return pedindo[p];
    return pedindo[p] = (async () => {
      try {
        let v = await pede({ p_prova: p }); if (v && !v.aberto) { await servidor({ acao: 'abrir', prova: v.prova || 0 }); v = await pede({ p_prova: p }); }
        arruma(v); vs[p] = v; if (p === nv && (!sem || sem.atual)) { sem = v; erro = ''; } if (!camp.length) camp = await rpc('campeoes').catch(() => []);
      } catch (e) { if (p === nv) erro = e.message; } finally { pedindo[p] = null; }
      if (arena?.semana && vs[p]?.prova === arena.prova) arena = daSemana(vs[p]); if (visivel && !lab?.aberto) pinta();
    })();
  }
  const daSemana = v => ({ semana: v.semana, prova: v.prova, pista: v.pista, nome: v.prova ? `Desafio, nível ${v.prova}` : 'Desafio da semana' }), meus = () => ls.get('desafio.ids', []);
  const nivel = p => { nv = p; ls.set('desafio.nivel', p); aba = 'semana'; erro = ''; sem = vs[p] || null; pinta(); if (!sem || Date.now() - sem.quando > 2e4) busca(); };
  const programa = a => { arena = a; location.hash = 'desafio-programar'; };
  // Nas provas com conta são dois rankings, individual e de equipes, com foto e perfil.
  const souEu = e => e.t ? e.t.id === ficha.eu?.time?.id : e.c && e.c.a === ficha.eu?.a, limite = '2026-12-28';
  function rankings() {
    const eq = rkm === 'e', l = (eq ? sem.equipes : sem.ranking) || [], total = eq ? sem.total_e : sem.total, troca = m => { rkm = m; ls.set('desafio.ranking', m); pinta(); };
    return h('section', { class: 'rk rkc' }, h('div', { class: 'rk-h' }, h('h2', {}, `Ranking do nível ${sem.prova}`), h('div', { class: 'seg', role: 'group', 'aria-label': 'Qual ranking' }, [['i', 'Individual'], ['e', 'Equipes']].map(([k, n]) => h('button', { 'aria-pressed': (k === rkm) + '', onclick: () => troca(k) }, n)))),
      l.length ? h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, h('span', { 'aria-label': 'Lugar' }, '')), h('th', {}, eq ? 'Equipe' : 'Nome'), h('th', { class: 'n' }, 'Média'), h('th', { class: 'n fal' }, 'Vítimas'), h('th', { class: 'n' }, 'Tempo'))), h('tbody', {}, l.map((e, i) => { const eu = souEu(e), liga = e.t ? '#time-' + e.t.id : ficha.ligaP(e.c); return h('tr', { class: eu ? 'eu' : null }, h('td', {}, String(i + 1)), h('td', {}, h('div', { class: 'rkq' }, e.t ? ficha.selo(e.t, 44) : ficha.avatar(e.c, 44), h('div', {}, liga ? h('a', { href: liga }, e.equipe) : h('b', {}, e.equipe), h('div', { class: 'rkb' }, e.filme ? h('button', { class: 'bvar', 'aria-label': 'Rever a rodada de ' + e.equipe, onclick: b => rever(e.id, b.currentTarget) }, 'VAR') : null)))), h('td', { class: 'n' }, h('b', {}, pt(e.pontos))), h('td', { class: 'n fal' }, `${e.vitimas} de 9`), h('td', { class: 'n' }, tempo(e.tempo))); }))) : h('p', {}, sem.atual ? eq ? 'Nenhuma equipe enviou ainda. O primeiro lugar está livre.' : 'Ninguém enviou ainda. O primeiro lugar está livre.' : 'Ninguém entrou neste ranking na semana.'),
      total > l.length && h('p', { class: 'hint' }, `Mostrando os ${l.length} primeiros de ${total}.`), h('p', { class: 'hint' }, 'Vale a média de pontos das três rodadas. Se empatar, ganha quem salvou mais vítimas; depois, o menor tempo médio.'),
      h('div', { class: 'dme' }, h('div', {}, h('b', {}, 'O pódio ganha medalha'), h('p', {}, 'Toda segunda, os três primeiros de cada ranking recebem a sua. '), sem.semana > limite || !sem.atual ? h('a', { class: 'flk', href: '#podio' + (sem.atual ? '' : '-' + sem.semana) }, sem.atual ? 'Ver o último pódio' : 'Ver o pódio desta semana') : null), h('div', {}, ['ouro', 'prata', 'bronze'].map(m => h('img', { src: `img/${m}.webp`, alt: '', loading: 'lazy' })))));
  }
  // Participar pede conta. Em cada semana a pessoa participa individual ou com a equipe, nunca os dois.
  const testar = () => programa({ pista: sem.pista, prova: sem.prova, treino: true, nome: 'Teste na pista da semana' }), nomeE = () => ficha.eu.time?.nome || 'equipe';
  async function escolheModo(m) { try { ficha.poeEu(await ficha.rpc('desafio_escolher', { p_modo: m })); rkm = m; ls.set('desafio.ranking', m); return true; } catch (e) { toast(e.message); return false; } }
  function cartoesModo(esc, clica) { const eu = ficha.eu, c = (m, im, t, d) => h('button', { type: 'button', role: 'radio', 'aria-checked': (esc?.modo === m) + '', disabled: !!esc?.presa && esc.modo !== m, onclick: () => clica(m) }, im, h('span', {}, h('b', {}, t), h('small', {}, d))); return h('div', { class: 'dpa', role: 'radiogroup', 'aria-label': 'Como você vai participar' }, eu.time ? c('e', ficha.selo(eu.time, 64), `Com a ${eu.time.nome}`, 'Qualquer um da equipe envia, e vale a melhor rodada.') : null, c('i', ficha.avatar(eu, 64, { comSelo: false }), 'Individual', 'Só você e o seu robô, no ranking individual.')); }
  function participar() {
    if (!ficha.eu) return h('div', { class: 'dlo' }, h('h2', {}, 'Para participar, entre na sua conta'), h('p', {}, sem.contas ? 'A conta é de graça e não pede email. Com ela você aparece no ranking e ganha medalha se ficar no pódio.' : 'A conta é de graça e não pede email: só apelido e senha.'), h('div', { class: 'dbo' }, h('button', { class: 'go', onclick: () => { ficha.volta = 'desafio'; location.hash = 'conta-criar'; } }, 'Criar conta'), h('button', { onclick: () => { ficha.volta = 'desafio'; location.hash = 'conta-entrar'; } }, 'Já tenho conta'), h('button', { onclick: testar }, 'Só testar na pista')));
    if (!sem.contas) return h('p', {}, h('button', { class: 'go big', onclick: () => programa(daSemana(sem)) }, 'Montar e programar meu robô'));
    const esc = ficha.eu.escolha, com = esc?.modo === 'e';
    return h('div', {}, h('h2', { style: 'margin-top:26px;font-size:28px;letter-spacing:-.03em' }, 'Como você vai participar?'), cartoesModo(esc, async m => { if (await escolheModo(m)) pinta(); }), ficha.eu.time ? null : h('p', { class: 'hint' }, 'Quer competir em grupo? ', h('a', { href: '#equipe' }, 'Crie ou entre em uma equipe'), '.'), h('p', {}, esc?.presa ? com ? `Nesta semana você participa com a ${nomeE()}. Na segunda-feira dá para trocar.` : 'Nesta semana você participa individual. Na segunda-feira dá para trocar.' : 'Dá para trocar até o primeiro envio. Depois, a escolha vale até domingo.'),
      h('div', { class: 'dbo' }, h('button', { class: 'go', disabled: !esc, onclick: () => com ? dispatchEvent(new CustomEvent('sala', { detail: sem.prova === 2 ? 'desafio2' : 'desafio' })) : programa(daSemana(sem)) }, com ? 'Abrir a sala da equipe' : esc ? 'Montar e programar meu robô' : 'Escolha para continuar'), h('button', { onclick: testar }, 'Só testar na pista')));
  }
  function ranking() {
    if (sem.contas) return rankings();
    const eu = new Set(meus()), l = sem.ranking, res = !!sem.prova;
    return h('section', { class: 'rk' }, h('h2', {}, res ? `Ranking do nível ${sem.prova}` : 'Ranking'), l.length ? h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, h('span', { 'aria-label': 'Lugar' }, '')), h('th', {}, 'Equipe'), h('th', { class: 'n' }, res ? 'Média' : 'Pontos'), res ? h('th', { class: 'n' }, 'Vítimas') : null, h('th', { class: 'n' }, 'Tempo'), res ? null : h('th', { class: 'n fal' }, 'Falhas'))),
      h('tbody', {}, l.map((e, i) => h('tr', { class: eu.has(e.id) ? 'eu' : null }, h('td', {}, String(i + 1)), h('td', {}, h('b', {}, e.equipe), eu.has(e.id) ? h('small', {}, 'Sua equipe') : null, h('div', { class: 'rkb' }, e.filme ? h('button', { class: 'bvar', 'aria-label': 'Rever a rodada de ' + e.equipe, onclick: b => rever(e.id, b.currentTarget) }, 'VAR') : null, eu.has(e.id) || e.equipe === 'Nome em revisão' ? null : h('button', { class: 'den', 'aria-label': 'Denunciar o nome ' + e.equipe, onclick: () => denuncia(e) }, 'Denunciar nome'))), h('td', { class: 'n' }, h('b', {}, pt(e.pontos))), res ? h('td', { class: 'n' }, `${e.vitimas} de 9`) : null, h('td', { class: 'n' }, tempo(e.tempo)), res ? null : h('td', { class: 'n fal' }, String(e.falhas)))))) : h('p', {}, sem.atual ? 'Ninguém enviou ainda. O primeiro lugar está livre.' : 'Ninguém enviou nessa semana.'),
      sem.total > l.length && h('p', { class: 'hint' }, `Mostrando os ${l.length} primeiros de ${sem.total}.`), h('p', { class: 'hint' }, res ? 'Vale a média de pontos das três rodadas. Se empatar, ganha quem salvou mais vítimas; depois, o menor tempo médio.' : 'Mais pontos na frente. Se empatar, vale o menor tempo; se empatar de novo, quem enviou antes.'), l.some(e => e.filme) ? h('p', { class: 'hint' }, res ? 'No VAR, você revê as três rodadas de cada equipe. O programa não aparece.' : 'No VAR, você revê a rodada oficial de cada equipe. O programa não aparece.') : null);
  }
  // VAR: busca o filme da rodada e, se preciso, a pista daquela semana
  async function rever(id, b) {
    if (b) b.disabled = true;
    try {
      const o = await rpc('filme', { p_id: id }); if (!o?.filme) throw new Error('Esta rodada não tem gravação.'); const p = o.prova || 0;
      let v = [sem, ...Object.values(vs)].find(v => v?.semana === o.semana && v.prova === p) || null; if (!v) { v = arruma(await pede({ p_semana: o.semana, p_prova: p })); if (!sem) { sem = v; if (v.atual && p) { nv = p; vs[p] = v; } } }
      if (vr.poe({ ...o, pista: v.pista, bot: cleanBot({ bot: o.bot, ws: { blocks: { blocks: [] } } }).bot, lugar: (o.modo === 'e' ? v.equipes : v.ranking).findIndex(e => e.id === id) + 1 })) location.hash = 'desafio-var'; conta?.('desafio.var'); return true;
    } catch (e) { toast(e.message || 'Não deu para abrir esta rodada.'); return false; } finally { if (b) b.disabled = false; }
  }
  const denuncia = e => dialog(h('div', { class: 'f' }, h('h2', {}, 'Denunciar este nome?'), h('p', {}, `Use só se “${e.equipe}” for ofensivo ou expuser alguém. Os pontos da equipe continuam no ranking.`), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'), h('button', { class: 'danger', onclick: async () => { shut(); try { await rpc('denunciar', { p_id: e.id }); toast('Denúncia enviada.'); } catch (x) { toast(x.message); } } }, 'Denunciar'))));
  function semana() {
    if (!sem) return [h('div', { 'aria-live': 'polite' }, erro ? [h('p', { class: 'err' }, erro), h('p', {}, h('button', { onclick: () => { erro = ''; pinta(); busca(true); } }, 'Tentar de novo')), h('p', { class: 'hint' }, 'O treino livre funciona mesmo sem o ranking.')] : h('p', {}, 'Abrindo a arena da semana…'))];
    const res = !!sem.prova, vem = sem.atual && !res && sem.provas.length === 1, t = sem.prova === 2 ? ' com barreira de 6 cm' : ' sem barreira';
    return [h('div', { class: 'dg' }, h('div', {}, h('h1', {}, res ? sem.atual ? `Desafio, nível ${sem.prova}` : `Nível ${sem.prova}, encerrado` : sem.atual ? 'Desafio da semana' : 'Desafio encerrado'), h('p', { class: 'when' }, res ? `${periodo(sem.semana)}. Resgate${t}, até ${sem.maximo} pontos. ` : `${periodo(sem.semana)}. Nível ${TIPOS[sem.nivel].n.toLowerCase()}, até ${sem.maximo} pontos. `, sem.atual && h('span', { class: 'faltam' }, falta() + '.')),
      h('p', { class: 'how' }, !sem.atual ? 'O ranking desta semana já fechou, mas a pista continua aberta para treinar.' : res ? `A pista é a mesma para todo mundo e é só isso que você recebe. ${sem.prova === 2 ? 'As áreas são caixas com parede de 6 cm: a garra precisa levantar a vítima.' : 'As áreas não têm barreira: dá para empurrar ou carregar a vítima.'} Ao enviar, o servidor roda três vezes, com as vítimas em lugares diferentes, e vale a média.` : 'A pista é a mesma para todo mundo e é só isso que você recebe. Escolha os sensores, programe do zero, teste e envie. Pode enviar quantas vezes quiser: fica o seu melhor resultado.'),
      vem ? h('p', { class: 'hint vem' }, 'O Desafio vai recomeçar com sala de resgate, dois níveis, ranking individual e de equipes, e medalha para o pódio. Já dá para treinar em Treino livre.') : null,
      sem.atual ? participar() : h('p', {}, h('button', { class: 'go big', onclick: () => programa({ pista: sem.pista, prova: sem.prova, nome: `Arena de ${dia(sem.semana)}` }) }, 'Treinar nesta pista'), h('button', { style: 'margin-left:8px', onclick: () => nivel(nv) }, 'Ver a semana atual')),
      figura(sem.pista, 'Pista do desafio da semana'), h('p', { class: 'hint' }, conteudo(sem.pista))),
    h('div', {}, ranking(), camp.length ? h('section', { class: 'rk camp', style: 'margin-top:24px' }, h('h2', {}, 'Campeões anteriores'), h('table', {}, h('tbody', {}, camp.map(c => h('tr', {}, h('td', {}, dia(c.semana)), h('td', {}, h('b', {}, c.equipe), h('small', {}, `${c.prova ? nomeP(c.prova) + (c.modo === 'e' ? ', equipes, ' : ', individual, ') : ''}${pt(c.pontos)} pontos em ${tempo(c.tempo)}`)), h('td', { class: 'n' }, h('button', { onclick: async () => { try { sem = arruma(await pede({ p_semana: c.semana, p_prova: c.prova || 0 })); pinta(); scrollTo(0, 0); } catch (e) { toast(e.message); } } }, 'Ver'))))))) : null))];
  }
  // ---------- enviar ----------
  const nova = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
  function enviar(r, eqp, qual = arena?.prova || 0) {
    const res = !!qual;
    if (r.bot.falta) return toast('O robô ainda não está pronto. Abra a aba Montar robô e resolva o que falta.');
    if (r.bot.pi || r.bot.pecas?.some(q => ['rpi', 'rpi5', 'picam', 'pb'].includes(q.t))) return toast('Robô com Raspberry e câmera ainda não vale no ranking. Tire essas peças para enviar.');
    const w0 = r.ws?.dois ? r.ws.dois[0] : r.ws; if (w0?.texto != null ? !w0.texto.trim() : !w0?.blocks?.blocks?.some(b => ['r_inicio', 'a_inicio', 'a_sempre'].includes(b.type) ? b.inputs?.DO : /^k_(inicio$|q)/.test(b.type) && b.next)) return toast('Encaixe blocos no programa antes de enviar.');
    if (!ficha.eu) return ficha.pede('Para participar do Desafio, entre na sua conta', 'A conta é de graça e não pede email. O robô e o programa que você fez continuam aqui.');
    if (res) return enviaConta(r, eqp, qual);
    const err = h('p', { class: 'err', role: 'alert' }), b = h('button', { class: 'go' }, 'Enviar'), nome = h('input', { type: 'text', maxlength: 40, value: eqp?.nome || ls.get('desafio.equipe', '') || ls.get('by', ''), required: true, ...(eqp ? { readonly: true } : {}) });
    dialog(h('form', { onsubmit: async e => {
      e.preventDefault(); const eq = nome.value.replace(/\s+/g, ' ').trim(); if (!eq) { err.textContent = 'Escreva o nome da equipe.'; return; }
      const ch = ls.get('desafio.chaves', {}), k = eq.toLowerCase(); if (eqp) { ch[k] = eqp.chave; ls.set('desafio.chaves', ch); } else if (!ch[k]) { ch[k] = nova(); ls.set('desafio.chaves', ch); } if (!eqp) ls.set('desafio.equipe', eq); b.disabled = true; b.textContent = 'O servidor está rodando…'; err.textContent = '';
      try { const o = await servidor({ acao: 'enviar', prova: qual, chave: ch[k], equipe: eq, bot: r.bot, ws: semPartesTudo(r.ws, r.bot) }); conta?.('desafio.envio'); if (o.id) ls.set('desafio.ids', [...new Set([...meus(), o.id])].slice(-60)); resultado(o, { bot: r.bot, equipe: eq, pista: Object.values(vs).find(v => v.prova === (o.prova || 0))?.pista || arena?.pista }); busca(true, qual || nv); } catch (x) { err.textContent = x.message; b.disabled = false; b.textContent = 'Enviar'; }
    } }, h('h2', {}, res ? `Enviar para o nível ${qual}` : 'Enviar para o ranking'), h('p', {}, res ? 'O servidor roda o seu programa três vezes. As largadas e os lugares das vítimas são os mesmos para todas as equipes, e vale a média.' : 'O servidor roda o seu programa numa largada que é igual para todas as equipes. Vale o resultado de lá.'), h('label', {}, 'Nome da equipe', nome, h('small', {}, eqp ? 'A equipe tem um lugar só em cada ranking, não importa quem envia.' : 'Todos vão ver. Não use nome completo nem contato de aluno.')), h('p', { class: 'hint' }, res ? 'As rodadas ficam gravadas: quem abrir o ranking pode rever no VAR. O seu programa não aparece.' : 'A rodada fica gravada: quem abrir o ranking pode rever no VAR. O seu programa não aparece.'), err, h('div', { class: 'acts' }, h('button', { type: 'button', onclick: shut }, 'Cancelar'), b)));
  }
  // Com conta: quem envia já está escolhido, individual ou a equipe.
  function enviaConta(r, eqp, qual) {
    const eu = ficha.eu, esc = eu.escolha; if (eqp?.time && eu.time?.id !== eqp.time) return toast('Entre de novo na sala da equipe para enviar.');
    if (!esc) return dialog(h('div', { class: 'f' }, h('h2', {}, 'Como você vai participar?'), cartoesModo(null, async m => { if (await escolheModo(m)) enviaConta(r, eqp, qual); }), h('p', { class: 'hint' }, 'Dá para trocar até o primeiro envio. Depois, a escolha vale até domingo.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'))));
    const com = esc.modo === 'e', err = h('p', { class: 'err', role: 'alert' }), b = h('button', { class: 'go' }, 'Enviar'), equipe = com ? nomeE() : eu.a;
    dialog(h('form', { onsubmit: async e => {
      e.preventDefault(); b.disabled = true; b.textContent = 'O servidor está rodando…'; err.textContent = '';
      try { const o = await servidor({ acao: 'enviar', prova: qual, sessao: ficha.sessao, bot: r.bot, ws: semPartesTudo(r.ws, r.bot) }); conta?.('desafio.envio'); rkm = esc.modo; resultado(o, { bot: r.bot, equipe, pista: Object.values(vs).find(v => v.prova === (o.prova || 0))?.pista || arena?.pista }); busca(true, qual); ficha.atualiza().catch(() => { }); } catch (x) { err.textContent = x.message; b.disabled = false; b.textContent = 'Enviar'; }
    } }, h('h2', {}, `Enviar para o nível ${qual}`), h('div', { class: 'dpa' }, h('div', { class: 'rkq' }, com ? ficha.selo(eu.time, 56) : ficha.avatar(eu, 56), h('div', {}, h('b', {}, equipe), h('small', {}, com ? 'Ranking de equipes' : 'Ranking individual')))), h('p', {}, 'O servidor roda o seu programa três vezes. As largadas e os lugares das vítimas são os mesmos para todos, e vale a média.'), esc.presa ? null : h('p', { class: 'hint' }, com ? 'Depois deste envio, a equipe fica valendo para você até domingo.' : 'Depois deste envio, você participa individual até domingo.'), h('p', { class: 'hint' }, 'As rodadas ficam gravadas: quem abrir o ranking pode rever no VAR. O seu programa não aparece.'), err, h('div', { class: 'acts' }, h('button', { type: 'button', onclick: shut }, 'Cancelar'), b)));
  }
  function resultado(o, m) {
    const f = o.oficial, txt = !o.gravado ? 'O robô não marcou pontos na rodada oficial, então nada mudou no ranking.' : o.lugar === 1 ? (o.total === 1 ? 'Você abriu o ranking desta semana.' : `Primeiro lugar entre ${o.total} ${o.modo === 'i' ? 'participantes' : 'equipes'}.`) : `${o.lugar}º lugar entre ${o.total} ${o.modo === 'i' ? 'participantes' : 'equipes'}.`;
    const rd = o.rodadas; dialog(h('div', { class: 'f' }, h('h2', {}, rd ? 'Resultado oficial, média de três' : 'Resultado oficial'), h('p', { class: 'oficial' }, `${pl(f.pontos, 'ponto', 'pontos')} em ${tempo(f.tempo)}`), rd ? h('ol', { class: 'rds' }, rd.map((r, i) => h('li', {}, h('span', {}, `Rodada ${i + 1}`), h('b', {}, pl(r.pontos, 'ponto', 'pontos')), h('small', {}, `${pl(r.vivas + r.mortas, 'vítima', 'vítimas')}, ${r.falhas ? pl(r.falhas, 'falha', 'falhas') : 'sem falhas'}, ${r.chegou ? 'chegou' : 'não chegou'} em ${tempo(r.tempo)}`)))) : null, h('p', {}, rd ? txt : `${f.chegou ? 'Chegou ao fim' : 'Não chegou ao fim'}, ${f.falhas ? pl(f.falhas, 'falha', 'falhas') : 'sem falhas'}. ${txt}`), o.gravado && !o.melhorou && h('p', {}, `Seu melhor resultado continua valendo: ${pl(o.pontos, 'ponto', 'pontos')} em ${tempo(o.tempo)}.`),
      f.falhas ? h('p', { class: 'hint' }, rd ? 'Deu diferente do seu teste? A largada e as vítimas mudam em cada rodada. Veja no VAR onde o robô falhou.' : 'Deu diferente do seu teste? A largada oficial varia um pouco. Veja no VAR onde o robô falhou.') : null, h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Continuar programando'), o.filme && m.pista && h('button', { onclick: () => { if (vr.poe({ ...f, rodadas: rd, prova: o.prova, id: o.gravado && o.melhorou ? o.id : null, filme: o.filme, bot: m.bot, pista: m.pista, equipe: m.equipe, lugar: o.gravado && o.melhorou ? o.lugar : 0, nota: o.gravado && !o.melhorou ? 'No ranking continua valendo o seu melhor envio.' : '' })) { shut(); aba = 'semana'; location.hash = 'desafio-var'; } } }, 'Ver no VAR'), h('button', { class: 'go', onclick: () => { shut(); aba = 'semana'; location.hash = 'desafio'; } }, 'Ver ranking'))));
  }
  // ---------- treino livre ----------
  const guarda = (semente, nivel, pista) => { treino = { semente, nivel }; ls.set('desafio.treino', treino); treinoPista = pista; pinta(); };
  let treinoPista = treino && monta(treino.semente, treino.nivel);
  async function cria(nivel) {
    if (criando) return; criando = true; pinta(); let ultima = null; const ini = performance.now(), ws = EXAMPLES[nivel === 'facil' ? 1 : 3].ws;
    while (performance.now() - ini < 9000) { // sorteia, confere as regras e só aceita se um robô de teste chegar ao fim
      await new Promise(ok => setTimeout(ok)); const s = 1 + Math.floor(Math.random() * 6e7), p = monta(s, nivel), t = p && confere(p); if (!t) continue; ultima = [s, nivel, p];
      const r = prova(p, t, BOT, ws, 0, 2500); if (r?.ok && (nivel === 'dificil' || PROVAS[nivel] || !r.falhas)) break; ultima = null;
    }
    criando = false; if (ultima) guarda(...ultima); else { pinta(); toast('Não saiu uma arena boa desta vez. Tente de novo.'); }
  }
  function livre() {
    const cod = h('input', { type: 'text', maxlength: 10, placeholder: 'M-1ABC2', 'aria-label': 'Código da arena', autocomplete: 'off' });
    return [h('h1', {}, 'Treino livre'), h('p', { class: 'how' }, 'O simulador sorteia uma arena nova dentro das regras da OBR e confere se dá para chegar ao fim. Cada arena tem um código: quem digitar o mesmo código recebe a mesma pista.'),
      h('div', { class: 'novo', role: 'group', 'aria-label': 'Criar arena' }, h('span', {}, h('small', {}, 'Só a linha'), h('span', {}, Object.entries(NIVEIS).map(([k, n]) => h('button', { disabled: criando, title: n.d, 'aria-label': `Criar arena ${n.n.toLowerCase().replace(/o$/, 'a')}`, onclick: () => cria(k) }, n.n)))), h('span', {}, h('small', {}, 'Com resgate, como no Desafio'), h('span', {}, Object.entries(PROVAS).map(([k, n]) => h('button', { disabled: criando, title: n.d, 'aria-label': `Criar arena com resgate, ${n.n.toLowerCase()}`, onclick: () => cria(k) }, n.n)))), h('form', { style: 'display:flex;gap:6px', onsubmit: e => { e.preventDefault(); const a = lerCodigo(cod.value); a ? guarda(a.semente, a.nivel, a.pista) : toast('Esse código não existe. Confira as letras e os números.'); } }, cod, h('button', {}, 'Abrir código'))),
      criando ? h('p', { role: 'status' }, 'Sorteando e testando a arena…') : treinoPista ? h('div', { class: 'dg' }, h('div', {}, figura(treinoPista, 'Pista de treino'), h('p', { class: 'hint' }, conteudo(treinoPista))),
        h('div', {}, h('h2', {}, `Arena ${codigo(treino.semente, treino.nivel)}`), h('p', {}, PROVAS[treino.nivel] ? `${PROVAS[treino.nivel].d}, até ${maximo(trace(treinoPista))} pontos.` : `Nível ${NIVEIS[treino.nivel].n.toLowerCase()}, até ${maximo(trace(treinoPista))} pontos.`), h('p', {}, h('button', { class: 'go big', onclick: () => programa({ pista: treinoPista, prova: { n1: 1, n2: 2 }[treino.nivel] || 0, treino: true, nome: 'Arena ' + codigo(treino.semente, treino.nivel) }) }, 'Montar e programar meu robô')), h('p', {}, h('button', { onclick: copia }, 'Copiar link para a turma')))) : h('p', {}, 'Escolha um nível para sortear a primeira arena.')];
  }
  const copia = async () => { const u = base() + '?a=' + codigo(treino.semente, treino.nivel); try { await navigator.clipboard.writeText(u); toast('Link copiado. Quem abrir recebe esta mesma pista.'); } catch { dialog(h('div', { class: 'f' }, h('h2', {}, 'Link da arena'), h('input', { type: 'text', value: u, readonly: true }), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Fechar')))); } };
  function pinta() {
    const dois = (Object.values(vs)[0] || sem)?.provas.length === 2;
    capa.replaceChildren(h('div', { class: 'seg abas', role: 'group', 'aria-label': 'Tipo de desafio' }, [...(dois ? [[1, 'Nível 1'], [2, 'Nível 2']] : [['semana', 'Desafio da semana']]), ['livre', 'Treino livre']].map(([k, n]) => h('button', { 'aria-pressed': (aba === 'livre' ? k === 'livre' : k === 'semana' || k === nv) + '', onclick: () => { if (k > 0) return nivel(k); aba = k; pinta(); } }, n))), ...(aba === 'semana' ? semana() : livre()).filter(Boolean));
  }
  // O nível 2 tem oficina e programa próprios: a garra é outra e o mesmo robô não serve para os dois.
  let lab = null; const labs = {};
  function pegaLab(p) {
    const q = p === 2 ? 2 : 1; if (labs[q]) return labs[q]; const ed = h('div', { class: 'lab', hidden: true }); root.insertBefore(ed, vr.el);
    const l = initLab({ h, $, ls, toast, dialog, shut, clock, etapa: () => 'estadual', conta, root: ed, chave: q === 2 ? 'desafio.robo2' : 'desafio.robo', desafio: { arena: () => arena, enviar, voltar: () => { location.hash = 'desafio'; } } });
    return labs[q] = { l, get aberto() { return !ed.hidden; }, show() { ed.hidden = false; return l.show(); }, hide() { ed.hidden = true; l.hide(); }, resize() { if (!ed.hidden) l.resize(); } };
  }
  const fecha = () => { for (const q in labs) if (!labs[q].l || labs[q].aberto) labs[q].hide(); };
  ficha.ouve(() => { if (visivel && !lab?.aberto && vr.el.hidden) pinta(); });
  return {
    show(hs) {
      visivel = true; const prog = hs === 'desafio-programar' && arena; if (hs === 'desafio-programar' && !arena) history.replaceState(null, '', '#desafio');
      const vai = hs === 'desafio-var' && vr.tem; if (hs === 'desafio-var' && !vai) history.replaceState(null, '', '#desafio'); capa.hidden = !!prog || vai; if (!vai) vr.hide(); const alvo = prog ? pegaLab(arena.prova) : null; if (lab && lab !== alvo) fecha(); lab = alvo; if (lab) return lab.show(); if (vai) { vr.show(); scrollTo(0, 0); return; } pinta(); if (!sem || (sem.atual && Date.now() - sem.quando > 2e4)) busca();
    },
    // Para a sala de equipe: a prova da semana do nível dela, já buscada, e o envio.
    semanaAtual: (p = 1) => vs[p]?.atual ? daSemana(vs[p]) : null, busca: (p = 1) => vs[p]?.atual && Date.now() - vs[p].quando < 6e5 ? Promise.resolve() : busca(false, p), enviarEquipe: (r, e, p) => enviar(r, e, vs[p]?.prova || 0), comConta: () => !!Object.values(vs)[0]?.contas, atualiza() { if (visivel && !lab?.aberto) pinta(); },
    hide() { visivel = false; fecha(); lab = null; vr.hide(); }, resize() { lab?.resize(); if (!vr.el.hidden) vr.resize(); }, rever, get filme() { return vr.dados; },
    codigo(c) { const a = lerCodigo(c); if (!a) return toast('Esse código de arena não existe.'); aba = 'livre'; guarda(a.semente, a.nivel, a.pista); location.hash = 'desafio'; },
  };
}
