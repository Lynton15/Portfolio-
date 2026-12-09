import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blogs" },
  { id: "skating", label: "Skating" },
];

const projects = [
  {
    title: "Pocket Pilot AI",
    category: "Personal finance",
    description: "A finance-tracking application for transaction records, summaries, and a clear dashboard.",
    technologies: ["React", "Flask", "SQLite"],
  },
  {
    title: "Memories+",
    category: "Personal website",
    description: "A memory-led website concept with an intimate, cinematic visual direction.",
    technologies: ["React", "CSS"],
  },
  {
    title: "CCTV System",
    category: "Home monitoring",
    description: "An evolving monitoring setup exploring camera streams, motion detection, and alerts.",
    technologies: ["Linux", "Python"],
  },
];

const articles = [
  {
    date: "Publication date",
    title: "Learning by building",
    description: "Turning a new idea into a small, concrete, working project.",
  },
  {
    date: "Publication date",
    title: "Working with APIs",
    description: "Notes on making data-driven interfaces understandable and dependable.",
  },
  {
    date: "Publication date",
    title: "A small server",
    description: "Learning systems one practical layer at a time.",
  },
];

const skills = ["React", "JavaScript", "HTML", "CSS", "Python", "Flask", "Linux", "Git", "VS Code", "Figma"];

function Intro({ onDone }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      onDone();
      return undefined;
    }

    const timeline = gsap.timeline({
      onComplete: onDone,
      defaults: { ease: "power3.inOut" },
    });
    timeline
      .from(".intro-strip--black", { x: "110vw", y: "-40vh", rotate: 18, duration: 0.8 })
      .from(".intro-strip--sand", { x: "115vw", y: "-45vh", rotate: 18, duration: 0.8 }, "<.08")
      .from(".intro-strip--gold", { x: "120vw", y: "-50vh", rotate: 18, duration: 0.8 }, "<.12")
      .to(".intro-strip", { x: "-34vw", y: "55vh", duration: 0.9, stagger: 0.08 })
      .to(".intro-strip", { x: "0", y: "0", duration: 0.7, stagger: 0.05 })
      .to(".intro-pop", { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1 })
      .to(".intro-curtain--left", { xPercent: -110, duration: 0.8 })
      .to(".intro-curtain--right", { xPercent: 110, duration: 0.8 }, "<");

    const fallback = window.setTimeout(onDone, 4200);
    return () => {
      window.clearTimeout(fallback);
      timeline.kill();
    };
  }, [onDone]);

  return (
    <div className="intro" role="presentation">
      <div className="intro-pop" aria-hidden="true">
        <div className="intro-strip intro-strip--black" />
        <div className="intro-strip intro-strip--sand" />
        <div className="intro-strip intro-strip--gold" />
      </div>
      <div className="intro-curtain intro-curtain--left" />
      <div className="intro-curtain intro-curtain--right" />
      <button className="intro-skip" type="button" onClick={onDone}>Skip intro</button>
    </div>
  );
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    if (introVisible) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from(".hero-kicker, .hero-title, .hero-subtitle, .hero-link", {
          y: 48,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        });
        gsap.from(".hero-image", {
          x: 160,
          scale: 0.94,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        gsap.utils.toArray(".reveal").forEach((element) => {
          gsap.from(element, {
            y: 55,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%", once: true },
          });
        });

        gsap.from(".project-card", {
          y: "22vh",
          opacity: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: { trigger: ".projects-grid", start: "top 78%" },
        });

        gsap.from(".blog-card", {
          y: "18vh",
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: ".blog-grid", start: "top 82%" },
        });
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      context.revert();
      observer.disconnect();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [introVisible]);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setFormStatus("Please complete every field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid email address.");
      return;
    }

    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  return (
    <>
      {introVisible && <Intro onDone={() => setIntroVisible(false)} />}
      <main className="site-shell" aria-hidden={introVisible}>
        <nav className="main-nav" aria-label="Primary navigation">
          <a className="ly-mark" href="#home" aria-label="Go to home">LY</a>
          <div className="nav-links">
            {navigation.map((item) => (
              <a
                className={activeSection === item.id ? "is-active" : ""}
                href={`#${item.id}`}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a className="resume-link" href="/resume.pdf" download>View resume</a>
        </nav>

        <section className="hero section" id="home">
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
        </section>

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

        <section className="knowledge section" aria-labelledby="knowledge-title">
          <div className="knowledge-heading reveal">
            <p className="eyebrow">02 · Journey</p>
            <h2 id="knowledge-title">Knowledge &amp; experience</h2>
          </div>
          <div className="journey-grid">
            <div className="journey-column reveal">
              <p className="journey-label">My knowledge</p>
              <ul className="skill-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
            <div className="journey-column reveal">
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

        <section className="projects section" id="projects">
          <header className="section-heading projects-heading reveal">
            <p className="eyebrow">03 · Selected work</p>
            <h2>Projects built to <em>move ideas forward.</em></h2>
          </header>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className={`project-image project-image--${index + 1}`}>
                  <span>0{index + 1}</span>
                </div>
                <p className="card-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="technology-list">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <span className="project-link">Project link to add →</span>
              </article>
            ))}
          </div>
        </section>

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
                <span className="project-link">Article to add →</span>
              </article>
            ))}
          </div>
        </section>

        <section className="skating section" id="skating">
          <div className="skating-copy reveal">
            <p className="eyebrow">05 · Skating &amp; sport</p>
            <h2>Speed.<br /><em>Discipline.</em><br />Grit.</h2>
            <p>From the track to the grind, skating has taught me focus, resilience, and the never-give-up mindset.</p>
          </div>
          <div className="skating-visual reveal" role="img" aria-label="Skating photograph placeholder">
            <span>SKATING / PHOTOGRAPH</span>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-heading reveal">
            <p className="eyebrow">06 · Contact</p>
            <h2>Let&apos;s create something <em>meaningful.</em></h2>
            <p>Have an idea, a project, or an opportunity? I&apos;d love to hear from you.</p>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <label>Name<input name="name" type="text" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" /></label>
            <label>Subject<input name="subject" type="text" /></label>
            <label>Message<textarea name="message" rows="5" /></label>
            <button type="submit">Send message <span>→</span></button>
            <p className="form-status" role="status">{formStatus}</p>
          </form>
        </section>

        <footer className="footer">
          <a className="ly-mark ly-mark--footer" href="#home">LY</a>
          <p>Developer · Innovator · Athlete</p>
          <div className="footer-links">
            <a href="https://github.com/Lynton15" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:your.email@example.com">Email</a>
          </div>
          <p>© 2026 Lynton Oreb</p>
        </footer>
      </main>
    </>
  );
}
