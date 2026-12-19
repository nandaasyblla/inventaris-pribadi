function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">📦</div>
        <div>
          <h2>InvenTrack</h2>
          <span>Personal Inventory</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MENU UTAMA</p>

        <a href="#dashboard" className="menu-item active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#barang" className="menu-item">
          <span>▣</span>
          Data Barang
        </a>

        <p className="menu-label">PREFERENSI</p>

        <a href="#pengaturan" className="menu-item">
          <span>⚙</span>
          Pengaturan
        </a>
      </div>

      <div className="sidebar-footer">
        <div className="profile-avatar">U</div>
        <div>
          <strong>Pengguna</strong>
          <span>Personal Account</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;