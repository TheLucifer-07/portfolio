import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { sectionIds } from "../data/navigation";
import useActiveSection from "../hooks/useActiveSection";
import useReducedMotion from "../hooks/useReducedMotion";
import { scrollToSection, smoothScrollTo } from "../lib/scroll";
import BackToTop from "../components/BackToTop";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ScrollProgress from "../components/ScrollProgress";

const Below = lazy(() => import("./Below"));

function Home() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false); // render the rest of the page
  const [ready, setReady] = useState(false); // the rest of the page is on screen
  const [eager, setEager] = useState(false); // mount every section now
  const pending = useRef(null); // a section the visitor asked for before it existed
  const active = useActiveSection(sectionIds, ready);

  // Load the rest of the page once the first screen has had its moment, or at once if a section
  // was linked directly. Always started from a timer or idle callback, never synchronously.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      pending.current = hash;
      window.setTimeout(() => setEager(true), 0);
    }
    const handle = hash
      ? window.setTimeout(() => setShow(true), 0)
      : (window.requestIdleCallback ?? ((fn) => window.setTimeout(fn, 900)))(() => setShow(true), { timeout: 1800 });
    return () => (hash || !window.cancelIdleCallback ? window.clearTimeout(handle) : window.cancelIdleCallback(handle));
  }, []);

  const onReady = useCallback(() => {
    setReady(true);
    if (pending.current) {
      const id = pending.current;
      pending.current = null;
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => scrollToSection(id, reduced)));
    }
  }, [reduced]);

  // One handler for the navbar, the footer, the scroll cue and the device keys.
  const navigate = useCallback(
    (id) => {
      if (id === "top") {
        window.history.replaceState(null, "", window.location.pathname);
        smoothScrollTo(0, reduced);
        return;
      }
      if (!document.getElementById(id)) {
        pending.current = id;
        setEager(true);
        setShow(true);
        return;
      }
      scrollToSection(id, reduced);
    },
    [reduced]
  );

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollProgress />
      <BackToTop onNavigate={navigate} />
      <Navbar active={active} onNavigate={navigate} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onNavigate={navigate} />
        {show ? (
          <Suspense fallback={<div style={{ minHeight: "120vh" }} aria-hidden="true" />}>
            <Below onNavigate={navigate} onReady={onReady} eager={eager} />
          </Suspense>
        ) : (
          <div style={{ minHeight: "120vh" }} aria-hidden="true" />
        )}
      </main>
    </>
  );
}
export default Home;
