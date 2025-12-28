import axios from "axios";
import "../styles/auth-modern.css";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaTv } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/auth/register", {
        name: e.target.name.value,
        email: e.target.email.value,
        password: e.target.password.value,
        password_confirmation: e.target.password.value,
      });

      alert("Register berhasil");
      navigate("/");
    } catch (err) {
      alert("Register gagal");
      console.error(err.response?.data || err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* ===== LEFT ===== */}
        <div className="auth-left">
          <div className="auth-logo">
            <img src="/tv.jpg" alt="TV Service Logo" />
            <span>Service TV</span>
          </div>

          <h2>WELCOME!</h2>
          <p>
            Daftarkan akun untuk mengakses layanan Service Televisi
          </p>
        </div>

        {/* ===== RIGHT ===== */}
        <div className="auth-right">
          <h3>REGISTER</h3>

          <form onSubmit={submit}>
            <div className="input-group">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Nama Lengkap"
                required
              />
            </div>

            <div className="input-group">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
              />
            </div>

            <div className="input-group">
              <FaLock />
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
              />
            </div>

            <button className="btn-primary" type="submit">
              Daftar
            </button>
          </form>

          <p className="switch-auth">
            Sudah punya akun? <Link to="/">Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
