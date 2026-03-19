"use client";
import { useState, FormEvent } from "react";
import AnimatedSection from "@/components/AnimatedSection";

const contactInfo = [
  { icon: "📍", label: "Location", value: "Kakinada, Andhra Pradesh, 533001, India", href: null },
  { icon: "📞", label: "Phone", value: "+91 939011272", href: "tel:+91939011272" },
  { icon: "✉️", label: "Email", value: "mulealekhyareddy@gmail.com", href: "mailto:mulealekhyareddy@gmail.com" },
  { icon: "💼", label: "LinkedIn", value: "alekhyareddy0823", href: "https://www.linkedin.com/in/alekhyareddy0823/" },
  { icon: "🐙", label: "GitHub", value: "Alekhyaareddy", href: "https://github.com/Alekhyaareddy" },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xqeyyelj", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "15%", right: "8%", width: 450, height: 450, borderRadius: "50%", background: "rgba(124,58,237,0.05)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", left: "8%", width: 350, height: 350, borderRadius: "50%", background: "rgba(59,130,246,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Get In Touch</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              Let&apos;s <span className="gradient-text">Connect</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 520, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              Open to opportunities, collaborations, and conversations about data, ML, and software development.
            </p>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "2.5rem", alignItems: "start", marginBottom: "5rem" }}>
          {/* Left: Contact info */}
          <div>
            <AnimatedSection delay={100} direction="left">
              <div style={{ marginBottom: "2rem" }}>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.4rem" }}>Contact Information</h2>
                <p style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.6 }}>Feel free to reach out through any of the channels below.</p>
              </div>
            </AnimatedSection>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {contactInfo.map((item, i) => (
                <AnimatedSection key={item.label} delay={150 + i * 80} direction="left">
                  <div
                    className="glass-card glow-border"
                    style={{ padding: "1.1rem 1.25rem", display: "flex", alignItems: "center", gap: "1rem" }}
                  >
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: "rgba(124,58,237,0.12)",
                      border: "1px solid rgba(124,58,237,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "1.1rem", flexShrink: 0,
                    }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "0.72rem", color: "#475569", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.15rem" }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                          style={{ fontSize: "0.85rem", color: "#94a3b8", textDecoration: "none", transition: "color 0.2s", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                          onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
                          onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Social quick links */}
            <AnimatedSection delay={600} direction="left">
              <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem" }}>
                <a href="https://github.com/Alekhyaareddy" target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "0.7rem", borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)", color: "#94a3b8", textDecoration: "none", fontSize: "0.83rem", fontWeight: 600, transition: "all 0.25s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(124,58,237,0.12)"; e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)"; e.currentTarget.style.color = "#a78bfa"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#94a3b8"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/alekhyareddy0823/" target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "0.7rem", borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)", color: "#94a3b8", textDecoration: "none", fontSize: "0.83rem", fontWeight: 600, transition: "all 0.25s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(59,130,246,0.12)"; e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.color = "#60a5fa"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#94a3b8"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Contact form */}
          <AnimatedSection delay={200} direction="right">
            <div className="glass-card" style={{ padding: "2.25rem", border: "1px solid rgba(124,58,237,0.2)" }}>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.4rem" }}>Send a Message</h2>
              <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "1.75rem" }}>
                Fill out the form and I&apos;ll get back to you as soon as possible.
              </p>

              {status === "success" ? (
                <div style={{
                  padding: "2.5rem",
                  textAlign: "center",
                  background: "rgba(16,185,129,0.08)",
                  border: "1px solid rgba(16,185,129,0.25)",
                  borderRadius: 12,
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                  <h3 style={{ fontWeight: 700, color: "#10b981", marginBottom: "0.5rem" }}>Message Sent!</h3>
                  <p style={{ color: "#64748b", fontSize: "0.88rem" }}>
                    Thank you for reaching out. I&apos;ll get back to you soon!
                  </p>
                  <button onClick={() => setStatus("idle")} style={{ marginTop: "1.25rem", background: "rgba(16,185,129,0.15)", color: "#10b981", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 8, padding: "0.6rem 1.5rem", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600, transition: "all 0.2s" }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <input type="hidden" name="_replyto" value="martinxxmartin51@gmail.com" />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Your name"
                        required
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                    <div>
                      <label htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        required
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="What is this about?"
                      required
                      onFocus={() => setFocusedField("subject")}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  <div>
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Write your message here..."
                      required
                      rows={5}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      style={{ resize: "vertical", minHeight: 120 }}
                    />
                  </div>

                  {status === "error" && (
                    <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 8, padding: "0.85rem 1rem", color: "#f87171", fontSize: "0.85rem" }}>
                      Something went wrong. Please try again or email directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      padding: "0.9rem",
                      fontSize: "0.95rem",
                      opacity: status === "sending" ? 0.7 : 1,
                      cursor: status === "sending" ? "not-allowed" : "pointer",
                    }}
                  >
                    {status === "sending" ? (
                      <>
                        <span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .name-email-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
