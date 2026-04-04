function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-badge">
          <span className="dot"></span>
          SDU Capstone Project · 2024–2025
        </div>

        <h1>
          Stop Wasting.<br />
          <em>Start Saving.</em>
        </h1>

        <p className="hero-desc">
          WasteLess connects stores with customers —
          listing near-expiry food at discounted prices.
          Less waste. More savings. Better planet.
        </p>

        <div className="hero-actions">
          <a href="#" className="btn-primary">
            View on GitHub →
          </a>

          <a href="#features" className="btn-ghost">
            Explore Features
          </a>
        </div>

      </div>

    </section>
  );
}

export default Hero;