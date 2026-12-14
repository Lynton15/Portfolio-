
/* =========================================
   1. IMPORTS
========================================= */

import { useEffect, useState, useCallback } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Components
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
import BlogArticle from "./components/BlogArticle";

/* =========================================
   2. GSAP PLUGIN REGISTRATION
========================================= */

gsap.registerPlugin(ScrollTrigger);


/* =========================================
   3. MAIN APP COMPONENT
========================================= */

export default function App() {

  /* -----------------------------------------
     STATE MANAGEMENT
  ----------------------------------------- */

  const location = useLocation();
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState("home");


  /* -----------------------------------------
     INTRO COMPLETION HANDLER
  ----------------------------------------- */

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);


  /* =========================================
     4. GSAP ANIMATION INITIALIZATION
  ========================================= */

  useEffect(() => {

    if (!introComplete) return;

    const ctx = gsap.context(() => {


      /* =======================================
         4.1 HOME → ABOUT STICKY TRANSITION
      ======================================= */

      const track = document.querySelector(".home-about-track");
      const hero = document.querySelector(".home-about-stage > .hero");
      const photo = document.querySelector(".hero-portrait");
      const copy = document.querySelector(".hero-copy");
      const about = document.querySelector(".home-about-stage > .about");

      if (track && hero && photo && copy && about) {

        // About Elements

        const heading = about.querySelector(".section-heading");
        const lead = about.querySelector(".about-lead");
        const columns = about.querySelector(".about-columns");
        const cards = columns?.querySelectorAll("article");


        /* ---------------------------------------
           INITIAL STATES
        --------------------------------------- */

        gsap.set(about, {
          autoAlpha: 0,
          zIndex: 3,
        });

        gsap.set(hero, {
          autoAlpha: 1,
          zIndex: 2,
        });


        /* ---------------------------------------
           HOME → ABOUT TIMELINE
        --------------------------------------- */

        const homeAbout = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.04,
            invalidateOnRefresh: true,
          },
        });


        // Home Portrait Moves Up and Right

        homeAbout.to(
          photo,
          {
            x: () => window.innerWidth * 0.55,
            y: () => -window.innerHeight * 0.8,
            rotation: 28,
            scale: 0.55,
            ease: "none",
          },
          0
        );


        // Home Text Moves Up and Left

        homeAbout.to(
          copy,
          {
            x: () => -window.innerWidth * 0.55,
            y: () => -window.innerHeight * 0.8,
            rotation: -28,
            scale: 0.55,
            ease: "none",
          },
          0
        );


        // Home Elements Disappear

        homeAbout.to(
          [photo, copy],
          {
            autoAlpha: 0,
            duration: 0.2,
          },
          0.32
        );


        // About Section Becomes Visible

        homeAbout.to(
          about,
          {
            autoAlpha: 1,
            duration: 0.2,
          },
          0.38
        );


        // Heading Expands From the Centre

        if (heading) {
          homeAbout.fromTo(
            heading,
            {
              scale: 0.12,
              autoAlpha: 0,
              transformOrigin: "center center",
            },
            {
              scale: 1,
              autoAlpha: 1,
              ease: "power3.out",
            },
            0.42
          );
        }


        // About Content Spreads From the Centre

        if (lead) {
          homeAbout.fromTo(
            lead,
            {
              x: 90,
              scale: 0.75,
              autoAlpha: 0,
              transformOrigin: "center center",
            },
            {
              x: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "power3.out",
            },
            0.58
          );
        }

        if (columns) {
          homeAbout.fromTo(
            columns,
            {
              x: -90,
              scale: 0.75,
              autoAlpha: 0,
              transformOrigin: "center center",
            },
            {
              x: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "power3.out",
            },
            0.58
          );
        }


        // Three Content Cards Reveal Outward

        if (cards?.length) {
          homeAbout.fromTo(
            cards,
            {
              y: 35,
              scale: 0.8,
              autoAlpha: 0,
              transformOrigin: "center center",
            },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              stagger: 0.09,
              ease: "power3.out",
            },
            0.68
          );
        }
      }


      /* =======================================
         4.2 GENERAL SECTION REVEAL
      ======================================= */

      gsap.utils
        .toArray(".reveal:not(.journey-column)")
        .filter(
          (element) =>
            !element.closest(".home-about-stage .about") &&
            !element.closest(".project-card") &&
            !element.closest(".blog-card")
        )
        .forEach((element) => {

          gsap.fromTo(
            element,
            {
              y: 34,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                end: "top 72%",
                scrub: 0.04,
              },
            }
          );

        });


      /* =======================================
         4.3 JOURNEY — CINEMATIC TIMELINE
      ======================================= */

      const journey = gsap.timeline({
        scrollTrigger: {
          trigger: ".journey-grid",
          start: "top 88%",
          end: "bottom 72%",
          scrub: 0.04,
        },
      });


      // Knowledge Enters From Left

      journey.fromTo(
        ".journey-column--knowledge",
        {
          x: -140,
          autoAlpha: 0,
          filter: "blur(12px)",
        },
        {
          x: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          ease: "power3.out",
          duration: 0.8,
        }
      );


      // Experience Enters From Right

      journey.fromTo(
        ".journey-column--experience",
        {
          x: 140,
          autoAlpha: 0,
          filter: "blur(12px)",
        },
        {
          x: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          ease: "power3.out",
          duration: 0.8,
        },
        "<"
      );


      // Timeline Line Draws From Centre

      journey.fromTo(
        ".journey-line-fill",
        {
          scaleY: 0,
          transformOrigin: "top center",
        },
        {
          scaleY: 1,
          ease: "none",
          duration: 1.5,
        },
        0.2
      );


      // Left Point Moves to Centre

      journey.fromTo(
        ".journey-dot--left",
        {
          x: -100,
          scale: 0.3,
          autoAlpha: 0,
        },
        {
          x: 0,
          scale: 1.5,
          autoAlpha: 1,
          ease: "back.out(2)",
          duration: 0.7,
        },
        0.3
      );


      // Right Point Moves to Centre

      journey.fromTo(
        ".journey-dot--right",
        {
          x: 100,
          scale: 0.3,
          autoAlpha: 0,
        },
        {
          x: 0,
          scale: 1.5,
          autoAlpha: 1,
          ease: "back.out(2)",
          duration: 0.7,
        },
        "<"
      );


      // Points Settle Into Place

      journey.to(
        ".journey-dot--left, .journey-dot--right",
        {
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
        }
      );


      // Knowledge Items Reveal One by One

      journey.fromTo(
        ".skill-list li",
        {
          x: -45,
          y: 20,
          autoAlpha: 0,
        },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "power2.out",
        },
        0.8
      );


      // Experience Items Reveal One by One

      journey.fromTo(
        ".experience-entry",
        {
          x: 45,
          y: 20,
          autoAlpha: 0,
        },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
        },
        "<"
      );


      /* =======================================
         4.4 PROJECT CARDS ANIMATION
      ======================================= */

      gsap.utils.toArray(".project-card").forEach((card) => {

        gsap.fromTo(
          card,
          {
            y: 100,
            rotateX: 12,
            scale: 0.88,
            autoAlpha: 0,
            filter: "blur(12px)",
            transformPerspective: 1000,
          },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 78%",
              scrub: 0.04,
            },
          }
        );

      });


      /* =======================================
         4.5 BLOG CARDS ANIMATION
      ======================================= */

      gsap.utils.toArray(".blog-card").forEach((card) => {

        gsap.fromTo(
          card,
          {
            y: 100,
            rotateX: -10,
            scale: 0.88,
            autoAlpha: 0,
            filter: "blur(12px)",
            transformPerspective: 1000,
          },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 78%",
              scrub: 0.04,
            },
          }
        );

      });


      /* =======================================
         4.6 SKATING SECTION ANIMATION
      ======================================= */

      gsap.fromTo(
        ".skating-copy, .skating-visual",
        {
          y: 28,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".skating",
            start: "top 76%",
            end: "top 52%",
            scrub: 0.04,
          },
        }
      );


      /* =======================================
         4.7 CONTACT SECTION ANIMATION
      ======================================= */

      gsap.fromTo(
        ".contact-form > *",
        {
          y: 20,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact-form",
            start: "top 82%",
            end: "top 52%",
            scrub: 0.04,
          },
        }
      );


    }); // GSAP CONTEXT ENDS HERE


    /* =========================================
       5. SCROLLTRIGGER REFRESH
    ========================================= */

    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });


    /* =========================================
       6. ACTIVE NAVIGATION
    ========================================= */

    let activeUpdateFrame = 0;

    const updateActiveSection = () => {
      activeUpdateFrame = 0;

      const track = document.querySelector(".home-about-track");
      const navbar = document.querySelector(".main-nav");
      const marker =
        (navbar?.getBoundingClientRect().bottom || 82) +
        window.innerHeight * 0.28;

      if (track) {
        const trackTop =
          track.getBoundingClientRect().top + window.scrollY;
        const trackEnd =
          trackTop + Math.max(0, track.offsetHeight - window.innerHeight);
        const trackProgress =
          trackEnd > trackTop
            ? (window.scrollY - trackTop) / (trackEnd - trackTop)
            : 0;

        if (window.scrollY < trackTop + (trackEnd - trackTop) * 0.38) {
          setActiveSection("home");
          return;
        }

        if (window.scrollY < trackEnd - 24) {
          setActiveSection("about");
          return;
        }

        if (trackProgress < 0.38) {
          setActiveSection("home");
          return;
        }
      }

      let nextSection = "about";

      ["projects", "blog", "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          nextSection = id;
        }
      });

      setActiveSection(nextSection);
    };

    const scheduleActiveUpdate = () => {
      if (activeUpdateFrame) return;
      activeUpdateFrame = requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveUpdate);
    updateActiveSection();


    /* =========================================
       7. CLEANUP
    ========================================= */

    return () => {

      cancelAnimationFrame(refreshFrame);
      cancelAnimationFrame(activeUpdateFrame);

      ctx.revert();

      window.removeEventListener("scroll", scheduleActiveUpdate);
      window.removeEventListener("resize", scheduleActiveUpdate);

    };

  }, [introComplete]);

  useEffect(() => {
    if (location.pathname.startsWith("/blogs/")) {
      setIntroComplete(true);
    }

    if (location.pathname === "/" && location.hash === "#blog") {
      requestAnimationFrame(() => {
        document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [location]);

  /* =========================================
     8. RENDER COMPONENTS
  ========================================= */

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {!introComplete && (
                <IntroAnimation onComplete={handleIntroComplete} />
              )}

              <main className="site-shell">

        {/* Navigation */}

        <Navbar activeSection={activeSection} />


        {/* Home → About Sticky Transition */}

        <div className="home-about-track">

          <div className="home-about-stage">

            <Hero />

            <About />

          </div>

        </div>


        {/* Main Portfolio Sections */}

        <Timeline />

        <Projects />

        <Blogs />

        <Skating />

        <Contact />


        {/* Footer */}

                <Footer />
              </main>
            </>
          }
        />
        <Route path="/blogs/:slug" element={<BlogArticle />} />
      </Routes>
    </>

  );

}
