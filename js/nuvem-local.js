// Backend local do clone: responde as mesmas chamadas do servidor original,
// guardando tudo neste navegador (localStorage). Sem servidor, sem terceiros.
// Instalado antes do app: substitui fetch para a rota local/rest/v1/rpc/*.

const P = 'rbl.';                                   // prefixo das chaves
const ler = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const grava = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { } return v; };
const uid = (n = 8) => Math.random().toString(36).slice(2, 2 + n);
const agora = () => Date.now();

// ---------- senha (hash com sal, sem guardar a senha) ----------
async function hash(senha, sal) {
  const b = new TextEncoder().encode(sal + '|' + senha);
  const h = await crypto.subtle.digest('SHA-256', b);
  return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const PAL = ['LOBO', 'PASSO', 'PANDA', 'PISTA', 'ROBO', 'LINHA', 'CARRO', 'MOTOR', 'SENSOR', 'CURVA', 'RETA', 'TURBO', 'GRADE', 'PONTE', 'FAROL', 'PORTA'];
const codigoNovo = () => `${PAL[Math.floor(Math.random() * PAL.length)]}-${1000 + Math.floor(Math.random() * 9000)}-${PAL[Math.floor(Math.random() * PAL.length)]}`;

// ---------- contas ----------
const contas = () => ler('contas', {});
const sessoes = () => ler('sessoes', {});
const salvaConta = c => grava('contas', c);
const salvaSessoes = s => grava('sessoes', s);

const limpa = a => String(a || '').trim().slice(0, 24);
const chaveA = a => limpa(a).normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();

function euPublico(c) {
  return {
    a: c.a, f: c.f || 'programador', m: !!c.m, fundo: c.fundo || '#ff6a2b',
    privado: !!c.privado, foto: c.foto || null, robo: c.robo || null,
    time: c.time || null, novas: [], escondida: false, semfoto: !c.foto,
  };
}
function sessaoNova(a) {
  const s = sessoes(), t = uid(24) + uid(24);
  s[t] = { a, at: agora() };
  salvaSessoes(s);
  return t;
}
function contaDaSessao(p) {
  const s = sessoes()[p];
  if (!s) return null;
  const c = contas()[chaveA(s.a)];
  return c || null;
}
function perdeu() { return { erro: 'A sua sessão terminou. Entre de novo na sua conta.', code: 'SE001' }; }

async function criar({ p_apelido, p_senha }) {
  const a = limpa(p_apelido), k = chaveA(a);
  if (a.length < 3) return { erro: 'O apelido precisa de pelo menos 3 letras ou números.' };
  if (String(p_senha || '').length < 8) return { erro: 'A senha precisa de pelo menos 8 letras ou números.' };
  const c = contas();
  if (c[k]) return { erro: 'Esse apelido não está livre. Escolha outro.' };
  const sal = uid(16);
  c[k] = { a, sal, senha: await hash(p_senha, sal), codigo: codigoNovo(), criada: agora(), f: 'programador', fundo: '#ff6a2b' };
  salvaConta(c);
  return { sessao: sessaoNova(a), eu: euPublico(c[k]), codigo: c[k].codigo };
}

async function entrar({ p_apelido, p_senha }) {
  const k = chaveA(p_apelido), c = contas()[k];
  if (!c || await hash(p_senha, c.sal) !== c.senha) return { erro: 'Apelido ou senha não conferem.' };
  return { sessao: sessaoNova(c.a), eu: euPublico(c) };
}

// ---------- nuvem de projetos ----------
const nuvemDe = a => ler('nuvem.' + chaveA(a), {});
const salvaNuvem = (a, o) => grava('nuvem.' + chaveA(a), o);

function nuvemLista(a) {
  const n = nuvemDe(a);
  return Object.entries(n).map(([k, v]) => ({ k, v: v.v, x: v.d == null ? 1 : 0 }));
}
function nuvemPega(a, chaves) {
  const n = nuvemDe(a), out = {};
  for (const k of chaves || []) if (n[k] && n[k].d != null) out[k] = { d: n[k].d, v: n[k].v };
  return out;
}
function nuvemPoe(a, itens) {
  const n = nuvemDe(a), out = {};
  let bytes = 0; for (const v of Object.values(n)) bytes += (v.d || '').length;
  for (const q of itens || []) {
    const atual = n[q.k];
    if (atual && q.b != null && atual.v > q.b) { out[q.k] = { c: 1 }; continue; }   // outro aparelho escreveu antes
    if (q.d != null && bytes + q.d.length > 5e6) { out[q.k] = { cheio: 1 }; continue; }
    const v = (atual?.v || 0) + 1;
    if (q.d == null) { if (atual) n[q.k] = { v, d: null, n: '' }; }
    else { n[q.k] = { v, d: q.d, n: q.n || '' }; bytes += q.d.length; }
    out[q.k] = { v };
  }
  salvaNuvem(a, n);
  return out;
}

// ---------- galeria ----------
const gItens = () => ler('galeria', []);
const salvaG = l => grava('galeria', l);

function publicar({ p_tipo, p_nome, p_equipe, p_nivel, p_dados }) {
  const l = gItens();
  const id = 'g' + agora().toString(36) + uid(4), key = uid(16);
  l.unshift({
    id, key, kind: p_tipo, name: String(p_nome || 'Sem nome').slice(0, 60),
    by: String(p_equipe || 'Sem equipe').slice(0, 40), level: p_nivel || '',
    at: agora(), data: p_dados,
  });
  salvaG(l.slice(0, 300));
  return { id, key };
}
function listar({ p_tipo, p_busca, p_de }) {
  const q = String(p_busca || '').trim().toLowerCase(), de = Math.max(0, +p_de || 0);
  const l = gItens().filter(o => o.kind === p_tipo && (!q || o.name.toLowerCase().includes(q) || o.by.toLowerCase().includes(q)));
  const items = l.slice(de, de + 24).map(({ key, ...o }) => o);   // a chave de edição não vai na listagem
  return { items, more: l.length > de + 24 };
}
function ver({ p_id }) { const o = gItens().find(x => x.id === p_id); if (!o) return null; const { key, ...r } = o; return r; }
function excluir({ p_id, p_chave }) {
  const l = gItens(), i = l.findIndex(x => x.id === p_id);
  if (i < 0) return { erro: 'Essa publicação não existe mais.' };
  if (l[i].key !== p_chave) return { erro: 'Só quem publicou pode excluir.' };
  l.splice(i, 1); salvaG(l);
  return { ok: true };
}

// ---------- roteador ----------
const NOMES = {
  desafio_ver: 'Desafio da semana', desafio_escolher: 'Desafio da semana', desafio_filme: 'Desafio da semana',
  campeoes: 'Desafio da semana', filme: 'Desafio da semana',
  time_ver: 'Equipe', time_sair: 'Equipe', time_codigo: 'Equipe', time_entrar: 'Equipe', time_espia: 'Equipe',
  time_tirar: 'Equipe', time_sala: 'Equipe', criar: 'Equipe', entrar: 'Equipe',
  painel: 'Painel do professor', mandar: 'Painel do professor', estado: 'Sala de teórica',
  responder: 'Sala de teórica', ver: 'Painel do professor', agir: 'Painel do professor',
  perfil: 'Painel do professor', denunciar: 'Galeria',
};
const NAO_TEM = nome => {
  const q = NOMES[nome] || 'Esta parte';
  // o app mostra o texto de 'message' quando o código é P0001
  return { code: 'P0001', message: `${q} precisa de um servidor e não está disponível neste clone. O resto do app (montar, programar, oficina, teórica, pontuar, galeria) funciona normalmente.` };
};

async function responde(nome, p) {
  const sess = p.p_sessao || '';
  const eu = () => contaDaSessao(sess);
  switch (nome) {
    // conta
    case 'conta_livre': return !contas()[chaveA(p.p_apelido)];
    case 'conta_criar': return criar(p);
    case 'conta_entrar': return entrar(p);
    case 'conta_eu': { const c = eu(); return c ? euPublico(c) : null; }
    case 'conta_sair': { const s = sessoes(); delete s[sess]; salvaSessoes(s); return { ok: true }; }
    case 'conta_editar': {
      const c = eu(); if (!c) return perdeu();
      const t = contas();
      Object.assign(c, { f: p.p_funcao || c.f, m: !!p.p_fem, fundo: p.p_fundo || c.fundo, privado: !!p.p_privado });
      t[chaveA(c.a)] = c; salvaConta(t);
      return euPublico(c);
    }
    case 'conta_foto': {
      const c = eu(); if (!c) return perdeu();
      const t = contas();
      const { p_robo, p_foto, p_tipo, p_dados } = p;
      if (p_robo) c.robo = p_dados || p_foto || null; else c.foto = p_dados || p_foto || null;
      t[chaveA(c.a)] = c; salvaConta(t);
      return euPublico(c);
    }
    case 'conta_senha': {
      const c = eu(); if (!c) return perdeu();
      if (await hash(p.p_atual, c.sal) !== c.senha) return { erro: 'A senha atual não confere.' };
      if (String(p.p_nova || '').length < 8) return { erro: 'A senha nova precisa de pelo menos 8 letras ou números.' };
      const t = contas(); c.sal = uid(16); c.senha = await hash(p.p_nova, c.sal); t[chaveA(c.a)] = c; salvaConta(t);
      const s = sessoes(); for (const k in s) if (chaveA(s[k].a) === chaveA(c.a) && k !== sess) delete s[k]; salvaSessoes(s);
      return { ok: true };
    }
    case 'conta_codigo': {
      const c = eu(); if (!c) return perdeu();
      if (await hash(p.p_senha, c.sal) !== c.senha) return { erro: 'A senha não confere.' };
      const t = contas(); c.codigo = codigoNovo(); t[chaveA(c.a)] = c; salvaConta(t);
      return { codigo: c.codigo };
    }
    case 'conta_recuperar': {
      const k = chaveA(p.p_apelido), c = contas()[k];
      if (!c || String(p.p_codigo || '').trim().toUpperCase() !== String(c.codigo || '').toUpperCase()) return { erro: 'Apelido ou código não conferem.' };
      if (String(p.p_nova || '').length < 8) return { erro: 'A senha nova precisa de pelo menos 8 letras ou números.' };
      const t = contas(); c.sal = uid(16); c.senha = await hash(p.p_nova, c.sal); t[k] = c; salvaConta(t);
      return { sessao: sessaoNova(c.a), eu: euPublico(c), codigo: c.codigo };
    }
    case 'conta_apagar': {
      const c = eu(); if (!c) return perdeu();
      if (await hash(p.p_senha, c.sal) !== c.senha) return { erro: 'A senha não confere.' };
      const t = contas(); delete t[chaveA(c.a)]; salvaConta(t);
      try { localStorage.removeItem(P + 'nuvem.' + chaveA(c.a)); } catch { }
      const s = sessoes(); for (const k in s) if (chaveA(s[k].a) === chaveA(c.a)) delete s[k]; salvaSessoes(s);
      return { ok: true };
    }
    case 'conta_viu': return { ok: true };

    // perfil
    case 'perfil_ver': {
      const c = contas()[chaveA(p.p_apelido)];
      if (!c) return null;
      const eu = euPublico(c);
      if (c.privado && chaveA(p.p_apelido) !== chaveA(euDoPedido(p) || '')) return { ...eu, escondida: true, medalhas: [], ultimos: [] };
      return { ...eu, medalhas: [], ultimos: [], desafios: [] };
    }
    case 'perfil_denunciar': return { ok: true };

    // nuvem
    case 'nuvem_lista': { const c = eu(); if (!c) return perdeu(); return nuvemLista(c.a); }
    case 'nuvem_pega': { const c = eu(); if (!c) return perdeu(); return nuvemPega(c.a, p.p_chaves); }
    case 'nuvem_poe': { const c = eu(); if (!c) return perdeu(); return nuvemPoe(c.a, p.p_itens); }

    // galeria
    case 'galeria_publicar': return publicar(p);
    case 'galeria_listar': return listar(p);
    case 'galeria_ver': return ver(p);
    case 'galeria_excluir': return excluir(p);
    case 'galeria_denunciar': return { ok: true };

    // contagem anônima do original: aqui não sai nada do aparelho
    case 'uso_conta': return { ok: true };

    default: return NAO_TEM(nome);
  }
}
function euDoPedido(p) { const s = sessoes()[p.p_sessao || '']; return s?.a || ''; }

// ---------- intercepta o fetch do app ----------
const alvo = /(^|\/)local\/rest\/v1\/rpc\/([a-z_0-9]+)$/;
const fetchOriginal = window.fetch.bind(window);
window.fetch = async function (entrada, init) {
  const url = typeof entrada === 'string' ? entrada : entrada?.url || '';
  const m = alvo.exec(url.split('?')[0]);
  if (!m) return fetchOriginal(entrada, init);
  const nome = m[2];
  let corpo = {};
  try { corpo = JSON.parse(init?.body || '{}'); } catch { }
  let dados;
  try { dados = await responde(nome, corpo); }
  catch (e) { dados = { erro: e?.message || 'O servidor local falhou.' }; }
  // o cliente só mostra a mensagem de erro quando a resposta vem 200 com {erro}
  const erro = dados && dados.erro;
  return new Response(JSON.stringify(dados === undefined ? null : dados), {
    status: dados && (dados.code === 'SE001' || dados.code === 'P0001') ? 400 : 200,
    headers: { 'content-type': 'application/json' },
  });
};
