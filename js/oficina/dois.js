// Dois hubs ou dois blocos EV3 no mesmo robô. O bloco 1 é o principal: ele move as rodas.
// O segundo cérebro também pode ser um Raspberry Pi, no Arduino e no SPIKE: ele só tem a câmera e conversa pelo cabo USB.
// A porta do bloco 2 leva um 2 na frente: '2A', '21'. No programa do bloco 2 ela volta a ser 'A', '1'.
import { partesDe, semPartes } from './partes.js';
export const no2 = p => typeof p === 'string' && p.length === 2 && p[0] === '2';
export const nomePt = (p, dois) => !p ? '' : dois || no2(p) ? `${p.at(-1)} do bloco ${no2(p) ? 2 : 1}` : p;
/** O robô como cada bloco o enxerga: só os motores e sensores ligados nele, com o nome da porta de verdade. `h`: 0 ou 1. */
export function visao(bot, h) {
  if (!bot.dois) return bot; if (bot.pi) return h ? { kit: 'rasp', com: bot.kit, cam: bot.cam, ...(bot.cams ? { cams: bot.cams } : {}), ...(bot.pi5 ? { pi5: 1 } : {}), me: ['', 1], md: ['', 1], cor: [], dist: [], toq: [], giro: 0, bloco: 2, pecas: [] } : { ...bot, bloco: 1 }; const meu = q => no2(q.p) === !!h, tira = q => h ? { ...q, p: q.p.slice(1) } : q, f = l => (l || []).filter(meu).map(tira), br = f(bot.bracos);
  const pa = f(partesDe(bot)); return { ...bot, partes: pa, me: h ? ['', 1] : bot.me, md: h ? ['', 1] : bot.md, cor: f(bot.cor), dist: f(bot.dist), toq: f(bot.toq), bracos: br.length ? br : undefined, giro: h ? bot.giro2 : bot.giro, ho: h ? bot.ho2 : bot.ho, bloco: h + 1, pecas: (bot.pecas || []).filter(q => q.pt && no2(q.pt) === !!h).map(q => h ? { ...q, pt: q.pt.slice(1) } : q) };
}

/** O programa do robô inteiro, com os blocos de peça trocados pelos comuns. */
export const semPartesTudo = (ws, bot) => ws?.dois ? { ...ws, dois: ws.dois.map((w, h) => semPartes(w, visao(bot, h))) } : semPartes(ws, bot);
