import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
