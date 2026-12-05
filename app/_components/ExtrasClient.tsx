"use client";

import { useRef, useState } from "react";

import styles from "./Extras.module.css";
import { Icon } from "./Icon";

export function HashtagButton({ tag, copied, selected }: { tag: string; copied: string; selected: string }) {
  const [note, setNote] = useState("");
  const text = useRef<HTMLSpanElement>(null);

  function selectText() {
    const sel = window.getSelection();
    if (!sel || !text.current) return;
    const range = document.createRange();
    range.selectNodeContents(text.current);
    sel.removeAllRanges();
    sel.addRange(range);
    setNote(selected);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(tag);
      setNote(copied);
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
