import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "24px", marginBottom: "32px" }}>
          <div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: "600", color: "var(--cyan)" }}>YUBOKITS</span>
            <p style={{ marginTop: "10px", fontSize: "14px", maxWidth: "300px" }}>
              Empowering future engineers with realistic robotics.
            </p>
          </div>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "13px" }}>
            <Link to="/">Home</Link>
            <Link to="/robotics-platform">Platform</Link>
            <Link to="/workshops">Workshops</Link>
            <Link to="/3d-printing">3D Printing</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-inner" style={{ borderTop: "1px solid var(--line)", paddingTop: "24px" }}>
          <span>© {new Date().getFullYear()} YUBOKITS</span>
          <span>REV. B · MADE FOR BUILDERS</span>
        </div>
      </div>
    </footer>
  );
}
