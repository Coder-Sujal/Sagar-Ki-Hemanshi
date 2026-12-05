import Image from "next/image";

import floralA from "../_assets/floral-a.webp";
import floralB from "../_assets/floral-b.webp";
import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import Countdown from "./Countdown";
import { Player } from "./Music";
import Torn from "./Torn";
import styles from "./Welcome.module.css";

export default async function Welcome() {
  const t = await getDictionary();
  const { parents } = t.welcome;

  return (
    <section className={cx("sec", styles.welcome)} id="welcome" aria-label={t.welcome.aria}>
      <Torn seed={9} side="top" color="var(--paper)" />
      <Image className={cx(styles.floral, styles.topLeft)} src={floralB} alt="" sizes="300px" />
      <Image className={cx(styles.floral, styles.bottomRight)} src={floralA} alt="" sizes="300px" />

      <p className={cx("deva", styles.shubh)} data-reveal="">
        {t.welcome.shubh}
      </p>
      <p className={styles.blessing} data-reveal="">
        {t.welcome.blessing}
      </p>
      <div className={styles.parents} data-reveal="">
        {[parents.groom, parents.bride].map((p) => (
          <div key={p.role}>
            <b>{p.father}</b>
            <i>&amp;</i>
            <b>{p.mother}</b>
            <span>{p.role}</span>
          </div>
        ))}
      </div>
      <p className={styles.request} data-reveal="">
        {t.welcome.request}
      </p>

      <p className={styles.cdCaption} data-reveal="">
        {t.welcome.countdownCaption}
      </p>
      <Countdown units={t.welcome.units} aria={t.welcome.countdownAria} locale={t.locale} />
      <Player labels={t.music} locale={t.locale} />
    </section>
  );
}
