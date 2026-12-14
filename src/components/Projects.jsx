import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section className="projects section stack" id="projects">
      <header className="section-heading projects-heading reveal">
        <p className="eyebrow">03 · Selected work</p>
        <h2>
          Projects built to <em>move ideas forward.</em>
        </h2>
      </header>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            className="project-card reveal"
            key={project.title}
          >
            <div className={`project-image project-image--${index + 1}`}>
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span>0{index + 1}</span>
            </div>

            <p className="card-category">{project.category}</p>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="technology-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a
              className="project-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              View project on GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}