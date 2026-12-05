import Image from "next/image";

import palace from "../_assets/palace.webp";
import { faq, wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import SectionHead from "./SectionHead";
import Torn from "./Torn";
import styles from "./Venue.module.css";

export default function Venue() {
  return (
    <section className={cx("sec", styles.venue)} id="venue" aria-labelledby="venue-title">
      <Torn seed={29} side="top" color="var(--paper-2)" />
      <SectionHead id="venue-title" eyebrow="Where to find us" title="The Venue" className={styles.head} />
      <Image
        className={styles.palace}
        src={palace}
        alt="Watercolour of a white lake palace with domes reflected in calm water"
        sizes="(min-width: 640px) 480px, 100vw"
        data-reveal=""
      />
      <h3 className={styles.name} data-reveal="">
        {wedding.venue.name}
      </h3>
      <address className={styles.address} data-reveal="">
        {wedding.venue.address}
      </address>
      <a className="btn" href={wedding.venue.mapsUrl} target="_blank" rel="noopener" data-reveal="">
        <Icon name="pin" />
        Open in Maps
      </a>

      <div className={styles.faq}>
        {faq.map((item, i) => (
          <details key={item.title} open={i === 0} data-reveal="">
            <summary>
              <Icon name={item.icon} />
              {item.title}
              <Icon name="chev" className={styles.chev} />
            </summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
      <Torn seed={31} side="bottom" color="var(--paper-2)" />
    </section>
  );
}
