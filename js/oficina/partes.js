// As partes do robô que se mexem, com nome: a garra ou o braço, criados ou do kit. É o que os blocos "mover" e "abrir" usam.
// Na hora de rodar e de virar código, estes blocos viram os de sempre: ir para a posição, no SPIKE e no EV3, e girar servo, no Arduino.
import { PECAS } from './pecas.js';
import { dadosDe } from './mec.js';
const guarda = new WeakMap(), arr = v => +v.toFixed(1);
/** Devolve [{ p: porta ou pino, n: nome, g: { abre, fecha } em graus do motor, ou null, s: graus do motor para cada grau da peça, lin }]. */
export function partesDe(bot) {
  if (!bot || typeof bot !== 'object') return []; if (bot.partes) return bot.partes; if (guarda.has(bot)) return guarda.get(bot); const o = [], l = bot.pecas || [], bs = bot.bracos || [];
  bs.forEach((b, i) => {
    if (b.cont || !b.p) return; const ds = b.cp.filter(c => c.dedo), c = ds[0]; if (!c) return; let d = null; try { d = dadosDe(bs, i, l); } catch { return; } const minha = [...ds].flatMap(x => x.is).map(j => PECAS[l[j]?.t]).find(p => p?.cria), G = d.garra, k = c.k || 1; let s = 1 / k;
    // para onde é positivo: a garra abre; o braço sobe; a peça que desliza vai para a frente ou para cima
    if (G) s = -G.s / Math.abs(k); else if (!c.lin) { const u = c.u, f = c.cel.slice(0, c.nd || c.cel.length).reduce((m, q) => { const v = q.map((x, n) => (x - c.o[n]) * (1 - Math.abs(u[n]))); return Math.hypot(...v) > Math.hypot(...m) ? v : m; }, [0, 0, 0]), dy = u[2] * f[0] - u[0] * f[2]; if (Math.abs(dy) > 2 && dy * k < 0) s = -s; } else { const v = c.u.reduce((a, x) => a + x, 0) * k; if (v < 0) s = -s; }
    o.push({ p: String(b.p), n: minha ? minha.n.replace(/ \(espelho\)$/, '') : G ? 'Garra' : 'Braço', g: G ? { abre: arr(G.abre), fecha: arr(G.fecha) } : null, s, lin: !!c.lin, min: arr(Math.min(b.min * k * Math.sign(s * k), b.max * k * Math.sign(s * k))), max: arr(Math.max(b.min * k * Math.sign(s * k), b.max * k * Math.sign(s * k))) });
  });
  for (const q of o) if (o.some(x => x !== q && x.n === q.n)) q.r = `${q.n} (${q.p})`; for (const q of o) if (q.r) q.n = q.r; guarda.set(bot, o); return o;
}
const TEM = /"type":"p_(move|garra|ang)"/, nu = v => ({ type: 'math_number', fields: { NUM: Math.round(v * 10) / 10 } }), lit = e => { const b = e?.block || e?.shadow; return b?.type === 'math_number' || b?.type === 'k_num' ? +b.fields.NUM : null; };
/** O programa sem os blocos de peça: cada um vira o bloco comum que faz a mesma coisa. */
export function semPartes(ws, bot) {
  if (!ws || ws.texto != null || !TEM.test(JSON.stringify(ws))) return ws; const P = partesDe(bot), ard = bot.kit === 'ard', acha = p => P.find(q => q.p === p) || (P.length === 1 ? P[0] : null), conta = (T, OP, A, B) => ({ type: ard ? 'a_arit' : T, ...(ard ? { fields: { OP } } : {}), inputs: { A: { block: A }, B: { block: B } } });
  const vai = (b, q, g, nota) => { if (ard && g.block?.type === 'math_number') g.block.fields.NUM = Math.round(g.block.fields.NUM); const { type, fields, inputs, ...r } = b; return ard ? { ...r, nota, type: 'a_servo', fields: { P: q.p }, inputs: { V: g } } : { ...r, nota, type: 'k_mrel', fields: { P: q.p }, inputs: { V: g, S: { block: nu(50) } } }; };
  const um = b => {
    if (!b || typeof b !== 'object') return b; const o = { ...b }; if (o.inputs) o.inputs = Object.fromEntries(Object.entries(o.inputs).map(([k, v]) => [k, { ...v, ...(v.block ? { block: um(v.block) } : {}), ...(v.shadow ? { shadow: um(v.shadow) } : {}) }])); if (o.next?.block) o.next = { ...o.next, block: um(o.next.block) }; if (!/^p_/.test(o.type)) return o; const q = acha(o.fields?.P);
    if (o.type === 'p_ang') { if (!q) return nu(0); if (ard) return nu(0); const m = { type: 'k_mpos', fields: { P: q.p } }; return Math.abs(q.s - 1) < 1e-6 ? m : { ...m, ...conta('k_vezes', 'MULTIPLY', m, { type: 'math_number', fields: { NUM: +(1 / q.s).toFixed(4) } }) }; }
    if (!q) return { ...(({ inputs, fields, ...r }) => r)(o), type: ard ? 'a_coment' : 'k_espera', ...(ard ? { fields: { T: 'esta peça não está no robô' } } : { inputs: { S: { block: nu(0) } } }) };
    if (o.type === 'p_garra') { const G = q.g, ab = o.fields.A !== 'FECHA', g = G ? ab ? G.abre : G.fecha : (ab ? q.max : q.min) * q.s; return vai(o, q, { block: nu((ard ? 90 : 0) + g) }, `${ab ? 'abrir' : 'fechar'} ${q.n}`); }
    const v = lit(o.inputs?.V); if (v != null) return vai(o, q, { block: nu((ard ? 90 : 0) + v * q.s) }, `${q.n} em ${v}${q.lin ? ' mm' : ' graus'}`); let e = o.inputs?.V?.block || nu(0); if (Math.abs(q.s - 1) > 1e-6) e = conta('k_vezes', 'MULTIPLY', e, { type: 'math_number', fields: { NUM: +q.s.toFixed(4) } }); if (ard) e = conta('', 'ADD', nu(90), e); return vai(o, q, { block: e }, `mover ${q.n}`);
  };
  return { ...ws, blocks: { ...ws.blocks, blocks: (ws.blocks?.blocks || []).map(um) } };
}
