import { useEffect, useState } from "react";

function ItemForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    nama: "",
    kategori: "",
    jumlah: 1,
    kondisi: "Baik",
    lokasi: "",
    tanggal: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        nama: "",
        kategori: "",
        jumlah: 1,
        kondisi: "Baik",
        lokasi: "",
        tanggal: new Date().toISOString().slice(0, 10),
      });
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "jumlah" ? Number(value) : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.nama.trim() ||
      !formData.kategori.trim() ||
      !formData.lokasi.trim() ||
      formData.jumlah < 1
    ) {
      alert("Mohon lengkapi seluruh data dengan benar.");
      return;
    }

    onSubmit(formData);

    setFormData({
      nama: "",
      kategori: "",
      jumlah: 1,
      kondisi: "Baik",
      lokasi: "",
      tanggal: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h3>{initialData ? "Ubah Data Barang" : "Tambah Barang Baru"}</h3>

      <div className="form-group">
        <label>Nama Barang</label>
        <input
          type="text"
          name="nama"
          value={formData.nama}
          onChange={handleChange}
          placeholder="Contoh: Laptop ASUS"
          required
        />
      </div>

      <div className="form-group">
        <label>Kategori</label>
        <input
          type="text"
          name="kategori"
          value={formData.kategori}
          onChange={handleChange}
          placeholder="Contoh: Elektronik"
          required
        />
      </div>

      <div className="form-group">
        <label>Jumlah</label>
        <input
          type="number"
          name="jumlah"
          min="1"
          value={formData.jumlah}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Kondisi</label>
        <select
          name="kondisi"
          value={formData.kondisi}
          onChange={handleChange}
        >
          <option value="Baik">Baik</option>
          <option value="Rusak">Rusak</option>
          <option value="Perlu Perbaikan">Perlu Perbaikan</option>
        </select>
      </div>

      <div className="form-group">
        <label>Lokasi Penyimpanan</label>
        <input
          type="text"
          name="lokasi"
          value={formData.lokasi}
          onChange={handleChange}
          placeholder="Contoh: Meja Belajar"
          required
        />
      </div>

      <div className="form-group">
        <label>Tanggal Pencatatan</label>
        <input
          type="date"
          name="tanggal"
          value={formData.tanggal}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {initialData ? "Simpan Perubahan" : "Tambah Barang"}
        </button>

        {initialData && (
          <button
            type="button"
            className="btn-cancel"
            onClick={onCancel}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ItemForm;