import { useState, useEffect } from 'react';
import { getPublishedProjects } from '../services/roboticsApi.js';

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

const CategoryEmoji = {
  cars: "🚗", drone: "🛸", arm: "🦾", house: "🏠",
  engineering: "⚙️", truck: "🚛", racer: "🏎️", plane: "✈️",
};

const LEVELS = {
  beginner: { label: "Beginner", color: "#30d158" },
  intermediate: { label: "Intermediate", color: "#ff9f0a" },
  advanced: { label: "Advanced", color: "#ff453a" },
};

export default function RoboticsPlatform() {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    getPublishedProjects()
      .then((data) => {
        if (!ignore) {
          setProjects(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message || 'Unable to load robotics projects.');
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const categories = [
    {
      id: "all",
      name: "All Projects",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="2.2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" />
        </svg>
      )
    },
    {
      id: "cars",
      name: "Cars",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11v7a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7zm2.5-3.5L6.5 11h11l-1-3.5H7.5zM6.5 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
        </svg>
      )
    },
    {
      id: "truck",
      name: "Truck",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M1 4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v4h3.2a2 2 0 0 1 1.6.8l2.5 3.3A2 2 0 0 1 22 13.3V17a1 1 0 0 1-1 1h-1.2a3 3 0 0 1-5.6 0H9.8a3 3 0 0 1-5.6 0H2a1 1 0 0 1-1-1V4zm13 6V5H3v10h1.2a3 3 0 0 1 5.6 0h4.2V10zm2 0h3.5l-2-2.7a.5.5 0 0 0-.4-.3H16v3zM7 17a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
        </svg>
      )
    },
    {
      id: "racer",
      name: "Racer",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M3 13.5l2-3.5a3 3 0 0 1 2.6-1.5h8.8a3 3 0 0 1 2.6 1.5l2 3.5v3a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-3zm4.5-2.5L6.5 13h11l-1-2H7.5zM12 5a2 2 0 0 1 2 2h-4a2 2 0 0 1 2-2z" />
        </svg>
      )
    },
    {
      id: "drone",
      name: "Drone",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M6.5 6.5l4 4M17.5 6.5l-4 4M6.5 17.5l4-4M17.5 17.5l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: "plane",
      name: "Plane",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
      )
    },
    {
      id: "arm",
      name: "Robotic Arm",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: '22px', height: '22px' }}>
          <path d="M4 20h4l3-6 5-2" />
          <circle cx="18" cy="11" r="2.5" fill="currentColor" />
          <circle cx="4" cy="20" r="1.5" fill="currentColor" />
        </svg>
      )
    },
    {
      id: "house",
      name: "Smart House",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      )
    },
    {
      id: "engineering",
      name: "Engineering",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '22px', height: '22px' }}>
          <path d="M22.7 19l-5.4-5.4a7 7 0 0 0 .5-2.6 7 7 0 0 0-7-7c-.7 0-1.4.1-2 .3l3.5 3.5-2.8 2.8-3.5-3.5c-.2.6-.3 1.3-.3 2a7 7 0 0 0 7 7c.9 0 1.8-.2 2.6-.5l5.4 5.4c.4.4 1 .4 1.4 0l2.1-2.1c.4-.4.4-1 0-1.4z" />
        </svg>
      )
    },
  ];

  const filteredProjects = projects.filter(p => {
    if (selectedCategory === 'all') return true;
    return p.category?.toLowerCase() === selectedCategory.toLowerCase();
  });

  const getCategoryCount = (catId) => {
    if (catId === 'all') return projects.length;
    return projects.filter(p => p.category?.toLowerCase() === catId.toLowerCase()).length;
  };

  if (loading) {
    return (
      <div className="platform-page">
        <section className="platform-hero">
          <RoverBackdrop />
          <div className="platform-hero-overlay" />
          <div className="platform-hero-content container">
            <span className="platform-kicker">YuboKits learning platform</span>
            <h1 id="platform-title">Build robots.<br />Learn by doing.</h1>
            <div className="loading">Loading projects...</div>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="platform-page">
        <section className="platform-hero">
          <RoverBackdrop />
          <div className="platform-hero-overlay" />
          <div className="platform-hero-content container">
            <span className="platform-kicker">YuboKits learning platform</span>
            <h1 id="platform-title">Build robots.<br />Learn by doing.</h1>
            <div className="alert alert-error">{error}</div>
          </div>
        </section>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="platform-page">
        <section className="platform-hero">
          <RoverBackdrop />
          <div className="platform-hero-overlay" />
          <div className="platform-hero-content container">
            <span className="platform-kicker">YuboKits learning platform</span>
            <h1 id="platform-title">Build robots.<br />Learn by doing.</h1>
            <div className="empty-state">
              <div className="empty-icon">🤖</div>
              <h3>No robotics projects available</h3>
              <p>Check back soon — new projects are being added.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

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
            <span><b>{projects.length}</b> guided projects</span>
            <span><b>Open</b> source code</span>
            <span><b>All</b> skill levels</span>
          </div>
          <a className="platform-explore" href="#project-library">
            Explore projects <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: "100px" }}>
        <div id="project-library" className="platform-library-intro" style={{ marginBottom: "32px" }}>
          <span className="eyebrow">Project library</span>
          <h2>Choose a project.<br />Make it yours.</h2>
          <p style={{
            fontSize: "clamp(15px, 1.8vw, 18px)",
            color: "var(--text-dim)",
            maxWidth: "520px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Every kit includes a clear build path, practical code and the freedom to experiment.
          </p>
        </div>

        {/* Category Cards Selector */}
        <div className="cat-selector-container">
          <div className="cat-selector-row" role="tablist" aria-label="Filter robotics projects by category">
            {categories.map(cat => {
              const count = getCategoryCount(cat.id);
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cat-card-item ${isActive ? 'active' : ''}`}
                >
                  <div className="cat-card-icon">
                    {cat.icon}
                  </div>
                  <span className="cat-card-name">{cat.name}</span>
                  <span className="cat-card-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "28px",
          paddingBottom: "14px",
          borderBottom: "1px solid var(--line)",
        }}>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--text-faint)",
            margin: 0,
          }}>
            {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"} found
          </p>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state" style={{ padding: "60px 20px", textAlign: "center" }}>
            <div className="empty-icon" style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>No projects found in this category</h3>
            <p style={{ color: "var(--text-dim)" }}>Try selecting "All Projects" to view all available kits.</p>
          </div>
        ) : (
          <div className="apple-projects-grid">
            {filteredProjects.map(p => {
              const lv = LEVELS[p.level?.toLowerCase()] || LEVELS.beginner;
              const learningObjs = (p.learningObjectives || []).filter(item => item && item.trim() !== '');
              const components = (p.requiredComponents || []).filter(item => item && item.trim() !== '');
              const skills = (p.skills || []).filter(item => item && item.trim() !== '');

              return (
                <article key={p.id} className="apple-project-card">
                  {/* Photo / Media Header */}
                  <div className="apple-card-media">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.title} className="apple-card-img" />
                    ) : (
                      <div className="apple-card-img-placeholder">
                        <span>{CategoryEmoji[p.category] || "🤖"}</span>
                      </div>
                    )}
                    <div className="apple-card-overlay" />

                    {/* Floating Badges */}
                    <div className="apple-card-badges">
                      <span
                        className="apple-level-badge"
                        style={{
                          background: lv.color + "28",
                          color: lv.color,
                          border: `1px solid ${lv.color}55`,
                        }}
                      >
                        {lv.label}
                      </span>
                      {p.duration && (
                        <span className="apple-duration-pill">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "12px", height: "12px" }}>
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          {p.duration}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="apple-card-body">
                    <h3 className="apple-card-title">{p.title}</h3>
                    <p className="apple-card-desc">{p.description}</p>

                    {learningObjs.length > 0 && (
                      <div className="apple-tag-group">
                        <h4 className="apple-tag-group-title">Learning Objectives</h4>
                        <div className="apple-tags-list">
                          {learningObjs.map((obj, i) => (
                            <span key={i} className="apple-tag-chip">🎯 {obj}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {components.length > 0 && (
                      <div className="apple-tag-group">
                        <h4 className="apple-tag-group-title">Components</h4>
                        <div className="apple-tags-list">
                          {components.map((c, i) => (
                            <span key={i} className="apple-tag-chip">⚙️ {c}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {skills.length > 0 && (
                      <div className="apple-tag-group">
                        <h4 className="apple-tag-group-title">Skills Developed</h4>
                        <div className="apple-tags-list">
                          {skills.map((s, i) => (
                            <span key={i} className="apple-tag-chip">💡 {s}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer Actions */}
                    {(p.codeUrl || p.instructionsUrl) && (
                      <div className="apple-card-footer">
                        {p.instructionsUrl && (
                          <a
                            href={p.instructionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="apple-btn-instructions"
                          >
                            Instructions →
                          </a>
                        )}
                        {p.codeUrl && (
                          <a
                            href={p.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="apple-btn-code"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: "14px", height: "14px" }}>
                              <polyline points="16 18 22 12 16 6" />
                              <polyline points="8 6 2 12 8 18" />
                            </svg>
                            Get Code
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
