function Navbar({ tabAktif, onGantiTab, jumlahPerluSiram }) {
  return (
    <header className="navbar">
      <div className="navbar-isi">
        <div className="logo">
          <h1>PlantCare</h1>
          <span>Catatan Tanaman Hias</span>
        </div>

        <nav className="menu">
          <button
            type="button"
            className={tabAktif === 'koleksi' ? 'menu-btn aktif' : 'menu-btn'}
            onClick={() => onGantiTab('koleksi')}
          >
            Koleksi Tanaman
          </button>
          <button
            type="button"
            className={tabAktif === 'jadwal' ? 'menu-btn aktif' : 'menu-btn'}
            onClick={() => onGantiTab('jadwal')}
          >
            Jadwal Siram ({jumlahPerluSiram})
          </button>
          <button
            type="button"
            className={tabAktif === 'riwayat' ? 'menu-btn aktif' : 'menu-btn'}
            onClick={() => onGantiTab('riwayat')}
          >
            Riwayat Siram
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
