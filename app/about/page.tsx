"use client";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const education = [
  {
    school: "Lovely Professional University",
    location: "Jalandhar, Punjab",
    degree: "B.Tech in Computer Science & Engineering",
    grade: "CGPA: 7.60",
    year: "2027",
    courses: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Artificial Intelligence", "Computer Networks", "Software Engineering"],
    icon: "🎓",
  },
  {
    school: "Sri Chaitanya Junior College",
    location: "Kakinada, Andhra Pradesh",
    degree: "High School Degree",
    grade: "Percentage: 95.8%",
    year: "2023",
    courses: ["Physics", "Chemistry", "Mathematics"],
    icon: "📚",
  },
  {
    school: "Bhashyam Public School",
    location: "Kakinada, Andhra Pradesh",
    degree: "Secondary School Certificate",
    grade: "Percentage: 96%",
    year: "2021",
    courses: [],
    icon: "🏫",
  },
];

const skillGroups = [
  { category: "Programming Languages", icon: "💻", skills: ["Python", "C++", "C", "Java", "JavaScript"] },
  { category: "Web Technologies", icon: "🌐", skills: ["HTML", "CSS", "Flask"] },
  { category: "Tools & Platforms", icon: "🛠️", skills: ["Git", "GitHub", "AWS", "Excel", "Power BI", "Tableau"] },
  { category: "Data & ML", icon: "🤖", skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "NLP"] },
  { category: "Databases", icon: "🗄️", skills: ["MySQL"] },
];

const certifications = [
  { title: "GenAI Collections Strategy Simulation", issuer: "Tata Group", year: "2025", icon: "🏆", color: "#f59e0b" },
  { title: "Cloud Computing", issuer: "IIT Kharagpur via NPTEL", year: "2025", icon: "☁️", color: "#3b82f6" },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2024", icon: "📱", color: "#10b981" },
];

const achievements = [
  {
    title: "HackerRank Silver Badges",
    desc: "Python and C Language — demonstrated strong coding & problem-solving skills through HackerRank challenges.",
    icon: "🥈",
  },
  {
    title: "LeetCode Rank 22,668",
    desc: "Secured Rank 22,668 in LeetCode Weekly Contest 485 (January 2026). Solved 150+ DSA problems.",
    icon: "⚔️",
  },
];

const activities = [
  { title: "Bring AI to Work Workshop", desc: "Workshop conducted by Google through Google Workspace (2025).", icon: "🤖" },
  { title: "Hackathon Participant", desc: "Participated in a coding hackathon organized by Code Off Duty (2023).", icon: "🏁" },
];

export default function AboutPage() {
  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: "rgba(124,58,237,0.05)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "20%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "rgba(59,130,246,0.04)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span className="section-tag">Who I Am</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              About <span className="gradient-text">Me</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 560, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              Data Analyst &amp; Software Developer based in Kakinada, Andhra Pradesh, India.
            </p>
          </div>
        </AnimatedSection>

        {/* Contact strip */}
        <AnimatedSection delay={100}>
          <div className="glass-card" style={{ padding: "1.25rem 2rem", marginBottom: "3.5rem", display: "flex", flexWrap: "wrap", gap: "1.5rem", justifyContent: "center" }}>
            {[
              { icon: "📍", text: "Kakinada, Andhra Pradesh", href: null },
              { icon: "📞", text: "+91 939011272", href: "tel:+91939011272" },
              { icon: "✉️", text: "mulealekhyareddy@gmail.com", href: "mailto:mulealekhyareddy@gmail.com" },
              { icon: "💼", text: "LinkedIn", href: "https://www.linkedin.com/in/alekhyareddy0823/" },
              { icon: "🐙", text: "GitHub", href: "https://github.com/Alekhyaareddy" },
            ].map((item) =>
              item.href ? (
                <a key={item.text} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "#94a3b8", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}
                >
                  <span>{item.icon}</span><span>{item.text}</span>
                </a>
              ) : (
                <span key={item.text} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "#94a3b8" }}>
                  <span>{item.icon}</span><span>{item.text}</span>
                </span>
              )
            )}
          </div>
        </AnimatedSection>

        {/* Objective */}
        <AnimatedSection delay={150}>
          <div className="glass-card glow-border" style={{ padding: "2rem", marginBottom: "3.5rem", borderLeft: "3px solid #7c3aed" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
              <span style={{ fontSize: "1.4rem" }}>🎯</span>
              <h2 style={{ fontWeight: 700, fontSize: "1.1rem", color: "#e2e8f0" }}>Objective</h2>
            </div>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.93rem" }}>
              To secure a challenging role as a <span style={{ color: "#a78bfa" }}>Data Analyst</span> or <span style={{ color: "#a78bfa" }}>Software Developer</span> in a reputed organization where I can leverage my expertise in Python, data analysis, machine learning, and software development to deliver actionable insights and build efficient solutions. Committed to continuous learning, I strive to develop innovative, reliable, and scalable technical solutions that drive organizational success.
            </p>
          </div>
        </AnimatedSection>

        {/* Education */}
        <section style={{ marginBottom: "4rem" }}>
          <AnimatedSection>
            <div style={{ marginBottom: "2rem" }}>
              <span className="section-tag">🎓 Education</span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>Academic <span className="gradient-text">Background</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ position: "relative", paddingLeft: "2rem" }}>
            <div className="timeline-line" />
            {education.map((edu, i) => (
              <AnimatedSection key={edu.school} delay={i * 150} direction="left">
                <div style={{ position: "relative", marginBottom: "2rem" }}>
                  <div className="timeline-dot" style={{ position: "absolute", left: "-1.75rem", top: "1.25rem" }} />
                  <div className="glass-card glow-border" style={{ padding: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <div>
                        <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0" }}>{edu.school}</h3>
                        <p style={{ color: "#64748b", fontSize: "0.82rem" }}>{edu.location}</p>
                      </div>
                      <span style={{ background: "rgba(124,58,237,0.15)", color: "#a78bfa", padding: "0.25rem 0.75rem", borderRadius: 20, fontSize: "0.78rem", fontWeight: 600, height: "fit-content" }}>{edu.year}</span>
                    </div>
                    <p style={{ color: "#94a3b8", fontSize: "0.88rem", marginBottom: "0.4rem" }}>{edu.degree}</p>
                    <p style={{ color: "#10b981", fontWeight: 600, fontSize: "0.85rem", marginBottom: edu.courses.length ? "0.75rem" : 0 }}>{edu.grade}</p>
                    {edu.courses.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                        {edu.courses.map((c) => <span key={c} className="tech-tag">{c}</span>)}
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section style={{ marginBottom: "4rem" }}>
          <AnimatedSection>
            <div style={{ marginBottom: "2rem" }}>
              <span className="section-tag">🛠️ Skills</span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>Technical <span className="gradient-text">Expertise</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {skillGroups.map((group, i) => (
              <AnimatedSection key={group.category} delay={i * 100} direction="scale">
                <div className="glass-card glow-border" style={{ padding: "1.5rem", height: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "1.4rem" }}>{group.icon}</span>
                    <h3 style={{ fontWeight: 600, fontSize: "0.9rem", color: "#a78bfa" }}>{group.category}</h3>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {group.skills.map((s) => <span key={s} className="skill-pill">{s}</span>)}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section style={{ marginBottom: "4rem" }}>
          <AnimatedSection>
            <div style={{ marginBottom: "2rem" }}>
              <span className="section-tag">📜 Certifications</span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>Courses &amp; <span className="gradient-text">Certifications</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {certifications.map((cert, i) => (
              <AnimatedSection key={cert.title} delay={i * 120} direction="up">
                <div className="glass-card glow-border" style={{ padding: "1.5rem", borderTop: `2px solid ${cert.color}33`, height: "100%" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{cert.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e2e8f0", marginBottom: "0.4rem", lineHeight: 1.4 }}>{cert.title}</h3>
                  <p style={{ color: "#64748b", fontSize: "0.83rem", marginBottom: "0.75rem" }}>{cert.issuer}</p>
                  <span style={{ background: `${cert.color}18`, color: cert.color, padding: "0.2rem 0.7rem", borderRadius: 20, fontSize: "0.75rem", fontWeight: 600, border: `1px solid ${cert.color}35` }}>
                    Completed {cert.year}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section style={{ marginBottom: "4rem" }}>
          <AnimatedSection>
            <div style={{ marginBottom: "2rem" }}>
              <span className="section-tag">🏆 Achievements</span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>Key <span className="gradient-text">Accomplishments</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {achievements.map((a, i) => (
              <AnimatedSection key={a.title} delay={i * 150} direction="up">
                <div className="glass-card glow-border" style={{ padding: "1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "2.2rem", flexShrink: 0 }}>{a.icon}</span>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e2e8f0", marginBottom: "0.4rem" }}>{a.title}</h3>
                    <p style={{ color: "#64748b", fontSize: "0.84rem", lineHeight: 1.6 }}>{a.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Beyond Coding */}
        <section style={{ marginBottom: "4rem" }}>
          <AnimatedSection>
            <div style={{ marginBottom: "2rem" }}>
              <span className="section-tag">✨ Beyond Coding</span>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>When I&apos;m Not <span className="gradient-text">Coding</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {activities.map((act, i) => (
              <AnimatedSection key={act.title} delay={i * 120} direction="up">
                <div className="glass-card glow-border" style={{ padding: "1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "2rem", flexShrink: 0 }}>{act.icon}</span>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: "0.95rem", color: "#e2e8f0", marginBottom: "0.4rem" }}>{act.title}</h3>
                    <p style={{ color: "#64748b", fontSize: "0.84rem", lineHeight: 1.6 }}>{act.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "3rem 2rem", textAlign: "center", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(99,102,241,0.05))" }}>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>Want to see my work?</h2>
            <p style={{ color: "#64748b", marginBottom: "1.75rem", fontSize: "0.92rem" }}>Check out my projects or reach out to discuss opportunities.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/projects" className="btn-primary"><span>View Projects</span><span>→</span></Link>
              <Link href="/contact" className="btn-outline">Contact Me</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
