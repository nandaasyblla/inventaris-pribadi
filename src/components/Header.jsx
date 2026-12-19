function Header() {
  const today = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="top-header">
      <div>
        <p className="header-date">{today}</p>
        <h1>Dashboard</h1>
        <p className="header-subtitle">
          Selamat datang! Berikut ringkasan inventaris barang Anda.
        </p>
      </div>

      <div className="header-profile">
        <div className="notification-icon">♧</div>
        <div className="header-avatar">U</div>
        <div className="profile-name">
          <strong>Pengguna</strong>
          <span>Administrator</span>
        </div>
      </div>
    </header>
  );
}

export default Header;