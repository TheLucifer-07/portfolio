import { m as M, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

// Moves its children a little against the scroll while they cross the viewport. Transform only.
function Parallax({ children, range = 36, scale = 1.08, className }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  if (reduced) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <M.div style={{ y, scale }}>{children}</M.div>
    </div>
  );
}
export default Parallax;
