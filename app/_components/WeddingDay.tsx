import SectionHead from "./SectionHead";
import Timeline from "./Timeline";

export default function WeddingDay() {
  return (
    <section className="sec" id="day" aria-labelledby="day-title">
      <SectionHead id="day-title" eyebrow="Saturday · 13 February" title="The Wedding Day" sub="from baraat to vidaai" />
      <Timeline />
    </section>
  );
}
