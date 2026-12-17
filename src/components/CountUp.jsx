import { useLayoutEffect, useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

const defaultFormat = (n) => n.toLocaleString("en-IN");
const easeOut = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// A number that counts up once, when it scrolls into view. Screen readers get the final value only;
// reduced motion shows it at once. It writes to the DOM directly, so counting never re-renders React.
function CountUp({ value, duration = 1400, format = defaultFormat }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return undefined;
    el.textContent = format(0);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / duration);
          el.textContent = format(Math.round(value * easeOut(p)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(value);
    };
  }, [value, reduced, duration, format]);
  return (
    <>
      <span className="sr-only">{format(value)}</span>
      <span ref={ref} aria-hidden="true">{format(value)}</span>
    </>
  );
}
export default CountUp;
