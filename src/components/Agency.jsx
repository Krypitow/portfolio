export default function Agency({ t }) {
  return (
    <section id="agency" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      {/* Background accent */}
      <div style={{
        position: "absolute", top: "50%", right: "-200px", transform: "translateY(-50%)",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,160,0.04) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* Left: Big visual */}
          <div>
            <div className="glass" style={{ borderRadius: 24, padding: "48px 40px", position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: "linear-gradient(90deg, transparent, #00E5A0, transparent)"
              }} />

              {/* STEEP logo area */}
              <div style={{ marginBottom: 36, textAlign: "center" }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  width: 72, height: 72, borderRadius: 20,
                  background: "linear-gradient(135deg, rgba(0,229,160,0.15), rgba(79,142,247,0.1))",
                  border: "1px solid rgba(0,229,160,0.25)", marginBottom: 20, fontSize: 28
                }}>⚡</div>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, color: "#E2E8F0", letterSpacing: "0.05em" }}>
                  STEEP
                </div>
                <div style={{ fontSize: 12, color: "#6B7280", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginTop: 4 }}>
                  Digital Agency
                </div>
              </div>

              <div className="glow-line" style={{ margin: "24px 0" }} />

              {/* Pillar tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                {t.agency.pillars.map((p, i) => (
                  <span key={i} style={{
                    padding: "8px 16px", borderRadius: 24,
                    background: i % 2 === 0 ? "rgba(0,229,160,0.08)" : "rgba(79,142,247,0.08)",
                    border: `1px solid ${i % 2 === 0 ? "rgba(0,229,160,0.2)" : "rgba(79,142,247,0.2)"}`,
                    color: i % 2 === 0 ? "#00E5A0" : "#4F8EF7",
                    fontSize: 12, fontFamily: "DM Sans, sans-serif", fontWeight: 500
                  }}>{p}</span>
                ))}
              </div>

              {/* Metrics */}
              <div className="glow-line" style={{ margin: "24px 0" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, textAlign: "center" }}>
                {[
                  { v: "2024", l: t.agency.label === "Entrepreneurship" ? "Founded" : "Fondée" },
                  { v: "100%", l: t.agency.label === "Entrepreneurship" ? "Digital Focus" : "Focus Digital" },
                ].map((m, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: "#00E5A0" }}>{m.v}</div>
                    <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <span className="section-label">{t.agency.label}</span>
            <h2 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 800,
              fontSize: "clamp(28px, 4.5vw, 46px)", letterSpacing: "-0.03em",
              color: "#E2E8F0", lineHeight: 1.1, marginBottom: 32
            }}>{t.agency.title}</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[t.agency.p1, t.agency.p2, t.agency.p3].map((p, i) => (
                <p key={i} style={{ color: "#9CA3AF", fontSize: 16, lineHeight: 1.75, fontWeight: 300, fontFamily: "DM Sans, sans-serif" }}>{p}</p>
              ))}
            </div>

            <div style={{ marginTop: 36, display: "flex", gap: 12 }}>
              <a href="#contact" className="btn-primary" style={{ textDecoration: "none" }}>
                {t.agency.label === "Entrepreneurship" ? "Work with me" : "Travailler ensemble"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
