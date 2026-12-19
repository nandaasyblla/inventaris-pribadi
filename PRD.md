# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Aplikasi Inventaris Pribadi

## 1. Deskripsi Proyek

Inventaris Pribadi merupakan aplikasi berbasis web
yang digunakan untuk mencatat, mengelola, dan
memantau barang milik pengguna.

## 2. Tujuan

- Memudahkan pencatatan barang pribadi.
- Mengetahui jumlah barang yang dimiliki.
- Mengelompokkan barang berdasarkan kategori.
- Memantau kondisi dan ketersediaan barang.

## 3. Target Pengguna

Individu atau mahasiswa yang ingin mengelola
inventaris barang pribadinya secara digital.

## 4. Teknologi

- React.js
- Vite
- JavaScript
- CSS
- localStorage
- GitHub
- Vercel

## 5. Skema Data Barang

Setiap barang memiliki struktur:

{
"id": "string",
"nama": "string",
"kategori": "string",
"jumlah": 0,
"kondisi": "Baik",
"lokasi": "string",
"tanggal": "string"
}

Ketentuan:

- id bersifat unik.
- nama wajib diisi.
- kategori wajib dipilih.
- jumlah berupa bilangan bulat minimal 1.
- kondisi terdiri dari Baik, Rusak, dan Perlu Perbaikan.
- lokasi berisi tempat penyimpanan barang.
- tanggal berisi tanggal pencatatan barang.

## 6. Spesifikasi Fitur

### Iterasi 1 - Dashboard

- Menampilkan nama aplikasi.
- Menampilkan ringkasan total jenis barang.
- Menampilkan total seluruh jumlah barang.
- Menampilkan jumlah barang kondisi baik.
- Menampilkan daftar barang terbaru.
- Menggunakan desain responsif.

### Iterasi 2 - CRUD Barang

- Menambahkan barang baru.
- Menampilkan daftar barang.
- Mengedit data barang.
- Menghapus data barang.
- Menyimpan data menggunakan localStorage.
- Menampilkan pesan ketika belum ada data.

### Iterasi 3 - Pencarian dan Filter

- Menyediakan Search Bar.
- Pencarian berdasarkan nama barang.
- Mendukung pencarian tanpa membedakan huruf besar dan kecil.
- Filter berdasarkan kategori.
- Filter berdasarkan kondisi barang.
- Menampilkan pesan jika data tidak ditemukan.
- Pencarian dan filter dapat digunakan bersamaan.

## 7. Kriteria Penerimaan

1. Dashboard dapat dibuka tanpa error.
2. Data barang dapat ditambahkan.
3. Data barang dapat diedit dan dihapus.
4. Data tetap tersimpan setelah halaman di-refresh.
5. Pencarian barang berjalan dengan benar.
6. Filter kategori dan kondisi berfungsi.
7. Tampilan responsif pada desktop dan mobile.
8. npm run build berhasil tanpa error.

## 8. Batasan Sistem

- Aplikasi digunakan secara individu.
- Data disimpan pada localStorage browser.
- Belum menggunakan database online.
- Tidak memerlukan autentikasi pengguna.

## Fitur Pencarian Barang

1. Pengguna dapat mencari barang berdasarkan nama.
2. Pencarian dilakukan secara langsung melalui input Search Bar.
3. Pencarian tidak membedakan huruf besar dan kecil.
4. Jika barang tidak ditemukan, tampilkan pesan
   "Barang tidak ditemukan".
5. Pencarian tidak mengubah atau menghapus data inventaris.
