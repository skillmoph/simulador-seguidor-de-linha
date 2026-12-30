// As rodas do EV3 já vêm com um toco de eixo e entram direto no motor. Quem põe primeiro um eixo comprido no motor, como na montagem de verdade, precisa da roda com o furo livre: a troca é automática.
import { PECAS } from './pecas.js'; import { encaixe, mapa, cubos, chave, forma } from './monta.js';
export const COM_FURO = { r56e: 'r56f', r43: 'r43f' };
/** Peça de eixo que passa por dentro de q, se houver. */
export const eixoEm = (l, q) => { const m = mapa(l); for (const c of cubos(q)) for (const i of m.get(chave(...c)) || []) if (PECAS[l[i].t].fio) return l[i]; return null; };
export function encaixaRoda(l, q, m, o = {}) {
  const r = encaixe(l, q, m, o), t = COM_FURO[q.t]; if (!t || !l.some(x => PECAS[x.t].fio)) return r;
  const f = encaixe(l, { ...q, t }, m, { ...o, livre: false }); if (!f?.preso || !eixoEm(l, f)) return r; if (!r?.preso) return f;
  const d = p => Math.hypot(p.p[0] - m.c[0], p.p[1] - m.c[1], p.p[2] - m.c[2]); return d(f) <= d(r) + .01 ? f : r;
}
/** Roda que só entra direto no motor, perto de um eixo que já está lá. */
export const pedeMotor = (l, t) => PECAS[t]?.tipo === 'roda' && !PECAS[t].x && l.some(x => PECAS[x.t].fio && forma(x.t, x.r).eixo === 2);
/** No EV3, a roda com furo é a mesma do conjunto, só que sem o toco: ela não conta como peça de outro conjunto. */
export function avisosDe(itens, l, kit) {
  const n = kit === 'ev3' ? l.filter(q => Object.values(COM_FURO).includes(q.t)).length : 0; if (!n) return itens;
  return itens.flatMap(i => { const m = i.info && /^(\d+) peças? (é|são) de outros? conjuntos? LEGO/.exec(i.msg || ''); if (!m) return [i]; const r = +m[1] - n; return r > 0 ? [{ ...i, msg: `${r === 1 ? '1 peça é de outro conjunto' : r + ' peças são de outros conjuntos'} LEGO. Confira se a sua equipe tem` }] : []; });
}
