"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useIntroDone } from "./intro";

let lenis: Lenis | null = null;

/** The page's smooth-scroll instance, or null with reduced motion. */
export const getLenis = () => lenis;

/** Smooth scroll to a section by id, falling back to native scrolling. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
}

/** Silky, inertia-style scrolling for the whole page. Held still during the intro. */
export default function SmoothScroll() {
  const introDone = useIntroDone();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.085, anchors: { duration: 1.6 } });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    if (introDone) lenis?.start();
    else lenis?.stop();
  }, [introDone]);

  return null;
}
