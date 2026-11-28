# HSS303 Portal Simulasi

Aplikasi web berbasis React, Tailwind CSS, Express.js, dan PostgreSQL (`pg`) tanpa TypeScript maupun ORM.

## Persiapan Lokal

1. Salin berkas `.env.example` menjadi `.env` dan isi `DATABASE_URL` serta `JWT_SECRET`.
2. Pasang seluruh paket Node.js:

```bash
npm install
```

3. Buat tabel dan isi data awal PostgreSQL:

```bash
npm run db:init
```

4. Jalankan mode pengembangan (backend + frontend):

```bash
npm run dev
```

Atau bangun aset statis dan jalankan dalam satu port lokal:

```bash
npm run build
npm start
```

## Deployment Vercel

1. Siapkan database PostgreSQL cloud (Neon, Supabase, atau Vercel Postgres).
2. Unggah repositori ke GitHub lalu hubungkan ke proyek Vercel.
3. Tambahkan Environment Variables di Vercel:
   - `DATABASE_URL`: string koneksi PostgreSQL cloud
   - `JWT_SECRET`: kunci acak untuk token sesi
4. Jalankan inisialisasi skema ke database cloud satu kali dari terminal lokal:

```bash
DATABASE_URL="postgresql://..." npm run db:init
```

5. Deploy melalui dashboard Vercel atau Vercel CLI (`vercel --prod`).
