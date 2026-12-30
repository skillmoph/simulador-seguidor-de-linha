// Manual OBR Robótica de Resgate 2026: estadual v1.2 (julho) e nacional v1.0 (outubro).
export const STAGES = {
  estadual: { n: 'Regional / Estadual', tempo: 300, inv: 1.1 },
  nacional: { n: 'Nacional', tempo: 480, inv: 0, ordem: 1 },
};
export const PTS = { obst: 20, gang: 20, gap: 10, lomb: 10, rampa: 10, inter: 10, beco: 10 };
export const NAMES = { obst: 'Obstáculos', gang: 'Gangorras', gap: 'Ladrilhos com gap', lomb: 'Ladrilhos com redutor', rampa: 'Ladrilhos de rampa', inter: 'Interseções', beco: 'Becos sem saída' };
export const CP = [0, 5, 3, 1];
export const cpPts = t => CP[t] || 0;
export const blank = etapa => ({ etapa, inicio: false, cps: [], el: { obst: 0, gang: 0, gap: 0, lomb: 0, rampa: 0, inter: 0, beco: 0 }, falhas: 0, chegada: false, viva: 0, morta: 0, inv: 0, surpresa: 0 });
export function calc(s) {
  const st = STAGES[s.etapa];
  const cps = s.cps.reduce((a, c) => a + (c.ok ? c.n * cpPts(c.t) : 0), 0);
  const el = Object.keys(PTS).reduce((a, k) => a + PTS[k] * (s.el[k] || 0), 0);
  const chegada = s.chegada ? Math.max(0, 60 - 5 * s.falhas) : 0;
  const base = (s.inicio ? 5 : 0) + cps + el + chegada;
  const mult = 1.3 ** (s.viva + s.morta) * (st.inv ? st.inv ** s.inv : 1) * 1.5 ** s.surpresa;
  return { cps, el, chegada, base, mult, total: Math.ceil(base * mult - 1e-7) };
}
export function best(sum, etapa) {
  const s = blank(etapa); s.inicio = s.chegada = true; s.el = { ...sum.el }; s.cps = sum.cps.map(n => ({ n, t: 1, ok: true }));
  if (sum.room) { s.viva = 2; s.morta = 1; } return calc(s);
}
