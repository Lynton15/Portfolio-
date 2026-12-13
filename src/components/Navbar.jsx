import { navigation } from "../data/portfolioData";


export default function Navbar({ activeSection }) {

  function handleNavigation(event, id) {
    event.preventDefault();

    let targetScroll = 0;
    const navbar = document.querySelector(".main-nav");
    const navbarOffset = navbar
      ? navbar.getBoundingClientRect().bottom + 18
      : 100;

    if (id === "home") {
      const track = document.querySelector(".home-about-track");
      targetScroll = track
        ? track.getBoundingClientRect().top + window.scrollY
        : 0;
    } else if (id === "about") {
      const track = document.querySelector(".home-about-track");
      if (track) {
        const trackTop =
          track.getBoundingClientRect().top + window.scrollY;
        targetScroll =
          trackTop +
          Math.max(0, track.offsetHeight - window.innerHeight);
      }
    } else {
      const section = document.getElementById(id);
      if (section) {
        targetScroll =
          section.getBoundingClientRect().top +
          window.scrollY -
          navbarOffset;
      }
    }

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