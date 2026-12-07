import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Blessing } from "./blessing";

/*
 * Where the blessings wall keeps its messages. Server only (app/api/blessings).
 *
 * - With Upstash Redis configured (Vercel's "Upstash for Redis" integration sets KV_REST_API_URL
 *   and KV_REST_API_TOKEN; plain Upstash uses UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN),
 *   blessings live in a Redis list, newest first.
 * - Otherwise they go to .data/blessings.json, so the wall works in local development and on any
 *   server with a writable disk. Vercel's disk is read-only, so there the wall needs Redis.
 */

const KEY = "blessings";
const KEEP = 500;
/** At most this many blessings from one address in RATE_WINDOW seconds. */
const RATE_LIMIT = 5;
const RATE_WINDOW = 600;

const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const useRedis = Boolean(redisUrl && redisToken);

/** False only on Vercel without Redis, where nothing can be saved. */
export const canStore = useRedis || !process.env.VERCEL;

async function redis<T>(command: (string | number)[]): Promise<T> {
  const res = await fetch(redisUrl!, {
    method: "POST",
    headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { result?: T; error?: string };
  if (!res.ok || body.error) throw new Error(`Redis ${command[0]} failed: ${body.error ?? res.status}`);
  return body.result as T;
}

const FILE = path.join(process.cwd(), ".data", "blessings.json");

async function readFileStore(): Promise<Blessing[]> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Blessing[];
  } catch {
    return [];
  }
}

/** The newest blessings first. */
export async function listBlessings(limit: number): Promise<Blessing[]> {
  if (useRedis) {
    const rows = await redis<string[]>(["LRANGE", KEY, 0, limit - 1]);
    return rows.flatMap((row) => {
      try {
        return [JSON.parse(row) as Blessing];
      } catch {
        return [];
      }
    });
  }
  return (await readFileStore()).slice(0, limit);
}

export async function addBlessing(blessing: Blessing) {
  if (useRedis) {
    await redis(["LPUSH", KEY, JSON.stringify(blessing)]);
    await redis(["LTRIM", KEY, 0, KEEP - 1]);
    return;
  }
  const all = [blessing, ...(await readFileStore())].slice(0, KEEP);
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(all, null, 2));
}

const recent = new Map<string, number[]>();

/** Counts this blessing against the sender's address; true once they have sent too many lately. */
export async function overLimit(address: string): Promise<boolean> {
  if (useRedis) {
    const key = `${KEY}:rate:${address}`;
    const count = await redis<number>(["INCR", key]);
    if (count === 1) await redis(["EXPIRE", key, RATE_WINDOW]);
    return count > RATE_LIMIT;
  }
  const now = Date.now();
  const times = (recent.get(address) ?? []).filter((t) => now - t < RATE_WINDOW * 1000);
  times.push(now);
  recent.set(address, times);
  return times.length > RATE_LIMIT;
}
