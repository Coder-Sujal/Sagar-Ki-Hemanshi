"use client";

import Image from "next/image";
import { useRef } from "react";

import kids from "../_assets/tahuko.webp";
import { burstFrom, prefersReducedMotion } from "../_lib/utils";
import styles from "./Tahuko.module.css";

/*
 * A short dhol beat synthesised with Web Audio, like the tanpura in Music.tsx, so no audio file ships.
 * "dha" is the deep bass skin, "ta" the sharp treble skin.
 */
let audio: { ac: AudioContext; noise: AudioBuffer } | null = null;

function engine() {
  if (audio) return audio;
  const Ctx =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ac = new Ctx();
  const noise = ac.createBuffer(1, Math.round(ac.sampleRate * 0.2), ac.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  audio = { ac, noise };
  return audio;
}

function stroke(at: number, kind: "dha" | "ta") {
  const { ac, noise } = audio!;
  const out = ac.createGain();
  out.gain.value = 0.55;
  out.connect(ac.destination);

  if (kind === "dha") {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, at);
    osc.frequency.exponentialRampToValueAtTime(52, at + 0.32);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.9, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.5);
    osc.connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + 0.52);
  }

  const slap = ac.createBufferSource();
  const band = ac.createBiquadFilter();
  const gain = ac.createGain();
  slap.buffer = noise;
  band.type = "bandpass";
  band.frequency.value = kind === "ta" ? 2400 : 900;
  band.Q.value = 1.3;
  gain.gain.setValueAtTime(kind === "ta" ? 0.7 : 0.35, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + (kind === "ta" ? 0.11 : 0.06));
  slap.connect(band).connect(gain).connect(out);
  slap.start(at);
  slap.stop(at + 0.15);
}

/** Dha, ti-ta, dha: one bar of a bhangra-style kaharva. */
const BEAT: [number, "dha" | "ta"][] = [
  [0, "dha"],
  [0.21, "ta"],
  [0.32, "ta"],
  [0.43, "dha"],
  [0.64, "ta"],
];

function playDhol() {
  const e = engine();
  if (!e) return;
  void e.ac.resume();
  const start = e.ac.currentTime + 0.03;
  for (const [offset, kind] of BEAT) stroke(start + offset, kind);
}

/** The children's illustration. A tap plays a dhol beat, bounces them and throws petals. */
export default function TahukoKids({ play, hint }: { play: string; hint: string }) {
  const button = useRef<HTMLButtonElement>(null);

  function onTap() {
    playDhol();
    const el = button.current;
    if (!el || prefersReducedMotion()) return;
    el.classList.remove(styles.bounce);
    void el.offsetWidth; // restart the animation on every tap
    el.classList.add(styles.bounce);
    burstFrom(el, 36, el.getBoundingClientRect().height * 0.3);
  }

  return (
    <>
      <button ref={button} type="button" className={styles.kids} onClick={onTap} aria-label={play} data-reveal="">
        <Image src={kids} alt="" sizes="(min-width: 640px) 290px, 70vw" />
      </button>
      <p className={styles.hint}>{hint}</p>
    </>
  );
}
