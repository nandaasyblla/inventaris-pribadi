import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import RecentItems from "./components/RecentItems";
import "./App.css";

// Data contoh untuk Dashboard PR 1
const barang = [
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
  const totalJenis = barang.length;

  const totalJumlah = barang.reduce(
    (total, item) => total + item.jumlah,
    0
  );

  const totalBaik = barang.filter(
    (item) => item.kondisi === "Baik"
  ).length;

  const totalPerbaikan = barang.filter(
    (item) => item.kondisi === "Perlu Perbaikan"
  ).length;

  const barangTerbaru = [...barang]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, 5);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content" id="dashboard">
        <Header />

        <section className="welcome-section">
          <div>
            <h2>Ringkasan Inventaris</h2>
            <p>Pantau seluruh barang pribadi Anda dalam satu tempat.</p>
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

        <footer className="app-footer">
          © 2026 InvenTrack. Personal Inventory Management.
        </footer>
      </main>
    </div>
  );
}

export default App;