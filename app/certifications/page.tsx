"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const certifications = [
  {
    id: "genai",
    title: "GenAI Collections Strategy Simulation",
    issuer: "Tata Group",
    year: "2025",
    category: "AI / ML",
    categoryColor: "#7c3aed",
    icon: "🤖",
    description: "Completed a comprehensive simulation focused on applying Generative AI strategies to financial collections, demonstrating proficiency in modern AI tooling and strategic problem-solving.",
    skills: ["Generative AI", "Strategy Simulation", "Financial Technology", "AI Applications"],
    badge: "Tata Group",
    badgeColor: "#7c3aed",
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    issuer: "IIT Kharagpur · NPTEL",
    year: "2025",
    category: "Cloud",
    categoryColor: "#3b82f6",
    icon: "☁️",
    description: "Rigorous certification from one of India's premier technical institutes covering cloud architecture, deployment models, services, security, and scalability best practices.",
    skills: ["Cloud Architecture", "AWS Basics", "Distributed Systems", "Cloud Security", "Deployment Models"],
    badge: "IIT Kharagpur",
    badgeColor: "#3b82f6",
  },
  {
    id: "webdesign",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2024",
    category: "Web Dev",
    categoryColor: "#10b981",
    icon: "🌐",
    description: "Earned certification demonstrating proficiency in building responsive, accessible websites using modern HTML and CSS techniques including Flexbox, Grid, and media queries.",
    skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design", "Accessibility"],
    badge: "freeCodeCamp",
    badgeColor: "#10b981",
  },
];

const extraActivities = [
  {
    title: "Bring AI to Work Workshop",
    org: "Google (via Google Workspace)",
    year: "2025",
    icon: "🎯",
    color: "#f59e0b",
    desc: "Hands-on workshop exploring AI integration into professional workflows using Google tools.",
  },
  {
    title: "Hackathon Participant",
    org: "Code Off Duty",
    year: "2023",
    icon: "⚡",
    color: "#ec4899",
    desc: "Participated in competitive coding hackathon, solving real-world problems under time constraints.",
  },
];

export default function CertificationsPage() {
  const [flipped, setFlipped] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "AI / ML", "Cloud", "Web Dev"];
  const filtered = filter === "All" ? certifications : certifications.filter((c) => c.category === filter);

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "15%", right: "5%", width: 450, height: 450, borderRadius: "50%", background: "rgba(124,58,237,0.05)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "rgba(59,130,246,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Professional Development</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              Certifications &amp; <span className="gradient-text">Workshops</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 520, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              Continuously expanding skills through recognized certifications and hands-on workshops from top institutions.
            </p>
          </div>
        </AnimatedSection>

        {/* Filter tabs */}
        <AnimatedSection delay={80}>
          <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", marginBottom: "3rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "0.45rem 1.2rem",
                  borderRadius: 99,
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  border: filter === cat ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.06)",
                  background: filter === cat ? "rgba(124,58,237,0.18)" : "rgba(255,255,255,0.02)",
                  color: filter === cat ? "#a78bfa" : "#64748b",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Certification cards (flip on click) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.75rem", marginBottom: "4.5rem" }}>
          {filtered.map((cert, i) => (
            <AnimatedSection key={cert.id} delay={i * 100} direction="scale">
              <div
                style={{ perspective: 1200, height: 340, cursor: "pointer" }}
                onClick={() => setFlipped(flipped === cert.id ? null : cert.id)}
              >
                <div style={{
                  position: "relative", width: "100%", height: "100%",
                  transformStyle: "preserve-3d",
                  transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: flipped === cert.id ? "rotateY(180deg)" : "rotateY(0deg)",
                }}>
                  {/* Front */}
                  <div
                    className="glass-card"
                    style={{
                      position: "absolute", inset: 0, backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      padding: "2rem",
                      display: "flex", flexDirection: "column",
                      borderTop: `3px solid ${cert.categoryColor}60`,
                      overflow: "hidden",
                    }}
                  >
                    {/* Glow blob */}
                    <div style={{
                      position: "absolute", top: -30, right: -30, width: 120, height: 120,
                      borderRadius: "50%", background: `${cert.categoryColor}15`, filter: "blur(30px)",
                      pointerEvents: "none",
                    }} />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                      <div style={{
                        width: 58, height: 58, borderRadius: 16,
                        background: `${cert.categoryColor}18`,
                        border: `1px solid ${cert.categoryColor}30`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "1.8rem",
                      }}>
                        {cert.icon}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={{
                          fontSize: "0.7rem", fontWeight: 700,
                          background: `${cert.categoryColor}18`,
                          color: cert.categoryColor,
                          padding: "0.2rem 0.65rem", borderRadius: 99,
                          border: `1px solid ${cert.categoryColor}30`,
                          display: "block", marginBottom: "0.4rem",
                        }}>{cert.category}</span>
                        <span style={{ fontSize: "0.78rem", color: "#475569" }}>{cert.year}</span>
                      </div>
                    </div>

                    <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0", marginBottom: "0.4rem", lineHeight: 1.35 }}>{cert.title}</h3>
                    <p style={{ fontSize: "0.82rem", color: cert.categoryColor, fontWeight: 600, marginBottom: "1rem" }}>{cert.issuer}</p>
                    <p style={{ fontSize: "0.82rem", color: "#64748b", lineHeight: 1.6, flex: 1 }}>{cert.description}</p>

                    <div style={{ marginTop: "auto", paddingTop: "1.25rem", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.73rem", color: "#475569" }}>Click to see skills →</span>
                      <div style={{
                        fontSize: "0.7rem", fontWeight: 700,
                        background: `${cert.badgeColor}10`,
                        color: cert.badgeColor,
                        padding: "0.2rem 0.6rem", borderRadius: 6,
                        border: `1px solid ${cert.badgeColor}25`,
                      }}>✓ Certified</div>
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className="glass-card"
                    style={{
                      position: "absolute", inset: 0,
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      padding: "2rem",
                      display: "flex", flexDirection: "column",
                      background: `linear-gradient(135deg, rgba(15,15,35,0.95), ${cert.categoryColor}12)`,
                      border: `1px solid ${cert.categoryColor}30`,
                    }}
                  >
                    <h3 style={{ fontWeight: 700, fontSize: "1rem", color: cert.categoryColor, marginBottom: "0.3rem" }}>Skills Gained</h3>
                    <p style={{ fontSize: "0.78rem", color: "#475569", marginBottom: "1.5rem" }}>{cert.title}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", flex: 1 }}>
                      {cert.skills.map((s) => (
                        <span key={s} style={{
                          fontSize: "0.8rem", fontWeight: 600,
                          background: `${cert.categoryColor}18`,
                          color: cert.categoryColor,
                          padding: "0.4rem 0.85rem", borderRadius: 8,
                          border: `1px solid ${cert.categoryColor}30`,
                        }}>{s}</span>
                      ))}
                    </div>
                    <div style={{
                      marginTop: "auto", paddingTop: "1.25rem",
                      borderTop: `1px solid ${cert.categoryColor}20`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8,
                          background: `${cert.categoryColor}18`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "1rem",
                        }}>{cert.icon}</div>
                        <div>
                          <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "#e2e8f0" }}>{cert.issuer}</p>
                          <p style={{ fontSize: "0.7rem", color: "#475569" }}>Issued {cert.year}</p>
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: "0.7rem", color: "#334155", marginTop: "0.75rem", textAlign: "center" }}>Click to flip back</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Extra Activities */}
        <AnimatedSection>
          <div style={{ marginBottom: "2rem" }}>
            <span className="section-tag">When I&apos;m Not Coding</span>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>
              Workshops &amp; <span className="gradient-text">Activities</span>
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginBottom: "4.5rem" }}>
          {extraActivities.map((act, i) => (
            <AnimatedSection key={act.title} delay={i * 100}>
              <div
                className="glass-card glow-border"
                style={{ padding: "1.75rem", display: "flex", gap: "1.1rem", alignItems: "flex-start", borderLeft: `3px solid ${act.color}50` }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${act.color}15`,
                  border: `1px solid ${act.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem", flexShrink: 0,
                }}>
                  {act.icon}
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e2e8f0", marginBottom: "0.25rem" }}>{act.title}</h3>
                  <p style={{ fontSize: "0.8rem", color: act.color, fontWeight: 600, marginBottom: "0.4rem" }}>{act.org} · {act.year}</p>
                  <p style={{ fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5 }}>{act.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "3rem 2rem", textAlign: "center", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(59,130,246,0.04))" }}>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>Always learning, always growing</h2>
            <p style={{ color: "#64748b", marginBottom: "1.75rem", fontSize: "0.92rem" }}>These certifications complement my hands-on project experience.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/achievements" className="btn-primary"><span>View Achievements</span><span>→</span></Link>
              <Link href="/projects" className="btn-outline">My Projects</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
