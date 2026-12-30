function JadwalHariIni({ daftarTanaman, cekStatus, onSiram }) {
  const perluSiram = daftarTanaman.filter(
    (item) => cekStatus(item.terakhir_siram, item.jadwal_siram).perluSiram
  );

  if (perluSiram.length === 0) {
    return <p className="kosong">Semua tanaman sudah disiram sesuai jadwal.</p>;
  }

  return (
    <div className="tabel-box">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Tanaman</th>
            <th>Lokasi</th>
            <th>Terakhir Disiram</th>
            <th>Keterangan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {perluSiram.map((item, index) => {
            const status = cekStatus(item.terakhir_siram, item.jadwal_siram);
            return (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                  <strong>{item.nama}</strong>
                  <div className="catatan">{item.kategori}</div>
                </td>
                <td>{item.lokasi}</td>
                <td>{item.terakhir_siram}</td>
                <td>
                  <span className="status-telat">{status.teks}</span>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn-siram"
                    onClick={() => onSiram(item.id)}
                  >
                    Tandai Sudah Disiram
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JadwalHariIni;
