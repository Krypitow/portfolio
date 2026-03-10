const colorMap = {
  accent: { bg: "rgba(79,142,247,0.08)", border: "rgba(79,142,247,0.2)", text: "#4F8EF7", glow: "rgba(79,142,247,0.15)" },
  mint: { bg: "rgba(0,229,160,0.07)", border: "rgba(0,229,160,0.2)", text: "#00E5A0", glow: "rgba(0,229,160,0.12)" },
  ember: { bg: "rgba(255,107,53,0.07)", border: "rgba(255,107,53,0.2)", text: "#FF6B35", glow: "rgba(255,107,53,0.12)" },
};

const icons = {
  "Crypto Exchange Platform": "₿",
  "Conway's Game of Life": "⬜",
  "Restaurant Discovery App": "🍽",
  "WordPress AI Image Generator": "🤖",
};

export default function Projects({ t }) {
  return (
    <section id="projects" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 64 }}>
          <span className="section-label">{t.projects.label}</span>
          <h2 style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-0.03em",
            color: "#E2E8F0", lineHeight: 1.1
          }}>{t.projects.title}</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {t.projects.items.map((p, i) => {
            const c = colorMap[p.color] || colorMap.accent;
            return (
              <div
                key={i}
                className="glass glass-hover"
                style={{
                  borderRadius: 20, padding: "36px 32px",
                  position: "relative", overflow: "hidden",
                  display: "flex", flexDirection: "column",
                }}
              >
                {/* Top gradient accent */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, transparent, ${c.text}, transparent)`
                }} />

                {/* Icon */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: c.bg, border: `1px solid ${c.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, marginBottom: 24
                }}>
                  {icons[p.title] || "◻"}
                </div>

                <h3 style={{
                  fontFamily: "Syne, sans-serif", fontWeight: 700,
                  fontSize: 19, color: "#E2E8F0", marginBottom: 12, lineHeight: 1.3
                }}>{p.title}</h3>

                <p style={{
                  color: "#6B7280", fontSize: 14, lineHeight: 1.7,
                  fontFamily: "DM Sans, sans-serif", fontWeight: 300, marginBottom: 24, flex: 1
                }}>{p.desc}</p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
                  {p.tags.map((tag) => (
                    <span key={tag} style={{
                      fontSize: 11, padding: "4px 10px", borderRadius: 20,
                      background: c.bg, border: `1px solid ${c.border}`,
                      color: c.text, fontWeight: 500, letterSpacing: "0.06em",
                      fontFamily: "DM Sans, sans-serif", textTransform: "uppercase"
                    }}>{tag}</span>
                  ))}
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", gap: 10 }}>
                  {/* <button style={{
                    flex: 1, padding: "9px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    fontFamily: "Syne, sans-serif", cursor: "pointer",
                    background: c.bg, border: `1px solid ${c.border}`, color: c.text,
                    transition: "all 0.3s", letterSpacing: "0.03em"
                  }}
                    onMouseEnter={e => { e.target.style.background = `rgba(${c.text === '#4F8EF7' ? '79,142,247' : c.text === '#00E5A0' ? '0,229,160' : '255,107,53'},0.18)`; }}
                    onMouseLeave={e => { e.target.style.background = c.bg; }}
                  >
                    ↗ {t.projects.demo}
                  </button>
                  <button style={{
                    flex: 1, padding: "9px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    fontFamily: "Syne, sans-serif", cursor: "pointer",
                    background: "transparent", border: "1px solid rgba(79,142,247,0.2)", color: "#6B7280",
                    transition: "all 0.3s", letterSpacing: "0.03em"
                  }}
                    onMouseEnter={e => { e.target.style.color = "#E2E8F0"; e.target.style.borderColor = "rgba(79,142,247,0.4)"; }}
                    onMouseLeave={e => { e.target.style.color = "#6B7280"; e.target.style.borderColor = "rgba(79,142,247,0.2)"; }}
                  >
                    ⌥ {t.projects.code}
                  </button> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
