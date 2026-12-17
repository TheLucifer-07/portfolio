import { Fragment, useEffect, useRef } from "react";
import { reveal } from "../lib/inview";

// Headline whose words rise out of a clipping mask, one after another, when it enters the viewport.
function MaskTitle({ as = "h2", text, className, accentFrom = -1, delay = 0, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  useEffect(() => reveal(ref.current), []);
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`mask-title ${className ?? ""}`} style={{ "--d": `${delay}s` }} {...rest}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="mask"><span className={`mask-w ${accentFrom >= 0 && i >= accentFrom ? "accent" : ""}`} style={{ "--i": i }}>{word}</span></span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
export default MaskTitle;
