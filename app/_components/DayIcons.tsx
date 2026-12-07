import type { TimelineIcon } from "../_data/wedding";
import styles from "./Timeline.module.css";

/*
 * The wedding-day timeline's illustrations, drawn in colour with their moving parts as separate
 * groups. Timeline.module.css keeps them grey until the timeline line reaches their row, then
 * gives them colour and a little life. Outlines use the text colour; fills carry the colour.
 */

/** The soft glow that appears behind each icon once it is lit. */
const HALO: Record<TimelineIcon, string> = {
  safa: "rgba(232, 169, 62, 0.42)",
  drum: "rgba(199, 125, 58, 0.36)",
  garland: "rgba(217, 122, 142, 0.38)",
  agni: "rgba(242, 166, 58, 0.5)",
  thali: "rgba(231, 212, 162, 0.7)",
  doli: "rgba(140, 47, 85, 0.26)",
};

const ART: Record<TimelineIcon, React.ReactNode> = {
  safa: (
    <>
      <path fill="#E8A93E" stroke="none" d="M8 28c0-10 7-16 16-16s16 6 16 16c-5 3-10 4-16 4S13 31 8 28Z" />
      <path fill="#C2412D" stroke="none" d="M8 28c5 3 10 4 16 4s11-1 16-4l1 5c-5.5 3-11 4.2-17 4.2S12.5 36 7 33Z" />
      <g fill="#FFF4D6" stroke="none">
        <circle cx="12" cy="32.6" r="0.8" />
        <circle cx="18" cy="34.3" r="0.8" />
        <circle cx="24" cy="34.9" r="0.8" />
        <circle cx="30" cy="34.3" r="0.8" />
        <circle cx="36" cy="32.6" r="0.8" />
      </g>
      <path d="M8 28c0-10 7-16 16-16s16 6 16 16 M8 28c5 3 10 4 16 4s11-1 16-4 M8 28l-1 5c5.5 3 11 4.2 17 4.2S35.5 36 41 33l-1-5 M17 17c5 3 9 8 11 15 M33 15c-4 2.5-6 6-7 10" />
      <path className={styles.tail} stroke="#C2412D" strokeWidth="2" d="M38.5 22c3 1 5 3 5.5 6.5" />
      <g className={styles.plume}>
        <path fill="#8C2F55" stroke="none" d="M24 12.5c-2.4-3-2-6.8 1.9-9.7.7 3.5-.2 6.8-1.9 9.7Z" />
        <circle cx="24" cy="13" r="1.9" fill="#F2C14E" />
      </g>
    </>
  ),
  drum: (
    <>
      <g className={styles.dhol}>
        <path fill="#C77D3A" d="M8 16c0-3.3 7.2-6 16-6s16 2.7 16 6v16c0 3.3-7.2 6-16 6s-16-2.7-16-6Z" />
        <path stroke="#B5352F" strokeWidth="1.5" d="M13 20.5 18 36 M24 22v16 M35 20.5 30 36 M18 22l-5 13.5 M30 22l5 13.5" />
        <ellipse cx="24" cy="16" rx="16" ry="6" fill="#F6EEDC" />
      </g>
      <path className={styles.sound} stroke="#E39A2D" strokeWidth="1.8" d="M24 2.5v4.5 M19.3 4l1.9 3 M28.7 4l-1.9 3" />
    </>
  ),
  garland: (
    <g className={styles.garland}>
      <path stroke="#6E8B4E" strokeWidth="1" d="M8 6c0 18 7 28 16 28s16-10 16-28" />
      <path stroke="#E39A2D" strokeWidth="4.8" strokeDasharray="0.1 9.2" d="M8 6c0 18 7 28 16 28s16-10 16-28" />
      <path
        stroke="#D97A8E"
        strokeWidth="4.2"
        strokeDasharray="0.1 9.2"
        strokeDashoffset="-4.6"
        d="M8 6c0 18 7 28 16 28s16-10 16-28"
      />
      <path stroke="#B08D4C" strokeWidth="1.6" d="M24 34v6 M20 42h8 M24 40c-2 1-3.5 3-4 5 M24 40c2 1 3.5 3 4 5" />
    </g>
  ),
  agni: (
    <>
      <g className={styles.flame}>
        <path
          fill="#E8742A"
          d="M24 5c6 8 10 12.6 10 19a10 10 0 0 1-20 0c0-4.2 2-7 4.8-9.2.4 4 2.4 6 5.2 6.4C22.8 16 22 10.8 24 5Z"
        />
        <path fill="#F6C64B" stroke="none" d="M24 22c2.4 3 4 5 4 7.6a4 4 0 0 1-8 0c0-2.6 1.6-4.6 4-7.6Z" />
      </g>
      <path fill="#B5612E" d="M11 42l2-7h22l2 7Z" />
      <path d="M7 42h34 M15 35v-2 M33 35v-2" />
    </>
  ),
  thali: (
    <>
      <circle cx="24" cy="24" r="16" fill="#E7D4A2" />
      <circle cx="24" cy="24" r="10.5" fill="#F6EEDC" stroke="#B08D4C" strokeWidth="1" />
      <g className={styles.bowls} strokeWidth="1">
        <circle className={styles.bowl} cx="19" cy="21" r="3.1" fill="#F2C14E" />
        <circle className={styles.bowl} cx="27.5" cy="19.5" r="3.1" fill="#6E8B4E" />
        <circle className={styles.bowl} cx="28" cy="28" r="3.1" fill="#C2412D" />
        <circle className={styles.bowl} cx="19.5" cy="28.5" r="3.1" fill="#FFFDF8" />
      </g>
    </>
  ),
  doli: (
    <g className={styles.doli}>
      <path stroke="#7A4A2A" strokeWidth="2.4" d="M3 16h42" />
      <path fill="#8C2F55" d="M12 16c0-5 5.4-9 12-9s12 4 12 9Z" />
      <path fill="#E8A93E" d="M14 16h20v18H14Z" />
      <path fill="#F2D3CC" d="M20 22h8v12h-8Z" />
      <path d="M10 38h28 M14 34l-2 4 M34 34l2 4 M24 4.5v2.5" />
      <circle cx="24" cy="3.6" r="1.7" fill="#F2C14E" />
    </g>
  ),
};

export function DayIcon({ name }: { name: TimelineIcon }) {
  return (
    <span className={styles.badge} style={{ "--halo": HALO[name] } as React.CSSProperties}>
      <svg className={styles.art} viewBox="0 0 48 48" aria-hidden="true">
        {ART[name]}
      </svg>
    </span>
  );
}
