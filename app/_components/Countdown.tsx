"use client";

import { useSyncExternalStore } from "react";

import { wedding } from "../_data/wedding";
import { localeDigits, type Locale } from "../_lib/locale";
import styles from "./Welcome.module.css";

const TARGET_SECONDS = Math.floor(Date.parse(wedding.pherasAt) / 1000);

const CELLS = ["d", "h", "m", "s"] as const;

type Units = Record<(typeof CELLS)[number], string>;

/* A once-a-second clock. The server snapshot is null, so the prerendered page never bakes in a time. */
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const nowSeconds = () => Math.floor(Date.now() / 1000);
const serverNow = () => null;

function split(total: number) {
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

/** Live countdown to the pheras. */
export default function Countdown({ units, aria, locale }: { units: Units; aria: string; locale: Locale }) {
  const now = useSyncExternalStore(subscribe, nowSeconds, serverNow);
  const left = now === null ? null : split(Math.max(0, TARGET_SECONDS - now));

  return (
    <div className={styles.cd} role="timer" aria-label={aria} data-reveal="">
      {CELLS.map((key) => {
        const value = left ? localeDigits(String(left[key]).padStart(2, "0"), locale) : "--";
        return (
          <div key={key}>
            <b key={value} className={styles.tick}>
              {value}
            </b>
            <span>{units[key]}</span>
          </div>
        );
      })}
    </div>
  );
}
