export default function Contact({ t }) {
  const links = [
    {
      icon: "✉",
      label: t.contact.email,
      sub: "raphael@steepagency.com",
      href: "mailto:raphael@steepagency.com",
      color: "#4F8EF7",
      bg: "rgba(79,142,247,0.08)",
      border: "rgba(79,142,247,0.2)"
    },
    {
      icon: "in",
      label: t.contact.linkedin,
      sub: "linkedin.com/in/raphael-ripoteau",
      href: "https://www.linkedin.com/in/raphael-ripoteau/",
      color: "#00E5A0",
      bg: "rgba(0,229,160,0.08)",
      border: "rgba(0,229,160,0.2)"
    },
    {
      icon: "⌥",
      label: t.contact.github,
      sub: "github.com/Krypitow",
      href: "https://github.com/Krypitow",
      color: "#FF6B35",
      bg: "rgba(255,107,53,0.08)",
      border: "rgba(255,107,53,0.2)"
    },
  ];

  return (
    <section id="contact" style={{ padding: "120px 24px 80px", position: "relative" }}>
      {/* Top gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent, rgba(79,142,247,0.3), rgba(0,229,160,0.3), transparent)"
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <span className="section-label" style={{ display: "block", textAlign: "center" }}>{t.contact.label}</span>
        <h2 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          fontSize: "clamp(36px, 7vw, 72px)", letterSpacing: "-0.04em",
          lineHeight: 1.05, marginBottom: 20
        }}>
          <span className="gradient-text">{t.contact.title}</span>
        </h2>
        <p style={{ color: "#6B7280", fontSize: 17, fontWeight: 300, fontFamily: "DM Sans, sans-serif", lineHeight: 1.6, marginBottom: 60 }}>
          {t.contact.sub}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 60 }}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover"
              style={{
                borderRadius: 20, padding: "36px 28px", textDecoration: "none",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 12
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: link.bg, border: `1px solid ${link.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: link.icon === "in" ? 16 : 22, color: link.color,
                fontFamily: "Syne, sans-serif", fontWeight: 800
              }}>
                {link.icon}
              </div>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#E2E8F0" }}>{link.label}</div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{link.sub}</div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="glow-line" style={{ marginBottom: 36 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontSize: 13, color: "#4A5568", fontFamily: "DM Sans, sans-serif" }}>{t.footer.copy}</span>
          {/* <span style={{ fontSize: 13, color: "#4A5568", fontFamily: "DM Sans, sans-serif" }}>
            {t.footer.built} <span style={{ color: "#4F8EF7" }}>♥</span>
          </span> */}
        </div>
      </div>
    </section>
  );
}
