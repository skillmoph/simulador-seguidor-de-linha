import { DX, DY, key, go, saida, vizinha, trace, roomDoors, inRoom } from './engine.js';
/** Por qual porta o robô entra na sala: é nela que fica a fita prata. Vale o caminho do robô; com a pista pela metade, a porta ligada ao início, depois a que não vai para a chegada, e por fim a que foi posta primeiro. */
export function roomIn(track, tr) {
  const st = (tr || trace(track)).steps.find(s => s.room); if (st) return st.in;
  const fim = d => { let { x, y, s } = d, L = 0; const seen = new Set(); for (;;) { const v = vizinha(track, x, y, s, L); x += DX[s]; y += DY[s]; if (!v?.liga) return null; const inn = (s + 2) % 4, k = [x, y, v.z, inn].join(), g = go(track, v.c, inn); if (seen.has(k) || g.err) return null; if (g.end) return g.end; seen.add(k); s = g.out; L = saida(track, x, y, v.c, v.z, s); if (inRoom(track, x + DX[s], y + DY[s])) return null; } };
  const l = roomDoors(track).map(d => [d, fim(d)]), i = l.find(q => q[1] === 'inicio'); if (i) return i[0];
  const o = Object.keys(track.cells), n = ([d]) => o.indexOf(key(d.x + DX[d.s], d.y + DY[d.s])); return l.filter(q => q[1] !== 'chegada').sort((a, b) => n(a) - n(b))[0]?.[0] || null;
}
