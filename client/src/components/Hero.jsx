function Hero() {
  return (
    <section id="home" className="hero section">
      <div>
        <p className="tagline">Beauty. Confidence. Style.</p>
        <h1>Glowline Salon</h1>
        <p>
          A premium neighborhood salon for modern cuts, skin rituals, and event
          ready makeup. We blend artistry with comfort in every appointment.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#contact">
            Book Appointment
          </a>
          <a className="btn btn-ghost" href="#services">
            Explore Services
          </a>
        </div>
      </div>
      <article className="hero-highlight">
        <h2>Today Offer</h2>
        <p>Flat 20% off on Bridal Trial Packages this week.</p>
      </article>
    </section>
  );
}

export default Hero;
