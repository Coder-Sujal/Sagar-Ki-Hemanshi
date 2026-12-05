import Image from "next/image";

import hero from "../_assets/hero.webp";
import { getDictionary } from "../_data/dictionary";
import styles from "./Hero.module.css";

export default async function Hero() {
  const t = await getDictionary();

  return (
    <section className={styles.hero} id="home" aria-labelledby="couple-names">
      <div className={styles.frame}>
        <Image
          className={styles.img}
          src={hero}
          alt={t.hero.alt}
          sizes="(min-width: 640px) 480px, 100vw"
          placeholder="blur"
          loading="eager"
        />
      </div>
      <div className={styles.txt}>
        <span className="eyebrow">{t.hero.eyebrow}</span>
        <h1 id="couple-names" className={styles.names}>
          {t.couple.groom} <em>&amp;</em> {t.couple.bride}
        </h1>
        <p className={styles.date}>{t.date.short}</p>
      </div>
    </section>
  );
}
