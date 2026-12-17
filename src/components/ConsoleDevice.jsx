import { useEffect, useRef, useState } from "react";
import { consoleKeys } from "../data/consoleKeys";
import { sections } from "../data/navigation";
import useConsoleScreen from "../hooks/useConsoleScreen";
import useReducedMotion from "../hooks/useReducedMotion";
import Keycap from "./Keycap";
import TerminalDisplay from "./TerminalDisplay";

const WAVE_EVERY_MS = 7000;
const WAVE_STAGGER_MS = 85;
const FIRST_WAVE_MS = 7000; // after the screen introduction has had time to finish

const GLYPHS = new Set(["\u2726", "\u21B5"]);

const SECTION_LABELS = Object.fromEntries(sections.map((section) => [section.id, section.label]));

function keyAction(data) {
  if (data.kind === "external") return "Opens in a new tab";
  if (data.kind === "mail") return "Opens your email app";
  return `Scrolls to the ${SECTION_LABELS[data.target]} section`;
}

// The accessible name begins with exactly what is printed on the key, then adds the destination.
function keyLabel(data) {
  const printed = GLYPHS.has(data.letter) ? data.caption : `${data.letter} ${data.caption}`;
  const parts = [printed];
  if (data.title.toLowerCase() !== data.caption.toLowerCase()) parts.push(data.title);
  parts.push(keyAction(data));
  return `${parts.join(". ")}.`;
}

function ConsoleDevice({ onNavigate }) {
  const reduced = useReducedMotion();
  const faces = useRef([]);
  const shine = useRef(null);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(() => document.hidden);
  const [focusedKey, setFocusedKey] = useState(false);
  const { view, show, scheduleRestore, setBlocked } = useConsoleScreen({ reduced });

  // One light sweep across the metal once the page has loaded (the mask image is only requested then).
  useEffect(() => {
    if (reduced) return undefined;
    let timer = 0;
    const run = () => {
      timer = window.setTimeout(() => shine.current?.classList.add("on"), 900);
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", run);
    };
  }, [reduced]);

  useEffect(() => {
    setBlocked(focusedKey);
  }, [focusedKey, setBlocked]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Idle wave: each face pops in turn, then repeats. Paused for any interaction, keyboard focus,
  // a hidden tab, or reduced motion. Every timer is cleared when it pauses.
  const running = !reduced && !interacting && !hidden && !focusedKey;
  useEffect(() => {
    if (!running) return undefined;
    const timers = [];
    const keyFaces = faces.current;
    const wave = () => {
      keyFaces.forEach((face, i) => {
        if (!face) return;
        timers.push(
          window.setTimeout(() => {
            face.classList.remove("is-pop");
            void face.offsetWidth; // restart the animation
            face.classList.add("is-pop");
          }, i * WAVE_STAGGER_MS)
        );
      });
    };
    timers.push(window.setTimeout(wave, FIRST_WAVE_MS));
    const every = window.setInterval(wave, WAVE_EVERY_MS);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearInterval(every);
      keyFaces.forEach((face) => face?.classList.remove("is-pop"));
    };
  }, [running]);

  const handleShow = (data, fromFocus) => {
    if (fromFocus) setFocusedKey(true);
    else setInteracting(true);
    show(data.title, data.description);
  };

  const handleLeave = (fromBlur) => {
    if (fromBlur) setFocusedKey(false);
    else setInteracting(false);
    scheduleRestore();
  };

  return (
    <div className="cd">
      <div className="cd-stage">
        <img className="cd-art cd-art--dark" src="/assets/console/device-1152.webp" srcSet="/assets/console/device-768.webp 768w, /assets/console/device-1152.webp 1152w, /assets/console/device.webp 1536w" sizes="(min-width: 1024px) 58vw, 92vw" width="1536" height="1024" alt="" decoding="async" fetchPriority="high" />
        <img className="cd-art cd-art--light" src="/assets/console/device-light-1152.webp" srcSet="/assets/console/device-light-768.webp 768w, /assets/console/device-light-1152.webp 1152w, /assets/console/device-light.webp 1536w" sizes="(min-width: 1024px) 58vw, 92vw" width="1536" height="1024" alt="" decoding="async" fetchPriority="low" />
        <div className="cd-shine" ref={shine} aria-hidden="true" />
        <TerminalDisplay view={view} reduced={reduced} />
        <div role="group" aria-label="Portfolio keys">
          {consoleKeys.map((data, i) => {
            const scroll = data.kind === "scroll";
            return (
              <Keycap
                key={data.id}
                data={data}
                href={scroll ? `#${data.target}` : data.href}
                external={data.kind === "external"}
                label={keyLabel(data)}
                onActivate={scroll ? (event) => (event.preventDefault(), onNavigate(data.target)) : undefined}
                onShow={handleShow}
                onLeave={handleLeave}
                faceRef={(node) => {
                  faces.current[i] = node;
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ConsoleDevice;
