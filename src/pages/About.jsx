export default function About() {
  return (
    <div style={{ paddingTop: "60px", paddingBottom: "80px" }}>
      <div className="container">
        <span className="eyebrow">Who We Are</span>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "20px 0", fontFamily: "var(--font-display)" }}>
          About YuboKits
        </h1>
        
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "48px", marginBottom: "60px" }}>
          <div>
            <p style={{ fontSize: "18px", lineHeight: "1.8", color: "var(--text)", marginBottom: "24px" }}>
              YuboKits is a Tunisian startup that focuses on educational STEM learning through robotics kits for kids of all ages. We empower hands-on learning and simplify real-life machines through creative design, interchangeable parts, and programmable technologies.
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.7", color: "var(--text-dim)", marginBottom: "24px" }}>
              Our mission is to provide accessible, high-quality, and ready-to-assemble robotic kits with guides and online open source modules that enable kids, students, educators, and enthusiasts to build and program their own robots, gaining a deeper understanding of our rapidly evolving world.
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.7", color: "var(--text-dim)" }}>
              We envision raising the future generations of innovators and engineers, accompanying bright minds, and becoming the standard for educational innovations and solutions in Tunisia.
            </p>
          </div>
          <div style={{ padding: "30px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "4px" }}>
            <h3 style={{ fontSize: "18px", color: "var(--cyan)", marginBottom: "16px" }}>Our Values</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "16px", padding: 0, listStyleType: "none", fontSize: "14px" }}>
              <li>
                <strong>Accessibility:</strong> High-quality kits made affordable for classrooms and individuals.
              </li>
              <li>
                <strong>Open Source:</strong> Transparent schematics and software designs for continuous growth.
              </li>
              <li>
                <strong>Innovation:</strong> Interchangeable parts driving unlimited creative solutions.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
