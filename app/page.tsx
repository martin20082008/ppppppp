"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const SplineScene = dynamic(() => import("@/components/SplineScene"), { ssr: false });

const roles = ["Data Analyst", "Software Developer", "ML Engineer", "Problem Solver"];

function TypewriterText() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    const speed = deleting ? 50 : 90;
    const pause = deleting && text === "" ? 400 : !deleting && text === current ? 1800 : speed;

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIdx((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? text.slice(0, -1) : current.slice(0, text.length + 1));
      }
    }, pause);

    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <span style={{ color: "#a78bfa" }}>
      {text}<span className="cursor-blink" style={{ borderRight: "2px solid #a78bfa", marginLeft: 2 }} />
    </span>
  );
}

const stats = [
  { label: "Projects Built", value: "4+" },
  { label: "DSA Problems", value: "150+" },
  { label: "LeetCode Rank", value: "22,668" },
  { label: "CGPA", value: "7.60" },
];

const quickSkills = ["Python", "Machine Learning", "Data Analysis", "SQL", "Power BI", "JavaScript"];

export default function Home() {
  return (
    <main style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      {/* Spline 3D Background */}
      <SplineScene />

      {/* Dark overlay for readability */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(135deg, rgba(5,5,16,0.75) 0%, rgba(5,5,16,0.45) 50%, rgba(5,5,16,0.7) 100%)"
      }} />

      {/* Hero content */}
      <div style={{
        position: "relative", zIndex: 2,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 1.5rem",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", paddingTop: "5rem" }}>
          <div style={{ maxWidth: 680 }}>
            {/* Badge */}
            <AnimatedSection delay={0}>
              <div style={{ marginBottom: "1.5rem" }}>
                <span className="section-tag">
                  👋 Available for opportunities
                </span>
              </div>
            </AnimatedSection>

            {/* Name */}
            <AnimatedSection delay={100}>
              <h1 style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                marginBottom: "0.5rem",
              }}>
                <span style={{ color: "#e2e8f0" }}>Muli</span>{" "}
                <span className="gradient-text">Alekhya</span>
              </h1>
            </AnimatedSection>

            {/* Typewriter role */}
            <AnimatedSection delay={200}>
              <h2 style={{
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                fontWeight: 500,
                color: "#94a3b8",
                marginBottom: "1.5rem",
                height: "2rem",
              }}>
                <TypewriterText />
              </h2>
            </AnimatedSection>

            {/* Objective snippet */}
            <AnimatedSection delay={300}>
              <p style={{
                fontSize: "1rem",
                color: "#94a3b8",
                lineHeight: 1.7,
                maxWidth: 560,
                marginBottom: "2rem",
              }}>
                Leveraging expertise in Python, data analysis & machine learning to deliver
                actionable insights and build efficient solutions. Currently pursuing B.Tech
                at Lovely Professional University.
              </p>
            </AnimatedSection>

            {/* Quick skill pills */}
            <AnimatedSection delay={400}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.5rem" }}>
                {quickSkills.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection delay={500}>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link href="/projects" className="btn-primary">
                  <span>View Projects</span>
                  <span>→</span>
                </Link>
                <Link href="/contact" className="btn-outline">
                  <span>Contact Me</span>
                </Link>
                <a
                  href="https://github.com/Alekhyaareddy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  GitHub ↗
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Stats row */}
          <AnimatedSection delay={600}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "1rem",
              maxWidth: 680,
              marginTop: "4rem",
            }}>
              {stats.map((s) => (
                <div key={s.label} className="glass-card glow-border" style={{ padding: "1rem", textAlign: "center" }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#a78bfa" }}>{s.value}</div>
                  <div style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 500, marginTop: "0.2rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Scroll cue */}
          <AnimatedSection delay={800}>
            <div style={{ marginTop: "3rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{
                width: 1, height: 40,
                background: "linear-gradient(180deg, transparent, #7c3aed)",
                margin: "0 auto 0 0",
              }} />
              <span style={{ fontSize: "0.75rem", color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase" }}>Scroll to explore</span>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Section preview below fold */}
      <div style={{ position: "relative", zIndex: 2, background: "#050510", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="section-tag">Quick Overview</span>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700, marginTop: "0.5rem", color: "#e2e8f0" }}>
                What I <span className="gradient-text">Bring to the Table</span>
              </h2>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                icon: "🧠",
                title: "Machine Learning",
                desc: "Predictive analytics, regression models, recommendation systems with Scikit-learn, Pandas & NumPy.",
              },
              {
                icon: "📊",
                title: "Data Analytics",
                desc: "Interactive dashboards in Power BI & Excel, EDA, data cleaning and business intelligence.",
              },
              {
                icon: "🌐",
                title: "Web Development",
                desc: "Full-stack development using Python/Flask, HTML, CSS, JavaScript with real-world deployments.",
              },
              {
                icon: "⚡",
                title: "Problem Solving",
                desc: "150+ DSA problems solved, HackerRank Silver Badges in Python & C, active on LeetCode.",
              },
            ].map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 100} direction="up">
                <div className="glass-card glow-border" style={{ padding: "1.75rem", height: "100%" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{card.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0", marginBottom: "0.5rem" }}>{card.title}</h3>
                  <p style={{ fontSize: "0.87rem", color: "#64748b", lineHeight: 1.65 }}>{card.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={400}>
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <Link href="/about" className="btn-outline">
                View Full Profile →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </main>
  );
}
