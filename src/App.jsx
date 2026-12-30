import { useState, useEffect } from 'react';
import Navbar from './component/Navbar';
import TabelTanaman from './component/TabelTanaman';
import FormTanaman from './component/FormTanaman';
import JadwalHariIni from './component/JadwalHariIni';
import RiwayatSiram from './component/RiwayatSiram';
import './App.css';

const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const API_TANAMAN = `${BASE_URL}/tanaman.php`;
const API_RIWAYAT = `${BASE_URL}/riwayat.php`;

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

function App() {
  const [tabAktif, setTabAktif] = useState('koleksi');
  const [daftarTanaman, setDaftarTanaman] = useState([]);
  const [daftarRiwayat, setDaftarRiwayat] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [tampilForm, setTampilForm] = useState(false);
  const [dataEdit, setDataEdit] = useState(null);
  const [error, setError] = useState('');

  const hariIni = new Date().toISOString().slice(0, 10);

  function ambilTanaman() {
    fetch(API_TANAMAN)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDaftarTanaman(data);
          setError('');
        } else {
          setDaftarTanaman([]);
          setError(data.error || 'Gagal memuat data tanaman.');
        }
      })
      .catch(() => {
        setDaftarTanaman([]);
        setError('Gagal terhubung ke server API Railway. Pastikan VITE_API_URL di Vercel sudah diisi.');
      });
  }

  function ambilRiwayat() {
    fetch(API_RIWAYAT)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDaftarRiwayat(data);
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    ambilTanaman();
    ambilRiwayat();
  }, []);

  function handleSimpan(dataForm) {
    const method = dataEdit ? 'PUT' : 'POST';
    const url = dataEdit ? `${API_TANAMAN}?id=${dataEdit.id}` : API_TANAMAN;

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataForm),
    })
      .then((res) => res.json())
      .then(() => {
        setTampilForm(false);
        setDataEdit(null);
        ambilTanaman();
      });
  }

  function handleSiram(id) {
    fetch(`${API_TANAMAN}?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aksi: 'siram' }),
    })
      .then((res) => res.json())
      .then(() => {
        ambilTanaman();
        ambilRiwayat();
      });
  }

  function handleEdit(tanaman) {
    setDataEdit(tanaman);
    setTampilForm(true);
  }

  function handleHapus(tanaman) {
    if (!window.confirm(`Hapus tanaman "${tanaman.nama}"?`)) return;

    fetch(`${API_TANAMAN}?id=${tanaman.id}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then(() => {
        ambilTanaman();
        ambilRiwayat();
      });
  }

  function handleHapusRiwayat(id) {
    if (!window.confirm('Hapus catatan riwayat ini?')) return;

    fetch(`${API_RIWAYAT}?id=${id}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then(() => ambilRiwayat());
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
        {error && <div className="pesan-error">{error}</div>}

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
