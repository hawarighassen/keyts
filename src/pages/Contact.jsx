import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate brief send delay for smooth Apple-like UX
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({
        fullName: "",
        email: "",
        subject: "General Inquiry",
        message: "",
      });
    }, 600);
  };

  const contactChannels = [
    {
      id: "general",
      title: "General Inquiries",
      desc: "For general questions and partnerships",
      email: "contact@yubokits.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: "workshops",
      title: "Book a Workshop",
      desc: "For schools, clubs, and organizations",
      email: "workshops@yubokits.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
    {
      id: "support",
      title: "Technical Support",
      desc: "For product help and troubleshooting",
      email: "support@yubokits.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 24, height: 24 }}>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="contact-page-wrapper">
      {/* ════════════════════════════════════════════════
          1. HERO HEADER
          ════════════════════════════════════════════════ */}
      <section className="about-hero-section" style={{ minHeight: "380px", padding: "80px 0 60px" }}>
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Get in Touch
          </span>
          <h1 className="about-hero-title" style={{ fontSize: "clamp(36px, 5.5vw, 60px)", margin: "16px auto" }}>
            Get in Touch
          </h1>
          <p className="about-hero-desc" style={{ marginBottom: 0 }}>
            We&apos;d love to hear from you. Reach out with questions, ideas, or just to say hello.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: "50px" }}>
        {/* ════════════════════════════════════════════════
            2. CONTACT CHANNELS CARDS
            ════════════════════════════════════════════════ */}
        <div className="contact-channels-grid">
          {contactChannels.map((channel) => (
            <a
              key={channel.id}
              href={`mailto:${channel.email}`}
              className="contact-channel-card"
            >
              <div className="contact-channel-icon-wrap">{channel.icon}</div>
              <h3>{channel.title}</h3>
              <p>{channel.desc}</p>
              <div className="contact-channel-link">
                {channel.email} <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>

        {/* ════════════════════════════════════════════════
            3. CONTACT FORM
            ════════════════════════════════════════════════ */}
        <div className="contact-main-form-card">
          <div className="contact-form-title-wrap">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Message Us
            </span>
            <h2>Contact Yubokits</h2>
            <p>Send us a direct message and our team will get back to you within 24 hours.</p>
          </div>

          {submitted ? (
            <div className="apple-form-success">
              <div className="apple-form-success-icon">✓</div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out to YuboKits. We have received your inquiry and will reply shortly.</p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: "20px" }}
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="apple-workshop-form">
              <div className="apple-form-grid">
                {/* Full Name */}
                <div className="apple-input-group">
                  <label htmlFor="contact-fullName">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </div>

                {/* Email Address */}
                <div className="apple-input-group">
                  <label htmlFor="contact-email">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="apple-input-group" style={{ marginTop: "18px" }}>
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Workshop Inquiry">Workshop Inquiry</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="apple-input-group" style={{ marginTop: "18px" }}>
                <label htmlFor="contact-message">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {/* Submit & Footnote */}
              <div className="apple-form-footer" style={{ marginTop: "28px" }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ minWidth: "200px", padding: "12px 28px", fontSize: "15px" }}
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
                <p className="apple-form-footnote">
                  * Required fields. We respect your privacy and won&apos;t share your information.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* ════════════════════════════════════════════════
            4. CONNECT WITH US
            ════════════════════════════════════════════════ */}
        <div className="connect-section-card">
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Community
          </span>
          <h3>Connect With Us</h3>
          <p>Join our community of builders and educators</p>

          <div className="connect-social-pills">
            <a
              href="https://github.com/aminekhedher"
              target="_blank"
              rel="noopener noreferrer"
              className="connect-social-pill"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://yubokits.vercel.app/contact#"
              target="_blank"
              rel="noopener noreferrer"
              className="connect-social-pill"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href="https://yubokits.vercel.app/contact#"
              target="_blank"
              rel="noopener noreferrer"
              className="connect-social-pill"
            >
              <svg viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a href="mailto:contact@yubokits.com" className="connect-social-pill">
              <svg viewBox="0 0 24 24">
                <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l9.231 7.483a1.002 1.002 0 0 0 1.538 0l9.231-7.483v11.817h-20z" />
              </svg>
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
