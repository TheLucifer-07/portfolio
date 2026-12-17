// One motion language for the whole site: a single easing curve, three durations, and a few
// reusable patterns. Every animation reads from here, and every one has a reduced-motion path.
export const ease = [0.22, 1, 0.36, 1];
export const dur = { fast: 0.3, base: 0.7, slow: 1.1 };
export const viewport = { once: true, margin: "0px 0px -8% 0px" };
