import { Link } from "react-router-dom";

/* ── SVG Blueprint / Hero Background ── */
function AboutHeroArt() {
  return (
    <svg className="about-hero-bg" viewBox="0 0 1600 600" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="aboutGlow" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#0a84ff" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#0a84ff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#0a84ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="traceGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0a84ff" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#0a84ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0a84ff" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect width="1600" height="600" fill="#040d18" />
      <circle cx="800" cy="280" r="500" fill="url(#aboutGlow)" />

      {/* Grid Lines */}
      {[75, 150, 225, 300, 375, 450, 525].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="rgba(10, 132, 255, 0.07)" strokeWidth="1" />
      ))}
      {[160, 320, 480, 640, 800, 960, 1120, 1280, 1440].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="600" stroke="rgba(10, 132, 255, 0.05)" strokeWidth="1" />
      ))}

      {/* Circuit Traces */}
      <path
        d="M 100 300 L 400 300 L 480 200 L 720 200 L 800 280 L 1120 280 L 1200 180 L 1500 180"
        fill="none"
        stroke="url(#traceGrad)"
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      <path
        d="M 200 450 L 500 450 L 580 380 L 900 380 L 980 460 L 1400 460"
        fill="none"
        stroke="rgba(10, 132, 255, 0.2)"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* Central Tech Orbits */}
      <circle cx="800" cy="280" r="220" fill="none" stroke="rgba(10, 132, 255, 0.15)" strokeWidth="1" strokeDasharray="5 5" />
      <circle cx="800" cy="280" r="320" fill="none" stroke="rgba(10, 132, 255, 0.08)" strokeWidth="1" />

      {/* Nodes */}
      {[[480, 200], [720, 200], [800, 280], [1120, 280], [1200, 180], [580, 380], [980, 460]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="4" fill="#0a84ff" />
          <circle cx={cx} cy={cy} r="10" fill="none" stroke="#0a84ff" strokeWidth="1" opacity="0.4" />
        </g>
      ))}

      {/* Corner Bracket Schematics */}
      <g stroke="#0a84ff" strokeWidth="2" fill="none" opacity="0.4">
        <path d="M 40 40 L 40 20 L 60 20" />
        <path d="M 1560 40 L 1560 20 L 1540 20" />
        <path d="M 40 560 L 40 580 L 60 580" />
        <path d="M 1560 560 L 1560 580 L 1540 580" />
      </g>
    </svg>
  );
}

/* ── Milestone / Story Data ── */
const STORY_MILESTONES = [
  {
    date: "June 2023",
    subDate: "Milestone 01",
    tag: "Laureate",
    title: "Student For Change Laureate",
    desc: "Incubation program founded by the US embassy where we went into intensive 7 months workshops reveling the world of entrepreneurship and innovation .",
    alignment: "left",
    isFuture: false,
  },
  {
    date: "November 2023",
    subDate: "Milestone 02",
    tag: "Incubation",
    title: "GFI university incubation",
    desc: "Incubation with GFI university Polytechnique private engineering school developing our solutions and connecting with educator,innovators and robotic students.",
    alignment: "right",
    isFuture: false,
  },
  {
    date: "Present",
    subDate: "Active Cycle",
    tag: "What's up",
    title: "Continuous Innovation",
    desc: "Currently innovating more solutions and undergoing critical development process.",
    alignment: "left",
    isFuture: false,
  },
  {
    date: "Future",
    subDate: "Next Horizon",
    tag: "Our next",
    title: "Local Manufacturing & Expansion",
    desc: "Aiming to import our needed components and machines for local manufacturing.",
    alignment: "right",
    isFuture: true,
  },
];

/* ── The YuboKits Method Data ── */
const METHOD_STEPS = [
  {
    step: "1",
    tag: "STEP 01",
    title: "Build",
    desc: "Students start by constructing physical robots. This builds spatial reasoning, fine motor skills, and an understanding of mechanical engineering principles.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 28, height: 28 }}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    step: "2",
    tag: "STEP 02",
    title: "Code",
    desc: "Next, they bring their creations to life using our intuitive block-based or Python coding environments, learning logic and computational thinking.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 28, height: 28 }}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "3",
    tag: "STEP 03",
    title: "Create",
    desc: "Finally, we challenge students to apply what they've learned to solve new problems, fostering creativity and engineering design confidence.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 28, height: 28 }}>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
];

/* ── Values Data ── */
const VALUES = [
  {
    id: "v1",
    title: "Hands-On Learning",
    desc: "We believe true understanding comes from building, breaking, and fixing. Learning is an active, tactile process.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9 9h6v6H9z" />
        <path d="M3 9h3M3 15h3M21 9h-3M21 15h-3M9 3v3M15 3v3M9 21v-3M15 21v-3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "v2",
    title: "Accessibility & Inclusion",
    desc: "Technology should be for everyone. We design our kits and curriculum to be approachable for all skill levels and backgrounds.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "v3",
    title: "Innovation & Creativity",
    desc: "We don't just follow instructions; we encourage students to remix, mod, and invent their own solutions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
      </svg>
    ),
  },
  {
    id: "v4",
    title: "Community First",
    desc: "Education happens best in community. We foster collaboration between students, educators, and makers.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

/* ── Impact Metrics ── */
const IMPACT_METRICS = [
  { num: "2000+", label: "Students Reached" },
  { num: "10+", label: "Workshops Conducted" },
  { num: "3", label: "Schools Partnered" },
  { num: "1", label: "Countries (Tunisia 🇹🇳)" },
];

/* ── Team Members ── */
const TEAM_MEMBERS = [
  {
    name: "Ayoub Saoud",
    role: "Founder & CEO",
    bio: "Electromechanical engineer.",
    funFact: "The first Startup CEO incubated in Polytechnique Sousse",
    initials: "AS",
  },
  {
    name: "Iyed Amara",
    role: "CTO",
    bio: "Electromechanical engineer.",
    funFact: "Always Sleepy.",
    initials: "IA",
  },
  {
    name: "Amine Kheder",
    role: "IT",
    bio: "Software Engineering student.",
    funFact: "The first intern in YuboKits back then.",
    initials: "AK",
  },
];

export default function About() {
  return (
    <div className="about-page-wrapper">
      {/* ════════════════════════════════════════════════
          1. HERO SECTION (Apple Aesthetic & Tech Graphic)
          ════════════════════════════════════════════════ */}
      <section className="about-hero-section" aria-labelledby="about-hero-title">
        <AboutHeroArt />
        <div className="about-hero-overlay" />

        <div className="container about-hero-content">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            About YuboKits
          </span>
          <h1 id="about-hero-title" className="about-hero-title">
            Empowering the Next Generation of Creators
          </h1>
          <p className="about-hero-desc">
            We&apos;re on a mission to make robotics education accessible, engaging, and transformative for everyone.
          </p>

          <div className="about-hero-badges" aria-label="Key Highlights">
            <div className="about-hero-badge">
              <span>✦</span> Designed &amp; Built in Tunisia
            </div>
            <div className="about-hero-badge">
              <span>✦</span> STEM &amp; Open Source
            </div>
            <div className="about-hero-badge">
              <span>✦</span> Hands-On Robotics
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: "72px" }}>
        {/* ════════════════════════════════════════════════
            2. OUR STORY (Interactive Timeline)
            ════════════════════════════════════════════════ */}
        <section className="section" id="our-story" aria-labelledby="our-story-title" style={{ borderTop: "none" }}>
          <div className="about-section-head">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Our Story
            </span>
            <h2 id="our-story-title">From Inception to Impact</h2>
            <p>
              A journey of innovation, dedication, and transforming educational robotics into a nationwide movement.
            </p>
          </div>

          <div className="story-timeline-container">
            <div className="story-timeline-line" aria-hidden="true" />

            {STORY_MILESTONES.map((item, idx) => (
              <div
                key={idx}
                className={`story-timeline-item ${item.alignment} ${item.isFuture ? "future" : ""}`}
              >
                <div className="timeline-node" aria-hidden="true" />

                <div className="timeline-date-side">
                  {item.date}
                  <span>{item.subDate}</span>
                </div>

                <div className="timeline-content-side">
                  <article className="timeline-card">
                    <span className="timeline-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            3. THE YUBOKITS METHOD
            ════════════════════════════════════════════════ */}
        <section className="section" id="method" aria-labelledby="method-title">
          <div className="about-section-head">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              How We Teach
            </span>
            <h2 id="method-title">The YuboKits Method</h2>
            <p>
              A three-stage learning progression that transforms curious minds into confident problem solvers.
            </p>
          </div>

          <div className="yubokits-method-grid">
            {METHOD_STEPS.map((step) => (
              <article key={step.step} className="method-card">
                <div className="method-step-badge">
                  <span className="method-num">{step.tag}</span>
                  <div className="method-icon-wrap">{step.icon}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            4. OUR MISSION & VALUES
            ════════════════════════════════════════════════ */}
        <section className="section" id="values" aria-labelledby="values-title">
          <div className="about-section-head">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Our Foundation
            </span>
            <h2 id="values-title">Our Mission &amp; Values</h2>
          </div>

          <div className="values-lead-quote">
            <p>
              &ldquo;We exist to bridge the gap between imagination and engineering, empowering students to build the world they imagine.&rdquo;
            </p>
          </div>

          <div className="values-grid-2x2">
            {VALUES.map((val) => (
              <article key={val.id} className="value-card-modern">
                <div className="value-card-header">
                  <div className="value-icon-box">{val.icon}</div>
                  <h3>{val.title}</h3>
                </div>
                <p>{val.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* ════════════════════════════════════════════════
          5. OUR IMPACT (Full-Width Stats Band)
          ════════════════════════════════════════════════ */}
      <section className="section" id="impact" aria-labelledby="impact-title" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="about-section-head">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Our Impact
            </span>
            <h2 id="impact-title">Making a difference in classrooms around the world</h2>
            <p>
              Real metrics from real students, educators, and institutions engaged with YuboKits.
            </p>
          </div>
        </div>

        <div className="stats-band" style={{ marginTop: "24px", marginBottom: "72px" }}>
          <div className="container stats-grid">
            {IMPACT_METRICS.map((m) => (
              <div className="stat" key={m.label}>
                <div className="num">{m.num}</div>
                <div className="lab">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        {/* ════════════════════════════════════════════════
            6. THE MINDS BEHIND YUBOKITS (Team Section)
            ════════════════════════════════════════════════ */}
        <section className="section" id="team" aria-labelledby="team-title">
          <div className="about-section-head">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              The Team
            </span>
            <h2 id="team-title">The Minds Behind YuboKits</h2>
            <p>
              Engineers and innovators united by the shared goal of making hands-on STEM education accessible.
            </p>
          </div>

          <div className="team-cards-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="team-card-modern">
                <div className="team-avatar-container">
                  <div className="team-avatar-monogram" aria-hidden="true">
                    {member.initials}
                  </div>
                  <div className="team-name-role">
                    <h3>{member.name}</h3>
                    <div className="team-role-tag">{member.role}</div>
                  </div>
                </div>

                <p className="team-bio">{member.bio}</p>

                <div className="team-fun-fact-box">
                  <span>💡</span>
                  <div>
                    <strong>Fun Fact:</strong> {member.funFact}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            7. CALL TO ACTION
            ════════════════════════════════════════════════ */}
        <section className="section" id="join-mission" aria-labelledby="cta-title" style={{ borderTop: "none" }}>
          <div className="about-join-cta-card">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Get Involved
            </span>
            <h2 id="cta-title">Ready to Join Our Mission?</h2>
            <p>
              Whether you&apos;re an educator, parent, or student, there&apos;s a place for you in the YuboKits community.
            </p>

            <div className="about-cta-buttons-group">
              <Link to="/robotics-platform" className="btn btn-primary">
                Explore Our Platform →
              </Link>
              <Link to="/workshops" className="btn">
                Book a Workshop
              </Link>
              <Link to="/contact" className="btn">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
