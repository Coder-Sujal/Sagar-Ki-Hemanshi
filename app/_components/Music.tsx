"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from "react";

import { localeDigits, type Locale } from "../_lib/locale";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import styles from "./Music.module.css";

/*
 * The couple's song (app/_data/wedding.ts), streamed from CloudFront by one <audio> element.
 * Nothing downloads until a guest breaks the seal or presses play; then it loops until they pause it.
 */

type Song = { src: string; seconds: number };

type MusicState = {
  playing: boolean;
  /** Start the song, or carry on if it is already playing. */
  play: () => void;
  toggle: () => void;
  /** Back to the beginning, and play. */
  restart: () => void;
  /** Jump to a point in the song, in seconds. */
  seek: (t: number) => void;
  /** How far into the song we are, and how long it is, in seconds. */
  at: number;
  length: number;
};

const MusicContext = createContext<MusicState | null>(null);

const FADE_IN_MS = 800;
const FADE_OUT_MS = 300;

export function MusicProvider({ song, children }: { song: Song; children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const fade = useRef(0);
  /** A jump asked for before the file has loaded, made once it has. */
  const pendingSeek = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(song.seconds);

  // Cache Components keeps a page alive but hidden after the guest leaves it (for the other
  // language, say), and hidden audio keeps playing. Stop the song when its page is hidden.
  useLayoutEffect(() => {
    const a = audio.current;
    return () => {
      window.clearInterval(fade.current);
      if (!a) return;
      a.pause();
      a.volume = 1;
      setPlaying(false);
    };
  }, []);

  /**
   * Ramps the volume. A timer rather than animation frames, so a fade still finishes if the guest
   * locks their phone mid-way. iPhones ignore page volume, so there the song just starts and stops.
   */
  const fadeTo = useCallback((a: HTMLAudioElement, to: number, ms: number, then?: () => void) => {
    window.clearInterval(fade.current);
    const from = a.volume;
    const start = performance.now();
    fade.current = window.setInterval(() => {
      const k = Math.min(1, (performance.now() - start) / ms);
      a.volume = Math.min(1, Math.max(0, from + (to - from) * k));
      if (k < 1) return;
      window.clearInterval(fade.current);
      then?.();
    }, 25);
  }, []);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    setPlaying(true);
    if (a.paused) a.volume = 0;
    a.play().catch(() => setPlaying(false));
    fadeTo(a, 1, FADE_IN_MS);
  }, [fadeTo]);

  const pause = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    setPlaying(false);
    fadeTo(a, 0, FADE_OUT_MS, () => {
      a.pause();
      a.volume = 1; // so playing it again from the phone's lock screen isn't silent
    });
  }, [fadeTo]);

  const seek = useCallback((t: number) => {
    const a = audio.current;
    if (!a) return;
    if (a.readyState === a.HAVE_NOTHING) pendingSeek.current = t;
    else a.currentTime = t;
    setAt(t);
  }, []);

  const restart = useCallback(() => {
    seek(0);
    if (!playing) play();
  }, [seek, playing, play]);

  return (
    <MusicContext value={{ playing, play, toggle: playing ? pause : play, restart, seek, at, length }}>
      <audio
        ref={audio}
        src={song.src}
        preload="none"
        loop
        // Follow the element too, for play and pause from the phone's lock screen.
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
        onLoadedMetadata={(e) => {
          if (pendingSeek.current === null) return;
          e.currentTarget.currentTime = pendingSeek.current;
          pendingSeek.current = null;
        }}
        onTimeUpdate={(e) => setAt(Math.floor(e.currentTarget.currentTime * 2) / 2)}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setLength(d);
        }}
      />
      {children}
    </MusicContext>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside <MusicProvider>");
  return ctx;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Keys that move along the timeline, and by how many seconds. Home goes back to the start. */
const SEEK_KEYS: Record<string, number> = {
  ArrowLeft: -5,
  ArrowDown: -5,
  ArrowRight: 5,
  ArrowUp: 5,
  PageDown: -30,
  PageUp: 30,
};

/** The progress bar, which is also a slider: tap or drag it to jump, or use the arrow keys. */
function Timeline({ label, locale }: { label: string; locale: Locale }) {
  const { at, length, seek } = useMusic();
  // While a finger is down, follow it but only jump when it lifts, so the song doesn't stutter.
  const [drag, setDrag] = useState<number | null>(null);
  const shown = drag ?? at;

  const timeAt = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * length;
  };

  return (
    <>
      <div
        className={cx(styles.seek, drag !== null && styles.dragging)}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={Math.floor(length)}
        aria-valuenow={Math.floor(shown)}
        aria-valuetext={localeDigits(mmss(shown), locale)}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag(timeAt(e));
        }}
        onPointerMove={(e) => {
          if (drag !== null) setDrag(timeAt(e));
        }}
        onPointerUp={(e) => {
          if (drag === null) return;
          seek(timeAt(e));
          setDrag(null);
        }}
        // A vertical swipe that starts on the bar scrolls the page instead.
        onPointerCancel={() => setDrag(null)}
        onKeyDown={(e) => {
          if (e.key !== "Home" && !(e.key in SEEK_KEYS)) return;
          e.preventDefault();
          seek(e.key === "Home" ? 0 : Math.min(length, Math.max(0, at + SEEK_KEYS[e.key])));
        }}
      >
        <div className={styles.bar}>
          <i style={{ width: `${Math.min(1, shown / length) * 100}%` }} />
        </div>
      </div>
      <div className={styles.times}>
        <span>{localeDigits(mmss(shown), locale)}</span>
        <span>{localeDigits(mmss(length), locale)}</span>
      </div>
    </>
  );
}

type PlayerLabels = {
  eyebrow: string;
  track: string;
  artist: string;
  seek: string;
  shuffle: string;
  restart: string;
  play: string;
  pause: string;
  next: string;
  repeat: string;
};

/** The "press play on our song" card from the welcome section. */
export function Player({ labels, locale }: { labels: PlayerLabels; locale: Locale }) {
  const { playing, toggle, restart } = useMusic();

  return (
    <div className={styles.player} data-reveal="">
      <span className="eyebrow">{labels.eyebrow}</span>
      <p className={styles.track}>{labels.track}</p>
      <p className={styles.artist}>{labels.artist}</p>
      <Timeline label={labels.seek} locale={locale} />
      <div className={styles.controls}>
        <button type="button" aria-label={labels.shuffle} disabled>
          <Icon name="shuffle" />
        </button>
        <button type="button" aria-label={labels.restart} title={labels.restart} onClick={restart}>
          <Icon name="prev" />
        </button>
        <button type="button" className={styles.play} onClick={toggle} aria-label={playing ? labels.pause : labels.play}>
          <Icon name={playing ? "pause" : "play"} />
        </button>
        <button type="button" aria-label={labels.next} disabled>
          <Icon name="next" />
        </button>
        <button type="button" aria-label={labels.repeat} disabled>
          <Icon name="repeat" />
        </button>
      </div>
    </div>
  );
}

/** Floating play/pause button pinned to the top-right of the invitation column. */
export function MusicButton({ playLabel, pauseLabel }: { playLabel: string; pauseLabel: string }) {
  const { playing, toggle } = useMusic();
  return (
    <button
      type="button"
      className={cx(styles.fab, playing && styles.on)}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? pauseLabel : playLabel}
    >
      <span className={styles.eq}>
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
