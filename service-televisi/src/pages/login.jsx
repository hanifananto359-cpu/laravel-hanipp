import "../styles/auth-modern.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

 const submit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://127.0.0.1:8000/api/auth/login", {
      email: e.target.email.value,
      password: e.target.password.value,
    });

    // simpan token + user + role
    localStorage.setItem("token", res.data.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.data.user));
    localStorage.setItem("role", res.data.data.user.role);

    alert("Login berhasil");

    // redirect sesuai role
    if (res.data.data.user.role === "admin") {
      navigate("/admin/AdminDashboard");
    } else {
      navigate("/user/UserDashboard");
    }

  } catch (err) {
    alert("Email atau password salah");
    console.log(err.response?.data);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-left">
        <div className="auth-logo">
  <img src="/tv.jpg" alt="TV Service Logo" />
  <span>TV Service</span>
</div>

          <h2>WELCOME BACK!</h2>
          <p>Masuk untuk mengakses layanan Service Televisi</p>
        </div>

        <div className="auth-right">
          <h2>SIGN IN</h2>

          <form className="auth-form" onSubmit={submit}>
            <div className="input-group">
              <i className="fa fa-envelope"></i>
              <input name="email" placeholder="Email" required />
            </div>

            <div className="input-group">
              <i className="fa fa-lock"></i>
              <input type="password" name="password" placeholder="Password" required />
            </div>

            <button type="submit">Login</button>
            <a href="/register">Belum punya akun? Register</a>
          </form>
        </div>
      </div>
    </div>
  );
}

