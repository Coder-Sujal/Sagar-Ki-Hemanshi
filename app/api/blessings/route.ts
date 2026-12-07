import { connection } from "next/server";

import { MESSAGE_MAX, NAME_MAX, type Blessing, type BlessingError } from "../../_lib/blessing";
import { addBlessing, canStore, listBlessings, overLimit } from "../../_lib/blessings-store";

/* The blessings wall: GET lists the newest blessings, POST adds one. */

const SHOWN = 120;

const fail = (error: BlessingError, status: number) => Response.json({ error }, { status });

/** One line of plain text: no control characters, runs of spaces collapsed, capped in length. */
function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function GET() {
  // Always read the latest blessings at request time, never a build-time copy.
  await connection();
  try {
    const blessings = await listBlessings(SHOWN);
    return Response.json({ blessings }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[blessings] list failed", err);
    return fail("load", 503);
  }
}

export async function POST(request: Request) {
  if (!canStore) return fail("unavailable", 503);

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail("invalid", 400);
  // A hidden field people never see; bots that fill every field give themselves away.
  if (clean(body.website, 100)) return fail("invalid", 400);

  const name = clean(body.name, NAME_MAX);
  const message = clean(body.message, MESSAGE_MAX);
  if (!name || message.length < 2) return fail("invalid", 400);
  if (/https?:\/\/|www\.|\.(com|in|net|org|xyz|ru)\b/i.test(`${name} ${message}`)) return fail("link", 400);

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  try {
    // The same words sent again (a double tap, a retry) return the diya already lit.
    const same = (await listBlessings(50)).find((b) => b.name === name && b.message === message);
    if (same) return Response.json({ blessing: same });
    if (await overLimit(address)) return fail("slow", 429);
    const blessing: Blessing = { id: crypto.randomUUID(), name, message, at: Date.now() };
    await addBlessing(blessing);
    return Response.json({ blessing }, { status: 201 });
  } catch (err) {
    console.error("[blessings] save failed", err);
    return fail("unavailable", 503);
  }
}
