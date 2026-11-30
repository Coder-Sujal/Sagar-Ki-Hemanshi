"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { INTRO_DONE_EVENT, isIntroDone, useIntroDone } from "./intro";
import { WaterScene, type Focus } from "./hero/water";
import { drawTitle, loadTitleFonts, TITLE } from "./hero/title";

type HeroMedia = { type: "image"; src: string } | { type: "video"; src: string; poster?: string };

/**
 * The hero background. When the pre-wedding film is ready, swap this for:
 *   { type: "video", src: "/videos/prewedding.mp4", poster: "/images/hero-demo.webp" }
 */
const MEDIA: HeroMedia = { type: "image", src: "/images/hero-demo.webp" };

/** Which point of the media stays in view when the screen crops it (like CSS object-position). */
const FOCUS: Focus = [0.62, 0.5];

/** Sharper than this costs a lot of GPU on phones for little visible gain. */
const MAX_DPR = 1.75;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function mediaReady(m: HTMLImageElement | HTMLVideoElement) {
  if (m instanceof HTMLImageElement) {
    return m.complete && m.naturalWidth ? Promise.resolve() : m.decode().catch(() => {});
  }
  if (m.readyState >= 2) return Promise.resolve();
  return new Promise<void>((resolve) => m.addEventListener("loadeddata", () => resolve(), { once: true }));
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement>(null);
  const [glReady, setGlReady] = useState(false);
  const introDone = useIntroDone();
  const reduceMotion = useReducedMotion();

  // Slow parallax and dim as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "28%"]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.6]);

  // Start the film from the top once the loading screen is gone.
  useEffect(() => {
    const m = mediaRef.current;
    if (!introDone || !(m instanceof HTMLVideoElement)) return;
    m.currentTime = 0;
    m.play().catch(() => {});
  }, [introDone]);

  // Water effect
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const media = mediaRef.current;
    if (!section || !canvas || !media) return;

    let disposed = false;
    let scene: WaterScene | null = null;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      type: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      window.addEventListener(type, fn, opts);
      cleanups.push(() => window.removeEventListener(type, fn, opts));
    };

    (async () => {
      await mediaReady(media);
      const fonts = await loadTitleFonts();
      if (disposed) return;
      const s = WaterScene.create(canvas, media, FOCUS);
      if (!s) return;
      scene = s;

      const layout = () => {
        const w = section.clientWidth;
        const h = section.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        s.resize(w, h, dpr);
        s.setTitle(drawTitle(w, h, dpr, fonts));
      };
      layout();
      let layoutFrame = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(layoutFrame);
        layoutFrame = requestAnimationFrame(layout);
      });
      ro.observe(section);
      cleanups.push(() => {
        ro.disconnect();
        cancelAnimationFrame(layoutFrame);
      });

      // Ripples follow the pointer; a tap or click makes a bigger splash.
      let last: { x: number; y: number } | null = null;
      const local = (clientX: number, clientY: number) => {
        const r = canvas.getBoundingClientRect();
        const x = (clientX - r.left) / r.width;
        const y = (clientY - r.top) / r.height;
        return { x, y, w: r.width, h: r.height, inside: x >= 0 && x <= 1 && y >= 0 && y <= 1 };
      };
      const trail = (clientX: number, clientY: number) => {
        const p = local(clientX, clientY);
        if (!p.inside) {
          last = null;
          return;
        }
        if (last) {
          const dist = Math.hypot((p.x - last.x) * p.w, (p.y - last.y) * p.h);
          if (dist < 4) return;
          const steps = Math.min(12, Math.ceil(dist / 10));
          const strength = 0.002 + (Math.min(dist, 60) / 60) * 0.006;
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            s.drop(last.x + (p.x - last.x) * t, last.y + (p.y - last.y) * t, 0.02, strength);
          }
        }
        last = { x: p.x, y: p.y };
      };
      const splash = (clientX: number, clientY: number) => {
        const p = local(clientX, clientY);
        if (!p.inside) return;
        s.drop(p.x, p.y, 0.04, 0.02);
        last = { x: p.x, y: p.y };
      };

      on("pointermove", (e) => e.pointerType === "mouse" && trail(e.clientX, e.clientY), { passive: true });
      on("pointerdown", (e) => splash(e.clientX, e.clientY), { passive: true });
      // touchmove keeps firing while the page scrolls, so ripples follow the finger.
      on("touchmove", (e) => trail(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
      on("touchend", () => (last = null), { passive: true });
      on("blur", () => (last = null));

      // Only animate while the hero is on screen and the tab is visible.
      let visible = true;
      const update = () => (visible && !document.hidden ? s.start() : s.stop());
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      io.observe(section);
      document.addEventListener("visibilitychange", update);
      cleanups.push(() => {
        io.disconnect();
        document.removeEventListener("visibilitychange", update);
      });

      const lost = (e: Event) => {
        e.preventDefault();
        s.stop();
        setGlReady(false);
      };
      canvas.addEventListener("webglcontextlost", lost);
      cleanups.push(() => canvas.removeEventListener("webglcontextlost", lost));

      if (isIntroDone()) s.playIntro();
      else on(INTRO_DONE_EVENT as keyof WindowEventMap, () => s.playIntro(), { once: true });

      update();
      setGlReady(true);
    })().catch((err) => console.warn("Water effect unavailable:", err));

    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
      scene?.destroy();
    };
  }, []);

  const textState = glReady ? "opacity-0" : introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4";

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Sagar weds Hemanshi"
      className="relative h-svh w-full overflow-hidden bg-ink"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        {MEDIA.type === "video" ? (
          <video
            ref={mediaRef as React.RefObject<HTMLVideoElement>}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: `${FOCUS[0] * 100}% ${FOCUS[1] * 100}%` }}
            src={MEDIA.src}
            poster={MEDIA.poster}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- used directly as a WebGL texture
          <img
            ref={mediaRef as React.RefObject<HTMLImageElement>}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: `${FOCUS[0] * 100}% ${FOCUS[1] * 100}%` }}
            src={MEDIA.src}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        )}

        {/* Fallback grade, used only when the water effect isn't running. */}
        <div
          aria-hidden
          className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(28,14,6,0.25),rgba(28,14,6,0.55))] transition-opacity duration-700 ${glReady ? "opacity-0" : "opacity-100"}`}
        />

        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${glReady ? "opacity-100" : "opacity-0"}`}
        />

        {/* The real title: read by screen readers and search engines, and shown
            when the water effect can't run. The canvas draws its own copy. */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center transition-all duration-[1600ms] ${EASE} ${textState}`}
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.45em] text-ivory/85">
            Together with their families
          </p>
          <h1 className="mt-4 font-script text-7xl leading-[1.05] text-[#fdf6ea] drop-shadow-[0_6px_24px_rgba(28,14,6,0.45)] sm:text-8xl lg:text-9xl">
            <span className="block md:inline">{TITLE.first}</span>
            <span className="block py-1 font-serif text-3xl italic text-gold-bright md:mx-6 md:inline md:text-4xl">
              {TITLE.joiner}
            </span>
            <span className="block md:inline">{TITLE.second}</span>
          </h1>
          <p className="mt-6 font-sans text-xs font-semibold tracking-[0.5em] text-ivory/90">{TITLE.date}</p>
        </div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />

      <a
        href="#ceremonies"
        className={`group absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-ivory/80 transition-all delay-[2400ms] duration-[1400ms] ${EASE} hover:text-ivory ${introDone ? "opacity-100" : "translate-y-3 opacity-0"}`}
      >
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.5em]">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/25">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-gold-bright" />
        </span>
      </a>
    </section>
  );
}
