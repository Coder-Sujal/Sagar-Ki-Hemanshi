"use client";

import { useEffect, useRef, useState } from "react";

import { playlistSeed } from "../_data/wedding";
import styles from "./Extras.module.css";
import { Icon } from "./Icon";

export function HashtagButton({ tag }: { tag: string }) {
  const [note, setNote] = useState("");
  const text = useRef<HTMLSpanElement>(null);

  function selectText() {
    const sel = window.getSelection();
    if (!sel || !text.current) return;
    const range = document.createRange();
    range.selectNodeContents(text.current);
    sel.removeAllRanges();
    sel.addRange(range);
    setNote("Selected. Copy it from your keyboard menu.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(tag);
      setNote("Copied");
    } catch {
      selectText();
    }
  }

  return (
    <>
      <button type="button" className="btn" onClick={copy}>
        <span ref={text}>{tag}</span>
        <Icon name="copy" />
      </button>
      <span className={styles.copied} aria-live="polite">
        {note}
      </span>
    </>
  );
}

const STORAGE_KEY = "sh-songs";

/*
 * Song requests are kept in this browser only for now.
 * TODO: send them to the server alongside RSVPs so the DJ can see them.
 */
export function Playlist() {
  const [mine, setMine] = useState<string[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage after hydration
      if (Array.isArray(saved)) setMine(saved.filter((s) => typeof s === "string"));
    } catch {
      /* storage unavailable: start empty */
    }
  }, []);

  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const song = draft.trim();
    if (!song) return;
    const next = [...mine, song].slice(-10);
    setMine(next);
    setDraft("");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: keep it for this visit */
    }
  }

  const songs = [
    ...[...mine].reverse().map((s) => ({ s, note: "your pick" })),
    ...playlistSeed.map((s) => ({ s, note: "on the list" })),
  ];

  return (
    <>
      <form className={styles.songForm} onSubmit={add}>
        <input
          id="song"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Song and artist"
          aria-label="Song and artist"
          maxLength={120}
        />
        <button type="submit">Add</button>
      </form>
      <ul className={styles.songs}>
        {songs.map(({ s, note }, i) => (
          <li key={`${note}-${s}-${i}`}>
            <Icon name="music" />
            <span>{s}</span>
            <small>{note}</small>
          </li>
        ))}
      </ul>
    </>
  );
}
