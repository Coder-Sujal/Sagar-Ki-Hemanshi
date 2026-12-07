import { getDictionary } from "../_data/dictionary";
import { calendar, wedding } from "../_data/wedding";
import { localeDigits } from "../_lib/locale";
import { cx } from "../_lib/utils";
import { Icon } from "./Icon";
import styles from "./SaveTheDate.module.css";
import Torn from "./Torn";

/** Day of week (0 = Sunday) for a date, without touching Date so prerendering stays deterministic. */
function weekday(year: number, month: number, day: number) {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const y = month < 3 ? year - 1 : year;
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[month - 1] + day) % 7;
}

function daysInMonth(year: number, month: number) {
  if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export default async function SaveTheDate() {
  const t = await getDictionary();
  const { year, month, weddingDay, eventDays } = calendar;
  const lead = weekday(year, month, 1);
  const days = Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1);
  const calendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(t.saveTheDate.calendarTitle)}` +
    `&dates=${wedding.calendarDates}` +
    `&location=${encodeURIComponent(`${t.places.palace.name}, ${t.places.palace.address}`)}` +
    `&details=${encodeURIComponent(t.saveTheDate.calendarDetails)}`;

  return (
    <section className={cx("sec", styles.std)} id="date" aria-labelledby="std-title">
      <Torn seed={13} side="top" color="var(--olive)" />
      <span className="eyebrow" data-reveal="">
        {t.saveTheDate.eyebrow}
      </span>
      <h2 id="std-title" className={styles.title} data-reveal="">
        {t.saveTheDate.title}
      </h2>
      <div className={styles.bigDate} data-reveal="">
        <span>{t.date.weekday}</span>
        <b>{t.date.day}</b>
        <span>{t.date.year}</span>
      </div>
      <p className={styles.month} data-reveal="">
        {t.date.month}
      </p>

      <div className={styles.cal} data-reveal="">
        <div className={styles.grid}>
          {t.saveTheDate.weekdays.map((d, i) => (
            <span key={`w${i}`} className={styles.dow} aria-hidden="true">
              {d}
            </span>
          ))}
          {Array.from({ length: lead }, (_, i) => (
            <span key={`b${i}`} />
          ))}
          {days.map((d) =>
            d === weddingDay ? (
              <span key={d} className={cx(styles.d, styles.big)}>
                <Icon name="heart" />
                <span className={styles.num}>{localeDigits(d, t.locale)}</span>
                <span className="sr-only">{t.saveTheDate.weddingDayNote}</span>
              </span>
            ) : (
              <span key={d} className={cx(styles.d, eventDays.includes(d) && styles.ev)}>
                {localeDigits(d, t.locale)}
              </span>
            ),
          )}
        </div>
      </div>

      <a className={cx("btn", styles.add)} href={calendarUrl} target="_blank" rel="noopener" data-reveal="">
        <Icon name="cal" />
        {t.saveTheDate.addToCalendar}
      </a>
      <Torn seed={15} side="bottom" color="var(--olive)" />
    </section>
  );
}
