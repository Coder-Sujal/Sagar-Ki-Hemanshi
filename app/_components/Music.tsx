"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { localeDigits, type Locale } from "../_lib/locale";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import styles from "./Music.module.css";

/*
 * A soft tanpura drone synthesised with Web Audio, so the site ships no audio file.
 * Swap this for the couple's real song later by replacing the engine with an <audio> element.
 */

const SA = 130.81; // C3
const NOTES = [SA * 0.75, SA, SA, SA / 2]; // Pa, Sa, Sa, low Sa: the classic tanpura cycle
const TRACK_SECONDS = 210;

type Engine = { ac: AudioContext; master: GainNode; seq?: number; step: number };

type MusicState = { playing: boolean; toggle: () => void; elapsed: () => number };

const MusicContext = createContext<MusicState | null>(null);

function pluck(engine: Engine, freq: number, at: number) {
  const { ac, master } = engine;
  const saw = ac.createOscillator();
  const shimmer = ac.createOscillator();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();
  saw.type = "sawtooth";
  saw.frequency.value = freq;
  shimmer.type = "triangle";
  shimmer.frequency.value = freq * 2.003;
  filter.type = "lowpass";
  filter.Q.value = 6;
  filter.frequency.setValueAtTime(2600, at);
  filter.frequency.exponentialRampToValueAtTime(420, at + 3);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.09, at + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 3.6);
  saw.connect(filter);
  shimmer.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  saw.start(at);
  shimmer.start(at);
  saw.stop(at + 3.7);
  shimmer.stop(at + 3.7);
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const engine = useRef<Engine | null>(null);
  const startedAt = useRef(0);
  const pausedAfter = useRef(0);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () => () => {
      if (!engine.current) return;
      window.clearInterval(engine.current.seq);
      void engine.current.ac.close();
    },
    [],
  );

  const toggle = useCallback(async () => {
    if (!engine.current) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ac = new Ctor();
      const master = ac.createGain();
      master.gain.value = 0;
      master.connect(ac.destination);
      engine.current = { ac, master, step: 0 };
    }
    const e = engine.current;
    if (playing) {
      e.master.gain.setTargetAtTime(0, e.ac.currentTime, 0.4);
      window.clearInterval(e.seq);
      pausedAfter.current = performance.now() - startedAt.current;
      setPlaying(false);
      return;
    }
    await e.ac.resume();
    e.master.gain.setTargetAtTime(0.6, e.ac.currentTime, 0.8);
    e.seq = window.setInterval(() => {
      pluck(e, NOTES[e.step % NOTES.length], e.ac.currentTime + 0.05);
      e.step++;
    }, 950);
    startedAt.current = performance.now() - pausedAfter.current;
    setPlaying(true);
  }, [playing]);

  const elapsed = useCallback(
    () => ((playing ? performance.now() - startedAt.current : pausedAfter.current) / 1000) % TRACK_SECONDS,
    [playing],
  );

  return <MusicContext value={{ playing, toggle, elapsed }}>{children}</MusicContext>;
}

function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside <MusicProvider>");
  return ctx;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type PlayerLabels = {
  eyebrow: string;
  track: string;
  shuffle: string;
  previous: string;
  play: string;
  pause: string;
  next: string;
  repeat: string;
};

/** The "press play on our song" card from the welcome section. */
export function Player({ labels, locale }: { labels: PlayerLabels; locale: Locale }) {
  const { playing, toggle, elapsed } = useMusic();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setSeconds(elapsed()), 500);
    return () => window.clearInterval(id);
  }, [playing, elapsed]);

  return (
    <div className={styles.player} data-reveal="">
      <span className="eyebrow">{labels.eyebrow}</span>
      <p className={styles.track}>{labels.track}</p>
      <div className={styles.bar}>
        <i style={{ width: `${(seconds / TRACK_SECONDS) * 100}%` }} />
      </div>
      <div className={styles.times}>
        <span>{localeDigits(mmss(seconds), locale)}</span>
        <span>{localeDigits(mmss(TRACK_SECONDS), locale)}</span>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={labels.shuffle} disabled>
          <Icon name="shuffle" />
        </button>
        <button type="button" aria-label={labels.previous} disabled>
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
