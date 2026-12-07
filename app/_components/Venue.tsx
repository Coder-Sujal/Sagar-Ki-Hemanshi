import Image from "next/image";

import venue from "../_assets/venue.webp";
import { getDictionary } from "../_data/dictionary";
import { places } from "../_data/wedding";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import SectionHead from "./SectionHead";
import Torn from "./Torn";
import styles from "./Venue.module.css";

export default async function Venue() {
  const t = await getDictionary();
  const palace = t.places.palace;

  return (
    <section className={cx("sec", styles.venue)} id="venue" aria-labelledby="venue-title">
      <Torn seed={29} side="top" color="var(--paper-2)" />
      <SectionHead id="venue-title" eyebrow={t.venue.eyebrow} title={t.venue.title} className={styles.head} />
      <Image
        className={styles.art}
        src={venue}
        alt={t.venue.alt}
        sizes="(min-width: 640px) 480px, 100vw"
        data-reveal=""
      />
      <h3 className={styles.name} data-reveal="">
        {palace.name}
      </h3>
      <address className={styles.address} data-reveal="">
        {palace.address}
      </address>
      <a className="btn" href={places.palace.mapsUrl} target="_blank" rel="noopener" data-reveal="">
        <Icon name="pin" />
        {t.venue.openMaps}
      </a>
    </section>
  );
}
