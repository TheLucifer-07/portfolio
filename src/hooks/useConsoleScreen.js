import { useCallback, useEffect, useRef, useState } from "react";

// The screen's script. Messages for the first-load introduction, then the settled identity.
export const INTRO_MESSAGES = ["HEMA CHANDU ANIMIREDDY", "AI & FULL STACK DEVELOPER", "SYSTEM STATUS: READY"];
export const SETTLED = {
  title: "HEMA CHANDU / PORTFOLIO CONSOLE",
  description: "AI & FULL STACK DEVELOPER",
  footer: "SYSTEM STATUS: READY",
};

const SEEN_KEY = "console-intro-seen";
const START_PAUSE_MS = 350;
const CHAR_MS = 26;
const LINE_PAUSE_MS = 340;
const SETTLE_PAUSE_MS = 600;
const KEY_CHAR_MS = 40;
const RESTORE_DELAY_MS = 350;

const wasSeen = () => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};
const markSeen = () => {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode: the introduction may replay on refresh */
  }
};

/**
 * Drives the device screen. One timer chain at a time, so text can never interleave.
 *  - First visit: a short introduction types line by line (older lines scroll up), then the screen
 *    settles on the portfolio identity. It runs once and never restarts on scroll.
 *  - Hovering or focusing a key types that key's title; leaving restores the settled identity.
 *  - Reduced motion, or an introduction already seen this session, shows the settled identity at once.
 */
export default function useConsoleScreen({ reduced }) {
  const [view, setView] = useState({ mode: "title", lines: [], title: "", description: "", footer: "", status: "TYPING" });
  const timer = useRef(0);
  const restoreTimer = useRef(0);
  const target = useRef(null);
  const blocked = useRef(false);
  const introActive = useRef(false);

  const stop = () => window.clearTimeout(timer.current);

  const typeTitle = useCallback(
    (title, description, footer = "", speed = KEY_CHAR_MS) => {
      if (target.current === title) return;
      stop();
      target.current = title;
      if (reduced) {
        setView({ mode: "title", lines: [], title, description, footer, status: "READY" });
        return;
      }
      setView({ mode: "title", lines: [], title: "", description, footer, status: "TYPING" });
      let count = 0;
      const step = () => {
        count += 1;
        setView((v) => ({ ...v, title: title.slice(0, count) }));
        if (count < title.length) timer.current = window.setTimeout(step, speed);
        else setView((v) => ({ ...v, status: "READY" }));
      };
      timer.current = window.setTimeout(step, speed);
    },
    [reduced]
  );

  const settle = useCallback((speed) => typeTitle(SETTLED.title, SETTLED.description, SETTLED.footer, speed), [typeTitle]);

  const runIntro = useCallback(() => {
    introActive.current = true;
    target.current = "intro";
    setView({ mode: "log", lines: [], title: "", description: "", footer: "", status: "TYPING" });
    const line = (i) => {
      if (i >= INTRO_MESSAGES.length) {
        timer.current = window.setTimeout(() => {
          introActive.current = false;
          markSeen();
          target.current = null;
          settle(28);
        }, SETTLE_PAUSE_MS);
        return;
      }
      const message = INTRO_MESSAGES[i];
      let count = 0;
      setView((v) => ({ ...v, lines: [...v.lines.slice(-2), { id: i, text: "" }] }));
      const step = () => {
        count += 1;
        setView((v) => ({ ...v, lines: v.lines.map((l) => (l.id === i ? { ...l, text: message.slice(0, count) } : l)) }));
        timer.current = window.setTimeout(count < message.length ? step : () => line(i + 1), count < message.length ? CHAR_MS : LINE_PAUSE_MS);
      };
      timer.current = window.setTimeout(step, CHAR_MS);
    };
    timer.current = window.setTimeout(() => line(0), START_PAUSE_MS);
  }, [settle]);

  const show = useCallback(
    (title, description) => {
      window.clearTimeout(restoreTimer.current);
      if (introActive.current) {
        introActive.current = false; // a visitor who interacts skips the rest of the introduction
        markSeen();
        target.current = null;
      }
      typeTitle(title, description);
    },
    [typeTitle]
  );

  const scheduleRestore = useCallback(() => {
    window.clearTimeout(restoreTimer.current);
    restoreTimer.current = window.setTimeout(() => {
      if (!blocked.current && !introActive.current) settle();
    }, RESTORE_DELAY_MS);
  }, [settle]);

  const setBlocked = useCallback(
    (value) => {
      blocked.current = value;
      if (!value) scheduleRestore();
    },
    [scheduleRestore]
  );

  useEffect(() => {
    // Started from a timeout so no state is set synchronously inside the effect body.
    const start = window.setTimeout(() => {
      if (reduced || wasSeen()) {
        target.current = SETTLED.title;
        setView({ mode: "title", lines: [], title: SETTLED.title, description: SETTLED.description, footer: SETTLED.footer, status: "READY" });
      } else {
        runIntro();
      }
    }, 0);
    return () => {
      window.clearTimeout(start);
      stop();
      window.clearTimeout(restoreTimer.current);
      target.current = null;
      introActive.current = false;
    };
  }, [reduced, runIntro]);

  return { view, show, scheduleRestore, setBlocked };
}
