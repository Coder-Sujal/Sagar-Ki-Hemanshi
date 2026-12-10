"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

import { cx, prefersReducedMotion } from "../_lib/utils";
import styles from "./Events.module.css";
import { Icon } from "./Icon";

type Card = {
  id: string;
  image: StaticImageData;
  swatches: string[];
  tone: string;
  name: string;
  sub: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  host: string;
  blurb: string;
  wear: string;
};

/** Swipeable celebration cards with day chips above and progress dots below. */
export default function EventCarousel({
  items,
  days,
  chipsAria,
  viewLocation,
}: {
  items: Card[];
  days: { label: string; first: number }[];
  chipsAria: string;
  viewLocation: string;
}) {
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

  const activeDay = days.reduce((day, d, i) => (active >= d.first ? i : day), 0);

  return (
    <>
      <div className={styles.chips} role="tablist" aria-label={chipsAria}>
        {days.map((d, i) => (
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
        {items.map((c, i) => (
          <article
            key={c.id}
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
            <div className={styles.top}>
              <div className={styles.art}>
                <Image src={c.image} alt="" sizes="88px" loading={i < 2 ? "eager" : "lazy"} />
              </div>
              <div className={styles.title}>
                <span className={styles.day}>{c.day}</span>
                <h3>{c.name}</h3>
                <span className={cx("deva", styles.deva)}>{c.sub}</span>
              </div>
            </div>
            <div className={styles.facts}>
              <span className={cx(styles.fact, styles.time)}>
                <Icon name="clock" />
                {c.time}
              </span>
              <span className={cx(styles.fact, styles.place)}>
                <Icon name="pin" />
                <span>
                  <span className={styles.venue}>{c.venue}</span>
                  <span className={styles.address}>{c.address}</span>
                </span>
              </span>
              <span className={cx(styles.fact, styles.host)}>
                <Icon name="heart" />
                {c.host}
              </span>
            </div>
            <p>{c.blurb}</p>
            <span className={styles.wear}>
              {c.swatches.map((s) => (
                <i key={s} style={{ background: s }} />
              ))}
              {c.wear}
            </span>
            <a className={cx("btn btn-line", styles.map)} href={c.mapsUrl} target="_blank" rel="noopener">
              <Icon name="pin" />
              {viewLocation}
            </a>
          </article>
        ))}
      </div>

      <div className={styles.dots} aria-hidden="true">
        {items.map((c, i) => (
          <i key={c.id} className={cx(i === active && styles.dotOn)} />
        ))}
      </div>
    </>
  );
}
