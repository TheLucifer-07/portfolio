import { useEffect, useRef } from "react";

// A thin reading-progress line. It writes straight to the DOM, so scrolling never re-renders React.
function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div ref={bar} className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} aria-hidden="true" />;
}
export default ScrollProgress;
