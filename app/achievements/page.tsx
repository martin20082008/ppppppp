"use client";
import { useState, useEffect, useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

function CountUp({ target, suffix = "", duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "DSA Problems Solved", value: 150, suffix: "+", icon: "🧩", color: "#7c3aed", desc: "LeetCode, HackerRank & more" },
  { label: "LeetCode Contest Rank", value: 22668, suffix: "", icon: "🏆", color: "#f59e0b", desc: "Weekly Contest 485, Jan 2026" },
  { label: "HSC Percentage", value: 95, suffix: ".8%", icon: "📊", color: "#10b981", desc: "Sri Chaitanya Junior College" },
  { label: "SSC Percentage", value: 96, suffix: "%", icon: "⭐", color: "#3b82f6", desc: "Bhashyam Public School" },
];

const badges = [
  {
    id: "python-silver",
    title: "HackerRank Silver Badge",
    subtitle: "Python",
    icon: "🐍",
    color: "#f59e0b",
    level: "Silver",
    platform: "HackerRank",
    desc: "Demonstrated strong Python programming skills through HackerRank challenges and problem-solving.",
    skills: ["Loops & Conditionals", "Functions", "Data Structures", "OOP", "Regex"],
  },
  {
    id: "c-silver",
    title: "HackerRank Silver Badge",
    subtitle: "C Language",
    icon: "⚙️",
    color: "#64748b",
    level: "Silver",
    platform: "HackerRank",
    desc: "Demonstrated proficiency in C programming including memory management, pointers, and algorithms.",
    skills: ["Pointers", "Memory Management", "Data Structures", "Algorithms", "File I/O"],
  },
  {
    id: "leetcode",
    title: "LeetCode Competitive",
    subtitle: "Weekly Contest 485",
    icon: "⚡",
    color: "#f97316",
    level: "Rank 22,668",
    platform: "LeetCode",
    desc: "Secured competitive rank in LeetCode Weekly Contest 485, January 2026. Solved 150+ DSA problems overall.",
    skills: ["Arrays", "Dynamic Programming", "Trees", "Graphs", "Binary Search"],
  },
];

const timeline = [
  { year: "2021", event: "SSC – 96%", icon: "🎓", color: "#10b981" },
  { year: "2023", event: "HSC – 95.8%", icon: "📚", color: "#f59e0b" },
  { year: "2023", event: "Hackathon – Code Off Duty", icon: "⚡", color: "#ec4899" },
  { year: "2024", event: "Responsive Web Design Certification", icon: "🌐", color: "#3b82f6" },
  { year: "2025", event: "Cloud Computing – IIT Kharagpur / NPTEL", icon: "☁️", color: "#3b82f6" },
  { year: "2025", event: "GenAI Simulation – Tata Group", icon: "🤖", color: "#7c3aed" },
  { year: "2025", event: "Bring AI to Work – Google", icon: "🎯", color: "#f59e0b" },
  { year: "Jan 2026", event: "LeetCode Rank 22,668 – Contest 485", icon: "🏆", color: "#f97316" },
];

export default function AchievementsPage() {
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "15%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "rgba(245,158,11,0.04)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "rgba(124,58,237,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Milestones</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              Achievements &amp; <span className="gradient-text">Recognition</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 520, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              Key milestones, competitive programming accomplishments, and recognition earned through dedication and hard work.
            </p>
          </div>
        </AnimatedSection>

        {/* Animated stats */}
        <AnimatedSection delay={100}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1.25rem", marginBottom: "4.5rem" }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="glass-card glow-border"
                style={{
                  padding: "1.75rem",
                  textAlign: "center",
                  borderTop: `3px solid ${s.color}50`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 20px 40px ${s.color}15`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                <div style={{
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: s.color, lineHeight: 1,
                  marginBottom: "0.4rem",
                  background: `linear-gradient(135deg, ${s.color}, ${s.color}bb)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  <CountUp target={s.value} suffix={s.suffix} duration={1800 + i * 200} />
                </div>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#94a3b8", marginBottom: "0.25rem" }}>{s.label}</div>
                <div style={{ fontSize: "0.72rem", color: "#475569" }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Badges section */}
        <AnimatedSection>
          <div style={{ marginBottom: "2rem" }}>
            <span className="section-tag">Badges &amp; Ranks</span>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>
              Competitive <span className="gradient-text">Programming</span>
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "4.5rem" }}>
          {badges.map((badge, i) => (
            <AnimatedSection key={badge.id} delay={i * 100} direction="scale">
              <div
                className="glass-card"
                style={{
                  padding: "2rem",
                  cursor: "pointer",
                  transition: "all 0.35s ease",
                  border: selectedBadge === badge.id ? `1px solid ${badge.color}50` : "1px solid rgba(124,58,237,0.1)",
                  boxShadow: selectedBadge === badge.id ? `0 0 30px ${badge.color}15` : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
                onClick={() => setSelectedBadge(selectedBadge === badge.id ? null : badge.id)}
                onMouseEnter={(e) => {
                  if (selectedBadge !== badge.id) {
                    e.currentTarget.style.borderColor = `${badge.color}30`;
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedBadge !== badge.id) {
                    e.currentTarget.style.borderColor = "rgba(124,58,237,0.1)";
                    e.currentTarget.style.transform = "none";
                  }
                }}
              >
                {/* bg glow */}
                <div style={{
                  position: "absolute", top: -20, right: -20, width: 100, height: 100,
                  borderRadius: "50%", background: `${badge.color}12`, filter: "blur(25px)",
                  pointerEvents: "none",
                }} />

                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 14,
                    background: `${badge.color}18`,
                    border: `2px solid ${badge.color}35`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.8rem", flexShrink: 0,
                    boxShadow: `0 0 20px ${badge.color}25`,
                  }}>
                    {badge.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.3rem" }}>
                      <span style={{
                        fontSize: "0.7rem", fontWeight: 700,
                        background: `${badge.color}18`, color: badge.color,
                        padding: "0.15rem 0.55rem", borderRadius: 99,
                        border: `1px solid ${badge.color}30`,
                      }}>{badge.level}</span>
                      <span style={{ fontSize: "0.7rem", color: "#475569" }}>{badge.platform}</span>
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e2e8f0", marginBottom: "0.1rem" }}>{badge.title}</h3>
                    <p style={{ fontSize: "0.78rem", color: badge.color, fontWeight: 600 }}>{badge.subtitle}</p>
                  </div>
                </div>

                <p style={{ fontSize: "0.82rem", color: "#64748b", lineHeight: 1.6, marginBottom: "1rem" }}>{badge.desc}</p>

                {/* Expandable skills */}
                <div style={{
                  maxHeight: selectedBadge === badge.id ? "200px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.4s ease",
                }}>
                  <div style={{ paddingTop: "1rem", borderTop: `1px solid ${badge.color}20` }}>
                    <p style={{ fontSize: "0.73rem", fontWeight: 700, color: badge.color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.6rem" }}>
                      Areas Covered
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {badge.skills.map((s) => (
                        <span key={s} style={{
                          fontSize: "0.75rem",
                          background: `${badge.color}12`,
                          color: "#94a3b8",
                          padding: "0.2rem 0.6rem",
                          borderRadius: 6,
                          border: `1px solid ${badge.color}20`,
                        }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "1rem", fontSize: "0.72rem", color: "#334155", textAlign: "right" }}>
                  {selectedBadge === badge.id ? "Click to collapse ▲" : "Click for details ▼"}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Timeline of milestones */}
        <AnimatedSection>
          <div style={{ marginBottom: "2.5rem" }}>
            <span className="section-tag">Journey</span>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>
              Achievement <span className="gradient-text">Timeline</span>
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ position: "relative", paddingLeft: "2.5rem", marginBottom: "5rem" }}>
          <div style={{
            position: "absolute", left: 7, top: 0, bottom: 0,
            width: 2,
            background: "linear-gradient(180deg, #7c3aed, #f59e0b, #10b981, rgba(16,185,129,0.1))",
          }} />

          {timeline.map((item, i) => (
            <AnimatedSection key={i} delay={i * 80} direction="left">
              <div style={{ marginBottom: "1.5rem", position: "relative", display: "flex", alignItems: "center", gap: "1.25rem" }}>
                <div style={{
                  position: "absolute", left: -37,
                  width: 18, height: 18, borderRadius: "50%",
                  background: item.color,
                  border: `3px solid ${item.color}40`,
                  boxShadow: `0 0 12px ${item.color}60`,
                  flexShrink: 0, zIndex: 2,
                }} />

                <div
                  className="glass-card"
                  style={{
                    flex: 1, padding: "1rem 1.4rem",
                    display: "flex", alignItems: "center", gap: "1rem",
                    borderLeft: `2px solid ${item.color}40`,
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderLeftColor = item.color;
                    e.currentTarget.style.transform = "translateX(4px)";
                    e.currentTarget.style.boxShadow = `0 0 20px ${item.color}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderLeftColor = `${item.color}40`;
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: "0.88rem", color: "#e2e8f0" }}>{item.event}</p>
                  </div>
                  <span style={{
                    fontSize: "0.75rem", fontWeight: 700,
                    background: `${item.color}15`,
                    color: item.color,
                    padding: "0.2rem 0.65rem",
                    borderRadius: 6,
                    border: `1px solid ${item.color}25`,
                    flexShrink: 0,
                  }}>{item.year}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "3rem 2rem", textAlign: "center", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(245,158,11,0.06), rgba(124,58,237,0.06))" }}>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>From academics to competitive programming</h2>
            <p style={{ color: "#64748b", marginBottom: "1.75rem", fontSize: "0.92rem" }}>These achievements reflect my commitment to continuous growth and technical excellence.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn-primary"><span>Get In Touch</span><span>→</span></Link>
              <Link href="/projects" className="btn-outline">View Projects</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
