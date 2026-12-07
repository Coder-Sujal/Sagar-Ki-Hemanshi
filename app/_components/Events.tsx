import Image from "next/image";

import dress from "../_assets/dress.webp";
import { getDictionary } from "../_data/dictionary";
import { celebrations, palette, places } from "../_data/wedding";
import { cx } from "../_lib/utils";
import EventCarousel from "./EventCarousel";
import styles from "./Events.module.css";
import SectionHead from "./SectionHead";
import Torn from "./Torn";

export default async function Events() {
  const t = await getDictionary();
  const { dress: d } = t.events;

  return (
    <section className={cx("sec", styles.events)} id="events" aria-labelledby="events-title">
      <SectionHead id="events-title" eyebrow={t.events.eyebrow} title={t.events.title} sub={t.events.sub} />
      <EventCarousel
        items={celebrations.map((c) => ({
          ...c,
          ...t.events.items[c.id],
          venue: t.places[c.place].name,
          address: t.places[c.place].address,
          mapsUrl: places[c.place].mapsUrl,
        }))}
        days={t.events.days}
        chipsAria={t.events.chipsAria}
        viewLocation={t.events.viewLocation}
      />

      <div className={styles.dress} data-reveal="">
        <span className="eyebrow">{d.eyebrow}</span>
        <h3>{d.title}</h3>
        <Image src={dress} alt={d.alt} sizes="(min-width: 640px) 440px, 90vw" />
        <p>{d.text}</p>
        <ul className={styles.palette} aria-label={d.paletteAria}>
          {palette.map((p) => (
            <li key={p.id}>
              <i style={{ background: p.color }} />
              {d.colours[p.id]}
            </li>
          ))}
        </ul>
      </div>
      <Torn seed={19} side="bottom" color="var(--paper-2)" />
    </section>
  );
}
