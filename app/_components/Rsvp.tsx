import Image from "next/image";

import jharokha from "../_assets/jharokha.webp";
import { cx } from "../_lib/utils";
import RsvpForm from "./RsvpForm";
import styles from "./Rsvp.module.css";
import SectionHead from "./SectionHead";

export default function Rsvp() {
  return (
    <section className={cx("sec", styles.rsvp)} id="rsvp" aria-labelledby="rsvp-title">
      <SectionHead id="rsvp-title" eyebrow="Will you join us?" title="RSVP" />
      <div className={styles.window} data-reveal="">
        <Image
          src={jharokha}
          alt="Watercolour of a haveli window framed by marigold garlands with diyas on the sill"
          sizes="320px"
        />
      </div>
      <RsvpForm />
    </section>
  );
}
