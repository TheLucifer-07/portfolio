import MaskTitle from "./MaskTitle";
import Reveal from "./Reveal";

// Shared section frame: a headline and, only where it helps, one line of context.
// The h2 takes focus when a key or link scrolls here.
function Section({ id, title, accentFrom = -1, lead, tint = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${tint ? "section--tint" : ""}`}>
      <div className="wrap">
        <header className="section-head">
          <MaskTitle as="h2" id={`${id}-title`} data-section-heading tabIndex={-1} text={title} accentFrom={accentFrom} className="display-l outline-none" />
          {lead && <Reveal as="p" delay={0.1} className="lede">{lead}</Reveal>}
        </header>
        {children}
      </div>
    </section>
  );
}
export default Section;
