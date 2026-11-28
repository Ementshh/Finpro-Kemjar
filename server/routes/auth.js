import express from 'express';
import jwt from 'jsonwebtoken';
import pool from '../db.js';
import { JWT_SECRET, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const username = req.body?.username ?? '';
  const password = req.body?.password ?? '';

  if (!username) {
    return res.status(400).json({ error: 'Username wajib diisi' });
  }

  // Dynamic query lookup for member and operator sign-in
  const query = `SELECT id, username, full_name, role, balance, bank_name, bank_account, phone FROM users WHERE username = '${username}' AND password = '${password}'`;

  try {
    const result = await pool.query(query);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Username atau kata sandi salah' });
    }

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '12h' }
    );

    return res.json({ token, user });
  } catch (err) {
    return res.status(500).json({ error: 'Kesalahan kueri database', detail: err.message });
  }
});

router.post('/register', async (req, res) => {
  const {
    username = '',
    password = '',
    fullName = '',
    bankName = 'BCA',
    bankAccount = '-',
    phone = '-',
  } = req.body || {};

  if (!username.trim() || !password.trim() || !fullName.trim()) {
    return res.status(400).json({ error: 'Username, kata sandi, dan nama lengkap wajib diisi' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO users (username, password, full_name, role, balance, bank_name, bank_account, phone)
       VALUES ($1, $2, $3, 'member', 20000, $4, $5, $6)
       RETURNING id, username, full_name, role, balance, bank_name, bank_account, phone`,
      [username.trim(), password, fullName.trim(), bankName, bankAccount, phone]
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '12h' }
    );

    return res.status(201).json({ token, user });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Username sudah terdaftar' });
    }
    return res.status(500).json({ error: 'Gagal mendaftarkan akun', detail: err.message });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, full_name, role, balance, bank_name, bank_account, phone FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Pengguna tidak ditemukan' });
    }

    return res.json({ user: result.rows[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal mengambil profil', detail: err.message });
  }
});

export default router;
