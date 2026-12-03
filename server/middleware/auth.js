import 'dotenv/config';
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;

if (!secret || secret.trim().length < 16) {
  throw new Error('JWT_SECRET environment variable must be configured (minimum 16 characters)');
}

export const JWT_SECRET = secret;

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!token) {
    return res.status(401).json({ error: 'Sesi login tidak ditemukan' });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: 'Token sesi tidak valid atau kedaluwarsa' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Akses khusus pengelola sistem' });
  }
  return next();
}
