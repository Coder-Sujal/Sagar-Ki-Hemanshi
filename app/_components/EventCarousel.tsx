"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { celebrationDays, celebrations, wedding } from "../_data/wedding";
import { cx, prefersReducedMotion } from "../_lib/utils";
import styles from "./Events.module.css";

/** Swipeable celebration cards with day chips above and progress dots below. */
export default function EventCarousel() {
  const rail = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        cards.current.forEach((card, i) => {
          if (!card) return;
          const dist = Math.abs(card.offsetLeft + card.clientWidth / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(i: number) {
    const el = rail.current;
    const card = cards.current[i];
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  const activeDay = celebrationDays.reduce((day, d, i) => (active >= d.first ? i : day), 0);

  return (
    <>
      <div className={styles.chips} role="tablist" aria-label="Jump to a day">
        {celebrationDays.map((d, i) => (
          <button
            key={d.label}
            type="button"
            role="tab"
            aria-selected={i === activeDay}
            className={cx(styles.chip, i === activeDay && styles.chipOn)}
            onClick={() => goTo(d.first)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className={styles.rail} ref={rail}>
        {celebrations.map((c, i) => (
          <article
            key={c.name}
            ref={(node) => {
              cards.current[i] = node;
            }}
            className={cx(styles.card, i === active && styles.cardOn)}
            style={{ "--tone": c.tone } as React.CSSProperties}
            aria-label={`${c.name}, ${c.day}`}
            onClick={(e) => {
              if (i !== active && !(e.target as HTMLElement).closest("a")) goTo(i);
            }}
          >
            <div className={styles.art}>
              <Image src={c.image} alt="" sizes="200px" loading={i < 2 ? "eager" : "lazy"} />
            </div>
            <span className={styles.day}>{c.day}</span>
            <h3>{c.name}</h3>
            <span className={cx("deva", styles.deva)}>{c.deva}</span>
            <span className={styles.time}>{c.time}</span>
            <span className={styles.venue}>{c.venue}</span>
            <p>{c.blurb}</p>
            <span className={styles.wear}>
              {c.swatches.map((s) => (
                <i key={s} style={{ background: s }} />
              ))}
              {c.wear}
            </span>
            <a className="btn btn-line" href={wedding.venue.mapsUrl} target="_blank" rel="noopener">
              View location
            </a>
          </article>
        ))}
      </div>

      <div className={styles.dots} aria-hidden="true">
        {celebrations.map((c, i) => (
          <i key={c.name} className={cx(i === active && styles.dotOn)} />
        ))}
      </div>
    </>
  );
}
