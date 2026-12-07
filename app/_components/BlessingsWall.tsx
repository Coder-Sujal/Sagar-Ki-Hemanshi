"use client";

import { useEffect, useRef, useState } from "react";

import type { Dictionary } from "../_data/types";
import { MESSAGE_MAX, NAME_MAX, type Blessing, type BlessingError } from "../_lib/blessing";
import { burstFrom, cx } from "../_lib/utils";
import styles from "./Blessings.module.css";

/** Notes shown at first, and added by each "show more". */
const PAGE = 8;

function Diya({ className }: { className?: string }) {
  return (
    <svg className={cx(styles.diya, className)} viewBox="0 0 48 40" aria-hidden="true">
      <path className={styles.flame} d="M24 2c4.2 5.6 6.8 9.4 6.8 13.4a6.8 6.8 0 0 1-13.6 0c0-4 2.6-7.8 6.8-13.4Z" />
      <path className={styles.bowl} d="M3 24h42c-1.3 8.2-10 13.4-21 13.4S4.3 32.2 3 24Z" />
      <path className={styles.rim} d="M9 24c3.2-2.6 8.8-3.9 15-3.9s11.8 1.3 15 3.9" />
    </svg>
  );
}

export default function BlessingsWall({ labels }: { labels: Dictionary["blessings"] }) {
  const [items, setItems] = useState<Blessing[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ text: string; ok: boolean } | null>(null);
  const [fresh, setFresh] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/blessings")
      .then((res) => (res.ok ? (res.json() as Promise<{ blessings: Blessing[] }>) : null))
      .catch(() => null)
      .then((data) => {
        if (!live) return;
        setItems(data?.blessings ?? []);
        setLoadFailed(!data);
      });
    return () => {
      live = false;
    };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || message.trim().length < 2) {
      setNote({ text: labels.errors.invalid, ok: false });
      return;
    }
    setSending(true);
    setNote(null);
    const website = new FormData(e.currentTarget).get("website");
    let error: BlessingError = "unavailable";
    try {
      const res = await fetch("/api/blessings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { blessing?: Blessing; error?: BlessingError };
      if (res.ok && data.blessing) {
        const blessing = data.blessing;
        setItems((list) => [blessing, ...(list ?? []).filter((b) => b.id !== blessing.id)]);
        setFresh(blessing.id);
        setMessage("");
        setLoadFailed(false);
        setNote({ text: labels.thanks, ok: true });
        if (button.current) burstFrom(button.current, 40);
        return;
      }
      if (data.error && data.error in labels.errors) error = data.error;
    } catch {
      // Offline or the server is down: the "unavailable" message covers it.
    } finally {
      setSending(false);
    }
    setNote({ text: labels.errors[error], ok: false });
  }

  return (
    <>
      <form className={styles.form} onSubmit={submit} noValidate data-reveal="">
        <Diya className={cx(styles.formDiya, fresh && styles.lit)} />
        <label className={styles.field}>
          <span>{labels.name}</span>
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={NAME_MAX}
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            required
          />
        </label>
        <label className={styles.field}>
          <span>{labels.message}</span>
          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={MESSAGE_MAX}
            rows={3}
            placeholder={labels.messagePlaceholder}
            required
          />
        </label>
        {/* Left empty by people; bots that fill every field are turned away by the server. */}
        <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button ref={button} type="submit" className={cx("btn", styles.submit)} disabled={sending}>
          {sending ? labels.sending : labels.submit}
        </button>
        <p className={styles.privacy}>{labels.privacy}</p>
        <p className={cx(styles.note, note && !note.ok && styles.noteError)} role="status" aria-live="polite">
          {note?.text}
        </p>
      </form>

      {items === null && <p className={styles.status}>{labels.loading}</p>}
      {items !== null && items.length === 0 && (
        <p className={styles.status}>{loadFailed ? labels.errors.load : labels.empty}</p>
      )}
      {items !== null && items.length > 0 && (
        <ul className={styles.wall} aria-label={labels.wallAria}>
          {items.slice(0, shown).map((b) => (
            <li key={b.id} className={cx(styles.blessing, b.id === fresh && styles.fresh)}>
              <Diya />
              <p>{b.message}</p>
              <span>{b.name}</span>
            </li>
          ))}
        </ul>
      )}
      {items !== null && items.length > shown && (
        <button type="button" className={cx("btn btn-line", styles.more)} onClick={() => setShown((s) => s + PAGE)}>
          {labels.more}
        </button>
      )}
    </>
  );
}
