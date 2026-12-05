"use client";

import type { Locale } from "../_lib/locale";
import { Icon } from "./Icon";
import styles from "./LangSwitch.module.css";

/**
 * Pill in the top-left corner of the column that opens the invitation in the other language.
 * Guests who have scrolled land on the same section in the new language.
 */
export default function LangSwitch({
  href,
  locale,
  label,
  aria,
}: {
  href: string;
  locale: Locale;
  label: string;
  aria: string;
}) {
  /* Point the link at the section in view just before the browser follows it. */
  function keepPlace(e: React.MouseEvent<HTMLAnchorElement>) {
    const fold = window.innerHeight * 0.45;
    let id = "";
    for (const section of document.querySelectorAll<HTMLElement>("main > section[id]")) {
      if (section.getBoundingClientRect().top < fold) id = section.id;
    }
    e.currentTarget.href = id && id !== "cover" ? `${href}#${id}` : href;
  }

  return (
    <a className={styles.pill} href={href} hrefLang={locale} lang={locale} aria-label={aria} onClick={keepPlace}>
      <Icon name="globe" />
      {label}
    </a>
  );
}
