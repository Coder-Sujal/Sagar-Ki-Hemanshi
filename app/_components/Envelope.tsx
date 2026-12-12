"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import seal from "../_assets/seal.webp";
import { burstFrom, prefersReducedMotion } from "../_lib/utils";
import styles from "./Cover.module.css";
import { Icon } from "./Icon";
import { useMusic } from "./Music";

/** The sealed envelope. Breaking the seal starts our song, opens the flap, lifts the card out and scrolls on to the hero. */
export default function Envelope({
  names,
  cardTitle,
  date,
  sealAria,
  tap,
  opened,
}: {
  names: string;
  cardTitle: string;
  date: string;
  sealAria: string;
  tap: string;
  opened: string;
}) {
  const [open, setOpen] = useState(false);
  const { play } = useMusic();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function breakSeal(e: React.MouseEvent<HTMLButtonElement>) {
    if (open) return;
    setOpen(true);
    // Inside the tap itself, so phones allow the sound.
    play();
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
          <span className="eyebrow">{names}</span>
          <b>{cardTitle}</b>
          <span>{date}</span>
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
          aria-label={sealAria}
        >
          <Image src={seal} alt="" sizes="78px" loading="eager" />
        </button>
      </div>
      <p className={styles.tap} aria-live="polite">
        {open ? (
          opened
        ) : (
          <>
            <Icon name="up" />
            {tap}
          </>
        )}
      </p>
    </div>
  );
}
