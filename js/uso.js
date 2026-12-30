// Contagem anônima: quantas vezes cada parte do simulador foi usada no dia. Vai só o nome da parte e um número.
// Não vai quem é, nem o aparelho, nem o que a pessoa montou. Quem liga “não me rastreie” no navegador fica de fora.
export function criaUso({ DB, ls }) {
  const quieto = navigator.globalPrivacyControl || navigator.doNotTrack === '1'; let conta = {}, parou = quieto || !DB?.url;
  const soma = o => { if (parou || !/^[a-z0-9.]{2,32}$/.test(o)) return; conta[o] = Math.min(50, (conta[o] || 0) + 1); };
  function manda() {
    const p = conta; if (parou || !Object.keys(p).length) return; conta = {};
    fetch(DB.url + '/rest/v1/rpc/uso_conta', { method: 'POST', keepalive: true, headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify({ p }) }).then(r => { if (r.status === 404) parou = true; }, () => { });
  }
  // Uma vez por dia em cada aparelho: dá para saber quanta gente veio sem saber quem.
  const hoje = new Date().toLocaleDateString('sv'), foi = ls.get('uso.dia'); if (foi !== hoje) { soma('gente.dia'); if (!foi) soma('gente.nova'); soma(matchMedia('(pointer:coarse)').matches ? 'gente.celular' : 'gente.computador'); ls.set('uso.dia', hoje); }
  addEventListener('visibilitychange', () => { if (document.hidden) manda(); }); addEventListener('pagehide', manda); setInterval(manda, 60000);
  return soma;
}
