import { Fragment } from "react";

import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import SectionHead from "./SectionHead";
import styles from "./Tahuko.module.css";
import TahukoKids from "./TahukoKids";
import Torn from "./Torn";

/** Words between *asterisks* in a line of the verse are picked out in the accent colour. */
const highlight = (line: string) => line.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

/** ટહુકો: the family's little ones call the guests, as on a Gujarati kankotri. */
export default async function Tahuko() {
  const t = await getDictionary();
  const k = t.tahuko;
  // The names go in even rows of up to four (eleven make 4, 4, 3), so no row starts with a dot.
  const perRow = Math.ceil(k.names.length / Math.ceil(k.names.length / 4));

  return (
    <section className={cx("sec", styles.tahuko)} id="tahuko" aria-labelledby="tahuko-title">
      <Torn seed={11} side="top" color="var(--blush)" />
      <SectionHead id="tahuko-title" eyebrow={k.eyebrow} title={k.title} className={styles.head} />
      <TahukoKids play={k.play} hint={k.hint} />
      <div className={styles.bubble} data-reveal="">
        {k.lines.map((line) => (
          <p key={line}>{highlight(line)}</p>
        ))}
      </div>
      <p className={styles.closing} data-reveal="">
        {k.closing}
      </p>
      <p className={styles.signature} data-reveal="">
        {k.signature}
      </p>
      <ul className={styles.names} data-reveal="">
        {k.names.map((name, i) => (
          <Fragment key={name}>
            {i > 0 && i % perRow === 0 && <li className={styles.break} aria-hidden="true" />}
            <li>{name}</li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
