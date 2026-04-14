import './App.css';

function App() {
  return (
    <div className="homepage">
      {/* Phần Header - Chứa Logo và Menu điều hướng */}
      <header className="header">
        <div className="logo">
          <h1>PTIT Luxury Hotel</h1>
        </div>
        <nav>
          <ul>
            <li><a href="#">Trang chủ</a></li>
            <li><a href="#">Hạng phòng</a></li>
            <li><a href="#">Dịch vụ & Tiện ích</a></li>
            <li><a href="#">Khuyến mãi</a></li>
          </ul>
        </nav>
      </header>

      {/* Phần Nội dung chính - Banner và Form đặt phòng */}
      <main className="main-content">
        <section className="hero-section">
          <h2>Tận hưởng kỳ nghỉ hoàn hảo</h2>
          <p>Trải nghiệm không gian sang trọng và dịch vụ đẳng cấp ngay trung tâm thành phố.</p>
          
          {/* Form tìm kiếm phòng trống cơ bản */}
          <div className="booking-form">
            <div className="form-group">
              <label>Nhận phòng:</label>
              <input type="date" />
            </div>
            <div className="form-group">
              <label>Trả phòng:</label>
              <input type="date" />
            </div>
            <div className="form-group">
              <label>Khách:</label>
              <select>
                <option>1 Người lớn</option>
                <option>2 Người lớn</option>
                <option>Gia đình (2 NL, 2 TE)</option>
              </select>
            </div>
            <button className="btn-primary">Tìm Phòng Trống</button>
          </div>
        </section>
      </main>

      {/* Phần Chân trang (Footer) */}
      <footer className="footer">
        <p>&copy; 2026 Hệ thống Đặt phòng Khách sạn. Bản quyền thuộc về Nhóm của bạn.</p>
      </footer>
    </div>
  );
}

export default App;