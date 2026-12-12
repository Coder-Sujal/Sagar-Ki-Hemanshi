/** Languages the invitation is published in. Gujarati, the guests' own, lives at `/`; English at `/en`. */
export const locales = ["en", "gu"] as const;

export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Public path of each language's page. */
export const localePath: Record<Locale, string> = { en: "/en", gu: "/" };

const GUJARATI_DIGITS = "૦૧૨૩૪૫૬૭૮૯";

/** Writes the digits in a number or string in the language's own numerals. */
export function localeDigits(value: string | number, locale: Locale) {
  const text = String(value);
  return locale === "gu" ? text.replace(/[0-9]/g, (d) => GUJARATI_DIGITS[Number(d)]) : text;
}

/** Fills `{n}`-style slots in a translated template. */
export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (slot, key: string) => values[key] ?? slot);
}
