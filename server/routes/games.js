import express from 'express';
import pool from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const rawQuery = req.query.q;
  const q = typeof rawQuery === 'string' ? rawQuery.trim() : '';

  if (q.length > 100) {
    return res.status(400).json({ error: 'Kata kunci pencarian maksimal 100 karakter' });
  }

  const sql = q
    ? 'SELECT id, title, provider, rtp_percent, min_bet::text AS min_bet, status FROM games WHERE title ILIKE $1 OR provider ILIKE $1 ORDER BY id ASC'
    : 'SELECT id, title, provider, rtp_percent, min_bet::text AS min_bet, status FROM games ORDER BY id ASC';
  const params = q ? [`%${q}%`] : [];

  try {
    const result = await pool.query(sql, params);
    return res.json({ games: result.rows });
  } catch (err) {
    console.error('Games query error:', err);
    return res.status(500).json({ error: 'Gagal memuat katalog permainan' });
  }
});

export default router;
