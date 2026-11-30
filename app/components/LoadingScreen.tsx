"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./LoadingScreen.module.css";
import { isIntroDone, markIntroDone } from "./intro";

const PLAY_TIME = 7800; // the last animation ends at ~6.2s, then the finished card holds
const FADE_TIME = 900;

const TILES = [
  { value: 16, label: "Day" },
  { value: 2, label: "Month" },
  { value: 27, label: "Year" },
];

const COUNT_START = 1600; // ms: once the first tile has flipped into view
const COUNT_STAGGER = 280; // ms between tiles, matching their entrance
const COUNT_TIME = 2000; // ms each tile spends counting up
const MAX_FLIP = 420; // ms for one flap to fall, at the slowest

const TITLE = "Save the Date";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * When each step from 01 up to `target` happens (ms after counting starts).
 * Steps get longer towards the end, so the counter slows down as it settles.
 */
function flipSchedule(target: number) {
  const steps = target - 1;
  const weights = Array.from({ length: steps }, (_, k) => 1 + 6 * ((k + 1) / steps) ** 3);
  const total = weights.reduce((a, b) => a + b, 0);
  let at = 0;
  return weights.map((w) => {
    const gap = (COUNT_TIME * w) / total;
    const step = { at, duration: Math.min(MAX_FLIP, gap * 0.95) };
    at += gap;
    return step;
  });
}

/** A split-flap number that flips from 01 up to `target`. */
function FlipNumber({ target, delay }: { target: number; delay: number }) {
  const [flip, setFlip] = useState({ prev: 1, current: 1, duration: 0, step: 0 });

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No counting: jump straight to the final number.
      const t = setTimeout(() => setFlip({ prev: target, current: target, duration: 0, step: 0 }));
      return () => clearTimeout(t);
    }
    const timers = flipSchedule(target).map(({ at, duration }, k) =>
      setTimeout(
        () => setFlip({ prev: k + 1, current: k + 2, duration, step: k + 1 }),
        delay + at,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [target, delay]);

  const prev = pad(flip.prev);
  const current = pad(flip.current);
  return (
    <span className={styles.value} style={{ "--half": `${flip.duration / 2}ms` } as CSSProperties}>
      {/* Behind: the new number's top half and the old number's bottom half. */}
      <span className={`${styles.half} ${styles.top}`}>
        <span>{current}</span>
      </span>
      <span className={`${styles.half} ${styles.bottom}`}>
        <span>{prev}</span>
      </span>
      {/* The flap: the old top falls away, then the new bottom drops into place. */}
      {flip.step > 0 && (
        <>
          <span key={`t${flip.step}`} className={`${styles.half} ${styles.top} ${styles.leafTop}`}>
            <span>{prev}</span>
          </span>
          <span key={`b${flip.step}`} className={`${styles.half} ${styles.bottom} ${styles.leafBottom}`}>
            <span>{current}</span>
          </span>
        </>
      )}
    </span>
  );
}

type Phase = "playing" | "leaving" | "done";

export default function LoadingScreen() {
  const [phase, setPhase] = useState<Phase>("playing");

  // Tell the hero to start its video. Called directly inside the Skip click
  // so the browser treats it as a user gesture and allows sound.
  const leave = () => {
    if (!isIntroDone()) markIntroDone();
    setPhase("leaving");
  };

  useEffect(() => {
    if (phase === "playing") {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const t = setTimeout(() => leave(), reduced ? 2500 : PLAY_TIME);
      return () => clearTimeout(t);
    }
    if (phase === "leaving") {
      const t = setTimeout(() => setPhase("done"), FADE_TIME);
      return () => clearTimeout(t);
    }
  }, [phase]);

  // Keep the page behind from scrolling while the screen is up.
  const visible = phase !== "done";
  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={styles.screen} data-phase={phase}>
      <h1 className={styles.title} aria-label={TITLE}>
        {Array.from(TITLE).map((letter, i) => (
          <span
            key={i}
            className={styles.letter}
            style={{ "--l": i } as CSSProperties}
            aria-hidden="true"
          >
            {letter}
          </span>
        ))}
      </h1>

      <time className={styles.tiles} dateTime="2027-02-16" aria-label="16 February 2027">
        <span className={styles.line} aria-hidden="true" />
        {TILES.map((tile, i) => (
          <span
            key={tile.label}
            className={styles.tile}
            style={{ "--i": i } as CSSProperties}
            aria-hidden="true"
          >
            <FlipNumber target={tile.value} delay={COUNT_START + i * COUNT_STAGGER} />
            <span className={styles.label}>{tile.label}</span>
          </span>
        ))}
      </time>

      <p className={styles.names}>Sagar &amp; Hemanshi</p>
      <p className={styles.note}>
        Together with their families
        <br />
        invite you to celebrate their wedding
      </p>

      <button type="button" className={styles.skip} onClick={leave}>
        Skip
      </button>
    </div>
  );
}
