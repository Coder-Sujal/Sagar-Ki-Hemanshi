"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import seal from "../_assets/seal.webp";
import { couple, wedding } from "../_data/wedding";
import { burstFrom, prefersReducedMotion } from "../_lib/utils";
import styles from "./Cover.module.css";
import { Icon } from "./Icon";

/** The sealed envelope. Breaking the seal opens the flap, lifts the card out and scrolls on to the hero. */
export default function Envelope() {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function breakSeal(e: React.MouseEvent<HTMLButtonElement>) {
    if (open) return;
    setOpen(true);
    burstFrom(e.currentTarget, 50);
    const reduce = prefersReducedMotion();
    timer.current = window.setTimeout(
      () => document.getElementById("home")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }),
      reduce ? 0 : 2100,
    );
  }

  return (
    <div className={styles.envZone} data-open={open || undefined}>
      <div className={styles.env}>
        <div className={styles.envBack} />
        <div className={styles.envCard}>
          <span className="eyebrow">
            {couple.groom} &amp; {couple.bride}
          </span>
          <b>Save the date</b>
          <span>{wedding.dateShort}</span>
        </div>
        <div className={styles.envPocket} />
        <div className={styles.flapWrap}>
          <div className={styles.envFlap} />
        </div>
        <button
          type="button"
          className={styles.seal}
          onClick={breakSeal}
          disabled={open}
          aria-label="Break the seal and open the invitation"
        >
          <Image src={seal} alt="" sizes="78px" loading="eager" />
        </button>
      </div>
      <p className={styles.tap} aria-live="polite">
        {open ? (
          "You are warmly invited"
        ) : (
          <>
            <Icon name="up" />
            Tap the seal to open
          </>
        )}
      </p>
    </div>
  );
}
