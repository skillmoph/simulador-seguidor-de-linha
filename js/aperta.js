// Programa grande cabe na galeria compactado: { z: texto em base64 }. Pequeno vai como está.
const LIM = 60000, TETO = 2e6;
export async function aperta(d) {
  if (!d?.ws || typeof CompressionStream === 'undefined' || JSON.stringify(d).length < LIM) return d;
  const b = new Uint8Array(await new Response(new Blob([JSON.stringify(d.ws)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return { ...d, ws: { z: btoa(s) } };
}
export async function solta(o) {
  const z = o?.data?.ws?.z; if (typeof z !== 'string') return o;
  try {
    const r = new Blob([Uint8Array.from(atob(z), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(), p = []; let n = 0;
    for (; ;) { const { done, value } = await r.read(); if (done) break; if ((n += value.length) > TETO) { r.cancel(); throw 0; } p.push(value); }
    return { ...o, data: { ...o.data, ws: JSON.parse(await new Blob(p).text()) } };
  } catch { return { ...o, data: { ...o.data, ws: null } }; } // não abriu: a limpeza recusa a publicação
}
