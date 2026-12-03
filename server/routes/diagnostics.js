import express from 'express';
import { execFile } from 'node:child_process';
import pool from '../db.js';

const router = express.Router();

const FALLBACK_MIRRORS = [
  { id: 1, label: 'Link Utama Portal', domain: 'example.com', region: 'Global CDN', status: 'Aktif' },
  { id: 2, label: 'Server Lokal Pengujian', domain: 'localhost:3001', region: 'Lokal', status: 'Aktif' },
  { id: 3, label: 'Node Asia Tenggara 1', domain: 'asia-node1.example.com', region: 'Singapura', status: 'Aktif' },
  { id: 4, label: 'Link Alternatif VIP 2', domain: 'vip-link2.example.com', region: 'Jakarta', status: 'Aktif' },
];

async function getAllowedMirrorDomains() {
  try {
    const result = await pool.query('SELECT domain FROM mirrors ORDER BY id ASC');
    return result.rows.map((row) => row.domain);
  } catch {
    return FALLBACK_MIRRORS.map((item) => item.domain);
  }
}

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

router.post('/check-mirror', async (req, res) => {
  const rawTarget = req.body?.target;
  const target = typeof rawTarget === 'string' ? rawTarget.trim() : '';

  if (!target) {
    return res.status(400).json({ error: 'Alamat host atau domain wajib diisi' });
  }

  const allowedDomains = await getAllowedMirrorDomains();
  const allowedDomain = allowedDomains.find((domain) => domain === target);

  if (!allowedDomain) {
    return res.status(400).json({ error: 'Domain target tidak terdaftar dalam daftar mirror resmi' });
  }

  // Invoke curl directly without a shell using an allowlisted domain
  execFile(
    'curl',
    ['-Is', '-m', '4', `http://${allowedDomain}`],
    { shell: false, timeout: 6000 },
    (error, stdout, stderr) => {
      const output = (stdout || '').trim();
      if (error && !output) {
        console.error('Mirror check error:', error.message, stderr);
        return res.status(502).json({ error: 'Server mirror tidak dapat dijangkau saat ini' });
      }

      return res.json({
        target: allowedDomain,
        checkedAt: new Date().toISOString(),
        output: output || 'Tidak ada respons dari server',
      });
    }
  );
});

export default router;
