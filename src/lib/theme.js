export const THEME_KEY = "chandu-theme";
const COLORS = { light: "#F1EEE8", dark: "#0D0D10" };

export function getStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

// index.html applies stored-or-system theme before first paint; this reads what it applied.
export const getInitialTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function storeTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
}

export function applyTheme(theme, { animate = false } = {}) {
  const root = document.documentElement;
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), 420);
  }
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
}
