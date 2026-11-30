import { useSyncExternalStore } from "react";

/** Shared signal: the loading screen has finished and the hero can start. */
export const INTRO_DONE_EVENT = "intro:done";

export function markIntroDone() {
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

export function isIntroDone() {
  return document.documentElement.dataset.intro === "done";
}

function subscribe(onChange: () => void) {
  window.addEventListener(INTRO_DONE_EVENT, onChange);
  return () => window.removeEventListener(INTRO_DONE_EVENT, onChange);
}

/** True once the loading screen has finished (false during server render). */
export function useIntroDone() {
  return useSyncExternalStore(subscribe, isIntroDone, () => false);
}
