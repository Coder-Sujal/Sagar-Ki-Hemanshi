import Section, { Reveal } from "./Section";

/** Placeholder sections — content arrives as the details are decided. */

const TILE_SHAPES = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "sm:col-span-2",
];

export function Gallery() {
  return (
    <Section id="gallery" eyebrow="Moments" title="Gallery" intro="Our favourite frames, coming soon.">
      <div className="mx-auto grid max-w-5xl auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4 sm:gap-4">
        {TILE_SHAPES.map((shape, i) => (
          <Reveal key={i} delay={i * 0.06} className={shape}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-ivory-deep via-champagne to-ivory shadow-[0_18px_40px_-28px_rgba(123,45,38,0.45)]">
              <div className="absolute inset-0 bg-[url('/hero-bg.svg')] bg-cover bg-center opacity-50 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
              <span className="absolute bottom-3 left-4 font-sans text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-deep/70">
                Photo {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Location() {
  return (
    <Section id="location" eyebrow="Where" title="Location" className="bg-ivory-deep/50">
      <Reveal className="mx-auto max-w-xl rounded-[28px] border border-gold/30 bg-ivory/80 p-10 text-center shadow-[0_20px_60px_-30px_rgba(123,45,38,0.35)]">
        <svg viewBox="0 0 24 24" className="mx-auto h-8 w-8 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <p className="mt-4 font-serif text-2xl text-ink">Venue to be announced</p>
        <p className="mt-2 font-sans text-sm text-ink/60">Map and directions will appear here.</p>
      </Reveal>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="Our story" title="About Us">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-serif text-2xl leading-relaxed text-ink/80">
          The story of Sagar &amp; Hemanshi — how it began, and everything since — is coming soon.
        </p>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gold/25 px-5 py-12 text-center">
      <p className="text-gold-metallic font-script text-4xl">Sagar &amp; Hemanshi</p>
      <p className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.4em] text-ink/50">16 · 02 · 2027</p>
    </footer>
  );
}
