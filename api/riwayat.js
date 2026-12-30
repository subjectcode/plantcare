import { getDb } from './_db.js';

export default async function handler(req, res) {
  let db;
  try {
    db = await getDb();
    const { method, query } = req;

    if (method === 'GET') {
      const [rows] = await db.execute(
        `SELECT riwayat_siram.id, tanaman.nama AS nama_tanaman, tanaman.kategori,
                riwayat_siram.tanggal_siram, riwayat_siram.catatan_siram
         FROM riwayat_siram
         JOIN tanaman ON riwayat_siram.tanaman_id = tanaman.id
         ORDER BY riwayat_siram.id DESC`
      );
      return res.status(200).json(rows);
    }

    if (method === 'DELETE') {
      const id = Number(query.id);
      await db.execute('DELETE FROM riwayat_siram WHERE id = ?', [id]);
      return res.status(200).json({ pesan: 'Riwayat dihapus' });
    }

    return res.status(405).json({ error: 'Method tidak didukung' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  } finally {
    if (db) await db.end();
  }
}
