import Image from "next/image";

import mandap from "../_assets/mandap.webp";
import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import styles from "./Saptapadi.module.css";
import SectionHead from "./SectionHead";
import Torn from "./Torn";
import Vows from "./Vows";

export default async function Saptapadi() {
  const t = await getDictionary();

  return (
    <section className={cx("sec", styles.vows)} id="vows" aria-labelledby="vows-title">
      <Torn seed={23} side="top" color="var(--olive-deep)" />
      <SectionHead id="vows-title" eyebrow={t.vows.eyebrow} title={t.vows.title} sub={t.vows.sub} />
      <div className={styles.arch} data-reveal="">
        <Image src={mandap} alt={t.vows.alt} sizes="240px" />
        <span className={styles.agni} aria-hidden="true" />
      </div>
      <Vows
        items={t.vows.items}
        listAria={t.vows.listAria}
        stepLabel={t.vows.stepLabel}
        hint={t.vows.hint}
        locale={t.locale}
      />
      <Torn seed={25} side="bottom" color="var(--olive-deep)" />
    </section>
  );
}
