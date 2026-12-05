import Image from "next/image";

import hero from "../_assets/hero.webp";
import { couple, wedding } from "../_data/wedding";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="couple-names">
      <div className={styles.frame}>
        <Image
          className={styles.img}
          src={hero}
          alt="Watercolour of a bride and groom on a marble terrace looking across the lake at a white palace"
          sizes="(min-width: 640px) 480px, 100vw"
          placeholder="blur"
          loading="eager"
        />
      </div>
      <div className={styles.txt}>
        <span className="eyebrow">We&rsquo;re getting married</span>
        <h1 id="couple-names" className={styles.names}>
          {couple.groom} <em>&amp;</em> {couple.bride}
        </h1>
        <p className={styles.date}>{wedding.dateShort}</p>
      </div>
    </section>
  );
}
