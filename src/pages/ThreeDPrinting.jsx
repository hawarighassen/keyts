import { Link } from "react-router-dom";

export default function ThreeDPrinting() {
  return (
    <div style={{ paddingTop: "60px", paddingBottom: "80px" }}>
      <div className="container">
        <span className="eyebrow">Services</span>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "20px 0", fontFamily: "var(--font-display)" }}>
          3D Printing & Design
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", marginBottom: "40px", color: "var(--text-dim)" }}>
          We provide custom 3D printing and CAD design services to help bring your robotic frames, prototypes, and spare parts to life.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
          <div>
            <h3 style={{ fontSize: "24px", color: "var(--cyan)", marginBottom: "16px", fontFamily: "var(--font-display)" }}>Precision Manufacturing</h3>
            <p style={{ marginBottom: "20px", lineHeight: "1.7" }}>
              Our 3D printers handle multiple materials including PLA, PETG, and ABS, offering high durability and structural integrity for functional mechanical components.
            </p>
            <ul style={{ listStyleType: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px", fontFamily: "var(--font-mono)", fontSize: "13px" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--cyan)" }}>✔</span> High precision layers (0.1mm - 0.2mm)
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--cyan)" }}>✔</span> Rapid prototyping turnaround
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--cyan)" }}>✔</span> Eco-friendly biodegradable PLA options
              </li>
            </ul>
          </div>
          <div style={{ padding: "40px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "4px" }}>
            <h4 style={{ fontFamily: "var(--font-mono)", color: "var(--amber)", marginBottom: "12px" }}>SUBMIT A DESIGN</h4>
            <p style={{ fontSize: "14px", marginBottom: "20px", color: "var(--text-dim)" }}>
              Have an STL, OBJ, or STEP file ready? Send it to our team to get an instant quote and printing schedule.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ display: "inline-flex" }}>
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
