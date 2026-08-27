const KITS = [
  {
    index: "01",
    name: "ARM-3",
    desc: "A 3-axis robotic arm that sorts objects by color using a camera module.",
    hours: "10h",
    level: "Intermediate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 20h4M9 20V13l6-4M15 9V4h4v5h-4z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="13" r="1.6" />
      </svg>
    ),
  },
  {
    index: "02",
    name: "ROVER-1",
    desc: "A line-following rover with ultrasonic obstacle avoidance, coded in block-based logic.",
    hours: "6h",
    level: "Beginner",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="9" width="18" height="8" rx="1.5" />
        <circle cx="7" cy="19" r="2" />
        <circle cx="17" cy="19" r="2" />
        <path d="M8 9V6h8v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "03",
    name: "WING-2",
    desc: "A gesture-controlled quadcopter frame that teaches PID tuning hands-on.",
    hours: "14h",
    level: "Advanced",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2" />
        <path d="M4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6" strokeLinecap="round" />
        <circle cx="4" cy="4" r="2" />
        <circle cx="20" cy="4" r="2" />
        <circle cx="4" cy="20" r="2" />
        <circle cx="20" cy="20" r="2" />
      </svg>
    ),
  },
];

export default function Kits() {
  return (
    <section className="section" id="kits">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">The kits</span>
          <h2>Three builds. One shared toolkit.</h2>
          <p>
            Every kit uses the same controller board and part library, so
            skills — and leftover screws — carry over from one build to the
            next.
          </p>
        </div>

        <div className="kits-grid">
          {KITS.map((kit) => (
            <article className="kit-card" key={kit.index}>
              <span className="kit-index">FIG.{kit.index}</span>
              <div className="kit-glyph">{kit.icon}</div>
              <h3>{kit.name}</h3>
              <p>{kit.desc}</p>
              <div className="kit-specs">
                <span>{kit.hours} build</span>
                <span className="amber">{kit.level}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
