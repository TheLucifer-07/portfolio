import { useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

// A control that leans a few pixels toward the pointer. Fine pointers only; never on touch or reduced
// motion, and it never changes what is clickable. Plain DOM, no animation library.
function Magnetic({ children, strength = 0.22, className }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  if (reduced) return <span className={`inline-block ${className ?? ""}`}>{children}</span>;
  const move = (event) => {
    if (event.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (event.clientX - (r.left + r.width / 2)) * strength;
    const y = (event.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={leave} className={`magnetic inline-block ${className ?? ""}`}>
      {children}
    </span>
  );
}
export default Magnetic;
