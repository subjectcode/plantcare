function TabelTanaman({ daftarTanaman, cekStatus, onSiram, onEdit, onHapus }) {
  if (daftarTanaman.length === 0) {
    return <p className="kosong">Belum ada data tanaman.</p>;
  }

  return (
    <div className="tabel-box">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Tanaman</th>
            <th>Kategori</th>
            <th>Lokasi</th>
            <th>Jadwal Siram</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftarTanaman.map((item, index) => {
            const status = cekStatus(item.terakhir_siram, item.jadwal_siram);
            return (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                  <strong>{item.nama}</strong>
                  {item.catatan && <div className="catatan">{item.catatan}</div>}
                </td>
                <td>{item.kategori}</td>
                <td>{item.lokasi}</td>
                <td>
                  Tiap {item.jadwal_siram} hari
                  <div className="catatan">Terakhir: {item.terakhir_siram}</div>
                </td>
                <td>
                  <span className={status.perluSiram ? 'status-telat' : 'status-aman'}>
                    {status.teks}
                  </span>
                </td>
                <td>
                  <div className="aksi">
                    <button
                      type="button"
                      className="btn-siram"
                      onClick={() => onSiram(item.id)}
                    >
                      Siram
                    </button>
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => onEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-hapus"
                      onClick={() => onHapus(item)}
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TabelTanaman;
