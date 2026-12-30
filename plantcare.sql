CREATE DATABASE IF NOT EXISTS db_plantcare;
USE db_plantcare;

DROP TABLE IF EXISTS riwayat_siram;
DROP TABLE IF EXISTS tanaman;

CREATE TABLE tanaman (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  kategori VARCHAR(30) NOT NULL,
  lokasi VARCHAR(60) NOT NULL DEFAULT 'Ruang Tamu',
  jadwal_siram INT NOT NULL,
  terakhir_siram DATE NOT NULL,
  catatan TEXT
);

CREATE TABLE riwayat_siram (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanaman_id INT NOT NULL,
  tanggal_siram DATE NOT NULL,
  catatan_siram VARCHAR(150) DEFAULT 'Disiram sesuai jadwal',
  FOREIGN KEY (tanaman_id) REFERENCES tanaman(id) ON DELETE CASCADE
);

INSERT INTO tanaman (nama, kategori, lokasi, jadwal_siram, terakhir_siram, catatan) VALUES
('Lidah Mertua', 'Indoor', 'Ruang Tamu', 7, '2026-12-25', 'Tahan cahaya rendah, jangan disiram terlalu sering.'),
('Sirih Gading', 'Gantung', 'Teras Depan', 3, '2026-12-26', 'Siram saat permukaan tanah mulai kering.'),
('Aglonema Merah', 'Hias Daun', 'Ruang Tamu', 4, '2026-12-23', 'Hindari sinar matahari langsung agar daun tidak gosong.'),
('Kamboja Jepang', 'Sukulen', 'Balkon', 5, '2026-12-27', 'Letakkan di tempat yang cukup sinar matahari pagi.');

INSERT INTO riwayat_siram (tanaman_id, tanggal_siram, catatan_siram) VALUES
(1, '2026-12-25', 'Disiram sesuai jadwal'),
(2, '2026-12-26', 'Disiram sesuai jadwal'),
(3, '2026-12-23', 'Disiram sesuai jadwal'),
(4, '2026-12-27', 'Disiram sesuai jadwal');
