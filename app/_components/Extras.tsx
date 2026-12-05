import { getDictionary } from "../_data/dictionary";
import { hashtag } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Extras.module.css";
import { HashtagButton } from "./ExtrasClient";
import { Icon } from "./Icon";
import Torn from "./Torn";

export default async function Extras() {
  const t = await getDictionary();

  return (
    <section className={cx("sec", styles.share)} id="share" aria-label={t.share.aria}>
      <Torn seed={37} side="top" color="var(--sage)" />
      <div className={styles.stack}>
        <div className={styles.block} data-reveal="">
          <Icon name="camera" />
          <h3>{t.share.title}</h3>
          <span className={styles.rule} />
          <p>{t.share.text}</p>
          <HashtagButton tag={hashtag} copied={t.share.copied} selected={t.share.selected} />
        </div>
        <div className={styles.block} data-reveal="">
          <Icon name="gift" />
          <h3>{t.share.giftTitle}</h3>
          <span className={styles.rule} />
          <p>{t.share.giftText}</p>
        </div>
      </div>
      <Torn seed={41} side="bottom" color="var(--sage)" />
    </section>
  );
}
