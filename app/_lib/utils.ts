/** Join class names, skipping falsy values. */
export function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

/** True when the visitor has asked the OS for less motion. Browser only. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const BURST_EVENT = "petals:burst";

export type PetalBurst = { x: number; y: number; count: number };

/** Throw a handful of petals from a screen point (handled by <Petals />). */
export function burstPetals(x: number, y: number, count = 48) {
  window.dispatchEvent(new CustomEvent<PetalBurst>(BURST_EVENT, { detail: { x, y, count } }));
}

export function onPetalBurst(handler: (burst: PetalBurst) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<PetalBurst>).detail);
  window.addEventListener(BURST_EVENT, listener);
  return () => window.removeEventListener(BURST_EVENT, listener);
}

/** Petal burst from the centre of an element. */
export function burstFrom(el: Element, count?: number, offsetY?: number) {
  const r = el.getBoundingClientRect();
  burstPetals(r.left + r.width / 2, offsetY === undefined ? r.top + r.height / 2 : r.top + offsetY, count);
}
