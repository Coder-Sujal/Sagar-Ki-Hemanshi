import { getDictionary } from "../_data/dictionary";
import { weddingDay } from "../_data/wedding";
import SectionHead from "./SectionHead";
import Timeline from "./Timeline";

export default async function WeddingDay() {
  const t = await getDictionary();

  return (
    <section className="sec" id="day" aria-labelledby="day-title">
      <SectionHead id="day-title" eyebrow={t.day.eyebrow} title={t.day.title} sub={t.day.sub} />
      <Timeline items={weddingDay.map((icon) => ({ icon, ...t.day.items[icon] }))} />
    </section>
  );
}
