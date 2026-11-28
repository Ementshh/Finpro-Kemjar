import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import app from './server/app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');

if (fs.existsSync(distIndex)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    return res.sendFile(distIndex);
  });
}

const port = Number(process.env.PORT || 3001);

app.listen(port, () => {
  console.log(`HSS303 server running at http://localhost:${port}`);
});
