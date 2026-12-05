"use client";

import { useEffect } from "react";

import { prefersReducedMotion } from "../_lib/utils";

/**
 * Fades [data-reveal] elements in as they scroll into view.
 * Only elements below the fold are hidden, and only once JavaScript runs,
 * so the first screen and no-JS visitors always see everything.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-wait");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.setAttribute("data-wait", "");
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);

  return null;
}
