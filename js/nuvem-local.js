// Sem servidor: a galeria e o "uso" ficam neste navegador; conta não existe mais neste app.
// Instalado antes do app: responde as chamadas que iriam para o servidor.

const P = 'rbl.';
const ler = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const grava = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { } return v; };
const uid = (n = 8) => Math.random().toString(36).slice(2, 2 + n);
const agora = () => Date.now();

const gItens = () => ler('galeria', []);
const salvaG = l => grava('galeria', l);

function publicar({ p_tipo, p_nome, p_equipe, p_nivel, p_dados }) {
  const l = gItens();
  const id = 'g' + agora().toString(36) + uid(4), key = uid(16);
  l.unshift({
    id, key, kind: p_tipo, name: String(p_nome || 'Sem nome').slice(0, 60),
    by: String(p_equipe || '').slice(0, 40), level: p_nivel || '',
    at: agora(), data: p_dados,
  });
  salvaG(l.slice(0, 300));
  return { id, key };
}
function listar({ p_tipo, p_busca, p_de }) {
  const q = String(p_busca || '').trim().toLowerCase(), de = Math.max(0, +p_de || 0);
  const l = gItens().filter(o => o.kind === p_tipo && (!q || o.name.toLowerCase().includes(q) || o.by.toLowerCase().includes(q)));
  return { items: l.slice(de, de + 24).map(({ key, ...o }) => o), more: l.length > de + 24 };
}
function ver({ p_id }) { const o = gItens().find(x => x.id === p_id); if (!o) return null; const { key, ...r } = o; return r; }
function excluir({ p_id, p_chave }) {
  const l = gItens(), i = l.findIndex(x => x.id === p_id);
  if (i < 0) return { code: 'P0001', message: 'Essa publicação não existe mais.' };
  if (l[i].key !== p_chave) return { code: 'P0001', message: 'Só quem publicou pode excluir.' };
  l.splice(i, 1); salvaG(l);
  return { ok: true };
}

const SEM_SERVIDOR = { code: 'P0001', message: 'Esta parte não faz parte deste app.' };

async function responde(nome, p) {
  switch (nome) {
    case 'conta_eu': return null;                       // não há conta
    case 'conta_sair': return { ok: true };
    case 'galeria_publicar': return publicar(p);
    case 'galeria_listar': return listar(p);
    case 'galeria_ver': return ver(p);
    case 'galeria_excluir': return excluir(p);
    case 'galeria_denunciar': return { ok: true };
    case 'uso_conta': return { ok: true };
    default: return SEM_SERVIDOR;
  }
}

const alvo = /(^|\/)local\/rest\/v1\/rpc\/([a-z_0-9]+)$/;
const fetchOriginal = window.fetch.bind(window);
window.fetch = async function (entrada, init) {
  const url = typeof entrada === 'string' ? entrada : entrada?.url || '';
  const m = alvo.exec(url.split('?')[0]);
  if (!m) return fetchOriginal(entrada, init);
  let corpo = {};
  try { corpo = JSON.parse(init?.body || '{}'); } catch { }
  let dados;
  try { dados = await responde(m[2], corpo); }
  catch (e) { dados = { code: 'P0001', message: e?.message || 'Falhou.' }; }
  return new Response(JSON.stringify(dados === undefined ? null : dados), {
    status: dados && (dados.code === 'SE001' || dados.code === 'P0001') ? 400 : 200,
    headers: { 'content-type': 'application/json' },
  });
};
