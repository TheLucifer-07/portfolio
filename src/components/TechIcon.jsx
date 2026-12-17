// Renders a simple-icons logo in the current text colour, or a text mark when none exists.
function TechIcon({ item, size = 22, className = "" }) {
  if (item.icon) {
    return (
      <svg role="img" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d={item.icon.path} />
      </svg>
    );
  }
  return (
    <span aria-hidden="true" className={`font-mono text-[11px] font-bold leading-none ${className}`} style={{ minWidth: size }}>
      {item.mark}
    </span>
  );
}

export default TechIcon;
