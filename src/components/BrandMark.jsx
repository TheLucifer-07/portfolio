// The Chandu mark: a keycap holding a letter C and a caret. Same drawing as /favicon.svg.
function BrandMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bm-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2A31" />
          <stop offset="1" stopColor="#1B1B20" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="#0D0D10" />
      <rect x="5" y="9" width="54" height="50" rx="12" fill="#050507" />
      <rect x="5" y="4" width="54" height="50" rx="12" fill="url(#bm-face)" stroke="#3A3A44" />
      <path d="M40.3 20.3A13.5 13.5 0 1 0 40.3 37.7" fill="none" stroke="#EEEBE5" strokeWidth="7.5" />
      <rect x="43" y="39.5" width="10" height="4.5" rx="1.2" fill="#C9405C" />
    </svg>
  );
}
export default BrandMark;
