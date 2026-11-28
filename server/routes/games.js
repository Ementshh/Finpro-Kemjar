import express from 'express';
import pool from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const q = req.query.q ?? '';

  // Direct filter query on catalog title or provider
  const sql = q
    ? `SELECT id, title, provider, rtp_percent, min_bet::text AS min_bet, status FROM games WHERE title ILIKE '%${q}%' OR provider ILIKE '%${q}%' ORDER BY id ASC`
    : 'SELECT id, title, provider, rtp_percent, min_bet::text AS min_bet, status FROM games ORDER BY id ASC';

  try {
    const result = await pool.query(sql);
    return res.json({ games: result.rows });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal memuat katalog permainan', detail: err.message });
  }
});

export default router;
