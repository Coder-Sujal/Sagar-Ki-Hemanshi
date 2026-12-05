import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { hasLocale, type Locale } from "../_lib/locale";
import en from "./en";
import gu from "./gu";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, gu };

/**
 * The current page's language, read from the `[lang]` segment of the URL.
 * Server Components only: `next/root-params` fails the build if a Client Component imports this.
 */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Every word on the current page, in its language. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()];
}
