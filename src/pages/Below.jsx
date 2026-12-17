import { LazyMotion, domAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import About from "../components/About";
import Certifications from "../components/Certifications";
import Connect from "../components/Connect";
import Footer from "../components/Footer";
import ProblemSolving from "../components/ProblemSolving";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import WhatIDo from "../components/WhatIDo";

const SECTIONS = [Projects, About, Skills, ProblemSolving, Certifications, WhatIDo, Connect];

// Everything below the first screen. It is a separate chunk so the hero paints before any of this
// (including the animation library) is downloaded, and its sections mount one at a time so no single
// task blocks the page. If a visitor asks for a section early, `eager` mounts them all at once.
function Below({ onNavigate, onReady, eager }) {
  const [count, setCount] = useState(1);
  const done = count >= SECTIONS.length;
  useEffect(() => {
    if (done) {
      onReady();
      return undefined;
    }
    const id = window.setTimeout(() => setCount(eager ? SECTIONS.length : count + 1), eager ? 0 : 70);
    return () => window.clearTimeout(id);
  }, [count, done, eager, onReady]);
  return (
    <LazyMotion features={domAnimation} strict>
      {SECTIONS.slice(0, count).map((Section, i) => <Section key={i} />)}
      {done && <Footer onNavigate={onNavigate} />}
    </LazyMotion>
  );
}
export default Below;
