import { cx } from "../_lib/utils";

export default function SectionHead({
  id,
  eyebrow,
  title,
  sub,
  className,
}: {
  /** id for the h2, so the section can point at it with aria-labelledby. */
  id: string;
  eyebrow: React.ReactNode;
  title: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cx("head", className)} data-reveal="">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}
