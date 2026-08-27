import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero hero-split" id="top" aria-labelledby="hero-heading">
      <div className="container hero-split-shell">
        <div className="hero-split-visual" role="img" aria-label="Robotic arm in a blue-lit workshop">
          <span className="hero-visual-brand">YuboKits</span>
          <span className="hero-visual-chip">Learn · Build · Repeat</span>
          <div className="hero-visual-glow" aria-hidden="true" />
        </div>

        <div className="hero-split-content">
          <span className="hero-split-eyebrow">Hands-on STEM learning</span>
          <h1 id="hero-heading">Make the ideas in your head move.</h1>
          <p>
            Build real robots step by step. YuboKits gives curious makers the tools,
            projects and confidence to explore robotics.
          </p>
          <div className="hero-split-actions">
            <Link to="/robotics-platform" className="hero-split-cta">
              Explore the platform <span aria-hidden="true">→</span>
            </Link>
            <Link to="/shop" className="hero-split-link">View kits</Link>
          </div>
          <div className="hero-split-proof" aria-label="YuboKits highlights">
            <span><b>14</b> projects</span>
            <span><b>All</b> levels</span>
            <span><b>Open</b> source</span>
          </div>
        </div>
      </div>
    </section>
  );
}
