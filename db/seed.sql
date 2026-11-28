INSERT INTO users (username, password, full_name, role, balance, bank_name, bank_account, phone) VALUES
  ('bandar_pusat', 'Hss303#Pusat99', 'Pengelola Utama HSS303', 'admin', 850000000, 'BCA', '5410099881', '081100001122'),
  ('dimas_sultan', 'dimas1234', 'Dimas Pratama', 'member', 12500000, 'BCA', '5220819432', '081288990011'),
  ('rizky_maxwin', 'rizky2026', 'Rizky Ramadhan', 'member', 4750000, 'Mandiri', '1300084721902', '081344556677'),
  ('sari_vip', 'sari9988', 'Sari Puspita', 'member', 8900000, 'BRI', '008401002938501', '085711223344'),
  ('agus_jkt', 'agus777', 'Agus Setiawan', 'member', 1500000, 'DANA', '081977665544', '081977665544'),
  ('hendra_bdg', 'hendra88', 'Hendra Wijaya', 'member', 3200000, 'OVO', '082133445566', '082133445566');

INSERT INTO games (code, title, provider, rtp_percent, min_bet, volatility, status) VALUES
  ('OLY1000', 'Gates of Olympus 1000', 'Pragmatic Play', '98.9%', 200, 'Tinggi', 'Gacor Malam Ini'),
  ('STARP', 'Starlight Princess', 'Pragmatic Play', '98.4%', 200, 'Tinggi', 'Gacor Malam Ini'),
  ('MAHJ2', 'Mahjong Ways 2', 'PG Soft', '98.2%', 400, 'Sedang', 'Hot'),
  ('SWBON', 'Sweet Bonanza', 'Pragmatic Play', '97.8%', 200, 'Tinggi', 'Stabil'),
  ('WILDB', 'Wild Bandito', 'PG Soft', '97.5%', 400, 'Sedang', 'Hot'),
  ('KOIGT', 'Koi Gate', 'Habanero', '97.1%', 300, 'Rendah', 'Stabil'),
  ('AZTEC', 'Aztec Gems', 'Pragmatic Play', '96.9%', 250, 'Sedang', 'Stabil'),
  ('SUGAR', 'Sugar Rush 1000', 'Pragmatic Play', '98.6%', 200, 'Tinggi', 'Gacor Malam Ini'),
  ('FTIGER', 'Fortune Tiger', 'PG Soft', '97.9%', 500, 'Sedang', 'Hot'),
  ('ATHENA', 'Wisdom of Athena', 'Pragmatic Play', '97.3%', 200, 'Tinggi', 'Stabil');

INSERT INTO transactions (user_id, tx_type, amount, bank_target, status) VALUES
  (2, 'deposit', 2500000, 'BCA - 5410099881', 'Berhasil'),
  (3, 'deposit', 1000000, 'Mandiri - 1300084721902', 'Berhasil'),
  (4, 'withdraw', 3500000, 'BRI - 008401002938501', 'Berhasil'),
  (5, 'deposit', 500000, 'DANA - 081977665544', 'Berhasil'),
  (6, 'withdraw', 750000, 'OVO - 082133445566', 'Berhasil');

INSERT INTO mirrors (label, domain, region, status) VALUES
  ('Link Utama Portal', 'example.com', 'Global CDN', 'Aktif'),
  ('Server Lokal Pengujian', 'localhost:3001', 'Lokal', 'Aktif'),
  ('Node Asia Tenggara 1', 'asia-node1.example.com', 'Singapura', 'Aktif'),
  ('Link Alternatif VIP 2', 'vip-link2.example.com', 'Jakarta', 'Aktif');
