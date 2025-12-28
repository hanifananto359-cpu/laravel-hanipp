import "../../styles/service-user.css";


export default function UserService() {
  return (
    <div className="service-page">

      <h1 className="page-title">Ajukan Service TV</h1>
      <p className="page-desc">
        Silakan isi form berikut untuk mengajukan service televisi Anda
      </p>

      <div className="service-card">
        <form className="service-form">

          <div className="form-group">
            <label>Merek TV</label>
            <input type="text" placeholder="Contoh: Samsung" />
          </div>

          <div className="form-group">
            <label>Ukuran TV</label>
            <input type="text" placeholder="Contoh: 32 inch" />
          </div>

          <div className="form-group">
            <label>Kerusakan</label>
            <textarea placeholder="Jelaskan kerusakan TV"></textarea>
          </div>

          <div className="form-group">
            <label>Alamat</label>
            <textarea placeholder="Alamat lengkap"></textarea>
          </div>

          <button type="submit">Ajukan Service</button>

        </form>
      </div>

    </div>
  );
}
