import { useState } from "react";

function RoverBackdrop() {
  return (
    <svg className="platform-rover-art" viewBox="0 0 1600 620" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="metal" x1="0" x2="1">
          <stop offset="0" stopColor="#b8c5d4" />
          <stop offset=".5" stopColor="#708299" />
          <stop offset="1" stopColor="#d8e2ec" />
        </linearGradient>
        <radialGradient id="wheel" cx="50%" cy="45%">
          <stop offset="0" stopColor="#52677d" />
          <stop offset=".55" stopColor="#1c2a39" />
          <stop offset=".58" stopColor="#7cc6ff" />
          <stop offset=".63" stopColor="#162230" />
          <stop offset="1" stopColor="#0c1420" />
        </radialGradient>
      </defs>
      <g opacity=".94">
        <path d="M230 372 485 236h618l242 136v87H230Z" fill="url(#metal)" stroke="#dce9f5" strokeWidth="7" />
        <path d="M484 236 628 147h349l126 89" fill="#a8bacb" stroke="#dce9f5" strokeWidth="7" />
        <path d="M634 147V78h335v69" fill="#8196aa" stroke="#dce9f5" strokeWidth="7" />
        <path d="M700 78V30h190v48" fill="#6f8498" stroke="#dce9f5" strokeWidth="7" />
        <path d="M525 245 439 112M787 148 839 42M1048 245l109-139" fill="none" stroke="#dce9f5" strokeWidth="18" strokeLinecap="round" />
        <path d="M218 333h1128M314 424h932" fill="none" stroke="#526b82" strokeWidth="15" strokeLinecap="round" />
        {[390, 660, 930, 1200].map((x) => (
          <g key={x}>
            <circle cx={x} cy="430" r="110" fill="url(#wheel)" stroke="#b9cfe3" strokeWidth="12" />
            <circle cx={x} cy="430" r="42" fill="#94b8d5" stroke="#e8f5ff" strokeWidth="9" />
            <circle cx={x} cy="430" r="12" fill="#1e354b" />
          </g>
        ))}
        <g fill="#0d1c2a" stroke="#d8ebfa" strokeWidth="6">
          <rect x="680" y="205" width="150" height="78" rx="10" />
          <rect x="868" y="205" width="150" height="78" rx="10" />
          <circle cx="754" cy="244" r="15" fill="#4db1ff" />
          <circle cx="942" cy="244" r="15" fill="#4db1ff" />
        </g>
      </g>
    </svg>
  );
}

// SVG Icons for categories
const icons = {
  all: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M4 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm8 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6zM4 14a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2zm8 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2z" />
    </svg>
  ),
  cars: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M18.92 5.01C18.72 4.42 18.16 4 17.5 4h-11c-.66 0-1.21.42-1.42 1.01L3 11v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 15c-.83 0-1.5-.67-1.5-1.5S5.67 12 6.5 12s1.5.67 1.5 1.5S7.33 15 6.5 15zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 10l1.5-4.5h11L19 10H5z"/>
    </svg>
  ),
  truck: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
    </svg>
  ),
  racer: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M21 10l-2-4h-3l-1-2h-4L9 6H6L4 10H2v2h.5l1 3H5v1h3v-1h8v1h3v-1h1.5l1-3H22v-2h-1zm-9 4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
    </svg>
  ),
  drone: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/>
      <path d="M6.5 7C5.7 7 5 6.3 5 5.5S5.7 4 6.5 4 8 4.7 8 5.5 7.3 7 6.5 7zM17.5 7c-.8 0-1.5-.7-1.5-1.5S16.7 4 17.5 4 19 4.7 19 5.5 18.3 7 17.5 7zM6.5 20c-.8 0-1.5-.7-1.5-1.5S5.7 17 6.5 17 8 17.7 8 18.5 7.3 20 6.5 20zM17.5 20c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zM7 6l3 3m4-3l-3 3m3 4l3 3m-3-3l-3 3"/>
    </svg>
  ),
  plane: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
    </svg>
  ),
  arm: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "32px", height: "32px" }}>
      <path d="M5 20h4M9 20V13l6-4M15 9V4h4v5h-4z" />
      <circle cx="9" cy="13" r="1.6" />
    </svg>
  ),
  house: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
    </svg>
  ),
  engineering: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "32px", height: "32px" }}>
      <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
    </svg>
  )
};

const CATEGORIES = [
  { id: "all", name: "All Projects", count: 14, icon: icons.all },
  { id: "cars", name: "Cars", count: 8, icon: icons.cars },
  { id: "truck", name: "Truck", count: 0, icon: icons.truck },
  { id: "racer", name: "Racer", count: 0, icon: icons.racer },
  { id: "drone", name: "Drone", count: 1, icon: icons.drone },
  { id: "plane", name: "Plane", count: 0, icon: icons.plane },
  { id: "arm", name: "Robotic Arm", count: 1, icon: icons.arm },
  { id: "house", name: "Smart House", count: 1, icon: icons.house },
  { id: "engineering", name: "Engineering", count: 3, icon: icons.engineering },
];

const LEVELS = {
  beginner: { label: "Beginner", color: "#30d158" },
  intermediate: { label: "Intermediate", color: "#ff9f0a" },
  advanced: { label: "Advanced", color: "#ff453a" },
};

const PROJECTS = [
  { id: 1, name: "ROVER-1", category: "cars", desc: "Obstacle-avoiding autonomous car using ultrasonic sensors and servo steering.", hours: "6h", level: "beginner" },
  { id: 2, name: "ROVER-2", category: "cars", desc: "Advanced line-following robot with custom IR sensor array and PID control.", hours: "8h", level: "intermediate" },
  { id: 3, name: "Speedster WiFi", category: "cars", desc: "Remote-controlled racing buggy with NodeMCU ESP8266 and mobile control.", hours: "5h", level: "beginner" },
  { id: 4, name: "Auto-Park Bot", category: "cars", desc: "Self-parking vehicle using side-range lidar sensors and parking algorithms.", hours: "10h", level: "advanced" },
  { id: 5, name: "Solar Cruiser", category: "cars", desc: "Light-seeking solar-powered tracker vehicle with LDR sensor guidance.", hours: "7h", level: "intermediate" },
  { id: 6, name: "Maze Solver Rover", category: "cars", desc: "Uses flood-fill algorithm to autonomously navigate wooden maze grids.", hours: "12h", level: "advanced" },
  { id: 7, name: "Bluetooth Buggy", category: "cars", desc: "Mobile app-controlled explorer with customizable Android/iOS app.", hours: "4h", level: "beginner" },
  { id: 8, name: "Delivery Bot", category: "cars", desc: "Simulates warehouse AGVs using barcode scanners and path-planning.", hours: "14h", level: "advanced" },
  { id: 9, name: "WING-2", category: "drone", desc: "Gesture-controlled quadcopter frame that teaches PID stabilization tuning.", hours: "14h", level: "advanced" },
  { id: 10, name: "ARM-3", category: "arm", desc: "3-axis robotic arm that sorts colored objects using a camera module.", hours: "10h", level: "intermediate" },
  { id: 11, name: "Home-Shield", category: "house", desc: "Smart security lock with temperature & humidity sensor and cloud alerts.", hours: "9h", level: "intermediate" },
  { id: 12, name: "Weather Node", category: "engineering", desc: "IoT node logging atmospheric data to a real-time Cloud Dashboard.", hours: "6h", level: "beginner" },
  { id: 13, name: "RoboGlove Flex", category: "engineering", desc: "Wearable controller glove using flex sensors to control servos remotely.", hours: "11h", level: "intermediate" },
  { id: 14, name: "Auto-Bin Lid", category: "engineering", desc: "Ultrasonic sensor-activated automated bin lid with proximity detection.", hours: "3h", level: "beginner" },
];

const CategoryEmoji = {
  cars: "🚗", drone: "🛸", arm: "🦾", house: "🏠",
  engineering: "⚙️", truck: "🚛", racer: "🏎️", plane: "✈️",
};

export default function RoboticsPlatform() {
  const [selected, setSelected] = useState("all");

  const filtered = selected === "all" ? PROJECTS : PROJECTS.filter(p => p.category === selected);

  return (
    <div className="platform-page">
      <section className="platform-hero" aria-labelledby="platform-title">
        <RoverBackdrop />
        <div className="platform-hero-overlay" />
        <div className="platform-hero-content container">
          <span className="platform-kicker">YuboKits learning platform</span>
          <h1 id="platform-title">Build robots.<br />Learn by doing.</h1>
          <p>
            Explore guided projects that turn electronics, code and mechanics into working machines.
          </p>
          <div className="platform-highlights" aria-label="Platform highlights">
            <span><b>14</b> guided projects</span>
            <span><b>Open</b> source code</span>
            <span><b>All</b> skill levels</span>
          </div>
          <a className="platform-explore" href="#project-library">
            Explore projects <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <div className="container">

        {/* ── Hero Header ── */}
        <div id="project-library" className="platform-library-intro">
          <span className="eyebrow">Project library</span>
          <h2>Choose a project.<br />Make it yours.</h2>
          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "var(--text-dim)",
            maxWidth: "520px",
            margin: "0 auto",
            lineHeight: 1.6
          }}>
            Every kit includes a clear build path, practical code and the freedom to experiment.
          </p>
        </div>

        {/* ── Browse by Category title ── */}
        <h2 style={{
          fontSize: "22px",
          fontFamily: "var(--font-display)",
          fontWeight: "600",
          textAlign: "center",
          marginBottom: "28px",
          letterSpacing: "-0.01em"
        }}>
          Browse by Category
        </h2>

        {/* ── Category Chips ── */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "60px",
        }}>
          {CATEGORIES.map(cat => {
            const active = selected === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "20px 18px",
                  minWidth: "110px",
                  background: active ? "var(--cyan)" : "var(--surface)",
                  color: active ? "#fff" : "var(--text)",
                  border: active
                    ? "1.5px solid var(--cyan)"
                    : "1.5px solid var(--line)",
                  borderRadius: "18px",
                  cursor: "pointer",
                  transition: "all 0.25s cubic-bezier(.16,1,.3,1)",
                  boxShadow: active
                    ? "0 8px 32px -8px var(--cyan)"
                    : "0 1px 4px rgba(0,0,0,0.08)",
                  transform: active ? "translateY(-3px) scale(1.04)" : "translateY(0) scale(1)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* glow ring on active */}
                {active && (
                  <span style={{
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
                    pointerEvents: "none"
                  }} />
                )}

                {/* icon */}
                <span style={{
                  color: active ? "#fff" : "var(--cyan)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "color 0.2s",
                }}>
                  {cat.icon}
                </span>

                {/* label */}
                <span style={{
                  fontWeight: "600",
                  fontSize: "12px",
                  letterSpacing: "-0.01em",
                  textAlign: "center",
                  lineHeight: 1.2,
                }}>
                  {cat.name}
                </span>

                {/* count badge */}
                <span style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  opacity: 0.75,
                  background: active ? "rgba(255,255,255,0.2)" : "var(--surface-2)",
                  borderRadius: "999px",
                  padding: "2px 8px",
                }}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Results header ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "1px solid var(--line)"
        }}>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--text-faint)",
            margin: 0
          }}>
            {filtered.length} {filtered.length === 1 ? "project" : "projects"} found
          </p>
          <div style={{ display: "flex", gap: "6px" }}>
            {["All", "Beginner", "Intermediate", "Advanced"].map(lvl => (
              <span key={lvl} style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                padding: "4px 10px",
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "999px",
                color: "var(--text-dim)",
                cursor: "default"
              }}>
                {lvl}
              </span>
            ))}
          </div>
        </div>

        {/* ── Projects Grid ── */}
        {filtered.length > 0 ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}>
            {filtered.map(p => {
              const lv = LEVELS[p.level];
              return (
                <article
                  key={p.id}
                  style={{
                    background: "var(--surface)",
                    border: "1.5px solid var(--line)",
                    borderRadius: "20px",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    transition: "all 0.3s cubic-bezier(.16,1,.3,1)",
                    position: "relative",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--cyan)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 20px 40px -16px rgba(0,0,0,0.4), 0 0 0 1px var(--cyan-dim)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--line)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* top row: emoji + level badge */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{
                      fontSize: "40px",
                      width: "64px",
                      height: "64px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "var(--surface-2)",
                      borderRadius: "16px",
                    }}>
                      {CategoryEmoji[p.category] || "🤖"}
                    </div>

                    <span style={{
                      fontSize: "11px",
                      fontFamily: "var(--font-mono)",
                      fontWeight: "600",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: lv.color + "22",
                      color: lv.color,
                      border: `1px solid ${lv.color}44`,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase"
                    }}>
                      {lv.label}
                    </span>
                  </div>

                  {/* name & desc */}
                  <div>
                    <h3 style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "19px",
                      fontWeight: "600",
                      letterSpacing: "-0.02em",
                      margin: "0 0 8px",
                      color: "var(--text)"
                    }}>
                      {p.name}
                    </h3>
                    <p style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "var(--text-dim)",
                      margin: 0,
                    }}>
                      {p.desc}
                    </p>
                  </div>

                  {/* footer */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid var(--line)",
                    paddingTop: "16px",
                    marginTop: "auto",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-faint)" strokeWidth="2" style={{ width: "14px", height: "14px" }}>
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "12px",
                        color: "var(--text-faint)"
                      }}>
                        {p.hours} build
                      </span>
                    </div>

                    <button style={{
                      fontSize: "12px",
                      fontFamily: "var(--font-body)",
                      fontWeight: "600",
                      padding: "6px 14px",
                      borderRadius: "999px",
                      background: "var(--cyan)",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                      transition: "opacity 0.2s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                    >
                      View Kit →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "80px 40px",
            border: "1.5px dashed var(--line)",
            borderRadius: "20px",
            background: "var(--surface)"
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔧</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", marginBottom: "10px" }}>Coming Soon</h3>
            <p style={{ color: "var(--text-dim)", fontSize: "15px" }}>
              No projects in this category yet — we're building them right now!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
