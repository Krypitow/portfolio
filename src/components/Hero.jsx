import { useEffect, useRef } from "react";

export default function Hero({ t }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? "79,142,247" : "0,229,160",
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(79,142,247,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden" }}>
      {/* Animated canvas bg */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }} />

      {/* Gradient overlays */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "radial-gradient(ellipse 80% 60% at 50% -5%, rgba(79,142,247,0.13) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 85% 65%, rgba(0,229,160,0.06) 0%, transparent 60%)"
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "0 24px", paddingTop: 80, width: "100%" }}>
        <div style={{ maxWidth: 760 }}>
          {/* Badge */}
          <div className="fade-in-up delay-1" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00E5A0", boxShadow: "0 0 8px #00E5A0" }} />
            <span style={{ fontSize: 12, fontWeight: 500, color: "#6B7280", letterSpacing: "0.08em", fontFamily: "DM Sans, sans-serif" }}>
              {t.hero.badge}
            </span>
          </div>

          {/* Main headline */}
          <h1 className="fade-in-up delay-2" style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(44px, 8vw, 88px)", lineHeight: 1.02,
            letterSpacing: "-0.03em", color: "#E2E8F0", marginBottom: 0
          }}>
            {t.hero.headline1}
          </h1>
          <h1 className="fade-in-up delay-3" style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(44px, 8vw, 88px)", lineHeight: 1.02,
            letterSpacing: "-0.03em", marginBottom: 32
          }}>
            <span className="gradient-text">{t.hero.headline2}</span>
          </h1>

          {/* Sub */}
          <p className="fade-in-up delay-4" style={{
            fontSize: "clamp(16px, 2.5vw, 20px)", color: "#6B7280",
            fontWeight: 300, lineHeight: 1.6, maxWidth: 520, marginBottom: 48,
            fontFamily: "DM Sans, sans-serif"
          }}>
            {t.hero.sub}
          </p>

          {/* CTAs */}
          <div className="fade-in-up delay-5" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary" style={{ textDecoration: "none" }}>
              <span>{t.hero.cta}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="btn-ghost" style={{ textDecoration: "none" }}>
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Floating badge */}
        <div className="animate-float" style={{
          position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)",
          display: "none"
        }}>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          color: "#4A5568", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          fontFamily: "DM Sans, sans-serif"
        }}>
          <span>{t.hero.scrollHint}</span>
          <div style={{
            width: 1, height: 40,
            background: "linear-gradient(180deg, #4F8EF7, transparent)"
          }} />
        </div>
      </div>
    </section>
  );
}
