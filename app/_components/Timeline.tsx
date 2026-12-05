"use client";

import { useEffect, useRef } from "react";

import { Icon } from "./Icon";
import styles from "./Timeline.module.css";

/** Alternating timeline whose centre line draws itself as you scroll. */
export default function Timeline({ items }: { items: { icon: string; time: string; title: string; note: string }[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const rows = Array.from(el.children) as HTMLElement[];
    let frame = 0;
    const update = () => {
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - box.top) / box.height));
      el.style.setProperty("--progress", p.toFixed(3));
      const reach = box.top + box.height * p;
      rows.forEach((row) => {
        const r = row.getBoundingClientRect();
        row.toggleAttribute("data-lit", r.top + r.height / 2 < reach);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol className={styles.tl} ref={list}>
      {items.map((item) => (
        <li key={item.icon} className={styles.row} data-reveal="">
          <div className={styles.txt}>
            <span className={styles.time}>{item.time}</span>
            <b>{item.title}</b>
            <span className={styles.note}>{item.note}</span>
          </div>
          <span className={styles.dot} aria-hidden="true" />
          <div className={styles.icon} aria-hidden="true">
            <Icon name={item.icon} />
          </div>
        </li>
      ))}
    </ol>
  );
}
