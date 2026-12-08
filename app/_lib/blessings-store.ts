import "server-only";

import { createHmac } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { createClient } from "@supabase/supabase-js";

import type { Blessing } from "./blessing";
import type { Database } from "./database.types";

/*
 * Where the blessings wall keeps its messages. Server only (app/api/blessings).
 *
 * - With Supabase configured (SUPABASE_URL and SUPABASE_SECRET_KEY), blessings live in the
 *   public.blessings table, created by supabase/blessings.sql. Only this server can reach it: the
 *   secret key never leaves the server, and the table grants nothing to the publishable key.
 *   To take a blessing off the wall, set its `hidden` column to true in the Table Editor.
 * - Otherwise they go to .data/blessings.json, so the wall works in local development without a
 *   database. Vercel's disk is read-only, so there the wall needs Supabase.
 */

/** At most this many blessings from one address in RATE_WINDOW seconds. */
const RATE_LIMIT = 5;
const RATE_WINDOW = 600;
/** The file store keeps only the newest this many. */
const KEEP = 500;

const supabaseUrl = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

const db =
  supabaseUrl && secretKey
    ? createClient<Database>(supabaseUrl, secretKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      })
    : null;

/** False only on Vercel without Supabase, where nothing can be saved. */
export const canStore = Boolean(db) || !process.env.VERCEL;

const COLUMNS = "id, name, message, created_at";

type Row = Pick<Database["public"]["Tables"]["blessings"]["Row"], "id" | "name" | "message" | "created_at">;

const toBlessing = (row: Row): Blessing => ({
  id: String(row.id),
  name: row.name,
  message: row.message,
  at: Date.parse(row.created_at),
});

/** The sender's address, keyed with the secret so the stored value cannot be turned back into it. */
const hashAddress = (address: string) => createHmac("sha256", secretKey!).update(address).digest("base64url");

function check(error: { message: string; code?: string } | null, what: string) {
  if (error) throw new Error(`Supabase ${what} failed: ${error.code ?? ""} ${error.message}`.trim());
}

const FILE = path.join(process.cwd(), ".data", "blessings.json");

async function readFileStore(): Promise<Blessing[]> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Blessing[];
  } catch {
    return [];
  }
}

/** The newest blessings on the wall, newest first. */
export async function listBlessings(limit: number): Promise<Blessing[]> {
  if (db) {
    const { data, error } = await db
      .from("blessings")
      .select(COLUMNS)
      .eq("hidden", false)
      .order("created_at", { ascending: false })
      .limit(limit);
    check(error, "list");
    return (data ?? []).map(toBlessing);
  }
  return (await readFileStore()).slice(0, limit);
}

/** Saves a blessing and returns it as the wall shows it. */
export async function addBlessing({
  name,
  message,
  address,
}: {
  name: string;
  message: string;
  address: string;
}): Promise<Blessing> {
  if (db) {
    const { data, error } = await db
      .from("blessings")
      .insert({ name, message, ip_hash: hashAddress(address) })
      .select(COLUMNS)
      .single();
    check(error, "insert");
    return toBlessing(data!);
  }
  const blessing: Blessing = { id: crypto.randomUUID(), name, message, at: Date.now() };
  const all = [blessing, ...(await readFileStore())].slice(0, KEEP);
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(all, null, 2));
  return blessing;
}

const recent = new Map<string, number[]>();

/** True once this address has sent RATE_LIMIT blessings in the last RATE_WINDOW seconds. */
export async function overLimit(address: string): Promise<boolean> {
  if (db) {
    const since = new Date(Date.now() - RATE_WINDOW * 1000).toISOString();
    const { count, error } = await db
      .from("blessings")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", hashAddress(address))
      .gte("created_at", since);
    check(error, "rate check");
    return (count ?? 0) >= RATE_LIMIT;
  }
  // The file store counts attempts in memory, this one included.
  const now = Date.now();
  const times = (recent.get(address) ?? []).filter((t) => now - t < RATE_WINDOW * 1000);
  times.push(now);
  recent.set(address, times);
  return times.length > RATE_LIMIT;
}
