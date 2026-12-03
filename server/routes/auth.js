import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import pool from '../db.js';
import { JWT_SECRET, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const rawUsername = req.body?.username;
  const rawPassword = req.body?.password;

  if (typeof rawUsername !== 'string' || typeof rawPassword !== 'string') {
    return res.status(400).json({ error: 'Username dan kata sandi harus berupa teks' });
  }

  const username = rawUsername.trim();
  if (!username || username.length > 60 || !rawPassword || rawPassword.length > 120) {
    return res.status(400).json({ error: 'Format username atau kata sandi tidak valid' });
  }

  try {
    const result = await pool.query(
      `SELECT id, username, password, full_name, role, balance, bank_name, bank_account, phone
       FROM users
       WHERE username = $1
       LIMIT 1`,
      [username]
    );

    const row = result.rows[0];
    const isValid = row ? await bcrypt.compare(rawPassword, row.password) : false;

    if (!isValid) {
      return res.status(401).json({ error: 'Username atau kata sandi salah' });
    }

    const { password: _removed, ...user } = row;
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '12h' }
    );

    return res.json({ token, user });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
});

router.post('/register', async (req, res) => {
  const body = req.body || {};
  const rawUsername = body.username;
  const rawPassword = body.password;
  const rawFullName = body.fullName;
  const bankName = typeof body.bankName === 'string' && body.bankName.trim() ? body.bankName.trim() : 'BCA';
  const bankAccount =
    typeof body.bankAccount === 'string' && body.bankAccount.trim() ? body.bankAccount.trim() : '-';
  const phone = typeof body.phone === 'string' && body.phone.trim() ? body.phone.trim() : '-';

  if (
    typeof rawUsername !== 'string' ||
    typeof rawPassword !== 'string' ||
    typeof rawFullName !== 'string'
  ) {
    return res.status(400).json({ error: 'Data pendaftaran harus berupa teks' });
  }

  const username = rawUsername.trim();
  const fullName = rawFullName.trim();

  if (username.length < 3 || username.length > 60) {
    return res.status(400).json({ error: 'Username harus terdiri dari 3 hingga 60 karakter' });
  }
  if (rawPassword.length < 6 || rawPassword.length > 120) {
    return res.status(400).json({ error: 'Kata sandi harus terdiri dari 6 hingga 120 karakter' });
  }
  if (!fullName || fullName.length > 100) {
    return res.status(400).json({ error: 'Nama lengkap wajib diisi (maksimal 100 karakter)' });
  }
  if (bankName.length > 40 || bankAccount.length > 40 || phone.length > 30) {
    return res.status(400).json({ error: 'Panjang data bank atau nomor telepon melebihi batas' });
  }

  try {
    const passwordHash = await bcrypt.hash(rawPassword, 10);
    const result = await pool.query(
      `INSERT INTO users (username, password, full_name, role, balance, bank_name, bank_account, phone)
       VALUES ($1, $2, $3, 'member', 20000, $4, $5, $6)
       RETURNING id, username, full_name, role, balance, bank_name, bank_account, phone`,
      [username, passwordHash, fullName, bankName, bankAccount, phone]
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
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Gagal mendaftarkan akun' });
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
    console.error('Profile lookup error:', err);
    return res.status(500).json({ error: 'Gagal mengambil profil' });
  }
});

export default router;
