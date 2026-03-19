"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(5, 5, 16, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.15)" : "none",
        padding: "0.8rem 0",
      }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
          <span style={{
            fontSize: "1.3rem",
            fontWeight: 800,
            background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}>
            MA<span style={{ WebkitTextFillColor: "#7c3aed" }}>.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "0.15rem", alignItems: "center" }} className="hidden-mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                padding: "0.4rem 0.75rem",
                borderRadius: 8,
                fontSize: "0.82rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.2s ease",
                color: pathname === l.href ? "#a78bfa" : "#94a3b8",
                background: pathname === l.href ? "rgba(124,58,237,0.12)" : "transparent",
                border: pathname === l.href ? "1px solid rgba(124,58,237,0.25)" : "1px solid transparent",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (pathname !== l.href) {
                  (e.currentTarget as HTMLElement).style.color = "#e2e8f0";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                }
              }}
              onMouseLeave={(e) => {
                if (pathname !== l.href) {
                  (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/Alekhyaareddy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "0.4rem 1rem", fontSize: "0.8rem", borderRadius: 8, marginLeft: "0.5rem" }}
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: 8,
            padding: "0.4rem 0.6rem",
            cursor: "pointer",
            color: "#a78bfa",
            fontSize: "1.1rem",
            display: "none",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: "rgba(5,5,16,0.98)",
          borderTop: "1px solid rgba(124,58,237,0.15)",
          padding: "1rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
          maxHeight: "80vh",
          overflowY: "auto",
        }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                padding: "0.7rem 1rem",
                borderRadius: 8,
                fontSize: "0.92rem",
                fontWeight: 500,
                textDecoration: "none",
                color: pathname === l.href ? "#a78bfa" : "#94a3b8",
                background: pathname === l.href ? "rgba(124,58,237,0.12)" : "transparent",
                borderLeft: pathname === l.href ? "2px solid #7c3aed" : "2px solid transparent",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/Alekhyaareddy"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: "0.5rem", padding: "0.7rem 1rem", borderRadius: 8, fontSize: "0.92rem", fontWeight: 600, textDecoration: "none", color: "#a78bfa", background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", textAlign: "center" }}
          >
            GitHub ↗
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
