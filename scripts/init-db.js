import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../server/db.js';
import { migratePlaintextPasswords } from './migrate-passwords.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function main() {
  const schemaSql = await fs.readFile(path.join(rootDir, 'db', 'schema.sql'), 'utf8');
  const seedSql = await fs.readFile(path.join(rootDir, 'db', 'seed.sql'), 'utf8');

  await pool.query(schemaSql);
  await pool.query(seedSql);
  const migrated = await migratePlaintextPasswords(pool);

  const counts = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM users) AS users_count,
      (SELECT COUNT(*) FROM games) AS games_count,
      (SELECT COUNT(*) FROM transactions) AS transactions_count,
      (SELECT COUNT(*) FROM mirrors) AS mirrors_count
  `);

  console.log('Database initialized:', { ...counts.rows[0], passwords_hashed: migrated.migrated });
}

main()
  .catch((err) => {
    console.error('Database initialization failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
