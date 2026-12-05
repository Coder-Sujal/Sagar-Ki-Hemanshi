import Image from "next/image";

import palace from "../_assets/palace.webp";
import { getDictionary } from "../_data/dictionary";
import { faq, wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import SectionHead from "./SectionHead";
import Torn from "./Torn";
import styles from "./Venue.module.css";

export default async function Venue() {
  const t = await getDictionary();

  return (
    <section className={cx("sec", styles.venue)} id="venue" aria-labelledby="venue-title">
      <Torn seed={29} side="top" color="var(--paper-2)" />
      <SectionHead id="venue-title" eyebrow={t.venue.eyebrow} title={t.venue.title} className={styles.head} />
      <Image
        className={styles.palace}
        src={palace}
        alt={t.venue.alt}
        sizes="(min-width: 640px) 480px, 100vw"
        data-reveal=""
      />
      <h3 className={styles.name} data-reveal="">
        {t.venue.name}
      </h3>
      <address className={styles.address} data-reveal="">
        {t.venue.address}
      </address>
      <a className="btn" href={wedding.mapsUrl} target="_blank" rel="noopener" data-reveal="">
        <Icon name="pin" />
        {t.venue.openMaps}
      </a>

      <div className={styles.faq}>
        {faq.map((icon, i) => (
          <details key={icon} open={i === 0} data-reveal="">
            <summary>
              <Icon name={icon} />
              {t.venue.faq[icon].title}
              <Icon name="chev" className={styles.chev} />
            </summary>
            <p>{t.venue.faq[icon].body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
