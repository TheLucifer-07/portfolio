import { useEffect, useRef } from "react";
import { site } from "../data/site";
import useReducedMotion from "../hooks/useReducedMotion";
import ConsoleDevice from "./ConsoleDevice";
import HeroTitle from "./HeroTitle";
import Magnetic from "./Magnetic";

function ScrollCue({ onNavigate }) {
  return (
    <a href="#projects" onClick={(event) => (event.preventDefault(), onNavigate("projects"))} className="scroll-cue" aria-label="Scroll to explore: go to the selected work">
      <span>Scroll to explore</span><span className="scroll-cue-line" aria-hidden="true" />
    </a>
  );
}

// The first screen: type on the left, the whole console on the right. While you scroll away the console
// drifts up and eases back a little (a CSS variable updated once per frame). Off for reduced motion.
function Hero({ onNavigate }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const tilt = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const el = ref.current;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, el.offsetHeight)));
        el.style.setProperty("--hp", p.toFixed(3));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [reduced]);

  // The console leans a few degrees toward the pointer. Fine pointers only; it never moves the keys' hit areas.
  const lean = (event) => {
    if (reduced || event.pointerType !== "mouse" || !tilt.current) return;
    const r = event.currentTarget.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((event.clientX - r.left) / r.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - r.top) / r.height - 0.5) * 2));
    tilt.current.style.setProperty("--ry", `${(nx * 4).toFixed(2)}deg`);
    tilt.current.style.setProperty("--rx", `${(-ny * 3).toFixed(2)}deg`);
  };
  const settle = () => {
    tilt.current?.style.setProperty("--ry", "0deg");
    tilt.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <p className="hero-in hero-status" style={{ "--d": "0ms" }}><i aria-hidden="true" />Available for opportunities</p>
        <HeroTitle id="hero-title" text={site.name} />
        <p className="hero-in hero-role" style={{ "--d": "450ms" }}>{site.designation}</p>
        <p className="hero-in hero-intro" style={{ "--d": "550ms" }}>{site.intro}</p>
        <div className="hero-in hero-actions" style={{ "--d": "650ms" }}>
          <Magnetic><a href="#projects" onClick={(event) => (event.preventDefault(), onNavigate("projects"))} className="btn btn--accent">See the work <span className="arrow" aria-hidden="true">&rarr;</span></a></Magnetic>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">Résumé</a>
        </div>
      </div>
      <div className="hero-cell" onPointerMove={lean} onPointerLeave={settle}>
        <div className="hero-device"><div className="hero-tilt" ref={tilt}><ConsoleDevice onNavigate={onNavigate} /></div></div>
      </div>
      <div className="hero-in hero-cue" style={{ "--d": "1100ms" }}><ScrollCue onNavigate={onNavigate} /></div>
    </section>
  );
}
export default Hero;
