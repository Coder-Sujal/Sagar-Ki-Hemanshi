import Image from "next/image";

import floralA from "../_assets/floral-a.webp";
import floralB from "../_assets/floral-b.webp";
import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import styles from "./Footer.module.css";

export default async function Footer() {
  const t = await getDictionary();

  return (
    <footer className={cx("sec", styles.foot)}>
      <Image className={cx(styles.floral, styles.topRight)} src={floralA} alt="" sizes="280px" />
      <Image className={cx(styles.floral, styles.bottomLeft)} src={floralB} alt="" sizes="280px" />
      <p className={cx("deva", styles.thanks)} data-reveal="">
        {t.footer.thanks}
      </p>
      <span className="eyebrow" data-reveal="">
        {t.footer.line}
      </span>
      <p className={styles.names} data-reveal="">
        {t.couple.groom} <em>&amp;</em> {t.couple.bride}
      </p>
      <p className={styles.date} data-reveal="">
        {t.date.short}
      </p>
    </footer>
  );
}
