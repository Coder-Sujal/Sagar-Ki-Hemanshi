import Image from "next/image";

import hero from "../_assets/hero.webp";
import { couple, wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Backdrop.module.css";

/** Wide screens only: a blurred copy of the painting behind the column, with the names beside it. */
export default function Backdrop() {
  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        <Image src={hero} alt="" fill sizes="100vw" className={styles.img} />
      </div>
      <aside className={cx(styles.names)} aria-hidden="true">
        <span className="eyebrow">The wedding of</span>
        <p className={styles.nm}>
          {couple.groom} <em>&amp;</em>
          <br />
          {couple.bride}
        </p>
        <p className={styles.dt}>{wedding.dateShort}</p>
        <span className="eyebrow">{wedding.city}</span>
      </aside>
    </>
  );
}
