import { useEffect, useRef } from "react";
import { reveal } from "../lib/inview";

// Fades and lifts its children into place once, as they enter the viewport. A class toggle, no library.
function Reveal({ as = "div", delay = 0, y = 28, variant, className, style, children, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  useEffect(() => reveal(ref.current), []);
  // The clip variant observes an unclipped wrapper and clips an inner element: an observer never fires
  // for an element whose own clip-path hides it completely.
  if (variant === "clip") {
    return (
      <Tag ref={ref} className={`reveal-clip ${className ?? ""}`} style={{ "--d": `${delay}s`, ...style }} {...rest}>
        <div className="reveal-clip-inner">{children}</div>
      </Tag>
    );
  }
  return (
    <Tag ref={ref} className={`reveal ${className ?? ""}`} style={{ "--d": `${delay}s`, "--y": `${y}px`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
export default Reveal;
