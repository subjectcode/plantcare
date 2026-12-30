import { useState, useEffect } from 'react';

function FormTanaman({ dataEdit, hariIni, onSimpan, onBatal }) {
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Indoor');
  const [lokasi, setLokasi] = useState('Ruang Tamu');
  const [jadwalSiram, setJadwalSiram] = useState('');
  const [terakhirSiram, setTerakhirSiram] = useState(hariIni);
  const [catatan, setCatatan] = useState('');

  useEffect(() => {
    if (dataEdit) {
      setNama(dataEdit.nama);
      setKategori(dataEdit.kategori);
      setLokasi(dataEdit.lokasi);
      setJadwalSiram(dataEdit.jadwal_siram);
      setTerakhirSiram(dataEdit.terakhir_siram);
      setCatatan(dataEdit.catatan || '');
    } else {
      setNama('');
      setKategori('Indoor');
      setLokasi('Ruang Tamu');
      setJadwalSiram('');
      setTerakhirSiram(hariIni);
      setCatatan('');
    }
  }, [dataEdit, hariIni]);

  function handleSubmit(e) {
    e.preventDefault();
    onSimpan({
      nama: nama,
      kategori: kategori,
      lokasi: lokasi,
      jadwal_siram: Number(jadwalSiram),
      terakhir_siram: terakhirSiram,
      catatan: catatan,
    });
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <h3>{dataEdit ? 'Edit Tanaman' : 'Tambah Tanaman Baru'}</h3>

      <div className="form-baris">
        <div className="form-grup">
          <label>Nama Tanaman</label>
          <input
            type="text"
            placeholder="Contoh: Monstera"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
        </div>

        <div className="form-grup">
          <label>Kategori</label>
          <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
            <option value="Indoor">Indoor</option>
            <option value="Sukulen">Sukulen</option>
            <option value="Gantung">Gantung</option>
            <option value="Hias Daun">Hias Daun</option>
          </select>
        </div>

        <div className="form-grup">
          <label>Lokasi</label>
          <input
            type="text"
            placeholder="Contoh: Teras Depan"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            required
          />
        </div>

        <div className="form-grup">
          <label>Siram Tiap (Hari)</label>
          <input
            type="number"
            min="1"
            placeholder="Contoh: 3"
            value={jadwalSiram}
            onChange={(e) => setJadwalSiram(e.target.value)}
            required
          />
        </div>

        <div className="form-grup">
          <label>Terakhir Disiram</label>
          <input
            type="date"
            value={terakhirSiram}
            onChange={(e) => setTerakhirSiram(e.target.value)}
            required
          />
        </div>

        <div className="form-grup">
          <label>Catatan</label>
          <input
            type="text"
            placeholder="Catatan perawatan singkat"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
          />
        </div>
      </div>

      <div className="form-tombol">
        <button type="submit" className="btn-utama">
          {dataEdit ? 'Simpan Perubahan' : 'Simpan'}
        </button>
        <button type="button" className="btn-batal" onClick={onBatal}>
          Batal
        </button>
      </div>
    </form>
  );
}

export default FormTanaman;
