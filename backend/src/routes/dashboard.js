import { Router } from 'express';
import { pool } from '../db.js';

const r = Router();
const um = async (sql) => (await pool.query(sql))[0][0];

r.get('/', async (_req, res) => {
  const [clientes, ativos, novosMes, funcionarios] = await Promise.all([
    um('SELECT COUNT(*) AS n FROM clientes'),
    um("SELECT COUNT(*) AS n FROM clientes WHERE status = 'ativo'"),
    um("SELECT COUNT(*) AS n FROM clientes WHERE criado_em >= DATE_FORMAT(CURDATE(), '%Y-%m-01')"),
    um("SELECT COUNT(*) AS n FROM funcionarios WHERE status <> 'desligado'"),
  ]);
  const [porMes] = await pool.query(
    `SELECT DATE_FORMAT(criado_em, '%Y-%m') AS mes, COUNT(*) AS total FROM clientes
     WHERE criado_em >= DATE_FORMAT(CURDATE() - INTERVAL 5 MONTH, '%Y-%m-01')
     GROUP BY mes ORDER BY mes`
  );
  const [porStatus] = await pool.query('SELECT status, COUNT(*) AS total FROM clientes GROUP BY status');
  const [porDepto] = await pool.query(
    "SELECT COALESCE(departamento, 'Sem departamento') AS departamento, COUNT(*) AS total FROM funcionarios WHERE status <> 'desligado' GROUP BY departamento ORDER BY total DESC"
  );
  res.json({
    totais: { clientes: clientes.n, clientesAtivos: ativos.n, novosNoMes: novosMes.n, funcionarios: funcionarios.n },
    porMes,
    porStatus,
    porDepto,
  });
});

export default r;
