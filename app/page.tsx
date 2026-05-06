export default function Home() {
  return (
    <main style={{ 
      maxWidth: "800px", 
      margin: "0 auto", 
      padding: "40px 20px",
      fontFamily: "Arial"
    }}>
      
      {/* PHẦN HEADER */}
      <header style={{ 
        borderBottom: "2px solid #0070f3", 
        paddingBottom: "20px",
        marginBottom: "40px"
      }}>
        <h1 style={{ color: "#0070f3" }}>SmartData Vietnam</h1>
        <p style={{ color: "#666" }}>Giải pháp dữ liệu thông minh</p>
      </header>

      {/* PHẦN GIỚI THIỆU */}
      <section style={{ marginBottom: "40px" }}>
        <h2>Về chúng tôi</h2>
        <p>
          SmartData Vietnam cung cấp các giải pháp phân tích dữ liệu 
          giúp doanh nghiệp đưa ra quyết định chính xác hơn.
        </p>
      </section>

      {/* PHẦN DỊCH VỤ */}
      <section style={{ marginBottom: "40px" }}>
        <h2>Dịch vụ của chúng tôi</h2>
        <ul>
          <li>📊 Phân tích dữ liệu kinh doanh</li>
          <li>🤖 Ứng dụng AI vào vận hành</li>
          <li>📈 Dashboard báo cáo realtime</li>
          <li>🔗 Tích hợp hệ thống dữ liệu</li>
        </ul>
      </section>

      {/* PHẦN LIÊN HỆ */}
      <footer style={{ 
        borderTop: "1px solid #eee", 
        paddingTop: "20px",
        color: "#666"
      }}>
        <p>📧 contact@smartdata.vn</p>
        <p>🌐 smartdata.vn</p>
      </footer>

    </main>
  );
}