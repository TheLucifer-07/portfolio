// Eased scrolling. The browser's own smooth scroll is slow and linear over long distances; this one
// scales its duration with distance, eases in and out, and stops the moment the visitor scrolls,
// touches or presses a key. Reduced motion jumps. Focus moves to the section heading at the end.
let frame = 0;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function smoothScrollTo(y, reduced) {
  cancelAnimationFrame(frame);
  const html = document.documentElement;
  const start = window.scrollY;
  const distance = y - start;
  if (reduced || Math.abs(distance) < 4) {
    window.scrollTo(0, y);
    return Promise.resolve();
  }
  const duration = Math.min(1500, Math.max(650, Math.abs(distance) * 0.32));
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto"; // otherwise the browser smooths every frame we set
  return new Promise((resolve) => {
    const interrupts = ["wheel", "touchstart", "keydown"];
    const finish = () => {
      cancelAnimationFrame(frame);
      html.style.scrollBehavior = previous;
      interrupts.forEach((name) => window.removeEventListener(name, finish));
      resolve();
    };
    interrupts.forEach((name) => window.addEventListener(name, finish, { passive: true, once: true }));
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      window.scrollTo(0, start + distance * ease(p));
      if (p < 1) frame = requestAnimationFrame(step);
      else finish();
    };
    frame = requestAnimationFrame(step);
  });
}

export async function scrollToSection(id, reduced) {
  const section = document.getElementById(id);
  if (!section) return;
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const y = Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
  await smoothScrollTo(y, reduced);
  window.history.replaceState(null, "", `#${id}`);
  section.querySelector("[data-section-heading]")?.focus({ preventScroll: true });
}
