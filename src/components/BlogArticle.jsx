import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { blogArticles, getBlogArticle } from "../data/blogArticles";

export default function BlogArticle() {
  const { slug } = useParams();
  const article = getBlogArticle(slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [slug]);

  if (!article) {
    return (
      <main className="article-page">
        <article className="article-shell article-not-found">
          <p className="article-eyebrow">404</p>
          <h1>Article not found</h1>
          <Link className="article-back" to="/#blog">← Back to blogs</Link>
        </article>
      </main>
    );
  }

  const index = blogArticles.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? blogArticles[index - 1] : null;
  const next = index < blogArticles.length - 1 ? blogArticles[index + 1] : null;

  return (
    <main className="article-page">
      <div className="article-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <article className="article-shell">
        <header className="article-header">
          <Link className="article-back" to="/#blog">← Back to blogs</Link>
          <p className="article-eyebrow">{article.category} · {article.readTime}</p>
          <h1>{article.title}</h1>
          <p className="article-subtitle">{article.subtitle}</p>
          <time>{article.date}</time>
        </header>
        {article.image && (
          <figure className="article-cover">
            <img src={article.image} alt={article.imageAlt} />
          </figure>
        )}

        <div className="article-body">
          {article.sections.map((section, sectionIndex) => {
            if (section.type === "heading") return <h2 key={sectionIndex}>{section.text}</h2>;
            if (section.type === "code") {
              return (
                <div className="code-block" key={sectionIndex}>
                  <div className="code-label">{section.language}</div>
                  <pre><code>{section.code}</code></pre>
                </div>
              );
            }
            if (section.type === "notice") {
              return <aside className="article-note" key={sectionIndex}><p>{section.text}</p></aside>;
            }
            return <p key={sectionIndex}>{section.text}</p>;
          })}
        </div>

        <nav className="article-pagination" aria-label="Article navigation">
          {previous ? (
            <Link to={`/blogs/${previous.slug}`}>
              <span>Previous article</span>
              <strong>{previous.title}</strong>
            </Link>
          ) : <span />}
          {next ? (
            <Link className="article-next" to={`/blogs/${next.slug}`}>
              <span>Next article</span>
              <strong>{next.title}</strong>
            </Link>
          ) : <span />}
        </nav>
      </article>
    </main>
  );
}
