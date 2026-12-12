import { navigation } from "../data/portfolioData";


export default function Navbar({ activeSection }) {

  function handleNavigation(event, id) {
    if (id !== "home" && id !== "about") return;

    event.preventDefault();

    const track = document.querySelector(".home-about-track");

    if (!track) return;

    const trackTop =
      track.getBoundingClientRect().top + window.scrollY;

    const maxScroll = track.offsetHeight - window.innerHeight;

    const targetScroll =
      id === "home"
        ? trackTop
        : trackTop + maxScroll * 0.48;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  }

  return (
    <nav className="main-nav" aria-label="Primary navigation">

      <a
        className="ly-mark"
        href="#home"
        aria-label="Go to home"
        onClick={(event) => handleNavigation(event, "home")}
      >
        LY
      </a>

      <div className="nav-links">
        {navigation.map((item) => (
          <a
            className={activeSection === item.id ? "is-active" : ""}
            href={`#${item.id}`}
            key={item.id}
            onClick={(event) => handleNavigation(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>

      <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="resume-link"
>
  Resume <span>↗</span>
</a>
    </nav>
  );
}