import { getDb } from './_db.js';

export default async function handler(req, res) {
  let db;
  try {
    db = await getDb();
    const { method, query } = req;
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (method === 'GET') {
      const [rows] = await db.execute('SELECT * FROM tanaman ORDER BY id DESC');
      return res.status(200).json(rows);
    }

    if (method === 'POST') {
      const { nama, kategori, lokasi, jadwal_siram, terakhir_siram, catatan } = body;
      await db.execute(
        'INSERT INTO tanaman (nama, kategori, lokasi, jadwal_siram, terakhir_siram, catatan) VALUES (?, ?, ?, ?, ?, ?)',
        [nama, kategori, lokasi, Number(jadwal_siram), terakhir_siram, catatan || '']
      );
      return res.status(201).json({ pesan: 'Berhasil ditambah' });
    }

    if (method === 'PUT') {
      const id = Number(query.id);
      if (body.aksi === 'siram') {
        const hariIni = new Date().toISOString().slice(0, 10);
        await db.execute('UPDATE tanaman SET terakhir_siram = ? WHERE id = ?', [hariIni, id]);
        await db.execute(
          'INSERT INTO riwayat_siram (tanaman_id, tanggal_siram, catatan_siram) VALUES (?, ?, ?)',
          [id, hariIni, 'Disiram sesuai jadwal']
        );
        return res.status(200).json({ pesan: 'Berhasil disiram' });
      }

      const { nama, kategori, lokasi, jadwal_siram, terakhir_siram, catatan } = body;
      await db.execute(
        'UPDATE tanaman SET nama = ?, kategori = ?, lokasi = ?, jadwal_siram = ?, terakhir_siram = ?, catatan = ? WHERE id = ?',
        [nama, kategori, lokasi, Number(jadwal_siram), terakhir_siram, catatan || '', id]
      );
      return res.status(200).json({ pesan: 'Berhasil diubah' });
    }

    if (method === 'DELETE') {
      const id = Number(query.id);
      await db.execute('DELETE FROM tanaman WHERE id = ?', [id]);
      return res.status(200).json({ pesan: 'Berhasil dihapus' });
    }

    return res.status(405).json({ error: 'Method tidak didukung' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  } finally {
    if (db) await db.end();
  }
}
