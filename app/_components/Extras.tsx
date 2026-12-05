import { couple } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Extras.module.css";
import { HashtagButton, Playlist } from "./ExtrasClient";
import { Icon } from "./Icon";
import Torn from "./Torn";

export default function Extras() {
  return (
    <section className={cx("sec", styles.share)} id="share" aria-label="Share, playlist and shagun">
      <Torn seed={37} side="top" color="var(--sage)" />
      <div className={styles.stack}>
        <div className={styles.block} data-reveal="">
          <Icon name="camera" />
          <h3>Share the love</h3>
          <span className={styles.rule} />
          <p>Tag your photos and stories so we can see the days through your eyes.</p>
          <HashtagButton tag={couple.hashtag} />
        </div>
        <div className={styles.block} data-reveal="">
          <Icon name="music" />
          <h3>Sangeet playlist</h3>
          <span className={styles.rule} />
          <p>Which song gets you on the dance floor? Add it and the DJ will play it.</p>
          <Playlist />
        </div>
        <div className={styles.block} data-reveal="">
          <Icon name="gift" />
          <h3>Shagun</h3>
          <span className={styles.rule} />
          <p>Your presence is the greatest gift. If you wish to bless us, a shagun box will be kept at the reception.</p>
        </div>
      </div>
      <Torn seed={41} side="bottom" color="var(--sage)" />
    </section>
  );
}
