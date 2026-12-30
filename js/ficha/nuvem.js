// Leva os projetos entre o aparelho e a conta. Cada projeto, pista, ladrilho ou peça é um item com versão: se dois aparelhos mudarem o mesmo, os dois ficam.
import { idDe } from '../criar/solido.js';
const J = JSON.stringify, clone = o => JSON.parse(J(o));
/** Resumo curto de um texto, só para saber se mudou. */
export const marca = t => { let a = 0x811c9dc5, b = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b, 33) + c | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + t.length.toString(36); };
export const LISTAS = { projs: q => q.id, saves: q => q.id, meus: q => q.id, pecas: q => q.d && idDe(q.d) }, MESA = ['lab', 'desafio.robo', 'desafio.robo2'];
const limpo = id => String(id).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 60), nomeDe = q => String(q.name || q.n || q.d?.n || '').slice(0, 60);
/** Tudo o que este aparelho tem: { chave: { d: texto, n: nome } }. */
export function daqui(ls, usado) {
  const o = {}; for (const t in LISTAS) for (const q of ls.get(t, []) || []) { const id = q && LISTAS[t](q); if (id != null && id !== '') o[`${t}/${limpo(id)}`] ??= { d: J(q), n: nomeDe(q) }; }
  for (const k of MESA) { const s = ls.get(k); if (s && usado(k, s)) o['mesa/' + k] = { d: J(s), n: s.name || '' }; } return o;
}
/** Decide o que fazer com cada item. `L`: aqui; `S`: lista do servidor { k: { v, x } }; `B`: o que já foi igual nos dois lados { k: [versão, marca] }; `fora`: não são desta conta; `apagados`: excluídos aqui. */
export function plano(L, S, B, fora = [], apagados = []) {
  const sobe = [], desce = [], some = [], f = new Set(fora), ap = new Set(apagados);
  for (const k of new Set([...Object.keys(L), ...Object.keys(S)])) {
    if (f.has(k)) continue; const l = L[k], s = S[k], b = B[k], mudouL = l && (!b || b[1] !== marca(l.d)), mudouS = s && (!b || b[0] !== s.v);
    if (ap.has(k) && !l) { if (s && !s.x && !(b && mudouS)) sobe.push({ k, n: '', b: s.v, d: null }); else if (s && !s.x) desce.push({ k }); continue; }
    if (!l) { if (s && !s.x) desce.push({ k }); continue; }
    if (!s) { sobe.push({ k, n: l.n, b: 0, d: l.d }); continue; }
    if (!mudouS) { if (mudouL) sobe.push({ k, n: l.n, b: s.v, d: l.d }); continue; }
    if (s.x) { if (mudouL) sobe.push({ k, n: l.n, b: s.v, d: l.d }); else some.push(k); continue; }
    desce.push({ k, briga: !!mudouL });
  } return { sobe, desce, some };
}
export function criaNuvem({ ls, rpc, usado, avisa, toast, livre = () => true }) {
  const est = () => ls.get('ficha.sinc', null) || { a: '', b: {}, fora: [], ap: [] }, poe = e => ls.set('ficha.sinc', e), muda = f => { const e = est(); f(e); poe(e); }; let correndo = null, denovo = false, tm = 0, cheio = false;
  // guarda e confere: navegador cheio não pode parecer que salvou
  const grava = (k, v) => { ls.set(k, v); try { return localStorage.getItem('obr.' + k) === J(v); } catch { return false; } };
  function recebe(k, d, briga, copias) {
    const i = k.indexOf('/'), t = k.slice(0, i), id = k.slice(i + 1), q = JSON.parse(d);
    if (t === 'mesa') { if (!MESA.includes(id)) return true; if (briga) { copias.push(projeto(q, 'Robô do outro aparelho')); return true; } return grava(id, q); }
    if (!LISTAS[t]) return true; const l = [...(ls.get(t, []) || [])], j = l.findIndex(x => limpo(LISTAS[t](x)) === id); if (j < 0) l.push(q); else { if (briga && t !== 'pecas') { const c = clone(l[j]); if (t === 'meus') { c.id = 'u' + Math.random().toString(36).slice(2, 10); c.n = `${String(c.n || 'Ladrilho').slice(0, 24)} (cópia)`; } else { c.id = Date.now() + Math.floor(Math.random() * 1e6); c.name = `${String(c.name || 'Projeto').slice(0, 30)} (cópia)`; } l.push(c); } l[j] = q; }
    if (t === 'projs' || t === 'saves') l.sort((a, b) => (+b.at || +b.id || 0) - (+a.at || +a.id || 0)); return grava(t, l);
  }
  /** Um robô da mesa vira um projeto da lista. */
  function projeto(s, nome) { const k = s.bot?.kit, tx = s.fonte === 'texto' && s.tx?.[k] != null; return { id: Date.now() + Math.floor(Math.random() * 1e6), name: s.name || nome, bot: s.bot, ws: tx ? { texto: s.tx[k] } : s.ws }; }
  async function roda() {
    const e = est(), ap0 = new Set(e.ap), L = daqui(ls, usado), S = Object.fromEntries((await rpc('nuvem_lista')).map(q => [q.k, q])), P = plano(L, S, e.b, e.fora, e.ap), copias = [], base = (k, v) => muda(q => { if (v) q.b[k] = v; else delete q.b[k]; }); let mudouMesa = false, chegou = 0; const oferta = [];
    // 1. desce o que é novo lá
    for (let i = 0; i < P.desce.length; i += 12) {
      const lote = P.desce.slice(i, i + 12), r = await rpc('nuvem_pega', { p_chaves: lote.map(q => q.k) });
      for (const q of lote) {
        const x = r[q.k]; if (!x?.d) continue; const igual = L[q.k]?.d === x.d, mesa = q.k.startsWith('mesa/'); if (mesa && !igual && !q.briga && L[q.k] && !livre()) { oferta.push({ k: q.k, d: x.d, v: x.v }); continue; } // a pessoa está mexendo: pergunta antes
        if (!igual && !recebe(q.k, x.d, q.briga, copias)) { if (!cheio) toast('Este navegador está cheio e não coube tudo da sua conta. Exclua projetos antigos.'); cheio = true; continue; }
        base(q.k, [x.v, mesa && q.briga && !igual ? '' : marca(x.d)]); if (!igual) { chegou++; if (mesa && !q.briga) mudouMesa = true; }
      }
    }
    if (copias.length) grava('projs', [...copias, ...ls.get('projs', [])]);
    // 2. some o que foi excluído em outro aparelho
    for (const k of P.some) { const i = k.indexOf('/'), t = k.slice(0, i), id = k.slice(i + 1); if (LISTAS[t]) ls.set(t, ls.get(t, []).filter(x => limpo(LISTAS[t](x)) !== id)); base(k); chegou++; }
    // 3. sobe o que mudou aqui. Relê, porque o passo 1 pode ter criado cópias
    const e2 = est(), S2 = { ...S }; for (const k in e2.b) if (!(S[k]?.v >= e2.b[k][0])) S2[k] = { v: e2.b[k][0] };
    const P2 = plano(daqui(ls, usado), S2, e2.b, e2.fora, e2.ap), briga = new Set(); let lote = [], n = 0, encheu = false;
    const manda = async () => { if (!lote.length) return; const r = await rpc('nuvem_poe', { p_itens: lote }); for (const q of lote) { const x = r[q.k]; if (x?.c) { briga.add(q.k); denovo = true; } else if (x?.v) base(q.k, q.d == null ? null : [x.v, marca(q.d)]); else if (x?.cheio) encheu = true; } lote = []; n = 0; };
    for (const q of P2.sobe) { const t = q.d?.length || 0; if (n + t > 350000 || lote.length >= 50) await manda(); lote.push(q); n += t; } await manda(); muda(q => { q.ap = q.ap.filter(k => !ap0.has(k) || briga.has(k)); });
    if (encheu) toast('A sua conta está cheia. Exclua projetos antigos para guardar os novos.'); avisa?.({ mudouMesa, chegou, oferta }); return { mudouMesa, chegou };
  }
  const nuvem = {
    get estado() { return est(); }, zera: a => poe({ a, b: {}, fora: [], ap: [] }), deixa(ks) { const e = est(); e.fora = [...new Set([...e.fora, ...ks])]; poe(e); }, daqui: () => daqui(ls, usado), projeto,
    apagou(t, id) { const e = est(); if (!e.a) return; const k = `${t}/${limpo(id)}`; if (e.fora.includes(k)) e.fora = e.fora.filter(x => x !== k); else if (e.b[k]) e.ap = [...new Set([...e.ap, k])]; poe(e); nuvem.logo(1500); },
    /** Sincroniza agora. Uma de cada vez. */
    async agora() { clearTimeout(tm); if (correndo) { denovo = true; return correndo; } correndo = (async () => { let r, n = 0; do { denovo = false; const x = await roda(); r = { mudouMesa: x.mudouMesa || r?.mudouMesa, chegou: x.chegou + (r?.chegou || 0) }; } while (denovo && ++n < 4); return r; })(); try { return await correndo; } finally { correndo = null; } },
    logo(ms = 6000) { clearTimeout(tm); tm = setTimeout(() => nuvem.agora().catch(() => nuvem.logo(60000)), ms); }, para() { clearTimeout(tm); },
    /** O robô da mesa veio mais novo de outro aparelho: abre aqui, ou guarda como projeto. */
    aceita(o, abre) { for (const q of o) { const id = q.k.slice(5), x = JSON.parse(q.d); if (abre) grava(id, x); else grava('projs', [projeto(x, 'Robô do outro aparelho'), ...ls.get('projs', [])]); muda(e => { e.b[q.k] = [q.v, abre ? marca(q.d) : '']; }); } if (!abre) nuvem.logo(500); },
    pendente() { const e = est(), L = daqui(ls, usado); return e.ap.length > 0 || Object.keys(L).some(k => !e.fora.includes(k) && e.b[k]?.[1] !== marca(L[k].d)); },
    /** Ao sair: o que está guardado na conta deixa este aparelho. O que não é da conta fica. */
    tira() { const e = est(), L = daqui(ls, usado), vai = k => !e.fora.includes(k) && e.b[k] && L[k] && e.b[k][1] === marca(L[k].d); for (const t in LISTAS) ls.set(t, (ls.get(t, []) || []).filter(q => !vai(`${t}/${limpo(LISTAS[t](q))}`))); for (const k of MESA) if (vai('mesa/' + k)) { ls.set(k, null); try { localStorage.removeItem('obr.' + k); } catch { } } poe({ a: '', b: {}, fora: [], ap: [] }); },
  }; return nuvem;
}
