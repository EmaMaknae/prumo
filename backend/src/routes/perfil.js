import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { pool } from '../db.js';

const r = Router();
const buscar = async (id) => {
  const [[u]] = await pool.query('SELECT id, nome, email, cargo, criado_em FROM usuarios WHERE id = ?', [id]);
  return u;
};

r.get('/', async (req, res) => res.json(await buscar(req.usuarioId)));

r.put('/', async (req, res) => {
  const { nome, cargo } = req.body;
  if (!nome?.trim()) return res.status(400).json({ erro: 'Informe o nome.' });
  await pool.query('UPDATE usuarios SET nome = ?, cargo = ? WHERE id = ?', [nome.trim(), cargo || null, req.usuarioId]);
  res.json(await buscar(req.usuarioId));
});

r.put('/senha', async (req, res) => {
  const { atual, nova } = req.body;
  if (!nova || nova.length < 6) return res.status(400).json({ erro: 'A nova senha precisa ter no mínimo 6 caracteres.' });
  const [[u]] = await pool.query('SELECT senha_hash FROM usuarios WHERE id = ?', [req.usuarioId]);
  if (!(await bcrypt.compare(atual || '', u.senha_hash))) return res.status(400).json({ erro: 'A senha atual não confere.' });
  await pool.query('UPDATE usuarios SET senha_hash = ? WHERE id = ?', [await bcrypt.hash(nova, 10), req.usuarioId]);
  res.json({ ok: true });
});

export default r;
