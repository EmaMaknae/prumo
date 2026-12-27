import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { exigirLogin } from './middleware/auth.js';
import { crud } from './routes/crud.js';
import auth from './routes/auth.js';
import perfil from './routes/perfil.js';
import dashboard from './routes/dashboard.js';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());

app.use('/api/auth', auth);
app.use('/api/perfil', exigirLogin, perfil);
app.use('/api/dashboard', exigirLogin, dashboard);
app.use(
  '/api/clientes',
  exigirLogin,
  crud({ tabela: 'clientes', rotulo: 'um cliente', campos: ['nome', 'email', 'telefone', 'empresa', 'status'], busca: ['nome', 'email', 'empresa', 'telefone'] })
);
app.use(
  '/api/funcionarios',
  exigirLogin,
  crud({ tabela: 'funcionarios', rotulo: 'um funcionário', campos: ['nome', 'email', 'cargo', 'departamento', 'data_admissao', 'status'], busca: ['nome', 'email', 'cargo', 'departamento'] })
);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

app.listen(process.env.PORT || 3333, () => console.log(`API rodando na porta ${process.env.PORT || 3333}`));
