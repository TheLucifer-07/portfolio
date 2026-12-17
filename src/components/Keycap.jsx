import { DEVICE } from "../data/consoleKeys";

// Star and return symbols are drawn as SVG so they are not read as text characters.
function Glyph({ letter }) {
  if (letter === "\u2726") {
    return (
      <svg className="kc-glyph" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5z" fill="currentColor" />
      </svg>
    );
  }
  if (letter === "\u21B5") {
    return (
      <svg className="kc-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 5v8a3 3 0 0 1-3 3H5" />
        <path d="M9 11l-4 5 4 5" />
      </svg>
    );
  }
  return <span className="kc-letter">{letter}</span>;
}

// One physical key, always a real link. The element is the fixed hit area; only the inner face moves,
// so animation can never change what is clickable.
function Keycap({ data, href, external, label, onActivate, onShow, onLeave, faceRef }) {
  const { cx, cy, w, h } = data;
  const style = {
    left: `${((cx - w / 2) / DEVICE.width) * 100}%`,
    top: `${((cy - h / 2) / DEVICE.height) * 100}%`,
    width: `${(w / DEVICE.width) * 100}%`,
    height: `${(h / DEVICE.height) * 100}%`,
    "--face-d": data.face,
    "--base-d": data.base,
    "--ink-d": data.ink,
    "--face-l": data.light.face,
    "--base-l": data.light.base,
    "--ink-l": data.light.ink,
  };

  return (
    <a
      href={href}
      className={`kc ${data.wide ? "kc--wide" : ""} kc--${data.row}`}
      style={style}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onActivate}
      onPointerEnter={(event) => event.pointerType !== "touch" && onShow(data)}
      onPointerLeave={(event) => event.pointerType !== "touch" && onLeave()}
      onFocus={() => onShow(data, true)}
      onBlur={() => onLeave(true)}
    >
      <span className="kc-base" aria-hidden="true" />
      <span className="kc-face" aria-hidden="true" ref={faceRef}>
        <Glyph letter={data.letter} />{" "}
        <span className="kc-caption">{data.caption}</span>
      </span>
    </a>
  );
}

export default Keycap;
