import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import RecentItems from "./components/RecentItems";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

import "./App.css";

// Data awal inventaris
const dataAwal = [
  {
    id: "BRG001",
    nama: "Laptop ASUS",
    kategori: "Elektronik",
    jumlah: 1,
    kondisi: "Baik",
    lokasi: "Meja Belajar",
    tanggal: "2026-12-18",
  },
  {
    id: "BRG002",
    nama: "Buku Pemrograman",
    kategori: "Buku",
    jumlah: 5,
    kondisi: "Baik",
    lokasi: "Rak Buku",
    tanggal: "2026-12-17",
  },
  {
    id: "BRG003",
    nama: "Headset",
    kategori: "Elektronik",
    jumlah: 2,
    kondisi: "Perlu Perbaikan",
    lokasi: "Laci Meja",
    tanggal: "2026-12-16",
  },
  {
    id: "BRG004",
    nama: "Tas Kuliah",
    kategori: "Aksesoris",
    jumlah: 1,
    kondisi: "Rusak",
    lokasi: "Lemari",
    tanggal: "2026-12-15",
  },
];

function App() {
  // State data barang
  const [barang, setBarang] = useState(() => {
    try {
      const dataTersimpan = localStorage.getItem("inventaris");

      return dataTersimpan
        ? JSON.parse(dataTersimpan)
        : dataAwal;
    } catch {
      return dataAwal;
    }
  });

  // State halaman dan form
  const [halaman, setHalaman] = useState("dashboard");
  const [barangEdit, setBarangEdit] = useState(null);
  const [tampilkanForm, setTampilkanForm] = useState(false);

  // State pencarian
  const [searchQuery, setSearchQuery] = useState("");

  // Simpan data ke localStorage
  useEffect(() => {
    localStorage.setItem("inventaris", JSON.stringify(barang));
  }, [barang]);

  // Perhitungan ringkasan dashboard
  const totalJenis = barang.length;

  const totalJumlah = barang.reduce(
    (total, item) => total + Number(item.jumlah),
    0
  );

  const totalBaik = barang.filter(
    (item) => item.kondisi === "Baik"
  ).length;

  const totalPerbaikan = barang.filter(
    (item) => item.kondisi === "Perlu Perbaikan"
  ).length;

  // Data barang terbaru
  const barangTerbaru = [...barang]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, 5);

  // Filter pencarian berdasarkan nama barang
  const filteredBarang = barang.filter((item) =>
    item.nama.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // Fungsi tambah barang
  function tambahBarang(data) {
    const nomorTerbesar = barang.reduce((max, item) => {
      const nomor = Number(item.id.replace("BRG", "")) || 0;
      return Math.max(max, nomor);
    }, 0);

    const barangBaru = {
      ...data,
      id: `BRG${String(nomorTerbesar + 1).padStart(3, "0")}`,
    };

    setBarang((prev) => [...prev, barangBaru]);
    setTampilkanForm(false);
  }

  // Fungsi ubah barang
  function ubahBarang(data) {
    setBarang((prev) =>
      prev.map((item) =>
        item.id === barangEdit.id
          ? { ...data, id: barangEdit.id }
          : item
      )
    );

    setBarangEdit(null);
    setTampilkanForm(false);
  }

  // Fungsi hapus barang
  function hapusBarang(id) {
    const konfirmasi = window.confirm(
      "Apakah Anda yakin ingin menghapus barang ini?"
    );

    if (konfirmasi) {
      setBarang((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  // Membuka form edit
  function mulaiEdit(item) {
    setBarangEdit(item);
    setTampilkanForm(true);
  }

  // Membuka form tambah
  function bukaFormTambah() {
    setBarangEdit(null);
    setTampilkanForm(true);
  }

  // Membatalkan form
  function batalkanForm() {
    setBarangEdit(null);
    setTampilkanForm(false);
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        {/* Navigasi halaman */}
        <nav className="page-navigation">
          <button
            className={
              halaman === "dashboard" ? "nav-active" : ""
            }
            onClick={() => {
              setHalaman("dashboard");
              batalkanForm();
            }}
          >
            Dashboard
          </button>

          <button
            className={
              halaman === "barang" ? "nav-active" : ""
            }
            onClick={() => {
              setHalaman("barang");
              batalkanForm();
            }}
          >
            Data Barang
          </button>
        </nav>

        {/* Halaman Dashboard */}
        {halaman === "dashboard" ? (
          <>
            <section className="welcome-section">
              <div>
                <h2>Ringkasan Inventaris</h2>
                <p>
                  Pantau seluruh barang pribadi Anda dalam satu tempat.
                </p>
              </div>
            </section>

            <section className="summary-grid">
              <SummaryCard
                title="Total Jenis Barang"
                value={totalJenis}
                description="Jenis barang tercatat"
                icon="📦"
                color="blue"
              />

              <SummaryCard
                title="Total Jumlah Barang"
                value={totalJumlah}
                description="Seluruh unit barang"
                icon="🗃️"
                color="purple"
              />

              <SummaryCard
                title="Kondisi Baik"
                value={totalBaik}
                description="Jenis barang dalam kondisi baik"
                icon="✓"
                color="green"
              />

              <SummaryCard
                title="Perlu Perbaikan"
                value={totalPerbaikan}
                description="Barang yang perlu diperbaiki"
                icon="🔧"
                color="orange"
              />
            </section>

            <RecentItems items={barangTerbaru} />
          </>
        ) : (
          /* Halaman Data Barang */
          <section className="inventory-section">
            <div className="inventory-heading">
              <div>
                <h2>Data Inventaris Barang</h2>
                <p>
                  Kelola seluruh barang pribadi Anda.
                </p>
              </div>

              {!tampilkanForm && (
                <button
                  className="btn-add"
                  onClick={bukaFormTambah}
                >
                  + Tambah Barang
                </button>
              )}
            </div>

            {/* Form tambah dan edit */}
            {tampilkanForm ? (
              <ItemForm
                initialData={barangEdit}
                onSubmit={
                  barangEdit ? ubahBarang : tambahBarang
                }
                onCancel={batalkanForm}
              />
            ) : (
              <>
                {/* Search Bar */}
                <div className="search-container">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Cari nama barang..."
                    value={searchQuery}
                    onChange={(e) =>
                      setSearchQuery(e.target.value)
                    }
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => setSearchQuery("")}
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Daftar barang */}
                <ItemList
                  items={filteredBarang}
                  onEdit={mulaiEdit}
                  onDelete={hapusBarang}
                />
              </>
            )}
          </section>
        )}

        <footer className="app-footer">
          © 2026 InvenTrack. Personal Inventory Management.
        </footer>
      </main>
    </div>
  );
}

export default App;