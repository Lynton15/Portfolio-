
export default function Hero() {
  return (
    <section className="hero section" id="home">

      <div className="hero-backdrop" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-kicker">
          Lynton Oreb · Portfolio
        </p>

        <h1 className="hero-title">
          Building a smarter <em>tomorrow.</em>
        </h1>

        <p className="hero-subtitle">
          Developer. Innovator. Athlete.
        </p>

        <a className="hero-link" href="#about">
          Explore my journey <span>→</span>
        </a>
      </div>

     <figure className="hero-portrait">
  <div className="portrait-backplate">
    <span className="portrait-strip portrait-strip--black" />
    <span className="portrait-strip portrait-strip--sand" />
    <span className="portrait-strip portrait-strip--gold" />
  </div>

  <div className="portrait-frame">
    <img
      className="hero-image"
      src="/previews/lynton_oreb.jpeg"
      alt="Portrait of Lynton Oreb"
    />
  </div>
</figure>

    </section>
  );
}