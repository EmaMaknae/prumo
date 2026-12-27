import { Router } from 'express';
import { pool } from '../db.js';

// Gera as rotas GET/POST/PUT/DELETE de uma tabela.
// campos: colunas editáveis | busca: colunas usadas na pesquisa | filtro: coluna do filtro (status)
export function crud({ tabela, campos, busca, filtro = 'status', rotulo }) {
  const r = Router();
  const valores = (body) => campos.map((c) => (body[c] === '' || body[c] === undefined ? null : body[c]));
  const erroDuplicado = (e, res) => {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ erro: `Já existe ${rotulo} com este e-mail.` });
    throw e;
  };

  r.get('/', async (req, res) => {
    const { busca: termo = '', filtro: valor = '' } = req.query;
    const where = [];
    const params = [];
    if (termo) {
      where.push('(' + busca.map((c) => `${c} LIKE ?`).join(' OR ') + ')');
      busca.forEach(() => params.push(`%${termo}%`));
    }
    if (valor) {
      where.push(`${filtro} = ?`);
      params.push(valor);
    }
    const [rows] = await pool.query(
      `SELECT * FROM ${tabela} ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY id DESC`,
      params
    );
    res.json(rows);
  });

  r.post('/', async (req, res) => {
    if (!req.body.nome?.trim()) return res.status(400).json({ erro: 'Informe o nome.' });
    try {
      const [ins] = await pool.query(`INSERT INTO ${tabela} (${campos.join(',')}) VALUES (?)`, [valores(req.body)]);
      const [[novo]] = await pool.query(`SELECT * FROM ${tabela} WHERE id = ?`, [ins.insertId]);
      res.status(201).json(novo);
    } catch (e) {
      erroDuplicado(e, res);
    }
  });

  r.put('/:id', async (req, res) => {
    if (!req.body.nome?.trim()) return res.status(400).json({ erro: 'Informe o nome.' });
    try {
      const [upd] = await pool.query(
        `UPDATE ${tabela} SET ${campos.map((c) => `${c} = ?`).join(', ')} WHERE id = ?`,
        [...valores(req.body), req.params.id]
      );
      if (!upd.affectedRows) return res.status(404).json({ erro: 'Registro não encontrado.' });
      const [[item]] = await pool.query(`SELECT * FROM ${tabela} WHERE id = ?`, [req.params.id]);
      res.json(item);
    } catch (e) {
      erroDuplicado(e, res);
    }
  });

  r.delete('/:id', async (req, res) => {
    const [del] = await pool.query(`DELETE FROM ${tabela} WHERE id = ?`, [req.params.id]);
    if (!del.affectedRows) return res.status(404).json({ erro: 'Registro não encontrado.' });
    res.status(204).end();
  });

  return r;
}
