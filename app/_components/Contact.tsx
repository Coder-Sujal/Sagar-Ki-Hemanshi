import Image from "next/image";

import telephone from "../_assets/telephone.webp";
import { getDictionary } from "../_data/dictionary";
import { contacts } from "../_data/wedding";
import { fill } from "../_lib/locale";
import { cx } from "../_lib/utils";
import styles from "./Contact.module.css";
import { Icon } from "./Icon";
import SectionHead from "./SectionHead";
import Torn from "./Torn";

/** "Shri *Jayantibhai* Haribhai Chodvadiya" splits into "Shri", "Jayantibhai" and "Haribhai Chodvadiya". */
function splitName(text: string) {
  const [honorific = "", given = "", lineage = ""] = text.split("*").map((part) => part.trim());
  return { honorific, given, lineage };
}

/**
 * Who to call with questions: a cream card like the family's kankotri page, with a watercolour
 * telephone garlanded in marigolds sitting on its top edge. Each name is printed the way the
 * family's lists print it, over a number that dials.
 */
export default async function Contact() {
  const t = await getDictionary();
  const c = t.contact;

  return (
    <section className={cx("sec", styles.contact)} id="contact" aria-labelledby="contact-title">
      <Torn seed={43} side="top" color="var(--paper)" />
      <SectionHead id="contact-title" eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
      <div data-reveal="">
        <Image className={styles.telephone} src={telephone} alt="" sizes="250px" />
        <ul className={styles.card}>
          {contacts.map(({ id, tel }) => {
            const p = c.people[id];
            const n = splitName(p.name);
            return (
              <li key={id}>
                <span className={styles.honorific}>{n.honorific}</span>
                <b className={styles.given}>{n.given}</b>
                <span className={styles.lineage}>{n.lineage}</span>
                <a
                  className={styles.call}
                  href={`tel:${tel}`}
                  aria-label={fill(c.call, { name: p.name.replaceAll("*", ""), phone: p.phone })}
                >
                  <Icon name="phone" />
                  {p.phone}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
