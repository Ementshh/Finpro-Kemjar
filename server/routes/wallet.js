import express from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/history', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, tx_type, amount, bank_target, status, created_at
       FROM transactions
       WHERE user_id = $1
       ORDER BY created_at DESC, id DESC`,
      [req.user.id]
    );
    return res.json({ transactions: result.rows });
  } catch (err) {
    console.error('Wallet history error:', err);
    return res.status(500).json({ error: 'Gagal memuat riwayat transaksi' });
  }
});

router.post('/deposit', requireAuth, async (req, res) => {
  const amount = Number(req.body?.amount || 0);
  const bankTarget = req.body?.bankTarget || 'BCA - 5410099881';

  if (!Number.isFinite(amount) || amount < 5000) {
    return res.status(400).json({ error: 'Minimal deposit adalah Rp 5.000' });
  }

  try {
    await pool.query(
      `INSERT INTO transactions (user_id, tx_type, amount, bank_target, status)
       VALUES ($1, 'deposit', $2, $3, 'Berhasil')`,
      [req.user.id, Math.floor(amount), bankTarget]
    );

    const updated = await pool.query(
      'UPDATE users SET balance = balance + $1 WHERE id = $2 RETURNING balance',
      [Math.floor(amount), req.user.id]
    );

    return res.status(201).json({
      message: 'Deposit berhasil diproses',
      balance: updated.rows[0]?.balance ?? 0,
    });
  } catch (err) {
    console.error('Wallet deposit error:', err);
    return res.status(500).json({ error: 'Gagal memproses deposit' });
  }
});

router.post('/withdraw', requireAuth, async (req, res) => {
  const amount = Number(req.body?.amount || 0);

  if (!Number.isFinite(amount) || amount < 50000) {
    return res.status(400).json({ error: 'Minimal withdraw adalah Rp 50.000' });
  }

  try {
    const userRes = await pool.query(
      'SELECT balance, bank_name, bank_account FROM users WHERE id = $1',
      [req.user.id]
    );
    const current = userRes.rows[0];
    if (!current || Number(current.balance) < amount) {
      return res.status(400).json({ error: 'Saldo tidak mencukupi untuk penarikan' });
    }

    const bankTarget = `${current.bank_name} - ${current.bank_account}`;
    await pool.query(
      `INSERT INTO transactions (user_id, tx_type, amount, bank_target, status)
       VALUES ($1, 'withdraw', $2, $3, 'Berhasil')`,
      [req.user.id, Math.floor(amount), bankTarget]
    );

    const updated = await pool.query(
      'UPDATE users SET balance = balance - $1 WHERE id = $2 RETURNING balance',
      [Math.floor(amount), req.user.id]
    );

    return res.status(201).json({
      message: 'Withdraw berhasil diproses',
      balance: updated.rows[0]?.balance ?? 0,
    });
  } catch (err) {
    console.error('Wallet withdraw error:', err);
    return res.status(500).json({ error: 'Gagal memproses withdraw' });
  }
});

export default router;
