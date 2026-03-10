import { useEffect, useRef, useState } from "react";

const skillData = {
  frontend: [
    { name: "HTML / CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Bootstrap", level: 80 },
  ],
  backend: [
    { name: "PHP", level: 75 },
    { name: "SQL", level: 70 },
    { name: "Laravel", level: 65 },
    { name: "WordPress Dev", level: 85 },
  ],
  tools: [
    { name: "Figma / UI-UX", level: 78 },
    { name: "OpenAI API", level: 70 },
    { name: "Web Performance", level: 75 },
    { name: "SEO", level: 80 },
  ],
  soft: ["Discipline", "Leadership", "Entrepreneurship", "Creative Problem Solving", "Team Work", "Adaptability"],
  soft2: ["Discipline", "Leadership", "Entrepreneurship", "Résolution créative de problèmes", "Esprit d'equipe", "Adaptabilité"],
};

function SkillBar({ name, level, delay = 0 }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTimeout(() => setWidth(level), delay); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
        <span style={{ fontSize: 13, color: "#CBD5E1", fontFamily: "DM Sans, sans-serif", fontWeight: 400 }}>{name}</span>
        <span style={{ fontSize: 12, color: "#4F8EF7", fontFamily: "Syne, sans-serif", fontWeight: 600 }}>{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function Skills({ t }) {
  const categories = [
    { key: "frontend", label: t.skills.frontend, color: "#4F8EF7" },
    { key: "backend", label: t.skills.backend, color: "#00E5A0" },
    { key: "tools", label: t.skills.tools, color: "#FF6B35" },
  ];

  return (
    <section id="skills" style={{ padding: "120px 24px", background: "rgba(13,17,23,0.5)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 64, textAlign: "center" }}>
          <span className="section-label" style={{ display: "block", textAlign: "center" }}>{t.skills.label}</span>
          <h2 style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-0.03em",
            color: "#E2E8F0", lineHeight: 1.1
          }}>{t.skills.title}</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28, marginBottom: 28 }}>
          {categories.map((cat) => (
            <div key={cat.key} className="glass glass-hover" style={{ borderRadius: 20, padding: "36px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
                <div style={{ width: 3, height: 20, background: cat.color, borderRadius: 2 }} />
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#E2E8F0", letterSpacing: "0.02em" }}>
                  {cat.label}
                </span>
              </div>
              {skillData[cat.key].map((s, i) => (
                <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
              ))}
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="glass" style={{ borderRadius: 20, padding: "36px 40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ width: 3, height: 20, background: "#9B59B6", borderRadius: 2 }} />
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#E2E8F0" }}>{t.skills.soft}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {skillData.soft.map((s) => (
              <div key={s} style={{
                padding: "10px 20px", borderRadius: 40,
                border: "1px solid rgba(155, 89, 182, 0.2)",
                background: "rgba(155, 89, 182, 0.07)",
                color: "#C084FC", fontSize: 13, fontFamily: "DM Sans, sans-serif", fontWeight: 500,
                transition: "all 0.3s", cursor: "default"
              }}
                onMouseEnter={e => { e.target.style.background = "rgba(155,89,182,0.15)"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.background = "rgba(155,89,182,0.07)"; e.target.style.transform = "none"; }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
