"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { CAST, ROWS, SCENE, TALLEST, type CastMember, type Row } from "./cast";

const ART = "/illustrations/haldi";

/* ------------------------------------------------------------------ */
/* Particles: haldi powder + marigold petals                           */
/* ------------------------------------------------------------------ */

type Particle = {
  id: number;
  x: number; // start, px within the scene
  y: number;
  dx: number; // travel, px
  dy: number;
  rise: number; // how far it flies up before gravity wins, px
  rot: number;
  size: number;
  color: string;
  kind: "petal" | "dust";
  duration: number;
};

const PETAL_COLORS = ["#ff7a1a", "#ff9a1f", "#ffc21a", "#f5a300", "#e85d04"];
const DUST_COLORS = ["#ffd23f", "#f7b801", "#ffc93c", "#fbe38e"];
const MAX_PARTICLES = 180;
const HOLD_DELAY = 220; // ms before a press counts as "hold"
const HOLD_RATE = 55; // ms between sprays while holding

let nextId = 0;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

function makeBurst(x: number, y: number, count: number, spread = 1): Particle[] {
  return Array.from({ length: count }, () => {
    const kind = Math.random() < 0.55 ? "dust" : "petal";
    const angle = rand(-Math.PI, 0); // upward half-circle
    const power = rand(30, 110) * spread;
    return {
      id: nextId++,
      x,
      y,
      dx: Math.cos(angle) * power * 1.4,
      dy: rand(60, 160),
      rise: Math.sin(angle) * power,
      rot: rand(-360, 360),
      size: kind === "dust" ? rand(4, 9) : rand(8, 14),
      color: kind === "dust" ? pick(DUST_COLORS) : pick(PETAL_COLORS),
      kind,
      duration: rand(0.9, 1.6),
    };
  });
}

function makeShower(width: number, height: number, count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    id: nextId++,
    x: rand(0, width),
    y: rand(-60, -10),
    dx: rand(-60, 60),
    dy: height + 80,
    rise: 0,
    rot: rand(-540, 540),
    size: rand(9, 16),
    color: pick(PETAL_COLORS),
    kind: "petal" as const,
    duration: rand(2.4, 4.2),
  }));
}

function ParticleView({ p, onDone }: { p: Particle; onDone: (id: number) => void }) {
  return (
    <motion.span
      aria-hidden
      className="absolute left-0 top-0"
      style={{
        width: p.size,
        height: p.kind === "petal" ? p.size * 0.62 : p.size,
        background: p.color,
        borderRadius: p.kind === "petal" ? "80% 0 80% 0" : "50%",
        filter: p.kind === "dust" ? "blur(0.6px)" : undefined,
        boxShadow: p.kind === "dust" ? `0 0 6px ${p.color}` : undefined,
      }}
      initial={{ x: p.x, y: p.y, opacity: 1, scale: 0.5, rotate: 0 }}
      animate={{
        x: [p.x, p.x + p.dx * 0.6, p.x + p.dx],
        y: [p.y, p.y + p.rise, p.y + p.dy],
        rotate: p.rot,
        scale: 1,
        opacity: [1, 1, 0],
      }}
      transition={{ duration: p.duration, ease: "easeOut", times: [0, 0.35, 1] }}
      onAnimationComplete={() => onDone(p.id)}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Ambient petals drifting down (fixed values: no hydration mismatch)  */
/* ------------------------------------------------------------------ */

const AMBIENT = [
  { left: 8, delay: 0, duration: 11, size: 10, color: "#ff9a1f" },
  { left: 22, delay: 4.5, duration: 13, size: 8, color: "#ffc21a" },
  { left: 37, delay: 2, duration: 12, size: 11, color: "#ff7a1a" },
  { left: 53, delay: 6.5, duration: 14, size: 9, color: "#ffc21a" },
  { left: 68, delay: 1, duration: 12.5, size: 10, color: "#e85d04" },
  { left: 81, delay: 5, duration: 11.5, size: 8, color: "#ff9a1f" },
  { left: 93, delay: 3, duration: 13.5, size: 11, color: "#ffc21a" },
];

function AmbientPetals() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {AMBIENT.map((a, i) => (
        <motion.span
          key={i}
          className="absolute"
          style={{
            left: `${a.left}%`,
            width: a.size,
            height: a.size * 0.62,
            background: a.color,
            borderRadius: "80% 0 80% 0",
            opacity: 0.85,
          }}
          initial={{ top: "-4%" }}
          animate={{ top: ["-4%", "104%"], x: [0, 18, -12, 10, 0], rotate: [0, 120, 240, 360] }}
          transition={{ duration: a.duration, delay: a.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A single character                                                  */
/* ------------------------------------------------------------------ */

type CharacterProps = {
  member: CastMember;
  index: number;
  applied: boolean;
  animate: boolean; // idle loops on (in view, motion allowed)
  reduce: boolean;
  onApply: (member: CastMember, el: HTMLElement) => void;
  hopSignal: number; // bump to make everyone cheer
};

function Character({ member, index, applied, animate, reduce, onApply, hopSignal }: CharacterProps) {
  const row = ROWS[member.row];
  const [scope, animateHop] = useAnimate<HTMLDivElement>();
  const heightPct = (member.h / TALLEST) * row.height;

  const hop = useCallback(
    (big = false) => {
      if (reduce || !scope.current) return;
      animateHop(
        scope.current,
        { y: big ? [0, -30, 0, -10, 0] : [0, -18, 0, -6, 0], rotate: [0, -3, 3, -1, 0] },
        { duration: big ? 0.9 : 0.7, ease: "easeOut" },
      );
    },
    [animateHop, reduce, scope],
  );

  // Group cheer when everyone has haldi, staggered left → right.
  useEffect(() => {
    if (hopSignal === 0) return;
    const t = setTimeout(() => hop(true), (member.x / 100) * 500);
    return () => clearTimeout(t);
  }, [hopSignal, hop, member.x]);

  return (
    <div
      className="absolute -translate-x-1/2 hover:z-10 focus-within:z-10"
      style={{
        left: `${member.x}%`,
        bottom: `${row.bottom}%`,
        height: `${heightPct}%`,
        aspectRatio: `${member.w} / ${member.h}`,
      }}
    >
      <motion.button
        type="button"
        aria-label={`Apply haldi to ${member.label}`}
        aria-pressed={applied}
        className="group pointer-events-none relative block h-full w-full cursor-pointer rounded-full outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 140, damping: 16 }}
        whileHover={reduce ? undefined : { y: -8, scale: 1.04 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        onClick={(e) => {
          onApply(member, e.currentTarget);
          hop();
        }}
      >
        {/*
          Hit area follows the figure (head + body) instead of the whole
          rectangle, so people in the back row stay tappable between the
          front-row characters. Events bubble up to the button.
        */}
        <span
          aria-hidden
          className="pointer-events-auto absolute rounded-full"
          style={{
            left: `${member.face.x * 100}%`,
            top: `${member.face.y * 100}%`,
            width: "40%",
            height: "19%",
            translate: "-50% -55%",
          }}
        />
        <span
          aria-hidden
          className="pointer-events-auto absolute bottom-0 left-1/2 w-[62%] -translate-x-1/2 rounded-t-[40%]"
          style={{ top: `${(member.face.y + 0.07) * 100}%` }}
        />

        {/* Name tag */}
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-ivory/95 px-2.5 py-0.5 font-serif text-[11px] font-semibold text-maroon opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-sm">
          {member.label}
        </span>

        <motion.div ref={scope} className="relative h-full w-full" style={{ transformOrigin: "50% 100%" }}>
          {/* Idle "breathing" sway; each character on its own rhythm */}
          <motion.div
            className="relative h-full w-full"
            style={{ transformOrigin: "50% 100%" }}
            animate={animate ? { scaleY: [1, 1.012, 1], rotate: [0, index % 2 ? 0.7 : -0.7, 0] } : { scaleY: 1, rotate: 0 }}
            transition={
              animate
                ? { duration: 3 + (index % 4) * 0.45, repeat: Infinity, ease: "easeInOut", delay: index * 0.21 }
                : { duration: 0.3 }
            }
          >
            <Image
              src={`${ART}/characters/${member.id}.svg`}
              alt=""
              fill
              sizes="(max-width: 640px) 22vw, 160px"
              draggable={false}
              className="pointer-events-none select-none object-contain"
            />

            {/* Haldi smudges on both cheeks */}
            <AnimatePresence>
              {applied &&
                [-1, 1].map((side) => (
                  <motion.span
                    key={side}
                    aria-hidden
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      left: `${(member.face.x + side * 0.1) * 100}%`,
                      top: `${member.face.y * 100}%`,
                      width: "11%",
                      aspectRatio: "1.3",
                      translate: "-50% -50%",
                      background:
                        "radial-gradient(closest-side, rgba(255,196,0,0.95), rgba(247,184,1,0.65) 60%, rgba(247,184,1,0))",
                      mixBlendMode: "multiply",
                    }}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.2 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  />
                ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A parallax layer (one per row)                                      */
/* ------------------------------------------------------------------ */

function Layer({ pointer, depth, children }: { pointer: MotionValue<number>; depth: number; children: React.ReactNode }) {
  const x = useTransform(pointer, (v) => v * -depth);
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ x }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export default function HaldiScene() {
  const reduce = !!useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef, { margin: "120px" });

  const [particles, setParticles] = useState<Particle[]>([]);
  const [applied, setApplied] = useState<Set<string>>(() => new Set());
  const [celebrate, setCelebrate] = useState(0);

  // Pointer parallax (-1 … 1 across the scene), smoothed with a spring.
  const pointerRaw = useMotionValue(0);
  const pointer = useSpring(pointerRaw, { stiffness: 60, damping: 18 });
  const backdropX = useTransform(pointer, (v) => v * 4);

  // Press-and-hold shower
  const hold = useRef<{ timer?: ReturnType<typeof setTimeout>; spray?: ReturnType<typeof setInterval>; x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  const addParticles = useCallback((ps: Particle[]) => {
    setParticles((cur) => [...cur, ...ps].slice(-MAX_PARTICLES));
  }, []);
  const removeParticle = useCallback((id: number) => {
    setParticles((cur) => cur.filter((p) => p.id !== id));
  }, []);

  const local = (clientX: number, clientY: number) => {
    const r = sceneRef.current!.getBoundingClientRect();
    return { x: clientX - r.left, y: clientY - r.top, w: r.width, h: r.height };
  };

  const stopHold = useCallback(() => {
    const h = hold.current;
    clearTimeout(h.timer);
    clearInterval(h.spray);
    h.timer = h.spray = undefined;
  }, []);
  useEffect(() => stopHold, [stopHold]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.button !== 0) return;
    const p = local(e.clientX, e.clientY);
    const h = hold.current;
    h.x = p.x;
    h.y = p.y;
    h.active = false;
    stopHold();
    h.timer = setTimeout(() => {
      h.active = true;
      h.spray = setInterval(() => addParticles(makeBurst(h.x, h.y, 4, 1.3)), HOLD_RATE);
    }, HOLD_DELAY);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = local(e.clientX, e.clientY);
    hold.current.x = p.x;
    hold.current.y = p.y;
    if (!reduce && e.pointerType === "mouse") pointerRaw.set((p.x / p.w) * 2 - 1);
  };

  const onApply = (member: CastMember, el: HTMLElement) => {
    // A long press already showered petals; don't also count it as a tap.
    if (hold.current.active) return;
    const r = el.getBoundingClientRect();
    const fx = r.left + r.width * member.face.x;
    const fy = r.top + r.height * member.face.y;
    if (!reduce) {
      const p = local(fx, fy);
      addParticles(makeBurst(p.x, p.y, 22));
    }
    if (applied.has(member.id)) return;
    const next = new Set(applied).add(member.id);
    setApplied(next);
    if (next.size === CAST.length) {
      setCelebrate((c) => c + 1);
      if (!reduce && sceneRef.current) {
        const { width, height } = sceneRef.current.getBoundingClientRect();
        addParticles(makeShower(width, height, 70));
      }
    }
  };

  const reset = () => setApplied(new Set());
  const done = applied.size === CAST.length;
  const rows: Row[] = ["back", "front"];

  return (
    <div className="w-full">
      {/*
        Viewport. On phones the stage is zoomed to 125% and the empty curtain
        edges are cropped, so the characters stay big enough to tap.
      */}
      <div className="relative aspect-[8/7] w-full overflow-hidden rounded-2xl bg-ivory shadow-[inset_0_0_0_1px_rgba(201,162,39,0.35)] sm:aspect-[5209/3646]">
      <div
        ref={sceneRef}
        className="absolute bottom-0 left-1/2 w-[125%] -translate-x-1/2 touch-pan-y select-none [-webkit-touch-callout:none] sm:w-full"
        style={{ aspectRatio: `${SCENE.w} / ${SCENE.h}` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopHold}
        onPointerCancel={stopHold}
        onPointerLeave={(e) => {
          stopHold();
          if (e.pointerType === "mouse") pointerRaw.set(0);
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Backdrop: mandap, marigold strings, drapes */}
        <motion.div className="absolute inset-[-2%]" style={{ x: backdropX }}>
          <Image
            src={`${ART}/backdrop.svg`}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            draggable={false}
            className="pointer-events-none object-cover"
          />
        </motion.div>

        {!reduce && inView && <AmbientPetals />}

        {rows.map((row) => (
          <Layer key={row} pointer={pointer} depth={reduce ? 0 : ROWS[row].depth}>
            {CAST.filter((m) => m.row === row).map((m) => (
              <Character
                key={m.id}
                member={m}
                index={CAST.indexOf(m)}
                applied={applied.has(m.id)}
                animate={inView && !reduce}
                reduce={reduce}
                onApply={onApply}
                hopSignal={celebrate}
              />
            ))}
          </Layer>
        ))}

        {/* Particles above everything */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {particles.map((p) => (
            <ParticleView key={p.id} p={p} onDone={removeParticle} />
          ))}
        </div>
      </div>

        {/* Celebration banner */}
        <AnimatePresence>
          {done && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-[22%] flex justify-center"
              initial={{ opacity: 0, y: -16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.3 }}
            >
              <p className="rounded-full border border-gold/60 bg-ivory/90 px-5 py-1.5 font-script text-2xl text-maroon shadow-md backdrop-blur-sm sm:text-4xl">
                Everyone&rsquo;s glowing!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress + hint */}
      <div className="mt-4 flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-1.5" aria-hidden>
          {CAST.map((m) => (
            <span
              key={m.id}
              className={`h-2 w-2 rounded-full transition-colors duration-300 ${applied.has(m.id) ? "bg-gold-bright" : "bg-gold/25"}`}
            />
          ))}
        </div>
        <p className="text-sm text-ink/70" aria-live="polite">
          {done ? (
            <>
              Haldi for all {CAST.length}!{" "}
              <button type="button" onClick={reset} className="font-semibold text-maroon underline decoration-gold underline-offset-4 hover:text-gold-deep">
                Play again
              </button>
            </>
          ) : (
            <>
              Tap each guest to apply haldi · {applied.size}/{CAST.length}
              {!reduce && <span className="hidden sm:inline"> · Press &amp; hold to shower marigolds</span>}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
