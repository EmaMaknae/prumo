# Prumo — Dashboard administrativo

Vue 3 + Pinia + Tailwind CSS + Chart.js (frontend) e Node.js + Express + MySQL (API).

## Como rodar

1. **Banco de dados**
   ```bash
   mysql -u root -p < backend/schema.sql
   ```
   (o script cria o banco `prumo`, as tabelas e alguns dados de exemplo)

2. **API**
   ```bash
   cd backend
   cp .env.example .env   # ajuste usuário/senha do MySQL e o JWT_SECRET
   npm install
   npm run dev            # http://localhost:3333
   ```

3. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev            # http://localhost:5173
   ```

Crie sua conta em `/cadastro` e entre no painel. O Vite redireciona `/api` para a porta 3333.

## Demonstração sem servidor

`npm run build:demo`, em `frontend/`, gera uma versão que roda só no navegador: `src/demo/api.js` simula a API com os dados de exemplo e salva as alterações no `localStorage`.

## Estrutura

- `backend/src/routes/crud.js` gera as rotas de clientes e funcionários (busca + filtro + CRUD).
- `frontend/src/components/CrudPage.vue` é a tabela reutilizável (pesquisa, filtro, paginação, formulário).
- `frontend/src/stores/` guarda sessão (auth), tema claro/escuro e listas (Pinia).
