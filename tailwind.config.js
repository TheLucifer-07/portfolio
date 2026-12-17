/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
        display: ["\"Bricolage Grotesque Variable\"", "\"Hanken Grotesk Variable\"", "system-ui", "sans-serif"],
        mono: ['"Courier New"', "Courier", "monospace"],
      },
      colors: {
        page: token("bg"),
        panel: token("surface"),
        band: token("surface2"),
        line: token("line"),
        fg: token("fg"),
        muted: token("muted"),
        accent: token("accent"),
        accentText: token("accent-text"),
        onAccent: token("on-accent"),
      },
    },
  },
  plugins: [],
};
