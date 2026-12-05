import Image from "next/image";

import garba from "../_assets/garba.webp";
import { getDictionary } from "../_data/dictionary";
import SectionHead from "./SectionHead";
import styles from "./Story.module.css";

export default async function Story() {
  const t = await getDictionary();

  return (
    <section className="sec" id="story" aria-labelledby="story-title">
      <SectionHead id="story-title" eyebrow={t.story.eyebrow} title={t.story.title} />
      <Image className={styles.art} src={garba} alt={t.story.alt} sizes="300px" data-reveal="" />
      <ol className={styles.miles}>
        {t.story.items.map((m) => (
          <li key={m.year} data-reveal="">
            <span className={styles.year}>{m.year}</span>
            <div>
              <b>{m.title}</b>
              <p>{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
