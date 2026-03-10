import { useState, useEffect } from "react";

export default function Navbar({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(8,11,18,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(79,142,247,0.08)" : "1px solid transparent",
        padding: "0 24px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #4F8EF7, #00E5A0)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#080B12"
          }}>R</div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#E2E8F0" }}>
            Raphaël<span style={{ color: "#4F8EF7" }}>.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="desktop-nav">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link"
              style={{ textDecoration: "none", fontSize: 14, color: "#9CA3AF", fontFamily: "DM Sans, sans-serif", fontWeight: 400, letterSpacing: "0.01em" }}>
              {l.label}
            </a>
          ))}
          {/* <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            style={{
              background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.25)",
              borderRadius: 6, padding: "5px 12px", color: "#4F8EF7",
              fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12,
              letterSpacing: "0.1em", cursor: "pointer", transition: "all 0.3s"
            }}
          >
            {t.nav.langToggle}
          </button> */}
        </div>

        {/* Mobile: lang + menu */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            style={{
              background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.25)",
              borderRadius: 6, padding: "5px 12px", color: "#4F8EF7",
              fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12,
              letterSpacing: "0.1em", cursor: "pointer"
            }}
          >
            {t.nav.langToggle}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "none" }}
            className="mobile-menu-btn"
          >
            <div style={{ width: 22, height: 2, background: "#E2E8F0", marginBottom: 5, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <div style={{ width: 22, height: 2, background: "#E2E8F0", marginBottom: 5, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: 22, height: 2, background: "#E2E8F0", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: "rgba(8,11,18,0.97)", borderTop: "1px solid rgba(79,142,247,0.1)",
          padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20
        }}>
          {links.map((l) => (
            <a key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ textDecoration: "none", color: "#9CA3AF", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 18 }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
