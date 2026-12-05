"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";

import { submitRsvp, type RsvpState } from "../_actions/rsvp";
import seal from "../_assets/seal.webp";
import { celebrations, wedding } from "../_data/wedding";
import { burstFrom } from "../_lib/utils";
import styles from "./Rsvp.module.css";

const INITIAL: RsvpState = { status: "idle" };
const EVENT_OPTIONS = celebrations.filter((c) => c.name !== "Baraat").map((c) => c.name);

function listJoin(items: string[]) {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : items[0];
}

export default function RsvpForm() {
  const [state, action, pending] = useActionState(submitRsvp, INITIAL);
  const [guests, setGuests] = useState(2);
  const [attending, setAttending] = useState(true);
  const [clientError, setClientError] = useState("");
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "saved" && card.current) burstFrom(card.current, 60, 70);
  }, [state]);

  /* Check the obvious things before the round trip, so a mistake doesn't clear the form. */
  function validate(e: React.FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget);
    if (!String(data.get("name") ?? "").trim()) {
      e.preventDefault();
      setClientError("Please add your name so we know who is coming.");
      e.currentTarget.querySelector<HTMLInputElement>("#r-name")?.focus();
      return;
    }
    if (data.get("attending") !== "no" && data.getAll("events").length === 0) {
      e.preventDefault();
      setClientError("Pick at least one celebration, or choose “Sadly no”.");
      return;
    }
    setClientError("");
  }

  if (state.status === "saved") {
    return (
      <div className={styles.form} ref={card}>
        <div className={styles.thanks} role="status">
          <Image src={seal} alt="" sizes="84px" />
          <h3>{state.attending ? `Thank you, ${state.firstName}` : `We’ll miss you, ${state.firstName}`}</h3>
          <p>
            {state.attending
              ? `We’ve saved ${state.guests} ${state.guests > 1 ? "places" : "place"} for you at the ${listJoin(state.events)}. See you in Udaipur.`
              : "Thank you for letting us know. We’ll share photos after the wedding."}
          </p>
        </div>
      </div>
    );
  }

  const error = clientError || (state.status === "error" ? state.message : "");

  return (
    <div className={styles.form} ref={card} data-reveal="">
      <h3>Kindly reply</h3>
      <p className={styles.by}>by {wedding.rsvpBy}</p>
      <form action={action} onSubmit={validate} noValidate>
        <div className={styles.field}>
          <label htmlFor="r-name">Your name</label>
          <input type="text" id="r-name" name="name" autoComplete="name" placeholder="Full name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="r-phone">Phone</label>
          <input type="tel" id="r-phone" name="phone" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" />
        </div>

        <fieldset className={styles.field}>
          <legend>Will you attend?</legend>
          <div className={styles.opts} data-size="big">
            <label className={styles.opt}>
              <input type="radio" name="attending" value="yes" defaultChecked onChange={() => setAttending(true)} />
              <span>Joyfully yes</span>
            </label>
            <label className={styles.opt}>
              <input type="radio" name="attending" value="no" onChange={() => setAttending(false)} />
              <span>Sadly no</span>
            </label>
          </div>
        </fieldset>

        <fieldset className={styles.field} disabled={!attending} data-muted={!attending || undefined}>
          <legend>Which celebrations?</legend>
          <div className={styles.opts}>
            {EVENT_OPTIONS.map((name) => (
              <label key={name} className={styles.opt}>
                <input type="checkbox" name="events" value={name} defaultChecked />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.field}>
          <span className={styles.label} id="guests-label">
            Guests including you
          </span>
          <div className={styles.count} role="group" aria-labelledby="guests-label">
            <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests">
              −
            </button>
            <output aria-live="polite">{guests}</output>
            <button type="button" onClick={() => setGuests((g) => Math.min(8, g + 1))} aria-label="More guests">
              +
            </button>
          </div>
          <input type="hidden" name="guests" value={guests} />
        </div>

        <fieldset className={styles.field}>
          <legend>Meal</legend>
          <div className={styles.opts} data-size="big">
            <label className={styles.opt}>
              <input type="radio" name="meal" value="Vegetarian" defaultChecked />
              <span>Vegetarian</span>
            </label>
            <label className={styles.opt}>
              <input type="radio" name="meal" value="Jain" />
              <span>Jain</span>
            </label>
          </div>
        </fieldset>

        <div className={styles.field}>
          <label htmlFor="r-msg">A blessing for the couple</label>
          <textarea id="r-msg" name="message" placeholder="Optional" rows={3} />
        </div>

        <p className={styles.err} role="alert">
          {error}
        </p>
        <button className="btn" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send my RSVP"}
        </button>
      </form>
    </div>
  );
}
