export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! Thank you for contacting YuboKits.");
  };

  return (
    <div style={{ paddingTop: "60px", paddingBottom: "80px" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "20px 0", fontFamily: "var(--font-display)" }}>
            Contact Us
          </h1>
          <p style={{ fontSize: "16px", color: "var(--text-dim)", marginBottom: "32px", lineHeight: "1.7" }}>
            Have a question about our kits, curriculum, custom workshops, or 3D printing services? Drop us a message, and our team will get back to you shortly.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", fontFamily: "var(--font-mono)", fontSize: "13px" }}>
            <div>
              <div style={{ color: "var(--cyan)", fontWeight: "600" }}>LOCATION</div>
              <div style={{ color: "var(--text-dim)", marginTop: "4px" }}>Tunis, Tunisia</div>
            </div>
            <div>
              <div style={{ color: "var(--cyan)", fontWeight: "600" }}>EMAIL</div>
              <div style={{ color: "var(--text-dim)", marginTop: "4px" }}>contact@yubokits.com</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ background: "var(--surface)", border: "1px solid var(--line)", padding: "40px", borderRadius: "4px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--text-faint)", marginBottom: "8px" }}>NAME</label>
            <input type="text" required style={{ width: "100%", padding: "12px", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "3px", color: "var(--text)" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--text-faint)", marginBottom: "8px" }}>EMAIL</label>
            <input type="email" required style={{ width: "100%", padding: "12px", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "3px", color: "var(--text)" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontFamily: "var(--font-mono)", color: "var(--text-faint)", marginBottom: "8px" }}>MESSAGE</label>
            <textarea required rows="4" style={{ width: "100%", padding: "12px", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "3px", color: "var(--text)", resize: "none" }}></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
