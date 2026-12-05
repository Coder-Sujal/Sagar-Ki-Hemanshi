import Image from "next/image";

import floralA from "../_assets/floral-a.webp";
import floralB from "../_assets/floral-b.webp";
import { wedding } from "../_data/wedding";
import { cx } from "../_lib/utils";
import Countdown from "./Countdown";
import { Player } from "./Music";
import Torn from "./Torn";
import styles from "./Welcome.module.css";

export default function Welcome() {
  return (
    <section className={cx("sec", styles.welcome)} id="welcome" aria-label="Invitation from the families">
      <Torn seed={9} side="top" color="var(--paper)" />
      <Image className={cx(styles.floral, styles.topLeft)} src={floralB} alt="" sizes="300px" />
      <Image className={cx(styles.floral, styles.bottomRight)} src={floralA} alt="" sizes="300px" />

      <p className={cx("deva", styles.shubh)} data-reveal="">॥ शुभ विवाह ॥</p>
      <p className={styles.blessing} data-reveal="">
        With the blessings of our grandparents and the love of our parents
      </p>
      <div className={styles.parents} data-reveal="">
        <div>
          <b>{wedding.parents.groom}</b>
          <span>parents of the groom</span>
        </div>
        <div>
          <b>{wedding.parents.bride}</b>
          <span>parents of the bride</span>
        </div>
      </div>
      <p className={styles.request} data-reveal="">
        request the pleasure of your company as their children begin a life together
      </p>

      <p className={styles.cdCaption} data-reveal="">
        Counting down to the pheras
      </p>
      <Countdown />
      <Player />
    </section>
  );
}
