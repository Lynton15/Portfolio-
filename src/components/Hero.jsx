import IntroAnimation from "./IntroAnimation";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-copy">
        <p className="hero-kicker">Lynton Oreb · Portfolio</p>
        <h1 className="hero-title">Building a smarter <em>tomorrow.</em></h1>
        <p className="hero-subtitle">Developer. Innovator. Athlete.</p>
        <a className="hero-link" href="#about">Explore my journey <span>→</span></a>
      </div>
      <figure className="hero-portrait">
        <img
          className="hero-image"
          src="/previews/lynton_oreb.jpeg"
          alt="Portrait of Lynton Oreb"
        />
      </figure>
      <IntroAnimation />
    </section>
  );
}
