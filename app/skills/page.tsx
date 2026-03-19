"use client";
import { useState, useEffect, useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const skillCategories = [
  {
    id: "languages",
    label: "Programming Languages",
    icon: "💻",
    color: "#7c3aed",
    skills: [
      { name: "Python", level: 90, desc: "Primary language for data science & ML" },
      { name: "JavaScript", level: 70, desc: "Web development & scripting" },
      { name: "C++", level: 65, desc: "Competitive programming & DSA" },
      { name: "Java", level: 60, desc: "Object-oriented programming" },
      { name: "C", level: 65, desc: "Systems programming & algorithms" },
    ],
  },
  {
    id: "data",
    label: "Data & ML",
    icon: "🤖",
    color: "#10b981",
    skills: [
      { name: "Pandas", level: 88, desc: "Data manipulation & analysis" },
      { name: "NumPy", level: 85, desc: "Numerical computing" },
      { name: "Scikit-learn", level: 80, desc: "Machine learning models" },
      { name: "Matplotlib / Seaborn", level: 82, desc: "Data visualization" },
      { name: "NLP", level: 65, desc: "Natural language processing" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    icon: "🛠️",
    color: "#f59e0b",
    skills: [
      { name: "Power BI", level: 78, desc: "Interactive business dashboards" },
      { name: "Excel", level: 82, desc: "Data analysis & pivot tables" },
      { name: "Tableau", level: 65, desc: "Data visualization platform" },
      { name: "Git / GitHub", level: 80, desc: "Version control & collaboration" },
      { name: "AWS", level: 55, desc: "Cloud computing basics" },
    ],
  },
  {
    id: "web",
    label: "Web Technologies",
    icon: "🌐",
    color: "#3b82f6",
    skills: [
      { name: "HTML", level: 80, desc: "Semantic markup" },
      { name: "CSS", level: 75, desc: "Styling & animations" },
      { name: "Flask", level: 70, desc: "Python web framework" },
    ],
  },
  {
    id: "db",
    label: "Databases",
    icon: "🗄️",
    color: "#ec4899",
    skills: [
      { name: "MySQL", level: 78, desc: "Relational database management" },
      { name: "SQL", level: 80, desc: "Database queries & optimization" },
    ],
  },
];

function SkillBar({ name, level, color, desc, animate }: { name: string; level: number; color: string; desc: string; animate: boolean }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setWidth(level), 200);
      return () => clearTimeout(timer);
    }
  }, [animate, level]);

  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
        <div>
          <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#e2e8f0" }}>{name}</span>
          <span style={{ fontSize: "0.75rem", color: "#64748b", marginLeft: "0.5rem" }}>{desc}</span>
        </div>
        <span style={{ fontSize: "0.82rem", fontWeight: 700, color: color }}>{level}%</span>
      </div>
      <div style={{
        height: 8,
        background: "rgba(255,255,255,0.05)",
        borderRadius: 99,
        overflow: "hidden",
        position: "relative",
      }}>
        <div style={{
          height: "100%",
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}aa, ${color})`,
          borderRadius: 99,
          transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          position: "relative",
          boxShadow: `0 0 10px ${color}60`,
        }}>
          <div style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 8px ${color}`,
          }} />
        </div>
      </div>
    </div>
  );
}

const techPillGroups = [
  { label: "Competitive Programming", pills: ["LeetCode 150+", "HackerRank Silver", "Rank 22,668 Weekly Contest"] },
  { label: "Soft Skills", pills: ["Analytical Thinking", "Problem Solving", "Team Collaboration", "Continuous Learning"] },
];

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("languages");
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const observerRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.id;
            if (id) setVisibleCards((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    observerRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeGroup = skillCategories.find((c) => c.id === activeCategory)!;

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      {/* Ambient blobs */}
      <div style={{ position: "fixed", top: "20%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "rgba(124,58,237,0.04)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "rgba(16,185,129,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Technical Arsenal</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              Skills &amp; <span className="gradient-text">Expertise</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 540, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              A comprehensive toolkit built across data science, machine learning, software development, and analytics.
            </p>
          </div>
        </AnimatedSection>

        {/* Category tabs */}
        <AnimatedSection delay={100}>
          <div style={{ display: "flex", gap: "0.6rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: "0.55rem 1.25rem",
                  borderRadius: 99,
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  border: activeCategory === cat.id ? `1px solid ${cat.color}60` : "1px solid rgba(255,255,255,0.06)",
                  background: activeCategory === cat.id ? `${cat.color}20` : "rgba(255,255,255,0.02)",
                  color: activeCategory === cat.id ? cat.color : "#64748b",
                  transform: activeCategory === cat.id ? "scale(1.05)" : "scale(1)",
                  boxShadow: activeCategory === cat.id ? `0 0 20px ${cat.color}20` : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Skill bars panel */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "4rem", alignItems: "start" }}>
          {/* Left: Animated bars */}
          <AnimatedSection direction="left">
            <div
              className="glass-card"
              style={{ padding: "2rem", borderTop: `2px solid ${activeGroup.color}50` }}
              ref={(el) => { if (el) observerRefs.current.set(activeGroup.id, el); }}
              data-id={activeGroup.id}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${activeGroup.color}18`,
                  border: `1px solid ${activeGroup.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.4rem",
                }}>
                  {activeGroup.icon}
                </div>
                <div>
                  <h2 style={{ fontWeight: 700, fontSize: "1.1rem", color: "#e2e8f0" }}>{activeGroup.label}</h2>
                  <p style={{ fontSize: "0.78rem", color: "#64748b" }}>{activeGroup.skills.length} skills</p>
                </div>
              </div>
              {activeGroup.skills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  color={activeGroup.color}
                  animate={visibleCards.has(activeGroup.id)}
                />
              ))}
            </div>
          </AnimatedSection>

          {/* Right: All categories overview */}
          <AnimatedSection direction="right">
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {skillCategories.map((cat, i) => (
                <div
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="glass-card"
                  style={{
                    padding: "1.2rem 1.5rem",
                    cursor: "pointer",
                    border: activeCategory === cat.id ? `1px solid ${cat.color}50` : "1px solid rgba(124,58,237,0.1)",
                    transition: "all 0.25s ease",
                    transform: activeCategory === cat.id ? "translateX(6px)" : "none",
                    boxShadow: activeCategory === cat.id ? `0 0 20px ${cat.color}15` : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (activeCategory !== cat.id) {
                      e.currentTarget.style.borderColor = `${cat.color}30`;
                      e.currentTarget.style.transform = "translateX(4px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeCategory !== cat.id) {
                      e.currentTarget.style.borderColor = "rgba(124,58,237,0.1)";
                      e.currentTarget.style.transform = "none";
                    }
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ fontSize: "1.3rem" }}>{cat.icon}</span>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: "0.88rem", color: activeCategory === cat.id ? cat.color : "#e2e8f0" }}>{cat.label}</p>
                        <p style={{ fontSize: "0.74rem", color: "#475569" }}>{cat.skills.length} technologies</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", justifyContent: "flex-end", maxWidth: 180 }}>
                      {cat.skills.slice(0, 3).map((s) => (
                        <span key={s.name} style={{
                          fontSize: "0.68rem", fontWeight: 600,
                          background: `${cat.color}15`,
                          color: cat.color,
                          padding: "0.15rem 0.5rem",
                          borderRadius: 99,
                          border: `1px solid ${cat.color}25`,
                        }}>{s.name}</span>
                      ))}
                      {cat.skills.length > 3 && (
                        <span style={{ fontSize: "0.68rem", color: "#475569", padding: "0.15rem 0.3rem" }}>+{cat.skills.length - 3}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* All skills grid */}
        <AnimatedSection>
          <div style={{ marginBottom: "2rem" }}>
            <span className="section-tag">All Skills</span>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>
              Complete <span className="gradient-text">Tech Stack</span>
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginBottom: "4rem" }}>
          {skillCategories.map((cat, i) => (
            <AnimatedSection key={cat.id} delay={i * 80} direction="scale">
              <div
                className="glass-card glow-border"
                style={{ padding: "1.6rem", height: "100%", borderTop: `2px solid ${cat.color}40` }}
                ref={(el) => { if (el) observerRefs.current.set(`grid-${cat.id}`, el); }}
                data-id={`grid-${cat.id}`}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: `${cat.color}15`,
                    border: `1px solid ${cat.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.2rem",
                  }}>
                    {cat.icon}
                  </div>
                  <h3 style={{ fontWeight: 600, fontSize: "0.88rem", color: cat.color }}>{cat.label}</h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="skill-pill"
                      title={s.desc}
                      style={{ fontSize: "0.76rem", cursor: "help" }}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Extra pills */}
        {techPillGroups.map((group, i) => (
          <AnimatedSection key={group.label} delay={i * 100}>
            <div className="glass-card" style={{ padding: "1.5rem 2rem", marginBottom: "1.25rem" }}>
              <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.85rem" }}>{group.label}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {group.pills.map((p) => (
                  <span key={p} className="skill-pill">{p}</span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "3rem 2rem", textAlign: "center", marginTop: "3rem", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(16,185,129,0.04))" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>Let&apos;s build something together</h2>
            <p style={{ color: "#64748b", marginBottom: "1.75rem", fontSize: "0.92rem" }}>Interested in my skills? Check out my projects or get in touch.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/projects" className="btn-primary"><span>View Projects</span><span>→</span></Link>
              <Link href="/contact" className="btn-outline">Hire Me</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
