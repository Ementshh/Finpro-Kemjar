import express from 'express';
import { exec } from 'node:child_process';
import pool from '../db.js';

const router = express.Router();

const FALLBACK_MIRRORS = [
  { id: 1, label: 'Link Utama Portal', domain: 'example.com', region: 'Global CDN', status: 'Aktif' },
  { id: 2, label: 'Server Lokal Pengujian', domain: 'localhost:3001', region: 'Lokal', status: 'Aktif' },
  { id: 3, label: 'Node Asia Tenggara 1', domain: 'asia-node1.example.com', region: 'Singapura', status: 'Aktif' },
  { id: 4, label: 'Link Alternatif VIP 2', domain: 'vip-link2.example.com', region: 'Jakarta', status: 'Aktif' },
];

router.get('/mirrors', async (_req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, label, domain, region, status FROM mirrors ORDER BY id ASC'
    );
    return res.json({ mirrors: result.rows });
  } catch {
    return res.json({ mirrors: FALLBACK_MIRRORS });
  }
});

router.post('/check-mirror', (req, res) => {
  const target = (req.body?.target ?? '').trim();

  if (!target) {
    return res.status(400).json({ error: 'Alamat host atau domain wajib diisi' });
  }

  // Run OS HTTP header check against target host
  const command = `curl -Is -m 4 http://${target}`;

  exec(command, { timeout: 6000 }, (error, stdout, stderr) => {
    const combinedOutput = [stdout, stderr].filter(Boolean).join('\n').trim();
    const output = combinedOutput || (error ? error.message : 'Tidak ada respons dari server');

    return res.json({
      target,
      executed: command,
      checkedAt: new Date().toISOString(),
      output,
    });
  });
});

export default router;
