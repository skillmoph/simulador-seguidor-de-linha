// Conversa da equipe com o servidor: pedidos ao banco e o canal ao vivo (protocolo do Realtime do Supabase, sem biblioteca).
export function criaRpc(DB) {
  return async (f, a, op = {}) => {
    let r; try { r = await fetch(`${DB.url}/rest/v1/rpc/equipe_${f}`, { method: 'POST', headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify(a), ...(op.saindo ? { keepalive: true } : { signal: AbortSignal.timeout?.(15000) }) }); } catch { throw Object.assign(new Error('Sem conexão com a equipe. O que você mudar fica guardado neste aparelho.'), { rede: true }); }
    const j = await r.json().catch(() => undefined); if (r.ok && j !== undefined) return j;
    throw Object.assign(new Error(/^(P0001|EQ001)$/.test(j?.code) ? j.message : 'A equipe não respondeu. Tente de novo em instantes.'), { fora: j?.code === 'EQ001', rede: r.status >= 500 || r.status === 429, aviso: j?.code === 'P0001' });
  };
}
export function criaCanal({ DB, topico, recebe, estado }) {
  let ws = null, ref = 1, vivo = false, fim = false, tenta = 0, bate = 0, volta = 0, resp = true; const T = 'realtime:' + topico, manda = o => { try { ws.send(JSON.stringify({ topic: T, join_ref: '1', ref: String(++ref), ...o })); return true; } catch { return false; } };
  const cai = () => { clearInterval(bate); const era = vivo; vivo = false; const w = ws; ws = null; if (w) { w.onclose = w.onmessage = w.onerror = w.onopen = null; try { w.close(); } catch { } } if (era) estado(false); if (fim) return; clearTimeout(volta); volta = setTimeout(abre, Math.min(30000, 1000 * 2 ** Math.min(5, tenta++)) * (.75 + Math.random() * .5)); };
  function abre() {
    if (fim || ws) return; clearTimeout(volta); try { ws = new WebSocket(`${DB.url.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(DB.key)}&vsn=1.0.0`); } catch { return cai(); }
    ws.onopen = () => { resp = true; manda({ event: 'phx_join', ref: '1', payload: { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, postgres_changes: [], private: false } } }); bate = setInterval(() => { if (!resp) return cai(); resp = false; manda({ topic: 'phoenix', event: 'heartbeat', payload: {}, join_ref: null }); }, 25000); };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } resp = true; if (m.event === 'phx_reply' && m.topic === T && m.ref === '1') { if (m.payload?.status !== 'ok') return cai(); tenta = 0; vivo = true; estado(true); } else if (m.event === 'broadcast' && m.topic === T) { const p = m.payload?.payload; if (p && typeof p === 'object') recebe(p); } else if ((m.event === 'phx_error' || m.event === 'phx_close') && m.topic === T) cai(); };
    ws.onclose = ws.onerror = cai;
  }
  abre();
  return { get vivo() { return vivo; }, envia: p => vivo && manda({ event: 'broadcast', payload: { type: 'broadcast', event: 'm', payload: p } }), acorda() { if (!vivo && !ws) { tenta = 0; abre(); } }, fecha() { fim = true; if (vivo) manda({ event: 'phx_leave', payload: {} }); clearTimeout(volta); cai(); } };
}
