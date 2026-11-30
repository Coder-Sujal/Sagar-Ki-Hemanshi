"use client";

import { motion, useReducedMotion } from "motion/react";

const SILK = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: SILK, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Ornament() {
  return (
    <div aria-hidden className="mx-auto mt-5 flex items-center justify-center gap-3">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}

export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32 ${className}`}>
      <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.4em] text-gold-deep">{eyebrow}</p>
        <h2 className="text-gold-metallic mt-2 font-script text-6xl leading-tight sm:text-7xl">{title}</h2>
        {intro && <p className="mx-auto mt-3 max-w-md font-serif text-xl italic text-ink/70">{intro}</p>}
        <Ornament />
      </Reveal>
      {children}
    </section>
  );
}
