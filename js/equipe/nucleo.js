// O trabalho da equipe, sem tela: de quem é a vez, o que mudou, o que falta salvar e o que chegou dos outros.
import { PARTES, achata, remonta, diferenca, aplica } from './estado.js';
import { criaRpc, criaCanal } from './rede.js';
const RITMO = 650, SALVA = 4000, MAXIMO = 12000, LIMITE = 180000, novaS = () => Math.random().toString(36).slice(2, 10);
/** `quando` recebe: vista(v), chegou(parte, dados, de), perdeu(parte, minha), rede(ok), mensagem(m), fora(msg). */
export function criaNucleo({ DB, codigo, chave, quando, guarda = { ler: () => null, por() { } } }) {
  const rpc = criaRpc(DB), base = { p_codigo: codigo, p_chave: chave }, P = Object.fromEntries(PARTES.map(p => [p, { v: 0, m: new Map(), env: new Map(), q: '', s: 0, ss: 0, sujo: false, desde: 0, fila: null, pediu: 0, ok: false }]));
  let vista = null, canal = null, vivo = false, rede = true, fim = false, tp = 0, tv = {}, ts = {}, pulsando = null, outra = false; const c = guarda.ler(); if (c) for (const p of PARTES) if (c[p]) { P[p].v = c[p].v; P[p].sujo = !!c[p].sujo; P[p].m = P[p].env = achata(p, c[p].dados); }
  const eu = () => vista?.eu, dono = p => vista?.partes[p]?.dono || null, meu = p => !!vista && dono(p) === eu(), gente = id => vista?.gente.find(g => g.id === id), diz = p => canal?.envia(p) || false;
  let tg = 0; const persiste = () => { clearTimeout(tg); tg = setTimeout(() => guarda.por(Object.fromEntries(PARTES.map(p => [p, { v: P[p].v, sujo: P[p].sujo, dados: remonta(p, P[p].m) }]))), 400); };
  const poeRede = ok => { if (rede !== ok) { rede = ok; quando.rede(ok); } };
  async function chama(f, a = {}, op) { try { const r = await rpc(f, { ...base, ...a }, op); poeRede(true); return r; } catch (e) { if (e.rede) poeRede(false); if (e.fora && !fim) { fecha(); quando.fora(e.message); } throw e; } }

  // ---- pulso: quem está, de quem é a vez e que versão está no banco ----
  function pulso(ja) { clearTimeout(tp); if (fim) return Promise.resolve(); if (pulsando) { outra ||= !!ja; return pulsando; } return pulsando = (async () => { try { recebeVista(await chama('pulso', { p_vivo: vivo })); } catch { } pulsando = null; if (fim) return; const jaja = outra; outra = false; clearTimeout(tp); const surdo = !vivo || !rede || PARTES.some(p => dono(p) && !meu(p) && gente(dono(p))?.vivo === false && gente(dono(p))?.ha < 100); tp = setTimeout(pulso, jaja ? 300 : surdo ? 4000 : 20000); })(); }
  const logo = (ms = 150) => { clearTimeout(tp); tp = setTimeout(() => pulso(true), ms + Math.random() * 350); };
  function recebeVista(v) {
    const era = Object.fromEntries(PARTES.map(p => [p, meu(p)])), antes = vista; vista = v; if (!canal && !fim) canal = criaCanal({ DB, topico: v.canal, recebe, estado: ok => { vivo = ok; quando.rede(rede); if (ok) { diz({ t: 'p' }); for (const p of PARTES) if (meu(p) && P[p].sujo) salva(p); } logo(); } });
    for (const p of PARTES) {
      const L = P[p]; if (!era[p] && meu(p)) assume(p); else if (era[p] && !meu(p)) solta(p, antes);
      if (meu(p)) continue; if (L.sujo) resgata(p); else if (v.partes[p].v !== L.v || !L.ok) { clearTimeout(tv[p]); tv[p] = setTimeout(() => { if (vista.partes[p].v !== L.v || !L.ok) carrega(p); }, L.ok && vivo ? 1500 : 0); }
    }
    quando.vista(v);
  }
  // ---- pegar a vez ----
  async function assume(p) { const L = P[p]; L.q = ''; L.fila = null; if (vista.partes[p].v !== L.v || !L.ok) { if (L.sujo) return conflito(p); L.ok = false; await carrega(p, true); if (!meu(p)) return; } L.ok = true; L.q = novaS(); L.s = L.ss = 0; if (L.adiante) { L.adiante = false; L.sujo = true; L.env = new Map(L.m); marca(p); } quando.vista(vista); }
  function solta(p, antes) { const L = P[p]; clearTimeout(ts[p]); L.q = ''; L.fila = null; if (L.sujo) resgata(p); void antes; }
  // Ficou uma mudança sem salvar e a vez não é mais minha: tenta de volta; se outra pessoa já mexeu, guarda a minha cópia.
  let resg = {}; async function resgata(p) { if (resg[p]) return; resg[p] = true; try { if (vista.partes[p].v !== P[p].v) return conflito(p); if (dono(p)) return conflito(p); const v = await chama('vez', { p_parte: p, p_acao: 'pegar' }); resg[p] = false; recebeVista(v); if (meu(p)) await salva(p); diz({ t: 'p' }); } catch { } finally { resg[p] = false; } }
  async function conflito(p) { const L = P[p], minha = remonta(p, L.m); L.sujo = false; L.ok = false; quando.perdeu(p, minha); await carrega(p, true); }
  async function carrega(p, forca) {
    const L = P[p]; if (L.lendo) return L.lendo; return L.lendo = (async () => { try { const r = (await chama('ler', { p_partes: p }))[p]; if (!r || (L.sujo && !forca)) return; L.v = r.v; L.m = achata(p, r.dados ? JSON.parse(r.dados) : null); L.env = new Map(L.m); L.ok = true; L.adiante = false;
      if (L.fila && !meu(p)) { const f = L.fila; L.fila = null; if (f.q && f.v === r.v) { L.q = f.q; L.s = f.s; for (const m of f.l) if (m.s === L.s + 1) { const n = aplica(L.m, m.d); if (!n) break; L.m = n; L.s = m.s; L.adiante = true; } } else L.q = ''; } persiste(); quando.chegou(p, remonta(p, L.m), null); } catch { } finally { L.lendo = null; } })();
  }
  // ---- o que eu mudo ----
  function mudou(p, dados) {
    if (!meu(p) || !P[p].ok) return false; const L = P[p], n = achata(p, dados); if (!diferenca(L.m, n).length) return true; L.m = n; marca(p); if (!L.te) L.te = setTimeout(() => { L.te = 0; espalha(p); }, RITMO); return true;
  }
  function marca(p) { const L = P[p]; if (!L.sujo) L.desde = Date.now(); L.sujo = true; persiste(); clearTimeout(ts[p]); ts[p] = setTimeout(() => salva(p), Math.max(0, Math.min(SALVA, L.desde + MAXIMO - Date.now()))); }
  function espalha(p) { const L = P[p]; clearTimeout(L.te); L.te = 0; if (!meu(p) || !L.q) return; const d = diferenca(L.env, L.m); if (!d.length) return; if (JSON.stringify(d).length > LIMITE) { L.env = new Map(L.m); L.q = novaS(); L.s = 0; return salva(p); } L.env = new Map(L.m); L.s++; diz({ t: 'd', p, de: eu(), q: L.q, s: L.s, v: L.v, d }); }
  async function salva(p, op) {
    const L = P[p]; clearTimeout(ts[p]); if (L.salvando) { await L.salvando; if (!L.sujo) return; } if (!meu(p) || !L.sujo) return; espalha(p); const m = L.m, s = L.s, q = L.q, v0 = L.v; L.sujo = false; let ok;
    L.salvando = new Promise(r => ok = r); try { const r = await chama('salvar', { p_parte: p, p_base: v0, p_dados: JSON.stringify(remonta(p, m)) }, op); if (r.negado || r.conflito) { if (L.m === m) L.sujo = true; L.salvando = null; ok(); L.sujo = true; vista.partes[p].v = r.v; if (r.negado) vista.partes[p].dono = null; return conflito(p).then(() => logo(0)); } L.v = r.v; vista.partes[p].v = r.v; vista.partes[p].por = gente(eu())?.nome; vista.partes[p].em = Date.now(); diz({ t: 'v', p, de: eu(), q, s, v: r.v }); persiste(); quando.salvou?.(p); }
    catch (e) { L.sujo = true; if (!op) ts[p] = setTimeout(() => salva(p), 5000); if (e.aviso) quando.erro?.(e.message); } L.salvando = null; ok();
  }
  // ---- o que chega dos outros ----
  function recebe(m) {
    if (fim) return; const L = P[m.p];
    if (m.t === 'p') return logo(); if (m.t === 'f' && L) { if (meu(m.p) && L.q) L.sujo ? salva(m.p) : diz({ t: 'v', p: m.p, de: eu(), q: L.q, s: L.s, v: L.v }); return; }
    if (m.t === 'd' && L && Array.isArray(m.d)) {
      if (meu(m.p)) return; if (m.de !== dono(m.p)) logo(0); if (L.fila) { if (L.fila.l.length < 200) L.fila.l.push(m); return; } if (L.sujo) return;
      const segue = m.q === L.q ? m.s === L.s + 1 : m.s === 1 && m.v === L.v && L.ok && !L.adiante, n = segue && aplica(L.m, m.d); if (!n) { if (m.q === L.q && m.s <= L.s) return; L.fila = { l: [m] }; pedeV(m.p); return; }
      L.m = n; L.q = m.q; L.s = m.s; L.adiante = true; persiste(); quando.chegou(m.p, remonta(m.p, n), m.de); return;
    }
    if (m.t === 'v' && L) { if (meu(m.p)) return; if (vista && m.v > vista.partes[m.p].v) { vista.partes[m.p].v = m.v; vista.partes[m.p].por = gente(m.de)?.nome; vista.partes[m.p].em = Date.now(); } if (!L.fila && m.q === L.q && L.s >= m.s) { L.v = m.v; if (L.s === m.s) L.adiante = false; persiste(); quando.vista(vista); return; } if (!L.fila && L.v === m.v && L.ok && !L.adiante) { L.q = m.q; L.s = m.s; return; } const l = L.fila?.l || []; L.fila = { q: m.q, s: m.s, v: m.v, l: l.filter(x => x.q === m.q && x.s > m.s) }; carrega(m.p); return; }
    quando.mensagem(m);
  }
  function pedeV(p) { const L = P[p], a = Date.now(); if (a - L.pediu < 1500) return; L.pediu = a; diz({ t: 'f', p }); setTimeout(() => { if (L.fila && !L.fila.q && !fim) { L.fila = null; L.q = ''; carrega(p); } }, 4000); }
  // ---- comandos ----
  async function vez(p, acao) { if (acao === 'largar') await salva(p); const v = await chama('vez', { p_parte: p, p_acao: acao }); recebeVista(v); diz({ t: 'p' }); return v; }
  function fecha() { fim = true; clearTimeout(tp); clearTimeout(tg); for (const p of PARTES) { clearTimeout(ts[p]); clearTimeout(tv[p]); clearTimeout(P[p].te); } canal?.fecha(); canal = null; }
  return {
    get vista() { return vista; }, get vivo() { return vivo; }, get rede() { return rede; }, meu: p => meu(p) && P[p].ok, dono, gente, dados: p => remonta(p, P[p].m), sujo: () => PARTES.some(p => P[p].sujo || P[p].salvando), versao: p => P[p].v,
    comeca: v => { if (v) recebeVista(v); return pulso(); }, pulso: () => pulso(true), mudou, vez, envia: diz, espalha() { for (const p of PARTES) espalha(p); }, salva: async op => { await Promise.all(PARTES.map(p => salva(p, op))); }, chama, acorda() { canal?.acorda(); logo(0); }, fecha,
  };
}
