import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { lang } from "next/root-params";

import { getDictionary } from "../_data/dictionary";
import { fontVariables } from "../_lib/fonts";
import { hasLocale, locales } from "../_lib/locale";
import "../globals.css";

/* Gujarati is served at `/` (rewritten to /gu in next.config.ts) and English at `/en`. Both are prerendered. */
export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    title: t.meta.title,
    description: t.meta.description,
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
      type: "website",
      locale: t.locale === "gu" ? "gu_IN" : "en_IN",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3d4626",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const value = await lang();
  return (
    <html lang={hasLocale(value) ? value : "gu"} className={fontVariables}>
      <body>
        {children}
        {/* Vercel Web Analytics: cookieless page views, reported only from the Vercel deployment. */}
        <Analytics />
      </body>
    </html>
  );
}
