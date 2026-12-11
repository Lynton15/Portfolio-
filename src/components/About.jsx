export default function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading reveal">
        <p className="eyebrow">01 · About</p>
        <h2>I learn by making, <em>testing,</em> and improving.</h2>
      </div>
      <div className="about-grid">
        <p className="about-lead reveal">
          Hello, I’m Lynton — a developer in progress interested in useful digital experiences and understanding how they work from the inside out.
        </p>
        <div className="about-columns reveal">
          <article>
            <span>01</span>
            <h3>Interests</h3>
            <p>Frontend development, APIs, Python, Linux, and the details that make a digital experience feel clear.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Learning</h3>
            <p>I build, experiment, and work through practical problems one step at a time.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Looking ahead</h3>
            <p>My goal is to keep growing as a developer and make thoughtful, useful work.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
