import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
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
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const context = gsap.context(() => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const mobile = window.matchMedia("(max-width: 700px)").matches;
        const opening = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: () => `+=${Math.max(
              window.innerHeight * (mobile ? 1.04 : 1.12),
              document.querySelector(".hero").offsetHeight,
            )}`,
            scrub: 1,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        opening
          .fromTo(".intro-strip--black",
            { x: "110vw", y: "-65vh", rotation: -27, scale: 0.8, autoAlpha: 0 },
            { x: "-5vw", y: "24vh", rotation: -27, scale: 1, autoAlpha: 1, duration: 0.8 },
          )
          .fromTo(".intro-strip--sand",
            { x: "115vw", y: "-72vh", rotation: -27, scale: 0.8, autoAlpha: 0 },
            { x: "0", y: "30vh", rotation: -27, scale: 1, autoAlpha: 1, duration: 0.8 },
            "<0.08",
          )
          .fromTo(".intro-strip--gold",
            { x: "120vw", y: "-79vh", rotation: -27, scale: 0.8, autoAlpha: 0 },
            { x: "5vw", y: "36vh", rotation: -27, scale: 1, autoAlpha: 1, duration: 0.8 },
            "<0.08",
          )
          .to(".intro-strip", { x: "-8vw", y: "42vh", duration: 0.65, stagger: 0.05 })
          .to(".intro-strip", { x: 0, y: 0, duration: 0.6, stagger: 0.04 })
          .to(".intro-pop", { scale: 1.65, autoAlpha: 0, duration: 0.45 })
          .to(".intro-curtain--left", { xPercent: -105, duration: 0.75 })
          .to(".intro-curtain--right", { xPercent: 105, duration: 0.75 }, "<")
          .to(".intro-scroll-cue", { autoAlpha: 0, duration: 0.2 }, "<")
          .fromTo(".hero-copy, .hero-portrait",
            { x: (index) => (index === 0 ? -42 : 42), autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 },
            "<0.12",
          )
          .to(".hero-copy", { x: "-12vw", autoAlpha: 0, duration: 0.7 })
          .to(".hero-portrait", { x: "12vw", autoAlpha: 0, duration: 0.7 }, "<")
          .to(".hero-backdrop", { autoAlpha: 0, duration: 0.7 }, "<");

        gsap.utils.toArray(".reveal:not(.journey-column)").forEach((element) => {
          gsap.fromTo(element,
            { y: 34, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                end: "top 57%",
                scrub: 0.7,
              },
            },
          );
        });

        const journey = gsap.timeline({
          scrollTrigger: {
            trigger: ".journey-grid",
            start: "top 78%",
            end: "bottom 38%",
            scrub: 0.8,
          },
        });
        journey
          .fromTo(".journey-column--knowledge",
            { x: -55, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.25 },
          )
          .fromTo(".journey-column--experience",
            { x: 55, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.25 },
            "<",
          )
          .fromTo(".journey-dot--left", { x: -58 }, { x: 0, duration: 0.35 })
          .fromTo(".journey-dot--right", { x: 58 }, { x: 0, duration: 0.35 }, "<")
          .fromTo(".journey-line-fill", { scaleY: 0 }, { scaleY: 1, duration: 0.65, transformOrigin: "top" })
          .fromTo(".skill-list li, .experience-entry",
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.8 },
            "<0.08",
          )
          .to(".journey-column", { y: -24, autoAlpha: 0.45, stagger: 0.08, duration: 0.35 });

        gsap.fromTo(".project-card",
          { y: "15vh", autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: { trigger: ".projects-grid", start: "top 82%", end: "top 28%", scrub: 0.8 },
          },
        );
        gsap.fromTo(".blog-card",
          { y: "13vh", autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: { trigger: ".blog-grid", start: "top 82%", end: "top 28%", scrub: 0.8 },
          },
        );
        gsap.fromTo(".skating-copy, .skating-visual",
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: ".skating", start: "top 76%", end: "top 34%", scrub: 0.8 },
          },
        );
        gsap.fromTo(".contact-form > *",
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: ".contact-form", start: "top 82%", end: "top 32%", scrub: 0.8 },
          },
        );
      });

      return () => motion.revert();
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
    };
  }, []);

  return (
    <>
      <main className="site-shell">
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
