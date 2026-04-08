/**
 * HeroBanner — Full-width hero section with animated content and floating particles.
 */
export default function HeroBanner({ onShopClick }) {
  // Generate random particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    size: `${2 + Math.random() * 4}px`,
    opacity: 0.1 + Math.random() * 0.3
  }));

  return (
    <section className="hero" id="hero">
      <div className="hero__overlay" />

      {/* Decorative floating particles */}
      <div className="hero__particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="hero__particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
              opacity: p.opacity
            }}
          />
        ))}
      </div>

      <div className="hero__content">
        <div className="hero__badge">✦ New Collection 2026</div>
        <h1 className="hero__title">
          Elegance Woven in <em>Tradition</em>
        </h1>
        <p className="hero__subtitle">
          Discover exquisite Sarees, Kurta Sets, Lehenga Choli, and authentic Nepali Cultural Wear — 
          handpicked for the modern South Asian woman.
        </p>
        <button className="hero__cta" onClick={onShopClick}>
          Explore Collection
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="hero__scroll-hint">Scroll to explore</div>
    </section>
  );
}
