import Image, { type StaticImageData } from "next/image";

import ganesha from "../_assets/ganesha.svg";
import toran from "../_assets/toran.webp";
import { wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Cover.module.css";
import Envelope from "./Envelope";
import Torn from "./Torn";

const ganeshaUrl = `url(${(ganesha as StaticImageData).src})`;

/** First screen: olive envelope cover with the toran, Ganesh invocation and the sealed invitation. */
export default function Cover() {
  return (
    <section className={styles.cover} id="cover" aria-label="Invitation">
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
          aria-label="Shri Ganesh"
          style={{ WebkitMaskImage: ganeshaUrl, maskImage: ganeshaUrl }}
        />
        <p className={cx("deva", styles.invocation)}>॥ श्री गणेशाय नमः ॥</p>
        <span className="eyebrow">{wedding.dateEyebrow}</span>
        <p className={styles.title}>You&rsquo;re invited</p>
        <p className={styles.to}>to the wedding celebrations of our children</p>
        <Envelope />
      </div>
      <Torn seed={5} side="bottom" color="var(--olive-deep)" />
    </section>
  );
}
