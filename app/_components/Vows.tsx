"use client";

import { useEffect, useState } from "react";

import { vows } from "../_data/wedding";
import { cx, prefersReducedMotion } from "../_lib/utils";
import styles from "./Saptapadi.module.css";

/** Seven numbered steps; each opens its vow. Cycles on its own until the guest taps one. */
export default function Vows() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % vows.length), 5500);
    return () => window.clearInterval(id);
  }, [auto]);

  const vow = vows[current];

  return (
    <>
      <div className={styles.steps} role="tablist" aria-label="The seven vows">
        {vows.map((v, i) => (
          <button
            key={v.numeral}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Vow ${i + 1}: ${v.title}`}
            className={cx(styles.step, i < current && styles.done, i === current && styles.on)}
            onClick={() => {
              setAuto(false);
              setCurrent(i);
            }}
          >
            {v.numeral}
          </button>
        ))}
      </div>
      <div className={styles.vow} role="tabpanel" aria-live="polite">
        <div key={current} className={styles.fade}>
          <p className={cx("deva", styles.vowDeva)}>{vow.deva}</p>
          <h3>{vow.title}</h3>
          <p>{vow.text}</p>
          <p className={styles.hint}>Vow {current + 1} of 7 · tap a number to read another</p>
        </div>
      </div>
    </>
  );
}
