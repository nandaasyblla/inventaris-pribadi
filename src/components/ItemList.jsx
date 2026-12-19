function ItemList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <span>📦</span>
        <h3>Belum Ada Barang</h3>
        <p>Silakan tambahkan barang inventaris pertama Anda.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="item-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Barang</th>
            <th>Kategori</th>
            <th>Jumlah</th>
            <th>Kondisi</th>
            <th>Lokasi</th>
            <th>Tanggal</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nama}</td>
              <td>{item.kategori}</td>
              <td>{item.jumlah}</td>
              <td>
                <span
                  className={`condition-badge ${item.kondisi
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {item.kondisi}
                </span>
              </td>
              <td>{item.lokasi}</td>
              <td>{item.tanggal}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => onDelete(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ItemList;