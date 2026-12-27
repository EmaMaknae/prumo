import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';

const r = Router();
const gerarToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publico = ({ id, nome, email, cargo, criado_em }) => ({ id, nome, email, cargo, criado_em });

r.post('/register', async (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome?.trim() || !email?.trim() || !senha || senha.length < 6)
    return res.status(400).json({ erro: 'Informe nome, e-mail e uma senha com no mínimo 6 caracteres.' });
  try {
    const hash = await bcrypt.hash(senha, 10);
    const [ins] = await pool.query('INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)', [
      nome.trim(),
      email.trim().toLowerCase(),
      hash,
    ]);
    const [[user]] = await pool.query('SELECT * FROM usuarios WHERE id = ?', [ins.insertId]);
    res.status(201).json({ token: gerarToken(user.id), user: publico(user) });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ erro: 'Este e-mail já está cadastrado.' });
    throw e;
  }
});

r.post('/login', async (req, res) => {
  const { email = '', senha = '' } = req.body;
  const [[user]] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email.trim().toLowerCase()]);
  if (!user || !(await bcrypt.compare(senha, user.senha_hash)))
    return res.status(401).json({ erro: 'E-mail ou senha incorretos.' });
  res.json({ token: gerarToken(user.id), user: publico(user) });
});

export default r;
