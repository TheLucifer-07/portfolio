import { SCREEN, SCREEN_META } from "../data/consoleKeys";
import { SETTLED } from "../hooks/useConsoleScreen";

const SR_SUMMARY = `${SETTLED.title.replace(" / ", ", ")}. ${SETTLED.description.toLowerCase()}. ${SETTLED.footer.toLowerCase()}.`;

// The screen text is real HTML positioned over the artwork, never part of the image. The animated
// characters are hidden from assistive technology; a short summary is exposed once instead.
function TerminalDisplay({ view, reduced }) {
  const { mode, lines, title, description, footer, status } = view;
  const caret = <span className={`cs-caret ${reduced ? "is-static" : ""}`} />;
  return (
    <div
      className="cs"
      style={{
        left: `${SCREEN.left}%`,
        top: `${SCREEN.top}%`,
        width: `${SCREEN.width}%`,
        height: `${SCREEN.height}%`,
        transform: `rotate(${SCREEN.rotate}deg) skewX(${SCREEN.skew}deg)`,
      }}
    >
      <div className="cs-meta" aria-hidden="true">
        <span>{SCREEN_META}</span>
        <span className="cs-status"><i className="cs-led" />{status}</span>
      </div>

      {mode === "log" ? (
        <ul className="cs-log" aria-hidden="true">
          {lines.map((line, i) => (
            <li key={line.id} className={i === lines.length - 1 ? "cs-line is-current" : "cs-line"}>
              <span className="cs-prompt">&gt;</span> {line.text}
              {i === lines.length - 1 && caret}
            </li>
          ))}
        </ul>
      ) : (
        <div className="cs-main" aria-hidden="true">
          <div className={`cs-title ${title.length > 22 || footer ? "is-long" : ""}`}>
            {title}
            {caret}
          </div>
          <p className="cs-desc">{description}</p>
          {footer && <p className="cs-foot">{footer}</p>}
        </div>
      )}
      <p className="sr-only">{SR_SUMMARY}</p>
    </div>
  );
}

export default TerminalDisplay;
