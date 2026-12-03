import bcrypt from 'bcryptjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../server/db.js';

const BCRYPT_PREFIX = /^\$2[aby]\$\d{2}\$/;

/**
 * Hash any plaintext passwords in the users table using bcrypt.
 * Idempotent: rows already starting with a bcrypt prefix are skipped.
 */
export async function migratePlaintextPasswords(poolInstance = pool) {
  const { rows } = await poolInstance.query(
    'SELECT id, username, password FROM users ORDER BY id ASC'
  );

  let migrated = 0;
  for (const row of rows) {
    if (!BCRYPT_PREFIX.test(row.password)) {
      const hashed = await bcrypt.hash(row.password, 10);
      await poolInstance.query('UPDATE users SET password = $1 WHERE id = $2', [hashed, row.id]);
      migrated += 1;
    }
  }

  return { total: rows.length, migrated };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  migratePlaintextPasswords()
    .then((summary) => {
      console.log('Password migration complete:', summary);
    })
    .catch((err) => {
      console.error('Password migration failed:', err.message);
      process.exitCode = 1;
    })
    .finally(async () => {
      await pool.end();
    });
}
