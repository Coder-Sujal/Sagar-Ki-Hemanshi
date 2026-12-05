/**
 * A deckled paper edge. `side="top"` bites up into the section above,
 * `side="bottom"` bites down into the section below; `color` is this section's colour.
 * The edge shape comes from a seeded generator, so server and client render the same path.
 */
export default function Torn({
  seed,
  side,
  color,
}: {
  seed: number;
  side: "top" | "bottom";
  color: string;
}) {
  return (
    <div className="torn" data-side={side} style={{ "--torn-color": color } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 600 22" preserveAspectRatio="none">
        <path d={tornPath(seed)} />
      </svg>
    </div>
  );
}

function tornPath(seed: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  let d = `M0 22 L0 ${(9 + rand() * 8).toFixed(1)}`;
  for (let x = 0; x <= 600; x += 4 + rand() * 9) {
    d += ` L${x.toFixed(1)} ${(3 + rand() * 13).toFixed(1)}`;
  }
  return `${d} L600 22 Z`;
}
