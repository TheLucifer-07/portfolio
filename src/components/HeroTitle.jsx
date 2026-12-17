import { Fragment } from "react";

// The hero headline: words rise out of a mask with a CSS animation, so the first screen needs no
// animation library. The last word takes the accent colour.
function HeroTitle({ text, id }) {
  const words = text.split(" ");
  return (
    <h1 id={id} className="hero-name">
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="mask"><span className={`mask-word ${i === words.length - 1 ? "accent" : ""}`} style={{ "--i": i }}>{word}</span></span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </h1>
  );
}
export default HeroTitle;
