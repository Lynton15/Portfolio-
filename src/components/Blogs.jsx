import { Link } from "react-router-dom";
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
              {article.image && (
                <img src={article.image} alt={article.imageAlt} loading="lazy" />
              )}
              <span>LY / {String(index + 1).padStart(2, "0")}</span>
            </div>
            <time>{article.date} · {article.readTime}</time>
            {article.category && <p className="blog-category">{article.category}</p>}
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            {article.link ? (
              <Link className="project-link" to={article.link}>
                Article to add →
              </Link>
            ) : (
              <span className="project-link">Article to add →</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
