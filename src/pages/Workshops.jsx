import { useState } from "react";
import { Link } from "react-router-dom";

/* ── Same SVG backdrop pattern as RoboticsPlatform ── */
function WorkshopHeroArt() {
  return (
    <svg className="platform-rover-art" viewBox="0 0 1600 560" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wsGrid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="wsGlow" cx="40%" cy="55%">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background base */}
      <rect width="1600" height="560" fill="#041420" />
      <ellipse cx="620" cy="310" rx="620" ry="300" fill="url(#wsGlow)" />

      {/* Horizontal grid lines */}
      {[80, 160, 240, 320, 400, 480].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y}
          stroke="rgba(10,132,255,0.08)" strokeWidth="1" />
      ))}
      {/* Vertical grid lines */}
      {[200, 400, 600, 800, 1000, 1200, 1400].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="560"
          stroke="rgba(10,132,255,0.06)" strokeWidth="1" />
      ))}

      {/* Circuit trace lines — like rover art */}
      <path d="M0 280 L260 280 L340 200 L600 200 L680 280 L900 280"
        fill="none" stroke="#0a84ff" strokeWidth="2" strokeDasharray="10 6" opacity="0.35" />
      <path d="M900 280 L1020 180 L1320 180 L1400 280 L1600 280"
        fill="none" stroke="#0a84ff" strokeWidth="2" strokeDasharray="10 6" opacity="0.28" />
      <path d="M340 200 L340 80" fill="none" stroke="#0a84ff" strokeWidth="2" strokeDasharray="6 4" opacity="0.3" />
      <path d="M680 280 L680 440" fill="none" stroke="#0a84ff" strokeWidth="2" strokeDasharray="6 4" opacity="0.25" />
      <path d="M1020 180 L1020 80" fill="none" stroke="#0a84ff" strokeWidth="2" strokeDasharray="6 4" opacity="0.28" />

      {/* Nodes */}
      {[[340, 200], [680, 280], [900, 280], [1020, 180], [260, 280], [1320, 180]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="5" fill="#0a84ff" opacity="0.8" />
          <circle cx={cx} cy={cy} r="14" fill="none" stroke="#0a84ff" strokeWidth="1" opacity="0.3" />
        </g>
      ))}

      {/* Corner brackets */}
      <g stroke="#0a84ff" strokeWidth="2.5" fill="none" opacity="0.55">
        <path d="M48 36 L48 16 L68 16" />
        <path d="M1552 36 L1552 16 L1532 16" />
        <path d="M48 524 L48 544 L68 544" />
        <path d="M1552 524 L1552 544 L1532 544" />
      </g>

      {/* Scan line label */}
      <text x="80" y="30" fill="rgba(10,132,255,0.5)"
        fontFamily="monospace" fontSize="10" letterSpacing="3">
        YUBOKITS // WORKSHOPS.SYS
      </text>
    </svg>
  );
}

/* ── FAQ accordion item ── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid var(--line)" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 16, padding: "22px 0",
          background: "none", border: "none",
          color: open ? "var(--cyan)" : "var(--text)",
          fontFamily: "var(--font-display)", fontSize: "clamp(15px,1.8vw,17px)",
          fontWeight: 600, cursor: "pointer", textAlign: "left", transition: "color 0.2s",
        }}
      >
        {q}
        <span style={{
          flexShrink: 0, width: 28, height: 28,
          border: "1px solid var(--line-strong)", borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: open ? "var(--cyan)" : "var(--text-dim)",
          fontSize: 18, fontWeight: 300,
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.25s cubic-bezier(.16,1,.3,1), color 0.2s",
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? "400px" : "0", opacity: open ? 1 : 0,
        overflow: "hidden",
        transition: "max-height 0.38s cubic-bezier(.16,1,.3,1), opacity 0.28s ease",
      }}>
        <p style={{ fontSize: 15, lineHeight: 1.7, paddingBottom: 22, color: "var(--text-dim)", maxWidth: 680 }}>
          {a}
        </p>
      </div>
    </div>
  );
}

/* ── Data ── */
const PROGRAMS = [
  {
    tag: "01",
    label: "What we offer",
    title: "School & Classroom",
    desc: "Hands-on robotics sessions integrated into your school day curriculum. Perfect for science classes or STEM days. NGSS-aligned with teacher resources included.",
    accent: "var(--cyan)",
    accentDim: "var(--cyan-dim)",
    meta: "3–5 hours · 8–16 years · Up to 30 students",
  },
  {
    tag: "02",
    label: "Where we go",
    title: "After-School Clubs",
    desc: "Ongoing, weekly programs where students build more complex projects over a semester. Project-based learning with competitions and take-home kits.",
    accent: "var(--amber)",
    accentDim: "var(--amber-dim)",
    meta: "3 h/week · 10–18 weeks · 15–25 students",
  },
];

const WHY_REASONS = [
  {
    id: "r1",
    title: "Expert-Led Sessions",
    desc: "Our instructors are experienced engineers and educators who know how to inspire and engage students at every level.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 32, height: 32 }}>
        <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2z" />
        <path d="M20 21a8 8 0 1 0-16 0" />
      </svg>
    ),
  },
  {
    id: "r2",
    title: "All Materials Provided",
    desc: "We bring everything needed — kits, tools, and 3D printers. You just provide the space and the students.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 32, height: 32 }}>
        <rect x="2" y="7" width="20" height="15" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
  {
    id: "r3",
    title: "Curriculum-Aligned",
    desc: "Our programs are designed to support STEM standards and classroom learning objectives across all grade levels.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 32, height: 32 }}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    id: "r4",
    title: "Scalable Programs",
    desc: "From small groups of 10 to large assemblies of 100+, we adapt to your institution and scale with your needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 32, height: 32 }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const STEPS = [
  { tag: "STEP 01", title: "You contact us", body: "Tell us about your group, location, age range and preferred dates. We will prepare a tailored proposal." },
  { tag: "STEP 02", title: "We design the session", body: "Our team crafts a curriculum-aligned program with the right kits and difficulty level for your audience." },
  { tag: "STEP 03", title: "We arrive ready", body: "We show up with all materials, tools and printed guides. Zero setup effort on your side." },
  { tag: "STEP 04", title: "Students build & learn", body: "Hands-on, guided building. Every participant leaves with a working project and a certificate." },
];

const FAQ_ITEMS = [
  { q: "How far in advance should I book?", a: "We recommend booking at least 2–3 weeks ahead. For larger events or school programs, 4–6 weeks is ideal to ensure equipment and staffing availability." },
  { q: "What age groups are appropriate?", a: "Our programs are designed for ages 6–18. We tailor the curriculum difficulty and project complexity to match the age group, from simple light circuits to full autonomous robots." },
  { q: "Do you provide certificates?", a: "Yes! Every participant receives a digital certificate of completion. For multi-session clubs, we award skill-level badges at each milestone." },
  { q: "Can workshops be customised?", a: "Absolutely. If you have a specific theme (e.g., Space, Environment, or learning goal), let us know and we can tailor the workshop content to match." },
  { q: "Do you travel outside the city?", a: "Yes — we have facilitated workshops across multiple regions. Travel fees may apply depending on distance. Contact us to discuss your location." },
];

/* ── Page ── */
export default function Workshops() {
  return (
    <div className="platform-page">

      {/* ════════ HERO — same structure as RoboticsPlatform ════════ */}
      <section className="platform-hero" aria-labelledby="ws-hero-title">
        <WorkshopHeroArt />
        <div className="platform-hero-overlay" />

        {/* Real photo from latest workshop — right side overlay */}
        <div className="ws-photo-panel" aria-hidden="true">
          <img src="/workshop-gallery.png" alt="" />
        </div>

        <div className="platform-hero-content container">
          <span className="platform-kicker">YuboKits Workshops</span>
          <h1 id="ws-hero-title">
            Hands-on learning.<br />Built together.
          </h1>
          <p>
            We bring robotics, coding, and STEM directly to schools, community
            centres, and events — led by real engineers, using real tools.
          </p>
          <div className="platform-highlights" aria-label="Workshops highlights">
            <span><b>500+</b> students / year</span>
            <span><b>30+</b> schools</span>
            <span><b>All</b> age levels</span>
          </div>
          <a className="platform-explore" href="#ws-programs">
            Explore programs <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <div className="container">

        {/* ════════ INTRO SPLIT — like platform-library-intro ════════ */}
        <div id="ws-programs" className="platform-library-intro">
          <span className="eyebrow">Programs</span>
          <h2>Our Workshop<br />Programs.</h2>
          <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "var(--text-dim)", maxWidth: 520, margin: "0", lineHeight: 1.6 }}>
            Three formats — all tailored to your audience, your space, and your goals.
          </p>
        </div>

        {/* ════════ PROGRAMS — about-value-card pattern ════════ */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: 16, marginBottom: 60 }}>
          {PROGRAMS.map((p) => (
            <article key={p.tag} className="about-value-card" style={{ "--card-accent": p.accent, "--card-accent-dim": p.accentDim }}>
              <div className="about-value-top">
                <span className="about-value-number" style={{ background: p.accentDim, color: p.accent }}>{p.tag}</span>
                <span className="about-value-label">{p.label}</span>
              </div>
              <h3 style={{ color: p.accent }}>{p.title}</h3>
              <p>{p.desc}</p>
              <div style={{
                marginTop: 18, paddingTop: 16, borderTop: "1px dashed var(--line-strong)",
                fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-faint)", letterSpacing: "0.04em",
              }}>
                {p.meta}
              </div>
            </article>
          ))}

          {/* Third card — Events — code-config-box style */}
          <article className="code-config-box" style={{ borderRadius: 18, minHeight: "auto" }}>
            <span className="schematic-corner tl" aria-hidden="true" style={{ position: "absolute", width: 12, height: 12, borderTop: "2px solid var(--cyan)", borderLeft: "2px solid var(--cyan)", top: -1, left: -1 }} />
            <span className="schematic-corner tr" aria-hidden="true" style={{ position: "absolute", width: 12, height: 12, borderTop: "2px solid var(--cyan)", borderRight: "2px solid var(--cyan)", top: -1, right: -1 }} />
            <span className="schematic-corner bl" aria-hidden="true" style={{ position: "absolute", width: 12, height: 12, borderBottom: "2px solid var(--cyan)", borderLeft: "2px solid var(--cyan)", bottom: -1, left: -1 }} />
            <span className="schematic-corner br" aria-hidden="true" style={{ position: "absolute", width: 12, height: 12, borderBottom: "2px solid var(--cyan)", borderRight: "2px solid var(--cyan)", bottom: -1, right: -1 }} />
            <div className="code-window-bar">
              <span /><span /><span />
              <small>EVENTS &amp; LIBRARIES</small>
            </div>
            <h3 style={{ marginTop: 24 }}>Events &amp; Libraries</h3>
            <p>
              &gt; Mode: one-off workshop<br />
              &gt; Audience: all ages<br />
              &gt; Duration: 4 hours<br />
              &gt; Features: fun, interactive, quick builds<br />
              &gt; Use case: libraries, birthday parties, corporates<br />
              &gt; Status: <span style={{ color: "#30d158" }}>AVAILABLE</span>
            </p>
          </article>
        </div>

        {/* ════════ HOW IT WORKS — same .steps pattern ════════ */}
        <section className="section" id="ws-process" aria-labelledby="ws-process-title">
          <div className="section-head">
            <span className="eyebrow">Process</span>
            <h2 id="ws-process-title">From first contact to a working robot — in one day.</h2>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.tag}>
                <div className="step-trace" />
                <span className="tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ════════ WHY CHOOSE — same .why-grid / .why-card pattern ════════ */}
        <section className="section why-section" style={{ background: "none" }} aria-labelledby="ws-why-title">
          <div className="section-head why-head">
            <span className="eyebrow">Why YuboKits</span>
            <h2 id="ws-why-title" className="why-head">Why choose our workshops.</h2>
          </div>
          <div className="why-grid">
            {WHY_REASONS.map((r, i) => (
              <article className="why-card" key={r.id}>
                <div>
                  <span className="why-index">0{i + 1}</span>
                  <div className="kit-glyph">{r.icon}</div>
                  <h3>{r.title}</h3>
                </div>
                <p>{r.desc}</p>
              </article>
            ))}
          </div>
        </section>

      </div>

      {/* ════════ LATEST WORKSHOP GALLERY — full-width dark band ════════ */}
      <section className="ws-latest-band" aria-labelledby="ws-latest-title">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="eyebrow">Latest Workshop</span>
            <h2 id="ws-latest-title" style={{ fontSize: "clamp(28px,3.8vw,48px)", marginTop: 14 }}>
              Our Latest Workshop
            </h2>
            <p style={{ marginTop: 12, fontSize: 16, color: "var(--text-dim)" }}>
              Regional Delegation of Youth and Sports – Zaghouan 🇹🇳
            </p>
            <p style={{ marginTop: 6, fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--cyan)", letterSpacing: "0.04em" }}>
              #Forum_national_robotique #IA #Décembre_2026
            </p>
          </div>

          <div className="ws-gallery">
            {[
              { pos: "0% 40%",   label: "Opening session — students exploring Arduino kits" },
              { pos: "50% 40%",  label: "Team collaboration — building an autonomous car" },
              { pos: "100% 40%", label: "Advanced assembly — precision soldering" },
            ].map((item, i) => (
              <div key={i} className="ws-gallery-card">
                <div
                  className="ws-gallery-img"
                  style={{ backgroundImage: "url(/workshop-gallery.png)", backgroundPosition: item.pos }}
                  role="img"
                  aria-label={item.label}
                />
                <div className="ws-gallery-footer">
                  <svg viewBox="0 0 8 8" fill="var(--cyan)" style={{ width: 8, height: 8, flexShrink: 0 }} aria-hidden="true">
                    <circle cx="4" cy="4" r="4" />
                  </svg>
                  <div>
                    <div className="ws-gallery-title">Forum national de robotique et d&apos;intelligence artificielle</div>
                    <div className="ws-gallery-date">Zaghouan 22→26 Déc 2026</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ STATS BAND — reuse existing ════════ */}
      <div className="stats-band">
        <div className="container stats-grid">
          {[
            { num: "500+", lab: "Students trained" },
            { num: "3–5h", lab: "Per session" },
            { num: "30+", lab: "Schools visited" },
            { num: "100%", lab: "Satisfaction" },
          ].map((s) => (
            <div className="stat" key={s.lab}>
              <div className="num">{s.num}</div>
              <div className="lab">{s.lab}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════ FAQ ════════ */}
      <section className="section" aria-labelledby="ws-faq-title">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="eyebrow">FAQ</span>
            <h2 id="ws-faq-title" style={{ fontSize: "clamp(28px,3.5vw,42px)", marginTop: 14 }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            {FAQ_ITEMS.map((item) => <FaqItem key={item.q} {...item} />)}
          </div>
        </div>
      </section>

      {/* ════════ CTA — reuse .cta-section ════════ */}
      <section className="cta-section">
        <div className="container">
          <span className="eyebrow">Get started</span>
          <h2>Ready to spark curiosity in your students?</h2>
          <p>Tell us about your group and we will design the perfect workshop experience.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">Book a Workshop →</Link>
            <Link to="/about" className="btn">Learn More</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
