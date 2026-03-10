export default function About({ t }) {
  const stats = [
    { value: "10+", label: t.about.stat1 },
    { value: "3+", label: t.about.stat2 },
    { value: "15+", label: t.about.stat3 },
    { value: "1", label: t.about.stat4 },
    
  ];

  return (
    <section id="about" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          
          {/* Left: Text */}
          <div>
            <span className="section-label">{t.about.label}</span>
            <h2 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 800,
              fontSize: "clamp(32px, 5vw, 52px)", lineHeight: 1.1,
              letterSpacing: "-0.03em", color: "#E2E8F0", marginBottom: 32
            }}>
              {t.about.title}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[t.about.p1, t.about.p2, t.about.p3].map((p, i) => (
                <p key={i} style={{
                  color: "#9CA3AF", fontSize: 16, lineHeight: 1.75,
                  fontWeight: 300, fontFamily: "DM Sans, sans-serif"
                }}>{p}</p>
              ))}
            </div>

            {/* Hockey badge */}
            <div style={{ marginTop: 36, display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 8, background: "rgba(255,107,53,0.07)", border: "1px solid rgba(255,107,53,0.18)" }}>
              <span style={{ fontSize: 20 }}>🏒</span>
              <span style={{ fontSize: 13, color: "#FF6B35", fontFamily: "DM Sans, sans-serif", fontWeight: 500 }}>
                {t.about.label === "About" ? "Former high-level ice hockey player" : "Ancien hockeyeur de haut niveau"}
              </span>
            </div>
          </div>

          {/* Right: Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {stats.map((s, i) => (
              <div key={i} className="glass glass-hover" style={{ borderRadius: 16, padding: "32px 24px", textAlign: "center" }}>
                <div style={{
                  fontFamily: "Syne, sans-serif", fontWeight: 800,
                  fontSize: 48, lineHeight: 1, marginBottom: 12,
                  background: i % 2 === 0 ? "linear-gradient(135deg, #4F8EF7, #00E5A0)" : "linear-gradient(135deg, #00E5A0, #4F8EF7)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}>
                  {s.value}
                </div>
                <div style={{ color: "#6B7280", fontSize: 13, fontFamily: "DM Sans, sans-serif", lineHeight: 1.5, whiteSpace: "pre-line" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
