import "../../styles/dashboard-user.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../../assets/tv.jpg";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [slide, setSlide] = useState(0);

  const slides = [
    "/tcl.jpg",
    "/sony.jpg",
    "/toshiba.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const slider = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => {
      clearInterval(timer);
      clearInterval(slider);
    };
  }, []);

  return (
    <div className="user-dashboard">

      {/* SIDEBAR */}
      <aside className="user-sidebar">
        <div className="user-logo">
          <img src={logo} alt="TV Service" />
          <span>TV Service</span>
        </div>

        <ul className="user-menu">
          <li className="active">Dashboard</li>
          <li onClick={() => navigate("/user/UserService")}>Ajukan Service</li>
          <li onClick={() => navigate("/user/riwayat")}>Riwayat Service</li>
          <li className="logout" onClick={() => navigate("/")}>Logout</li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="user-main">

        {/* BANNER */}
        <section className="user-banner">
  {slides.map((img, index) => (
    <img
      key={index}
      src={img}
      className={`banner-img ${index === slide ? "active" : ""}`}
      alt="Banner"
    />
  ))}

  <div className="banner-overlay">
    <h1>Selamat Datang 👋</h1>
    <p>Service Televisi Cepat & Terpercaya</p>
    <span>
      {time.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })} • {time.toLocaleTimeString()}
    </span>
  </div>
</section>


        {/* CARDS */}
        <section className="user-cards">
          <div className="user-card">
            <h3>Service Aktif</h3>
            <span>2</span>
          </div>

          <div className="user-card">
            <h3>Dalam Proses</h3>
            <span>1</span>
          </div>

          <div className="user-card">
            <h3>Selesai</h3>
            <span>5</span>
          </div>
        </section>

      </main>
    </div>
  );
}
