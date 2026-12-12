import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/intro.css";

export default function IntroAnimation({ onComplete }) {
  const introRef = useRef(null);
  const timelineRef = useRef(null);
  const completedRef = useRef(false);

  useLayoutEffect(() => {
    const intro = introRef.current;
    const photo = document.querySelector(".hero-portrait");
    const text = document.querySelector(".hero-copy");

    if (!intro || !photo || !text) {
      onComplete?.();
      return;
    }

    const bands = intro.querySelectorAll(".intro-band");
    const flows = intro.querySelectorAll(".intro-flow");
    const leftHalf = intro.querySelector(".intro-half--left");
    const rightHalf = intro.querySelector(".intro-half--right");
    const cover = intro.querySelector(".intro-cover");

    const ctx = gsap.context(() => {
      // Calculate the portrait's exact center starting position.
      const bounds = photo.getBoundingClientRect();

      const centerX =
        window.innerWidth / 2 -
        (bounds.left + bounds.width / 2);

      const centerY =
        window.innerHeight / 2 -
        (bounds.top + bounds.height / 2);

      // Set initial hero positions.
      gsap.set(photo, {
        x: centerX,
        y: centerY,
        scale: 1.12,
        autoAlpha: 1,
        transformOrigin: "center center",
      });

      gsap.set(text, {
        x: -window.innerWidth * 0.18,
        autoAlpha: 0,
      });

      // Initial intro state.
      gsap.set(bands, { xPercent: -120 });
      gsap.set(flows, { scale: 1 });

      gsap.set([leftHalf, rightHalf], {
        xPercent: 0,
        clearProps: "clipPath",
      });

      gsap.set(intro, {
        autoAlpha: 1,
        pointerEvents: "auto",
      });

      // Finish intro without resetting the hero transforms.
      const complete = () => {
        if (completedRef.current) return;

        completedRef.current = true;

        gsap.set(photo, {
          x: 0,
          y: 0,
          scale: 1,
          autoAlpha: 1,
        });

        gsap.set(text, {
          x: 0,
          autoAlpha: 1,
        });

        gsap.set(intro, {
          autoAlpha: 0,
          pointerEvents: "none",
        });

        onComplete?.();
      };

      const tl = gsap.timeline({
        onComplete: complete,
      });

      timelineRef.current = tl;

      // STAGE 1 — Diagonal strips sweep across.
      tl.to(bands, {
        xPercent: 120,
        duration: 1.2,
        stagger: 0.22,
        ease: "power2.inOut",
      });

      // STAGE 2 — Strips return to the centre.
      tl.to(
        bands,
        {
          xPercent: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: "power3.inOut",
        },
        ">-0.05"
      );

      tl.to(
        flows,
        {
          scale: 0.3,
          duration: 0.9,
          ease: "power3.inOut",
        },
        "<"
      );

      // STAGE 3 — Strips zoom forward.
      tl.to(flows, {
        scale: 4.3,
        duration: 0.8,
        ease: "power3.inOut",
      });

      // STAGE 4 — Split curtain reveal.
      tl.set(leftHalf, {
        clipPath: "inset(0 50% 0 0)",
      });

      tl.set(rightHalf, {
        clipPath: "inset(0 0 0 50%)",
      });

      tl.to(cover, {
        autoAlpha: 0,
        duration: 0.2,
      });

      tl.to(
        leftHalf,
        {
          xPercent: -100,
          duration: 0.8,
          ease: "power3.inOut",
        },
        ">"
      );

      tl.to(
        rightHalf,
        {
          xPercent: 100,
          duration: 1.4,
          ease: "power3.inOut",
        },
        "<"
      );

      // STAGE 5 — Portrait travels from centre to its final position.
      tl.to(
        photo,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.inOut",
        },
        ">0"
      );

      // Home text emerges from the left as the portrait moves.
      tl.to(
        text,
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
        },
        "<0.35"
      );
    }, intro);

    return () => {
      timelineRef.current?.kill();
      ctx.revert();
    };
  }, [onComplete]);

  // Skip intro.
  const skipIntro = () => {
    if (completedRef.current) return;

    completedRef.current = true;

    timelineRef.current?.kill();

    const photo = document.querySelector(".hero-portrait");
    const text = document.querySelector(".hero-copy");

    if (photo) {
      gsap.set(photo, {
        x: 0,
        y: 0,
        scale: 1,
        autoAlpha: 1,
      });
    }

    if (text) {
      gsap.set(text, {
        x: 0,
        autoAlpha: 1,
      });
    }

    if (introRef.current) {
      gsap.set(introRef.current, {
        autoAlpha: 0,
        pointerEvents: "none",
      });
    }

    onComplete?.();
  };

  return (
    <div className="intro" ref={introRef}>
      <div className="intro-cover" />

      <div className="intro-half intro-half--left">
        <div className="intro-flow">
          <i className="intro-band intro-band--black" />
          <i className="intro-band intro-band--gold" />
          <i className="intro-band intro-band--sand" />
        </div>
      </div>

      <div className="intro-half intro-half--right">
        <div className="intro-flow">
          <i className="intro-band intro-band--black" />
          <i className="intro-band intro-band--gold" />
          <i className="intro-band intro-band--sand" />
        </div>
      </div>

     
    </div>
  );
}