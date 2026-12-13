import Image from "next/image";

import floralA from "../_assets/floral-a.webp";
import floralB from "../_assets/floral-b.webp";
import { getDictionary } from "../_data/dictionary";
import type { IntroLine } from "../_data/types";
import { cx } from "../_lib/utils";
import Countdown from "./Countdown";
import { Player } from "./Music";
import Torn from "./Torn";
import styles from "./Welcome.module.css";

const lineClass: Record<IntroLine, string> = {
  grace: styles.grace,
  home: styles.home,
  parents: styles.parents,
  link: styles.link,
  name: styles.name,
  request: styles.request,
};

/** What goes inside one line of the kankotri paragraph: see `welcome.intro` in app/_data/types.ts. */
function lineText(kind: IntroLine, text: string) {
  if (kind === "name") {
    // "Chi. *Sagar*": the honorific small and gold, the given name in script.
    const [honorific = "", given = ""] = text.split("*").map((part) => part.trim());
    return (
      <>
        <span className={styles.honorific}>{honorific}</span> <b>{given}</b>
      </>
    );
  }
  if (kind === "parents") {
    // "Smt. Shardaben & Shri Jayantibhai…": each person whole, so a narrow screen breaks after
    // the "&" (or તથા) and never inside a name. The "&" is a gold script ampersand.
    const [first, and, second] = text.split(/ (&|તથા) /);
    if (!second) return text;
    return (
      <>
        <span className={styles.person}>
          {first} {and === "&" ? <i>&amp;</i> : and}
        </span>{" "}
        <span className={styles.person}>{second}</span>
      </>
    );
  }
  return text;
}

/** The families' invitation, worded the way their printed kankotri opens, then the countdown and our song. */
export default async function Welcome() {
  const t = await getDictionary();

  return (
    <section className={cx("sec", styles.welcome)} id="welcome" aria-label={t.welcome.aria}>
      <Torn seed={9} side="top" color="var(--paper)" />
      <Image className={cx(styles.floral, styles.topLeft)} src={floralB} alt="" sizes="300px" />
      <Image className={cx(styles.floral, styles.bottomRight)} src={floralA} alt="" sizes="300px" />

      <p className={cx("deva", styles.shubh)} data-reveal="">
        {t.welcome.shubh}
      </p>
      {t.welcome.intro.map(({ kind, text }, i) => (
        <p key={i} className={lineClass[kind]} data-reveal="">
          {lineText(kind, text)}
        </p>
      ))}

      <p className={styles.cdCaption} data-reveal="">
        {t.welcome.countdownCaption}
      </p>
      <Countdown units={t.welcome.units} aria={t.welcome.countdownAria} locale={t.locale} />
      <Player labels={t.music} locale={t.locale} />
    </section>
  );
}
