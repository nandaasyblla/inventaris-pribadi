function RecentItems({ items }) {
  return (
    <section className="recent-section">
      <div className="section-heading">
        <div>
          <h2>Barang Terbaru</h2>
          <p>Daftar barang yang terakhir dicatat.</p>
        </div>

        <span className="latest-label">Terbaru</span>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>Belum ada barang</h3>
          <p>
            Data barang yang ditambahkan nantinya
            akan ditampilkan di sini.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nama Barang</th>
                <th>Kategori</th>
                <th>Jumlah</th>
                <th>Kondisi</th>
                <th>Lokasi</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.nama}</strong>
                  </td>
                  <td>{item.kategori}</td>
                  <td>{item.jumlah}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        item.kondisi === "Baik"
                          ? "status-good"
                          : item.kondisi === "Rusak"
                          ? "status-broken"
                          : "status-repair"
                      }`}
                    >
                      {item.kondisi}
                    </span>
                  </td>
                  <td>{item.lokasi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentItems;