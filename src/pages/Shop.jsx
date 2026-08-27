export default function Shop() {
  const products = [
    {
      name: "Starter Kit",
      price: "120 DT",
      desc: "Perfect introduction for beginners to build and program their very first autonomous robot.",
      image: "🛠️"
    },
    {
      name: "Robotic Arm Kit",
      price: "250 DT",
      desc: "Intermediate kit features a 3-axis mechanical arm with micro servo motors.",
      image: "🦾"
    },
    {
      name: "Smart Rover IoT",
      price: "320 DT",
      desc: "Advanced mobile robotics kit featuring obstacle detection sensors and wireless control modules.",
      image: "🤖"
    }
  ];

  return (
    <div style={{ paddingTop: "60px", paddingBottom: "80px" }}>
      <div className="container">
        <span className="eyebrow">Store</span>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "20px 0", fontFamily: "var(--font-display)" }}>
          Shop Kits
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", marginBottom: "40px", color: "var(--text-dim)" }}>
          Order your ready-to-assemble educational kits with guides, schematics, and lifetime online modules.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}>
          {products.map((p, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--line)", padding: "30px", borderRadius: "4px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: "48px", marginBottom: "20px" }}>{p.image}</div>
                <h3 style={{ fontSize: "22px", fontFamily: "var(--font-display)", marginBottom: "8px" }}>{p.name}</h3>
                <p style={{ fontSize: "14px", color: "var(--text-dim)", marginBottom: "20px", lineHeight: "1.6" }}>{p.desc}</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed var(--line-strong)", paddingTop: "20px" }}>
                <span style={{ fontSize: "20px", fontFamily: "var(--font-mono)", fontWeight: "600", color: "var(--amber)" }}>{p.price}</span>
                <button className="btn btn-primary" onClick={() => alert(`${p.name} added to cart!`)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
