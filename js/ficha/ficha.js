// A conta de quem usa: apelido e senha, sem email. Aqui ficam a sessão, as fotos e o que as outras telas precisam saber. As telas estão em telas.js.
import { criaNuvem, MESA } from './nuvem.js';
import { base } from '../casa.js';
const PT = 'jan fev mar abr mai jun jul ago set out nov dez'.split(' '), MES = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ');
export const CORES = ['#ff6a2b', '#3b86c4', '#e8b92e', '#8560cc', '#2ea37f', '#d9365e', '#12a4b8', '#eceef0'], LUGAR = ['', 'ouro', 'prata', 'bronze'];
export const FUNCOES = { programador: ['Programador', 'Programadora', 'Programação', 'Escreve o programa e ajusta o robô na pista.', '<path d="M9 7L3 13l6 6M17 7l6 6-6 6"/>'], engenheiro: ['Engenheiro', 'Engenheira', 'Engenharia', 'Projeta, monta e reforça o robô.', '<path d="M4 22L15 11"/><path d="M14 5a6 6 0 0 0 7 7 6 6 0 0 1-9 2 6 6 0 0 1 2-9z"/>'], lider: ['Líder', 'Líder', 'Liderança', 'Organiza a equipe e decide a estratégia.', '<path d="M6 23V4M6 5h14l-3.5 4.5L20 14H6"/>'], tutor: ['Tutor', 'Tutora', 'Tutoria', 'Orienta e tira dúvidas. É a função do professor.', '<path d="M13 5L2 10l11 5 11-5z"/><path d="M6.5 12.5V18c2 2 11 2 13 0v-5.5"/>'] };
/** "4 a 10 jan" ou "4 a 10 de janeiro" */
export const semanaT = (iso, longo) => { const [y, m, d] = iso.split('-').map(Number), a = new Date(y, m - 1, d), b = new Date(y, m - 1, d + 6), M = longo ? MES : PT, de = longo ? ' de ' : ' '; return a.getMonth() === b.getMonth() ? `${a.getDate()} a ${b.getDate()}${de}${M[b.getMonth()]}` : `${a.getDate()}${de}${M[a.getMonth()]} a ${b.getDate()}${de}${M[b.getMonth()]}`; };
export function criaFicha({ h, $, ls, toast, dialog, shut, DB, usado, chegou }) {
  let eu = null, sessao = '', ss = false, telas = null, pronto = null, livre = true, trocando = false, visto = 0; const ouvem = new Set(), avisa = () => ouvem.forEach(f => { try { f(eu); } catch (e) { console.warn(e); } });
  try { sessao = sessionStorage.getItem('obr.ficha') || ''; ss = !!sessao; } catch { } sessao ||= ls.get('ficha.sessao', '') || '';
  async function rpc(f, a = {}, op = {}) {
    let r; try { r = await fetch(`${DB.url}/rest/v1/rpc/${f}`, { method: 'POST', headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify(op.livre ? a : { p_sessao: sessao, ...a }), ...(op.saindo ? { keepalive: true } : { signal: AbortSignal.timeout?.(25000) }) }); } catch { throw Object.assign(new Error('Sem conexão. Confira a internet e tente de novo.'), { rede: true }); }
    const j = await r.json().catch(() => undefined); if (r.ok && j !== undefined) { if (j?.erro) throw new Error(j.erro); return j; }
    if (j?.code === 'SE001') { perdeu(); throw new Error('A sua sessão terminou. Entre de novo na sua conta.'); } if (j?.code === 'PGRST202') throw Object.assign(new Error('As contas ainda não estão prontas. Tente de novo mais tarde.'), { falta: true }); throw new Error(j?.code === 'P0001' ? j.message : 'O servidor não respondeu. Tente de novo em instantes.');
  }
  const guardaS = (t, temporaria) => { sessao = t; ss = temporaria; try { temporaria ? sessionStorage.setItem('obr.ficha', t) : sessionStorage.removeItem('obr.ficha'); } catch { } ls.set('ficha.sessao', temporaria ? null : t || null); if (!t) try { localStorage.removeItem('obr.ficha.sessao'); } catch { } };
  function perdeu() { guardaS('', false); eu = null; ls.set('ficha.eu', null); nuvem.para(); avisa(); }
  const nuvem = criaNuvem({ ls, rpc, usado, toast, livre: () => livre || trocando, avisa(r) { visto = Date.now(); if (r.chegou) chegou?.(); if (r.oferta.length && !$('#dlg').open) { let abre = false; const d = dialog(h('div', { class: 'f' }, h('h2', {}, 'Seu robô mudou em outro aparelho'), h('p', {}, 'Abra a versão mais nova para continuar de onde parou. Se preferir ficar com a que está aqui, a outra vai para Projetos.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Ficar com esta'), h('button', { class: 'go', onclick: () => { abre = true; shut(); } }, 'Abrir a mais nova')))); d.addEventListener('close', () => { nuvem.aceita(r.oferta, abre); if (abre) location.reload(); }, { once: true }); } } });
  // ---------- fotos ----------
  const fotos = new Map(), espera = { m: new Map(), g: new Map() }; let tf = 0;
  function foto(id, grande) { const k = (grande ? 'g' : 'm'), c = k + id; if (!fotos.has(c)) fotos.set(c, new Promise(ok => { espera[k].set(id, ok); clearTimeout(tf); tf = setTimeout(busca, 30); })); return fotos.get(c); }
  async function busca() { for (const k of ['m', 'g']) { const l = [...espera[k]]; espera[k].clear(); const n = k === 'g' ? 6 : 60; for (let i = 0; i < l.length; i += n) { const p = l.slice(i, i + n); rpc('fotos_ver', { p_ids: p.map(q => q[0]).join(), p_grande: k === 'g' }, { livre: true }).then(r => p.forEach(([id, ok]) => ok(/^[A-Za-z0-9+/=]+$/.test(r[id] || '') ? 'data:image/jpeg;base64,' + r[id] : null)), () => p.forEach(([id, ok]) => { fotos.delete(k + id); ok(null); })); } } }
  const poe = (img, id, grande) => { if (id) foto(id, grande).then(u => { if (u) { img.src = u; img.classList.remove('pd'); } }); return img; };
  const sigla = n => { const p = String(n || '').replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/); return ((p[0]?.[0] || '') + (p.length > 1 ? p.at(-1)[0] : p[0]?.[1] || '')).toUpperCase(); };
  /** Selo da equipe: a foto, ou as iniciais sobre a cor. */
  const selo = (t, s) => { const claro = /^#(e|f)[0-9a-f](b|c|d|e|f)/i.test(t.cor) || t.cor === '#eceef0', e = h('span', { class: 'fselo' + (claro ? ' cl' : ''), style: `--s:${s}px;--f:${t.cor}`, role: 'img', 'aria-label': `Selo da equipe ${t.nome}` }, h('i', {}, sigla(t.nome))); if (t.foto) foto(t.foto, s > 100).then(u => { if (u) e.replaceChildren(h('img', { src: u, alt: '' })); }); return e; };
  /** Foto redonda da pessoa, com o selo da equipe embaixo. */
  const avatar = (c, s, { comSelo = true } = {}) => { const x = c || { fundo: '#25282c' }; return h('span', { class: 'fav', style: `--s:${s}px;--f:${x.fundo || '#ff6a2b'}` }, poe(h('img', { class: 'pd', src: 'img/robo.webp', alt: x.a ? `Foto de ${x.a}` : '', loading: 'lazy' }), x.foto, s > 100), comSelo && x.selo ? selo(x.selo, Math.round(s * .36)) : null); };
  const icone = k => { const e = h('span', { class: 'fic', 'aria-hidden': 'true' }); e.innerHTML = `<svg viewBox="0 0 26 26">${FUNCOES[k][4]}</svg>`; return e; };
  const funcao = c => c?.f && FUNCOES[c.f] ? h('span', { class: 'ffu' }, icone(c.f), FUNCOES[c.f][c.m ? 1 : 0]) : null;
  /** Medalha pendurada na fita: a cor e o selo da equipe, ou branca com a listra para a individual. */
  const medalha = (m, w = 138) => h('div', { class: 'fmd', style: `--w:${w}px;--c:${m.modo === 'e' ? m.time?.cor || '#4a5158' : '#e8ebee'}` }, h('div', { class: 'ffi' + (m.modo === 'e' ? '' : ' in') }, m.modo === 'e' && m.time ? selo(m.time, Math.round(w * .28)) : null), h('img', { src: `img/${LUGAR[m.lugar]}.webp`, alt: `Medalha de ${LUGAR[m.lugar]}`, loading: 'lazy' }), h('b', {}, `${m.lugar}º lugar`), h('small', {}, semanaT(m.semana)), h('small', {}, `Nível ${m.prova}`));
  const ligaP = c => c && !c.so ? '#perfil-' + encodeURIComponent(c.a) : null;
  // ---------- topo ----------
  const quem = $('#quem'), quemM = $('#quemm'); const topo = () => { for (const e of [quem, quemM]) { if (!e) continue; e.classList.toggle('dentro', !!eu); e.href = '#conta'; e.replaceChildren(...(eu ? [avatar(eu, e === quem ? 42 : 34), h('span', {}, eu.a)] : [h('span', {}, 'Entrar')])); e.setAttribute('aria-label', eu ? `Meu perfil: ${eu.a}` : 'Entrar ou criar conta'); } }; ouvem.add(topo); topo();
  // ---------- entrar e sair ----------
  const poeEu = o => { eu = o; ls.set('ficha.eu', o); avisa(); return o; };
  const T = () => telas ||= import('./telas.js').then(m => m.criaTelas({ h, $, ls, toast, dialog, shut, ficha, nuvem, rpc })).catch(e => { telas = null; throw e; });
  const chave = a => a.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
  async function entrou(o, temporaria) { guardaS(o.sessao, !!temporaria); poeEu(o.eu); if (nuvem.estado.a !== chave(o.eu.a)) nuvem.zera(chave(o.eu.a)); }
  /** Traz e leva os projetos. Recarrega a página se o robô que está na mesa mudou. `troca`: acabou de entrar na conta, então vale o que veio dela. */
  async function sincroniza(troca) { trocando = !!troca; try { const r = await nuvem.agora(); if (r?.mudouMesa) location.reload(); return r; } finally { trocando = false; } }
  async function sai() {
    let falta = false; try { await nuvem.agora(); falta = nuvem.pendente(); } catch { falta = nuvem.pendente(); }
    if (falta && !await pergunta('Sair mesmo assim?', 'Algumas mudanças ainda não foram para a sua conta. Se você sair agora, elas ficam só neste aparelho.', 'Sair')) return;
    nuvem.para(); rpc('conta_sair', {}, { saindo: true }).catch(() => { }); nuvem.tira(); const t = eu?.time?.id; if (t) { ls.set('equipe.minhas', ls.get('equipe.minhas', []).filter(x => !x.time)); ls.set('equipe.atual', null); } guardaS('', false); eu = null; ls.set('ficha.eu', null); location.hash = 'montar'; location.reload();
  }
  const pergunta = (t, x, sim, perigo = true) => new Promise(ok => { let r = false; const d = dialog(h('div', { class: 'f' }, h('h2', {}, t), h('p', {}, x), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Cancelar'), h('button', { class: perigo ? 'danger' : 'go', onclick: () => { r = true; shut(); } }, sim)))); d.addEventListener('close', () => ok(r), { once: true }); });
  /** Pede para entrar, dizendo por quê, e volta para onde a pessoa estava. */
  function pede(tit, txt, volta = location.hash) { ficha.volta = volta.replace(/^#/, ''); dialog(h('div', { class: 'f' }, h('h2', {}, tit), h('p', {}, txt), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Agora não'), h('button', { onclick: () => { shut(); location.hash = 'conta-entrar'; } }, 'Já tenho conta'), h('button', { class: 'go', onclick: () => { shut(); location.hash = 'conta-criar'; } }, 'Criar conta')))); }
  const ficha = {
    get eu() { return eu; }, get logado() { return !!sessao; }, get sessao() { return sessao; }, get temporaria() { return ss; }, volta: '', rpc, poeEu, entrou, sincroniza, sai, pergunta, pede, foto, selo, avatar, icone, funcao, medalha, ligaP, chave, nuvem, base, CORES, FUNCOES, semanaT,
    ouve(f) { ouvem.add(f); }, esquece: () => fotos.clear(),
    async atualiza() { if (!sessao) return null; return poeEu(await rpc('conta_eu')); },
    /** Uma chave guardada mudou: leva para a conta daqui a pouco. */
    mudou(k) { if (sessao && !nuvem.trava && (k in { projs: 1, saves: 1, meus: 1, pecas: 1 } || MESA.includes(k))) nuvem.logo(MESA.includes(k) ? 15000 : 3000); }, apagou(t, id) { if (sessao) nuvem.apagou(t, id); },
    /** Depois de salvar um projeto: diz onde ele está e, na primeira vez, oferece a conta. */
    salvou(o) { if (sessao) { nuvem.logo(500); return toast(`${o} na sua conta.`); } if (ls.get('ficha.convite')) return toast(`${o} neste aparelho.`); ls.set('ficha.convite', 1); pede(`${o} neste aparelho`, 'Quer abrir em outro também? Crie uma conta: é de graça, não pede email e guarda seus robôs, programas e pistas.'); },
    async mostra(hs) { const v = $('#v-conta'); if (!telas) v.replaceChildren(h('p', { role: 'status' }, 'Abrindo…')); try { await (await T()).mostra(hs); } catch (e) { console.warn(e); v.replaceChildren(h('p', { class: 'err' }, e.message || 'A página não carregou.'), h('p', {}, h('button', { onclick: () => ficha.mostra(hs) }, 'Tentar de novo'))); } }, telas: T,
    inicia() {
      if (!sessao) return pronto = Promise.resolve(null); eu = ls.get('ficha.eu'); avisa(); addEventListener('pointerdown', () => { livre = false; }, { once: true, capture: true }); addEventListener('keydown', () => { livre = false; }, { once: true, capture: true });
      return pronto = (async () => { try { await ficha.atualiza(); } catch (e) { if (sessao) nuvem.logo(30000); return eu; } if (nuvem.estado.a !== chave(eu.a)) nuvem.zera(chave(eu.a)); sincroniza(false).catch(() => { }); if (eu.novas?.length) T().then(t => t.novas(eu.novas)).catch(() => { }); return eu; })();
    }, get pronto() { return pronto; }, get livre() { return livre; },
  };
  const some = () => { if (sessao && (document.hidden ? nuvem.pendente() : Date.now() - visto > 60000)) sincroniza(false).catch(() => { }); }; document.addEventListener('visibilitychange', some); addEventListener('online', () => { if (sessao) nuvem.logo(1500); }); addEventListener('guardou', e => ficha.mudou(e.detail));
  return ficha;
}
