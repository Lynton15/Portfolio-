import { navigation } from "../data/portfolioData";

export default function Navbar({ activeSection }) {
  return (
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
      <span className="resume-link" title="Resume PDF not configured">
        Resume - add PDF
      </span>
    </nav>
  );
}
