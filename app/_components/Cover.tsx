import Image, { type StaticImageData } from "next/image";

import ganesha from "../_assets/ganesha.svg";
import toran from "../_assets/toran.webp";
import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import styles from "./Cover.module.css";
import Envelope from "./Envelope";
import Torn from "./Torn";

const ganeshaUrl = `url(${(ganesha as StaticImageData).src})`;

/** First screen: olive envelope cover with the toran, Ganesh invocation and the sealed invitation. */
export default async function Cover() {
  const t = await getDictionary();

  return (
    <section className={styles.cover} id="cover" aria-label={t.cover.aria}>
      <Image
        className={styles.toran}
        src={toran}
        alt=""
        sizes="(min-width: 640px) 510px, 106vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className={styles.inner}>
        <div
          className={styles.ganesha}
          role="img"
          aria-label={t.cover.ganesha}
          style={{ WebkitMaskImage: ganeshaUrl, maskImage: ganeshaUrl }}
        />
        <p className={cx("deva", styles.invocation)}>{t.cover.invocation}</p>
        <span className="eyebrow">{t.cover.eyebrow}</span>
        <p className={styles.title}>{t.cover.title}</p>
        <p className={styles.to}>{t.cover.to}</p>
        <Envelope
          names={`${t.couple.groom} & ${t.couple.bride}`}
          cardTitle={t.cover.cardTitle}
          date={t.date.short}
          sealAria={t.cover.sealAria}
          tap={t.cover.tap}
          opened={t.cover.opened}
        />
      </div>
      <Torn seed={5} side="bottom" color="var(--olive-deep)" />
    </section>
  );
}
