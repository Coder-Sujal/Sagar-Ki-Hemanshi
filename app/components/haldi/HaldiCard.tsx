import HaldiRitual from "./HaldiRitual";

type Props = {
  date?: string;
  time?: string;
  venue?: string;
};

const TBA = "To be announced";

export default function HaldiCard({ date = TBA, time = TBA, venue = TBA }: Props) {
  const details = [
    { label: "Date", value: date },
    { label: "Time", value: time },
    { label: "Venue", value: venue },
  ];

  return (
    <article className="mx-auto w-full max-w-5xl rounded-[28px] border border-gold/40 bg-gradient-to-b from-ivory to-ivory-deep p-4 shadow-[0_20px_60px_-30px_rgba(123,45,38,0.35)] sm:p-8">
      <header className="mb-5 text-center sm:mb-7">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">
          The Turmeric Ceremony
        </p>
        <h2 className="text-gold-metallic font-script text-6xl leading-tight sm:text-7xl">Haldi</h2>
        <p className="mx-auto mt-1 max-w-md font-serif text-lg italic text-ink/75">
          A splash of turmeric, a shower of marigolds, and a lot of love.
        </p>
        <div aria-hidden className="mx-auto mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
        </div>
      </header>

      <HaldiRitual />

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {details.map((d) => (
          <div key={d.label} className="rounded-xl border border-gold/30 bg-ivory/70 px-4 py-3 text-center">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-deep">{d.label}</dt>
            <dd className="mt-0.5 font-serif text-lg text-maroon">{d.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
