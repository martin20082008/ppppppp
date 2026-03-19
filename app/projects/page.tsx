"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const projects = [
  {
    title: "Predictive Analytics System",
    description: "A machine learning–based predictive system that analyzes datasets and forecasts target outcomes using regression models.",
    technologies: ["Python", "Jupyter Notebook", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"],
    highlights: [
      "Implemented Linear Regression, Decision Tree, and Random Forest models",
      "Evaluated model performance using R², MAE, and RMSE metrics",
      "Enabled data-driven forecasting improving prediction reliability",
    ],
    github: "https://github.com/Alekhyaareddy/Agricultural-Commodity-Price-Prediction-using-Machine-Learning",
    icon: "📈",
    category: "ML",
    color: "#7c3aed",
  },
  {
    title: "State Infrastructure Progress Dashboard",
    description: "A data-driven dashboard designed to track the progress of roads and bridge infrastructure projects using official government data.",
    technologies: ["Microsoft Excel", "Pivot Tables", "Charts", "Dashboards"],
    highlights: [
      "Built interactive dashboard with KPIs, pivot charts, and slicers",
      "Enabled state- and district-level infrastructure analysis",
      "Reduced manual analysis time by ~50%",
    ],
    github: "https://github.com/Alekhyaareddy/State-Infrastructure-Progress-Report",
    icon: "🏗️",
    category: "Data",
    color: "#3b82f6",
  },
  {
    title: "Quality Control Chatbot",
    description: "An AI-powered Quality Control Chatbot to automate defect detection using image recognition, improving inspection accuracy by ~40%.",
    technologies: ["Python", "Google Gemini API", "Flask", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Implemented real-time image analysis for defect detection",
      "Integrated APIs for data access and interactive chatbot interface",
      "Reduced manual reporting errors and time significantly",
    ],
    github: "https://github.com/Alekhyaareddy/Quality-Control-Chatbot-AI-Defect-Detection-",
    icon: "🤖",
    category: "AI",
    color: "#10b981",
  },
  {
    title: "Anime Recommendation System",
    description: "A data science–based recommendation system that analyzes anime datasets to generate personalized recommendations and extract insights.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SQL", "Excel", "Power BI", "Scikit-learn"],
    highlights: [
      "Performed data cleaning, preprocessing, and EDA using Python and SQL",
      "Built interactive dashboards in Power BI and Excel",
      "Achieved ~30–40% faster analysis with ML recommendation models",
    ],
    github: "https://github.com/Alekhyaareddy/Anime_EDA_and_Recommendation_System",
    icon: "🎌",
    category: "Data",
    color: "#f59e0b",
  },
];

const categories = ["All", "ML", "AI", "Data"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <main style={{ background: "#050510", minHeight: "100vh", paddingTop: "6rem" }}>
      <div style={{ position: "fixed", top: "30%", left: "5%", width: 350, height: 350, borderRadius: "50%", background: "rgba(124,58,237,0.05)", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="section-tag">My Work</span>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginTop: "0.75rem", letterSpacing: "-0.02em" }}>
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p style={{ color: "#64748b", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7, fontSize: "0.95rem" }}>
              A collection of data science, machine learning, and software development projects.
            </p>
          </div>
        </AnimatedSection>

        {/* Filter tabs */}
        <AnimatedSection delay={100}>
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginBottom: "3rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: 9999,
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  border: active === cat ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
                  background: active === cat ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                  color: active === cat ? "#a78bfa" : "#64748b",
                  transform: active === cat ? "scale(1.05)" : "scale(1)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Project grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))", gap: "1.75rem", marginBottom: "5rem" }}>
          {filtered.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 120} direction="up">
              <div
                className="glass-card"
                onMouseEnter={() => setHovered(project.title)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: "2rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  border: `1px solid ${hovered === project.title ? project.color + "50" : "rgba(124,58,237,0.15)"}`,
                  boxShadow: hovered === project.title ? `0 0 30px ${project.color}20, 0 0 60px ${project.color}08` : "none",
                  transition: "all 0.35s ease",
                  transform: hovered === project.title ? "translateY(-4px)" : "none",
                }}
              >
                {/* Header */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                    background: `${project.color}18`,
                    border: `1px solid ${project.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.5rem",
                    transition: "transform 0.3s ease",
                    transform: hovered === project.title ? "scale(1.1) rotate(5deg)" : "none",
                  }}>
                    {project.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                      <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0" }}>{project.title}</h2>
                      <span style={{ background: `${project.color}18`, color: project.color, padding: "0.15rem 0.6rem", borderRadius: 20, fontSize: "0.7rem", fontWeight: 700, border: `1px solid ${project.color}30` }}>
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{ color: "#94a3b8", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  {project.description}
                </p>

                {/* Highlights */}
                <ul style={{ listStyle: "none", marginBottom: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {project.highlights.map((h) => (
                    <li key={h} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.84rem", color: "#64748b", lineHeight: 1.5 }}>
                      <span style={{ color: project.color, marginTop: "0.15rem", flexShrink: 0 }}>▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem", flex: 1 }}>
                  {project.technologies.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                {/* GitHub link */}
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#94a3b8",
                      textDecoration: "none",
                      padding: "0.5rem 1rem",
                      borderRadius: 8,
                      border: "1px solid rgba(255,255,255,0.07)",
                      background: "rgba(255,255,255,0.02)",
                      transition: "all 0.25s ease",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.color = project.color;
                      e.currentTarget.style.borderColor = project.color + "50";
                      e.currentTarget.style.background = project.color + "12";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.color = "#94a3b8";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* GitHub profile CTA */}
        <AnimatedSection>
          <div className="glass-card" style={{ padding: "2.5rem", textAlign: "center", marginBottom: "5rem", background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(99,102,241,0.04))" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🐙</div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>More on GitHub</h2>
            <p style={{ color: "#64748b", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Explore all my repositories and open source contributions.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://github.com/Alekhyaareddy" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span>GitHub Profile</span><span>↗</span>
              </a>
              <Link href="/contact" className="btn-outline">Get in Touch</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
