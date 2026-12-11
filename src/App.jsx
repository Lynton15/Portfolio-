import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import IntroAnimation from "./components/IntroAnimation";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Blogs from "./components/Blogs";
import Skating from "./components/Skating";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { navigation } from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introVisible, setIntroVisible] = useState(
    () => sessionStorage.getItem("lynton-intro-complete") !== "true",
  );
  const [activeSection, setActiveSection] = useState("home");

  function finishIntro() {
    sessionStorage.setItem("lynton-intro-complete", "true");
    setIntroVisible(false);
  }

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

  return (
    <>
      {introVisible && <IntroAnimation onDone={finishIntro} />}
      <main className="site-shell" aria-hidden={introVisible}>
        <Navbar activeSection={activeSection} />
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Blogs />
        <Skating />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
