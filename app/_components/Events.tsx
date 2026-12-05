import Image from "next/image";

import dress from "../_assets/dress.webp";
import { palette } from "../_data/wedding";
import { cx } from "../_lib/utils";
import EventCarousel from "./EventCarousel";
import styles from "./Events.module.css";
import SectionHead from "./SectionHead";
import Torn from "./Torn";

export default function Events() {
  return (
    <section className={cx("sec", styles.events)} id="events" aria-labelledby="events-title">
      <SectionHead
        id="events-title"
        eyebrow="Four days · Six celebrations"
        title="Celebrations"
        sub="swipe through the festivities"
      />
      <EventCarousel />

      <div className={styles.dress} data-reveal="">
        <span className="eyebrow">Dress code</span>
        <h3>Indian festive</h3>
        <Image src={dress} alt="Watercolour of an ivory and sage sherwani beside a blush pink lehenga" sizes="(min-width: 640px) 440px, 90vw" />
        <p>Embroidery, soft pastels and comfortable shoes. You will be dancing on grass and marble.</p>
        <ul className={styles.palette} aria-label="Colours we love">
          {palette.map((p) => (
            <li key={p.name}>
              <i style={{ background: p.color }} />
              {p.name}
            </li>
          ))}
        </ul>
      </div>
      <Torn seed={19} side="bottom" color="var(--paper-2)" />
    </section>
  );
}
