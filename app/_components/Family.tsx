import Image from "next/image";

import kalash from "../_assets/kalash.webp";
import peacocks from "../_assets/peacocks.webp";
import sprig from "../_assets/sprig.webp";
import toran from "../_assets/toran.webp";
import { getDictionary } from "../_data/dictionary";
import { familyGroups } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Family.module.css";
import { Icon } from "./Icon";
import SectionHead from "./SectionHead";
import Torn from "./Torn";

/**
 * One entry from the card: the honorific and given name(s) first, then the father's or husband's
 * name and surname on a quieter line. "Shri *Vipulbhai* Babubhai Chodvadiya" splits into
 * "Shri Vipulbhai" / "Babubhai Chodvadiya". `wide` sets it across both columns.
 */
function Name({ text, place, wide }: { text: string; place?: string; wide: boolean }) {
  const parts = text.split("*");
  const lineage = parts.length > 1 ? parts.pop()!.trim() : "";
  return (
    <li className={cx(wide && styles.wide)}>
      <span className={styles.who}>
        {parts.map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>))}
      </span>
      {lineage && <span className={styles.lineage}>{lineage}</span>}
      {place && <span className={styles.place}>{place}</span>}
    </li>
  );
}

/** Two given names make a couple: "Smt. *Hansaben* & Shri *Mansukhbhai* Haribhai Chodvadiya". */
const isCouple = (name: string) => name.split("*").length > 3;

/**
 * The family's names, group by group: the inside page of a kankotri, made a doorway with a toran
 * over it and a kalash at its threshold. A marigold sprig divides the groups, except over the
 * Darshanabhilashi ("longing to see you"), where two peacocks gaze at each other.
 */
export default async function Family() {
  const t = await getDictionary();
  const f = t.family;

  return (
    <section className={cx("sec", styles.family)} id="family" aria-labelledby="family-title">
      <Torn seed={13} side="top" color="var(--paper-2)" />
      <SectionHead id="family-title" eyebrow={f.eyebrow} title={f.title} sub={f.sub} />

      <div className={styles.page}>
        <Image className={styles.toran} src={toran} alt="" sizes="(min-width: 640px) 450px, 100vw" />

        {familyGroups.map((id, index) => {
          const g = f.groups[id];
          // Couples span both columns; single names pair up, and an odd one out is centred on its own row.
          const oddSingles = g.names.filter((name) => !isCouple(name)).length % 2 === 1;
          return (
            <div key={id} className={styles.group} data-reveal="">
              {index > 0 &&
                (id === "darshan" ? (
                  <Image className={styles.peacocks} src={peacocks} alt="" sizes="270px" />
                ) : (
                  <Image className={styles.sprig} src={sprig} alt="" sizes="124px" />
                ))}
              {/* A lit diya over the elders whose blessings the family asks for. */}
              {id === "divyaAashish" && (
                <span className={styles.diya}>
                  <Icon name="diya" />
                </span>
              )}
              <h3>
                <Icon name="curl" />
                <span>{g.title}</span>
                <Icon name="curl" className={styles.mirror} />
              </h3>
              {g.note && <p className={styles.note}>{g.note}</p>}
              <ul className={styles.names}>
                {g.names.map((name, i) => (
                  <Name
                    key={name}
                    text={name}
                    place={g.place}
                    wide={isCouple(name) || (oddSingles && i === g.names.length - 1)}
                  />
                ))}
              </ul>
            </div>
          );
        })}

        <Image className={styles.kalash} src={kalash} alt="" sizes="118px" />
      </div>
    </section>
  );
}
