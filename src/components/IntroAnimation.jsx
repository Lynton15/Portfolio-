export default function IntroAnimation() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-pop">
        <div className="intro-strip intro-strip--black" />
        <div className="intro-strip intro-strip--sand" />
        <div className="intro-strip intro-strip--gold" />
      </div>
      <div className="intro-curtain intro-curtain--left" />
      <div className="intro-curtain intro-curtain--right" />
      <p className="intro-scroll-cue">Scroll to begin <span aria-hidden="true">↓</span></p>
    </div>
  );
}
