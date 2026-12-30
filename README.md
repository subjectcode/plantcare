# PlantCare

PlantCare adalah aplikasi web sederhana untuk mencatat koleksi tanaman hias, memantau jadwal penyiraman, dan menyimpan riwayat penyiraman ke database MySQL.

## Fitur

- Tambah, lihat, ubah, dan hapus data tanaman (CRUD)
- Pencarian nama tanaman dan filter kategori
- Hitung status jadwal siram otomatis, seperti telat, siram hari ini, atau masih aman.
- Tab Jadwal Siram Hari Ini untuk menandai tanaman yang sudah disiram
- Tab Riwayat Siram yang tercatat otomatis dari relasi tabel MySQL

## Teknologi

- Frontend : HTML, CSS, JavaScript, ReactJS (Vite)
- Backend : PHP (`mysqli`)
- Database : MySQL (XAMPP)

## Cara Menjalankan Setelah Download

1. Pastikan **Node.js** dan **XAMPP** sudah terpasang di laptop.
2. Buka **XAMPP Control Panel**, lalu nyalakan **Apache** dan **MySQL**.
3. Buka `http://localhost/phpmyadmin`, masuk ke menu **Import**, lalu pilih file `plantcare.sql` dari folder proyek ini untuk membuat database `db_plantcare`.
4. Buka terminal di dalam folder `plantcare`, lalu install :
   ```bash
   npm install
   ```
5. Jalankan aplikasi :
   ```bash
   npm run dev
   ```
   *(Server PHP akan menyala otomatis lewat konfigurasi di `vite.config.js`.)*
6. Buka `http://localhost:5173` di browser.

## Kelompok (3IA08)

- Ryan Febriant (51424251)
- Firman Ghaniy Mulia Pratama (50424470)
- Muhammad Fikri Putra Hikmat (50424838)
