import Image from "next/image";

import bangles from "../_assets/bangles.webp";
import { getDictionary } from "../_data/dictionary";
import { sisterGroups } from "../_data/wedding";
import { cx } from "../_lib/utils";
import styles from "./Sisters.module.css";
import Torn from "./Torn";

/** "Kum. *Nidhi* Hasmukhbhai Chodvadiya" splits into "Kum.", "Nidhi" and "Hasmukhbhai Chodvadiya". */
function splitName(text: string) {
  const [honorific = "", given = "", lineage = ""] = text.split("*").map((part) => part.trim());
  return { honorific, given, lineage };
}

/** The groom's sisters and nieces, in a section of their own, each given name in the script face. */
export default async function Sisters() {
  const t = await getDictionary();
  const s = t.sisters;

  return (
    <section className={cx("sec", styles.sisters)} id="sisters" aria-label={s.aria}>
      <Torn seed={17} side="top" color="var(--paper)" />
      {sisterGroups.map((id) => {
        const g = s.groups[id];
        return (
          <div key={id} className={styles.group} data-reveal="">
            {/* A watercolour of glass bangles over the sisters' names. */}
            {id === "baheno" && <Image className={styles.bangles} src={bangles} alt="" sizes="210px" />}
            <h3>{g.title}</h3>
            {g.note && <p className={styles.note}>{g.note}</p>}
            <ul className={styles.names}>
              {g.names.map((name) => {
                const n = splitName(name);
                return (
                  <li key={name}>
                    <span className={styles.honorific}>{n.honorific}</span>
                    <b className={styles.given}>{n.given}</b>
                    <span className={styles.lineage}>{n.lineage}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
