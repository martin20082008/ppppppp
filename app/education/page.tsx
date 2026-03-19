"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const education = [
  {
    id: "lpu",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Jalandhar, Punjab",
    period: "2023 – 2027",
    grade: "CGPA: 7.60",
    gradeColor: "#7c3aed",
    status: "Pursuing",
    statusColor: "#10b981",
    icon: "🎓",
    color: "#7c3aed",
    courses: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Artificial Intelligence",
      "Computer Networks",
      "Software Engineering",
    ],
    highlights: [
      "Solved 150+ DSA problems on LeetCode",
      "Ranked 22,668 in LeetCode Weekly Contest 485",
      "Active in competitive programming",
      "Building real-world ML & AI projects",
    ],
  },
  {
    id: "chaitanya",
    degree: "Higher Secondary Certificate",
    field: "Physics, Chemistry, Mathematics",
    institution: "Sri Chaitanya Junior College",
    location: "Kakinada, Andhra Pradesh",
    period: "2021 – 2023",
    grade: "95.8%",
    gradeColor: "#f59e0b",
    status: "Completed",
    statusColor: "#60a5fa",
    icon: "📚",
    color: "#f59e0b",
    courses: ["Physics", "Chemistry", "Mathematics"],
    highlights: [
      "Scored 95.8% in board examinations",
      "Strong foundation in Mathematics and Science",
      "Developed analytical thinking skills",
    ],
  },
  {
    id: "bhashyam",
    degree: "Secondary School Certificate",
    field: "General Studies",
    institution: "Bhashyam Public School",
    location: "Kakinada, Andhra Pradesh",
    period: "2019 – 2021",
    grade: "96%",
    gradeColor: "#10b981",
    status: "Completed",
    statusColor: "#60a5fa",
    icon: "🏫",
    color: "#10b981",
    courses: ["Mathematics", "Science", "Social Studies", "English"],
    highlights: [
      "Scored 96% in SSC board examinations",
      "Consistently top academic performer",
      "Built strong fundamentals in Mathematics",
    ],
  },
];

export default function EducationPage() {
  const [expanded, setExpanded] = useState<string | null>("lpu");

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "20%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "rgba(124,58,237,0.05)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "20%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "rgba(245,158,11,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Academic Journey</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              My <span className="gradient-text">Education</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 520, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              A strong academic foundation from secondary school through university, with consistent high performance.
            </p>
          </div>
        </AnimatedSection>

        {/* Stats bar */}
        <AnimatedSection delay={100}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "4rem" }}>
            {[
              { label: "Current CGPA", value: "7.60", icon: "⭐", color: "#7c3aed" },
              { label: "HSC Score", value: "95.8%", icon: "📊", color: "#f59e0b" },
              { label: "SSC Score", value: "96%", icon: "🏆", color: "#10b981" },
            ].map((s) => (
              <div key={s.label} className="glass-card glow-border" style={{ padding: "1.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}>{s.icon}</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "0.35rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: "2.5rem" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 7, top: 0, bottom: 0,
            width: 2,
            background: "linear-gradient(180deg, #7c3aed, #f59e0b, #10b981, rgba(16,185,129,0.1))",
          }} />

          {education.map((edu, i) => (
            <AnimatedSection key={edu.id} delay={i * 150} direction="left">
              <div style={{ marginBottom: "2.5rem", position: "relative" }}>
                {/* Timeline dot */}
                <div style={{
                  position: "absolute", left: -37, top: 22,
                  width: 20, height: 20, borderRadius: "50%",
                  background: edu.color,
                  border: `3px solid ${edu.color}40`,
                  boxShadow: `0 0 16px ${edu.color}60`,
                  zIndex: 2,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.5rem",
                }} />

                {/* Card */}
                <div
                  className="glass-card"
                  style={{
                    overflow: "hidden",
                    borderLeft: `3px solid ${edu.color}60`,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 30px ${edu.color}15`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
                >
                  {/* Header row */}
                  <div style={{ padding: "1.5rem 1.75rem", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
                    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                      <div style={{
                        width: 52, height: 52, borderRadius: 14,
                        background: `${edu.color}18`,
                        border: `1px solid ${edu.color}30`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "1.6rem", flexShrink: 0,
                      }}>
                        {edu.icon}
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
                          <h2 style={{ fontWeight: 800, fontSize: "1.1rem", color: "#e2e8f0" }}>{edu.degree}</h2>
                          <span style={{
                            fontSize: "0.7rem", fontWeight: 700,
                            background: `${edu.statusColor}18`,
                            color: edu.statusColor,
                            padding: "0.15rem 0.6rem", borderRadius: 99,
                            border: `1px solid ${edu.statusColor}30`,
                          }}>{edu.status}</span>
                        </div>
                        <p style={{ color: "#a78bfa", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.2rem" }}>{edu.field}</p>
                        <p style={{ color: "#64748b", fontSize: "0.82rem" }}>{edu.institution} · {edu.location}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: "0.78rem", color: "#475569", marginBottom: "0.3rem" }}>{edu.period}</div>
                      <div style={{
                        fontSize: "1rem", fontWeight: 800, color: edu.color,
                        background: `${edu.color}15`,
                        padding: "0.25rem 0.75rem", borderRadius: 8,
                        border: `1px solid ${edu.color}30`,
                      }}>{edu.grade}</div>
                      <div style={{ marginTop: "0.5rem", fontSize: "1.2rem", color: "#475569", transition: "transform 0.3s", transform: expanded === edu.id ? "rotate(180deg)" : "none" }}>
                        ▾
                      </div>
                    </div>
                  </div>

                  {/* Expanded content */}
                  <div style={{
                    maxHeight: expanded === edu.id ? "600px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}>
                    <div style={{ padding: "0 1.75rem 1.75rem", borderTop: `1px solid ${edu.color}20` }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", paddingTop: "1.5rem" }}>
                        {/* Courses */}
                        <div>
                          <h3 style={{ fontSize: "0.8rem", fontWeight: 700, color: edu.color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.85rem" }}>
                            📖 Key Subjects
                          </h3>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                            {edu.courses.map((c) => (
                              <span key={c} style={{
                                fontSize: "0.75rem", fontWeight: 500,
                                background: `${edu.color}10`,
                                color: "#94a3b8",
                                padding: "0.25rem 0.65rem", borderRadius: 6,
                                border: `1px solid ${edu.color}20`,
                              }}>{c}</span>
                            ))}
                          </div>
                        </div>
                        {/* Highlights */}
                        <div>
                          <h3 style={{ fontSize: "0.8rem", fontWeight: 700, color: edu.color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.85rem" }}>
                            ✨ Highlights
                          </h3>
                          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            {edu.highlights.map((h) => (
                              <li key={h} style={{ fontSize: "0.82rem", color: "#94a3b8", display: "flex", gap: "0.5rem", alignItems: "flex-start", lineHeight: 1.5 }}>
                                <span style={{ color: edu.color, flexShrink: 0, marginTop: "0.1rem" }}>▸</span>
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "3rem 2rem", textAlign: "center", marginTop: "2rem", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(245,158,11,0.04))" }}>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>Backed by strong academics & real-world projects</h2>
            <p style={{ color: "#64748b", marginBottom: "1.75rem", fontSize: "0.92rem" }}>Explore my projects and certifications to see applied learning in action.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/projects" className="btn-primary"><span>View Projects</span><span>→</span></Link>
              <Link href="/certifications" className="btn-outline">Certifications</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .edu-expanded-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
