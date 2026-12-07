import { getDictionary } from "../_data/dictionary";
import { cx } from "../_lib/utils";
import styles from "./Blessings.module.css";
import BlessingsWall from "./BlessingsWall";
import SectionHead from "./SectionHead";
import Torn from "./Torn";

/** Guests light a diya with a few words for the couple. Stored by app/api/blessings. */
export default async function Blessings() {
  const t = await getDictionary();
  const b = t.blessings;

  return (
    <section className={cx("sec", styles.blessings)} id="blessings" aria-labelledby="blessings-title">
      <Torn seed={31} side="top" color="var(--olive-deep)" />
      <SectionHead id="blessings-title" eyebrow={b.eyebrow} title={b.title} sub={b.sub} />
      <BlessingsWall labels={b} />
    </section>
  );
}
