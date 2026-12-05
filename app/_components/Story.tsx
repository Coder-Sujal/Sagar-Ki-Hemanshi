import Image from "next/image";

import garba from "../_assets/garba.webp";
import { story } from "../_data/wedding";
import SectionHead from "./SectionHead";
import styles from "./Story.module.css";

export default function Story() {
  return (
    <section className="sec" id="story" aria-labelledby="story-title">
      <SectionHead id="story-title" eyebrow="How it began" title="Our Story" />
      <Image
        className={styles.art}
        src={garba}
        alt="Watercolour of a couple dancing garba with dandiya sticks under marigolds and lanterns"
        sizes="300px"
        data-reveal=""
      />
      <ol className={styles.miles}>
        {story.map((m) => (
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
