// API simulada do modo demonstração (vite --mode demo).
// Responde às mesmas rotas do backend, com dados fictícios salvos só neste navegador.
// Senhas digitadas nunca são guardadas.
const CHAVE = 'prumo-demo';

export const contaDemo = { email: 'demo@prumo.com', senha: 'demonstracao' };

const mesesAtras = (n) => {
  const hoje = new Date();
  return new Date(hoje.getFullYear(), hoje.getMonth() - n, Math.min(hoje.getDate(), 28), 12).toISOString();
};

// Mesmos exemplos de backend/schema.sql
function dadosIniciais() {
  const clientes = [
    ['Marina Duarte', 'marina@lumina.com.br', '(11) 98888-1001', 'Lumina Design', 'ativo', 5],
    ['Rafael Nogueira', 'rafael@nogueira.com', '(21) 97777-2002', 'Nogueira & Filhos', 'ativo', 4],
    ['Camila Torres', 'camila@vertice.io', '(31) 96666-3003', 'Vértice Tech', 'prospecto', 3],
    ['Eduardo Prado', 'edu@pradologistica.com', '(41) 95555-4004', 'Prado Logística', 'inativo', 3],
    ['Beatriz Lima', 'bia@limaarq.com', '(51) 94444-5005', 'Lima Arquitetura', 'ativo', 2],
    ['Tiago Mendes', 'tiago@mendescafe.com', '(61) 93333-6006', 'Mendes Café', 'ativo', 1],
    ['Helena Souza', 'helena@souzaadv.com', '(71) 92222-7007', 'Souza Advocacia', 'prospecto', 1],
    ['Otávio Ramos', 'otavio@ramos.com', '(81) 91111-8008', 'Ramos Engenharia', 'ativo', 0],
  ].map(([nome, email, telefone, empresa, status, meses], i) => ({ id: i + 1, nome, email, telefone, empresa, status, criado_em: mesesAtras(meses) }));
  const funcionarios = [
    ['Larissa Campos', 'larissa@prumo.com', 'Analista financeira', 'Financeiro', '2021-03-15', 'ativo'],
    ['Bruno Azevedo', 'bruno@prumo.com', 'Desenvolvedor', 'Tecnologia', '2022-07-01', 'ativo'],
    ['Patrícia Gomes', 'patricia@prumo.com', 'Gerente comercial', 'Comercial', '2019-11-20', 'ferias'],
    ['Henrique Dias', 'henrique@prumo.com', 'Atendimento', 'Suporte', '2023-02-06', 'ativo'],
    ['Júlia Farias', 'julia@prumo.com', 'Designer', 'Tecnologia', '2024-01-10', 'afastado'],
  ].map(([nome, email, cargo, departamento, data_admissao, status], i) => ({ id: i + 1, nome, email, cargo, departamento, data_admissao, status, criado_em: mesesAtras(0) }));
  return { usuario: { id: 1, nome: 'Conta Demo', email: contaDemo.email, cargo: 'Administração' }, clientes, funcionarios };
}

function ler() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE));
  } catch {
    return null;
  }
}

let banco;
const gravar = () => localStorage.setItem(CHAVE, JSON.stringify(banco));

// Chamada em main.js. Na primeira visita, cria os exemplos e já entra na conta de demonstração.
export function iniciarDemo() {
  banco = ler();
  if (banco) return;
  banco = dadosIniciais();
  gravar();
  localStorage.setItem('token', 'demo');
}

const falhar = (mensagem) => {
  throw new Error(mensagem);
};
const exigirNome = (body) => body.nome?.trim() || falhar('Informe o nome.');
const contar = (lista, chave) =>
  Object.entries(lista.reduce((soma, item) => ({ ...soma, [chave(item)]: (soma[chave(item)] || 0) + 1 }), {}));
const mesDe = (data) => {
  const d = new Date(data);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const tabelas = {
  clientes: { busca: ['nome', 'email', 'empresa', 'telefone'] },
  funcionarios: { busca: ['nome', 'email', 'cargo', 'departamento'] },
};

// Ignora maiúsculas e acentos, como a collation utf8mb4_unicode_ci do MySQL
const normalizar = (v) => String(v ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function crud(method, tabela, id, query, body) {
  const lista = banco[tabela];
  if (method === 'GET') {
    const termo = normalizar(query.get('busca'));
    const filtro = query.get('filtro');
    return lista
      .filter((i) => (!termo || tabelas[tabela].busca.some((c) => normalizar(i[c]).includes(termo))) && (!filtro || i.status === filtro))
      .sort((a, b) => b.id - a.id);
  }
  if (method === 'POST') {
    exigirNome(body);
    const novo = { ...body, id: Math.max(0, ...lista.map((i) => i.id)) + 1, criado_em: new Date().toISOString() };
    lista.push(novo);
    return novo;
  }
  const posicao = lista.findIndex((i) => i.id === Number(id));
  if (posicao < 0) falhar('Registro não encontrado.');
  if (method === 'DELETE') {
    lista.splice(posicao, 1);
    return null;
  }
  exigirNome(body);
  return (lista[posicao] = { ...lista[posicao], ...body });
}

function dashboard() {
  const { clientes } = banco;
  const equipe = banco.funcionarios.filter((f) => f.status !== 'desligado');
  const mesAtual = mesDe(new Date());
  return {
    totais: {
      clientes: clientes.length,
      clientesAtivos: clientes.filter((c) => c.status === 'ativo').length,
      novosNoMes: clientes.filter((c) => mesDe(c.criado_em) === mesAtual).length,
      funcionarios: equipe.length,
    },
    porMes: contar(clientes, (c) => mesDe(c.criado_em)).map(([mes, total]) => ({ mes, total })),
    porStatus: contar(clientes, (c) => c.status).map(([status, total]) => ({ status, total })),
    porDepto: contar(equipe, (f) => f.departamento || 'Sem departamento')
      .map(([departamento, total]) => ({ departamento, total }))
      .sort((a, b) => b.total - a.total),
  };
}

function responder(method, path, body = {}) {
  const [rota, query] = path.split('?');
  const [, recurso, id] = rota.split('/');
  if (tabelas[recurso]) return crud(method, recurso, id, new URLSearchParams(query), body);

  switch (`${method} ${rota}`) {
    case 'GET /dashboard':
      return dashboard();
    case 'GET /perfil':
      return banco.usuario;
    case 'PUT /perfil':
      return Object.assign(banco.usuario, { nome: exigirNome(body), cargo: body.cargo || null });
    case 'PUT /perfil/senha':
      return { ok: true };
    case 'POST /auth/register':
      Object.assign(banco.usuario, { nome: exigirNome(body), email: body.email.trim().toLowerCase(), cargo: null });
      return { token: 'demo', user: banco.usuario };
    case 'POST /auth/login':
      return { token: 'demo', user: banco.usuario };
    default:
      return falhar('Rota não disponível na demonstração.');
  }
}

export async function reqDemo(method, path, body) {
  const resposta = responder(method, path, body);
  if (method !== 'GET') gravar();
  // Cópia: a tela nunca altera o banco simulado diretamente
  return structuredClone(resposta);
}
