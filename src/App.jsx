import { useState, useEffect } from 'react';
import Navbar from './component/Navbar';
import TabelTanaman from './component/TabelTanaman';
import FormTanaman from './component/FormTanaman';
import JadwalHariIni from './component/JadwalHariIni';
import RiwayatSiram from './component/RiwayatSiram';
import './App.css';

const DATA_AWAL_TANAMAN = [
  {
    id: 4,
    nama: 'Kamboja Jepang',
    kategori: 'Sukulen',
    lokasi: 'Balkon',
    jadwal_siram: 5,
    terakhir_siram: '2026-12-27',
    catatan: 'Letakkan di tempat yang cukup sinar matahari pagi.',
  },
  {
    id: 3,
    nama: 'Aglonema Merah',
    kategori: 'Hias Daun',
    lokasi: 'Ruang Tamu',
    jadwal_siram: 4,
    terakhir_siram: '2026-12-23',
    catatan: 'Hindari sinar matahari langsung agar daun tidak gosong.',
  },
  {
    id: 2,
    nama: 'Sirih Gading',
    kategori: 'Gantung',
    lokasi: 'Teras Depan',
    jadwal_siram: 3,
    terakhir_siram: '2026-12-26',
    catatan: 'Siram saat permukaan tanah mulai kering.',
  },
  {
    id: 1,
    nama: 'Lidah Mertua',
    kategori: 'Indoor',
    lokasi: 'Ruang Tamu',
    jadwal_siram: 7,
    terakhir_siram: '2026-12-25',
    catatan: 'Tahan cahaya rendah, jangan disiram terlalu sering.',
  },
];

const DATA_AWAL_RIWAYAT = [
  { id: 4, tanaman_id: 4, nama_tanaman: 'Kamboja Jepang', kategori: 'Sukulen', tanggal_siram: '2026-12-27', catatan_siram: 'Disiram sesuai jadwal' },
  { id: 3, tanaman_id: 3, nama_tanaman: 'Aglonema Merah', kategori: 'Hias Daun', tanggal_siram: '2026-12-23', catatan_siram: 'Disiram sesuai jadwal' },
  { id: 2, tanaman_id: 2, nama_tanaman: 'Sirih Gading', kategori: 'Gantung', tanggal_siram: '2026-12-26', catatan_siram: 'Disiram sesuai jadwal' },
  { id: 1, tanaman_id: 1, nama_tanaman: 'Lidah Mertua', kategori: 'Indoor', tanggal_siram: '2026-12-25', catatan_siram: 'Disiram sesuai jadwal' },
];

function cekStatus(terakhirSiram, jadwalSiram) {
  const tglTerakhir = new Date(terakhirSiram);
  tglTerakhir.setDate(tglTerakhir.getDate() + Number(jadwalSiram));

  const hariIni = new Date(new Date().toISOString().slice(0, 10));
  const selisih = Math.round((tglTerakhir - hariIni) / (1000 * 60 * 60 * 24));

  if (selisih < 0) {
    return { perluSiram: true, teks: `Telat ${Math.abs(selisih)} hari` };
  }
  if (selisih === 0) {
    return { perluSiram: true, teks: 'Siram hari ini' };
  }
  return { perluSiram: false, teks: `${selisih} hari lagi` };
}

function bacaStorage(key, fallback) {
  try {
    const tersimpan = localStorage.getItem(key);
    return tersimpan ? JSON.parse(tersimpan) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [tabAktif, setTabAktif] = useState('koleksi');
  const [daftarTanaman, setDaftarTanaman] = useState(() => bacaStorage('plantcare_tanaman', DATA_AWAL_TANAMAN));
  const [daftarRiwayat, setDaftarRiwayat] = useState(() => bacaStorage('plantcare_riwayat', DATA_AWAL_RIWAYAT));
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [tampilForm, setTampilForm] = useState(false);
  const [dataEdit, setDataEdit] = useState(null);

  const hariIni = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    localStorage.setItem('plantcare_tanaman', JSON.stringify(daftarTanaman));
  }, [daftarTanaman]);

  useEffect(() => {
    localStorage.setItem('plantcare_riwayat', JSON.stringify(daftarRiwayat));
  }, [daftarRiwayat]);

  function handleSimpan(dataForm) {
    if (dataEdit) {
      setDaftarTanaman(
        daftarTanaman.map((item) =>
          item.id === dataEdit.id ? { ...item, ...dataForm } : item
        )
      );
    } else {
      const baru = { id: Date.now(), ...dataForm };
      setDaftarTanaman([baru, ...daftarTanaman]);
    }
    setTampilForm(false);
    setDataEdit(null);
  }

  function handleSiram(id) {
    const target = daftarTanaman.find((item) => item.id === id);
    if (!target) return;

    setDaftarTanaman(
      daftarTanaman.map((item) =>
        item.id === id ? { ...item, terakhir_siram: hariIni } : item
      )
    );

    const logBaru = {
      id: Date.now(),
      tanaman_id: target.id,
      nama_tanaman: target.nama,
      kategori: target.kategori,
      tanggal_siram: hariIni,
      catatan_siram: 'Disiram sesuai jadwal',
    };
    setDaftarRiwayat([logBaru, ...daftarRiwayat]);
  }

  function handleEdit(tanaman) {
    setDataEdit(tanaman);
    setTampilForm(true);
  }

  function handleHapus(tanaman) {
    if (!window.confirm(`Hapus tanaman "${tanaman.nama}"?`)) return;

    setDaftarTanaman(daftarTanaman.filter((item) => item.id !== tanaman.id));
    setDaftarRiwayat(daftarRiwayat.filter((log) => log.tanaman_id !== tanaman.id));
  }

  function handleHapusRiwayat(id) {
    if (!window.confirm('Hapus catatan riwayat ini?')) return;
    setDaftarRiwayat(daftarRiwayat.filter((log) => log.id !== id));
  }

  const dataTersaring = daftarTanaman.filter((item) => {
    const cocokKategori = filterKategori === 'Semua' || item.kategori === filterKategori;
    const cocokCari = item.nama.toLowerCase().includes(cari.toLowerCase());
    return cocokKategori && cocokCari;
  });

  const jumlahPerluSiram = daftarTanaman.filter(
    (item) => cekStatus(item.terakhir_siram, item.jadwal_siram).perluSiram
  ).length;

  return (
    <div>
      <Navbar
        tabAktif={tabAktif}
        onGantiTab={setTabAktif}
        jumlahPerluSiram={jumlahPerluSiram}
      />

      <main className="container">
        {tabAktif === 'koleksi' && (
          <div>
            <div className="judul-bagian">
              <h2>Daftar Koleksi Tanaman</h2>
              <p>Total: {daftarTanaman.length} tanaman</p>
            </div>

            <div className="filter-bar">
              <input
                type="text"
                placeholder="Cari nama tanaman..."
                value={cari}
                onChange={(e) => setCari(e.target.value)}
              />
              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Indoor">Indoor</option>
                <option value="Sukulen">Sukulen</option>
                <option value="Gantung">Gantung</option>
                <option value="Hias Daun">Hias Daun</option>
              </select>
            </div>

            <TabelTanaman
              daftarTanaman={dataTersaring}
              cekStatus={cekStatus}
              onSiram={handleSiram}
              onEdit={handleEdit}
              onHapus={handleHapus}
            />

            <div className="bagian-tambah">
              {!tampilForm ? (
                <button
                  type="button"
                  className="btn-utama"
                  onClick={() => {
                    setDataEdit(null);
                    setTampilForm(true);
                  }}
                >
                  + Tambah Tanaman
                </button>
              ) : (
                <FormTanaman
                  dataEdit={dataEdit}
                  hariIni={hariIni}
                  onSimpan={handleSimpan}
                  onBatal={() => {
                    setTampilForm(false);
                    setDataEdit(null);
                  }}
                />
              )}
            </div>
          </div>
        )}

        {tabAktif === 'jadwal' && (
          <div>
            <div className="judul-bagian">
              <h2>Jadwal Penyiraman Hari Ini</h2>
              <p>{jumlahPerluSiram} tanaman perlu disiram</p>
            </div>
            <JadwalHariIni
              daftarTanaman={daftarTanaman}
              cekStatus={cekStatus}
              onSiram={handleSiram}
            />
          </div>
        )}

        {tabAktif === 'riwayat' && (
          <div>
            <div className="judul-bagian">
              <h2>Riwayat Penyiraman</h2>
              <p>{daftarRiwayat.length} catatan tersimpan</p>
            </div>
            <RiwayatSiram
              daftarRiwayat={daftarRiwayat}
              onHapusRiwayat={handleHapusRiwayat}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
