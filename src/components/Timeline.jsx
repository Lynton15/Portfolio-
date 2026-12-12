import { skills } from "../data/portfolioData";

export default function Timeline() {
  return (
    <section className="knowledge section" aria-labelledby="knowledge-title">
      <div className="knowledge-heading reveal">
        <p className="eyebrow">02 · Journey</p>
        <h2 id="knowledge-title">Knowledge &amp; experience</h2>
      </div>
      <div className="journey-grid">
        <div className="journey-track" aria-hidden="true">
          <span className="journey-line-fill" />
          <span className="journey-dot journey-dot--left" />
          <span className="journey-dot journey-dot--right" />
        </div>
        <div className="journey-column journey-column--knowledge">
          <p className="journey-label">My knowledge</p>
          <ul className="skill-list">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
        <div className="journey-column journey-column--experience">
          <p className="journey-label">Experience</p>
          <article className="experience-entry">
            <time>Current</time>
            <h3>Independent learning</h3>
            <p>Practical projects focused on frontend development, APIs, and backend fundamentals.</p>
          </article>
          <article className="experience-entry">
            <time>Ongoing</time>
            <h3>Technical exploration</h3>
            <p>Linux, server administration, networking, and small automation projects.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
