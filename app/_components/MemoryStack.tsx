"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { fill, localeDigits, type Locale } from "../_lib/locale";
import { cx, prefersReducedMotion } from "../_lib/utils";
import { Icon } from "./Icon";
import styles from "./Memories.module.css";

type Photo = { src: string; width: number; height: number; alt: string; caption?: string };

/** Resting tilt of each polaroid, in degrees. */
const TILT = [-3, 4, -5, 2, -2, 5, -4, 3];
/** How far a drag must travel, in pixels, to throw the top photo. */
const THROW_AT = 80;
/** Photos drawn under the top one; the rest wait out of sight. */
const VISIBLE = 3;

/**
 * A pile of polaroids. Swipe or tap the top one to toss it to the bottom of the pile;
 * the arrows step through them too.
 */
export default function MemoryStack({
  photos,
  aria,
  previous,
  next,
  counter,
  locale,
}: {
  photos: Photo[];
  aria: string;
  previous: string;
  next: string;
  /** `{n}` and `{total}` are filled in. */
  counter: string;
  locale: Locale;
}) {
  const n = photos.length;
  const [top, setTop] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  /** -1 or 1 while the top photo flies off to that side. */
  const [thrown, setThrown] = useState(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  function go(step: 1 | -1, side: 1 | -1 = -1) {
    window.clearTimeout(timer.current);
    setDx(0);
    if (step === 1 && !prefersReducedMotion()) {
      setThrown(side);
      timer.current = window.setTimeout(() => {
        setTop((t) => (t + 1) % n);
        setThrown(0);
      }, 260);
    } else {
      setThrown(0);
      setTop((t) => (t + step + n) % n);
    }
  }

  function onPointerDown(e: React.PointerEvent<HTMLElement>) {
    if (thrown) return;
    drag.current = { x: e.clientX, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }
  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (!drag.current) return;
    const d = e.clientX - drag.current.x;
    if (Math.abs(d) > 6) drag.current.moved = true;
    setDx(d);
  }
  function onPointerUp() {
    const state = drag.current;
    drag.current = null;
    setDragging(false);
    if (!state) return;
    if (Math.abs(dx) > THROW_AT) go(1, dx < 0 ? -1 : 1);
    else if (!state.moved) go(1, -1);
    else setDx(0);
  }
  function onPointerCancel() {
    drag.current = null;
    setDragging(false);
    setDx(0);
  }

  if (n === 0) return null;

  return (
    <div className={styles.wrap} data-reveal="">
      <div className={styles.stack} role="group" aria-roledescription="carousel" aria-label={aria}>
        {photos.map((p, i) => {
          const depth = (i - top + n) % n;
          const isTop = depth === 0;
          const tilt = TILT[i % TILT.length];
          let transform: string;
          if (isTop && thrown) transform = `translateX(${thrown * 130}%) rotate(${tilt + thrown * 24}deg)`;
          else if (isTop) transform = `translateX(${dx}px) rotate(${tilt * 0.4 + dx / 16}deg)`;
          else transform = `translate(${depth * 5}px, ${depth * 9}px) rotate(${tilt}deg) scale(${1 - depth * 0.035})`;

          return (
            <figure
              key={p.src}
              className={cx(styles.card, isTop && styles.top, isTop && dragging && styles.dragging)}
              style={{ transform, zIndex: n - depth, opacity: depth > VISIBLE || (isTop && thrown) ? 0 : 1 }}
              aria-hidden={!isTop}
              onPointerDown={isTop ? onPointerDown : undefined}
              onPointerMove={isTop ? onPointerMove : undefined}
              onPointerUp={isTop ? onPointerUp : undefined}
              onPointerCancel={isTop ? onPointerCancel : undefined}
            >
              <Image
                src={p.src}
                width={p.width}
                height={p.height}
                alt={p.alt}
                sizes="(min-width: 640px) 280px, 72vw"
                draggable={false}
                loading={depth <= 1 ? "eager" : "lazy"}
              />
              {p.caption && <figcaption>{p.caption}</figcaption>}
            </figure>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => go(-1)} aria-label={previous}>
          <Icon name="left" />
        </button>
        <span className={styles.count} aria-live="polite">
          {fill(counter, { n: localeDigits(top + 1, locale), total: localeDigits(n, locale) })}
        </span>
        <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label={next}>
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
