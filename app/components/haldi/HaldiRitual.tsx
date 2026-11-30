"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { GROOM_MOTHER as RIG, REST, palmAt, reachHeight, type Pose } from "./rig";

/* ------------------------------------------------------------------ */
/* Scene geometry (backdrop viewBox units)                             */
/* ------------------------------------------------------------------ */

const W = 5209;
const H = 3646;
const FLOOR = 3480; // y of the walker's feet
const P = 0.667; // puppet scale: kit units → scene units

// Seated couple artwork: viewBox 795 98 3560 3547, drawn at 50%.
const COUPLE = { x: 1714, y: 1646, w: 1780, h: 1774 };
const fromCouple = (x: number, y: number): [number, number] => [COUPLE.x + (x - 795) * 0.5, COUPLE.y + (y - 98) * 0.5];
const GROOM_CHEEKS = [fromCouple(1870, 700), fromCouple(2205, 700)];
const BRIDE_CHEEKS = [fromCouple(2925, 725), fromCouple(3255, 725)];

const HOME_X = 400;
const BOWL_ROOT_X = 700;
const DIP = { ua: -25, fa: -15 };
const CARRY = { ua: -15, fa: -75 }; // hand held up in front while walking with haldi
const REACH_FA = -25;

const dipPalm = palmAt(RIG, DIP.ua, DIP.fa);
const BOWL: [number, number] = [BOWL_ROOT_X + dipPalm[0] * P, FLOOR + dipPalm[1] * P];

/** Where to stand, and how to lift the arm, so the palm lands on a cheek. */
function reachFor([cx, cy]: [number, number]) {
  const { ua, palm } = reachHeight(RIG, (cy - FLOOR) / P, REACH_FA);
  return { ua, rootX: cx - palm[0] * P };
}
const AT_GROOM = reachFor(GROOM_CHEEKS[0]);
const AT_BRIDE = reachFor(BRIDE_CHEEKS[0]);

/* ------------------------------------------------------------------ */
/* Choreography                                                        */
/* ------------------------------------------------------------------ */

type State = Pose & {
  x: number;
  face: number; // 1 = facing right, -1 = facing left (values between = mid-turn)
  swing: number; // 0..1 how much walking gait is applied
  frontSwing: number; // 0..1 whether the front arm swings (0 while carrying haldi)
};

type Cue = "haldi" | "groom" | "bride" | "done";
type Segment = { dur: number; to: Partial<State>; ease?: "linear" | "inOut"; cue?: Cue };

const SPEED = 750; // scene units per second
const STRIDE = 260; // scene units per step

const START: State = { ...REST, x: HOME_X, face: 1, swing: 0, frontSwing: 1 };

function walk(fromX: number, toX: number, extra: Partial<State> = {}): Segment[] {
  const dur = Math.abs(toX - fromX) / SPEED;
  return [
    { dur: 0.18, to: { swing: 1, ...extra } },
    { dur, to: { x: toX }, ease: "linear" },
    { dur: 0.18, to: { swing: 0 } },
  ];
}

const SEQUENCE: Segment[] = [
  // 1. Walk to the haldi bowl and scoop some up
  ...walk(HOME_X, BOWL_ROOT_X),
  { dur: 0.45, to: { ua: DIP.ua, fa: DIP.fa, head: 10 } },
  { dur: 0.3, to: { ua: DIP.ua + 7, fa: DIP.fa - 8 }, cue: "haldi" },
  { dur: 0.45, to: { ...CARRY, head: 0 } },
  // 2. Groom first
  ...walk(BOWL_ROOT_X, AT_GROOM.rootX, { frontSwing: 0 }),
  { dur: 0.55, to: { ua: AT_GROOM.ua, fa: REACH_FA, head: -5 } },
  { dur: 0.25, to: { ua: AT_GROOM.ua - 4 }, cue: "groom" },
  { dur: 0.3, to: { ua: AT_GROOM.ua + 2 } },
  { dur: 0.4, to: { ...CARRY, head: 0 } },
  // 3. Then the bride
  ...walk(AT_GROOM.rootX, AT_BRIDE.rootX),
  { dur: 0.55, to: { ua: AT_BRIDE.ua, fa: REACH_FA, head: -5 } },
  { dur: 0.25, to: { ua: AT_BRIDE.ua - 4 }, cue: "bride" },
  { dur: 0.3, to: { ua: AT_BRIDE.ua + 2 } },
  { dur: 0.45, to: { ua: 0, fa: 0, head: 0, frontSwing: 1 } },
  // 4. Turn around, walk back, face the couple again
  { dur: 0.35, to: { face: -1 } },
  ...walk(AT_BRIDE.rootX, HOME_X),
  { dur: 0.35, to: { face: 1 }, cue: "done" },
];

const TOTAL = SEQUENCE.reduce((s, seg) => s + seg.dur, 0);

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Resolve the choreography at time `t` (seconds). Also returns the cues passed so far. */
function stateAt(t: number): { s: State; cues: Cue[] } {
  let s = START;
  const cues: Cue[] = [];
  let at = 0;
  for (const seg of SEQUENCE) {
    const target = { ...s, ...seg.to };
    if (t < at + seg.dur) {
      const k = (t - at) / seg.dur;
      const e = seg.ease === "linear" ? k : easeInOut(k);
      const out = { ...s };
      for (const key of Object.keys(seg.to) as (keyof State)[]) out[key] = lerp(s[key], target[key], e);
      return { s: out, cues };
    }
    if (seg.cue) cues.push(seg.cue);
    s = target;
    at += seg.dur;
  }
  return { s, cues };
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type Refs = {
  root: SVGGElement | null;
  head: SVGGElement | null;
  back: SVGGElement | null;
  front: SVGGElement | null;
  fore: SVGGElement | null;
  haldi: SVGGElement | null;
};

export default function HaldiRitual() {
  const reduce = !!useReducedMotion();
  const refs = useRef<Refs>({ root: null, head: null, back: null, front: null, fore: null, haldi: null });
  const playing = useRef<{ start: number; phase: number; lastX: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [touched, setTouched] = useState({ groom: false, bride: false });
  const fired = useRef(new Set<Cue>());

  const apply = useCallback((s: State, phase: number, idleT: number) => {
    const r = refs.current;
    if (!r.root) return;
    const w = s.swing;
    const sw = Math.sin(phase);
    // idle breathing when standing still
    const idle = 1 - w;
    const breath = 1 + Math.sin(idleT * 2.1) * 0.006 * idle;
    const head = s.head + Math.sin(phase * 2) * 1.5 * w + Math.sin(idleT * 1.3) * 1.5 * idle;
    const back = s.back + sw * 24 * w + Math.sin(idleT * 1.1) * 2.5 * idle;
    const ua = s.ua - sw * 22 * w * s.frontSwing - Math.sin(idleT * 1.1 + 0.6) * 2 * idle * s.frontSwing;
    const bob = -Math.abs(sw) * 50 * w;
    const tilt = 2.5 * w;

    r.root.setAttribute(
      "transform",
      `translate(${s.x} ${FLOOR + bob * P}) scale(${s.face * P} ${P * breath}) rotate(${tilt})`,
    );
    r.back?.setAttribute("transform", `translate(${RIG.shoulderBack.join(" ")}) rotate(${back})`);
    r.head?.setAttribute("transform", `translate(${RIG.neck.join(" ")}) rotate(${head})`);
    r.front?.setAttribute("transform", `translate(${RIG.shoulderFront.join(" ")}) rotate(${ua})`);
    r.fore?.setAttribute("transform", `translate(${RIG.elbow.join(" ")}) rotate(${s.fa})`);
  }, []);

  // One animation loop: idle breathing at rest, the ritual when playing.
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const idleT = reduce ? 0 : (now - t0) / 1000;
      const play = playing.current;
      if (play) {
        const t = (now - play.start) / 1000;
        const { s, cues } = stateAt(t);
        play.phase += (Math.abs(s.x - play.lastX) / STRIDE) * Math.PI;
        play.lastX = s.x;
        apply(s, play.phase, idleT);
        for (const c of cues) {
          if (fired.current.has(c)) continue;
          fired.current.add(c);
          if (c === "haldi") refs.current.haldi?.setAttribute("opacity", "1");
          if (c === "groom") setTouched((v) => ({ ...v, groom: true }));
          if (c === "bride") {
            setTouched((v) => ({ ...v, bride: true }));
            refs.current.haldi?.setAttribute("opacity", "0.35");
          }
        }
        if (t >= TOTAL) {
          playing.current = null;
          refs.current.haldi?.setAttribute("opacity", "0");
          setBusy(false);
        }
      } else {
        apply(START, 0, idleT);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [apply, reduce]);

  const start = () => {
    if (busy) return;
    setTouched({ groom: false, bride: false });
    if (reduce) {
      // No walking: just show the result.
      setTouched({ groom: true, bride: true });
      return;
    }
    fired.current = new Set();
    playing.current = { start: performance.now(), phase: 0, lastX: HOME_X };
    setBusy(true);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      start();
    }
  };

  const part = (id: string) => <use href={`${RIG.sprite}#${id}`} />;
  const smudges = (cheeks: [number, number][], on: boolean) =>
    cheeks.map(([x, y], i) => (
      <ellipse
        key={i}
        cx={x}
        cy={y}
        rx={34}
        ry={26}
        fill="url(#haldi-smudge)"
        style={{
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(0.3)",
          transformBox: "fill-box",
          transformOrigin: "center",
          transition: "opacity 400ms ease, transform 500ms cubic-bezier(.3,1.6,.5,1)",
        }}
      />
    ));

  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden rounded-2xl bg-ivory shadow-[inset_0_0_0_1px_rgba(201,162,39,0.35)]">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="img" aria-label="Haldi ceremony: the bride and groom seated, with the groom's mother ready to apply haldi">
          <defs>
            <radialGradient id="haldi-smudge">
              <stop offset="0%" stopColor="#ffc400" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#f7b801" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#f7b801" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brass" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#e7c26a" />
              <stop offset="100%" stopColor="#a8772a" />
            </linearGradient>
          </defs>

          <image href="/illustrations/haldi/backdrop.svg" width={W} height={H} preserveAspectRatio="xMidYMid slice" />
          <image href="/illustrations/haldi/seated/couple.svg" x={COUPLE.x} y={COUPLE.y} width={COUPLE.w} height={COUPLE.h} />
          {smudges(GROOM_CHEEKS, touched.groom)}
          {smudges(BRIDE_CHEEKS, touched.bride)}

          {/* The puppet */}
          <g
            ref={(el) => {
              refs.current.root = el;
            }}
            role="button"
            tabIndex={0}
            aria-label={`${RIG.label}: tap to apply haldi to the couple`}
            aria-disabled={busy}
            onClick={start}
            onKeyDown={onKey}
            className={`group outline-none ${busy ? "cursor-default" : "cursor-pointer"}`}
          >
            {/* generous invisible hit area */}
            <rect x={-500} y={-RIG.height - 40} width={1100} height={RIG.height + 60} fill="transparent" />
            <g ref={(el) => { refs.current.back = el; }}>{part("armBack")}</g>
            <g ref={(el) => { refs.current.head = el; }}>{part("head")}</g>
            {part("body")}
            <g ref={(el) => { refs.current.front = el; }}>
              {part("upperArm")}
              <g ref={(el) => { refs.current.fore = el; }}>
                {part("forearm")}
                {/* haldi on the palm */}
                <g ref={(el) => { refs.current.haldi = el; }} opacity={0} style={{ transition: "opacity 250ms" }}>
                  <ellipse cx={RIG.palm[0] + 10} cy={RIG.palm[1] + 40} rx={95} ry={70} fill="#ffc400" stroke="#2b2420" strokeWidth={10} />
                  <ellipse cx={RIG.palm[0] - 15} cy={RIG.palm[1] + 20} rx={30} ry={18} fill="#ffe27a" />
                </g>
              </g>
            </g>
            {/* name tag, only while idle */}
            {!busy && (
              <g className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <rect x={-420} y={-RIG.height - 330} width={840} height={200} rx={100} fill="#f8ecdc" stroke="#c9a227" strokeWidth={10} />
                <text x={0} y={-RIG.height - 195} textAnchor="middle" fontSize={110} fontFamily="var(--font-cormorant), serif" fontWeight={700} fill="#7b2d26">
                  {RIG.label}
                </text>
              </g>
            )}
          </g>

          {/* Haldi bowl on a little stool (drawn in front of the walker) */}
          <g aria-hidden>
            <rect x={BOWL[0] - 150} y={BOWL[1] + 150} width={300} height={44} rx={10} fill="#8f3a32" stroke="#2b2420" strokeWidth={8} />
            <rect x={BOWL[0] - 125} y={BOWL[1] + 190} width={34} height={FLOOR - BOWL[1] - 190} fill="#7b2d26" stroke="#2b2420" strokeWidth={8} />
            <rect x={BOWL[0] + 91} y={BOWL[1] + 190} width={34} height={FLOOR - BOWL[1] - 190} fill="#7b2d26" stroke="#2b2420" strokeWidth={8} />
            <path
              d={`M ${BOWL[0] - 175} ${BOWL[1] + 20} Q ${BOWL[0] - 165} ${BOWL[1] + 160} ${BOWL[0]} ${BOWL[1] + 155} Q ${BOWL[0] + 165} ${BOWL[1] + 160} ${BOWL[0] + 175} ${BOWL[1] + 20} Z`}
              fill="url(#brass)"
              stroke="#2b2420"
              strokeWidth={8}
            />
            <ellipse cx={BOWL[0]} cy={BOWL[1] + 20} rx={175} ry={40} fill="#ffc400" stroke="#2b2420" strokeWidth={8} />
            <ellipse cx={BOWL[0] - 40} cy={BOWL[1] + 10} rx={60} ry={14} fill="#ffe27a" />
          </g>
        </svg>
      </div>

      <p className="mt-4 text-center text-sm text-ink/70" aria-live="polite">
        {busy
          ? "Applying haldi…"
          : touched.bride
            ? "Haldi applied! Tap the groom's mother to watch again."
            : "Tap the groom's mother to start the haldi ritual."}
      </p>
    </div>
  );
}
