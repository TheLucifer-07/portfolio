# Hema Chandu Animireddy: The Portfolio Console (single page)

React, JavaScript (JSX), Vite and Tailwind CSS v3. No TypeScript.

## Run

```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve the build locally
npm run lint
```

## Design system

One accent family (garnet) on graphite ink and warm ivory, in two separately art-directed themes. Display type is Bricolage
Grotesque, body type is Hanken Grotesk, and the console screen uses Courier New. Tokens (colour, type, spacing, easing) are at
the top of `src/index.css`; the console follows the same tokens, including its own light-theme artwork
(`device-light-*.webp`, generated from the original), key colours, screen ink and LED.

Brand: the monogram is a keycap holding a letter C and a caret (`public/favicon.svg`, also drawn inline by `BrandMark`).
Icons, the Apple touch icon, the maskable icon, the manifest and the social image are in `public/`.

## Motion

One easing curve (`--ease`, in `src/lib/motion.js` and `src/index.css`) and three durations, used everywhere. Each piece of motion
explains something: where you are (a nav indicator that slides to the active section), what changed (a circular theme reveal
from the switch, a skills detail panel that swaps), what is interactive (a console that leans toward the pointer, a pointer
spotlight on screenshots), and how far you have read (the progress line and the back-to-top ring).

| Pattern | Where |
|---|---|
| Eased, interruptible scrolling that lands on the section heading | `src/lib/scroll.js` |
| Scroll reveals, image wipes, masked headlines (one shared observer, class toggles only) | `src/lib/inview.js`, `Reveal`, `MaskTitle` |
| Count-up numbers (final value for screen readers) | `CountUp` |
| Hero depth, tilt and one-time light sweep (CSS variables, no library) | `Hero`, `ConsoleDevice` |
| Theme reveal through the View Transitions API, with a fade fallback | `ThemeToggle` |
| Case-study expansion, skills detail swap, parallax | Framer Motion, below-the-fold chunk only |

Every animation has a `prefers-reduced-motion` version: content is shown in its final state, scrolling jumps, and nothing moves.

## Performance and loading

The first screen has no animation library. Everything below it is a separate chunk (`src/pages/Below.jsx`) that mounts after
the first paint, one section at a time; a direct link or a key press mounts it at once. Scroll reveals use one shared
IntersectionObserver (`src/lib/inview.js`). Console images are served at 768, 1152 and 1536 px.

## Security

`npm audit` reports 0 vulnerabilities (all and production-only). Fixes were applied with a plain `npm audit fix` (no `--force`);
`package.json` ranges are unchanged. New advisories appear over time, so re-run `npm audit` before each deploy. No API keys or
credentials are in the repository, and the client reads no environment variables. `.env*` files are git-ignored. `vercel.json`
adds standard security headers.

## Page structure

One continuous page: hero (the console) then Projects, About, Skills, Certifications, What I Do, Let's Connect and the footer.
Section ids (labels differ from ids): `projects`, `about`, `skills`, `problem-solving`, `certifications`, `what-i-do`, `connect`. The device keys, the sticky navbar, the
scroll cue and the footer all use one scroll handler (`src/pages/Home.jsx`). There are no dialogs.

## Themes

Dark and light tokens live in `src/index.css` (`:root[data-theme]`). A first visit is always dark; `index.html` applies the
saved choice before first paint. The device keeps the same physical colours in both themes.

## How the device works

The original artwork (`public/assets/console/device.webp`, from `docs/reference/device-reference.png`) is a plain image.
Everything interactive is real HTML positioned over it in the artwork's own 1536 x 1024 coordinate system and scaled with
container-query units (`cqw`), so the screen, keys and artwork cannot drift apart.

| What | Where |
|---|---|
| Key positions, colours, destinations, screen box | `src/data/consoleKeys.js` |
| Screen script: first-load introduction, settled identity, hover titles | `src/hooks/useConsoleScreen.js` |
| One key (a link with a fixed hit area and a moving face) | `src/components/Keycap.jsx` |
| Device, idle wave, hover and focus wiring | `src/components/ConsoleDevice.jsx` |
| Profile, links, portrait path, journey | `src/data/site.js` |
| CodeChef and LeetCode snapshots (dated; edit here) | `src/data/problemSolving.js` |
| Technology to project map | `src/data/skillMap.js` |
| Projects, certificates, skills, process | `src/data/projects.js`, `certifications.js`, `tech.js`, `process.js` |

Images live in `public/assets/{console,projects,certifications,profile}/`; replace a file with the same name to update it.
The résumé is `public/Hema_Chandu_Resume.pdf`. Required environment variables: none.
