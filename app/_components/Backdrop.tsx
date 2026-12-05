import Image from "next/image";

import hero from "../_assets/hero.webp";
import { getDictionary } from "../_data/dictionary";
import styles from "./Backdrop.module.css";

/** Wide screens only: a blurred copy of the painting behind the column, with the names beside it. */
export default async function Backdrop() {
  const t = await getDictionary();

  return (
    <>
      <div className={styles.backdrop} aria-hidden="true">
        <Image src={hero} alt="" fill sizes="100vw" className={styles.img} />
      </div>
      <aside className={styles.names} aria-hidden="true">
        <span className="eyebrow">{t.backdrop.eyebrow}</span>
        <p className={styles.nm}>
          {t.couple.groom} <em>&amp;</em>
          <br />
          {t.couple.bride}
        </p>
        <p className={styles.dt}>{t.date.short}</p>
        <span className="eyebrow">{t.date.city}</span>
      </aside>
    </>
  );
}
