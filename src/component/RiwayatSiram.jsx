function RiwayatSiram({ daftarRiwayat, onHapusRiwayat }) {
  if (daftarRiwayat.length === 0) {
    return <p className="kosong">Belum ada riwayat penyiraman.</p>;
  }

  return (
    <div className="tabel-box">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Tanggal Siram</th>
            <th>Nama Tanaman</th>
            <th>Kategori</th>
            <th>Catatan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftarRiwayat.map((log, index) => (
            <tr key={log.id}>
              <td>{index + 1}</td>
              <td>{log.tanggal_siram}</td>
              <td><strong>{log.nama_tanaman}</strong></td>
              <td>{log.kategori}</td>
              <td>{log.catatan_siram}</td>
              <td>
                <button
                  type="button"
                  className="btn-hapus"
                  onClick={() => onHapusRiwayat(log.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RiwayatSiram;
