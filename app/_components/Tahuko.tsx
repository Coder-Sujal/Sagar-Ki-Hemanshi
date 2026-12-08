import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import SectionHead from "./SectionHead";
import styles from "./Tahuko.module.css";
import TahukoKids from "./TahukoKids";
import Torn from "./Torn";

/** ટહુકો: the family's little ones call the guests, as on a Gujarati kankotri. */
export default async function Tahuko() {
  const t = await getDictionary();
  const k = t.tahuko;

  return (
    <section className={cx("sec", styles.tahuko)} id="tahuko" aria-labelledby="tahuko-title">
      <Torn seed={11} side="top" color="var(--blush)" />
      <SectionHead id="tahuko-title" eyebrow={k.eyebrow} title={k.title} className={styles.head} />
      <TahukoKids play={k.play} hint={k.hint} />
      <div className={styles.bubble} data-reveal="">
        {k.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <p className={styles.closing} data-reveal="">
        {k.closing}
      </p>
      <p className={styles.signature} data-reveal="">
        {k.signature}
      </p>
      <ul className={styles.names} data-reveal="">
        {k.names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
