const STATS = [
  { num: "1,200+", lab: "Classrooms" },
  { num: "48", lab: "Countries" },
  { num: "94%", lab: "Finish rate" },
  { num: "4.8/5", lab: "Educator rating" },
];

export function StatsBand() {
  return (
    <div className="stats-band" id="stats">
      <div className="container stats-grid">
        {STATS.map((s) => (
          <div className="stat" key={s.lab}>
            <div className="num">{s.num}</div>
            <div className="lab">{s.lab}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <span className="eyebrow">Get started</span>
        <h2>Your first build ships in 3 days.</h2>
        <p>Pick a kit, or grab a classroom set of 12 with an educator discount.</p>
        <div className="cta-actions">
          <a href="#kits" className="btn btn-primary">
            Shop kits →
          </a>
          <a href="#how" className="btn">
            Talk to a teacher rep
          </a>
        </div>
      </div>
    </section>
  );
}
