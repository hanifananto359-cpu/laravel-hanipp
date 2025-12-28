import "../../styles/dashboard-admin.css";


export default function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <img src="/tv.jpg" alt="TV Service" />
          <span>TV Service</span>
        </div>

        <ul className="sidebar-menu">
          <li className="active">Dashboard</li>
          <li onClick={() => navigate("/Data")}>Data Service</li>
          <li>Pelanggan</li>
          <li>Laporan</li>
          <li className="logout">Logout</li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Selamat datang di Sistem Service Televisi</p>
        </header>

        {/* CARDS */}
        <section className="dashboard-cards">
          <div className="dash-card">
            <h3>Total Service</h3>
            <span>120</span>
          </div>

          <div className="dash-card">
            <h3>Dalam Proses</h3>
            <span>35</span>
          </div>

          <div className="dash-card">
            <h3>Selesai</h3>
            <span>85</span>
          </div>
        </section>

      </main>
    </div>
  );
}
