import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-section">
          <h3>🌍 Community Platform</h3>
          <p>
            Supporting sustainable development through food sharing,
            education, health awareness, and community governance.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Dashboard</li>
            <li>Food Management</li>
            <li>Education</li>
            <li>Health</li>
            <li>Governance</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@community.org</p>
          <p>Phone: +91 00000 00000</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Community Platform | Built for Sustainable Development Goals
      </div>

    </footer>
  );
}
