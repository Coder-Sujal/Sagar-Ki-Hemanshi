"use client";

import { useEffect, useState } from "react";

import { fill, localeDigits, type Locale } from "../_lib/locale";
import { cx, prefersReducedMotion } from "../_lib/utils";
import styles from "./Saptapadi.module.css";

type Vow = { numeral: string; deva: string; title: string; text: string };

/** Seven numbered steps; each opens its vow. Cycles on its own until the guest taps one. */
export default function Vows({
  items,
  listAria,
  stepLabel,
  hint,
  locale,
}: {
  items: Vow[];
  listAria: string;
  /** `{n}` and `{title}` are filled in. */
  stepLabel: string;
  /** `{n}` is filled in. */
  hint: string;
  locale: Locale;
}) {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % items.length), 5500);
    return () => window.clearInterval(id);
  }, [auto, items.length]);

  const vow = items[current];
  const number = (i: number) => localeDigits(i + 1, locale);

  return (
    <>
      <div className={styles.steps} role="tablist" aria-label={listAria}>
        {items.map((v, i) => (
          <button
            key={v.numeral}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={fill(stepLabel, { n: number(i), title: v.title })}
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
          <p className={styles.hint}>{fill(hint, { n: number(current) })}</p>
        </div>
      </div>
    </>
  );
}
