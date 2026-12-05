import Image from "next/image";

import floralA from "../_assets/floral-a.webp";
import floralB from "../_assets/floral-b.webp";
import { couple, wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={cx("sec", styles.foot)}>
      <Image className={cx(styles.floral, styles.topRight)} src={floralA} alt="" sizes="280px" />
      <Image className={cx(styles.floral, styles.bottomLeft)} src={floralB} alt="" sizes="280px" />
      <p className={cx("deva", styles.thanks)} data-reveal="">
        धन्यवाद
      </p>
      <span className="eyebrow" data-reveal="">
        We can&rsquo;t wait to celebrate with you
      </span>
      <p className={styles.names} data-reveal="">
        {couple.groom} <em>&amp;</em> {couple.bride}
      </p>
      <p className={styles.date} data-reveal="">
        {wedding.dateShort}
      </p>
    </footer>
  );
}
