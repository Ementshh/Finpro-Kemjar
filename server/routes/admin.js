import express from 'express';
import pool from '../db.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/overview', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const [usersRes, txRes, statsRes] = await Promise.all([
      pool.query(
        `SELECT id, username, full_name, role, balance, bank_name, bank_account, phone, created_at
         FROM users
         ORDER BY id ASC`
      ),
      pool.query(
        `SELECT t.id, u.username, t.tx_type, t.amount, t.bank_target, t.status, t.created_at
         FROM transactions t
         JOIN users u ON u.id = t.user_id
         ORDER BY t.created_at DESC, t.id DESC
         LIMIT 25`
      ),
      pool.query(
        `SELECT
          COUNT(*)::int AS total_users,
          COALESCE(SUM(balance), 0)::bigint AS total_balance
         FROM users`
      ),
    ]);

    return res.json({
      stats: statsRes.rows[0],
      users: usersRes.rows,
      transactions: txRes.rows,
    });
  } catch (err) {
    console.error('Admin overview error:', err);
    return res.status(500).json({ error: 'Gagal memuat panel pengelola' });
  }
});

export default router;
