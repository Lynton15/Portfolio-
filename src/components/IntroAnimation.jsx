import { useEffect } from "react";
import { gsap } from "gsap";

export default function IntroAnimation({ onDone }) {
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
