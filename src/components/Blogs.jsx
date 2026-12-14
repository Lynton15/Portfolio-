import { articles } from "../data/portfolioData";

export default function Blogs() {
  return (
    <section className="blog section" id="blog">
      <header className="section-heading reveal">
        <p className="eyebrow">04 · Notes</p>
        <h2>Writing from the <em>process.</em></h2>
      </header>
      <div className="blog-grid">
        {articles.map((article, index) => (
          <article className="blog-card" key={article.title}>
            <div className={`blog-cover blog-cover--${index + 1}`}>
              <span>LY / {String(index + 1).padStart(2, "0")}</span>
            </div>
            <time>{article.date}</time>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            {article.link ? (
              <a className="project-link" href={article.link}>
                Article to add →
              </a>
            ) : (
              <span className="project-link">Article to add →</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
