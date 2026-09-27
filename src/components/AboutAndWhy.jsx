import { Link } from "react-router-dom";

export function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-intro">
          <span className="eyebrow">About YuboKits</span>
          <h2 id="about-title">Robotics education, made tangible.</h2>
          <p className="about-lead">
              YuboKits is a Tunisian startup that focuses on educational STEM learning through robotics kits for kids of all ages, empowering hands-on learning and simplifying real-life machines through creative design, interchangeable parts, and programmable technologies, making learning robotics easier, fun, and accessible to everyone.
          </p>
          <div className="about-origin"><span aria-hidden="true">✦</span> Designed and built in Tunisia</div>
        </div>

        <div className="about-values">
          <article className="about-value-card mission-card">
            <div className="about-value-top"><span className="about-value-number">01</span><span className="about-value-label">What we do</span></div>
            <h3>Our Mission</h3>
            <p>
                To provide accessible, high-quality, and ready-to-assemble robotic kits with guides and online open source modules that enable kids, students, educators, and enthusiasts to build and program their own robots, having a better understanding of our own rapidly evolving world.
            </p>
          </article>
          <article className="about-value-card vision-card">
            <div className="about-value-top"><span className="about-value-number">02</span><span className="about-value-label">Where we&apos;re going</span></div>
            <h3>Our Vision</h3>
            <p>
                To help raise future generations of innovators and engineers, accompanying bright minds, and becoming the standard for educational innovations and solutions in Tunisia.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function LeadersSection() {
  return (
    <section className="leaders-section partners-section" aria-labelledby="partners-title">
      <div className="container leaders-inner">
        <span className="eyebrow">Our Partners</span>
        <h2 id="partners-title">Better learning is built together.</h2>
        <p className="partners-copy">We collaborate with organisations that share our commitment to hands-on education and future-ready skills.</p>
        <div className="partners-grid">
          <article className="partner-card">
            <div className="partner-logo-wrap cb-logo-wrap"><img src="/partner-cb.png" alt="CB" loading="lazy" decoding="async" /></div>
            <div><span className="partner-number">01</span><h3>CB</h3></div>
          </article>
          <article className="partner-card">
            <div className="partner-logo-wrap gfi-logo-wrap"><img src="/partner-gfi.png" alt="GFI University" loading="lazy" decoding="async" /></div>
            <div><span className="partner-number">02</span><h3>GFI University</h3></div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function WhoWeAreSection() {
  return (
    <section className="section who-section" id="who-we-are" aria-labelledby="who-title">
      <div className="container who-we-are-grid">
        <div className="who-copy">
          <span className="eyebrow">Who We Are</span>
          <h2 id="who-title">Makers, educators and engineers — in one team.</h2>
          <p>
            YuboKits is a team of passionate engineers, educators, and designers dedicated to revolutionizing STEM education. We don't just build robots; we build the confidence to create.
          </p>
          <Link to="/about" className="btn btn-primary">
            Learn More
          </Link>
        </div>
        <div className="code-config-box" aria-label="YuboKits team configuration">
          <span className="schematic-corner tl" aria-hidden="true" style={{ position: "absolute", width: "12px", height: "12px", borderTop: "2px solid var(--cyan)", borderLeft: "2px solid var(--cyan)", top: "-1px", left: "-1px" }}></span>
          <span className="schematic-corner tr" aria-hidden="true" style={{ position: "absolute", width: "12px", height: "12px", borderTop: "2px solid var(--cyan)", borderRight: "2px solid var(--cyan)", top: "-1px", right: "-1px" }}></span>
          <span className="schematic-corner bl" aria-hidden="true" style={{ position: "absolute", width: "12px", height: "12px", borderBottom: "2px solid var(--cyan)", borderLeft: "2px solid var(--cyan)", bottom: "-1px", left: "-1px" }}></span>
          <span className="schematic-corner br" aria-hidden="true" style={{ position: "absolute", width: "12px", height: "12px", borderBottom: "2px solid var(--cyan)", borderRight: "2px solid var(--cyan)", bottom: "-1px", right: "-1px" }}></span>
          <div className="code-window-bar"><span></span><span></span><span></span><small>YUBOKITS / TEAM</small></div>
          <h3>SYS // CONFIG</h3>
          <p>
            &gt; Initializing YuboKits environment...<br />
            &gt; Core: Engineers, Educators, Designers<br />
            &gt; Mission status: ACTIVE<br />
            &gt; Vision status: ACTIVE<br />
            &gt; Confidence Level: 100%
          </p>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  const reasons = [
    {
      id: "reason-1",
      title: "Accessible robotic educational kits",
      desc: "Making advanced robotics look easy through STEM educational kits, learning it while building it.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: "32px", height: "32px" }}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M12 8v8M8 12h8" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: "reason-2",
      title: "Built by engineers to engineers",
      desc: "Carefully crafted by educators and engineers for the future minds and the upcoming generations.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: "32px", height: "32px" }}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )
    },
    {
      id: "reason-3",
      title: "Interchangeable parts",
      desc: "Creative designs and interchangeable components exploring unlimited combinations and innovations.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: "32px", height: "32px" }}>
          <path d="M4 12V4h8m8 8v8h-8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 4h4v4m-12 12H4v-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: "reason-4",
      title: "Development community",
      desc: "Open source codes and schematics, easy access to complex programming and 3D designing.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: "32px", height: "32px" }}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    }
  ];

  return (
    <section className="section why-section" id="why-choose" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head why-head">
          <span className="eyebrow">Why Choose YuboKits</span>
          <h2 id="why-title">Everything you need to turn curiosity into capability.</h2>
        </div>
        <div className="why-grid">
          {reasons.map((r, index) => (
              <article className="why-card" key={r.id}>
                <div>
                  <span className="why-index">0{index + 1}</span>
                  <div className="kit-glyph">{r.icon}</div>
                  <h3>{r.title}</h3>
                </div>
                <p>{r.desc}</p>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
