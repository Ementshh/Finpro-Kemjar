import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import gamesRoutes from './routes/games.js';
import diagnosticsRoutes from './routes/diagnostics.js';
import walletRoutes from './routes/wallet.js';
import adminRoutes from './routes/admin.js';
import pool from './db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ ok: true, service: 'hss303-api', database: 'connected' });
  } catch (err) {
    console.error('Health check DB error:', err);
    return res.status(500).json({ ok: false, service: 'hss303-api', database: 'disconnected' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/diagnostics', diagnosticsRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/admin', adminRoutes);

export default app;
