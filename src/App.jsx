import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

const navigation = [
  { id: "about", label: "About", x: "27%", y: "25%" },
  { id: "projects", label: "Projects", x: "73%", y: "25%" },
  { id: "blog", label: "Blog", x: "14%", y: "51%" },
  { id: "experience", label: "Experience", x: "86%", y: "51%" },
  { id: "skills", label: "Skills", x: "28%", y: "78%" },
  { id: "contact", label: "Contact", x: "72%", y: "78%" },
];

const projects = [
  {
    name: "Pocket Pilot AI",
    category: "Personal finance",
    description:
      "A finance-tracking application built around transaction records, summaries, and a clear dashboard.",
    technologies: ["React", "Flask", "SQLite"],
    artwork: "pocket",
  },
  {
    name: "Memories+",
    category: "Personal website",
    description:
      "A cinematic, memory-led website concept with a quiet, intimate visual direction.",
    technologies: ["React", "CSS"],
    artwork: "memories",
  },
  {
    name: "CCTV System",
    category: "Home monitoring",
    description:
      "An evolving monitoring setup exploring motion detection, camera streams, and useful alerts.",
    technologies: ["Linux", "Python"],
    artwork: "cctv",
  },
];

const articles = [
  {
    date: "Publication date to add",
    title: "Learning by building",
    introduction:
      "A practical note on turning a new idea into a small, working project.",
    paragraphs: [
      "A project becomes easier to approach when the first goal is small and concrete. Decide what the simplest useful version should do, then give that version a clear beginning and end.",
      "Build one piece at a time. Make it work, try it with a few realistic examples, and notice what is confusing or missing. A small working result is easier to learn from than a large plan that has not been tested.",
      "Keep a short record of the decisions and questions that come up. That makes the next change more deliberate, and gives the project a useful trail of how it developed.",
    ],
  },
  {
    date: "Publication date to add",
    title: "Working with APIs",
    introduction:
      "Notes on making data-driven interfaces understandable and dependable.",
    paragraphs: [
      "An interface that depends on a request has more than one state. It may be waiting, it may have useful data, or it may need to explain that something went wrong. Making those states visible helps the whole experience feel considered.",
      "Start with the shape of the data and the task it needs to support. Keep the display focused, provide a useful empty state, and make errors clear enough that someone knows what they can do next.",
      "Treat the request and the presentation as separate concerns where practical. That makes it easier to change how data is fetched without losing sight of what the person using the page needs.",
    ],
  },
  {
    date: "Publication date to add",
    title: "A small server, a big learning curve",
    introduction:
      "A short editorial note about learning systems one useful layer at a time.",
    paragraphs: [
      "A server project can introduce many ideas at once: the machine, the network, the service, and the way to observe whether it is working. Choosing one purpose for the system keeps those layers easier to understand.",
      "Work through the setup in small steps and write down what each step changes. When something behaves differently than expected, that record helps narrow down where to look.",
      "Reliable operation is part of the project, too. Monitoring, updates, and backups are useful habits to learn alongside getting the first version running.",
    ],
  },
];

const experience = [
  {
    date: "CURRENT",
    title: "Independent learning",
    detail:
      "Learning through practical projects, with a focus on frontend development, APIs, and backend fundamentals.",
  },
  {
    date: "ONGOING",
    title: "Technical exploration",
    detail:
      "Exploring Linux, server administration, networking, and small automation projects.",
  },
];

const skillGroups = [
  { label: "FRONTEND", skills: ["React", "JavaScript", "HTML", "CSS"] },
  { label: "DEVELOPMENT", skills: ["Python", "Flask"] },
  { label: "TOOLS", skills: ["Linux", "Git", "VS Code", "Figma"] },
];

const contact = {
  email: "your.email@example.com",
  github: "https://github.com/Lynton15",
  linkedin: "https://www.linkedin.com/",
};

function SocialIcon({ type }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.78 2.02 3.37 1.44.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.62 5.25-5.11 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.2 3.3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.6v11.6H3.4V9Zm5.8 0h3.4v1.6h.05c.48-.91 1.65-1.87 3.4-1.87 3.64 0 4.32 2.4 4.32 5.52v6.35h-3.6v-5.63c0-1.34-.02-3.06-1.87-3.06s-2.16 1.46-2.16 2.97v5.72H9.2V9Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5.5h18v13H3v-13Zm1.5 1.4 7.5 5.7 7.5-5.7" />
    </svg>
  );
}

function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social links">
      <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
        <SocialIcon type="github" />
      </a>
      <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
        <SocialIcon type="linkedin" />
      </a>
      <a href={`mailto:${contact.email}`} aria-label="Email" title="Email">
        <SocialIcon type="mail" />
      </a>
    </aside>
  );
}

function PreviewArtwork({ section }) {
  return (
    <span className={`preview-art preview-art--${section}`} aria-hidden="true">
      <span className="preview-mark" />
      <span className="preview-line preview-line--one" />
      <span className="preview-line preview-line--two" />
      <span className="preview-line preview-line--three" />
    </span>
  );
}

function Portrait() {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className="portrait-frame">
      <div className="portrait-mat">
        {imageAvailable ? (
          <img
            className="portrait-image"
            src="/portrait.jpg"
            alt="Portrait of Lynton"
            onError={() => setImageAvailable(false)}
          />
        ) : (
          <div className="portrait-placeholder">
            <span className="portrait-monogram">L.</span>
            <span className="portrait-caption">PORTRAIT</span>
            <span className="portrait-instruction">ADD public/portrait.jpg</span>
          </div>
        )}
      </div>
      <span className="portrait-edition">FIG. 01 — LYNTON</span>
    </div>
  );
}

function AboutContent() {
  return (
    <div className="note-copy about-note-content">
      <p className="note-lead">
        Hello, I’m Lynton — a developer in progress, interested in making useful
        digital experiences and understanding how they work from the inside out.
      </p>
      <div className="note-columns">
        <section>
          <h3>Interests</h3>
          <p>
            I’m especially interested in frontend development, APIs, Python,
            Linux, and the details that make a digital experience feel clear.
          </p>
        </section>
        <section>
          <h3>Learning &amp; making</h3>
          <p>
            I learn by building, experimenting, and working through practical
            problems one step at a time. Curiosity and steady improvement guide
            my approach.
          </p>
        </section>
        <section>
          <h3>Looking ahead</h3>
          <p>
            My goal is to keep growing as a developer and make thoughtful,
            useful work while strengthening my understanding of the systems
            behind it.
          </p>
        </section>
      </div>
    </div>
  );
}

function ProjectsContent() {
  return (
    <div className="project-notes">
      {projects.map((project, index) => (
        <article className="project-note" key={project.name}>
          <div
            className={`project-artwork project-artwork--${project.artwork}`}
            role="img"
            aria-label={`Illustrative visual for ${project.name}`}
          >
            <span className="artwork-window">
              <span className="artwork-detail artwork-detail--one" />
              <span className="artwork-detail artwork-detail--two" />
              <span className="artwork-detail artwork-detail--three" />
            </span>
          </div>
          <span className="project-note-number">0{index + 1}</span>
          <div className="project-note-copy">
            <p className="note-kicker">{project.category}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-technologies" aria-label="Technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <span className="project-unavailable">Project link to add</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function BlogContent({ selectedArticle, onSelectArticle }) {
  const article = articles[selectedArticle];

  return (
    <div className="blog-notes">
      <nav className="blog-index" aria-label="Blog notes">
        {articles.map((item, index) => (
          <button
            className={index === selectedArticle ? "is-selected" : ""}
            type="button"
            key={item.title}
            onClick={() => onSelectArticle(index)}
            aria-pressed={index === selectedArticle}
          >
            <span className="blog-index-number">0{index + 1}</span>
            <span>{item.title}</span>
          </button>
        ))}
      </nav>
      <article className="blog-article" key={article.title}>
        <p className="note-kicker">{article.date}</p>
        <h3>{article.title}</h3>
        <p className="blog-introduction">{article.introduction}</p>
        <div className="article-body">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}

function ExperienceContent() {
  return (
    <div className="experience-notes">
      <p className="note-lead">
        A growing practice shaped by projects, curiosity, and continued learning.
      </p>
      <div className="timeline">
        {experience.map((item, index) => (
          <article className="timeline-entry" key={item.title}>
            <span className="timeline-date">{item.date}</span>
            <span className="timeline-index">0{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="editable-note">
        Add or edit your roles, projects, and dates in the experience list in{" "}
        <code>App.jsx</code>.
      </p>
    </div>
  );
}

function SkillsContent() {
  return (
    <div className="skills-notes">
      <p className="note-lead">
        A growing toolkit, shaped by practice and the things I’m building.
      </p>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="contact-notes">
      <p className="note-lead">
        Have an idea, an opportunity, or a question? I’d be happy to hear from you.
      </p>
      <div className="contact-details">
        <a href={`mailto:${contact.email}`}>
          <span>Email</span>
          <strong>{contact.email}</strong>
          <span aria-hidden="true">↗</span>
        </a>
        <a href={contact.github} target="_blank" rel="noreferrer">
          <span>GitHub</span>
          <strong>Lynton15</strong>
          <span aria-hidden="true">↗</span>
        </a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">
          <span>LinkedIn</span>
          <strong>View LinkedIn</strong>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="editable-note">
        Update your email and profile links in the <code>contact</code> object in{" "}
        <code>App.jsx</code>.
      </p>
    </div>
  );
}

function Notepaper({ section, onClose }) {
  const [selectedArticle, setSelectedArticle] = useState(0);
  const closeButtonRef = useRef(null);
  const selectedNavigation = navigation.find((item) => item.id === section);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  let content;
  switch (section) {
    case "about":
      content = <AboutContent />;
      break;
    case "projects":
      content = <ProjectsContent />;
      break;
    case "blog":
      content = (
        <BlogContent
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
      );
      break;
    case "experience":
      content = <ExperienceContent />;
      break;
    case "skills":
      content = <SkillsContent />;
      break;
    case "contact":
      content = <ContactContent />;
      break;
    default:
      content = null;
  }

  return (
    <div className="paper-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="notepaper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notepaper-title"
      >
        <button
          className="paper-close"
          type="button"
          onClick={onClose}
          aria-label="Close notepaper"
          title="Close"
          ref={closeButtonRef}
        >
          <span aria-hidden="true">×</span>
        </button>
        <header className="paper-heading">
          <p className="paper-overline">LYNTON — PERSONAL NOTES</p>
          <h2 id="notepaper-title">{selectedNavigation?.label}</h2>
          <span className="paper-rule" />
        </header>
        <div className="paper-content">{content}</div>
        <footer className="paper-footer">
          <span>AN OPEN NOTEBOOK</span>
          <span>{selectedNavigation?.label?.toUpperCase()} / 06</span>
        </footer>
      </section>
    </div>
  );
}

export default function App() {
  const [openSection, setOpenSection] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const activeNavigationRef = useRef(null);
  const closeTimerRef = useRef(null);

  const closeNotepaper = useCallback(() => {
    if (!openSection || closeTimerRef.current !== null) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setOpenSection(null);
      setIsClosing(false);
      activeNavigationRef.current?.focus();
    }, 360);
  }, [openSection]);

  useEffect(() => {
    if (!openSection) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeNotepaper();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(closeTimerRef.current);
    };
  }, [closeNotepaper, openSection]);

  function openNotepaper(section, event) {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
    activeNavigationRef.current = event.currentTarget;
    setIsClosing(false);
    setOpenSection(section);
  }

  return (
    <main className="site-shell">
      <section className="home-stage" aria-label="Lynton's portfolio">
        <header className="stage-header">
          <a className="wordmark" href="#home" aria-label="Lynton portfolio home">
            L<span>.</span>
          </a>
          <span className="stage-edition">PORTFOLIO / 2026</span>
        </header>

        <div className="portrait-stage" id="home">
          <Portrait />
        </div>

        <nav className="floating-nav" aria-label="Portfolio sections">
          {navigation.map((item, index) => (
            <button
              className={`floating-link floating-link--${item.id}`}
              style={{ "--x": item.x, "--y": item.y }}
              type="button"
              key={item.id}
              onClick={(event) => openNotepaper(item.id, event)}
              aria-haspopup="dialog"
              aria-label={`Open ${item.label}`}
            >
              <span className="floating-index">0{index + 1}</span>
              <span className="floating-label">{item.label}</span>
              <span className="hover-preview" aria-hidden="true">
                <PreviewArtwork section={item.id} />
                <span className="preview-caption">{item.label}</span>
              </span>
            </button>
          ))}
        </nav>

        <footer className="stage-footer">
          <span>BUILD · LEARN · CREATE</span>
          <span>SELECT A NOTE TO OPEN</span>
        </footer>
      </section>

      <SocialRail />

      {openSection && (
        <div className={isClosing ? "paper-layer is-closing" : "paper-layer"}>
          <Notepaper section={openSection} onClose={closeNotepaper} />
        </div>
      )}
    </main>
  );
}
