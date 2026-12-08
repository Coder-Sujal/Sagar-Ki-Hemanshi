import "server-only";

import { cacheLife } from "next/cache";

import { locales, type Locale } from "./locale";

/*
 * The Memories photos live in S3 behind CloudFront, listed in a manifest.json next to them:
 *
 *   {
 *     "photos": [
 *       { "src": "1.webp", "width": 720, "height": 720 },
 *       { "src": "2.webp", "width": 900, "height": 900, "alt": { "en": "…", "gu": "…" } }
 *     ]
 *   }
 *
 * `src` is relative to the manifest. `alt` and `caption` are optional, one string per language;
 * without `alt` a photo uses the dictionary's. MEMORIES_MANIFEST_URL is the manifest's full URL;
 * next.config.ts lets next/image load from its folder, so photos must sit in that folder.
 * Without the variable, or if the manifest can't be read, the section is left out.
 */

const manifestUrl = process.env.MEMORIES_MANIFEST_URL;

type Text = Partial<Record<Locale, string>>;
export type MemoryPhoto = { src: string; width: number; height: number; alt?: Text; caption?: Text };

const isSize = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v > 0;

function readText(v: unknown): Text | undefined {
  if (!v || typeof v !== "object") return undefined;
  const text: Text = {};
  for (const locale of locales) {
    const s = (v as Record<string, unknown>)[locale];
    if (typeof s === "string" && s.trim()) text[locale] = s.trim();
  }
  return Object.keys(text).length ? text : undefined;
}

async function readManifest(url: string): Promise<MemoryPhoto[]> {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`Memories manifest: HTTP ${res.status}`);
  const data: unknown = await res.json();
  const list = (data as { photos?: unknown } | null)?.photos;
  if (!Array.isArray(list)) throw new Error("Memories manifest: no photos list");

  const folder = new URL("./", url).href;
  return list.flatMap((item: unknown) => {
    if (!item || typeof item !== "object") return [];
    const { src, width, height, alt, caption } = item as Record<string, unknown>;
    if (typeof src !== "string" || !isSize(width) || !isSize(height)) return [];
    const href = new URL(src, url).href;
    // next.config.ts only allows the manifest's folder; anything else would fail to load.
    if (!href.startsWith(folder)) return [];
    return [{ src: href, width, height, alt: readText(alt), caption: readText(caption) }];
  });
}

async function fetchManifest(url: string): Promise<MemoryPhoto[]> {
  "use cache";
  // Errors must not leave this scope: one thrown here fails the build even when the caller catches it.
  try {
    const photos = await readManifest(url);
    // A new or reordered photo shows up within the hour, without a redeploy.
    cacheLife("hours");
    return photos;
  } catch (error) {
    console.error(error);
    // Try again in a minute rather than hiding the section for the hour.
    cacheLife("minutes");
    return [];
  }
}

/** The Memories photos, in manifest order; empty when none are configured or reachable. */
export async function getMemories(): Promise<MemoryPhoto[]> {
  return manifestUrl ? fetchManifest(manifestUrl) : [];
}
