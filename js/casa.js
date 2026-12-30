// A mudança de lineobr.netlify.app para www.roboline.com.br. O navegador separa o que cada endereço guarda, então os projetos
// viajam na mesma aba, depois do "#" da barra de endereço, que não vai para nenhum servidor. Só entra o que a pessoa pediu para trazer.
const C = globalThis.__casas || { novas: ['https://www.roboline.com.br', 'https://roboline.com.br'], velha: 'https://lineobr.netlify.app' }, TAM = C.tam || 4e5, PRE = 'obr.';
export const nova = C.novas.includes(location.origin), velha = location.origin === C.velha;
const FORA = /^(painel|uso\.dia|boas|vista|mudou|adiou|trazer|trouxe|ficha\..*)$/, CHAVE = /^[a-z][\w.-]{0,60}$/i, CRUA = new Set(['som', 'sokit', 'guia']);
const le = k => { try { return localStorage.getItem(PRE + k); } catch { return null; } }, poe = (k, v) => { try { v == null ? localStorage.removeItem(PRE + k) : localStorage.setItem(PRE + k, v); return true; } catch { return false; } };
const tudo = () => { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i).slice(PRE.length); if (!localStorage.key(i).startsWith(PRE) || FORA.test(k)) continue; const v = localStorage.getItem(PRE + k); if (v && v !== 'null') o[k] = v; } } catch { } return o; };
const obj = v => { try { return JSON.parse(v); } catch { return null; } };
// ---- o pacote ----
const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const passa = async (a, T) => new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new T('gzip'))).arrayBuffer());
export async function embrulha(o) { const a = new TextEncoder().encode(JSON.stringify({ v: 1, d: o })); try { return 'g' + b64(await passa(a, CompressionStream)); } catch { return 'j' + b64(a); } }
export async function abre(s) { const a = de64(s.slice(1)), t = JSON.parse(new TextDecoder().decode(s[0] === 'g' ? await passa(a, DecompressionStream) : a)); if (t?.v !== 1 || typeof t.d !== 'object') throw Error('pacote'); const o = {}; for (const [k, v] of Object.entries(t.d)) if (CHAVE.test(k) && !FORA.test(k) && typeof v === 'string' && (CRUA.has(k) || obj(v) != null)) o[k] = v; return o; }
// ---- juntar sem perder nada de nenhum dos dois lados ----
const id = x => x && typeof x === 'object' ? x.id ?? x.codigo ?? x.cod ?? x.em ?? x.at ?? JSON.stringify(x) : x, blocos = w => !!w?.blocks?.blocks?.some(b => b.inputs?.DO || b.next);
/** O robô e o programa têm alguma coisa? */
const usado = s => !!s && !!(s.bot?.pecas?.length || Object.values(s.tx || {}).some(t => t?.trim?.()) || blocos(s.ws));
function projeto(s, nome, n) { const k = s.bot.kit, me = s.fonte === 'texto' && s.tx?.[k] != null ? { texto: s.tx[k] } : s.ws, o = s.par?.[k], vz = { blocks: { languageVersion: 0, blocks: [] } }, ou = o ? o.fonte === 'texto' && o.tx != null ? { texto: o.tx } : o.ws || vz : vz; return { id: n, name: (s.name || nome).slice(0, 40), bot: s.bot, ws: s.bot.dois ? { dois: s.hb ? [ou, me] : [me, ou] } : me }; }
const MAPA = new Set(['keys', 'mandados', 'teorica.vistas']), feitos = p => Object.values(p?.feito || {}).reduce((s, l) => s + (l?.length || 0), 0);
/** `N`: o que já está aqui; `V`: o que veio. Devolve o que gravar e a conta do que chegou. `exemplo`: a pista que o site abre sozinho. */
export function junta(N, V, exemplo = '', agora = Date.now()) {
  const n = {}, v = {}, o = {}; for (const k in N) n[k] = CRUA.has(k) ? N[k] : obj(N[k]); for (const k in V) v[k] = CRUA.has(k) ? V[k] : obj(V[k]); const grava = (k, x) => { o[k] = CRUA.has(k) ? x : JSON.stringify(x); n[k] = x; }, L = k => Array.isArray(v[k]) ? v[k] : [];
  const extra = { projs: [], saves: [] };
  for (const [k, nome] of [['lab', 'Robô do endereço antigo'], ['desafio.robo', 'Robô do Desafio']]) if (usado(v[k])) { if (!usado(n[k])) { grava(k, v[k]); if (k === 'lab') for (const q of ['guia', 'sokit']) if (v[q] != null) grava(q, v[q]); } else if (JSON.stringify(n[k]) !== JSON.stringify(v[k])) extra.projs.push(projeto(v[k], nome, agora + extra.projs.length)); }
  const pv = v.meta?.eq || v.meta?.ro || v.meta?.id ? v.rascunho : v.track && { track: v.track, meta: v.meta }, tem = pv?.track && Object.keys(pv.track.cells || {}).length && JSON.stringify(pv.track) !== exemplo, limpa = !n.track || JSON.stringify(n.track) === exemplo;
  if (tem) { if (limpa) { grava('track', pv.track); grava('meta', pv.meta || {}); if (v.etapa) grava('etapa', v.etapa); } else if (JSON.stringify(n.track) !== JSON.stringify(pv.track)) extra.saves.push({ id: agora + 7, name: pv.meta?.name || 'Pista do endereço antigo', at: agora, data: pv.track }); }
  for (const k in v) {
    if (['lab', 'desafio.robo', 'track', 'meta', 'rascunho', 'guia'].includes(k) || v[k] == null) continue; const a = n[k], b = v[k];
    if (Array.isArray(b)) { const ja = new Set((Array.isArray(a) ? a : []).map(id)), no = new Set((Array.isArray(a) ? a : []).map(x => x?.name).filter(Boolean)), novos = b.filter(x => !ja.has(id(x))).map(x => k === 'projs' && no.has(x.name) ? { ...x, name: (x.name.slice(0, 31) + ' (antigo)') } : x); if (novos.length) grava(k, [...(Array.isArray(a) ? a : []), ...novos]); }
    else if (k === 'desafio.chaves') grava(k, { ...a, ...b }); // a chave mais antiga é a que vale no ranking
    else if (MAPA.has(k)) grava(k, { ...b, ...a }); else if (k === 'passos') { if (feitos(b) > feitos(a)) grava(k, b); } else if (a == null || a === '') grava(k, b);
  }
  const miolo = x => JSON.stringify(x.data || [x.bot?.pecas, x.ws]); for (const k in extra) { const ja = new Set((n[k] || []).map(miolo)), l = extra[k].filter(x => !ja.has(miolo(x))); if (l.length) grava(k, [...(n[k] || []), ...l]); }
  const conta = { projetos: L('projs').length, pistas: L('saves').length, ladrilhos: L('meus').length, pecas: L('pecas').length, equipes: new Set([...L('equipe.minhas').map(id), ...Object.keys(v['desafio.chaves'] || {})]).size, robo: +usado(v.lab), pista: +!!tem };
  return { grava: o, conta, algo: Object.values(conta).some(Boolean) || !!feitos(v.passos) || L('teorica.hist').length > 0 || L('rounds').length > 0 };
}
// ---- a viagem ----
const H = location.hash, Q = location.search, foto = tudo(); let nv = null;
const limpaH = h => history.replaceState(null, '', location.pathname + location.search + (h || ''));
/** O endereço novo já abre este site? Responde a origem, ou null. */
export const viva = (() => { let p = null; return () => p ||= (async () => { for (const o of C.novas) try { const r = await fetch(o + '/casa.json', { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout?.(6000) }); if (r.ok && (await r.json()).casa === 'roboline') return nv = o; } catch { } return null; })(); })();
/** O começo dos links de convite: do endereço antigo já saem com o novo. */
export const base = () => velha && nv ? nv + '/' : location.origin + location.pathname;
const busca = () => { const t = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''); if (!poe('trazer', JSON.stringify({ t, em: Date.now() }))) return false; location.href = `${C.velha}/#levar=${t}.${C.novas.indexOf(location.origin)}.0`; return true; };
let chegou = null, saindo = false;
if (velha) { const m = /^#levar=([0-9a-f]{32})\.(\d)\.(\d{1,3})$/.exec(H); if (m && C.novas[+m[2]]) { saindo = true; limpaH(); (async () => { let p = null; try { p = sessionStorage.getItem('mudanca.' + m[1]); } catch { } if (!p) { p = Object.keys(foto).length ? await embrulha(foto) : ''; if (p.length > TAM) try { sessionStorage.setItem('mudanca.' + m[1], p); } catch { } } const n = Math.max(1, Math.ceil(p.length / TAM)), i = +m[3]; if (i === n - 1) { try { sessionStorage.removeItem('mudanca.' + m[1]); } catch { } poe('mudou', String(Date.now())); } location.replace(`${C.novas[+m[2]]}/#trazer=${m[1]}.${i}.${n}.${p.slice(i * TAM, (i + 1) * TAM)}`); })(); } }
if (nova) {
  const m = /^#trazer=([0-9a-f]{32})\.(\d{1,3})\.(\d{1,3})\.([\w-]*)$/.exec(H); if (/^#(trazer=|mudanca$)/.test(H)) limpaH();
  if (H === '#mudanca') saindo = busca();
  else if (m) { const t = obj(le('trazer')), i = +m[2], n = +m[3]; if (t?.t !== m[1] || Date.now() - t.em > 9e5) chegou = Promise.resolve(null); else { let s = m[4]; try { if (n > 1) { s = (sessionStorage.getItem('trazer.p') || '').slice(0, i * TAM) + s; sessionStorage.setItem('trazer.p', s); } } catch { } if (i < n - 1) { saindo = true; location.replace(`${C.velha}/#levar=${m[1]}.${C.novas.indexOf(location.origin)}.${i + 1}`); } else { poe('trazer', null); try { sessionStorage.removeItem('trazer.p'); } catch { } chegou = s ? abre(s).catch(() => null) : Promise.resolve({}); } } }
}
// ---- telas ----
export function initCasa({ h, $, toast, dialog, shut, exemplo }) {
  const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`, trazer = () => { if (!busca()) toast('Este navegador não deixa guardar nada. Saia da janela anônima e tente de novo.'); }, botao = (t = 'Trazer do endereço antigo') => nova ? h('button', { type: 'button', onclick: trazer }, t) : null;
  if (nova) {
    const pe = $('#pe'); pe?.append(h('button', { class: 'pe-m', type: 'button', onclick: trazer }, 'Usava o Line? Trazer meus projetos'));
    try { if (sessionStorage.getItem('trouxe')) { sessionStorage.removeItem('trouxe'); setTimeout(() => toast('Pronto! O que você tinha no endereço antigo já está aqui.'), 600); } } catch { }
    chegou?.then(V => {
      if (!V) return dialog(h('div', { class: 'f' }, h('h2', {}, 'Não deu para trazer'), h('p', {}, 'A viagem entre os dois endereços foi interrompida. Nada foi perdido: seus projetos continuam no endereço antigo.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Agora não'), h('button', { class: 'go', onclick: trazer }, 'Tentar de novo'))));
      const J = junta(tudo(), V, exemplo), c = J.conta, l = [c.projetos && pl(c.projetos, 'projeto de robô', 'projetos de robô'), c.pistas && pl(c.pistas, 'pista', 'pistas'), c.ladrilhos && pl(c.ladrilhos, 'ladrilho criado', 'ladrilhos criados'), c.pecas && pl(c.pecas, 'peça criada', 'peças criadas'), c.equipes && pl(c.equipes, 'equipe', 'equipes'), (c.robo || c.pista) && `${c.robo ? 'o robô' : ''}${c.robo && c.pista ? ' e ' : ''}${c.pista ? 'a pista' : ''} que você deixou na mesa`].filter(Boolean);
      if (!J.algo) return dialog(h('div', { class: 'f' }, h('h2', {}, 'Nada salvo neste navegador'), h('p', {}, 'O endereço antigo não tem projetos seus neste aparelho e neste navegador. Se você usava em outro aparelho, ou abria pelo Instagram, faça isto por lá.'), h('div', { class: 'acts' }, h('button', { class: 'go', onclick: shut }, 'Entendi'))));
      dialog(h('div', { class: 'f' }, h('h2', {}, 'Seus projetos chegaram'), l.length ? h('ul', { class: 'casa-l' }, l.map(t => h('li', {}, t))) : h('p', {}, 'Chegou o seu progresso nas missões e na prova teórica.'), h('p', { class: 'hint' }, 'O que já está neste endereço não se perde, e o endereço antigo fica como está.'), h('div', { class: 'acts' }, h('button', { onclick: shut }, 'Agora não'), h('button', { class: 'go', onclick: () => {
        const antes = {}; for (const k in J.grava) { antes[k] = le(k); if (!poe(k, J.grava[k])) { for (const q in antes) poe(q, antes[q]); shut(); return toast('Não coube na memória deste navegador. Exclua pistas ou projetos antigos e tente de novo.'); } }
        poe('trouxe', String(Date.now())); poe('boas', '1'); try { sessionStorage.setItem('trouxe', '1'); } catch { } location.reload();
      } }, 'Trazer tudo'))));
    });
  }
  if (velha && !saindo) viva().then(o => {
    if (!o) return; const tem = junta({}, foto, exemplo).algo; if (!tem || le('mudou')) return location.replace(o + location.pathname + (Q || /=/.test(H) ? Q + H : location.hash)); // com o convite que veio no link
    const pe = $('#pe'), ir = () => { location.href = o + '/#mudanca'; }; pe?.append(h('button', { class: 'pe-m', type: 'button', onclick: ir }, 'O Line agora é Roboline: levar meus projetos'));
    if (Q || /=/.test(H) || Date.now() - (+le('adiou') || 0) < 2e7 || $('#dlg').open) return; // com convite ou prova aberta, o aviso espera
    dialog(h('div', { class: 'f' }, h('h2', {}, 'O Line agora é Roboline'), h('p', {}, 'O site mudou para ', h('b', {}, 'roboline.com.br'), '. É o mesmo simulador, com tudo o que você já usa. Seus robôs, programas, pistas e equipes vão junto.'), h('div', { class: 'acts' }, h('button', { onclick: () => { poe('adiou', String(Date.now())); shut(); } }, 'Agora não'), h('button', { class: 'go', onclick: ir }, 'Levar tudo para lá'))));
  });
  return { botao, trazer };
}
