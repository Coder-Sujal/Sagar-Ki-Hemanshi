"use client";

import { useEffect, useState } from "react";

import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import styles from "./Navigation.module.css";

/** Which nav item each section belongs to. */
const SECTION_TO_NAV: Record<string, string> = {
  cover: "home",
  home: "home",
  welcome: "home",
  tahuko: "home",
  date: "home",
  events: "events",
  day: "day",
  vows: "vows",
  memories: "vows",
  venue: "venue",
  blessings: "venue",
  share: "venue",
};

type NavItem = { id: string; icon: string; label: string; side: string };

/** Bottom dock on phones, side menu on wide screens. Both highlight the section in view. */
export default function Navigation({
  items,
  sideAria,
  dockAria,
}: {
  items: NavItem[];
  sideAria: string;
  dockAria: string;
}) {
  const [current, setCurrent] = useState("home");
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const hero = document.getElementById("home");
    let frame = 0;
    const update = () => {
      const fold = window.innerHeight;
      setShowDock(!!hero && hero.getBoundingClientRect().top < fold * 0.5);
      let id = "home";
      for (const s of sections) if (s.getBoundingClientRect().top < fold * 0.45) id = s.id;
      setCurrent(SECTION_TO_NAV[id] ?? "home");
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <nav className={styles.side} aria-label={sideAria}>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={cx(item.id === current && styles.on)} aria-current={item.id === current ? "true" : undefined}>
                {item.side}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav className={cx(styles.dock, showDock && styles.show)} aria-label={dockAria}>
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cx(item.id === current && styles.on)}
            aria-current={item.id === current ? "true" : undefined}
            tabIndex={showDock ? undefined : -1}
          >
            <Icon name={item.icon} />
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
