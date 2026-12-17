import { useEffect, useRef } from "react";

const C = 2 * Math.PI * 18;

// A button that appears after the first screen. Its ring fills as you read down the page.
// It writes straight to the DOM, so scrolling never re-renders React.
function BackToTop({ onNavigate }) {
  const button = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - p)));
        button.current?.setAttribute("data-visible", String(window.scrollY > window.innerHeight * 0.8));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <button ref={button} type="button" className="to-top" data-visible="false" aria-label="Back to top" onClick={() => onNavigate("top")}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle className="to-top-track" cx="22" cy="22" r="18" />
        <circle ref={ring} className="to-top-ring" cx="22" cy="22" r="18" strokeDasharray={C} strokeDashoffset={C} />
        <path className="to-top-arrow" d="M22 28V16M16.5 21.5L22 16l5.5 5.5" />
      </svg>
    </button>
  );
}
export default BackToTop;
