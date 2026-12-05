"use server";

import { celebrations } from "../_data/wedding";

export type RsvpState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "saved"; firstName: string; attending: boolean; guests: number; events: string[] };

const EVENT_NAMES = new Set(celebrations.map((c) => c.name));

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 40);
  const attending = formData.get("attending") !== "no";
  const guests = Math.min(8, Math.max(1, Number(formData.get("guests")) || 1));
  const meal = formData.get("meal") === "Jain" ? "Jain" : "Vegetarian";
  const message = String(formData.get("message") ?? "").trim().slice(0, 1000);
  const events = formData
    .getAll("events")
    .map(String)
    .filter((e) => EVENT_NAMES.has(e));

  if (!name) return { status: "error", message: "Please add your name so we know who is coming." };
  if (attending && events.length === 0) {
    return { status: "error", message: "Pick at least one celebration, or choose “Sadly no”." };
  }

  // TODO: store the RSVP (database, Google Sheet or email). Until then it is only logged on the server.
  console.info("[rsvp]", { name, phone, attending, guests, meal, events, message });

  return { status: "saved", firstName: name.split(/\s+/)[0], attending, guests, events };
}
