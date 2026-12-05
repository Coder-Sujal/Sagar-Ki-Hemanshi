import Image from "next/image";

import mandap from "../_assets/mandap.webp";
import { cx } from "../_lib/utils";
import styles from "./Saptapadi.module.css";
import SectionHead from "./SectionHead";
import Torn from "./Torn";
import Vows from "./Vows";

export default function Saptapadi() {
  return (
    <section className={cx("sec", styles.vows)} id="vows" aria-labelledby="vows-title">
      <Torn seed={23} side="top" color="var(--olive-deep)" />
      <SectionHead
        id="vows-title"
        eyebrow="सप्तपदी · Saptapadi"
        title="Seven Vows"
        sub="seven steps around the sacred fire"
      />
      <div className={styles.arch} data-reveal="">
        <Image
          src={mandap}
          alt="Watercolour of a mandap draped in blush fabric and marigolds around a small sacred fire"
          sizes="280px"
        />
        <span className={styles.agni} aria-hidden="true" />
      </div>
      <Vows />
      <Torn seed={25} side="bottom" color="var(--olive-deep)" />
    </section>
  );
}
