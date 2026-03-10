export default function Experience({ t }) {
  const job = t.experience.job;
  const job2 = t.experience.job2;

  return (
    <section id="experience" style={{ padding: "120px 24px", background: "rgba(13,17,23,0.5)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <span className="section-label">{t.experience.label}</span>
        <h2 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-0.03em",
          color: "#E2E8F0", lineHeight: 1.1, marginBottom: 56
        }}>{t.experience.title}</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start" }}>
          {/* Timeline line */}
          <div style={{ position: "relative" }}>
            <div className="glass" style={{ borderRadius: 20, padding: "32px 28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18
                }}>🏢</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#E2E8F0" }}>{job.company}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{job.location}</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#4F8EF7", fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 6 }}>{job.role}</div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{job.period}</div>
            </div>
          </div>

          {/* Detail card */}
          <div className="glass" style={{ borderRadius: 20, padding: "40px 40px" }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: "linear-gradient(90deg, transparent, #4F8EF7, transparent)"
            }} />

            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: "#4F8EF7", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 16, fontWeight: 600 }}>
                {t.experience.label === "Experience" ? "Key Responsibilities" : "Missions"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {job.tasks.map((task, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00E5A0", marginTop: 7, flexShrink: 0, boxShadow: "0 0 6px rgba(0,229,160,0.5)" }} />
                    <span style={{ color: "#9CA3AF", fontSize: 14, fontFamily: "DM Sans, sans-serif", fontWeight: 300, lineHeight: 1.6 }}>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: "#4F8EF7", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 14, fontWeight: 600 }}>
                {t.experience.label === "Experience" ? "Technologies" : "Technologies"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {job.tech.map((tech) => (
                  <span key={tech} style={{
                    padding: "5px 12px", borderRadius: 6, fontSize: 12,
                    background: "rgba(79,142,247,0.09)", border: "1px solid rgba(79,142,247,0.2)",
                    color: "#4F8EF7", fontFamily: "DM Sans, sans-serif", fontWeight: 500
                  }}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>






      <div style={{ maxWidth: 1200, margin: "0 auto" }}>


        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginTop: 56 }}>
          {/* Timeline line */}
          <div style={{ position: "relative" }}>
            <div className="glass" style={{ borderRadius: 20, padding: "32px 28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18
                }}>🏢</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#E2E8F0" }}>{job2.company}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{job2.location}</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#4F8EF7", fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 6 }}>{job2.role}</div>
              <div style={{ fontSize: 12, color: "#6B7280", fontFamily: "DM Sans, sans-serif" }}>{job2.period}</div>
            </div>
          </div>

          {/* Detail card */}
          <div className="glass" style={{ borderRadius: 20, padding: "40px 40px" }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: "linear-gradient(90deg, transparent, #4F8EF7, transparent)"
            }} />

            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: "#4F8EF7", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 16, fontWeight: 600 }}>
                {t.experience.label === "Experience" ? "Key Responsibilities" : "Missions"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {job2.tasks.map((task, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00E5A0", marginTop: 7, flexShrink: 0, boxShadow: "0 0 6px rgba(0,229,160,0.5)" }} />
                    <span style={{ color: "#9CA3AF", fontSize: 14, fontFamily: "DM Sans, sans-serif", fontWeight: 300, lineHeight: 1.6 }}>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: "#4F8EF7", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 14, fontWeight: 600 }}>
                {t.experience.label === "Experience" ? "Technologies" : "Technologies"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {job2.tech.map((tech) => (
                  <span key={tech} style={{
                    padding: "5px 12px", borderRadius: 6, fontSize: 12,
                    background: "rgba(79,142,247,0.09)", border: "1px solid rgba(79,142,247,0.2)",
                    color: "#4F8EF7", fontFamily: "DM Sans, sans-serif", fontWeight: 500
                  }}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
