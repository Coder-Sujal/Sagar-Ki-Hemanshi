"use client";

import { useEffect, useRef } from "react";

import { onPetalBurst, prefersReducedMotion } from "../_lib/utils";

const COLOURS = ["#E39A2D", "#F2C14E", "#EBA9B4", "#F5DFD9", "#C76B88"];

type Petal = {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  phase: number;
  rot: number;
  spin: number;
  colour: string;
  /** null for ambient petals that loop forever; 1 → 0 for burst petals. */
  life: number | null;
};

/** A few marigold and rose petals drifting down the screen, plus bursts on request. */
export default function Petals() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx || prefersReducedMotion()) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const make = (x?: number, y?: number, burst = false): Petal => ({
      x: x ?? Math.random() * w,
      y: y ?? -20 - Math.random() * h,
      size: 4 + Math.random() * 6,
      vx: burst ? (Math.random() - 0.5) * 7 : 0,
      vy: burst ? -(2 + Math.random() * 5) : 0.35 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.06,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      life: burst ? 1 : null,
    });

    let petals: Petal[] = Array.from({ length: w < 640 ? 9 : 14 }, () => make());
    let raf = 0;
    let last = 0;
    let running = false;

    const draw = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.life === null ? 0.7 : Math.max(0, p.life);
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size);
      ctx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const frame = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.7 || 1);
      last = t;
      ctx.clearRect(0, 0, w, h);
      petals = petals.filter((p) => {
        p.phase += 0.02 * dt;
        p.rot += p.spin * dt;
        if (p.life !== null) {
          p.vy += 0.12 * dt;
          p.vx *= 0.98;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= 0.006 * dt;
          draw(p);
          return p.life > 0 && p.y < h + 30;
        }
        p.y += p.vy * dt;
        p.x += Math.sin(p.phase) * 0.5 * dt;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        draw(p);
        return true;
      });
      if (petals.length && !document.hidden) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    start();
    const offBurst = onPetalBurst(({ x, y, count }) => {
      for (let i = 0; i < count; i++) petals.push(make(x, y, true));
      start();
    });
    const onVisible = () => !document.hidden && start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(raf);
      offBurst();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 45 }}
    />
  );
}
